#!/usr/bin/env python3
import json
import os
import sqlite3
import time
import urllib.request

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DB = os.path.expanduser("~/n8n-data/.n8n/database.sqlite")
SOURCE = "https://youtu.be/rDqQcmVqAm4"
CLIPS = [
    ("steve-jobs-300-dollar-mouse.mp4", "Steve Jobs : A $300 Mouse Became $15", "How a five-year estimate became a reliable mouse in 90 days."),
    ("steve-jobs-process-not-product.mp4", "Steve Jobs : Process Is Not the Product", "Process cannot substitute for product judgment."),
    ("steve-jobs-a-players.mp4", "Steve Jobs : Why A-Players Matter", "Why exceptional software talent compounds in teams."),
    ("steve-jobs-clear-feedback.mp4", "Steve Jobs : Clear Feedback Gets Results", "High performers need clear standards and direct feedback."),
    ("steve-jobs-taste-shapes-product.mp4", "Steve Jobs : Taste Shapes the Product", "Why culture, originality, and taste shape what gets built."),
    ("steve-jobs-great-artists-steal.mp4", "Steve Jobs : Great Artists Steal", "Creative synthesis means learning from the best across disciplines."),
]

for line in open(os.path.join(REPO, ".env"), encoding="utf-8"):
    if "=" in line and not line.lstrip().startswith("#"):
        key, value = line.strip().split("=", 1)
        os.environ.setdefault(key, value)

workflow = os.environ["YT_RETRY_WORKFLOW_ID"]
base_url = os.environ.get("N8N_BASE_URL", "http://localhost:5678")

def max_execution(connection):
    row = connection.execute("select coalesce(max(cast(id as integer)),0) from execution_entity where workflowId=?", (workflow,)).fetchone()
    return int(row[0])

def youtube_id(data):
    for index, item in enumerate(data):
        if item == "youtube#video":
            for candidate in data[max(0, index - 8):index + 8]:
                if isinstance(candidate, str) and len(candidate) == 11 and candidate != "youtube#vid":
                    return candidate
    return None

connection = sqlite3.connect(DB)
for index, (filename, title, summary) in enumerate(CLIPS, start=2):
    before = max_execution(connection)
    description = f"{summary}\n\nSource: Steve Jobs — The Lost Interview (1995)\n{SOURCE}\n\n#SteveJobs #Apple #Business"
    payload = json.dumps({"videoPath": os.path.join(REPO, "out", filename), "title": title, "description": description}).encode()
    request = urllib.request.Request(f"{base_url}/webhook/yt-retry-upload", data=payload, headers={"Content-Type": "application/json"}, method="POST")
    with urllib.request.urlopen(request, timeout=120) as response:
        if response.status != 200:
            raise SystemExit(f"Webhook failed for {filename}: HTTP {response.status}")
    print(f"ACCEPTED {index}/7 {title}", flush=True)

    deadline = time.time() + 300
    while time.time() < deadline:
        time.sleep(5)
        row = connection.execute("select id,status from execution_entity where workflowId=? and cast(id as integer)>? order by cast(id as integer) desc limit 1", (workflow, before)).fetchone()
        if not row or row[1] not in ("success", "error"):
            continue
        execution_id, status = row
        raw = connection.execute("select data from execution_data where executionId=?", (execution_id,)).fetchone()
        data = json.loads(raw[0]) if raw else []
        video_id = youtube_id(data)
        if status != "success" or not video_id:
            raise SystemExit(f"YouTube upload failed for {filename} (execution {execution_id}, status {status})")
        print(f"PUBLISHED {index}/7 https://youtu.be/{video_id}", flush=True)
        break
    else:
        raise SystemExit(f"Timed out waiting for {filename}")

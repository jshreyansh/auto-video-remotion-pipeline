#!/usr/bin/env python3
import subprocess
import sys

SOURCE = "https://youtu.be/rDqQcmVqAm4"
CLIPS = [
    ("steve-jobs-business-folklore.mp4", "Steve Jobs : Most Business Rules Are Folklore", "Why inherited business rules deserve first-principles scrutiny."),
    ("steve-jobs-300-dollar-mouse.mp4", "Steve Jobs : A $300 Mouse Became $15", "How a five-year estimate became a reliable mouse in 90 days."),
    ("steve-jobs-process-not-product.mp4", "Steve Jobs : Process Is Not the Product", "Process cannot substitute for product judgment."),
    ("steve-jobs-a-players.mp4", "Steve Jobs : Why A-Players Matter", "Why exceptional software talent compounds in teams."),
    ("steve-jobs-clear-feedback.mp4", "Steve Jobs : Clear Feedback Gets Results", "High performers need clear standards and direct feedback."),
    ("steve-jobs-taste-shapes-product.mp4", "Steve Jobs : Taste Shapes the Product", "Why culture, originality, and taste shape what gets built."),
    ("steve-jobs-great-artists-steal.mp4", "Steve Jobs : Great Artists Steal", "Creative synthesis means learning from the best across disciplines."),
]

for index, (filename, title, summary) in enumerate(CLIPS, start=1):
    description = f"{summary}\n\nSource: Steve Jobs — The Lost Interview (1995)\n{SOURCE}\n\n#SteveJobs #Apple #Business"
    instagram = f"{title}\n\n{summary}\n\nSource: Steve Jobs — The Lost Interview (1995)\n{SOURCE}\n\n#SteveJobs #Apple #Business #Leadership"
    print(f"PUBLISH {index}/7 {title}", flush=True)
    result = subprocess.run([sys.executable, "scripts/publish-clip-r2.py", filename, title, description, instagram])
    if result.returncode != 0:
        raise SystemExit(result.returncode)
    print(f"COMPLETE {index}/7 {title}", flush=True)

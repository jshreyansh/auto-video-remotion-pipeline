#!/usr/bin/env python3
"""Pilot publish driver: 6 rendered cc-team clips -> YouTube+IG (n8n/R2) + LinkedIn (post-video)."""
import json, os, subprocess, sys, time

REPO = "/Users/openclaw/auto-video-remotion-pipeline"
LINKEDIN = "/Users/openclaw/.openclaw/workspace/skills/public/linkedin-manager/dist/index.js"
COPY_DIR = os.path.join(REPO, "out", "linkedin-copy")
LOG = os.path.join(REPO, "out", "publish-run.log")
QUEUE = os.path.join(REPO, "clip-queue.json")
SRC = "https://youtu.be/S-sYlFiGFv8"

def log(msg):
    line = f"[{time.strftime('%H:%M:%S')}] {msg}"
    print(line, flush=True)
    with open(LOG, "a") as fh:
        fh.write(line + "\n")

CLIPS = [
    dict(slug="two-months", file="cc-team-two-months.mp4",
         title="AI changes every 2 months now",
         desc=f"The Claude Code team: \"Working with AI models feels like the technology is fundamentally changing every two months — and it's becoming compressed as time goes by.\"\n\nFull conversation: {SRC}",
         ig="AI changes every 2 months now. The Claude Code team on how fast the floor moves. Full talk: " + SRC),
    dict(slug="7080", file="cc-team-7080.mp4",
         title="70-80% of his work happens through Claude",
         desc=f"A Claude Code engineer on where the work actually gets done today: \"Currently 70 to 80 percent of my work is done on Claude Tag\" — and what the remaining 20% is for.\n\nFull conversation: {SRC}",
         ig="70-80% of this engineer's work now runs through Claude agents. The rest is for refining. Full talk: " + SRC),
    dict(slug="todo-list", file="cc-team-todo-list.mp4",
         title="The to-do list hack that unlocked Claude",
         desc=f"Early Claude tried 3 of 5 tasks, gave up, and said \"I can't do it.\" The fix: give it a to-do list. \"Wow — this is exactly what I needed.\"\n\nThe Claude Code team, on how to make models finish the job.\n\nFull conversation: {SRC}",
         ig="The to-do list hack that made early Claude finish the job. \"Wow — this is exactly what I needed.\" Full talk: " + SRC),
    dict(slug="dont-obsess", file="cc-team-dont-obsess.mp4",
         title="Don't obsess over what you build - it dies fast",
         desc=f"\"A year later, that feature disappeared. I no longer need it.\" A Claude Code engineer on why the work moves on quickly — and why you shouldn't obsess.\n\nFull conversation: {SRC}",
         ig="Don't obsess over what you build — it dies fast. A Claude Code engineer explains. Full talk: " + SRC),
    dict(slug="aqua-css", file="cc-team-aqua-css.mp4",
         title="He spent a day hand-coding Aqua buttons in CSS. Claude does it now",
         desc=f"Stacking radial-gradient layers one by one for a perfect recreation of the macOS Aqua buttons — a full day's work. \"Claude will be able to do all of that now. I'll never do that kind of work by hand again.\"\n\nThe Claude Code team.\n\nFull conversation: {SRC}",
         ig="He spent a whole day hand-coding macOS Aqua buttons in pure CSS. Claude does all of that now. Full talk: " + SRC),
    dict(slug="powerpoint", file="cc-team-powerpoint.mp4",
         title="He couldn't code at 7 - PowerPoint made building click",
         desc=f"\"I could make clickable things and draw shapes... I couldn't code, but I could build.\" The emotional closer from the Claude Code team: \"No matter what idea comes to mind, you never have to think 'I lack the skills' again.\"\n\nFull conversation: {SRC}",
         ig="He couldn't code at 7 — but PowerPoint made building click. \"You never have to think 'I lack the skills' again.\" Full talk: " + SRC),
]

def run(cmd, timeout=1800):
    log("RUN: " + " ".join(cmd))
    try:
        p = subprocess.run(cmd, capture_output=True, text=True, timeout=timeout)
        out = (p.stdout or "") + ("\n" + p.stderr if p.stderr else "")
        for line in out.strip().splitlines():
            log("   " + line)
        return p.returncode
    except Exception as e:
        log("   EXC: " + str(e))
        return -1

def mark_posted(slug, platform):
    try:
        q = json.load(open(QUEUE))
        for v in q["videos"]:
            if v["pos"] == 8:
                v["posted"][platform] = True
        json.dump(q, open(QUEUE, "w"), indent=1)
        log(f"QUEUE: {slug} {platform}=true")
    except Exception as e:
        log("QUEUE update failed: " + str(e))

open(LOG, "w").close()
log("=== PILOT PUBLISH START: 6 clips -> YT + IG + LinkedIn ===")

for i, c in enumerate(CLIPS, 1):
    log(f"--- CLIP {i}/6: {c['slug']} ---")
    video = os.path.join(REPO, "out", c["file"])
    if not os.path.isfile(video):
        log(f"SKIP: video missing {video}")
        continue
    rc_ytig = run([sys.executable, os.path.join(REPO, "scripts", "publish-clip-r2.py"),
                   c["file"], c["title"], c["desc"], c["ig"]], timeout=1500)
    if rc_ytig == 0:
        mark_posted(c["slug"], "youtube")
        mark_posted(c["slug"], "instagram")
    else:
        log(f"WARN: YT/IG publish rc={rc_ytig}")
    copy = os.path.join(COPY_DIR, f"cc-team-{c['slug']}.txt")
    rc_li = run(["node", LINKEDIN, "post-video", "--content-file", copy, "-v", video], timeout=1500)
    if rc_li == 0:
        mark_posted(c["slug"], "linkedin")
    else:
        log(f"WARN: LinkedIn publish rc={rc_li}")
    if i < len(CLIPS):
        log("sleep 120s between clips (drip)")
        time.sleep(120)

log("=== PILOT PUBLISH DONE ===")

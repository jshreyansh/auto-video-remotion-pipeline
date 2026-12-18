#!/usr/bin/env python3
"""Publish a rendered clip to YouTube + Instagram via the local n8n
"Clip Lane Publisher" workflow, hosting the public video on Cloudflare R2
instead of a Cloudflare quick tunnel.

This is a drop-in replacement for scripts/publish-clip.sh. Same n8n webhook,
same payload shape - the ONLY difference is where the public `videoUrl`
comes from:

  publish-clip.sh   -> cloudflared quick tunnel (long-running side process)
  this script       -> Cloudflare R2 public bucket (no side process at all)

Why: the quick tunnel is the single most frequent cause of failed clip-lane
publishes. It wedges or expires silently every day or two, and restarting it
needs a process this repo's automated loop often can't spawn - so publishing
would block on a dead hostname with a perfectly good rendered video sitting
in out/. The carousel pipeline already moved off quick tunnels onto R2 for
exactly this reason (docs/CAROUSEL_PIPELINE.md); this brings the clip lane
in line. R2 needs no supervisor, so there is nothing to keep alive.

Usage:
  python3 scripts/publish-clip-r2.py <video-filename-in-out-dir> \
      "<title>" "<description>" "<igCaption>"

Waits for the post to actually appear on the account and prints its media
id / permalink, so a caller doesn't have to poll n8n's sqlite db (which
isn't always reachable from an automated session).
"""
import json
import os
import subprocess
import sys
import time
import urllib.error
import urllib.request

REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(REPO, "out")


def load_env():
    with open(os.path.join(REPO, ".env")) as fh:
        for line in fh:
            line = line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, _, val = line.partition("=")
            os.environ.setdefault(key.strip(), val.strip())


def post_json(url, payload, timeout=120):
    req = urllib.request.Request(
        url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return resp.status, resp.read().decode("utf-8", "replace")


def main():
    if len(sys.argv) != 5:
        print(__doc__, file=sys.stderr)
        return 2
    filename, title, description, ig_caption = sys.argv[1:5]

    video_path = os.path.join(OUT_DIR, filename)
    if not os.path.isfile(video_path):
        print(f"ERROR: video not found at {video_path}", file=sys.stderr)
        return 1

    load_env()
    n8n_base = os.environ.get("N8N_BASE_URL", "http://localhost:5678")
    ig_user_id = os.environ.get("IG_USER_ID")
    if not ig_user_id:
        print("ERROR: IG_USER_ID not set - check .env", file=sys.stderr)
        return 1

    # 1. n8n must be up (its boot is slow/flaky, so fail clearly rather than
    # trying to start it - same stance as publish-clip.sh).
    try:
        with urllib.request.urlopen(n8n_base, timeout=20) as resp:
            if resp.status != 200:
                raise RuntimeError(f"status {resp.status}")
    except Exception as e:
        print(f"ERROR: n8n not reachable at {n8n_base} ({e})", file=sys.stderr)
        return 1

    # 2. Upload to R2 and get a verified-public URL.
    print(f"Uploading {filename} to R2...")
    proc = subprocess.run(
        [sys.executable, os.path.join(REPO, "scripts", "upload-clip-r2.py"), filename],
        capture_output=True,
        text=True,
    )
    if proc.returncode != 0:
        print(proc.stderr.strip(), file=sys.stderr)
        print("ERROR: R2 upload failed", file=sys.stderr)
        return 1
    video_url = proc.stdout.strip().splitlines()[-1]
    print(f"Public video URL: {video_url}")

    # 3. Fire the same production webhook publish-clip.sh uses.
    status, body = post_json(
        f"{n8n_base}/webhook/clip-publish",
        {
            "videoPath": video_path,
            "title": title,
            "description": description,
            "igCaption": ig_caption,
            "videoUrl": video_url,
            "igUserId": ig_user_id,
        },
    )
    print(f"webhook HTTP {status}: {body.strip()}")
    if status != 200:
        return 1

    # 4. n8n returns "Workflow was started" immediately, so confirm the post
    # actually landed by watching the account's own media list.
    marker = ig_caption[:40]
    print("Waiting for the post to appear on the account...")
    for _ in range(40):
        time.sleep(15)
        try:
            with urllib.request.urlopen(
                f"{n8n_base}/webhook/ig-list-media?limit=3", timeout=30
            ) as resp:
                data = json.load(resp)
            for m in data.get("data", []):
                if marker and marker in (m.get("caption") or ""):
                    print(
                        f"PUBLISHED media_id={m['id']} "
                        f"posted_at={m['timestamp']} {m['permalink']}"
                    )
                    return 0
        except Exception as e:
            print(f"  (poll error: {e})")
    print(
        "WARNING: webhook accepted the job but the post did not appear within "
        "~10min - check n8n's execution log before re-publishing (re-running "
        "may double-post).",
        file=sys.stderr,
    )
    return 1


if __name__ == "__main__":
    sys.exit(main())

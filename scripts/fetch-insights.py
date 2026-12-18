#!/usr/bin/env python3
"""Snapshot Instagram + YouTube performance for recent posts into
experiments/metrics-log.json — the pipeline's closed measurement loop.

Runs daily from experiments/run-cycle.sh (and on demand). For every media
the ig-list-media webhook returns (newest ~25):
  - fetches IG insights via the ig-insights n8n webhook
  - fetches YouTube view/like counts via yt-dlp when a yt_id is known
  - upserts the post's entry: `latest` is overwritten every run; `day1`
    is written exactly once, on the first run where the post is >= 20h
    old (the comparable first-day window the viral-formula work needs)

Manual fields on each entry (`yt_id`, `file`, `format`, `notes`) are
never overwritten — seed them once (see experiments/metrics-log.json for
the format vocabulary: paper-v1/v2/v3, clip-lane, ...) and they persist.

`reels_skip_rate` (added 2026-07-21, see docs/CLIP_LANE_WORKFLOW.md's
"cold-open discipline" section) is the single most useful diagnostic this
script surfaces — the % of viewers who abandoned in the first 3 seconds.
Printed inline with a flag when it crosses WARN_SKIP_RATE so a weak
cold-open is visible on every run, not just a one-off manual pull.
Account-level reach ceiling (followers_count) is snapshotted once per run
under log["account"] for the same reason — low reach on a post is not
automatically a content problem if the account itself is small.

Requires n8n running locally (workflows "IG Insights Fetch").
"""
import json
import subprocess
import sys
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LOG_PATH = ROOT / "experiments" / "metrics-log.json"
BASE = "http://localhost:5678/webhook"
IG_METRICS = ["reach", "views", "likes", "comments", "shares", "saved",
              "total_interactions", "ig_reels_avg_watch_time",
              "ig_reels_video_view_total_time", "reels_skip_rate"]
DAY1_MIN_AGE_H = 20
WARN_SKIP_RATE = 45.0  # flag clips losing more than this % in the first 3s


def get_json(url: str):
    with urllib.request.urlopen(url, timeout=30) as r:
        return json.load(r)


def yt_stats(yt_id: str):
    try:
        out = subprocess.run(
            ["yt-dlp", "--no-warnings", "--print", "%(view_count)s %(like_count)s",
             f"https://youtu.be/{yt_id}"],
            capture_output=True, text=True, timeout=60).stdout.split()
        views = int(out[0]) if out and out[0].isdigit() else None
        likes = int(out[1]) if len(out) > 1 and out[1].isdigit() else None
        return views, likes
    except Exception:
        return None, None


def main():
    log = {"_comment": "Per-post performance snapshots, written by "
                       "scripts/fetch-insights.py (daily via experiments/"
                       "run-cycle.sh). `day1` = first snapshot at >= 20h "
                       "age, the comparable window. Manual fields yt_id/"
                       "file/format/notes are seeded by hand and preserved.",
           "posts": {}}
    if LOG_PATH.exists():
        log = json.loads(LOG_PATH.read_text())

    try:
        account = get_json(f"{BASE}/ig-account-info")
        log["account"] = {
            "fetched_at": datetime.now(timezone.utc).isoformat(timespec="seconds"),
            "followers_count": account.get("followers_count"),
            "follows_count": account.get("follows_count"),
            "media_count": account.get("media_count"),
            "username": account.get("username"),
        }
    except Exception as e:
        print(f"  ! account info failed: {e}", file=sys.stderr)

    media = get_json(f"{BASE}/ig-list-media")
    items = media.get("data", media if isinstance(media, list) else [])
    now = datetime.now(timezone.utc)
    rows = []
    for m in items:
        mid = m["id"]
        entry = log["posts"].setdefault(mid, {})
        entry.setdefault("caption_head", (m.get("caption") or "")[:80].replace("\n", " "))
        entry.setdefault("ig_timestamp", m.get("timestamp"))
        posted = datetime.fromisoformat(m["timestamp"].replace("+0000", "+00:00"))
        age_h = round((now - posted).total_seconds() / 3600, 1)

        try:
            ins = get_json(f"{BASE}/ig-insights?mediaId={mid}")
            vals = {x["name"]: x["values"][0]["value"] for x in ins.get("data", [])}
        except Exception as e:
            print(f"  ! insights failed for {mid}: {e}", file=sys.stderr)
            continue
        snap = {"fetched_at": now.isoformat(timespec="seconds"), "age_h": age_h}
        snap.update({k: vals.get(k) for k in IG_METRICS})
        if entry.get("yt_id"):
            snap["yt_views"], snap["yt_likes"] = yt_stats(entry["yt_id"])
        entry["latest"] = snap
        if "day1" not in entry and age_h >= DAY1_MIN_AGE_H:
            entry["day1"] = snap
        rows.append((age_h, entry.get("format") or "?",
                     entry["caption_head"][:44], vals))

    LOG_PATH.write_text(json.dumps(log, indent=1))
    acct = log.get("account", {})
    if acct.get("followers_count") is not None:
        print(f"Account: @{acct.get('username')} — {acct['followers_count']} followers, "
              f"{acct.get('media_count')} posts (reach ceiling context, not a per-post metric)\n")

    print(f"{'age':>6}  {'format':<10} {'reach':>5} {'views':>5} "
          f"{'watch':>6} {'skip%':>6}  caption")
    flagged = []
    for age_h, fmt, cap, v in sorted(rows, key=lambda r: r[0]):
        watch = v.get("ig_reels_avg_watch_time")
        watch_s = f"{watch/1000:.1f}s" if isinstance(watch, (int, float)) else "-"
        skip = v.get("reels_skip_rate")
        skip_s = f"{skip:.0f}%" if isinstance(skip, (int, float)) else "-"
        flag = " <<< WEAK COLD OPEN" if isinstance(skip, (int, float)) and skip >= WARN_SKIP_RATE else ""
        if flag:
            flagged.append((cap, skip))
        print(f"{age_h:>5.1f}h  {fmt:<10} {v.get('reach', '-'):>5} "
              f"{v.get('views', '-'):>5} {watch_s:>6} {skip_s:>6}  {cap}{flag}")

    if flagged:
        print(f"\n{len(flagged)} clip(s) losing >={WARN_SKIP_RATE:.0f}% of viewers in the "
              f"first 3s — see docs/CLIP_LANE_WORKFLOW.md 'cold-open discipline':")
        for cap, skip in flagged:
            print(f"  - {skip:.0f}% skip: {cap}")

    print(f"\n{len(rows)} posts snapshotted -> {LOG_PATH.relative_to(ROOT)}")


if __name__ == "__main__":
    main()

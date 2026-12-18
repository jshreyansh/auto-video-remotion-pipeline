#!/bin/bash
# Publishes an already-rendered LinkedIn carousel deck (the slide-N.png
# files carousel-render-deck.js writes BEFORE assembling the PDF) to
# Instagram as a real swipeable image carousel, via the local n8n
# "IG Carousel Publisher" workflow (webhook path ig-carousel-publish).
#
# Images are hosted on Cloudflare R2 (S3-compatible object storage,
# bucket "carousel-images", public via its R2.dev URL) — NOT a
# Cloudflare quick-tunnel. Switched 2026-07-27 after the tunnel proved
# too unreliable for a 4x/day unattended cron job: it changes hostname
# every restart, dies/flaps unpredictably, and a fresh restart sometimes
# needs 60+ seconds (or a second restart) before Cloudflare's edge
# actually routes to it — real failures we hit live building this. R2
# removes the dependency entirely: once uploaded, a file is served by
# Cloudflare's normal infrastructure, not this laptop's tunnel, so it
# stays reachable even if the laptop later goes offline. (publish-clip.sh's
# video/Reels branch still uses the tunnel — untouched, not migrated.)
#
# The webhook itself responds immediately ("Workflow was started", n8n
# responseMode=onReceived) — it does NOT wait for the actual Instagram
# publish to finish before answering. Rather than change the workflow's
# response mode (which requires a full n8n restart to take effect, per
# [[project_publish_pipeline]]'s gotcha #7, briefly taking down every
# other active workflow), this script polls n8n's own event log file
# for this workflow's real terminal status after firing — same
# technique used to debug this pipeline live on 2026-07-25/26.
#
# Usage:
#   ./scripts/publish-carousel-instagram.sh <out-dir-with-slide-pngs> <caption-file-path>
#
# First arg accepts EITHER "out/<slot>" (matching how every other step
# in this pipeline refers to a render dir) OR the bare "<slot>" — used
# as the R2 object key prefix, doesn't need to strip "out/" for R2 (no
# path-collision risk like the old tunnel had), but stripped anyway for
# tidier object keys.
#
# Caption is a FILE PATH, not inline text — same --content-file
# convention this pipeline already uses for LinkedIn posting (see
# docs/CAROUSEL_PIPELINE.md / the cron prompt's step 12 note), for the
# same reason: a caption containing "$" or backticks passed as a raw
# shell argument is one naive caller away from silent corruption. Read
# via `cat`/command-substitution here is safe (no re-interpretation of
# the content, unlike `echo`) — only WRITING with echo is the unsafe
# operation this convention guards against.
#
# Example:
#   ./scripts/publish-carousel-instagram.sh out/2026-07-27-08h /tmp/post-content.txt

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
[ -f "$SCRIPT_DIR/../.env" ] && { set -a; source "$SCRIPT_DIR/../.env"; set +a; }

OUT_SUBDIR="$1"
CAPTION_FILE="$2"
if [ ! -f "$CAPTION_FILE" ]; then
  echo "ERROR: caption file not found: $CAPTION_FILE" >&2
  exit 1
fi
CAPTION=$(cat "$CAPTION_FILE")

PROJECT_ROOT="/Users/openclaw/auto-video-remotion-pipeline"
OUT_DIR="$PROJECT_ROOT/$OUT_SUBDIR"
KEY_PREFIX="${OUT_SUBDIR#out/}"
IG_USER_ID="${IG_USER_ID:?IG_USER_ID not set - check .env}"
N8N_BASE_URL="${N8N_BASE_URL:-http://localhost:5678}"
N8N_WEBHOOK="$N8N_BASE_URL/webhook/ig-carousel-publish"
IG_WORKFLOW_ID="c9a40293-0af5-4dcf-be83-2c5e13eca225"
EVENT_LOG="/Users/openclaw/n8n-data/.n8n/n8nEventLog.log"
: "${R2_ACCOUNT_ID:?R2_ACCOUNT_ID not set - check .env}"
: "${R2_ACCESS_KEY_ID:?R2_ACCESS_KEY_ID not set - check .env}"
: "${R2_SECRET_ACCESS_KEY:?R2_SECRET_ACCESS_KEY not set - check .env}"
: "${R2_BUCKET:?R2_BUCKET not set - check .env}"
: "${R2_ENDPOINT:?R2_ENDPOINT not set - check .env}"
: "${R2_PUBLIC_URL:?R2_PUBLIC_URL not set - check .env}"

# 1. Collect slide-N.png files in numeric order. Instagram carousels
# need 2-10 images — carousel-render-deck.js already enforces a
# 3-9 slide deck (see docs/CAROUSEL_PIPELINE.md), so any valid rendered
# deck fits, but check anyway rather than let Meta's API reject it with
# a less obvious error.
SLIDE_FILES=()
while IFS= read -r f; do SLIDE_FILES+=("$f"); done < <(cd "$OUT_DIR" && ls slide-*.png 2>/dev/null | sort -t- -k2 -n)
if [ "${#SLIDE_FILES[@]}" -lt 2 ] || [ "${#SLIDE_FILES[@]}" -gt 10 ]; then
  echo "ERROR: found ${#SLIDE_FILES[@]} slide-*.png files in $OUT_DIR - need 2-10 for an Instagram carousel." >&2
  exit 1
fi

# 2. n8n itself must already be running (same policy as publish-clip.sh
# - n8n's own boot is slow/flaky, don't auto-start it from here).
if ! curl -s -o /dev/null -w "%{http_code}" "$N8N_BASE_URL" | grep -q 200; then
  echo "ERROR: n8n is not reachable at $N8N_BASE_URL - start it first." >&2
  exit 1
fi

# 3. Upload each slide to R2 and build the public URL list, verifying
# each one is actually fetchable afterward (cheap insurance — an upload
# can "succeed" from the client's perspective while the object still
# takes a moment to propagate to the public URL's edge).
echo "Uploading ${#SLIDE_FILES[@]} slides to R2..."
IMAGE_URLS_FILE=$(mktemp /tmp/ig-image-urls.XXXXXX.json)
python3 - "$OUT_DIR" "$KEY_PREFIX" "$IMAGE_URLS_FILE" "${SLIDE_FILES[@]}" << 'PYEOF'
import boto3, json, os, ssl, sys, time, urllib.request

# python.org's macOS Python build doesn't always trust the system CA
# store out of the box (a known, unrelated-to-us quirk) — urlopen()
# failed every verification attempt with CERTIFICATE_VERIFY_FAILED even
# though the exact same URL was genuinely reachable (confirmed via
# curl, which uses the system's own CA store). Build an explicit SSL
# context from certifi's bundle so this check doesn't depend on
# whichever Python install happens to run it.
try:
    import certifi
    ssl_context = ssl.create_default_context(cafile=certifi.where())
except ImportError:
    ssl_context = ssl.create_default_context()

out_dir, key_prefix, urls_file = sys.argv[1], sys.argv[2], sys.argv[3]
slide_files = sys.argv[4:]

r2 = boto3.client(
    "s3",
    endpoint_url=os.environ["R2_ENDPOINT"],
    aws_access_key_id=os.environ["R2_ACCESS_KEY_ID"],
    aws_secret_access_key=os.environ["R2_SECRET_ACCESS_KEY"],
    region_name="auto",
)
bucket = os.environ["R2_BUCKET"]
public_base = os.environ["R2_PUBLIC_URL"].rstrip("/")

urls = []
for f in slide_files:
    key = f"{key_prefix}/{f}"
    with open(os.path.join(out_dir, f), "rb") as fh:
        r2.put_object(Bucket=bucket, Key=key, Body=fh.read(), ContentType="image/png")
    url = f"{public_base}/{key}"
    # verify it's actually publicly fetchable before trusting it, same
    # spirit as the old tunnel's check_reachable — a few retries with a
    # short backoff, since edge propagation can take a beat.
    # R2.dev's public URL blocks the default Python urllib User-Agent
    # ("Python-urllib/3.x") as bot protection — the exact same failure
    # class already documented in this repo for Pexels (403, not a real
    # reachability problem). Same fix: send a real browser-like UA.
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    ok = False
    for attempt in range(5):
        try:
            with urllib.request.urlopen(req, timeout=8, context=ssl_context) as resp:
                if resp.status == 200:
                    ok = True
                    break
        except Exception:
            pass
        time.sleep(2)
    if not ok:
        print(f"ERROR: uploaded {key} but it never became publicly reachable at {url}", file=sys.stderr)
        sys.exit(1)
    urls.append(url)

with open(urls_file, "w") as f:
    json.dump(urls, f)
PYEOF

IMAGE_URLS=$(cat "$IMAGE_URLS_FILE")
rm -f "$IMAGE_URLS_FILE"
echo "All slides uploaded and verified reachable on R2."

# 4. Build the JSON payload via python, never bash echo/heredoc
# interpolation of the caption - a plain `echo "$CAPTION" > file` (or
# even building the JSON string in bash then echoing it) is NOT safe:
# bash's echo can interpret backslash sequences and mangle an already-
# escaped "\n" into a raw control-character byte, which n8n's JSON body
# parser then rejects outright (caught 2026-07-25/26 on this exact
# pipeline - see docs/CAROUSEL_PIPELINE.md). Only python's json.dump
# writing straight to a file, no bash round-trip, is safe here.
PAYLOAD_FILE=$(mktemp /tmp/ig-carousel-payload.XXXXXX.json)
python3 - "$IG_USER_ID" "$CAPTION" "$PAYLOAD_FILE" "$IMAGE_URLS" << 'PYEOF'
import json, sys
ig_user_id, caption, payload_file, image_urls_json = sys.argv[1:5]
payload = {"igUserId": ig_user_id, "caption": caption, "imageUrls": json.loads(image_urls_json)}
with open(payload_file, "w") as f:
    json.dump(payload, f)
PYEOF

# 6. Note the current time (as a real epoch number, not a string we'd
# have to lexically compare against differently-formatted/timezoned log
# timestamps - that comparison was wrong in an earlier draft of this
# script and would have kept matching a STALE terminal event from a
# previous run instead of this one, the exact bug this polling step
# exists to avoid).
FIRE_EPOCH=$(python3 -c "import time; print(time.time())")

RESPONSE=$(curl -s -X POST "$N8N_WEBHOOK" -H "Content-Type: application/json" --data-binary "@$PAYLOAD_FILE" -w "\nHTTP_STATUS:%{http_code}\n")
echo "$RESPONSE"
rm -f "$PAYLOAD_FILE"

if ! echo "$RESPONSE" | grep -q "HTTP_STATUS:200"; then
  echo "ERROR: webhook POST itself failed (see response above)." >&2
  exit 1
fi

# 7. Poll n8n's event log for this workflow's real terminal status -
# the webhook's own HTTP response only confirms n8n ACCEPTED the
# trigger (responseMode=onReceived), not that Instagram publishing
# actually succeeded. Times out after 90s (the wait+poll-status loop
# inside the workflow itself budgets ~10-30s in practice for images).
echo "Waiting for the actual Instagram publish result..."
for i in $(seq 1 30); do
  RESULT=$(python3 - "$EVENT_LOG" "$IG_WORKFLOW_ID" "$FIRE_EPOCH" << 'PYEOF'
import json, sys, datetime

event_log, workflow_id, fire_epoch = sys.argv[1], sys.argv[2], float(sys.argv[3])
latest = None
try:
    with open(event_log) as f:
        for line in f:
            try:
                d = json.loads(line)
            except Exception:
                continue
            if d.get("payload", {}).get("workflowId") != workflow_id:
                continue
            if d.get("eventName") not in ("n8n.workflow.success", "n8n.workflow.failed"):
                continue
            ts = datetime.datetime.fromisoformat(d["ts"]).timestamp()
            if ts >= fire_epoch:
                latest = d
except FileNotFoundError:
    pass

if latest:
    # compact separators (no spaces) so the grep below matches reliably -
    # json.dumps' DEFAULT separator is ": " (colon-SPACE), and the
    # earlier version of this script's grep pattern had no space,
    # silently misreporting a real n8n.workflow.success as a failure
    # (caught 2026-07-27: execution 963 genuinely succeeded and posted
    # to Instagram for real, but this script told the caller it failed).
    print(json.dumps(latest, separators=(",", ":")))
PYEOF
)
  if [ -n "$RESULT" ]; then
    echo "$RESULT"
    if echo "$RESULT" | grep -q '"eventName":"n8n.workflow.success"'; then
      echo "SUCCESS: Instagram carousel published."
      exit 0
    else
      echo "ERROR: Instagram carousel publish FAILED - see event above for the failing node/message." >&2
      exit 1
    fi
  fi
  sleep 3
done

echo "ERROR: no terminal result seen in the event log after 90s - check n8n's Executions tab for workflow '$IG_WORKFLOW_ID' manually." >&2
exit 1

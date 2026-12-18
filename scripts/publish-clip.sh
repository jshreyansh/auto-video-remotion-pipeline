#!/bin/bash
# Publishes a rendered clip to YouTube + Instagram via the local n8n
# "Clip Lane Publisher" workflow (production webhook, no manual n8n
# clicks needed). Handles the local file server + Cloudflare tunnel
# (which Instagram's API needs a public video_url from) automatically,
# including restarting the tunnel if it's gone stale.
#
# Usage:
#   ./scripts/publish-clip.sh <video-filename-in-out-dir> "<title>" "<description>" "<igCaption>"
#
# Example:
#   ./scripts/publish-clip.sh clip-kunal-second-order-question.mp4 \
#     "Only 10% of smart people can answer this question" \
#     "Kunal Shah on second-order thinking. Source: The Ranveer Show / Lenny's Podcast · YouTube" \
#     "Only 10% of smart people can answer this question 🔥"

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
[ -f "$SCRIPT_DIR/../.env" ] && { set -a; source "$SCRIPT_DIR/../.env"; set +a; }

VIDEO_FILENAME="$1"
TITLE="$2"
DESCRIPTION="$3"
IG_CAPTION="$4"

OUT_DIR="/Users/openclaw/auto-video-remotion-pipeline/out"
VIDEO_PATH="$OUT_DIR/$VIDEO_FILENAME"
STATIC_PORT="${STATIC_SERVER_PORT:-8787}"
IG_USER_ID="${IG_USER_ID:?IG_USER_ID not set - check .env}"
N8N_BASE_URL="${N8N_BASE_URL:-http://localhost:5678}"
N8N_WEBHOOK="$N8N_BASE_URL/webhook/clip-publish"
TUNNEL_LOG="/Users/openclaw/n8n-data/cloudflared-$$.log"
TUNNEL_URL_FILE="/Users/openclaw/n8n-data/tunnel_url.txt"

if [ ! -f "$VIDEO_PATH" ]; then
  echo "ERROR: video not found at $VIDEO_PATH" >&2
  exit 1
fi

# 1. Ensure n8n itself is reachable (this should normally already be
# running persistently in the background; we don't auto-start it here
# since n8n's own boot is slow/flaky - just fail clearly if it's down).
if ! curl -s -o /dev/null -w "%{http_code}" "$N8N_BASE_URL" | grep -q 200; then
  echo "ERROR: n8n is not reachable at $N8N_BASE_URL - start it first." >&2
  exit 1
fi

# 2. Ensure the local static file server for out/ is running.
if ! curl -s -o /dev/null -w "%{http_code}" "http://localhost:$STATIC_PORT/" | grep -q 200; then
  echo "Starting local static file server on port $STATIC_PORT..."
  (cd "$OUT_DIR" && nohup python3 -m http.server "$STATIC_PORT" > /Users/openclaw/n8n-data/static-server.log 2>&1 &)
  sleep 2
fi

# 3. Ensure we have a LIVE tunnel URL (Cloudflare quick tunnels can die
# silently while the process stays running, so always verify liveness
# rather than trusting a cached URL).
TUNNEL_URL=""
if [ -f "$TUNNEL_URL_FILE" ]; then
  CANDIDATE=$(cat "$TUNNEL_URL_FILE")
  if curl -s -o /dev/null -w "%{http_code}" "$CANDIDATE/$VIDEO_FILENAME" | grep -q 200; then
    TUNNEL_URL="$CANDIDATE"
  fi
fi

if [ -z "$TUNNEL_URL" ]; then
  echo "No live tunnel found - starting a fresh one..."
  # Deliberately NOT pkill-ing the old cloudflared process here (was here
  # until 2026-07-29). Real incident: publishing 7 clips back-to-back, each
  # call's liveness check on the cached URL raced with n8n/Instagram still
  # asynchronously downloading the PREVIOUS clip's video through that same
  # tunnel - killing "the old, presumed-dead tunnel" killed an in-flight
  # download and produced 5 silent-looking "Workflow was started" responses
  # that actually failed with Instagram's HTTP 530 video-download error.
  # Multiple cloudflared quick-tunnel processes can coexist against the same
  # local static-file port with no conflict (each just gets its own random
  # hostname), so there's no need to kill the old one - just leave it
  # running and let it expire on its own. Leftover processes are a minor,
  # harmless resource cost; a killed in-flight publish is not.
  nohup cloudflared tunnel --url "http://localhost:$STATIC_PORT" > "$TUNNEL_LOG" 2>&1 &
  for i in $(seq 1 30); do
    TUNNEL_URL=$(grep -o "https://[a-zA-Z0-9.-]*\.trycloudflare\.com" "$TUNNEL_LOG" | head -1 || true)
    [ -n "$TUNNEL_URL" ] && break
    sleep 1
  done
  if [ -z "$TUNNEL_URL" ]; then
    echo "ERROR: could not get a tunnel URL after 30s - check $TUNNEL_LOG" >&2
    exit 1
  fi
  echo "$TUNNEL_URL" > "$TUNNEL_URL_FILE"
  # give the tunnel a moment to become reachable end-to-end
  sleep 3
fi

VIDEO_URL="$TUNNEL_URL/$VIDEO_FILENAME"
echo "Using tunnel: $VIDEO_URL"

# 4. Fire the production webhook.
RESPONSE=$(curl -s -X POST "$N8N_WEBHOOK" \
  -H "Content-Type: application/json" \
  -d "{
    \"videoPath\": \"$VIDEO_PATH\",
    \"title\": $(python3 -c "import json,sys; print(json.dumps(sys.argv[1]))" "$TITLE"),
    \"description\": $(python3 -c "import json,sys; print(json.dumps(sys.argv[1]))" "$DESCRIPTION"),
    \"igCaption\": $(python3 -c "import json,sys; print(json.dumps(sys.argv[1]))" "$IG_CAPTION"),
    \"videoUrl\": \"$VIDEO_URL\",
    \"igUserId\": \"$IG_USER_ID\"
  }" -w "\nHTTP_STATUS:%{http_code}\n")

echo "$RESPONSE"

#!/bin/bash
# One tick of the weekend content-strategy experiment loop. Invoked by
# launchd (see ~/Library/LaunchAgents/com.cliplane.weekendstrategy.plist).
# Pure mechanical publish step - deliberately NOT an AI-driven loop like
# experiments/run-cycle.sh, because there's no editorial judgment left to
# make: all 18 clips were sourced, built, and QA'd by hand before this
# loop started (see experiments/weekend-strategy-log.json). This script
# only has to reliably do the boring part: find the next queued clip,
# publish it, verify it, record it.
#
# launchd invokes this with a minimal PATH that excludes Homebrew's bin
# dir - this bit the daily hook-experiment loop for a full week
# (2026-07-25 to 2026-08-01) before the root cause was found. Fixed here
# from the start.
set -uo pipefail
export PATH="/opt/homebrew/bin:/usr/local/bin:$PATH"

REPO=/Users/openclaw/auto-video-remotion-pipeline
LOG_DIR=/Users/openclaw/n8n-data/weekend-strategy-logs
mkdir -p "$LOG_DIR"
cd "$REPO"
[ -f "$REPO/.env" ] && { set -a; source "$REPO/.env"; set +a; }
IG_USER_ID="${IG_USER_ID:?IG_USER_ID not set - check .env}"

STATE_FILE="$REPO/experiments/weekend-strategy-log.json"
STATIC_PORT="${STATIC_SERVER_PORT:-8787}"
N8N_BASE_URL="${N8N_BASE_URL:-http://localhost:5678}"
TUNNEL_LOG="/Users/openclaw/n8n-data/cloudflared-weekend-$$.log"
TUNNEL_URL_FILE="/Users/openclaw/n8n-data/tunnel_url.txt"
OUT_DIR="$REPO/out"

log() { echo "[$(date '+%F %T')] $*" >> "$LOG_DIR/$(date +%Y-%m-%d).log"; }

# 1. n8n reachable?
if ! curl -s -o /dev/null -w "%{http_code}" "$N8N_BASE_URL" | grep -q 200; then
  log "ERROR: n8n not reachable at $N8N_BASE_URL - skipping this tick, will retry next interval."
  exit 1
fi

# 2. static file server for out/ running?
if ! curl -s -o /dev/null -w "%{http_code}" "http://localhost:$STATIC_PORT/" | grep -q 200; then
  log "Starting static file server on port $STATIC_PORT..."
  (cd "$OUT_DIR" && nohup python3 -m http.server "$STATIC_PORT" > /Users/openclaw/n8n-data/static-server.log 2>&1 &)
  sleep 2
fi

# 3. Tunnel liveness - launchd ticks are HOURS apart (post_spacing_hours:
# 3 in the state file), long enough that a cached tunnel URL is not safe
# to trust blindly (same class of staleness that stuck the daily loop).
# Verify against a real file, restart if dead. Unique per-invocation log
# file (not a shared name) - a shared log file across concurrent
# cloudflared processes corrupted a tunnel_url.txt read earlier this
# session (2026-08-01), don't repeat that.
NEXT_FILE=$(python3 -c "
import json
d = json.load(open('$STATE_FILE'))
q = [c for c in d['clips'] if c['status'] == 'queued']
print(q[0]['slug'] + '.mp4' if q else '')
")

if [ -z "$NEXT_FILE" ]; then
  log "No queued clips remain - experiment batch complete. Nothing to do."
  exit 0
fi

TUNNEL_URL=""
if [ -f "$TUNNEL_URL_FILE" ]; then
  CANDIDATE=$(cat "$TUNNEL_URL_FILE")
  if curl -s -o /dev/null -w "%{http_code}" "$CANDIDATE/$NEXT_FILE" | grep -q 200; then
    TUNNEL_URL="$CANDIDATE"
  fi
fi

if [ -z "$TUNNEL_URL" ]; then
  log "No live tunnel found - starting a fresh one..."
  nohup cloudflared tunnel --url "http://localhost:$STATIC_PORT" > "$TUNNEL_LOG" 2>&1 &
  for i in $(seq 1 30); do
    TUNNEL_URL=$(grep -o "https://[a-zA-Z0-9.-]*\.trycloudflare\.com" "$TUNNEL_LOG" | head -1 || true)
    [ -n "$TUNNEL_URL" ] && break
    sleep 1
  done
  if [ -z "$TUNNEL_URL" ]; then
    log "ERROR: could not get a tunnel URL after 30s - check $TUNNEL_LOG. Skipping this tick."
    exit 1
  fi
  echo "$TUNNEL_URL" > "$TUNNEL_URL_FILE"
  sleep 3
fi

# 4. Verify the render actually exists on disk before trying to publish it.
if [ ! -f "$OUT_DIR/$NEXT_FILE" ]; then
  log "ERROR: $NEXT_FILE not found in out/ - state file says queued but render is missing. Skipping this tick, needs human attention."
  exit 1
fi

# 5. Publish via the existing, proven ig-only-publish webhook (same one
# scripts/ig-only-one.sh uses) - direct curl here instead of shelling out
# to that script, since the tunnel liveness check above already did its
# job and we want our own verification against weekend-strategy-log.json,
# not that script's generic caption-substring check.
IG_CAPTION=$(python3 -c "
import json
d = json.load(open('$STATE_FILE'))
c = next(c for c in d['clips'] if c['slug'] + '.mp4' == '$NEXT_FILE')
print(c['ig_caption'])
")

RESP=$(curl -s -X POST "$N8N_BASE_URL/webhook/ig-only-publish" \
  -H "Content-Type: application/json" \
  -d "{
    \"videoUrl\": \"$TUNNEL_URL/$NEXT_FILE\",
    \"igCaption\": $(python3 -c "import json,sys; print(json.dumps(sys.argv[1]))" "$IG_CAPTION"),
    \"igUserId\": \"$IG_USER_ID\"
  }" -w "\nHTTP_STATUS:%{http_code}")
log "Publish response for $NEXT_FILE: $RESP"

# 6. Verify against ig-list-media (real post appeared), not just the
# fire-and-forget webhook ack - same discipline used for every publish
# this session.
sleep 25
MATCH=$(curl -s "$N8N_BASE_URL/webhook/ig-list-media" | python3 -c "
import json, sys
d = json.load(sys.stdin)
items = d.get('data', d if isinstance(d, list) else [])
if not items:
    print('MISSING'); sys.exit()
newest = items[0]
cap_expected = sys.argv[1][:30]
print(('OK ' + newest['id']) if (newest.get('caption') or '').startswith(cap_expected) else 'MISSING')
" "$IG_CAPTION")
log "Verify result for $NEXT_FILE: $MATCH"

if [[ "$MATCH" == OK* ]]; then
  MEDIA_ID="${MATCH#OK }"
  python3 -c "
import json
from datetime import datetime, timezone
d = json.load(open('$STATE_FILE'))
for c in d['clips']:
    if c['slug'] + '.mp4' == '$NEXT_FILE':
        c['status'] = 'posted'
        c['media_id'] = '$MEDIA_ID'
        c['posted_at'] = datetime.now(timezone.utc).isoformat()
        break
json.dump(d, open('$STATE_FILE', 'w'), indent=2)
"
  log "SUCCESS: $NEXT_FILE posted, media_id=$MEDIA_ID"
else
  log "FAILED to verify $NEXT_FILE posted - leaving status=queued for retry next tick. Investigate if this repeats 3+ times."
  exit 1
fi

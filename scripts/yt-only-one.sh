#!/bin/bash
# Publish ONE clip to YouTube only via yt-retry-upload webhook, verify id.
# Usage: yt-only-one.sh <gap_seconds> <file> <title> <desc>
set -uo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
[ -f "$SCRIPT_DIR/../.env" ] && { set -a; source "$SCRIPT_DIR/../.env"; set +a; }
N8N_BASE_URL="${N8N_BASE_URL:-http://localhost:5678}"

# Content ID claim check (added 2026-07-13 after the Echo Sax End global
# block): wait ~3 min for YouTube's scan, then verify the upload is still
# publicly available. A blocked video = stop the whole chained batch.
claim_check() {
  local YTID="$1"
  [ -z "$YTID" ] || [ "$YTID" = "FAIL" ] && return 0
  sleep 180
  local AV=$(yt-dlp --no-warnings --print "%(availability)s" "https://youtu.be/$YTID" 2>&1 | tail -1)
  if echo "$AV" | grep -qiE "unavailable|not available"; then
    echo "RESULT: $YTID YT_BLOCKED (Content ID?) — STOPPING BATCH"
    return 1
  fi
  echo "CLAIM_CHECK: $YTID availability=$AV"
  return 0
}

GAP="$1"; FILE="$2"; TITLE="$3"; DESC="$4"
DB=~/n8n-data/.n8n/database.sqlite
WF="${YT_RETRY_WORKFLOW_ID:?YT_RETRY_WORKFLOW_ID not set - check .env}"
sleep "$GAP"
BEFORE=$(sqlite3 $DB "SELECT COALESCE(MAX(id),0) FROM execution_entity WHERE workflowId='$WF';")
curl -s -X POST "$N8N_BASE_URL/webhook/yt-retry-upload" \
  -H "Content-Type: application/json" \
  -d "{
    \"videoPath\": \"/Users/openclaw/auto-video-remotion-pipeline/out/$FILE\",
    \"title\": $(python3 -c "import json,sys; print(json.dumps(sys.argv[1]))" "$TITLE"),
    \"description\": $(python3 -c "import json,sys; print(json.dumps(sys.argv[1]))" "$DESC")
  }" -o /dev/null -w "HTTP:%{http_code}\n"
sleep 25
for i in $(seq 1 30); do
  LATEST=$(sqlite3 $DB "SELECT COALESCE(MAX(id),0) FROM execution_entity WHERE workflowId='$WF';")
  if [ "$LATEST" -gt "$BEFORE" ]; then
    ST=$(sqlite3 $DB "SELECT status FROM execution_entity WHERE id=$LATEST;")
    if [ "$ST" = "success" ] || [ "$ST" = "error" ]; then
      sqlite3 $DB "SELECT data FROM execution_data WHERE executionId=$LATEST;" > /tmp/exec_yt.json
      OUT=$(python3 - "$FILE" "$ST" << 'PYEOF'
import json, sys
fname, status = sys.argv[1], sys.argv[2]
data = json.load(open('/tmp/exec_yt.json'))
yt = None
for i, item in enumerate(data):
    if isinstance(item, str) and item == 'youtube#video':
        for j in range(max(0,i-8), min(len(data), i+8)):
            if isinstance(data[j], str) and len(data[j]) == 11 and data[j] != 'youtube#vid':
                yt = data[j]; break
print(f"RESULT: {fname} status={status} yt={yt or 'FAIL'}")
sys.exit(0 if (yt and status == 'success') else 1)
PYEOF
      )
      RC=$?
      echo "$OUT"
      [ $RC -ne 0 ] && exit $RC
      YTID=$(echo "$OUT" | grep -o 'yt=[A-Za-z0-9_-]\{11\}' | head -1 | cut -d= -f2)
      claim_check "$YTID" || exit 1
      exit 0
    fi
  fi
  sleep 10
done
echo "RESULT: $FILE TIMEOUT"; exit 1

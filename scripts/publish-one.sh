#!/bin/bash
# Publish ONE clip (YT+IG) with a leading gap, verify both outcomes, exit.
# Usage: publish-one.sh <gap_seconds> <file> <title> <desc> <igcaption>
set -uo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
[ -f "$SCRIPT_DIR/../.env" ] && { set -a; source "$SCRIPT_DIR/../.env"; set +a; }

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

GAP="$1"; FILE="$2"; TITLE="$3"; DESC="$4"; IG="$5"
DB=~/n8n-data/.n8n/database.sqlite
cd /Users/openclaw/auto-video-remotion-pipeline

sleep "$GAP"
BEFORE=$(sqlite3 $DB "SELECT COALESCE(MAX(id),0) FROM execution_entity WHERE workflowId='$CLIP_LANE_WORKFLOW_ID';")
./scripts/publish-clip.sh "$FILE" "$TITLE" "$DESC" "$IG" || { echo "RESULT: $FILE PUBLISH_SCRIPT_FAILED"; exit 1; }
sleep 30
for i in $(seq 1 30); do
  LATEST=$(sqlite3 $DB "SELECT COALESCE(MAX(id),0) FROM execution_entity WHERE workflowId='$CLIP_LANE_WORKFLOW_ID';")
  if [ "$LATEST" -gt "$BEFORE" ]; then
    ST=$(sqlite3 $DB "SELECT status FROM execution_entity WHERE id=$LATEST;")
    if [ "$ST" = "success" ] || [ "$ST" = "error" ]; then
      sqlite3 $DB "SELECT data FROM execution_data WHERE executionId=$LATEST;" > /tmp/exec_one.json
      OUT=$(python3 - "$FILE" "$IG_USER_ID" << 'PYEOF'
import json, sys
fname = sys.argv[1]
ig_user_id = sys.argv[2]
data = json.load(open('/tmp/exec_one.json'))
d = data[2]
def r(x):
    if isinstance(x, str) and x.isdigit() and int(x) < len(data): return data[int(x)]
    return x
yt = None
for i, item in enumerate(data):
    if isinstance(item, str) and item == 'youtube#video':
        for j in range(max(0,i-8), min(len(data), i+8)):
            if isinstance(data[j], str) and len(data[j]) == 11:
                yt = data[j]; break
err = ''
if 'error' in d:
    e = r(d['error'])
    if isinstance(e, dict): err = str(r(e.get('description','')))
container = [x for x in data if isinstance(x, str) and x.isdigit() and len(x) > 12 and x != ig_user_id]
ig_ok = 'error' not in d
print(f"RESULT: {fname} yt={yt or 'FAIL'} ig={'OK' if ig_ok else 'FAIL:'+err[:60]} containers={container[:2]}")
sys.exit(0 if (yt and ig_ok) else 1)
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
  sleep 15
done
echo "RESULT: $FILE TIMEOUT"
exit 1

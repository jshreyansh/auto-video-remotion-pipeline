#!/bin/bash
# Publish ONE clip to Instagram only via the ig-only-publish webhook.
# Usage: ig-only-one.sh <gap_seconds> <filename-in-out> <igcaption>
set -uo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
[ -f "$SCRIPT_DIR/../.env" ] && { set -a; source "$SCRIPT_DIR/../.env"; set +a; }
N8N_BASE_URL="${N8N_BASE_URL:-http://localhost:5678}"
IG_USER_ID="${IG_USER_ID:?IG_USER_ID not set - check .env}"

GAP="$1"; FILE="$2"; IG="$3"
TUNNEL=$(cat ~/n8n-data/tunnel_url.txt)
sleep "$GAP"
RESP=$(curl -s -X POST "$N8N_BASE_URL/webhook/ig-only-publish" \
  -H "Content-Type: application/json" \
  -d "{
    \"videoUrl\": \"$TUNNEL/$FILE\",
    \"igCaption\": $(python3 -c "import json,sys; print(json.dumps(sys.argv[1]))" "$IG"),
    \"igUserId\": \"$IG_USER_ID\"
  }" -w "\nHTTP_STATUS:%{http_code}")
echo "$RESP" | tail -1
sleep 20
# verify: newest media caption matches
MATCH=$(curl -s "$N8N_BASE_URL/webhook/ig-list-media" | python3 -c "
import json, sys
cap_expected = sys.argv[1][:40]
d = json.load(sys.stdin)
items = d.get('data', d if isinstance(d, list) else [])
newest = items[0]
print('OK ' + newest['id'] if (newest.get('caption') or '').startswith(cap_expected) else 'MISSING')
" "$IG")
echo "RESULT: $FILE ig=$MATCH"
[[ "$MATCH" == OK* ]] || exit 1

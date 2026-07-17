#!/bin/bash
# Polls the IG media list until the hook-test-B post appears, then prints its
# id/timestamp/permalink. Exits non-zero on timeout (~10 min).
for i in $(seq 1 30); do
  R=$(curl -s "http://localhost:5678/webhook/ig-list-media?limit=3" || true)
  if echo "$R" | grep -q "Would you rather hire 5 engineers"; then
    echo "FOUND"
    echo "$R" | python3 -c "
import json, sys
d = json.load(sys.stdin)
m = [x for x in d['data'] if 'Would you rather hire' in (x.get('caption') or '')][0]
print(m['id'], m['timestamp'], m['permalink'])
"
    exit 0
  fi
  sleep 20
done
echo "TIMEOUT_NOT_FOUND"
exit 1

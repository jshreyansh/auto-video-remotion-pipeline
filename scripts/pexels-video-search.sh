#!/bin/bash
# Pexels Video Search + best-portrait-file picker
# Usage: ./pexels-video-search.sh "query" [per_page]
# Prints one line per result: <video_id> <duration_s> <best_file_url>

QUERY="$1"
PER_PAGE="${2:-5}"

if [ -z "$QUERY" ]; then
  echo "Usage: pexels-video-search.sh <query> [per_page]"
  exit 1
fi

if [ -z "$PEXELS_API_KEY" ]; then
  echo "Error: PEXELS_API_KEY is not set" >&2
  exit 1
fi

ENCODED=$(python3 -c "import urllib.parse,sys; print(urllib.parse.quote(sys.argv[1]))" "$QUERY")

curl -s -H "Authorization: $PEXELS_API_KEY" \
  "https://api.pexels.com/videos/search?query=${ENCODED}&orientation=portrait&per_page=${PER_PAGE}" \
| python3 -c '
import json, sys
d = json.load(sys.stdin)
for v in d.get("videos", []):
    files = [f for f in v["video_files"] if f["file_type"] == "video/mp4" and f["height"] >= f["width"]]
    if not files:
        continue
    best = min(files, key=lambda f: abs(f["width"] - 1080))
    print(v["id"], v["duration"], best["link"])
'

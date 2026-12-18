#!/bin/bash
# Renders the Tacit YC demo. Usage: bash render.sh <version>
set -e
cd "$(dirname "$0")"
V="${1:-v5}"
../../node_modules/.bin/remotion render tacit-yc-demo.tsx TacitYCDemo "../../out/tacit/tacit-yc-demo-$V.mp4" \
  --codec h264 --crf 18 --audio-codec aac --concurrency 3 \
  --browser-executable="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
echo "Rendered out/tacit/tacit-yc-demo-$V.mp4"

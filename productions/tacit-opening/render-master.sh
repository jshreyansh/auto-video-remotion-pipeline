#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"
remotion="../../node_modules/.bin/remotion"
browser="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
tail="public/tacit-opening/video/tacit-editorial-tail-precomp-approved-v2.mp4"
master="../../out/tacit/tacit-opening-hybrid-v13-approved-vo-hd.mp4"

# Render the complex news/photo/rail scene in a fresh browser session, then
# composite its plate with the Blender ident and music in a separate session.
"$remotion" render tacit-opening.tsx TacitEditorialTail "$tail" \
  --browser-executable="$browser" --codec h264 --crf 18 --concurrency 3
"$remotion" render tacit-opening.tsx TacitOpening "$master" \
  --browser-executable="$browser" --codec h264 --crf 18 --concurrency 2

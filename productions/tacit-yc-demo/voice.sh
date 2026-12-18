#!/bin/bash
# Voices every line of the Tacit YC demo with Cartesia (Daniel), into public/yc/,
# with word timestamps (vo/<line>.words.json) for timing the cut.
set -e
cd "$(dirname "$0")"
set -a; . ../../.env; set +a
export TACIT_VO_VOICE=47c38ca4-5f35-497b-b1a3-415245fb35e1   # Cartesia stock voice "Daniel"
for f in 01c 02b 10 11 03 04 05 07 09 12 14 13 08c; do
  python3 tts_ts.py vo/$f.txt vo/$f.wav >/dev/null
  cp vo/$f.wav public/yc/$f.wav
  printf '%-4s %5.2fs  %s\n' "$f" "$(ffprobe -v error -show_entries format=duration -of csv=p=0 vo/$f.wav)" "$(cut -c1-60 vo/$f.txt)"
done
echo "Voiced 13 lines (Daniel), with word timestamps."

#!/bin/bash
# Generate narration audio from a text file (one segment per line).
# Usage: generate-audio.sh <input-text-file> [output-dir]
set -euo pipefail

INPUT_FILE="${1:-}"
OUTPUT_DIR="${2:-output}"

if [ -z "$INPUT_FILE" ] || [ ! -f "$INPUT_FILE" ]; then
  echo "Usage: generate-audio.sh <input-text-file> [output-dir]"
  exit 1
fi

mkdir -p "$OUTPUT_DIR"

# 1. Generate one .aiff per line via macOS `say`
N=0
while IFS= read -r LINE || [ -n "$LINE" ]; do
  [ -z "$LINE" ] && continue
  SEGMENT=$(printf "segment%02d" "$N")
  echo "Generating $SEGMENT: $LINE"
  say -v Samantha -r 175 -o "$OUTPUT_DIR/${SEGMENT}.aiff" "$LINE"
  N=$((N + 1))
done < "$INPUT_FILE"

# 2. Convert all .aiff to .wav at 48kHz stereo
for f in "$OUTPUT_DIR"/segment*.aiff; do
  ffmpeg -y -i "$f" -ar 48000 -ac 2 "${f%.aiff}.wav"
done

# 3. Concatenate segments into final-audio.m4a
CONCAT_LIST="$OUTPUT_DIR/concat-list.txt"
: > "$CONCAT_LIST"
for f in "$OUTPUT_DIR"/segment*.wav; do
  echo "file '$(basename "$f")'" >> "$CONCAT_LIST"
done

ffmpeg -y -f concat -safe 0 -i "$CONCAT_LIST" -c:a aac -b:a 192k "$OUTPUT_DIR/final-audio.m4a"

# 4. Echo segment durations for caption timing
echo ""
echo "Segment durations:"
for f in "$OUTPUT_DIR"/segment*.wav; do
  DURATION=$(ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "$f")
  echo "  $(basename "$f"): ${DURATION}s"
done

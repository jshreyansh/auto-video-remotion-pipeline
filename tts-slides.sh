#!/bin/bash
# tts-slides.sh — Per-slide TTS engine for Remotion video pipelines.
#
# Generates one WAV per slide from a narration file, measures each slide's
# exact audio duration with ffprobe, concatenates into a single narration WAV,
# and prints the SLIDE_FRAMES array to stdout.
#
# Usage (capture output):
#   NEW_FRAMES=$(bash tts-slides.sh <narration.txt> <prefix>)
#
# Arguments:
#   narration.txt  — plain text, one slide per line (blank lines ignored)
#   prefix         — e.g. "ikul" → files named out/slides/ikul-00.wav …
#
# Output files:
#   out/slides/<prefix>-NN.wav     per-slide WAVs (gitignored via out/)
#   <prefix>-narration.wav         concatenated narration for final merge
#
# Stdout (only):
#   [194, 161, 183, ...]           SLIDE_FRAMES array — capture with $()
#
# All progress/status goes to stderr so stdout stays clean for capture.
#
# Required env: CARTESIA_API_KEY, CARTESIA_VOICE_ID
# Optional env: CARTESIA_MODEL, CARTESIA_SPEED, CARTESIA_LANGUAGE
# Required CLI: ffmpeg, ffprobe, python3, cartesia-tts.sh (same directory)

set -e

NARRATION_FILE="$1"
PREFIX="$2"

if [ -z "$NARRATION_FILE" ] || [ -z "$PREFIX" ]; then
  echo "Usage: bash tts-slides.sh <narration.txt> <prefix>" >&2
  exit 1
fi

if [ ! -f "$NARRATION_FILE" ]; then
  echo "Error: '$NARRATION_FILE' not found" >&2
  exit 1
fi

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
SLIDES_DIR="out/slides"
mkdir -p "$SLIDES_DIR"

# ── Read slides (one per non-blank line) ─────────────────────────────────────
declare -a SLIDE_TEXTS
idx=0
while IFS= read -r line || [ -n "$line" ]; do
  # Trim leading/trailing whitespace
  trimmed="${line#"${line%%[![:space:]]*}"}"
  trimmed="${trimmed%"${trimmed##*[![:space:]]}"}"
  [ -z "$trimmed" ] && continue
  SLIDE_TEXTS[$idx]="$trimmed"
  idx=$((idx + 1))
done < "$NARRATION_FILE"

TOTAL=${#SLIDE_TEXTS[@]}

if [ "$TOTAL" -eq 0 ]; then
  echo "Error: no slides found in '$NARRATION_FILE'" >&2
  exit 1
fi

echo "    Generating TTS for $TOTAL slides..." >&2

# ── Generate one WAV per slide ───────────────────────────────────────────────
declare -a FRAMES_LIST
declare -a WAV_FILES

for i in $(seq 0 $((TOTAL - 1))); do
  SLIDE_NUM=$(printf "%02d" "$i")
  SLIDE_WAV="$SLIDES_DIR/${PREFIX}-${SLIDE_NUM}.wav"
  SLIDE_TMP=$(mktemp /tmp/slide-XXXXXX.txt)

  printf '%s' "${SLIDE_TEXTS[$i]}" > "$SLIDE_TMP"

  if ! bash "$SCRIPT_DIR/cartesia-tts.sh" "$SLIDE_TMP" "$SLIDE_WAV" 2>/dev/null; then
    echo "Error: TTS failed for slide $((i+1))" >&2
    rm -f "$SLIDE_TMP"
    exit 1
  fi
  rm -f "$SLIDE_TMP"

  DURATION=$(ffprobe -v error -show_entries format=duration \
    -of default=noprint_wrappers=1:nokey=1 "$SLIDE_WAV" 2>/dev/null)

  # Round to nearest frame at 30fps
  FRAMES=$(python3 -c "print(round(float('$DURATION') * 30))")

  echo "      slide $((i+1))/$TOTAL: ${DURATION}s → ${FRAMES} frames" >&2

  FRAMES_LIST[$i]=$FRAMES
  WAV_FILES[$i]="$(pwd)/$SLIDE_WAV"
done

# ── Concatenate all slide WAVs into one narration file ───────────────────────
echo "    Concatenating $TOTAL slides into ${PREFIX}-narration.wav..." >&2

# Build ffmpeg args array (avoids quoting/splitting issues with spaces in paths)
declare -a FF_INPUTS
FILTER_IN=""
for i in $(seq 0 $((TOTAL - 1))); do
  FF_INPUTS+=(-i "${WAV_FILES[$i]}")
  FILTER_IN="${FILTER_IN}[$i:a]"
done

ffmpeg -y "${FF_INPUTS[@]}" \
  -filter_complex "${FILTER_IN}concat=n=${TOTAL}:v=0:a=1[out]" \
  -map "[out]" \
  -ar 44100 -ac 1 \
  "${PREFIX}-narration.wav" 2>/dev/null

# ── Build output string and totals ───────────────────────────────────────────
FRAMES_STR=""
TOTAL_FRAMES=0
for i in $(seq 0 $((TOTAL - 1))); do
  TOTAL_FRAMES=$((TOTAL_FRAMES + FRAMES_LIST[$i]))
  if [ -z "$FRAMES_STR" ]; then
    FRAMES_STR="${FRAMES_LIST[$i]}"
  else
    FRAMES_STR="$FRAMES_STR, ${FRAMES_LIST[$i]}"
  fi
done

TOTAL_SECS=$(ffprobe -v error -show_entries format=duration \
  -of default=noprint_wrappers=1:nokey=1 "${PREFIX}-narration.wav" 2>/dev/null)
echo "    Total: ${TOTAL_SECS}s → ${TOTAL_FRAMES} frames" >&2

# ── Print SLIDE_FRAMES to stdout (captured by caller) ────────────────────────
echo "[$FRAMES_STR]"

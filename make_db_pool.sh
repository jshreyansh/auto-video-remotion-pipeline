#!/bin/bash
# How the DB Pool Queue Works — Full Pipeline
# Portrait 1080x1920 | 30fps | macOS say TTS | Pexels images
# Usage: bash make_db_pool.sh

set -e

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
OUT_DIR="$SCRIPT_DIR/out"
SLIDES_DIR="$OUT_DIR/slides"
TSX_FILE="$SCRIPT_DIR/src/db-pool-queue.tsx"
FINAL_OUT="$OUT_DIR/db_pool_queue_final.mp4"

mkdir -p "$SLIDES_DIR"

echo ""
echo "╔══════════════════════════════════════════════╗"
echo "║    DB Pool Queue — Explainer Video Pipeline  ║"
echo "╚══════════════════════════════════════════════╝"
echo ""

# ── Step 1: Extract VOICEOVER texts from TSX ─────────────────────────────────
echo "1️⃣  Extracting voiceover text..."

VOICEOVER_LINES=$(sed -n '/^const VOICEOVER = \[/,/^\];/p' "$TSX_FILE" | \
  grep -v '^const VOICEOVER' | grep -v '^\];$' | \
  sed 's/^[[:space:]]*"//;s/",$//;s/",//')

# Read into array (bash 3.2 compatible)
SLIDE_TEXTS=""
TOTAL=0
while IFS= read -r line || [ -n "$line" ]; do
  [ -z "$line" ] && continue
  if [ -z "$SLIDE_TEXTS" ]; then
    SLIDE_TEXTS="$line"
  else
    SLIDE_TEXTS="$SLIDE_TEXTS"$'\x1f'"$line"
  fi
  TOTAL=$((TOTAL + 1))
done <<< "$VOICEOVER_LINES"

if [ "$TOTAL" -eq 0 ]; then
  echo "❌  No slides found. Check VOICEOVER array in $TSX_FILE"
  exit 1
fi
echo "    Found $TOTAL slides"

# ── Step 2: Generate TTS per slide (macOS say) ───────────────────────────────
echo ""
echo "2️⃣  Generating TTS (macOS say -v Samantha -r 175)..."

FRAMES_STR=""
TOTAL_FRAMES_CALC=0
FF_INPUTS=""
FILTER_PART=""

OLD_IFS="$IFS"
IFS=$'\x1f'
idx=0
for slide_text in $SLIDE_TEXTS; do
  NUM=$(printf "%02d" "$idx")
  SLIDE_WAV="$SLIDES_DIR/dbpool-${NUM}.wav"
  SLIDE_AIFF="$SLIDES_DIR/dbpool-${NUM}.aiff"

  echo -n "    Slide $((idx+1))/$TOTAL: "

  # macOS say at natural audiobook rate
  say -v "Samantha" -r 175 -o "$SLIDE_AIFF" "$slide_text" 2>/dev/null

  # Convert to WAV
  ffmpeg -y -i "$SLIDE_AIFF" -ar 48000 -ac 1 "$SLIDE_WAV" 2>/dev/null

  # Measure exact duration
  DURATION=$(ffprobe -v error -show_entries format=duration \
    -of default=noprint_wrappers=1:nokey=1 "$SLIDE_WAV" 2>/dev/null)

  FRAMES=$(python3 -c "print(round(float('$DURATION') * 30))")
  echo "${DURATION}s → ${FRAMES} frames"

  TOTAL_FRAMES_CALC=$((TOTAL_FRAMES_CALC + FRAMES))

  if [ -z "$FRAMES_STR" ]; then
    FRAMES_STR="$FRAMES"
  else
    FRAMES_STR="$FRAMES_STR, $FRAMES"
  fi

  # Build ffmpeg inputs for concat step
  if [ -z "$FF_INPUTS" ]; then
    FF_INPUTS="-i \"$SLIDE_WAV\""
    FILTER_PART="[$idx:a]"
  else
    FF_INPUTS="$FF_INPUTS -i \"$SLIDE_WAV\""
    FILTER_PART="${FILTER_PART}[$idx:a]"
  fi

  idx=$((idx + 1))
done
IFS="$OLD_IFS"

FRAMES_STR="[$FRAMES_STR]"
echo "    Total: ${TOTAL_FRAMES_CALC} frames (~$((TOTAL_FRAMES_CALC / 30))s)"

# ── Step 3: Patch SLIDE_FRAMES in TSX ────────────────────────────────────────
echo ""
echo "3️⃣  Patching SLIDE_FRAMES → $FRAMES_STR"

sed -i '' "s/^const SLIDE_FRAMES = \[.*\];/const SLIDE_FRAMES = $FRAMES_STR;/" "$TSX_FILE"
echo "    ✓ Patched"

# ── Step 4: Build concatenated narration ──────────────────────────────────────
echo ""
echo "4️⃣  Concatenating slide audio..."

NARRATION_WAV="$OUT_DIR/dbpool-narration.wav"

# Build concat with file list (safer than ffmpeg complex filter on macOS)
echo > "$SLIDES_DIR/filelist.txt"
idx=0
for f in "$SLIDES_DIR"/dbpool-*.wav; do
  [ -f "$f" ] || continue
  echo "file '$f'" >> "$SLIDES_DIR/filelist.txt"
  idx=$((idx + 1))
done

ffmpeg -y -f concat -safe 0 -i "$SLIDES_DIR/filelist.txt" \
  -ar 44100 -ac 1 "$NARRATION_WAV" 2>/dev/null

NARRATION_SECS=$(ffprobe -v error -show_entries format=duration \
  -of default=noprint_wrappers=1:nokey=1 "$NARRATION_WAV" 2>/dev/null)
echo "    Narration: ${NARRATION_SECS}s across $TOTAL slides"

# ── Step 5: Render video (silent) ────────────────────────────────────────────
echo ""
echo "5️⃣  Rendering Remotion (${TOTAL_FRAMES_CALC} frames, ~$((TOTAL_FRAMES_CALC / 30))s)..."

RAW_VIDEO="$OUT_DIR/db_pool_queue_raw.mp4"
cd "$SCRIPT_DIR"

npx remotion render "$TSX_FILE" DbPoolQueue "$RAW_VIDEO" \
  --log=error 2>&1 | tail -5

if [ ! -f "$RAW_VIDEO" ]; then
  echo "❌  Render failed. Check output above."
  exit 1
fi

RAW_SIZE=$(ls -lh "$RAW_VIDEO" | awk '{print $5}')
echo "    ✓ Rendered: ${RAW_SIZE}"

# ── Step 6: Merge audio ──────────────────────────────────────────────────────
echo ""
echo "6️⃣  Merging audio + video..."

ffmpeg -y \
  -i "$RAW_VIDEO" \
  -i "$NARRATION_WAV" \
  -map 0:v -map 1:a \
  -c:v copy \
  -c:a aac \
  -b:a 192k \
  -shortest \
  "$FINAL_OUT" 2>/dev/null

FINAL_SIZE=$(ls -lh "$FINAL_OUT" | awk '{print $5}')

echo ""
echo "╔══════════════════════════════════════════════╗"
echo "║  ✅  Done!                                   ║"
echo "╚══════════════════════════════════════════════╝"
echo ""
echo "   File:   $FINAL_OUT"
echo "   Size:   ${FINAL_SIZE}"
echo "   Audio:  ${NARRATION_SECS}s across $TOTAL slides"
echo ""
echo "▶️   Play:   open $FINAL_OUT"
echo ""

# Cleanup temp AIFFs
rm -f "$SLIDES_DIR"/*.aiff

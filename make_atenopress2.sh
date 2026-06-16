#!/bin/bash
# make_atenopress2.sh — Full pipeline for Atenopress® v2 (8-scene HCP video)
# Usage: bash make_atenopress2.sh
set -e

PREFIX="atenopress2"
TSX="atenopress2-education.tsx"
COMP="Atenopress2Education"
OUT="out/${PREFIX}_video.mp4"
FINAL="out/${PREFIX}_final.mp4"

NODE="$HOME/.nvm/versions/node/v22.22.1/bin"
export PATH="$NODE:$HOME/google-cloud-sdk/bin:$PATH"

# Load .env for Cartesia keys
if [ -f .env ]; then
  # shellcheck disable=SC1091
  set -o allexport
  source .env
  set +o allexport
fi

echo "=== Atenopress® v2 Pipeline ==="

# ── Step 1: TTS ───────────────────────────────────────────────────────────────
echo ""
echo "► Step 1: Generating per-slide TTS (Cartesia)..."
SLIDE_FRAMES_RAW=$(bash tts-slides.sh "${PREFIX}-narration.txt" "$PREFIX")
# Strip brackets → "343, 371, 348, ..."
SLIDE_FRAMES_STR="${SLIDE_FRAMES_RAW#[}"
SLIDE_FRAMES_STR="${SLIDE_FRAMES_STR%]}"
echo "    SLIDE_FRAMES: [$SLIDE_FRAMES_STR]"

# ── Step 2: Generate slide assets ─────────────────────────────────────────────
echo ""
echo "► Step 2: Generating slide assets (Imagen 3 / Veo 2)..."
NEW_PATHS=$(bash generate-slide-assets.sh "$PREFIX" "${PREFIX}-prompts.txt")
echo "    Assets: $NEW_PATHS"

# ── Step 3: Patch TSX — SLIDE_FRAMES + ASSET_PATHS ───────────────────────────
echo ""
echo "► Step 3: Patching $TSX with timing and asset paths..."

python3 - "$TSX" "$SLIDE_FRAMES_STR" "$NEW_PATHS" <<'PYEOF'
import sys, re

tsx_path     = sys.argv[1]
frames_str   = sys.argv[2]   # "343, 371, 348, ..."
paths_json   = sys.argv[3]   # ["generated/atenopress2-00.mp4", ...]

with open(tsx_path, "r") as f:
    content = f.read()

# Patch SLIDE_FRAMES
content = re.sub(
    r"const SLIDE_FRAMES = \[.*?\];",
    f"const SLIDE_FRAMES = [{frames_str}];",
    content
)

# Patch ASSET_PATHS
raw = paths_json.strip()
if raw.startswith("[") and raw.endswith("]"):
    inner = raw[1:-1]
    items = [p.strip().strip('"') for p in inner.split(",")]
    paths_arr = ", ".join(f'"{p}"' for p in items)
else:
    paths_arr = ""
content = re.sub(
    r"const ASSET_PATHS: string\[\] = \[.*?\];",
    f"const ASSET_PATHS: string[] = [{paths_arr}];",
    content,
    flags=re.DOTALL
)

with open(tsx_path, "w") as f:
    f.write(content)
print(f"    Patched SLIDE_FRAMES: [{frames_str}]")
print(f"    Patched ASSET_PATHS: [{paths_arr}]")
PYEOF

# ── Step 4: Remotion render ───────────────────────────────────────────────────
echo ""
echo "► Step 4: Rendering with Remotion..."
mkdir -p out
npx remotion render "$TSX" "$COMP" "$OUT"

# ── Step 5: Merge audio ───────────────────────────────────────────────────────
echo ""
echo "► Step 5: Merging audio..."
NARRATION_WAV="${PREFIX}-narration.wav"
if [ ! -f "$NARRATION_WAV" ]; then
  echo "Error: $NARRATION_WAV not found. Check tts-slides.sh output." >&2
  exit 1
fi

ffmpeg -y -i "$OUT" -i "$NARRATION_WAV" \
  -map 0:v -map 1:a \
  -c:v copy -c:a aac -b:a 192k \
  -shortest "$FINAL"

echo ""
echo "=== Done! ==="
echo "    Final video: $FINAL"
open "$FINAL"

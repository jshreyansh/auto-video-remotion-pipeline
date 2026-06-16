#!/bin/bash
# I-Kul Patient Education Video — Full Pipeline
# Portrait 1080x1920 | 30fps | ~62s
# Usage: bash make_ikul.sh

set -e

# Load .env if present (set -a auto-exports all vars to subshells)
if [ -f "$(dirname "$0")/.env" ]; then
  set -a; source "$(dirname "$0")/.env"; set +a
fi

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"

# Ensure nvm node is on PATH
export PATH="$HOME/.nvm/versions/node/v22.22.1/bin:$PATH"

echo "🎬  I-Kul Education Video Pipeline"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# ── Step 1: TTS (per slide) ───────────────────────────────────────────────────
# Each slide gets its own Cartesia request. Frame count comes from the actual
# measured audio duration — not word-count estimation. No drift possible.
echo ""
echo "1️⃣   Generating narration (Cartesia ${CARTESIA_MODEL:-sonic-2}, per slide)..."
NEW_FRAMES=$(bash tts-slides.sh ikul-narration.txt ikul)
sed -i '' "s/^const SLIDE_FRAMES = \[.*\];/const SLIDE_FRAMES = $NEW_FRAMES;/" ikul-education.tsx
echo "    ✓ SLIDE_FRAMES → $NEW_FRAMES"

# ── Step 2: Generate slide images (Imagen 3) ─────────────────────────────────
# One Cartesia call per slide → exact per-slide duration → zero timing drift.
# Uses ikul-prompts.txt (curated prompts) or falls back to narration text.
echo ""
echo "2️⃣   Generating slide images (Imagen 3)..."
export PATH="$HOME/google-cloud-sdk/bin:$PATH"
NEW_PATHS=$(bash gemini-assets.sh ikul-prompts.txt ikul)
NEW_PATHS="$NEW_PATHS" python3 -c "
import re, os
content = open('ikul-education.tsx').read()
replacement = 'const ASSET_PATHS: string[] = ' + os.environ['NEW_PATHS'] + ';'
content = re.sub(r'^const ASSET_PATHS: string\[\] = \[.*?\];', replacement, content, flags=re.MULTILINE)
open('ikul-education.tsx', 'w').write(content)
"
echo "    ✓ ASSET_PATHS → $NEW_PATHS"

# ── Step 3: Render video ──────────────────────────────────────────────────────
echo ""
echo "3️⃣   Rendering Remotion composition..."
mkdir -p out
npx remotion render ikul-education.tsx IkulEducation out/ikul_video.mp4 \
  --log=error 2>&1 | tail -8

if [ ! -f "out/ikul_video.mp4" ]; then
  echo "❌  Render failed. Check Remotion output above."
  exit 1
fi
echo "    ✓ Video rendered"

# ── Step 3: Merge audio ───────────────────────────────────────────────────────
echo ""
echo "4️⃣   Merging audio + video..."
ffmpeg -y \
  -i out/ikul_video.mp4 \
  -i ikul-narration.wav \
  -map 0:v -map 1:a \
  -c:v copy \
  -c:a aac \
  -b:a 192k \
  -shortest \
  out/ikul_final.mp4 2>/dev/null

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✅  Done!"
echo ""
ls -lh out/ikul_final.mp4
echo ""
echo "▶️   Play:   open out/ikul_final.mp4"
echo "📁  Path:   $(pwd)/out/ikul_final.mp4"

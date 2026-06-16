#!/bin/bash
# Atenopress® HCP Education Video — Full Pipeline
# Portrait 1080x1920 | 30fps | ~65s | Audience: Doctor/HCP
# Usage: bash make_atenopress.sh

set -e

if [ -f "$(dirname "$0")/.env" ]; then
  set -a; source "$(dirname "$0")/.env"; set +a
fi

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$SCRIPT_DIR"

export PATH="$HOME/.nvm/versions/node/v22.22.1/bin:$PATH"

echo "🎬  Atenopress® HCP Education Video Pipeline"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# ── Step 1: Per-slide TTS ─────────────────────────────────────────────────────
echo ""
echo "1️⃣   Generating narration (Cartesia ${CARTESIA_MODEL:-sonic-2}, per slide)..."
NEW_FRAMES=$(bash tts-slides.sh atenopress-narration.txt atenopress)
sed -i '' "s/^const SLIDE_FRAMES = \[.*\];/const SLIDE_FRAMES = $NEW_FRAMES;/" atenopress-education.tsx
echo "    ✓ SLIDE_FRAMES → $NEW_FRAMES"

# ── Step 2: Generate slide assets (Imagen 3 images + Veo 2 videos) ───────────
echo ""
echo "2️⃣   Generating slide assets (Imagen 3 + Veo 2)..."
export PATH="$HOME/google-cloud-sdk/bin:$PATH"
NEW_PATHS=$(bash generate-slide-assets.sh atenopress atenopress-prompts.txt)
NEW_PATHS="$NEW_PATHS" python3 -c "
import re, os
content = open('atenopress-education.tsx').read()
replacement = 'const ASSET_PATHS: string[] = ' + os.environ['NEW_PATHS'] + ';'
content = re.sub(r'^const ASSET_PATHS: string\[\] = \[.*?\];', replacement, content, flags=re.MULTILINE)
open('atenopress-education.tsx', 'w').write(content)
"
echo "    ✓ ASSET_PATHS → $NEW_PATHS"

# ── Step 3: Render Remotion composition ──────────────────────────────────────
echo ""
echo "3️⃣   Rendering Remotion composition..."
mkdir -p out
npx remotion render atenopress-education.tsx AtenopressEducation out/atenopress_video.mp4 \
  --log=error 2>&1 | tail -8

if [ ! -f "out/atenopress_video.mp4" ]; then
  echo "❌  Render failed. Check Remotion output above."
  exit 1
fi
echo "    ✓ Video rendered"

# ── Step 4: Merge narration audio ────────────────────────────────────────────
echo ""
echo "4️⃣   Merging audio + video..."
ffmpeg -y \
  -i out/atenopress_video.mp4 \
  -i atenopress-narration.wav \
  -map 0:v -map 1:a \
  -c:v copy \
  -c:a aac \
  -b:a 192k \
  -shortest \
  out/atenopress_final.mp4 2>/dev/null

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "✅  Done!"
echo ""
ls -lh out/atenopress_final.mp4
echo ""
echo "▶️   Play:   open out/atenopress_final.mp4"
echo "📁  Path:   $(pwd)/out/atenopress_final.mp4"

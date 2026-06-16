#!/bin/bash
# I-Kul Patient Education Video — Full Pipeline
# Portrait 1080x1920 | 30fps | ~62s
# Usage: bash ~/my-video/make_ikul.sh

set -e

cd /Users/openclaw/my-video
echo "🎬  I-Kul Education Video Pipeline"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# ── Step 1: TTS ───────────────────────────────────────────────────────────────
echo ""
echo "1️⃣   Generating narration (Samantha, 175 wpm)..."
say -v Samantha -r 175 -f ikul-narration.txt -o ikul-narration.aiff
ffmpeg -y -i ikul-narration.aiff -ar 48000 -ac 2 ikul-narration.wav 2>/dev/null
DURATION=$(ffprobe -v error -show_entries format=duration \
  -of default=noprint_wrappers=1:nokey=1 ikul-narration.wav 2>/dev/null)
echo "    ✓ Audio: ${DURATION}s"

# ── Step 2: Render video ──────────────────────────────────────────────────────
echo ""
echo "2️⃣   Rendering Remotion composition..."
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
echo "3️⃣   Merging audio + video..."
ffmpeg -y \
  -i out/ikul_video.mp4 \
  -i ikul-narration.wav \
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

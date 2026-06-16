#!/bin/bash
# Complete video pipeline with TTS, subtitles, and proper rendering

QUOTE='He who has a why to live can bear almost any how.'
AUTHOR='Friedrich Nietzsche'
OUTPUT="output_nietzsche.mp4"
WORK_DIR="/tmp/video_$$"

mkdir -p "$WORK_DIR"

echo "📝 Quote: $QUOTE"
echo "📖 Author: $AUTHOR"

# Step 1: Generate TTS
echo "1️⃣ Generating TTS audio..."
say -v "Samantha" -o "$WORK_DIR/quote.aiff" "$QUOTE"
ffmpeg -y -i "$WORK_DIR/quote.aiff" -ar 48000 -ac 2 "$WORK_DIR/quote.mp3" 2>/dev/null

# Get audio duration properly
duration=$(ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "$WORK_DIR/quote.mp3" 2>/dev/null)
echo "   Raw duration: $duration"

if [ -n "$duration" ] && [ "$duration" != "N/A" ]; then
  frames=$(echo "$duration * 30" | bc -l | head -c 5)
  echo "   Duration: ${duration}s (${frames} frames)"
else
  duration=3.5
  frames=105
  echo "   Using default: ${duration}s (${frames} frames)"
fi

# Step 2: Generate SRT subtitles
echo "2️⃣ Generating subtitles..."
seconds=$(echo "$duration" | cut -d. -f1)
cat > "$WORK_DIR/quote.srt" << EOF
1
00:00:00,000 --> 00:00:${seconds:-3},000
$QUOTE

EOF

# Step 3: Create Remotion composition with audio + subtitles
echo "3️⃣ Creating Remotion composition..."

cat > ~/my-video/src/nietzsche.tsx << 'EOFX'
import {AbsoluteFill, Text} from "remotion";
import {interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {registerRoot, Composition, Audio} from "remotion";

const QUOTE = "He who has a why to live can bear almost any how.";
const AUTHOR = "Friedrich Nietzsche";

const QuoteVideo = () => {
  const frame = useCurrentFrame();
  const totalFrames = 150;

  // Animation timings
  const fadeIn = interpolate(frame, [0, 30], [0, 1], {extrapolateRight: "clamp"});
  const fadeOut = interpolate(frame, [totalFrames - 30, totalFrames], [1, 0], {extrapolateRight: "clamp"});
  const subtitleFade = interpolate(frame, [60, 90, totalFrames - 60, totalFrames - 30], [0, 1, 1, 0], {extrapolateRight: "clamp"});

  return (
    <AbsoluteFill style={{backgroundColor: "#0a0a0a"}}>
      <Audio src="./src/quote.mp3" />

      <div style={{
        position: "absolute",
        top: 120,
        left: 120,
        color: "#333",
        fontSize: 200,
        fontFamily: "Georgia",
        opacity: fadeIn * 0.3
      }}>
        "
      </div>

      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        opacity: fadeIn * fadeOut
      }}>
        <Text 
          fontSize={52} 
          fontFamily="Georgia" 
          fontStyle="italic" 
          color="white" 
          textAlign="center"
          style={{
            textShadow: "0 4px 30px rgba(0,0,0,0.5)",
            padding: "0 80px",
            lineHeight: 1.5
          }}
        >
          {QUOTE}
        </Text>
      </div>

      <div style={{
        position: "absolute",
        bottom: 200,
        left: "50%",
        transform: "translateX(-50%)",
        color: "#666",
        fontSize: 28,
        fontFamily: "Arial",
        fontWeight: "bold",
        opacity: fadeIn * fadeOut
      }}>
        — {AUTHOR}
      </div>

      <div style={{
        position: "absolute",
        bottom: 80,
        left: "50%",
        transform: "translateX(-50%)",
        backgroundColor: "rgba(0,0,0,0.7)",
        padding: "12px 24px",
        borderRadius: 8,
        opacity: subtitleFade
      }}>
        <Text fontSize={24} fontFamily="Arial" color="#00FFFF" textAlign="center">
          {QUOTE}
        </Text>
      </div>

      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        height: 4,
        width: `${(frame / totalFrames) * 100}%`,
        backgroundColor: "#00FFFF"
      }} />
    </AbsoluteFill>
  );
};

registerRoot(() => (
  <Composition
    id="QuoteVideo"
    component={QuoteVideo}
    durationInFrames={150}
    fps={30}
    width={1920}
    height={1080}
  />
));
EOFX

# Copy audio to project
cp "$WORK_DIR/quote.mp3" ~/my-video/src/quote.mp3

# Step 4: Render
echo "4️⃣ Rendering video..."
cd ~/my-video
npx remotion render src/nietzsche.tsx QuoteVideo "$OUTPUT" 2>&1 | tail -20

if [ -f "$OUTPUT" ]; then
  echo "✅ Done: $(ls -lh $OUTPUT)"
else
  echo "❌ Render failed - trying different approach"
fi

# Cleanup
rm -rf "$WORK_DIR"
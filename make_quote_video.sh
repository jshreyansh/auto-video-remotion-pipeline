#!/bin/bash
# Full pipeline: TTS -> Remotion video -> Combine

QUOTE="$1"
OUTPUT="$2"

if [ -z "$QUOTE" ] || [ -z "$OUTPUT" ]; then
  echo "Usage: ./make_quote_video.sh \"Your quote here\" output.mp4"
  exit 1
fi

# 1. Generate TTS
TEMP_DIR=$(mktemp -d)
say -v "Samantha" -o "$TEMP_DIR/voice.aiff" "$QUOTE"
ffmpeg -y -i "$TEMP_DIR/voice.aiff" -ar 48000 -ac 2 "$TEMP_DIR/voice.mp3" 2>/dev/null

# 2. Update Remotion composition with quote
cat > src/index.tsx << EOF
import {AbsoluteFill} from "remotion";
import {interpolate, useCurrentFrame} from "remotion";
import {registerRoot, Composition} from "remotion";

const quote = "$QUOTE";

const QuoteVideo = () => {
  const frame = useCurrentFrame();
  
  const opacity = interpolate(frame, [0, 30], [0, 1], {extrapolateRight: "clamp"});
  const subtitleOpacity = interpolate(frame, [30, 60], [0, 1], {extrapolateRight: "clamp"});

  return (
    <AbsoluteFill style={{backgroundColor: "#0a0a0a", justifyContent: "center", alignItems: "center"}}>
      <div style={{color: "white", fontSize: 56, fontFamily: "Georgia", fontStyle: "italic", textAlign: "center", padding: "0 60px", lineHeight: 1.4}}>
        "$QUOTE"
      </div>
      <div style={{
        position: "absolute",
        bottom: 80,
        color: "#00FFFF",
        fontSize: 24,
        fontFamily: "Arial",
        textAlign: "center",
        opacity: subtitleOpacity
      }}>
        $QUOTE
      </div>
    </AbsoluteFill>
  );
};

registerRoot(() => (
  <Composition
    id="QuoteVideo"
    component={QuoteVideo}
    durationInFrames={240}
    fps={30}
    width={1920}
    height={1080}
  />
));
EOF

# 3. Render video
npx remotion render src/index.tsx QuoteVideo "$TEMP_DIR/video.mp4" --quiet

# 4. Combine with audio (using explicit stream mapping)
ffmpeg -y -i "$TEMP_DIR/video.mp4" -i "$TEMP_DIR/voice.mp3" \
  -map 0:v -map 1:a \
  -c:v copy \
  -c:a aac \
  -b:a 192k \
  -shortest \
  "$OUTPUT"

# Cleanup
rm -rf "$TEMP_DIR"

echo "Created: $OUTPUT"
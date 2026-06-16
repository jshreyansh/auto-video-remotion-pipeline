#!/bin/bash
# Full Veritasium-style video pipeline
# Usage: ./make_video.sh "Quote here" output.mp4

QUOTE="$1"
OUTPUT="$2"
WORK_DIR="/tmp/video_pipeline_$$"

mkdir -p "$WORK_DIR/segments"
mkdir -p "$WORK_DIR/images"

echo "📝 Quote: $QUOTE"
echo "📁 Working in: $WORK_DIR"

# Step 1: Split into segments
echo "1️⃣ Splitting into segments..."
echo "$QUOTE" | sed 's/\. /\n/g' | sed 's/, /\n/g' | sed 's/ and /\n/g' | tr -d '"' > "$WORK_DIR/segments.txt"

cat "$WORK_DIR/segments.txt" | while read -r segment; do
  [ -z "$segment" ] && continue
  echo "   - $segment"
done

# Step 2: For each segment, generate TTS and search image
line_num=0
while read -r segment; do
  [ -z "$segment" ] && continue
  
  echo "2️⃣ Processing: $segment"
  
  # Generate TTS
  say -v "Samantha" -o "$WORK_DIR/segments/${line_num}.aiff" "$segment"
  ffmpeg -y -i "$WORK_DIR/segments/${line_num}.aiff" -ar 48000 -ac 2 "$WORK_DIR/segments/${line_num}.mp3" 2>/dev/null
  
  # Get audio duration
  duration=$(ffprobe -i "$WORK_DIR/segments/${line_num}.mp3" -show_entries format=duration -of csv=p=0 2>/dev/null)
  echo "   Audio duration: ${duration}s"
  
  ((line_num++))
done < "$WORK_DIR/segments.txt"

echo "✅ Generated ${line_num} audio segments"

# Step 3: Search and download images for each segment
echo "3️⃣ Searching for images..."

# Keyword mapping for visual relevance
keywords=("struggle" "strength" "success" "comfort" "decline")

line_num=0
while read -r segment; do
  [ -z "$segment" ] && continue
  
  keyword="${keywords[$line_num % ${#keywords[@]}]}"
  echo "   Searching: $keyword for segment: $segment"
  
  # Use scrap-buddy to search images
  node ~/.openclaw/workspace/skills/scrap-buddy/search.js "$keyword" --images --save 2>/dev/null
  
  # Find downloaded image
  img=$(ls -t ~/.openclaw/workspace/skills/scrap-buddy/images/ 2>/dev/null | head -1)
  if [ -n "$img" ]; then
    cp "~/.openclaw/workspace/skills/scrap-buddy/images/$img" "$WORK_DIR/images/${line_num}.jpg" 2>/dev/null
    echo "   Image: $img"
  fi
  
  ((line_num++))
done < "$WORK_DIR/segments.txt"

# Step 4: Generate Remotion composition
echo "4️⃣ Generating Remotion composition..."

cat > "$WORK_DIR/index.tsx" << 'EOFX'
import {AbsoluteFill, Img} from "remotion";
import {interpolate, useCurrentFrame} from "remotion";
import {registerRoot, Composition, Sequence} from "remotion";

const segments = SEGMENTS_JSON;

const Segment = ({text, image, duration, index}) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1], {extrapolateRight: "clamp"});
  const scale = interpolate(frame, [0, 30], [1, 1.05], {extrapolateRight: "clamp"});
  
  const colors = ["#1a0a0a", "#0a1a0a", "#0a0a1a", "#1a1a0a", "#1a0505"];
  
  return (
    <AbsoluteFill style={{backgroundColor: colors[index % colors.length]}}>
      {image && (
        <Img 
          src={image} 
          style={{
            width: "100%", 
            height: "100%", 
            objectFit: "cover",
            opacity: 0.3,
            filter: "blur(20px)"
          }} 
        />
      )}
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity,
        textAlign: "center"
      }}>
        <div style={{
          color: "white",
          fontSize: 48,
          fontFamily: "Georgia",
          fontStyle: "italic",
          textAlign: "center",
          padding: "0 40px",
          lineHeight: 1.4,
          textShadow: "0 2px 20px rgba(0,0,0,0.8)"
        }}>
          {text}
        </div>
      </div>
      <div style={{
        position: "absolute",
        bottom: 60,
        width: 100,
        height: 4,
        backgroundColor: ["#ff4444", "#44ff44", "#4444ff", "#ffff44", "#ff4444"][index % 5],
        left: "50%",
        transform: "translateX(-50%)"
      }}/>
    </AbsoluteFill>
  );
};

const Main = () => {
  return (
    <Composition
      id="QuoteVideo"
      component={({segments}) => (
        <>
          {segments.map((seg, i) => (
            <Sequence key={i} from={i * seg.duration} duration={seg.duration}>
              <Segment text={seg.text} image={seg.image} duration={seg.duration} index={i} />
            </Sequence>
          ))}
        </>
      )}
      durationInFrames={1800}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};

registerRoot(Main);
EOFX

# Create segments JSON
segments_json="["
line_num=0
while read -r segment; do
  [ -z "$segment" ] && continue
  duration=$(ffprobe -i "$WORK_DIR/segments/${line_num}.mp3" -show_entries format=duration -of csv=p=0 2>/dev/null)
  frames=$(echo "$duration * 30" | bc | cut -d. -f1)
  img_path="$WORK_DIR/images/${line_num}.jpg"
  
  if [ -f "$img_path" ]; then
    segments_json+="{\"text\":\"$segment\",\"duration\":${frames:-90},\"image\":\"$img_path\"},"
  else
    segments_json+="{\"text\":\"$segment\",\"duration\":${frames:-90},\"image\":null},"
  fi
  ((line_num++))
done < "$WORK_DIR/segments.txt"
segments_json="${segments_json%,}]"

# Replace in template
sed -i "s/SEGMENTS_JSON/$segments_json/" "$WORK_DIR/index.tsx"

# Copy to project
cp "$WORK_DIR/index.tsx" ~/my-video/src/segment_video.tsx

echo "5️⃣ Rendering video..."
cd ~/my-video
npx remotion render src/segment_video.tsx QuoteVideo "$OUTPUT" --quiet 2>&1 | tail -10

echo "✅ Done: $OUTPUT"

# Cleanup
rm -rf "$WORK_DIR"
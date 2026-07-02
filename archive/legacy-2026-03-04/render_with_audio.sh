#!/bin/bash
# Video render pipeline - handles video + audio combination properly

VIDEO_SRC="$1"  # Remotion output (no audio)
AUDIO_SRC="$2"   # TTS audio file
OUTPUT="$3"      # Final output

if [ -z "$VIDEO_SRC" ] || [ -z "$AUDIO_SRC" ] || [ -z "$OUTPUT" ]; then
  echo "Usage: ./render_with_audio.sh <video.mp4> <audio.mp3> <output.mp4>"
  exit 1
fi

# Explicit stream mapping to ensure audio is included
ffmpeg -y -i "$VIDEO_SRC" -i "$AUDIO_SRC" \
  -map 0:v -map 1:a \
  -c:v copy \
  -c:a aac \
  -b:a 192k \
  -shortest \
  "$OUTPUT"

echo "Done: $OUTPUT"
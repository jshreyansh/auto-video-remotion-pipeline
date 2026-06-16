#!/bin/bash
# Cartesia TTS — generates a WAV file from a text file using Cartesia API.
#
# Usage:
#   bash cartesia-tts.sh <input.txt> <output.wav>
#
# Required env:
#   CARTESIA_API_KEY   — your Cartesia API key
#   CARTESIA_VOICE_ID  — Cartesia voice ID (browse at https://play.cartesia.ai)
#
# Optional env:
#   CARTESIA_MODEL     — model ID (default: sonic-2)
#   CARTESIA_SPEED     — slowest | slow | normal | fast | fastest (default: normal)
#   CARTESIA_LANGUAGE  — language code, e.g. en, hi, es (default: en)

set -e

INPUT="$1"
OUTPUT="$2"

if [ -z "$INPUT" ] || [ -z "$OUTPUT" ]; then
  echo "Usage: bash cartesia-tts.sh <input.txt> <output.wav>"
  exit 1
fi

if [ ! -f "$INPUT" ]; then
  echo "Error: input file '$INPUT' not found"
  exit 1
fi

if [ -z "$CARTESIA_API_KEY" ]; then
  echo "Error: CARTESIA_API_KEY is not set"
  exit 1
fi

if [ -z "$CARTESIA_VOICE_ID" ]; then
  echo "Error: CARTESIA_VOICE_ID is not set"
  exit 1
fi

MODEL="${CARTESIA_MODEL:-sonic-2}"
SPEED="${CARTESIA_SPEED:-normal}"
LANGUAGE="${CARTESIA_LANGUAGE:-en}"

# Build the voice controls block (speed only if not normal)
if [ "$SPEED" != "normal" ]; then
  VOICE_CONTROLS=",\"__experimental_controls\":{\"speed\":\"$SPEED\"}"
else
  VOICE_CONTROLS=""
fi

# Read and JSON-encode the narration text
TRANSCRIPT=$(jq -Rs . < "$INPUT")

PAYLOAD="{
  \"model_id\": \"$MODEL\",
  \"transcript\": $TRANSCRIPT,
  \"voice\": {
    \"mode\": \"id\",
    \"id\": \"$CARTESIA_VOICE_ID\"
    $VOICE_CONTROLS
  },
  \"language\": \"$LANGUAGE\",
  \"output_format\": {
    \"container\": \"wav\",
    \"encoding\": \"pcm_f32le\",
    \"sample_rate\": 44100
  }
}"

HTTP_CODE=$(curl -s -w "%{http_code}" -o "$OUTPUT" \
  -X POST "https://api.cartesia.ai/tts/bytes" \
  -H "Content-Type: application/json" \
  -H "Cartesia-Version: 2024-06-10" \
  -H "X-API-Key: $CARTESIA_API_KEY" \
  -d "$PAYLOAD")

if [ "$HTTP_CODE" != "200" ]; then
  ERROR=$(cat "$OUTPUT" 2>/dev/null || echo "(no body)")
  rm -f "$OUTPUT"
  echo "Error: Cartesia API returned HTTP $HTTP_CODE: $ERROR"
  exit 1
fi

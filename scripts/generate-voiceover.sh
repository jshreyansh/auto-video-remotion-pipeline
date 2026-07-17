#!/bin/bash
# Unified voiceover generator — picks a TTS provider per call instead of
# hardcoding one. Produces the same output contract regardless of provider
# (segmentNN.wav + final-audio.m4a + printed segment durations), so nothing
# downstream (blueprint duration maps, caption timing) needs to know or care
# which one ran.
#
# Usage:
#   generate-voiceover.sh <input-text-file> <output-dir> [--provider local|cartesia] [--voice <name-or-id>]
#
# Provider resolution order: --provider flag > $TTS_PROVIDER env > "local".
# Voice resolution (cartesia only): --voice flag (looked up in
# cartesia-voices.json, or used directly if not a known name) > $CARTESIA_VOICE_ID.
#
# Examples:
#   generate-voiceover.sh script.txt output/my-video
#   generate-voiceover.sh script.txt output/my-video --provider cartesia --voice morganfreeman
#   TTS_PROVIDER=cartesia generate-voiceover.sh script.txt output/my-video

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
[ -f "$SCRIPT_DIR/../.env" ] && { set -a; source "$SCRIPT_DIR/../.env"; set +a; }

INPUT_FILE=""
OUTPUT_DIR=""
PROVIDER="${TTS_PROVIDER:-local}"
VOICE=""

POSITIONAL=()
while [ $# -gt 0 ]; do
  case "$1" in
    --provider) PROVIDER="$2"; shift 2 ;;
    --voice) VOICE="$2"; shift 2 ;;
    *) POSITIONAL+=("$1"); shift ;;
  esac
done
INPUT_FILE="${POSITIONAL[0]:-}"
OUTPUT_DIR="${POSITIONAL[1]:-output}"

if [ -z "$INPUT_FILE" ] || [ ! -f "$INPUT_FILE" ]; then
  echo "Usage: generate-voiceover.sh <input-text-file> <output-dir> [--provider local|cartesia] [--voice <name-or-id>]"
  exit 1
fi

mkdir -p "$OUTPUT_DIR"

if [ "$PROVIDER" == "local" ]; then
  echo "Provider: local (macOS say)"
  exec bash "$SCRIPT_DIR/generate-audio.sh" "$INPUT_FILE" "$OUTPUT_DIR"
fi

if [ "$PROVIDER" != "cartesia" ]; then
  echo "Error: unknown provider '$PROVIDER' (expected local | cartesia)" >&2
  exit 1
fi

echo "Provider: cartesia"

# Resolve voice name -> id via the map, falling back to treating the value
# as a raw voice ID, then to CARTESIA_VOICE_ID.
VOICES_JSON="$SCRIPT_DIR/cartesia-voices.json"
if [ -n "$VOICE" ]; then
  RESOLVED_ID=$(python3 -c "
import json, sys
try:
    m = json.load(open(sys.argv[1]))
    print(m.get(sys.argv[2], sys.argv[2]))
except FileNotFoundError:
    print(sys.argv[2])
" "$VOICES_JSON" "$VOICE")
  export CARTESIA_VOICE_ID="$RESOLVED_ID"
fi

if [ -z "${CARTESIA_VOICE_ID:-}" ]; then
  echo "Error: no voice resolved — pass --voice or set CARTESIA_VOICE_ID" >&2
  exit 1
fi
echo "Voice: $CARTESIA_VOICE_ID"

export SSL_CERT_FILE="${SSL_CERT_FILE:-$(python3 -c 'import certifi; print(certifi.where())' 2>/dev/null)}"

N=0
while IFS= read -r LINE || [ -n "$LINE" ]; do
  [ -z "$LINE" ] && continue
  N=$((N + 1))
done < "$INPUT_FILE"
echo "Script: $N segments, generating as ONE take"

# Whole-script one-take generation: the entire script goes to Cartesia as
# ONE generation (single prosodic performance), then gets sliced into
# per-line segmentNN.wav/json via the returned word timestamps. Per-line
# independent requests caused a prosody cold start at every segment — the
# "joined batches sound inconsistent" review finding (2026-07-13). The
# python script also sanitizes transcripts (em-dashes, curly quotes,
# markdown symbols degrade Cartesia's pronunciation/pacing) and defaults
# to sonic-3.5 (sonic-2 has none of the expressiveness controls).
python3 "$SCRIPT_DIR/cartesia_tts_timestamps.py" --file "$INPUT_FILE" "$OUTPUT_DIR"

# Normalize to 48kHz stereo, matching the local-provider output format
for RAW in "$OUTPUT_DIR"/segment*.wav; do
  ffmpeg -y -i "$RAW" -ar 48000 -ac 2 "${RAW%.wav}-norm.wav" -loglevel error
  mv "${RAW%.wav}-norm.wav" "$RAW"
done

CONCAT_LIST="$OUTPUT_DIR/concat-list.txt"
: > "$CONCAT_LIST"
for f in "$OUTPUT_DIR"/segment*.wav; do
  echo "file '$(basename "$f")'" >> "$CONCAT_LIST"
done

ffmpeg -y -f concat -safe 0 -i "$CONCAT_LIST" -c:a aac -b:a 192k "$OUTPUT_DIR/final-audio.m4a" -loglevel error

echo ""
echo "Segment durations:"
for f in "$OUTPUT_DIR"/segment*.wav; do
  DURATION=$(ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "$f")
  echo "  $(basename "$f"): ${DURATION}s"
done

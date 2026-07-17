#!/bin/bash
# Generates a talking-head clip from an existing HeyGen Digital Twin avatar,
# lip-synced to a local audio file (e.g. a Cartesia segmentNN.wav) instead of
# HeyGen's own TTS — so the avatar and the on-screen captions are driven by
# the exact same per-word-timestamped audio, one source of truth instead of
# two separate voices in the same video.
#
# Flow: upload audio -> POST /v3/assets (get asset_id)
#       create video -> POST /v3/videos (get video_id)
#       poll         -> GET  /v3/videos/{video_id} until completed
#       download     -> save the resulting mp4
#
# Usage:
#   heygen-generate.sh <input-audio.wav> <output.mp4> [--avatar-id ID] [--aspect-ratio 9:16] [--resolution 1080p] [--fit contain|cover]
#
# --fit contain requests HeyGen's own wider/uncropped framing (matching the
# avatar's natural "best frame" composition) instead of the tighter default
# crop — try this before reaching for CSS-side crop/scale workarounds.
#
# Required env: HEYGEN_API_KEY, HEYGEN_AVATAR_ID (unless --avatar-id passed)

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
[ -f "$SCRIPT_DIR/../.env" ] && { set -a; source "$SCRIPT_DIR/../.env"; set +a; }

API_BASE="https://api.heygen.com"
AVATAR_ID="${HEYGEN_AVATAR_ID:-}"
ASPECT_RATIO="9:16"
RESOLUTION="1080p"
FIT=""
ENGINE=""
# --engine avatar_iv|avatar_v|avatar_iii selects the rendering engine
# explicitly (verified against developers.heygen.com/generate-avatar-video,
# 2026-07-17: avatar_iv is actually the documented DEFAULT when this is
# omitted, but pass it explicitly when a specific engine is required —
# e.g. avatar_iv's better lip-sync/natural motion for a higher-finish
# render — rather than relying on the avatar look's own default holding.
# NOTE (verified 2026-07-05 against the real API): photo-based looks
# (HeyGen's generated scene variations of a photo avatar, the ones the
# avatar_group listing returns with an `id` field instead of `avatar_id`)
# work as plain avatar_id here - v3 does NOT accept type "talking_photo"
# (allowed tags: avatar, image, cinematic_avatar). If the look's source
# photo is landscape, the default render letterboxes it inside 9:16 -
# pass --fit cover to get a full-bleed portrait crop instead (matches
# what the HeyGen web UI produces for the same look).
POSITIONAL=()
while [ $# -gt 0 ]; do
  case "$1" in
    --avatar-id) AVATAR_ID="$2"; shift 2 ;;
    --aspect-ratio) ASPECT_RATIO="$2"; shift 2 ;;
    --resolution) RESOLUTION="$2"; shift 2 ;;
    --fit) FIT="$2"; shift 2 ;;
    --engine) ENGINE="$2"; shift 2 ;;
    *) POSITIONAL+=("$1"); shift ;;
  esac
done
INPUT_AUDIO="${POSITIONAL[0]:-}"
OUTPUT_MP4="${POSITIONAL[1]:-}"

if [ -z "$INPUT_AUDIO" ] || [ ! -f "$INPUT_AUDIO" ] || [ -z "$OUTPUT_MP4" ]; then
  echo "Usage: heygen-generate.sh <input-audio.wav> <output.mp4> [--avatar-id ID] [--aspect-ratio 9:16] [--resolution 1080p] [--engine avatar_iv|avatar_v|avatar_iii]" >&2
  exit 1
fi
if [ -z "${HEYGEN_API_KEY:-}" ]; then
  echo "Error: HEYGEN_API_KEY must be set (in .env or the environment)" >&2
  exit 1
fi
if [ -z "$AVATAR_ID" ]; then
  echo "Error: no avatar id — pass --avatar-id or set HEYGEN_AVATAR_ID" >&2
  exit 1
fi

mkdir -p "$(dirname "$OUTPUT_MP4")"
TMP_JSON="$(mktemp)"
trap 'rm -f "$TMP_JSON"' EXIT

echo "Uploading audio: $INPUT_AUDIO"
curl -sS -X POST "$API_BASE/v3/assets" \
  -H "x-api-key: $HEYGEN_API_KEY" \
  -F "file=@${INPUT_AUDIO}" \
  -o "$TMP_JSON"
ASSET_ID=$(python3 -c "import json,sys; print(json.load(open(sys.argv[1]))['data']['asset_id'])" "$TMP_JSON")
echo "  asset_id: $ASSET_ID"

echo "Creating video (avatar $AVATAR_ID, $ASPECT_RATIO @ $RESOLUTION)"
TMP_BODY="$(mktemp)"
python3 -c "
import json, sys
body = {
    'type': 'avatar',
    'avatar_id': sys.argv[1],
    'audio_asset_id': sys.argv[2],
    'resolution': sys.argv[3],
    'aspect_ratio': sys.argv[4],
}
if sys.argv[5]:
    body['fit'] = sys.argv[5]
if sys.argv[7]:
    body['engine'] = {'type': sys.argv[7]}
with open(sys.argv[6], 'w') as f:
    json.dump(body, f)
" "$AVATAR_ID" "$ASSET_ID" "$RESOLUTION" "$ASPECT_RATIO" "$FIT" "$TMP_BODY" "$ENGINE"
curl -sS -X POST "$API_BASE/v3/videos" \
  -H "x-api-key: $HEYGEN_API_KEY" \
  -H "Content-Type: application/json" \
  --data @"$TMP_BODY" \
  -o "$TMP_JSON"
rm -f "$TMP_BODY"
VIDEO_ID=$(python3 -c "import json,sys; print(json.load(open(sys.argv[1]))['data']['video_id'])" "$TMP_JSON")
echo "  video_id: $VIDEO_ID"

echo "Polling for completion..."
STATUS=""
VIDEO_URL=""
for i in $(seq 1 120); do
  curl -sS -X GET "$API_BASE/v3/videos/$VIDEO_ID" -H "x-api-key: $HEYGEN_API_KEY" -o "$TMP_JSON"
  STATUS=$(python3 -c "import json,sys; print(json.load(open(sys.argv[1]))['data'].get('status',''))" "$TMP_JSON")
  echo "  [$i] status: $STATUS"
  if [ "$STATUS" == "completed" ]; then
    VIDEO_URL=$(python3 -c "import json,sys; print(json.load(open(sys.argv[1]))['data'].get('video_url',''))" "$TMP_JSON")
    break
  fi
  if [ "$STATUS" == "failed" ]; then
    echo "Error: HeyGen video generation failed:" >&2
    cat "$TMP_JSON" >&2
    exit 1
  fi
  sleep 10
done

if [ -z "$VIDEO_URL" ]; then
  echo "Error: timed out waiting for video to complete (last status: $STATUS)" >&2
  exit 1
fi

echo "Downloading: $VIDEO_URL"
curl -sS "$VIDEO_URL" --output "$OUTPUT_MP4"

if [ "$FIT" == "contain" ]; then
  echo "Stripping contain-fit letterbox bars..."
  RAW_MP4="${OUTPUT_MP4%.mp4}-raw.mp4"
  mv "$OUTPUT_MP4" "$RAW_MP4"
  # contain-fit pads with flat near-white bars (not real footage) top/bottom
  # to preserve the avatar's natural framing within the requested aspect
  # ratio. Measured once against this avatar's output (~118px top, ~114px
  # bottom on a 1920-tall frame) with a safety margin — same look/avatar
  # composites consistently, so this doesn't need re-measuring per clip.
  ffmpeg -y -i "$RAW_MP4" -vf "crop=1080:1660:0:130" -c:a copy "$OUTPUT_MP4" -loglevel error
  rm -f "$RAW_MP4"
fi

echo "Done: $OUTPUT_MP4"

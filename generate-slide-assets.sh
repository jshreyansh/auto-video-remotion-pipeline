#!/bin/bash
# generate-slide-assets.sh — Unified per-slide asset generator.
#
# Reads <prefix>-manifest.json and generates:
#   - Imagen 3 images  → public/generated/<prefix>-NN.png
#   - Veo 2 videos     → public/generated/<prefix>-NN.mp4
#
# Usage (capture output):
#   NEW_PATHS=$(bash generate-slide-assets.sh <prefix> [prompts.txt])
#
# Stdout: ["generated/ikul-00.mp4", "generated/ikul-01.png", ...]
# All progress → stderr. Skip-if-exists for fast reruns.
#
# Required: gcloud CLI + ADC (gcloud auth application-default login)
# Optional env: GOOGLE_CLOUD_PROJECT, GOOGLE_CLOUD_LOCATION

set -e

# ── Functions (must be defined before main loop) ──────────────────────────────

_generate_imagen() {
  local SLIDE_IDX="$1" FULL_PROMPT="$2" OUTPUT="$3"

  local PY_SCRIPT
  PY_SCRIPT=$(mktemp /tmp/imagen-XXXXXX.py)
  cat > "$PY_SCRIPT" <<'PYEOF'
import json, base64, os, sys
import urllib.request, urllib.error

token   = os.environ["GCLOUD_TOKEN"]
project = os.environ["VERTEX_PROJECT"]
loc     = os.environ["VERTEX_LOCATION"]
prompt  = open(os.environ["PROMPT_FILE"]).read()
output  = os.environ["OUTPUT_FILE"]

url = (f"https://{loc}-aiplatform.googleapis.com/v1/projects/{project}"
       f"/locations/{loc}/publishers/google/models/imagen-3.0-generate-001:predict")
body = json.dumps({
    "instances": [{"prompt": prompt}],
    "parameters": {"sampleCount": 1, "aspectRatio": "9:16",
                   "safetyFilterLevel": "block_few", "personGeneration": "allow_adult"},
}).encode()
req = urllib.request.Request(url, data=body,
    headers={"Authorization": f"Bearer {token}", "Content-Type": "application/json"})
try:
    with urllib.request.urlopen(req, timeout=90) as resp:
        r = json.loads(resp.read())
except urllib.error.HTTPError as e:
    err = e.read().decode()
    if e.code == 429:
        sys.exit(2)
    print(f"HTTP {e.code}: {err[:300]}", file=sys.stderr)
    sys.exit(1)
b64 = r["predictions"][0]["bytesBase64Encoded"]
with open(output, "wb") as f:
    f.write(base64.b64decode(b64))
print(f"      → saved {output} ({len(b64)//1024}KB)", file=sys.stderr)
PYEOF

  local PROMPT_TMP ATTEMPT WAIT SUCCESS EXIT_CODE
  PROMPT_TMP=$(mktemp /tmp/prompt-XXXXXX.txt)
  printf '%s' "$FULL_PROMPT" > "$PROMPT_TMP"
  ATTEMPT=0; WAIT=30; SUCCESS=false

  while [ $ATTEMPT -lt 4 ]; do
    ATTEMPT=$((ATTEMPT + 1))
    set +e
    GCLOUD_TOKEN="$TOKEN" VERTEX_PROJECT="$PROJECT" VERTEX_LOCATION="$LOCATION" \
      PROMPT_FILE="$PROMPT_TMP" OUTPUT_FILE="$OUTPUT" python3 "$PY_SCRIPT"
    EXIT_CODE=$?
    set -e
    if [ $EXIT_CODE -eq 0 ]; then
      SUCCESS=true; break
    elif [ $EXIT_CODE -eq 2 ] && [ $ATTEMPT -lt 4 ]; then
      echo "      rate limited — waiting ${WAIT}s before retry $((ATTEMPT+1))/4..." >&2
      sleep "$WAIT"; WAIT=$((WAIT * 2))
      TOKEN=$("$GCLOUD" auth application-default print-access-token 2>/dev/null)
    else
      break
    fi
  done

  rm -f "$PROMPT_TMP" "$PY_SCRIPT"
  if [ "$SUCCESS" != "true" ]; then
    echo "Error: Imagen 3 failed for slide $((SLIDE_IDX+1))" >&2
    exit 1
  fi
}

_generate_veo() {
  local SLIDE_IDX="$1" FULL_PROMPT="$2" OUTPUT="$3"

  local PY_SCRIPT
  PY_SCRIPT=$(mktemp /tmp/veo-XXXXXX.py)
  cat > "$PY_SCRIPT" <<'PYEOF'
import json, base64, os, sys, time
import urllib.request, urllib.error

token   = os.environ["GCLOUD_TOKEN"]
project = os.environ["VERTEX_PROJECT"]
loc     = os.environ["VERTEX_LOCATION"]
prompt  = open(os.environ["PROMPT_FILE"]).read()
output  = os.environ["OUTPUT_FILE"]

base_url = (f"https://{loc}-aiplatform.googleapis.com/v1/projects/{project}"
            f"/locations/{loc}/publishers/google/models/veo-2.0-generate-001")

body = json.dumps({
    "instances": [{"prompt": prompt}],
    "parameters": {
        "aspectRatio": "9:16",
        "durationSeconds": 8,
        "personGeneration": "allow_adult",
        "addWatermark": False,
    },
}).encode()
req = urllib.request.Request(f"{base_url}:predictLongRunning", data=body,
    headers={"Authorization": f"Bearer {token}", "Content-Type": "application/json"})
try:
    with urllib.request.urlopen(req, timeout=30) as resp:
        r = json.loads(resp.read())
except urllib.error.HTTPError as e:
    print(f"Veo 2 submit HTTP {e.code}: {e.read().decode()[:300]}", file=sys.stderr)
    sys.exit(1)
op_name = r["name"]
print(f"      → Veo 2 job: {op_name.split('/')[-1]}", file=sys.stderr)

for attempt in range(40):
    time.sleep(15)
    req2 = urllib.request.Request(
        f"{base_url}:fetchPredictOperation",
        data=json.dumps({"operationName": op_name}).encode(),
        headers={"Authorization": f"Bearer {token}", "Content-Type": "application/json"})
    with urllib.request.urlopen(req2, timeout=30) as resp2:
        poll = json.loads(resp2.read())
    if poll.get("done"):
        videos = poll.get("response", {}).get("videos", [])
        if not videos:
            print(f"Error: no videos in response: {json.dumps(poll)[:300]}", file=sys.stderr)
            sys.exit(1)
        b64 = videos[0]["bytesBase64Encoded"]
        with open(output, "wb") as f:
            f.write(base64.b64decode(b64))
        print(f"      → saved {output} ({len(b64)//1024}KB)", file=sys.stderr)
        sys.exit(0)
    print(f"      → waiting... {(attempt+1)*15}s", file=sys.stderr)

print("Error: Veo 2 timed out after 10 minutes", file=sys.stderr)
sys.exit(1)
PYEOF

  local PROMPT_TMP EXIT_CODE
  PROMPT_TMP=$(mktemp /tmp/prompt-XXXXXX.txt)
  printf '%s' "$FULL_PROMPT" > "$PROMPT_TMP"

  set +e
  GCLOUD_TOKEN="$TOKEN" VERTEX_PROJECT="$PROJECT" VERTEX_LOCATION="$LOCATION" \
    PROMPT_FILE="$PROMPT_TMP" OUTPUT_FILE="$OUTPUT" python3 "$PY_SCRIPT"
  EXIT_CODE=$?
  set -e

  rm -f "$PROMPT_TMP" "$PY_SCRIPT"
  if [ $EXIT_CODE -ne 0 ]; then
    echo "Error: Veo 2 failed for slide $((SLIDE_IDX+1))" >&2
    exit 1
  fi
}

# ── Main ──────────────────────────────────────────────────────────────────────

PREFIX="$1"
PROMPTS_FILE="${2:-${PREFIX}-prompts.txt}"

if [ -z "$PREFIX" ]; then
  echo "Usage: bash generate-slide-assets.sh <prefix> [prompts.txt]" >&2
  exit 1
fi

MANIFEST_FILE="${PREFIX}-manifest.json"
if [ ! -f "$MANIFEST_FILE" ]; then
  echo "Error: '$MANIFEST_FILE' not found" >&2
  exit 1
fi

PROJECT="${GOOGLE_CLOUD_PROJECT:-project-d05022ca-681a-4b39-bfc}"
LOCATION="${GOOGLE_CLOUD_LOCATION:-us-central1}"
STYLE_IMG="cinematic, dark deep blue background, photorealistic, no text, no UI elements, 9:16 portrait format, dramatic rim lighting, shallow depth of field"
STYLE_VID="cinematic dark deep blue photorealistic smooth slow camera motion, 9:16 portrait format, dramatic rim lighting"

GCLOUD=$(command -v gcloud 2>/dev/null || echo "$HOME/google-cloud-sdk/bin/gcloud")
TOKEN=$("$GCLOUD" auth application-default print-access-token 2>/dev/null)
[ -z "$TOKEN" ] && { echo "Error: no ADC token. Run: gcloud auth application-default login" >&2; exit 1; }

mkdir -p public/generated

# Read prompts file into array
declare -a PROMPTS
if [ -f "$PROMPTS_FILE" ]; then
  idx=0
  while IFS= read -r line || [ -n "$line" ]; do
    trimmed="${line#"${line%%[![:space:]]*}"}"
    trimmed="${trimmed%"${trimmed##*[![:space:]]}"}"
    [ -z "$trimmed" ] && continue
    PROMPTS[$idx]="$trimmed"
    idx=$((idx + 1))
  done < "$PROMPTS_FILE"
fi

TOTAL=$(python3 -c "import json; m=json.load(open('$MANIFEST_FILE')); print(len(m))")
echo "    Generating $TOTAL assets from $MANIFEST_FILE..." >&2

PATHS_STR=""

for i in $(seq 0 $((TOTAL - 1))); do
  VISUAL_TYPE=$(python3 -c "import json; m=json.load(open('$MANIFEST_FILE')); print(m[$i]['visual']['type'])")
  VISUAL_FILE=$(python3 -c "import json; m=json.load(open('$MANIFEST_FILE')); print(m[$i]['visual']['file'])")
  OUTPUT="public/${VISUAL_FILE}"

  if [ ${#PROMPTS[@]} -gt $i ] && [ -n "${PROMPTS[$i]}" ]; then
    BASE_PROMPT="${PROMPTS[$i]}"
  else
    BASE_PROMPT=$(python3 -c "import json; m=json.load(open('$MANIFEST_FILE')); print(m[$i].get('note', m[$i]['title']))")
  fi

  echo "      slide $((i+1))/$TOTAL [$VISUAL_TYPE]: ${BASE_PROMPT:0:60}..." >&2

  if [ -f "$OUTPUT" ]; then
    echo "      → skipping (exists)" >&2
  elif [ "$VISUAL_TYPE" = "image" ]; then
    _generate_imagen "$i" "${BASE_PROMPT}, ${STYLE_IMG}" "$OUTPUT"
  elif [ "$VISUAL_TYPE" = "video" ]; then
    _generate_veo "$i" "${BASE_PROMPT}, ${STYLE_VID}" "$OUTPUT"
  else
    echo "Error: unknown visual type '$VISUAL_TYPE' for slide $((i+1))" >&2
    exit 1
  fi

  if [ -z "$PATHS_STR" ]; then
    PATHS_STR="\"${VISUAL_FILE}\""
  else
    PATHS_STR="$PATHS_STR, \"${VISUAL_FILE}\""
  fi
done

echo "[$PATHS_STR]"

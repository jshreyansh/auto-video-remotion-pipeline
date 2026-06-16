#!/bin/bash
# gemini-assets.sh — Per-slide image generation via Imagen 3 (Vertex AI).
#
# Usage (capture output):
#   NEW_PATHS=$(bash gemini-assets.sh <prompts.txt> <prefix>)
#
# Arguments:
#   prompts.txt  — one image prompt per line (one per slide, blank lines ignored)
#                  falls back to <prefix>-narration.txt if prompts file not found
#   prefix       — e.g. "ikul" → saves public/generated/ikul-00.png ...
#
# Output files:
#   public/generated/<prefix>-NN.png
#
# Stdout: ["generated/ikul-00.png", ...]   ← capture with $()
# All progress/status goes to stderr.
#
# Required: gcloud CLI with ADC (gcloud auth application-default login)
# Optional env: GOOGLE_CLOUD_PROJECT, GOOGLE_CLOUD_LOCATION (defaults below)

set -e

PROMPTS_FILE="$1"
PREFIX="$2"

if [ -z "$PROMPTS_FILE" ] || [ -z "$PREFIX" ]; then
  echo "Usage: bash gemini-assets.sh <prompts.txt> <prefix>" >&2
  exit 1
fi

# Fall back to narration text if no dedicated prompts file
if [ ! -f "$PROMPTS_FILE" ]; then
  FALLBACK="${PREFIX}-narration.txt"
  if [ ! -f "$FALLBACK" ]; then
    echo "Error: '$PROMPTS_FILE' and '$FALLBACK' not found" >&2
    exit 1
  fi
  echo "    No prompts file — using narration as prompts: $FALLBACK" >&2
  PROMPTS_FILE="$FALLBACK"
fi

PROJECT="${GOOGLE_CLOUD_PROJECT:-project-d05022ca-681a-4b39-bfc}"
LOCATION="${GOOGLE_CLOUD_LOCATION:-us-central1}"
STYLE_SUFFIX="cinematic, dark deep blue background, photorealistic, no text, no UI elements, 9:16 portrait format, dramatic rim lighting, shallow depth of field"

# Locate gcloud
GCLOUD=$(command -v gcloud 2>/dev/null || echo "$HOME/google-cloud-sdk/bin/gcloud")
if [ ! -f "$GCLOUD" ] && ! command -v gcloud &>/dev/null; then
  echo "Error: gcloud not found. Install Google Cloud SDK." >&2
  exit 1
fi

# Get ADC access token
TOKEN=$("$GCLOUD" auth application-default print-access-token 2>/dev/null)
if [ -z "$TOKEN" ]; then
  echo "Error: no ADC token. Run: gcloud auth application-default login" >&2
  exit 1
fi

mkdir -p public/generated

# ── Read prompts ──────────────────────────────────────────────────────────────
declare -a PROMPTS
idx=0
while IFS= read -r line || [ -n "$line" ]; do
  trimmed="${line#"${line%%[![:space:]]*}"}"
  trimmed="${trimmed%"${trimmed##*[![:space:]]}"}"
  [ -z "$trimmed" ] && continue
  PROMPTS[$idx]="$trimmed"
  idx=$((idx + 1))
done < "$PROMPTS_FILE"

TOTAL=${#PROMPTS[@]}
if [ "$TOTAL" -eq 0 ]; then
  echo "Error: no prompts found in '$PROMPTS_FILE'" >&2
  exit 1
fi

echo "    Generating $TOTAL images via Imagen 3..." >&2

# ── Generate one image per slide ─────────────────────────────────────────────
PATHS_STR=""

for i in $(seq 0 $((TOTAL - 1))); do
  SLIDE_NUM=$(printf "%02d" "$i")
  OUTPUT="public/generated/${PREFIX}-${SLIDE_NUM}.png"
  FULL_PROMPT="${PROMPTS[$i]}, ${STYLE_SUFFIX}"

  # Skip if already generated (allows resuming after rate-limit interruption)
  if [ -f "$OUTPUT" ]; then
    echo "      slide $((i+1))/$TOTAL: skipping (already exists)" >&2
  else
    echo "      slide $((i+1))/$TOTAL: ${PROMPTS[$i]:0:60}..." >&2

    # Write prompt to temp file — avoids all shell quoting/escaping issues
    PROMPT_TMP=$(mktemp /tmp/imgprompt-XXXXXX.txt)
    printf '%s' "$FULL_PROMPT" > "$PROMPT_TMP"

    # Write python caller to a temp script (avoids heredoc-in-if bash issues)
    PY_SCRIPT=$(mktemp /tmp/imagen-XXXXXX.py)
    cat > "$PY_SCRIPT" <<'PYEOF'
import json, base64, os, sys
import urllib.request, urllib.error

token    = os.environ["GCLOUD_TOKEN"]
project  = os.environ["VERTEX_PROJECT"]
location = os.environ["VERTEX_LOCATION"]
prompt   = open(os.environ["PROMPT_FILE"]).read()
output   = os.environ["OUTPUT_FILE"]

url = (
    f"https://{location}-aiplatform.googleapis.com/v1/"
    f"projects/{project}/locations/{location}/"
    f"publishers/google/models/imagen-3.0-generate-001:predict"
)
body = json.dumps({
    "instances": [{"prompt": prompt}],
    "parameters": {
        "sampleCount": 1,
        "aspectRatio": "9:16",
        "safetyFilterLevel": "block_few",
        "personGeneration": "allow_adult",
    },
}).encode()
req = urllib.request.Request(url, data=body, headers={
    "Authorization": f"Bearer {token}",
    "Content-Type": "application/json",
})
try:
    with urllib.request.urlopen(req, timeout=90) as resp:
        r = json.loads(resp.read())
except urllib.error.HTTPError as e:
    err_body = e.read().decode()
    if e.code == 429:
        print("rate limited", file=sys.stderr)
        sys.exit(2)
    print(f"HTTP {e.code}: {err_body[:400]}", file=sys.stderr)
    sys.exit(1)
if "predictions" not in r:
    print(f"Unexpected response: {json.dumps(r)[:300]}", file=sys.stderr)
    sys.exit(1)
b64 = r["predictions"][0]["bytesBase64Encoded"]
with open(output, "wb") as f:
    f.write(base64.b64decode(b64))
print(f"      saved {output} ({len(b64) // 1024}KB)", file=sys.stderr)
PYEOF

    ATTEMPT=0
    MAX_ATTEMPTS=4
    WAIT=30
    SUCCESS=false

    while [ $ATTEMPT -lt $MAX_ATTEMPTS ]; do
      ATTEMPT=$((ATTEMPT + 1))
      GCLOUD_TOKEN="$TOKEN" \
        VERTEX_PROJECT="$PROJECT" \
        VERTEX_LOCATION="$LOCATION" \
        PROMPT_FILE="$PROMPT_TMP" \
        OUTPUT_FILE="$OUTPUT" \
        python3 "$PY_SCRIPT"
      EXIT_CODE=$?

      if [ $EXIT_CODE -eq 0 ]; then
        SUCCESS=true
        break
      elif [ $EXIT_CODE -eq 2 ] && [ $ATTEMPT -lt $MAX_ATTEMPTS ]; then
        echo "      rate limited — waiting ${WAIT}s before retry $((ATTEMPT+1))/$MAX_ATTEMPTS..." >&2
        sleep "$WAIT"
        WAIT=$((WAIT * 2))
        TOKEN=$("$GCLOUD" auth application-default print-access-token 2>/dev/null)
      else
        break
      fi
    done

    rm -f "$PROMPT_TMP" "$PY_SCRIPT"

    if [ "$SUCCESS" != "true" ]; then
      echo "Error: Imagen 3 failed for slide $((i+1)) after $ATTEMPT attempts" >&2
      exit 1
    fi
  fi

  if [ -z "$PATHS_STR" ]; then
    PATHS_STR="\"generated/${PREFIX}-${SLIDE_NUM}.png\""
  else
    PATHS_STR="$PATHS_STR, \"generated/${PREFIX}-${SLIDE_NUM}.png\""
  fi
done

# ── Print ASSET_PATHS array to stdout (captured by caller) ───────────────────
echo "[$PATHS_STR]"

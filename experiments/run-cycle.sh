#!/bin/bash
# Daily tick for the recurring clip-lane hook-experiment loop. Invoked by
# launchd (see ~/Library/LaunchAgents/com.cliplane.hookexperiment.plist).
# Advances experiments/hook-test-log.json by exactly one step per run -
# see run-cycle-prompt.txt for the actual decision logic (read by Claude).

set -euo pipefail

REPO=/Users/openclaw/auto-video-remotion-pipeline
LOG_DIR=/Users/openclaw/n8n-data/hook-experiment-logs
mkdir -p "$LOG_DIR"

cd "$REPO"

# Daily metrics snapshot first (experiments/metrics-log.json) — the
# hook-experiment decision logic reads real numbers, and every post gets
# its `day1` window captured whether or not it's part of a test.
python3 scripts/fetch-insights.py >> "$LOG_DIR/insights-$(date +%Y-%m-%d).log" 2>&1 || true

PROMPT="$(cat experiments/run-cycle-prompt.txt)"

/Users/openclaw/.local/bin/claude -p "$PROMPT" \
  --allowedTools "Read Write Edit Bash(curl*) Bash(npx remotion*) Bash(npx n8n*) Bash(scripts/publish-clip.sh*) Bash(ffmpeg*) Bash(ffprobe*) Bash(python3*) Bash(mkdir*) Bash(nohup*) Bash(chmod*) Bash(sleep*) Bash(ls*) Bash(cat*)" \
  --add-dir "$REPO" \
  >> "$LOG_DIR/$(date +%Y-%m-%d).log" 2>&1

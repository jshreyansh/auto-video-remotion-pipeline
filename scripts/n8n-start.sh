#!/bin/bash
# Starts n8n for this pipeline's automation (Clip Lane Publisher, IG Carousel
# Publisher, etc.) — invoked by launchd (com.cliplane.n8n.plist), RunAtLoad +
# KeepAlive so it comes back on its own after a reboot or a crash.
#
# MUST run under Node 24, not the system default (2026-08-19/20): this
# machine's `node` is v26.7.0, and n8n's native dependency `isolated-vm`
# (sandboxed Code-node execution) has no prebuilt binary for that ABI and
# fails to compile from source against its V8 API (several methods
# isolated-vm's C++ calls — PropertyCallbackInfo::This(), v8::Object::
# GetIsolate(), etc. — were removed/renamed in the V8 bundled with Node 26).
# Node 24 (already present via `brew install node@24`, just not the active
# `node` on PATH) has a matching isolated-vm prebuild, so no compilation is
# needed there at all. n8n itself is installed standalone into
# ~/n8n-data/n8n-install-node24 (not via npx) because npx re-downloads the
# whole package fresh on every invocation in this environment instead of
# caching it, which is both slow (minutes per start) and was intermittently
# leaving corrupted partial-install directories that broke the NEXT npx
# attempt too (ENOTEMPTY on cleanup).
set -uo pipefail
export PATH="/opt/homebrew/Cellar/node@24/24.19.0/bin:/opt/homebrew/bin:/usr/local/bin:$PATH"
export N8N_USER_FOLDER=/Users/openclaw/n8n-data
export N8N_RESTRICT_FILE_ACCESS_TO=/Users/openclaw/auto-video-remotion-pipeline

exec /Users/openclaw/n8n-data/n8n-install-node24/node_modules/.bin/n8n start

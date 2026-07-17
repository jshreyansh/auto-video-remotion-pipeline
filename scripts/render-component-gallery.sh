#!/bin/bash
# Superseded by scripts/sync-gallery.mjs, which reads the manifest instead
# of a hardcoded component list and also regenerates design/component-gallery.html.
# Kept as a thin wrapper so old muscle memory still works.
set -euo pipefail
cd "$(dirname "$0")/.."
exec node scripts/sync-gallery.mjs

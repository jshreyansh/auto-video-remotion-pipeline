#!/usr/bin/env python3
"""Music license gate — fails if any source file references a music track
that isn't registered as usable in public/audio/music/MUSIC_LICENSES.json.

Part of the Verify stage (docs/PRODUCTION_WORKFLOW.md) since the
2026-07-13 Content ID incident: an unregistered track ("Echo Sax End")
got ~11 YouTube uploads blocked globally. Every music file must have a
registry entry with contentid_status "safe" or "monitoring" before any
blueprint/template may reference it.

Usage: python3 scripts/check-music-licenses.py   (exit 1 on violation)
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REGISTRY = ROOT / "public/audio/music/MUSIC_LICENSES.json"
USABLE = {"safe", "monitoring"}

reg = json.loads(REGISTRY.read_text())["tracks"]

violations = []
refs = {}
for src in list((ROOT / "src").rglob("*.tsx")) + list((ROOT / "src").rglob("*.ts")):
    text = src.read_text()
    for m in re.finditer(r'audio/music/([\w./-]+\.mp3)', text):
        track = m.group(1)
        refs.setdefault(track, []).append(src.relative_to(ROOT))
        entry = reg.get(track)
        if entry is None:
            violations.append(f"{src.relative_to(ROOT)}: '{track}' has NO registry entry")
        elif entry["contentid_status"] not in USABLE:
            violations.append(
                f"{src.relative_to(ROOT)}: '{track}' status is "
                f"'{entry['contentid_status']}' — not usable")

# also flag library files missing from the registry entirely
for f in (ROOT / "public/audio/music").rglob("*.mp3"):
    rel = str(f.relative_to(ROOT / "public/audio/music"))
    if rel not in reg:
        violations.append(f"library file '{rel}' is not in MUSIC_LICENSES.json")

if violations:
    print("MUSIC LICENSE GATE FAILED:")
    for v in violations:
        print(f"  ✗ {v}")
    sys.exit(1)

print(f"Music license gate OK — {len(refs)} referenced track(s), all registered usable:")
for t in sorted(refs):
    print(f"  ✓ {t} [{reg[t]['contentid_status']}] ({len(refs[t])} refs)")

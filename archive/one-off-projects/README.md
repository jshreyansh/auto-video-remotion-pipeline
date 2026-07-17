# Archived one-off projects

Completed, delivered client video productions, moved here from the repo
root during the 2026-07-17 cleanup pass (they hadn't been touched since
2026-06-30 and the current pipeline had moved on to the `src/*.tsx`
blueprint system — see the root `README.md` and `docs/PRODUCTION_WORKFLOW.md`
for what's actually live today).

- **Atenopress® HCP education video** — `atenopress-education.tsx` +
  `make_atenopress.sh` (v1), `atenopress2-education.tsx` +
  `make_atenopress2.sh` (v2)
- **I-Kul patient education video** — `ikul-education.tsx` +
  `make_ikul.sh`

## If you ever need to re-run one of these

These `make_*.sh` scripts were written assuming they lived at the repo
root, calling sibling tool scripts (`tts-slides.sh`,
`generate-slide-assets.sh`) by bare relative path and writing output to
a relative `out/`. They were moved here as-is (git history preserved via
`git mv`), **not** path-fixed, since re-running a completed client
deliverable is unlikely and the fix couldn't be tested without actually
re-generating paid Cartesia/Gemini assets.

To re-run one: either copy the `make_*.sh` + its `*.tsx`/`*-narration.txt`/
`*-prompts.txt` siblings back to the repo root temporarily, or edit the
script's relative references (`tts-slides.sh`, `generate-slide-assets.sh`,
`out/`) to point at the real repo root before running. The shared tool
scripts (`cartesia-tts.sh`, `tts-slides.sh`, `gemini-assets.sh`,
`generate-slide-assets.sh`) still live at the repo root — they weren't
moved, since they're documented in the root `README.md` as the shared
"legacy slide style" tooling, still valid for that style of video.

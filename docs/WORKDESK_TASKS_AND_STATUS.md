# Content Studio Workdesk — Tasks, Decisions & Cross-Laptop Setup

> Snapshot exported from the primary Feynest Content Studio workdesk on **18 Dec 2026** so another laptop cloning this repo has the full studio roadmap, active task board, and setup steps (with zero secrets or local tokens).

---

## 1. Studio Mission & Priority Order

This repository powers a reusable **Content Studio** for multiple channels and products (product launches, clip lanes, LinkedIn carousels, and faceless explainer channels).

**Active priority order (locked 15–18 Dec 2026):**
1. **`T-4` (HIGH):** Ship the **Feynest Launch Film** manually across X, LinkedIn, Instagram, and YouTube → wire `@feynest` accounts into n8n → produce initial Feynest community channel videos.
2. **`T-1`:** Organize the social posting pipeline & keep its lanes cleanly separated and running.
3. **`T-2`:** Produce Episode 1 of the new faceless product-decisions channel (**Sonos 2024 app**).
4. **`T-3`:** Finalize `docs/CONTENT_STUDIO_SPEC.md` and sort studio capabilities into native Feynest features vs. agent skills vs. external services.

---

## 2. Active Task Board

### `T-4` — Finish Feynest launch film and launch Feynest community channel *(High Priority)*
- **Done:**
  - [x] Review `tacit-launch-film-v5.mp4` against `feynest.si` and agree v6 edits
  - [x] Rebrand and polish the Feynest launch film (v6 → Cut 6) to director approval (`1920×1080 @ 24fps`, `2:20.8`, `-14.00 LUFS / -1.35 dBTP`, VO-free, GTA 6 beat/bar synced, locked single-line ending: `Feynest — A Visual Workdesk for Building with AI`)
  - [x] Complete v4 Codex vs. Claude thumbnail showdown (4 high-gravitas options ready for final pick & YouTube Test & Compare)
- **Next:**
  - [ ] Lock final thumbnail picks into `LAUNCH_DAY_KIT.md` and execute manual launch across X, LinkedIn, Instagram (`personal` + `@the_missing.context` + `@feynest` 3-way Collab, native 16:9), and YouTube (`@feynest` Brand Account with Test & Compare + `@the_missing.context` boost)
  - [ ] Wire new `@feynest` YouTube, Instagram, and LinkedIn credentials into the n8n posting pipeline cleanly separated from `@the_missing.context`
  - [ ] Plan and produce initial Feynest community channel videos together

### `T-1` — Organise the social posting pipeline and get its lanes posting again
- **Done:**
  - [x] Map the pipeline (`docs/PIPELINE_MAP.md`)
- **Next:**
  - [x] Save uncommitted pipeline code/docs/skills cleanly to git `main` (heavy media gitignored)
  - [ ] Tidy legacy loose scripts/folders and verify test clip + carousel renders
  - [ ] Verify Instagram (`@the_missing.context`) and LinkedIn lanes are either deliberately posting or paused

### `T-2` — Make the first episode of the new faceless channel (Sonos)
- **Decisions locked (see `docs/CHANNEL_BRIEF_DECISION.md` & `docs/CHANNEL_TOPIC_RESEARCH.md`):**
  - Separate from Missing Context (which stays AI/tech news).
  - Topic: the product decision behind how companies win or fail (global English). First episode: **Sonos's 2024 app**.
  - Goal: ad income — Shorts test topics, winners become long-form videos.
  - Style: one recognizable look per channel + one recurring 3D host (Blender or Three.js); user records Episode 1 voice; budget `<= $50/mo` to start.
- **Done when:**
  - [ ] User chooses 1 of 3 visual look tests of the same Sonos scene
  - [ ] Every Sonos fact in the script has a checked source
  - [ ] User approves script, storyboard, and spending
  - [ ] User approves finished video

### `T-3` — Agree the content studio spec, then sort its abilities for Feynest
- Current draft: `docs/CONTENT_STUDIO_SPEC.md` (not yet approved).
- Rule: agree the spec here first; build native Feynest features in separate Feynest app workdesks.
- **Done when:**
  - [ ] Spec is agreed
  - [ ] Every numbered ability is tagged: `native` / `agent skill` / `outside service` / `not now`

---

## 3. Quick-Start on Another Laptop (Feynest Workdesk)

Heavy raw media (`productions/*/public/`, `clip-lane-src/`, `out/`, `public/audio/`, `build/`) is intentionally gitignored (~1.5 GB) so cloning and pushing stays fast.

To start producing videos on a fresh laptop:
1. **Clone & install:**
   ```bash
   git clone https://github.com/jshreyansh/auto-video-remotion-pipeline.git
   cd auto-video-remotion-pipeline
   npm install
   ```
2. **Environment variables:** Create a local `.env` (never committed) with your API keys (Gemini, Cartesia/TTS, Cloudflare R2, n8n/publish IDs as needed — see `docs/PIPELINE_MAP.md`).
3. **Prerequisites on macOS:** `node` (v20+), `ffmpeg` / `ffprobe`, `yt-dlp`, `python3` (`pillow`, `numpy`, `scipy`, `scikit-image` if running image/audio helpers), and Google Chrome (for Remotion headless rendering).
4. **How agents in Feynest automatically pick up everything:**
   - **Claude Code** auto-reads `CLAUDE.md` (which imports `AGENTS.md` and points to `docs/CREATIVE_TASTE_AND_MEMORY.md`, `docs/WORKDESK_TASKS_AND_STATUS.md`, `docs/PRODUCTION_WORKFLOW.md`, and `LIBRARY/component-registry.json`).
   - **Codex / Antigravity / OpenCode** auto-read `AGENTS.md` and can invoke the repo skill `.agents/skills/make-video/SKILL.md`.
5. **Rendering reminder:** Always render Remotion compositions with a slim `--public-dir` containing only that production's media and use `<Html5Video>` for multi-clip timelines (see `docs/CREATIVE_TASTE_AND_MEMORY.md` §5).

# Auto Video Remotion Pipeline

> **For AI agents — start here, in this order, before touching any file:**
> 1. **`docs/PRODUCTION_WORKFLOW.md`** — the actual stage-by-stage process (Brief → Script → Shot Plan → Generate → Build → Director Pass → Verify → Ship), the revision protocol (which stage a piece of feedback actually affects), and hard-won pitfalls (audio-Sequence duration bugs, hook-clip conventions, the Director Pass design-quality bar). **This is the current, authoritative process — read it before this README's older sections below.**
> 2. **`docs/ASSET_SOURCING.md`** — the rule for real people/company logos/screenshots, plus B-roll and hook-clip vetting.
> 3. **`LIBRARY/component-registry.json`** — every reusable visual component, searchable, with "when to use" guidance. Check it before building something new.
> 4. This README covers repo setup, an older slide-based video style (still valid for that style, marked below), and shared code patterns. It is not the process doc — that's #1.
>
> None of this is Claude-specific. It's plain markdown/JSON any coding agent can read — follow it the same way regardless of what model is driving.

A portrait-mode (1080×1920) video generation pipeline built on [Remotion](https://www.remotion.dev/). It converts structured TSX compositions + TTS narration into polished MP4 videos — the kind used for TikTok, Instagram Reels, and LinkedIn short-form content.

**Owner:** [@jshreyansh](https://github.com/jshreyansh)  
**Output format:** 1080×1920 portrait · 30fps · AAC audio  
**TTS engine:** [Cartesia](https://cartesia.ai) `sonic-2` via `cartesia-tts.sh`  
**Renderer:** Remotion via `npx remotion render`

---

## How the Pipeline Works

```
TOPIC / BRIEF
    ↓
Narration text  (one paragraph per slide, written by agent)
    ↓
TTS audio       (say -v Samantha -r 175 → .aiff → .wav)
    ↓
Word-count sync (frame allocation per slide proportional to word count)
    ↓
TSX composition (React components with interpolate() animations)
    ↓
Remotion render (npx remotion render file.tsx ComponentId out/video.mp4)
    ↓
Audio merge     (ffmpeg -i video.mp4 -i narration.wav → final.mp4)
```

### The Word-Count Sync System (Critical)

Every slide's frame duration is calculated from its word count so the visuals stay in sync with the narration. This is the core timing mechanic — **do not skip it**.

```python
# Calculate frames per slide
word_counts = [18, 18, 15, 17, ...]     # count words per slide
audio_seconds = 62.0                     # get from ffprobe after TTS
total_frames = int(audio_seconds * 30)   # 30 fps

frames_per_word = total_frames / sum(word_counts)
slide_frames = [round(wc * frames_per_word) for wc in word_counts]

# Adjust last slide so total matches exactly
diff = total_frames - sum(slide_frames)
slide_frames[-1] += diff
```

Then set `const SLIDE_FRAMES = [185, 185, 154, ...]` at the top of the TSX.

---

## Quick Start

```bash
# Clone and install
git clone https://github.com/jshreyansh/auto-video-remotion-pipeline.git
cd auto-video-remotion-pipeline
npm install

# Render a pre-built video
bash make_ikul.sh          # I-Kul pharma education video (~62s)

# Or render any TSX directly
npx remotion render pharma-supply-chain-visual.tsx PharmaSupplyChain out/pharma.mp4
ffmpeg -i out/pharma.mp4 -i narration.wav -c:v copy -c:a aac -shortest out/pharma_final.mp4
```

**Requires a Cartesia API key** — copy `.env.example` to `.env` and fill in `CARTESIA_API_KEY` and `CARTESIA_VOICE_ID`. The rest of the pipeline is cross-platform (macOS/Linux/Windows).

---

## Visual Design System

### Palette Options Used Across Videos

| Style | Background | Accent | Use case |
|---|---|---|---|
| **dark-tech** | `#0a0a0a` / `#1a1a2e` | `#ff6b35` (orange) | CS / algorithms / startup |
| **medical-blue** | `#050a1a` | `#00b4d8` (cyan) | Pharma / health / education |
| **brutal** | `#000` | `#00FF88` (green) | Tech drops / announcements |

### Standard Layout (Portrait 1080×1920)

```
y=50     → Header: brand badge (left) + slide counter (right)
y=128    → Title: UPPERCASE, accent color, 38px bold
y=50%    → Visual diagram: centered, max ~900px wide, ~720px tall
bottom=76 → Subtitle box: frosted glass, 32px white text
bottom=0  → Progress bar: 5px accent gradient
```

### Animation Primitives (Remotion)

```tsx
import { interpolate, useCurrentFrame } from "remotion";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" };

// Fade in over 18 frames
const opacity = interpolate(frame, [0, 18], [0, 1], clamp);

// Slide up from 20px below
const y = interpolate(frame, [0, 22], [20, 0], clamp);

// Stagger: item i starts at i*12 frames
const staggerOpacity = (i) => interpolate(frame, [i*12, i*12+22], [0, 1], clamp);

// Pulse loop (e.g. every 40 frames)
const pulse = interpolate(frame % 40, [0, 20, 40], [1, 1.06, 1]);

// Fade in + fade out (for full scene opacity)
const fadeInOut = (sf, dur) =>
  interpolate(sf, [0, 18], [0, 1], clamp) *
  interpolate(sf, [dur - 18, dur], [1, 0], clamp);
```

---

## Example Videos Built With This Pipeline

> Everything in this section except #1 has been moved to `archive/legacy-2026-03-04/`
> (root) and `archive/legacy-2026-03-04/src/` (src) — pre-v4 one-off experiments,
> kept for reference but not part of the active pipeline. Paths below are historical;
> prefix with the archive path to find them. For the current, live pipeline see
> `src/explainer-blueprint.tsx` (built on the v4 `Engine.*` component library —
> `docs/V4_COMPONENT_LIBRARY.md`, `docs/COMPONENT_GOVERNANCE.md`) and the
> `atenopress-education.tsx` / `atenopress2-education.tsx` / `ikul-education.tsx`
> productions still at repo root.

### 1. I-Kul Patient Education (`ikul-education.tsx`)
**Brief:** Teach patients how to use I-Kul (Intas Pharmaceuticals) eye drops  
**Scenes:** 10 · **Duration:** ~62s · **Style:** medical-blue  
**Render:** `bash make_ikul.sh`

Scene breakdown:
- Eye with animated red veins (pulsing glow)
- 3×2 trigger icon grid (stagger cards in)
- Product bottle reveal with brand glow
- 2×2 ingredient cards (color-coded per ingredient)
- Before/after blood vessel cross-section (vasoconstriction)
- Rotating snowflake (cooling effect)
- 4-step application guide (slide in from left)
- Dosage dashboard with pulsing 72h warning
- 3 precaution warning cards (slide up)
- Pulsing 72h clock + doctor CTA

Narration file: `ikul-narration.txt` (one paragraph per slide)  
Plan file: `IKUL_VIDEO_PLAN.md` (full visual + dialogue spec)

---

### 2. Pharma Supply Chain (`pharma-supply-chain-visual.tsx`)
**Brief:** Explain how medicine travels from factory to patient  
**Scenes:** 8 · **Duration:** ~45s · **Style:** dark-tech (orange)  
**Render:**
```bash
npx remotion render pharma-supply-chain-visual.tsx PharmaSupplyChain out/pharma.mp4
ffmpeg -i out/pharma.mp4 -i narration.wav -c:v copy -c:a aac -shortest out/pharma_final.mp4
```
Custom diagram components: `SupplyChainDiagram`, `FlaskDiagram`, `FactoryDiagram`, `QualityCheckDiagram`, `WarehouseDiagram`, `LogisticsDiagram`, `PharmacyDiagram`, `RegulationDiagram`

---

### 3. One Piece Manga Reader (`src/onepiece-chapter1177.tsx`)
**Brief:** Fullscreen manga page viewer with narration overlay  
**Style:** Dark background, fullscreen `objectFit: cover` images, subtitle bar  
**Input:** PNG pages in `public/manga-images-latest/`  
**Key mechanic:** Each page gets frames proportional to its panel count / word count in narration

---

### 4. Algorithm Explainers
- `binary-search.tsx` — Binary search visualization with animated array
- `greedy-algorithm.tsx` — Greedy algorithm step-by-step
- `neural-network.tsx` — Neural network layer diagram
- `how-ai-works.tsx` — AI explainer with layered diagram

---

### 5. News / Opinion Videos
- `us-iran.tsx` — Geopolitical breakdown
- `entrepreneurship.tsx` / `entrepreneurship-v2.tsx` — Startup mindset
- `xai-video.tsx` / `xai-video-with-images.tsx` — xAI news with Pexels images
- `threads-final.tsx` — Threads platform breakdown

---

### 6. Quote / Wisdom Videos
- `nietzsche.tsx` — Single quote, cinematic dark
- `wisdom-video.tsx` — Multi-quote carousel
- `seven-sins-video.tsx` — Seven deadly sins breakdown

---

## File Structure

```
auto-video-remotion-pipeline/
├── VISION.md                # Agency-level philosophy, roadmap, tech stack decisions
├── README.md                # This file — agent-facing pipeline mechanics
├── docs/
│   ├── PIPELINE_HLD.md          # v4 pipeline design (multi-model orchestration)
│   ├── COMPONENT_GOVERNANCE.md  # Rules for adding to the Engine.* component library
│   ├── V4_COMPONENT_LIBRARY.md  # Index of all Engine.* components
│   └── GEMINI_ASSETS_PLAN.md    # Image/video generation architecture
├── atenopress-education.tsx     # Active production: Atenopress HCP video
├── atenopress2-education.tsx    # Active production: Atenopress v2
├── ikul-education.tsx           # Active production: I-Kul patient education
├── make_atenopress.sh / make_atenopress2.sh / make_ikul.sh
│                                 # Per-production render pipelines (cd to repo root,
│                                 # call sibling tool scripts below — do not move these
│                                 # tsx/sh pairs without updating the hardcoded paths)
├── cartesia-tts.sh, tts-slides.sh, gemini-assets.sh, generate-slide-assets.sh
│                                 # Shared tool scripts called by the make_*.sh above
├── src/
│   ├── index.tsx             # Root registration — the source of truth for what's "live"
│   ├── explainer-blueprint.tsx  # Current blueprint: composes Engine.* components
│   ├── db-pool-queue.tsx     # Standalone production (own registerRoot)
│   ├── manga-video-pdf.tsx, inference-video.tsx, v4-library-demo.tsx,
│   │   mcv2-demo.tsx, mcv3-demo.tsx   # Other compositions registered in index.tsx
│   ├── components/          # The v4 component library ("Engine.*") — see docs/
│   │   ├── engine.tsx, animations.tsx, primitives.tsx, composition.tsx, templates.tsx
│   │   └── brand.tsx, data-viz.tsx, structures.tsx, fonts.ts, kinetic-captions.tsx, modcontv2.tsx
│   ├── dls/                 # Video DSL (schema/parser/resolver) — used by cli/generate.js,
│   │                          not by index.tsx compositions
│   └── manga/                # Manga-specific pipeline (extractor, composer, OCR, templates)
├── archive/legacy-2026-03-04/   # ~90 pre-v4 one-off video experiments, archived not
│                                  deleted (git mv) — nothing here is imported by index.tsx
├── public/                  # Static assets served via staticFile() — untouched in this pass
├── scripts/                 # Pexels/news-image fetch scripts + per-production sidecar files
├── package.json             # Remotion + deps
└── .gitignore               # Excludes: node_modules, out/, *.wav, *.mp4, *.aiff
```

---

## How to Create a New Video — Legacy Slide Style (Agent Instructions)

> **This section describes the older simple slide-deck style** (word-count-synced
> `SLIDE_FRAMES`, one scene component per slide, `say`/basic-Cartesia narration).
> It's still valid for that specific style of video. For anything with an
> avatar (HeyGen), per-segment narration with word-level timestamps, or the
> reusable component library, use **`docs/PRODUCTION_WORKFLOW.md`** instead —
> that's the current process for the videos this repo actually produces now
> (see e.g. `src/strix-blueprint.tsx`). Don't default to the pattern below
> just because it's first in this file.

### Step 1 — Write the narration
```
One paragraph per slide. Plain text. No special characters.
Count words per slide — you'll need this for frame calculation.
Save as: <topic>-narration.txt
```

### Step 2 — Generate per-slide TTS and get exact frame counts
```bash
# Set credentials once in .env (copy from .env.example)
NEW_FRAMES=$(bash tts-slides.sh <topic>-narration.txt <topic>)
```

`tts-slides.sh` generates one Cartesia WAV per slide, measures each with `ffprobe`, concatenates into `<topic>-narration.wav`, and prints the exact `SLIDE_FRAMES` array.

### Step 3 — Patch the TSX
```bash
sed -i '' "s/^const SLIDE_FRAMES = \[.*\];/const SLIDE_FRAMES = $NEW_FRAMES;/" <topic>.tsx
```

**Never hardcode `SLIDE_FRAMES` and never use word-count estimation.** Words like "Phenylephrine" take 3× longer to say than "in" — word-count estimation drifts across slides and the error accumulates. Per-slide audio measurement is the only way to guarantee frame-perfect sync.

### Step 4 — Write the TSX
Copy the structure from `ikul-education.tsx` (cleanest, most recent example):
- Set `SLIDE_FRAMES`, `TITLES`, `SUBTITLES` arrays at the top
- Write one scene component per slide (`const SceneN: React.FC<{sf:number}> = ...`)
- `sf` = slide-local frame (frame since slide started)
- `dur` = total frames for current slide
- Use `interpolate(sf, [start, end], [from, to], clamp)` for all animations
- Register with `registerRoot(() => <Composition id="..." ... />)`

### Step 5 — Render
```bash
npx remotion render <file>.tsx <ComponentId> out/<topic>_video.mp4
ffmpeg -y -i out/<topic>_video.mp4 -i <topic>-narration.wav -c:v copy -c:a aac -shortest out/<topic>_final.mp4
```

---

## Shared Components Worth Reusing

**`src/components/engine.tsx`** — `TYPOGRAPHY` constant with font stacks, weights, letter-spacing presets, and glow values.

**Standard card pattern** (used across all videos):
```tsx
<div style={{
  background: "rgba(0,180,216,0.08)",
  border: "1.5px solid rgba(0,180,216,0.28)",
  borderRadius: 20,
  padding: "22px 26px",
}}>
```

**Stagger animation pattern:**
```tsx
{items.map((item, i) => (
  <div style={{
    opacity: interpolate(sf, [i*12, i*12+22], [0, 1], clamp),
    transform: `translateY(${interpolate(sf, [i*12, i*12+22], [20, 0], clamp)}px)`,
  }}>
    {item}
  </div>
))}
```

---

## Dependencies

```json
{
  "remotion": "^4.0.441",
  "react": "^18",
  "react-dom": "^18",
  "typescript": "^5"
}
```

External CLI tools required (must be on PATH):
- `ffmpeg` — audio/video processing
- `ffprobe` — audio duration detection
- `say` — macOS TTS (built-in)
- `npx` — Remotion CLI runner

---

## Permanent Rules

1. **Portrait always:** `width={1080} height={1920}` — never landscape
2. **Word-count sync (legacy slide style only):** Frame allocation must match narration word count. The per-segment avatar/blueprint style (see `docs/PRODUCTION_WORKFLOW.md`) instead uses `scripts/generate-voiceover.sh`'s real measured duration + per-word timestamp JSON directly — don't estimate durations from word counts there, ffprobe/Cartesia's own timings are authoritative.
3. **TTS settings:** Cartesia `sonic-2` via `cartesia-tts.sh`/`scripts/generate-voiceover.sh` — set `CARTESIA_API_KEY` + `CARTESIA_VOICE_ID` in `.env`
4. **No letterboxing:** Images use `objectFit: "cover"`
5. **Subtitle text = TTS text:** Subtitles (`SUBTITLES[]` or `KineticCaption`'s `wordTimings`) must exactly match the narration audio actually generated, not the script draft — if narration gets regenerated, re-derive captions from the new timing JSON, don't hand-edit stale ones.
6. **`<Audio>` duration must span the full segment, never a shorter sub-Sequence:** nesting it inside a shorter visual Sequence silently truncates the narration — give it its own Sequence at the full segment duration. See `docs/PRODUCTION_WORKFLOW.md`'s Verify checklist; this exact bug shipped once and was caught late.
7. **Output goes to `out/`:** Never committed (gitignored)
8. **Audio files not committed:** `.wav`, `.aiff`, `.mp3`, `.m4a` are gitignored — regenerate on each machine

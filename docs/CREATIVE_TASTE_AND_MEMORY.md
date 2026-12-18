# Creative Taste, Craft Rules & Shared Studio Memory

> **For every agent (Claude, Codex, Antigravity) on any machine:** Read this alongside `docs/PRODUCTION_WORKFLOW.md` before planning, writing, recording, editing, or designing thumbnails in this repo. These rules were distilled directly from the director's review cycles across the Feynest Launch Film (`Cut 1` → `Cut 6`), v1–v4 Thumbnail Showdowns, and Clip-Lane experiments.

---

## 1. Editorial & Storytelling Taste

- **Show, don't lecture (Apple-style):** Prefer real product proof + crisp on-screen callouts + culturally resonant clips over wall-to-wall explanatory voiceover. Never pad with corporate slideware (`WORKFLOW 01/03`, feature bullet lists, custom beige manifesto slides) or explain brand etymology.
- **Interleave famous/cultural voices — never dump them upfront:** Place each recognizable speaker directly before the product beat they set up (`legend states tension/principle` → `3–5 word title card` → `immediate product proof`). Pick quotes with genuine scale and weight (e.g., Boris Cherny's *"thousands of agents"* over *"five agents"*; Feynman's full *"There are no miracle people… They're just people."* carried as a voice-only L-cut over the finale; Michael Scott for instant relatable chaos).
- **Cinematic, punchy title-card escalation:** Use sharp 3–5 word rhetorical beats (`"We were promised this."` → `"We settled for this."` → `"One box became twenty."`), never flat prose (`"So we opened more"`). Animate cards immediately on frame 1 (e.g., typing starts the instant the chatbox lands) and trim dead pauses or redundant bridge clips that delay a reveal.
- **Positioning & copy taste:** Position Feynest around systems thinking, multi-agent building, and visual orchestration — never like a narrow frontend/CSS design tool. Choose serious, timeless verbs over slang or flat words (e.g., **`A Visual Workdesk for Building with AI`** on one continuous line, not *"Working with AI"* or *"Vibing with AI"*).
- **Creative workflow & multi-agent pairing:**
  - For big creative shifts, storyboard/sketch and align before building; during cut reviews, collect full feedback before making edits.
  - Match agents to strengths: **Claude** for visual taste, editorial judgment, honest critiques, and live app staging/recording; **Codex** for precision audio/BPM engineering, motion plumbing, and built-in reference-guided image generation.
  - When asking the director decisions, use **in-chat multiple-choice questions** (interview style with a `(Recommended)` pick), not long text lists at the bottom of a message.

---

## 2. Visual Overlays, UI Screen Recordings & Motion Craft

- **Product comes first:** Overlays must orient the viewer in under a second without obscuring or competing with the UI action.
- **Lock all feature callout labels to ONE fixed top-center anchor:** Place every callout in the same upper band (`top: ~50px` centered, clear of the top bezel) arriving early in the shot. Moving labels across bottom/left/right/top forces eye-hunting so viewers miss the text before it exits.
- **Inverted high-contrast callout styling over dark-mode UIs:** Dark frosted-glass pills blend into dark app chrome and get missed. Use inverted high-contrast styling (e.g., warm-ivory ceramic capsule `#F7F6F1`, dark `#111317` badge with `#6EE7D8` accent dot, bold `#101216` text).
- **Dynamic-Island capsule unfold without letter clipping:** Never use `clipPath: inset(...)` to animate rounded callout pills (it slices vertically through characters mid-animation). Animate `maxWidth` + `marginLeft` on an `overflow: hidden` inner text wrapper inside an `inline-flex` rounded capsule so the physical rounded edge glides open smoothly.
- **Viral-reel captions on spoken clips:** Use large, heavy captions placed **just below vertical center** (never covering the speaker's face, never buried tiny at the bottom) paired with an enlarged bold speaker name tag on the left. Once a 3D logo/ident finale begins, switch to **voice-only** (no captions over the 3D ident).
- **Alive, organic, non-grid product recordings:**
  - Never record a bare empty workspace or stiff rigid grid. Stage a rich wallpaper, organically distributed nodes (hand sketches, flow diagrams, terminals, recognizable browser sites like YouTube/YC/a16z, docked/floating manager), and capture on a large display.
  - Trim dead air at start/end, speed up slow waits (`~2×`) to match musical momentum, and use smooth Screen Studio-style guided camera zooms (e.g., zoom into clicked card → pan/zoom into opened sidebar) instead of static wide frames or jerky jumps.
- **Respect real 3D crafted assets:** Play crafted Blender 3D idents cleanly end-to-end for the finale instead of replacing them with custom 2D end cards, and cut confusing mini-bridge clips.

---

## 3. Music, Rhythm & Audio Mastering Taste

- **Iconic, culturally magnetic music over generic stock:** Prefer bold, energetic, recognizable tracks (e.g., GTA 6 / *Justice: Flower In A Hurricane*) over safe corporate background beds.
- **Continuous music bed from `0:00` to end:** Keep music flowing smoothly across the entire film (present even subtly under the opening hook). Zero dead silent gaps and zero jarring mid-track restarts.
- **Edit tightly to musical bars and 8-counts:** Measure exact BPM and beat timestamps before cutting. Land the hero product reveal dead-on the main beat drop / groove entry, and align transitions, tab switches, and speed ramps to the BPM grid.
- **Graduated, natural dialogue ducking:** Dip music gently (`~-7 to -8 dB`) under normal spoken clips so voices stay crisp without killing energy; reserve deep ducking (`~-12 to -14 dB`) only for high-emotion climax/finale lines (like Feynman's closing line) or to bridge smoothly into a final swell.
- **Realistic, restrained SFX only:** SFX must match the real UI/physical action (crisp subtle clicks/ticks). Never put cartoonish/dramatic SFX (like sword slashes or heavy whooshes) on mouse clicks — replace with a real click or remove completely.
- **Broadcast master loudness target:** `-14.0 LUFS` integrated, true peak `<= -1.0 dBTP`, verified with zero unintended silence gaps.

---

## 4. High-CTR Thumbnail Craft (Distilled from v1–v4 Showdown)

- **One light source — and it is the product:** The #1 reason a thumbnail has *gravitas* instead of looking like a cheap collage is **unified lighting** (warm key / cool bounce from the glowing dark workspace hitting every subject as one coherent camera moment).
- **Never paste blurry 480p VHS frames or cartoon clipart:** Low-res archival video cutouts, glowing mask halos, vector phones, sticky-note clipart, lightning bolts, and red badges destroy authority and scream "amateur template."
- **Real product + real tension:** Pair either:
  1. **Shared Discovery (Cold-Feed CTR):** Focused legends (e.g., Feynman, Jobs, Altman) leaning in with converging downward gaze onto a glowing real dark Feynest workspace + clean pure-white `STOP CHATTING.` headline, OR
  2. **Product Monument (X / LinkedIn Brand Launch):** Brushed-titanium 3D Feynest mark on a dark studio table + tilted glowing Feynest canvas + massive white `RIP CHATBOX.` + subtle dead chatbox fading in the shadows, OR
  3. **Documentary Solo (Veritasium style):** One crisp, dramatic studio portrait of Feynman leaning in, lit by a real pixel-exact glowing Feynest canvas + bold `STOP CHATTING.`.
- **Headline & safe-zone discipline:** Heavy, 2-word imperative headlines (`STOP CHATTING.`, `RIP CHATBOX.`) beat passive descriptions. Always keep the bottom-right clear for YouTube's duration badge (`2:20`) and **verify every thumbnail at 168px mobile feed width** (on both dark and light backgrounds) before shipping. Export `<2 MB` JPEG upload versions alongside 1920×1080 PNG masters.

---

## 5. Verified Remotion & Pipeline Engineering Patterns

- **Use `<Html5Video>` instead of `<OffthreadVideo>` for multi-clip renders on macOS:** `<OffthreadVideo>` routes every frame as an uncompressed PNG through `localhost:3000/proxy` and can crash with `ECONNRESET` or hang on `delayRender()` seeks across >4–5 clips. Pre-standardize source clips to constant-frame-rate 24fps H.264 `yuv420p` `+faststart` MP4s and render with `<Html5Video>` + `--image-format=jpeg`. If a long video seek ever stalls, fall back to `--concurrency=1 --timeout=300000`.
- **Always use a minimal `--public-dir`:** Remotion copies the entire `public/` directory into a temp bundle on every render/still. Build a minimal hardlinked/copied public folder containing ONLY the assets referenced by that composition (e.g. `--public-dir=.render-public` or `/tmp/<cut>-pub`) so renders copy ~10–50 MB instead of gigabytes.
- **Still-render proof scripts belong inside repo `scratch/` (not `/tmp/`):** Node ESM resolution for `@remotion/bundler` walks up from the script path, so scripts in `/tmp/` fail with `ERR_MODULE_NOT_FOUND`. Always visually inspect key frames + mid-animation strips before running a full 1080p render.
- **Verify voice L-cut end frames with 100ms RMS audio envelopes, not Whisper alone:** Whisper can under-report trailing consonants/breath by 200–300 ms. Measure the actual RMS envelope before locking cut frames and audio fade-outs.

---

## 6. Clip-Lane Viral Formula & Experiment Learnings

Accumulated from `experiments/hook-test-log.json` and `docs/CLIP_LANE_WORKFLOW.md`:
- **Cold-open discipline is the #1 lever:** The first spoken word must be the actual claim/quote/reaction — never an interviewer's framing question or *"so basically..."* runway.
- **Contrarian-claim headlines beat questions & raw numbers:** Stated verdicts (*"Most companies are hiring engineers wrong"*) beat number-led openers and yes/no questions on `reels_skip_rate`.
- **Recognition-anchor priority:** Lead the headline with whichever of `{speaker name, company/brand, raw claim}` is most recognizable to a scrolling viewer.
- **No early definition cards inside the 3s hook window:** A card popping up at `2.0s` hurt both skip rate (`45.9%` → `55.2%`) and avg watch time (`6.98s` → `5.18s`). Place explanatory cards *after* the hook window closes.
- **A/B test design rules on Instagram:**
  1. Never hold `igCaption` byte-identical across test arms (triggers ~20× duplicate-distribution collapse); paraphrase per post.
  2. Use a 2×2 design (two source moments × two treatments) interleaved so same-moment clips are never adjacent.
  3. Judge hook quality via per-post-normalized `reels_skip_rate` and completion ratio (`avg_watch_time / clip_duration`), never raw reach alone.
  4. Verify `*-words.json` is non-empty before testing captions (`KineticCaption` silently falls back to proportional splits when empty).
- **Publishing transport:** Publish clips via Cloudflare R2 (`scripts/publish-clip-r2.py`), not `cloudflared` quick tunnels.

---

## 7. Feynest Workdesk & Collaboration Preferences

- **Auto-open created review visuals:** Whenever creating a visual review artifact (storyboard, thumbnail gallery, rendered cut preview, mockup), open it immediately on the Feynest canvas and call `focus_node` — don't ask first.
- **Ask before tidying/modifying canvas:** Never silently rearrange, relabel, add stray notes, or close existing canvas nodes when in doubt — ask first.
- **Report worker finishes immediately:** When delegating to Claude/Codex workers on the canvas, watch them via `watch_node` and relay their verdict/output right away as soon as they settle.
- **Product-lead partnership:** Treat the user as creative director & product lead — surface trade-offs, options, and targeted human tasks rather than silently making taste calls.

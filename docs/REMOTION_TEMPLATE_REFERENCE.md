# Remotion Template Reference — reactvideoeditor/remotion-templates

A standing catalog of what's available in
[reactvideoeditor/remotion-templates](https://github.com/reactvideoeditor/remotion-templates)
(81 templates, 9 categories), so a future video that needs "a donut chart"
or "a whip-pan transition" doesn't require re-researching what exists —
just build our own version, verified against the real video that needs
it, per `docs/COMPONENT_GOVERNANCE.md`.

**License correction:** an earlier pass on this repo concluded "no
license, all rights reserved" from GitHub's auto-detector returning 404
for a `LICENSE` file. That was wrong — the README's own License section
(bottom of the file, easy to miss if you stop at the template tables)
states: *"All templates in this repository are available under the MIT
License. You can use them in personal and commercial projects, but
attribution is appreciated where applicable."* Direct adaptation of their
actual source is legitimately fine; attribute in the blueprint/component
file header when a component is meaningfully based on one of theirs, same
spirit as the image-provenance comments in `docs/ASSET_SOURCING.md`.

**Relevance key:** ✅ real gap for us · 🟡 would need real reskinning to fit
the flat/no-gradient/no-glow Cinematic brand, case-by-case · ⛔ conflicts
with brand rules established this session (no gradients, no glow, no
glitch/RGB-split, no motion-blur trails) — skip unless the rule changes.

## Charts & Data (9) — ✅ our biggest real gap
`Counter` is our only data-viz component today; any story with real
numbers (funding, market share, benchmarks) has nowhere else to go.

| Template | File | Description |
|---|---|---|
| Bar Chart | `chart-animation.tsx` | Animated SVG bar chart, staggered growth |
| Line Chart | `line-chart.tsx` | SVG polyline drawing left-to-right with data points |
| Pie Chart | `pie-chart.tsx` | Segmented circle, sequential reveals |
| Donut Chart | `donut-chart.tsx` | Ring chart, animated centre metric |
| Area Chart | `area-chart.tsx` | Gradient-filled area under a line — reskin the fill flat, drop the gradient |
| Progress Bars | `progress-bars.tsx` | Horizontal bars filling to different widths |
| Stat Counter | `stat-counter.tsx` | Large number count-up, comma formatting — close to our existing `Counter`, compare before building |
| Comparison Chart | `comparison-chart.tsx` | Side-by-side before/after metric comparison |
| Circular Progress | `circular-progress.tsx` | Animated progress ring with percentage |

## Text (9) — 🟡 mostly redundant with what we have
We already have a deliberate, restrained caption/stamp language
(`KineticCaption`, `StampFlash`). Most of these are generic social-video
text effects.

| Template | File | Description |
|---|---|---|
| Animated Text | `animated-text.tsx` | Character-by-character reveal |
| Bounce Text | `bounce-text.tsx` | Spring bounce entrance |
| Bubble Pop Text | `bubble-pop-text.tsx` | Characters pop in inside bubbles |
| Floating Text Chip | `floating-bubble-text.tsx` | Floating label, sine-wave wobble |
| Glitch Text | `glitch-text.tsx` | RGB split glitch — ⛔ banned effect |
| Popping Scale Text | `popping-text.tsx` | Spring scale pop entrance |
| Pulsing Text | `pulsing-text.tsx` | Continuous scale pulse |
| Slide Text | `slide-text.tsx` | Directional slide-in |
| Typewriter Subtitle | `typewriter-subtitle.tsx` | Char-by-char typing + cursor — close to `PromptToGame`'s typing effect |

## Content Animation (9) — 🟡 case by case
| Template | File | Description |
|---|---|---|
| Animated List | `animated-list.tsx` | Staggered list item entrance |
| Card Flip | `card-flip.tsx` | 3D card flip, front/back |
| Countdown Timer | `countdown-timer.tsx` | 5-4-3-2-1-GO spring scale |
| Notification Pop | `notification-pop.tsx` | Stacking toasts — we already have `NotificationPop` in editfx.tsx, compare before touching |
| Particle Explosion | `particle-explosion.tsx` | Burst particles — ⛔ likely too decorative for our brand |
| Progress Steps | `progress-steps.tsx` | Step indicator filling in sequence |
| Rotating Carousel | `rotating-carousel.tsx` | 3D rotating card carousel |
| Sound Wave | `sound-wave.tsx` | Audio waveform bar visualiser |
| Text Highlight | `text-highlight.tsx` | Sequential word highlighting |

## Background (9) — ⛔ skip, conflicts with brand
Starfield, bokeh, matrix rain, film grain, liquid wave — all textured/
ambient effects that fight the flat black/orange/white Cinematic look.
Revisit only if the brand direction itself changes.

## Cinematic (9) — 🟡 Ken Burns already taken; rest mostly ⛔
| Template | File | Description | Verdict |
|---|---|---|---|
| Ken Burns | `ken-burns.tsx` | Pan/zoom for images | ✅ already adapted into `ScreenZoomPan` |
| Camera Shake | `camera-shake.tsx` | Decaying shake for impact | 🟡 we already have `shakeOffset` in editfx.tsx, compare |
| Film Burn | `film-burn.tsx` | Warm light leak overlay | ⛔ |
| Letterbox Reveal | `letterbox-reveal.tsx` | Black bars retracting | 🟡 possible for a cinematic-cold-open beat |
| Parallax Pan | `parallax-pan.tsx` | Multi-layer parallax scroll | 🟡 |
| Spotlight Reveal | `spotlight-reveal.tsx` | Expanding circle clip-path | 🟡 |
| Vignette Pulse | `vignette-pulse.tsx` | Pulsing darkened edges | ⛔ (glow-adjacent) |
| Whip Pan | `whip-pan.tsx` | Fast horizontal pan, motion blur | ⛔ motion-blur trails banned |
| Zoom Pulse | `zoom-pulse.tsx` | Rhythmic zoom pulse | 🟡 |

## Transition (9) — 🟡 our fast-cut grammar already defines this
The Pocket v2 edit grammar already specifies hard-cut-by-default + a
2-frame flash divider. Most of these (cross-dissolve, iris, morph) are
softer transitions that contradict that grammar. Worth a look only for a
video that deliberately isn't fast-cut style.

## Logo & Branding (9) — ⛔ skip
Logo reveal animations — not our need; we show real sourced logos
(`ElevatedImage`, `AcquisitionSlam`), not animated brand reveals.

## Intro & Outro (9) — 🟡 case by case
| Template | File | Description | Verdict |
|---|---|---|---|
| Lower Third | `lower-third.tsx` | News-style name/title bar | 🟡 compare with `CinematicPhotoCard`'s built-in name/title treatment |
| Quote Card | `quote-card.tsx` | Animated quotation + attribution | ✅ possible real gap — we don't have a dedicated quote-card |
| End Card | `end-card.tsx` | Outro + subscribe CTA | 🟡 we already have `Outro` |
| Chapter Title, Cinematic Title Intro, Countdown Intro, Credits Roll, Subscribe Reminder, Title Split | — | — | ⛔/🟡 mostly not our format (no chapters, no credits rolls in a 60s short) |

## Image & Media (9) — 🟡 real candidates for the b-roll/screenshot work
| Template | File | Description | Verdict |
|---|---|---|---|
| Image Comparison Slider | `image-comparison-slider.tsx` | Before/after sliding divider | ✅ genuinely useful — "old UI vs new UI", "before/after" stories are common in tech news |
| Picture in Picture | `picture-in-picture.tsx` | PiP overlay layout | 🟡 compare with `AvatarPipLayout` |
| Split Screen | `split-screen.tsx` | Two panels sliding to meet | 🟡 compare with `AvatarSplitLayout` |
| Gallery Grid, Image Carousel, Image Zoom Reveal, Masonry Gallery, Photo Stack, Polaroid Frame | — | — | ⛔/🟡 mostly decorative photo-gallery effects, not our content shape |

## Summary — what's actually worth building next

1. **Charts & Data** (whole category) — real gap, highest value.
2. **Image Comparison Slider** — genuinely useful for tech-news "before/after."
3. **Quote Card** — a real small gap (attributed quotes come up often in tech news).
4. Everything else: reference only, build on demand when a specific video needs it.

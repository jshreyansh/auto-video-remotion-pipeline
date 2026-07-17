# Architecture Redesign — v4 (2026-07-11)

> Note on naming: this repo already has a `V4_COMPONENT_LIBRARY.md` referring
> to an older "ContentForge v4" component engine. This doc's "v4" is a
> different, later count — the 4th major architecture conversation about
> this pipeline, dated today. Don't conflate the two.

This is a reference snapshot of a planning conversation: current-state
understanding, the user's feedback on shipped videos, and the redesign
direction agreed so far. Nothing below is built yet except where marked
**[DONE]**. Talk through changes against this doc, then update it as
decisions land — don't let it go stale like `docs/COMPONENT_REGISTRY.md`
did before this conversation caught it.

---

## 1. Current architecture (as of today, verified against the actual repo)

**This is not a multi-agent system.** `docs/PRODUCTION_WORKFLOW.md` is
explicit: one generalist agent (Claude) plays every role serially in one
conversation. There is no persistent Art Director / Asset Collector /
Virality Manager process. "Roles" are names for stages in one thread, not
separate entities. Real subagent delegation (the `Agent` tool) exists and
is genuinely used, but only for self-contained read-only research (e.g.
"find and verify licensed photos of five people") — never for creative
decisions, because those need the full context of everything decided so
far, which a stateless subagent doesn't have.

**The 8 production stages** (`docs/PRODUCTION_WORKFLOW.md`):
Brief → Script → Shot Plan → Generate (paid) → Build → Director Pass →
Verify → Ship. The Shot Plan stage is where avatar-on/off and asset needs
get decided *before* anything paid gets generated — added after a real
incident (regenerating the same HeyGen clips 3x in one session).

**Components:** `LIBRARY/component-registry.json` — 95 components, flat
(no compositional tiers), tagged by `category`/`tags`/`theme`. Browsable
live at `design/component-gallery.html` (video previews, search) — this is
the actual reference page, not the JSON directly, not Remotion Studio's
sidebar. 4 themes exist; `CINEMATIC_THEME` (`cinematic.tsx`) is the real
current default (true black, flat YC-orange #ff4000, no gradients, real
photos as first-class) — the doc was stale on this until today, now fixed.

**Avatars:** HeyGen-generated talking-head clips, 3 layout organisms in
`src/components/avatar-layout.tsx` — `AvatarSplitLayout` (sustained
explaining), `AvatarPipLayout` (reaction/aside, small bubble),
`AvatarFullBleed` (punchline/direct address). Chosen per-beat in the Shot
Plan. This is the piece the user flagged as feeling AI (see §2).

**Assets:** real people/logos sourced by strict priority (Wikimedia →
official press kit → skip and use a text card; never fabricate a face or
logo — `docs/ASSET_SOURCING.md`). B-roll/hooks pulled from stock or
custom clips with a reviewed/safe catalog (`LIBRARY/hooks-catalog.json`),
currently used only as opening pattern-interrupts.

**Clip-lane track:** a separate, already-working format for repurposing
real found footage (podcast/panel clips) with captions + speaker tags
(`src/components/clip-lane-template.tsx`, `clip-lane-outro.tsx`) — fair-use
commentary excerpts, e.g. `src/clip-naval-panel-lsd-mode.tsx`. Also runs a
daily automated hook-framing A/B test loop
(`experiments/hook-test-log.json`) — this is the seed of a real "Virality
Manager," just implemented as a scheduled Claude session + JSON log, not a
persistent agent.

**Publish:** entirely separate system — n8n + YouTube/Instagram webhooks
(`scripts/publish-clip.sh`), triggered only after explicit Ship approval.

---

## 2. User feedback on shipped videos (2026-07-11)

1. **The avatar has a slightly AI feel.**
2. **Explanations need to be more solid** — richer, more dynamic assets and
   B-roll, not flat/generic visuals.
3. **Canvas/screen space isn't being used fully** — components read small
   or centered instead of committing to the space they have.
4. **The component library is too flat/brute-force.** Wants a real
   multi-tier system — atom / molecule / organism / asset, the way
   frontend design systems are structured (a text input is an atom, three
   inputs is a molecule, a whole login form inside a browser chrome is an
   organism) — plus treating the screen as **real state over time**, with
   a Shot Plan that's an actual engineered artifact, not prose.
5. **Wants a hybrid workflow**: use real footage (e.g. two real people
   reacting/discussing, à la a reaction-podcast format) where synthetic
   generation is weak, expensive, or low quality — and have Claude
   proactively ask for specific clips/help instead of defaulting to a
   worse synthetic stand-in.

### Reference research: 4 clips the user shared, findings

Extracted and visually inspected frames from all 4
(`/Users/openclaw/Downloads/Video-{131,632,842,948}.mp4`):

- **Video-632 ("2 Famous People Podcast")** — the key reference. Real
  licensed reaction footage (Ronaldo/Messi interview clips) stacked
  top/bottom against a technical diagram, e.g. "LZ77 is like—" cut to a
  real human reacting. **No synthetic avatar at all** for this beat type —
  the AI-feel problem is avoided structurally, not fixed cosmetically.
- **Video-131** — B-roll filmed with real physical presence (monitor on an
  actual desk, real speakers/plant in frame, not a flat screen-capture),
  plus oversized yellow/white kinetic text carrying the hook.
- **Video-842 / 948** — purpose-built graphics (a real ticking stopwatch,
  an animated candlestick chart with BUY/SELL, a step-flow diagram)
  interleaved with real app screen-recordings on a warm branded gradient.
  Each graphic is built for one specific fact and commits real canvas
  space — the direct answer to feedback point 3.

---

## 3. Redesign direction (agreed so far)

### 3.1 Flip the avatar default

Avatar-on is currently the fallback for explaining beats; everything else
is arranged around it. Flip it: **graphics/found-footage-first is the
fallback, avatar-on is the exception** — reserved for beats that are
genuinely personal takes or direct address. This is a Shot Plan rule
change, not a new subsystem.

### 3.2 Reaction-cutaway organism — first thing to build

**What it is, in plain terms:** a new beat type that cuts to a **real
clip of a real person's genuine reaction** (shock, laughter, disbelief,
nodding) instead of having the avatar deliver the reaction line. Same job
as `AvatarPipLayout` fills today for reaction/aside beats, but with real
footage standing in for the synthetic face.

**Exactly what changes:**
- One new component, `ReactionCutaway`, alongside
  `AvatarSplitLayout`/`PipLayout`/`FullBleed` in
  `src/components/avatar-layout.tsx` (or a sibling file) — overlays a
  caption on a real clip pulled from `LIBRARY/hooks-catalog.json`.
- Shot Plan rule update in `docs/PRODUCTION_WORKFLOW.md`: reaction/punchline
  beats default to `ReactionCutaway`, not the avatar.

**Why it's the smallest change:** the compositing machinery already
exists — `src/components/clip-lane-template.tsx` already knows how to take
a real found-footage clip and overlay captions/speaker tags cleanly, and
`LIBRARY/hooks-catalog.json` already is a reviewed/safe real-clip library
(today used only as opening pattern-interrupts). This reuses both for a
new purpose: mid-video reaction beats.

**Sourcing decision (2026-07-11):** the user will **shoot a small batch of
their own reaction clips** (5-10 clips, few seconds each, plain
background: shocked, laughing, unimpressed, mind-blown, nodding-in-
agreement, disbelief) rather than relying on stock reaction footage or
licensed found-footage. This is actually the stronger choice per the
existing rule in `docs/ASSET_SOURCING.md` — a creator's own likeness has
zero licensing ambiguity and reads more distinctive than stock (precedent:
`treasure-chest-cave.mov`, already catalogued as user-provided/custom).
Claude owes the user a concrete shot list (exact reactions + rough
duration) as the next actionable step. Fallback if the user doesn't shoot
anything: source licensed found-footage case-by-case per video, same
fair-use-commentary logic already used for the Naval/Perplexity clip-lane
clips — slower and legally greyer than using the user's own face.

### 3.3 Atomic component system

Reorganize the flat 95-component registry into real tiers, with time as
the added axis beyond frontend atomic design:

| Tier | What it is | Example |
|---|---|---|
| **Atom** | Single primitive, no internal composition | `Counter`, a raw text run, `CircularProgress` |
| **Molecule** | A few atoms composed for one micro-purpose | `StampFlashChip`, a chart bar (rect+value+label) |
| **Organism** | A full scene-module with its own internal timing | `AvatarSplitLayout`, `ComparisonChart`, `FlowScene`, the new `ReactionCutaway` |
| **Asset** | Sourced real-world media, not designed | photos, logos, screenshots, B-roll/reaction clips |
| **Scene** | One organism instance + its assets + a timeline | today improvised per-blueprint; not yet a real artifact |

The missing piece today: the **Shot Plan isn't a typed artifact** —
`PRODUCTION_WORKFLOW.md` stage 3 says to write it "even just as a comment
block or short list," which is exactly why the triple-regeneration
incident happened. Proposed direction: a typed schema per video shot,
roughly —

```ts
type Shot = {
  organism: "AvatarSplitLayout" | "ComparisonChart" | "ReactionCutaway" | ...;
  assets: AssetRef[];         // resolved before Generate, not during Build
  timeline: { atomPath: string; at: number; hold: number; transition: string }[];
  narrationLineIds: number[]; // ties to the evidence-to-beat mapping the doc already asks for
};
```

A blueprint becomes "render this array of Shots" instead of hand-authored
JSX per video — reviewable *before* the paid Generate stage, and gives the
Director Pass something structural to check against instead of just a
rendered video to eyeball.

### 3.4 Hybrid sourcing-ask escalation

`docs/ASSET_SOURCING.md` has a clear escalation path for *rights* problems
(no clean license → text card, never fabricate). It has no equivalent for
*quality/cost* problems. Add one: when a beat needs something better than
what's sourceable/synthesizable at reasonable cost/quality, surface a
**named ask** to the user ("I need a 3-5s clip of X, here's why") instead
of defaulting to a weaker synthetic stand-in. Small addition to
Brief/Shot-Plan stages, not a new subsystem.

### 3.5 Roles / subagents — no change to the core philosophy

Keep creative decisions (Art Direction, Shot Planning, Director Pass) in
the single thread — confirmed correct, not up for revision. Subagents stay
scoped to bulk, self-contained, read-only research (sourcing/verifying
batches of photos, scanning stock/reaction-clip candidates), reporting
back into the one creative thread. The "Virality Manager" role already
exists in seed form as the daily `experiments/hook-test-log.json` A/B loop
— extend that rather than inventing a new role.

---

## 4. Proposed build order

1. **Reaction-cutaway organism** — smallest change, directly attacks the
   avatar-feel complaint, reuses existing clip-lane machinery. *(blocked
   on: shot list → user shoots clips → catalog them)*
2. **Formalize the Shot Plan schema** — foundation the atomic reorg
   depends on; unlocks a real Director Pass check.
   **[DONE 2026-07-12]** → `src/shot-plan.ts` + `.claude/skills/make-video`
   (intake interview → one consolidated plan → one approval → autonomous
   execution; pattern adapted from the MaxFusion Vox-ad skill write-ups,
   see §6).
3. **Reorganize `LIBRARY/component-registry.json`** into atom/molecule/
   organism tiers — mostly metadata work on what already exists.
4. **Sourcing-ask escalation path** in `docs/ASSET_SOURCING.md`.

## 5. Open / next discussion

- [ ] Shot list for the user's reaction clips (exact reactions + durations) — not yet written.
- [ ] Where `ReactionCutaway` actually lives (new file vs. `avatar-layout.tsx`).
- [x] Shot Plan schema — `src/shot-plan.ts` (2026-07-12).
- [ ] Component registry tier migration — one-shot script vs. manual pass.
- [ ] First real video through the `make-video` skill end-to-end.

## 6. Addendum 2026-07-12 — PAPER_THEME + intake skill

Two X articles (StavZilber, OriSilver — coordinated marketing for
MaxFusion's Vox-ad skill, claims discounted accordingly) prompted two
additions, both built same day:

- **`PAPER_THEME`** (`src/components/paper.tsx`) — Vox-style paper-collage
  explainer system. Grounded in a real moodboard (4 example ads
  frame-extracted from the articles + 2 authentic Vox explainers).
  Strategic point: the two things gen-video models fail at in this format
  (legible text, consistent narration) are this pipeline's native
  strengths — one reference ad literally misspells its own diagram label.
  8 components, all procedural textures, registered in the registry +
  gallery.
- **Intake → one-approval pattern** — their skill UX (fixed short
  interview, one consolidated plan, one approval, autonomous execution)
  adapted as `.claude/skills/make-video` on top of our existing
  PRODUCTION_WORKFLOW stages and the new ShotPlan type.
- Deferred until a gen-video lane exists: last-frame clip chaining,
  per-format model selection, stitch-then-replace-voice.

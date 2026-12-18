# Production Workflow — How a Video Actually Gets Made Here

This exists because of a real incident: we regenerated the same 7 HeyGen
avatar clips three times in one session while figuring out framing live,
burning real money each time. The fix isn't "add more agents" — it's
**decide scope during planning, before anything paid gets generated, and
when feedback comes in, only redo the specific stage it affects.**

## What this system actually is (read this before assuming otherwise)

This is **one generalist agent (Claude) playing every role serially in one
conversation** — not a fleet of separate persistent agents with their own
memory. There is no "Content Collector Agent" running as its own process.
When this doc says "the Asset-Sourcing pass," it means *the point in the
conversation where I'm doing that job*, not a different entity.

Real sub-agent delegation (the `Agent` tool) is available and genuinely
useful for **self-contained, read-only research** — e.g. "find and verify
licensed photos of five people" is a good fit, because it doesn't need to
retain creative judgment afterward. It is a bad fit for scripting,
creative-direction, or editing decisions, because those need the full
context of everything decided so far — handing them to a stateless
sub-agent loses exactly the continuity that makes the decision right.
Default to doing the work directly; delegate only clearly-scoped research.

## The stages (in order)

Not every video needs every stage — skip what doesn't apply, but don't
skip the ordering, and don't start the next stage until the current one is
confirmed.

### 1. Brief
Before any script is written: what's the source (article/topic), what's
the angle/hook, who are the real people/companies involved (feeds directly
into Asset Sourcing later), what's the tone, is there a reference video
whose style we're matching. If any of this is unclear, ask — don't guess
and build on the guess.

### 2. Script
Written as plain narration lines, one beat per line, presented for
approval **before** any paid generation happens (no Cartesia TTS, no
HeyGen). This is the cheapest place to catch a wrong angle — a rewritten
line costs nothing here, costs real money three stages later.

**Write numbers/dates as numerals** ("May 2025", "8,000", "$145 billion",
"3 to 6 months"), not spelled out — Cartesia's own number normalization
handles these correctly (verified against real word-timing output: a
spelled-out-length duration for a plain numeral token means it was
actually pronounced, not read digit-by-digit) and numerals read better in
the resulting captions. This reverses earlier guidance in this project
that defaulted to spelling everything out — that was written for a less
number-normalization-capable setup; numerals are the current default.
**Corollary, found by `scripts/check-caption-word-counts.py` auditing
older videos (2026-07-17): the caption `lines` text must use the SAME
numeral-vs-spelled-out form as whatever was actually fed to Cartesia.**
Two shipped videos (strix, pocket-v2) had captions displaying "635,000" /
"98%" / "29th" while the real spoken/timed audio said "six hundred thirty
five thousand" / "ninety eight percent" / "twenty ninth" — the script
text and caption text had drifted apart after an edit, silently breaking
that beat's word-for-word caption sync. Whenever the script text changes
after audio is already generated, regenerate the audio (see the VO-regen
runtime check below) rather than hand-editing just the caption `lines`
array to "look right."

**Write narration for the ear, not the page — read every line out loud
before it goes to Cartesia.** The Hassabis mini-doc (v1→v12) needed
repeated narration rewrites specifically because early drafts were
grammatically fine but sounded like a list of clipped fragments back to
back ("cybersecurity threats. Bio risks. Systems that could recursively
improve." — three short declarative sentences in a row) rather than
something a person would actually say — user feedback: "there are a lot
of sudden stops that feel like synthetically generated voiceovers."
Concrete checklist before generating audio:
- **Combine parallel short fragments into one flowing clause** with
  connective tissue ("but he's warning us too, about cybersecurity
  threats, bio risks, and systems that could recursively improve
  themselves faster than we control" — one sentence, not three) rather
  than defaulting to short declarative sentences for punch. Punch comes
  from word choice and pacing, not from mechanically shortening every
  sentence.
- **Read the whole script draft out loud, at speaking pace, before
  generating.** A line that reads fine silently on the page can still
  sound like a list when spoken — the only reliable test is hearing it
  (reading it aloud yourself, or listening to a quick local `say`
  provider draft) before spending a real Cartesia generation on it.
- **Vary sentence length on purpose.** A script that's all short
  sentences (or all long ones) reads as monotone even with perfect
  content — mix a longer explanatory clause with a short punchy line
  that follows it, the same rhythm real spoken delivery has.
- This is a Script-stage fix, same cost logic as the rest of this
  stage — free to rewrite here, expensive to notice only after the VO is
  generated and the avatar/captions are built against it.

### 3. Shot Plan — the stage that controls cost
For each script line, decide *before generating anything*:
- Does this beat need the avatar visible at all, or is it graphics-only
  with just voiceover? (Every beat defaulting to "avatar on screen" is
  the single biggest avoidable cost — HeyGen bills per second of avatar
  video, graphics-only beats are free.)
- If avatar: which template — `AvatarSplitLayout` (sustained explaining),
  `AvatarPipLayout` (reaction/aside), `AvatarFullBleed` (punchline/direct
  address)? See `src/components/avatar-layout.tsx` and the registry.
- Which real images/logos are needed? Cross-check against
  `docs/ASSET_SOURCING.md` — source and verify these now, not mid-build.
  **This is a hard gate, not a nice-to-have (decided 2026-07-17 after the
  Hassabis mini-doc's asset scramble across v1→v12):** every real
  person/company/logo/screenshot the script names must be sourced and
  verified BEFORE moving to Script or Generate, not discovered as a gap
  mid-build. If a needed asset can't be sourced quickly, that's a Brief
  decision (drop the mention, or accept a name/title card per
  ASSET_SOURCING.md's fallback) made now, not a scramble later.

Write this shot plan down (even just as a comment block or a short list in
conversation) and get it confirmed before Stage 4. This is the artifact
that would have stopped the double-and-triple regeneration — the framing
experiments should have happened on one throwaway segment, written up as
"here's the fit/splitRatio/focusY recipe," *then* applied once to the full
batch.

**Evidence-to-beat mapping (do this explicitly, in writing).** When a
video has real supporting evidence (a screenshot, a historical parallel, a
comparison image), write down *which specific narration line* it supports
before placing it — not just "this is good evidence, put it somewhere
relevant." A whole rebuild happened on the Meta AI story video because a
2021-vs-2026 article comparison was placed at the "here's the timeline"
beat when it actually belonged at the "we've heard this before" callback
three beats later — good evidence, wrong beat, and it wasn't obvious until
a full render made the mismatch visible. One line per evidence asset —
"screenshot X supports the claim in line Y" — catches this before any
rendering happens.

**Line-by-line visual coverage for the opening (~first 10 seconds).** The
inverse of evidence-to-beat mapping: go through the opening lines clause
by clause and ask "what is ON SCREEN while this clause is said?" Every
named entity in the opening earns a face/logo/flag on screen at that
moment, not a caption alone. On the Agent-Reach video the whole intro was
rebuilt in review because "American AI labs are burning $700B" played over
a plain talking head — it needed the labs' logos, the founders' real
faces, and a flag while the words were said, then a cut to the builder's
real profile zooming to his face on "a solo dev from China." Two quick
evidence shots in the first 8 seconds did more than any chip/stamp. If an
opening clause has no visual answer, treat that as a hole in the shot
plan, not a styling choice.

**Avatar look recipes are per-look — re-verify on every look change.**
`focusY`, split ratios, and caption positions are tuned against one
specific avatar framing. Switching to a new HeyGen look (new scene, new
camera distance) silently invalidates them: the recording-desk look at a
50/50 split with the old default `focusY` cropped the presenter's head off,
and fixing `focusY` moved the face down into the zone where captions sat —
both needed re-tuning together. When the Shot Plan says "new look," add
"verify focusY + caption position on one real rendered frame" to it.

**HeyGen avatar ID can go stale between sessions.** Before the first
`heygen-generate.sh` call of a new session, don't assume last session's
`HEYGEN_AVATAR_ID` still resolves — it silently returned `avatar_not_found`
once already. If a generation call fails with that error, look up the
current one: `GET /v2/avatar_group.list` (find the group), then
`GET /v2/avatar_group/{id}/avatars` (get the current `avatar_id`) — confirm
it's really the same person via the returned `preview_image_url` before
using it, then update `.env` and flag the change explicitly rather than
silently overwriting a credential.

**Opening hook — OPT-IN, default off (decided 2026-07-06).** Videos
cold-open on the first line unless the user explicitly asks for a
pattern-interrupt clip. (The Agent-Reach video had a vetted viral clip
wired in and the user cut it in review — a strong opening line with
line-by-line visual coverage was the better hook.) When one IS requested:
pick from `LIBRARY/hooks-catalog.json` (`public/video/hooks/`, never wire
in an unreviewed clip — preview it and update `reviewed`/`safe` first).
The hook plays with **its own native audio**, not muted and not under our
background music; music/narration start only once it ends, and the cut
out should be a real transition (quick fade/wipe), not a bare hard cut.

### 4. Generate (the paid stage)
`scripts/generate-voiceover.sh` (Cartesia, your cloned voice by default)
then `scripts/heygen-generate.sh --fit contain` only for the segments the
Shot Plan actually marked as needing the avatar. Test framing/parameter
changes on **one short segment** before running the full batch — always.
Never re-run a segment whose script line didn't change.

**After every voiceover regeneration, immediately re-derive the duration
map from the actual `.wav` files and re-check runtime — don't reuse the
previous timing constants.** The Hassabis mini-doc regenerated its VO
three times in one session (voice swap, then two narration-wording fixes)
and each time the per-segment durations shifted — a duration map (`D` in
the blueprint) built against an earlier take silently desyncs every
downstream chapter boundary, caption timing, and overlay delay from the
new audio. Concretely: `ffprobe -show_entries format=duration` every new
`segmentNN.wav`, rebuild `D` from those real numbers, then run
`scripts/check-caption-word-counts.py` (see Verify) before rendering —
never assume the old durations still apply just because the script text
looks similar.

### 5. Build
Write the Remotion blueprint using existing library components
(`LIBRARY/component-registry.json` is the searchable catalog — check it
before building something new; see `docs/COMPONENT_GOVERNANCE.md` for when
a new component actually earns library membership vs. staying inline).

### 6. Director Pass — scene-by-scene detail
After a first render, go through it scene by scene (this is the
"Art/Video Director" role from your colleague's manual) — composition,
whether a diagram's visual direction matches what's being said (the
xAI/SpaceX acquisition-direction bug came from skipping this), caption
placement, whether each beat is doing its job. This is a deliberate pass,
not a byproduct of "does it render."

**The design quality bar** — a beat that technically renders can still be
thin. Concretely check for these, beat by beat (all caught in real review,
not hypothetical):
- **Flat placeholder feel.** Two bare cards with a value and a label, or a
  row of colored chips with no icon/definition, reads as a wireframe, not
  a finished graphic. If a component has room for a subtext line, an icon,
  or a second layer of information, use it — "GUESS/PROOF" cards became
  meaningfully better the moment they got a one-line subtext each.
- **Real evidence over an abstract claim, whenever real evidence exists.**
  If the video is claiming "X actually happened" (a real exploit, a real
  bug, a real screenshot), show the real artifact — a `SplitScreen` or
  cropped real screenshot beats a text card asserting the same claim. Ask,
  per beat: is there a real screenshot/frame/document already sourced for
  this video that would make this claim visible instead of stated?
- **Flat solid-color backgrounds are a last resort for UI-heavy beats.**
  A dimmed, relevant real photo/video behind a diagram or icon grid (real
  circuit-board macro behind a "graph of agents" node diagram, real dev-desk
  footage behind a toolkit grid) reads as considered; flat black behind the
  same UI reads as unfinished. Keep opacity low enough (~0.3) and add a dark
  scrim that the foreground UI stays the primary, legible read — atmosphere
  supports the diagram, it doesn't compete with it.
- **Static "glass" material, if used, needs something to blur.**
  `backdrop-filter: blur()` over a perfectly flat background looks like
  "slightly lighter gray," not glass — it needs a soft gradient/vignette
  behind it (even a subtle radial glow in the brand color) to actually read
  as frosted glass. See `src/components/community-outro.tsx` for the
  pattern (layered inset highlights + a background radial glow, not just
  the blur filter alone).
- **A hook clip is not "content," it's a pattern-interrupt** — see Shot
  Plan above. Don't trim it to fit an assumed short duration; use its full
  native length and audio, and give it a real transition out.
- **A component that's the ONLY thing on screen should use much more of
  the canvas than one sharing space with other elements.** A closing CTA
  card, a solo hero chart, a full-beat diagram — if nothing else is
  competing for room, a modest size (the same size you'd use next to an
  avatar or alongside other elements) reads as leaving the canvas mostly
  empty in portrait mode. Scale text, photos, and padding up until the
  component is actually using the space it has, not just centered in it.
- **`AvatarSplitLayout`'s default `splitRatio` (0.32) assumes the top area
  holds a minor supporting detail** (a stat chip, a short label) next to a
  dominant avatar. When the top area instead carries the beat's *primary*
  evidence (a real screenshot comparison, a chart the line is actually
  about), push `splitRatio` toward 0.5 — otherwise the evidence gets
  squeezed into a strip too short to read, and the avatar dominates a beat
  that isn't actually about the avatar talking.
- **Any chart/comparison component invoked to show a specific real number
  the narration states must display that number on the chart itself** —
  bare bars or shapes with only category labels (no value) look finished
  but don't actually communicate the fact; the viewer has to trust the
  caption alone. Add the value as a label on the mark, not just in words
  underneath.
- **Two images being compared need their orientation matched to their
  actual shape.** Two portrait screenshots squeezed side-by-side into a
  short wide container come out too small to read either one - stack them
  (one above the other) instead so each keeps a real portion of its full
  size. `SplitScreen`'s `direction` prop ("row" | "column") exists for
  exactly this — pick based on what's being compared, not always "row."
- **When `ScreenZoomPan` (or any cropped/zoomed real screenshot) is used
  to emphasize a specific number/phrase the narration states, verify the
  zoomed rect's actual pixel bounds still contain that text** — don't pick
  a crop that "looks about right" and assume the reference text survived
  the zoom. This shipped once: a "$145B" callout got cropped off by an
  otherwise-reasonable-looking zoom rect and wasn't caught until review.

**PAPER_THEME-specific bar** (every item below was user-caught in review
of the first paper video, family-ai, 2026-07-12 — check them per beat):
- **People are silhouette cutouts, never rectangles — ALWAYS.** Run every
  photo of a person through `scripts/cutout-sticker.py` and place with
  `CutoutPhoto`. This is a standing rule for Vox-style videos (user
  directive 2026-07-12), not a per-video choice. A person in a rectangular
  box was the exact "images just in boxes, can't understand the screen"
  complaint.
- **Maximize real assets per video — asset-heavy is the default.** Source
  every named person's photo (cutout treatment), every named company's
  logo, the source article's screenshot (plus crops of its own
  photos/charts shown in situ with credits), and supporting-tier logos
  when the beat is about an industry ("the major AI labs" beat gets the
  actual lab logos, not an abstract icon). Per ASSET_SOURCING.md rules as
  always — but the bar is "how many real, sourced visuals can this beat
  carry," not "what's the minimum that works" (user directive 2026-07-12:
  asset-heavy intuitive videos with source screenshots and highlights).
  **Extended 2026-07-14 to every prop/object a beat is about, not just
  faces/logos** — a beat about packing/delivery gets a real photo of
  packing/delivery, an IPO gets the real bell-ringing ceremony photo, a
  founder's college gets the real institution logo — a lucide icon is
  the fallback when nothing real is sourceable in reasonable time, never
  the default. See ASSET_SOURCING.md's "Density directive."
- **Real stock photos beat generated illustrations.** When a beat's
  subject exists in the real world (a phone showing Instagram, a person
  using an app, an office), pull a real photo from Pexels
  (`scripts/pexels-search.sh` / `pexels-download.sh`, key configured) and
  annotate it with scribbles/labels — don't reach for Imagen. Generated
  paper-collage illustrations are the fallback for things that can't be
  photographed (abstract concepts, hypotheticals), not the default
  (muse-backlash review 2026-07-12: user rejected the Imagen phone
  illustration, the real Pexels profile shot replaced it and carried two
  beats).
- **A company-product story gets the company's ecosystem on screen.** If
  the story is "X company did something with product Y," the hook earns
  the family wall: the parent logo plus sibling-product logos as a
  sticker constellation around the founder/CEO cutout, with the product
  at issue scribble-circled (muse-backlash hook: Meta + Instagram +
  WhatsApp + Threads stickers orbiting Zuck, Meta AI circled). A lone
  cutout + one logo reads plain.
- **Conflict/criticism beats need visceral, kinetic treatment — a label
  saying "backlash" is not backlash.** Use crowd-scale repetition with
  staggered entrances: a rain of ThumbsDown icons, stacked torn complaint
  chips slamming in at angles (each one a REAL documented fact, never an
  invented quote), ringing bells, red accents. The viewer should FEEL the
  pile-on (muse-backlash review: first pass with one CAA chip + bells was
  "still not enough").
- **Design the frame, don't arrange boxes.** Each beat needs: a layered
  ground (`PaperPanel`/big tilted sheet), one oversized focal element,
  hand-drawn connective tissue (`ScribbleCircle` on the thing being said,
  `ArrowDoodle` from label to referent, `HighlightSwipe` under key words),
  and the whole group in a `KenBurnsDrift`. A static grid of floating
  elements on bare cream reads as a slide, not a film frame.
- **Decorative elements must carry meaning.** An empty illustrated speech
  bubble got the OpenAI mark placed inside it; an IconGrid shows "1 in 4"
  via highlightIndices, not just decoration. If an element answers no
  question, give it a job or cut it.
- **Overlays that belong to a collage piece are nested INSIDE that
  component, not siblings at canvas coordinates.** A sibling overlay was
  visible floating alone at frame 0 before its parent sticker's spring
  landed. Nesting inherits pop-in/drift automatically.
- **Zoom a real rendered frame to verify overlay positions** (crop the
  exact region with ffmpeg). The bubble logo needed two nudges that only
  showed at full resolution.
- **Check every caption/text treatment against the theme's ground.** The
  caption's hardcoded black stroke was unreadable dark-on-dark-ink on
  cream — stroke and text colors must both derive from the theme (fixed
  in KineticCaption, but new text components inherit this obligation).
- **White/light line-art logos need a dark chip inside their sticker**
  (brand logo-mark was invisible on the white sticker interior — same
  lesson as fable5's DarkLogoChip, now recurred; check sourced mark colors
  against their backing every time).
- **Paper videos end on the Vox-style collage outro** (family-ai S07:
  torn divider → brand sticker on dark chip → serif promise + highlight →
  name chip → like/follow stickers with scribble circle on FOLLOW), not
  the HeyGen avatar outro. 5-7s, no narration, music carries it.
- **Music sits quieter under paper videos than your first instinct** —
  bias toward too-quiet, not too-loud; see Round 4 for the calibration
  technique (measure, don't guess).
- **Captions are fontSize 54+ (component default) / 58 in the current
  template / maxWidth 1000** (raised repeatedly — 42 → 52 on 2026-07-14,
  then 52 → 54/58 later the same day after a second "still too small,
  people watch on TV too" review). New blueprints copy captionProps from
  meesho-story-blueprint.tsx, not from older files carrying a lower
  number — and if a THIRD round says "bigger" again, believe it and raise
  the template again rather than assuming 58 is now permanently enough.

Round 5 (Hassabis mini-doc, v1→v12, 2026-07-15/16 — the single most
review-heavy video in this project's history; lessons below are written
so an article-to-video build like this one needs far fewer passes):
- **A circular photo or a company logo inside `StickerCutout`'s square
  white card reads as an obvious box behind an already-clean graphic —
  this is now a solved problem, use the right component.** Hit twice in
  the same video at two different review rounds: a circular flag-globe
  photo ("remove the background from this its so obvious") and later
  several standalone company logos ("logos of companies... why so").
  `CircleFrame` (circular photo, no card, just a drop shadow) and
  `LogoMark` (bare logo, no card, full-bleed sizing) now live in
  `src/components/paper.tsx` specifically so this doesn't get
  rediscovered per video — reach for these instead of `StickerCutout` for
  anything that's already a clean circular photo or a standalone logo.
- **"Merge screenshot + visual" by default for any beat citing a real
  document/post/essay.** Early passes described what a source said in
  prose over generic supporting art; review kept asking for the actual
  screenshot to appear alongside (or inside) the same beat's graphic
  rather than as a separate, disconnected citation card. Default to
  compositing the real screenshot INTO the beat's visual (e.g. behind/
  beside the chart or diagram it's citing), not as a same-beat-but-
  separate element competing for the frame.
- **Keep the spoken name and the on-screen name-tag in sync.** A seal/
  badge captioned "age 17" needs to land on the exact word the narration
  says "17," not just somewhere in that beat's general timeframe —
  treat name/number tags the same as the evidence-to-beat mapping rule
  above: one specific spoken word, one specific on-screen moment.
- **Bigger than your first instinct, again — this keeps recurring across
  every format, not just paper's caption-size history.** `DualBarChart`
  and `ScribbleCircle` both needed a second size pass after "still
  getting cut off" / "make it bigger" review notes on top of an already-
  enlarged first pass. Read this as the same lesson as the Round 4
  real-estate minimums below: if a second review round says bigger
  again, the template's default is still too conservative, not the
  specific instance — raise the component's own default, not just this
  call site.
- **Audio mixing baseline, codified from what's actually shipped clean
  across this codebase** (measure-don't-guess technique from Round 4
  still applies — this is the starting point to offset FROM, not a
  number to trust blindly for a new, unmeasured track):
  | Format | Music bed | Notes |
  |---|---|---|
  | Narration-heavy mini-doc (paper/cinematic, avatar or VO-driven explainer) | **-22 to -24dB** | Hassabis shipped at -24dB after -16dB was found to be "competing with the VO instead of sitting under it" — start here for anything narration-dense, not at a punchier clip-lane number. |
  | Clip-lane / short repurposed-footage Reels | **-14dB** (component default in `clip-lane-template.tsx`) | Source's own native speaker audio needs to stay dominant; music is a bed under a shorter, punchier read. |
  | One-shot SFX accents (whoosh, camera-click, riser, fah-shock) | **-12dB** | `SFX_VOLUME` default. |
  | Quiet/secondary SFX (e.g. pencil-scribble) | **-16dB** | `SCRIBBLE_VOLUME` — use for anything meant to be felt more than heard. |
  | Narration/voice | always full volume, never attenuated | Everything else mixes under the voice, never the other way around. |
  Run `ffmpeg -i <track> -af volumedetect -f null /dev/null` on any new
  music track and offset from these baselines by the same delta the new
  track's `mean_volume` differs from a previously-shipped track's — don't
  reuse a flat dB number tuned for different source material.
- **Run `scripts/check-caption-word-counts.py` as part of Verify, every
  time.** Built after this video's own review process caught two
  separate real bugs by eye — a stray ASR-merged token and, in this same
  session, a copy-pasted Read-tool line-number gutter accidentally spoken
  as a word by Cartesia — that a mechanical check now catches
  automatically instead of relying on a reviewer noticing a caption
  desync. Auditing the existing codebase with it also surfaced two
  pre-existing shipped bugs (strix, pocket-v2 — see the Script-stage
  numeral-mismatch note above), confirming this is a real, recurring
  failure mode worth gating on, not a hypothetical one.

Round 4 (Meesho flagship rebuild, 2026-07-14 — six review passes on one
video; the lessons below are written to make video #2 need fewer):
- **Hook structure: lead with the concrete/relatable proof, not a
  mystery about a competitor.** The first draft opened "the #1 app isn't
  Amazon" (mystery-first, forces explaining a decoy before the actual
  subject). Review feedback: tell the WhatsApp/housewife origin first,
  THEN compare it to the named giants, THEN reveal the brand — build-up →
  stakes/comparison → reveal, not mystery → explain → reveal. This is a
  narration rewrite (Script stage), not a visual reorder — the words
  themselves had to change, which meant regenerating the one-take VO.
  Decide the hook's information order at the Script stage, before Generate.
- **Say parallel comparisons in one breath, not as separate sentences.**
  "Bigger than Amazon. Bigger than Flipkart." (two sentences) became
  "bigger than Amazon and Flipkart" (one) on review — combining reads
  faster and lets both proof logos land as one visual beat instead of a
  staggered pair. When a line names 2+ parallel things, default to one
  combined sentence; only split them if there's a reason to visually
  separate the beats.
- **Sequential "Chapter" pacing is the default for any beat with 2+
  distinct visual ideas, not a special case.** Cramming an opening,
  founders, and a dead-startup reveal into one continuously-accumulating
  frame is the "coming and going too quickly" complaint. The fix: a
  `Chapter` component (`src/meesho-story-blueprint.tsx`) — one hero
  moment at a time, each its own `<Sequence>` with a whole-group
  crossfade+scale exit, instead of everything stacking on one canvas.
  **Minimum hold time per chapter: ~1.5-2s.** A visual that appears with
  less than ~0.5s before the next cut reads as a flash, not a beat — if a
  chapter's content is tied to a specific spoken word that lands late,
  extend the chapter's tail (a pad frame, a deliberate `<break>` in the
  VO) rather than cutting away the instant the word ends.
- **Never leave more than ~1s of blank screen while narration is actively
  speaking.** A beat opened on bare paper for 1.5s while the VO said "for
  the next 10 months" before the first visual (a ₹0 stamp) landed. Fix:
  add an early, low-key label/tag synced to the FIRST word of the line,
  even if the "hero" visual for that beat lands later — something should
  be on screen within a few frames of the segment starting, always.
- **Real-estate minimums — nothing small enough to need squinting.**
  Concrete floors, on a 1080-wide portrait canvas: hero logos/photos
  ≥200px on their long side, tap-worthy icon accents ≥130-140px, no
  `StickerCutout`/badge under ~110px for anything the viewer needs to
  actually read (a 110px "NO" stamp auto-sized its font so large it
  clipped past the border and became illegible — this is now a documented
  minimum-width note directly on `RectStamp` in `paper.tsx`). When a
  scene's payoff logos (app name, store badges, etc.) are the whole
  point of the beat, size them like the beat's only real content, not
  like a supporting accent — see the S09 payoff scene: Meesho/Play
  Store/App Store logos roughly doubled in area on review.
- **Stamps and cards placed within ~250px of each other need a bounding-
  box check on a real rendered frame, not just a position check.**
  Two "NO"-style `RectStamp`s at nearby x-positions with opposite
  rotation collided in the middle and became unreadable where they
  crossed — the fix was widening the gap between their centers, caught
  only by rendering a still and looking, not by eyeballing the JSX
  coordinates.
- **Every stamp in a set gets its own full phrase, not a repeated
  generic word.** Three stamps all reading bare "NO" is confusing and
  also usually too small to read (see above) — "NO STORE" / "NO STOCK" /
  "NO UPFRONT COST" each stand alone and are self-explanatory without
  needing to track which stamp is which.
- **SFX: prefer `camera-click` for photo/person/place introductions**
  (a campus photo, a founder photo, a screenshot appearing) over a
  generic whoosh — it reads as "here's a real thing being presented,"
  where a whoosh reads as a scene transition. Use a whoosh-family sound
  only for actual scene/chapter transitions, and `riser` to build tension
  into a big reveal, landing on `fah-shock` for the payoff moment itself.
  **`whoosh-short.mp3` / `whoosh-long.mp3` (the original Mixkit library
  cues) read as dated/tacky on review ("slash" sound) — prefer
  `whoosh-1.mp3` / `whoosh-2.mp3` / `swish-whoosh.mp3` for all new work.**
  The old files stay in the library (old videos may still reference
  them) but are not the default choice going forward.
- **Music volume: measure, don't guess, and default to quieter than your
  first instinct.** Run `ffmpeg -i <track> -af volumedetect -f null
  /dev/null` and read `mean_volume` before setting a track as a video's
  background music. If a new track's `mean_volume` differs from the
  previous default by N dB, offset the video's music-volume constant by
  that same N dB rather than reusing a flat dB number tuned for a
  different track — a track that measures louder than the previous
  default will otherwise bury dialogue even at "the same" volume setting.
- **When a user supplies an already-background-removed image** (no
  background to remove, real alpha channel present), don't re-run
  `cutout-sticker.py`'s rembg step on it — see `docs/ASSET_SOURCING.md`
  for `torn-border-from-alpha.py`, which adds the same vox-style torn
  white border directly from the existing alpha mask.

Round 3 (apple-sues / copilot-couple / musk-anthropic review, 2026-07-12):
- **Secrecy/legal/official-document concepts get the `RubberStamp` seal**
  (`src/components/paper.tsx`): the circular red CONFIDENTIAL-ring stamp
  that slams onto the collage piece ("TRADE SECRETS" over the gavel,
  "NOT RETURNED" on the laptop's corner). It reads instantly "legit
  classified document" where a torn text chip reads as just another label.
  Place it overlapping the subject's CORNER — dead-center buries both the
  stamp and the thing underneath.
- **Every claim chip gets a symbol; every verb gets a picture.** A wall of
  text-only allegation chips was round-3 feedback ("just texts are there —
  explain it better visually"). Pair each chip with an icon sticker (key =
  code names, shield-off = evading security), and act out spoken verbs:
  "downloaded confidential docs" = Download icon + FileText sheets flying
  out of the laptop, not a sentence.
- **Named physical products get real photo cutouts, same as people.**
  "iPhone and Watch" means a Pexels photo of each through
  cutout-sticker.py, arrow-doodled to who built them — the cutout rule is
  not people-only, it covers anything photographable the script names.
- **`fill="currentColor"` SVGs are invisible inside `<Img>` on dark
  chips.** An <img>-loaded SVG can't inherit CSS color, so currentColor
  renders black — black-on-#0a0a0a was the "blank logo" xAI bug. Make a
  white-fill copy (`sed 's/currentColor/#ffffff/'` → xai-logo-white.svg)
  for dark chips; check every sourced SVG's fill attribute at intake.
- **Big money numbers get a money treatment, not just gold digits.**
  $1.25B/month earned a `MoneyRain` (falling, swaying, slowly tumbling
  Banknote icons over the whole beat — see musk-anthropic S03). Same
  kinetic-crowd principle as the backlash thumbs-down rain: scale you can
  feel. Keep per-icon spin slow (≤0.7°/frame) so the bill shape stays
  readable.
- **Praise/ranking beats crown the winner.** "Obviously the leader" =
  gold Crown perched tilted on the praised product's logo sticker — the
  visual verdict, not just a quote chip.
- **Source credits show the real masthead.** "— Bloomberg" as a text chip
  became the Bloomberg wordmark (PD on Commons) in its own sticker +
  "reported" chip. Any named outlet gets its logo if licensable.
- **Compute scribble-circle targets from the image math, then zoom-verify.**
  For a screenshot in an objectFit:cover sticker: scale = max(boxW/imgW,
  boxH/imgH), canvas_pt = boxOrigin + img_pt*scale − cropOffset. The
  copilot headline circle was ~230px off from eyeballing; the mapped
  coordinates landed it exactly on the headline text.

### 7. Verify

- **Run the music license gate**: `python3 scripts/check-music-licenses.py`
  — fails if any referenced music track isn't registered usable in
  `public/audio/music/MUSIC_LICENSES.json`. Exists because an
  unregistered track was Content-ID registered with a global-block
  policy and silently got ~11 published YouTube videos blocked
  (2026-07-13). Never add a music file without a registry entry; new
  tracks start as "monitoring" and flip to "safe" only after a clean
  upload survives 24h.
- **Run the caption word-count gate**: `python3
  scripts/check-caption-word-counts.py` — fails if any `lines` array's
  total word count doesn't exactly match its paired `wordTimings` array
  length. `KineticCaption` matches these positionally; a mismatch means
  the WHOLE caption silently falls back to approximate (non-real) timing,
  not just the mismatched word. Catches both known failure modes: an
  ASR/TTS provider merging two words into one array entry, and a caption
  `lines` array drifting out of sync with the actual generated audio
  after a wording edit (see the Script stage's numeral-mismatch note).
  Reports anything it can't confidently resolve as SKIPPED rather than
  silently passing — treat a SKIPPED case as "not verified, check by
  eye," not as a clean bill of health.
Render, then actually check it — a checklist, not a vibe check. Never
declare a video done without running through this; every item here has
caught a real, shipped-and-then-caught bug in this project's history:

- **If a render fails partway with a fetch/asset error, check disk space
  before assuming a content bug.** The Fable-5-ban render died at frame
  257 with "Chrome rejecting the request" — the actual cause was the
  disk at 0 bytes free (`df -h`), not the video. Free space (safe
  regenerable caches first: `npm cache clean`, `~/.npm`, `~/.cache`,
  `~/Library/Caches`) and retry before debugging the blueprint.

- **Extract real frames at multiple points**, including segment
  boundaries/transitions (not just the middle of each beat) — transition
  and boundary frames are where crossfades, gaps, and mistimed cuts
  actually show up.
- **Check audio duration and levels with `ffprobe`/`ffmpeg -af
  volumedetect`, not just "does it play."** For any segment carrying
  narration, measure a window and compare it against a known baseline
  (e.g. a music-only or silent window elsewhere in the same render) — a
  narration segment that's been silently truncated still "plays," it's
  just quieter/shorter than it should be. This exact bug (`<Audio>` nested
  in a too-short Sequence) shipped once and was only caught this way.
- **If using an opening hook clip:** confirm it plays with its own audio
  (again, compare its volume level against a music-only baseline — if
  they're indistinguishable, the hook's native audio isn't actually
  coming through) and confirm the transition out isn't a bare hard cut.
- **Confirm total duration matches expectations** (`ffprobe
  -show_entries format=duration`) after every timing-affecting change —
  shortening a line, swapping a hook clip, or resequencing a segment all
  shift the total; don't assume, measure.
- Confirm captions aren't clipped or hidden, and that caption text matches
  the actually-generated narration audio (not a stale script draft).
- **Any chart/diagram sourced as an image actually shows its data.** An
  animated SVG (e.g. star-history.com's chart, which draws its curve over
  a few seconds) fetched statically captures the pre-animation EMPTY state
  — axes render, curve doesn't, and it looks plausible in a file listing.
  Render such assets via `scripts/capture-screenshot.mjs --wait <seconds>`
  (added for exactly this), or rebuild the chart from verified data points
  with a library component. Check the extracted frame, not the asset file.
- **StampFlash chips don't wrap — check every chip's text length on a real
  frame.** A long chip line ("BACKEND SWAPPED. USERS DID NOTHING.") ran off
  the canvas edge; the fix is structural, not font-size: put the long
  phrase in the `kicker` and keep the big punch text short.
- **Components that pre-render faintly before their animation delay
  (e.g. TallyBoard tiles) ghost through anything sharing their space.**
  If another element occupies the same area earlier in the segment, wrap
  the delayed component in its own `<Sequence from={...}>` (re-basing its
  internal delays) so it doesn't exist at all until its turn.

### 8. Ship
Open the file for review. Nothing gets published without an explicit go.

### 9. Measure
Performance is captured automatically: `scripts/fetch-insights.py` runs
daily (first step of `experiments/run-cycle.sh`) and snapshots every
recent post's Instagram insights + YouTube counts into
`experiments/metrics-log.json` — `latest` refreshed each run, `day1`
written once at the ≥20h mark (the comparable first-day window). After
publishing, seed the new post's `yt_id`, `file`, and `format` tag
(paper-v1/v2/v3, clip-lane, …) in that file so cross-format comparisons
stay queryable. Answer "how did X do?" from this log first; only hit the
ig-insights webhooks directly for something the log doesn't have yet.

**`reels_skip_rate`** (added 2026-07-21) is printed inline and flagged
past 45% — the % of viewers who abandon in the first 3 seconds is a
direct, per-post read on whether the cold open actually works, not a
proxy metric. Treat a flag the same as any other Verify-stage failure:
don't ship the next batch without addressing why. See
`docs/CLIP_LANE_WORKFLOW.md`'s "Cold-open discipline" for the case study
that established this (a 12-clip sample where cutting straight to the
quote vs. keeping the interviewer's setup was the difference between
~37% and ~67% skip rate). The script also snapshots account-level
`followers_count` once per run — a low-reach post is not automatically a
weak-content signal if the account itself is small; don't conflate the
two when reading results.

## Revision protocol

When feedback comes in, identify the **smallest stage it actually
affects** before touching anything:

| Feedback sounds like... | Affected stage | What to redo |
|---|---|---|
| "wrong fact / wrong angle" | Script | Rewrite the line(s) — free, no regeneration downstream needed unless audio was already generated |
| "wrong direction of an arrow/relationship" | Director Pass | Fix the component call/caption text — no regeneration |
| "avatar framing/size" | Shot Plan + Generate | Fix the recipe on **one test segment first**, confirm, then regenerate only if the recipe actually changed |
| "hard to read / bad crop / caption overlap" | Build | Code-level fix, re-render (free — it's just `remotion render`) |
| "wrong photo/logo" | Asset Sourcing | Re-source that one asset, no regeneration of anything else |

The expensive stage is #4 (Generate). Everything before it is free to
redo. Everything after it doesn't require redoing #4. Most feedback
should never trigger a HeyGen regeneration — check this table before
assuming it does.

## Knowledge that persists across videos

- `docs/ASSET_SOURCING.md` — the rule for real photos/logos, plus B-roll
  and hook-clip vetting.
- `LIBRARY/component-registry.json` — every reusable visual component,
  searchable, with "when to use" guidance.
- `LIBRARY/hooks-catalog.json` — the reusable opening-hook clip library
  (`public/video/hooks/`), each entry vetted (`reviewed`/`safe`) before use.
- `src/components/avatar-layout.tsx` — the three avatar templates and
  *why* their defaults are what they are (verified against real footage,
  not guessed).
- `scripts/check-caption-word-counts.py` — run every video's captions
  through this before trusting a render; see Verify.
- `src/components/paper.tsx`'s `CircleFrame` / `LogoMark` / `Attribution`
  — card-free photo/logo/byline treatments, reach for these before
  `StickerCutout` for anything already circular or a standalone logo.
- This file — the process itself.

Read this doc (and the two `docs/` files above) as the actual process,
regardless of which model or agent is driving — none of it depends on any
specific tool, it's plain markdown/JSON meant to be followed the same way
by any coding agent working in this repo.

Update these in the same change that teaches you something new about any
of them (a new component, a new sourcing edge case, a new framing
constraint) — that's what makes the next video faster than this one.

# LinkedIn Carousel Pipeline

Renders LinkedIn carousel slide decks (1080×1350, 4:5 portrait stills) from a
LinkedIn post's text, reusing this repo's real paper-collage "Vox" theme
(`src/components/paper.tsx`) directly — no copy.

## Merged into this repo (2026-07-20)

This started as a standalone project (`~/linkedin-carousel-pipeline`) with
its own copy of `paper.tsx` and its own `public/logos` / `public/people`
asset cache, kept separate deliberately: this repo's `public/` dir was
1.7GB (irrelevant stock footage/audio for still-rendering), it's built
around one hand-authored `.tsx` per video topic (a different content
model entirely from a generic daily-content renderer), and it has an
existing interactive/human-approved `make-video` skill the carousel work
was explicitly kept apart from early on.

Merged in after that separation turned out to have a real cost: a
duplicated, drifting copy of `paper.tsx`, and two disconnected entity
caches (an entity sourced by the video pipeline wasn't available to the
carousel pipeline and vice versa). Consolidation:

- Carousel components live in `src/carousel/` (a new subfolder, kept
  separate from the 150+ per-topic clip `.tsx` files at `src/*.tsx` and
  from `src/index.tsx`, that repo's video-clip composition registry).
  The carousel's own composition registry is `src/carousel/carousel-index.tsx`
  — a **separate Remotion entry file**, passed explicitly wherever the
  carousel is rendered (`remotion still src/carousel/carousel-index.tsx ...`),
  never the video repo's main `src/index.tsx`.
- All carousel files import `../components/paper` directly — the real
  file, not a copy. Any future `paper.tsx` change (new component, theme
  tweak) is automatically available to both video and carousel work.
- Sourced entities live in this repo's `public/logos/` and `public/people/`
  — one cache, shared with (and buildable by) either pipeline.
- Carousel-specific scripts live in `scripts/`, prefixed `carousel-` to
  stay distinguishable in a directory that already has 100+ video-pipeline
  scripts: `scripts/carousel-render-deck.js`, `scripts/carousel-assemble-pdf.py`,
  `scripts/carousel-fetch-candidates.py`.
- `scripts/cutout-sticker.py` (person-photo silhouette cutout) was
  already shared — no change needed there, it was never duplicated.

## Canvas: 1080×1350 portrait, not 1:1 (2026-07-25)

Changed from square 1080×1080 to 4:5 portrait (1080×1350) after the user
shared a real, live-posted LinkedIn carousel in that ratio — measured its
PDF page size directly (810×1013pt = 0.7996 ≈ 4:5) rather than guessing.
LinkedIn document posts support portrait, not just square; the extra 270px
of vertical room is real usable canvas, not a LinkedIn constraint we were
working around.

`WIDTH`/`HEIGHT` live in exactly two places: `src/carousel/CarouselFrame.tsx`
and `src/carousel/carousel-index.tsx` (passed to every `<Composition>`).
Every archetype file, however, hardcodes its own panel/text/chart Y
positions as magic numbers tuned by eye — none of them read `HEIGHT` from
`CarouselFrame`. Recalibration rule used when this changed (apply the same
rule if the canvas size ever changes again): **top-anchored** constants
(chrome chips, `VisualHeadlineSlide`'s `VISUAL_TOP`, `ListSlide`'s
panel-top) don't need to move — they anchor below the fixed top chrome, not
canvas center. **Center-anchored** constants (`HeadlineSlide`/`StatSlide`/
`ComparisonSlide`/`BigStatSlide`, which all centered their main panel at the
old canvas center) shift by `+135` (half the added 270px), preserving each
element's existing offset from that center — see each file's own
`PANEL_CENTER_Y` constant. Panel heights also grew modestly (not just
re-centered) so the extra room becomes real content, not just bigger blank
margins around the same amount of text.

**Follow-up, same day, after a real post used the taller canvas:** the
fixed-growth panel heights above still left large, clearly-visible blank
gaps inside the panel for anything shorter than the longest example this
was tuned against — a fixed formula can't track how much a specific
post's text actually needs. `HeadlineSlide` and `BigStatSlide` now compute
`panelHeight` from an **estimated line count** of the actual
kicker/headline/body/caption text (`estimateLines` in `CarouselFrame.tsx`
— not pixel-exact, no real text-measurement pass before a still capture,
so a generous safety buffer absorbs a misestimate without content
spilling past the panel edge) instead of a flat guess. Apply the same
technique to any other archetype where prose length varies a lot per
post; `ListSlide` already did this correctly from the start
(`260 + items.length * ROW_HEIGHT`) — it was never part of this problem.

## Architecture (2026-07-20)

`src/carousel/carousel-index.tsx` registers **generic, reusable
composition ids** — one per archetype (`HeadlineSlide`, `ListSlide`,
`StatSlide`, `ComparisonSlide`, `VisualHeadlineSlide`, `BigStatSlide`,
plus `ArcSlide`/`RankingSlide`/`TimelineSlide`/`ProgressSlide` — see
"New archetypes from the video component registry" below) — NOT one per post.
A day's deck is a `plan.json` (array of `{archetype, props}`, schema
documented at the top of `scripts/carousel-render-deck.js`) rendered by
`node scripts/carousel-render-deck.js <plan.json> <out-dir> <out.pdf>`,
which calls `remotion still` per slide and assembles the PNGs into a PDF
via `scripts/carousel-assemble-pdf.py`. **Never hand-edit
`carousel-index.tsx` per post** — a new post's content only ever needs a
new `plan.json`.

**`slideIndex` is 1-indexed, always** — slide 1 of a deck has
`props.slideIndex: 1`, not `0`. Caught 2026-07-20: an independent
DeepSeek-run cron execution defaulted to 0-indexing (a very natural
assumption in code generally, just wrong here) and produced a real,
live-posted deck where the index chip read "0, 1, 2, 3, 4" instead of
"1, 2, 3, 4, 5", the bottom progress bar started at 0% and topped out at
80% instead of 100% (`CarouselFrame`'s bar is `slideIndex/totalSlides`),
and the swipe-arrow nav button incorrectly appeared on the true last
slide (`CarouselFrame`'s visibility check is `slideIndex < totalSlides`).
`carousel-render-deck.js` now hard-validates this — every slide's
`slideIndex` must equal its 1-based position in the `slides` array, and
`totalSlides` must equal the deck length, or the script exits with an
error before rendering anything. Don't rely on documentation alone for
this class of bug again — validate structurally where possible.

Posting the finished PDF as an actual LinkedIn carousel uses
`skills/public/linkedin-manager`'s `post-carousel` command (content +
PDF path + required document title) — this is a real, validated
LinkedIn "document post" (the native swipeable-carousel format), not a
multi-image post. See that skill's `src/index.ts` for the Playwright flow
(Start a post → More → Add a document → upload → title → Done → type
caption → Post).

This pipeline is wired into the actual daily "LinkedIn Post Hack" cron
job (edited via `openclaw cron edit <id> --message ...`, never via raw
SQL on the gateway's sqlite store — it's a live running service and
direct writes can be silently overwritten by its in-memory state). The
cron's failure-isolation rule: if any carousel step fails, it must still
fall back to posting the text-only version — the daily post should never
go silent just because the carousel machinery had a bad day.

## Chrome — two design passes (2026-07-20)

**Pass 1** replaced the original torn-paper chip + tape-strip + "SWIPE →"
text chrome with flat modern shapes (solid rounded-square index chip,
bare italic eyebrow text, solid-color top/bottom bars, flat circle nav
button) — modeled on ~24 reference Canva carousel decks the user shared,
asking to upgrade quality.

**This was a mistake caught immediately on the next real post**: it
copied those references' flat-modern SURFACE without translating the
underlying structural ideas back into actual Vox materials, and the
result read as generic/flat — "we have lost the theme for the vox in our
upgrade... so plain, no visuals at all." Two distinct problems, not one:
(a) the chrome itself lost its torn-paper/tape identity, and (b) most
archetypes are plain text cards with no decorative material at all when
no photo/logo applies to a beat.

**Pass 2 (current)** keeps the useful STRUCTURAL ideas from the
references — a numbered index, a "how far through the deck" indicator —
but rebuilds them entirely in real Vox materials instead of a separate
flat-UI vocabulary:

- Index number: `TornLabel` (accent-colored torn chip), not a flat
  rounded square.
- Eyebrow/topic label: `TornLabel` (small torn chip), not bare floating
  italic text.
- `TapeStrip` restored in the top-left corner of every slide.
- "Swipe →" cue: `TornLabel` chip (reads as a hand-labeled note), not a
  flat circle icon button.
- Bottom progress bar (`slideIndex/totalSlides` fill) kept from pass 1 —
  genuinely useful information the original theme had no equivalent for
  — but re-skinned as an aged-paper track with a plain accent-color fill,
  not a glossy corporate progress bar.

**Every "plain text card" archetype (`HeadlineSlide`, `ListSlide`,
`ComparisonSlide`) now gets at least one `TapeStrip` accent on its panel**
even when no photo/logo applies to that beat — the fix for "no visuals"
isn't always a photo, sometimes it's just not skipping the paper texture
the whole theme is built on. A bare `PaperPanel` with only text inside it
reads as a Notion doc, not a collage.

**`VisualHeadlineSlide`'s "logos" visual kind was also visually weak** —
a single small logo (e.g. an 80×80 SVG) rendered as a tiny mark adrift in
a 260px band, technically correct (a real sourced logo, not fabricated)
but nearly invisible. Fixed with `LogoCard`: every standalone logo now
gets a generously-sized white sticker card (floor size 220px,
independent of whatever width/height was requested) so it reads as a
placed collage piece, not a speck.

**Two-tier kicker + headline typography** (kept from pass 1 — this part
worked): `HeadlineSlide` and `VisualHeadlineSlide` both support an
optional `kicker?: string` prop, a short italic serif lead-in line
stacked above the big bold headline (e.g. kicker `"Post a"` + headline
`"Case Study"`). Additive/optional — plans without it render unchanged.

All five archetypes were regression-rendered after the pass-2 redesign
(headline, list, comparison, stat, visual-with-single-logo,
visual-with-two-logos, visual-with-people+badges) — all confirmed
correct.

## Documentary-style visual accents (2026-07-25)

User feedback pointed at a Gumroad "Vox Style" documentary-graphics pack —
torn-photo callouts, "TOP SECRET"-style stamps, hand-drawn circle/arrow
annotations, highlighter emphasis — as a reference for more visual polish.
That vocabulary **already existed** in `src/components/paper.tsx`
(`ScribbleCircle`, `ArrowDoodle`, `HighlightSwipe`, `RubberStamp`,
`RectStamp`), built for the video pipeline, never wired into carousel
archetypes. This pass wires in a bounded, generically-reusable subset —
not every primitive, only the cases where the geometry is fully derivable
from props already on hand (no per-post bespoke coordinates, which
wouldn't fit the reusable-composition-per-archetype model):

- **`VisualHeadlineSlide.circleVisual?: boolean`** — draws a `ScribbleCircle`
  around the entity visual (photo/logo/people band), sized off that
  visual's own already-known bounding box. Use for hook-slide emphasis.
- **`HeadlineSlide.highlightHeadline?: boolean` /
  `VisualHeadlineSlide.highlightHeadline?: boolean`** — a `HighlightSwipe`
  marker-stroke behind the headline. Positioned via the headline's own
  known container width/approximate line height, not per-word text
  measurement (fragile — Remotion stills have no real DOM-measurement step
  before capture). `VisualHeadlineSlide`'s top-anchored text stack makes
  this exact; `HeadlineSlide`'s centered flex stack uses a small heuristic
  offset — both are close enough that a "handmade marker swipe" imprecision
  reads as intentional, not broken.
- **`ComparisonSlide.showJumpArrow?: boolean`** (passed through to
  `DualBarChart` in `paper.tsx`) — one `ArrowDoodle` from the first row's
  baseline-bar end to its ai-bar end, reusing the bar geometry (`barTrack`,
  `baseFrac`, `aiFrac`) `DualBarChart` already computes. First row only, to
  avoid clutter on multi-row charts.
- **`HeadlineSlide.stampStyle?: "rect" | "rubber"`** — the existing
  `stamp?: string` prop now optionally renders `RubberStamp`'s circular
  classified-seal look instead of the default `RectStamp` badge, for a
  secrecy/exclusive-toned beat.

`ArrowDoodle`'s free-endpoint form (connecting an arbitrary label to an
arbitrary subject) is deliberately NOT wired in more generically than the
one case above — it needs bespoke per-post coordinates, which don't fit
`carousel-index.tsx`'s "generic composition per archetype, never hand-edit
per post" model. If a specific future beat truly needs a bespoke
label-to-subject arrow, that's a one-off composition to design
deliberately, not a reason to force a generic prop shape onto every post.

None of this is a hard requirement per slide — use when it earns its place
(see the hook-slide richness rule below), not on every archetype call.
**This is not a soft suggestion — enforce it deliberately.** Audited
2026-08-07 against two real posted decks: `circleVisual` had been used on
literally every single `VisualHeadlineSlide` in both (4 for 4), the exact
"always" failure mode this line was already warning against. A repeated
accent stops reading as emphasis and starts reading as a template tic —
before setting `circleVisual: true`, name the specific reason THIS beat
earns it over the deck's other visual beats; if every beat has an equally
good reason, that's a sign to drop it from most of them, not use it on
all of them.

**Bugs caught on the first real post using these, fixed same day
(2026-07-25) — plus one more found 2026-08-07:**

- **`ScribbleCircle`'s default `loops=1.6` reads as a messy pinched
  double-line in a still capture.** 1.6 loops is a natural "circling twice
  for emphasis" pen stroke WHILE animating in the video pipeline it was
  built for, but a still render freezes it at its finished, overlapped
  shape — no motion to sell it as intentional. `circleVisual` now passes
  `loops={1}` for a clean single-pass ellipse. If you use `ScribbleCircle`
  directly in a still context anywhere else, do the same.
- **`circleVisual`'s bounding box used the multi-item LAYOUT BAND width
  (`LOGOS_BAND_WIDTH_FOR`/`PEOPLE_BAND_WIDTH_FOR`), not the actual visual's
  rendered size.** For a single logo/person those band-width floors
  (560px/640px) are sized to space multiple items apart, not to describe
  one item's own footprint — circling that band drew a huge, mostly-empty
  ring around a small logo card ("why so much space around the logo").
  Fixed: for exactly one logo/person, `circleVisual` now sizes off that
  item's own actual rendered card/photo size; 2+ items still circle the
  whole cluster. Padding also tightened (1.15x → 1.08x).
- **The single-logo fix above still had no ceiling, and a wide wordmark
  logo blew past it (2026-08-07, caught on a real posted deck — user
  report: "what is that red mark").** The 2026-07-25 fix correctly
  switched from the multi-item band width to the item's own rendered
  size for `n===1`, but computed that size as `max(width,height) * 2.4`
  with no cap — while the actual `LogoCard` sitting under the circle
  *does* cap itself (`maxSize`, ≤380px). For a near-square logo (Google)
  the two stayed close enough by coincidence to look fine; for a wide
  wordmark (OpenAI) the circle math ran well past the card's real width.
  Visually: the ellipse's left/right vertices land off the 1080-wide
  canvas, leaving only its near-flat top/bottom arcs on screen — two
  disconnected red squiggles, not a circle. Fixed: `circleVisual`'s
  single-item bounding width is now clamped to the same
  `LOGO_CARD_MAX_VERTICAL` (380px) the real card's `maxSize` resolves to
  for `n===1`, so the circle can never draw wider than the thing it's
  supposedly circling. **Lesson**: any prop that estimates another
  component's rendered size for layout purposes (not just this one) must
  mirror ALL of that component's clamps, not just its formula — a partial
  copy silently reintroduces the class of bug the original fix closed.

## Panel sizing: floor/buffer pulled back (2026-08-07)

The 2026-07-25 passes above (`HeadlineSlide`, `BigStatSlide`, `ListSlide`)
fixed a real problem — short content in a tightly-fitted panel left the
panel itself looking small against a mostly-bare 1350-tall canvas ("so
much empty space... make the text big properly") — by inflating the
PANEL well past its own content (`Math.max(640, textHeight + 380)` for
`HeadlineSlide`, similar for `BigStatSlide`). That traded one kind of
empty space for another: real posted decks now show short content (a
1-2 line headline+body, a single stat) sitting inside a card with
~200-250px of bare cream padding above AND below it — flagged fresh
(2026-08-07, user review of two live decks) as reading unprofessional,
not intentional. `StatSlide` never got the 2026-07-25 pass at all and
had a flat `height={720}` regardless of content — same failure, worse,
since it didn't even try to account for content.

Fixed: floor `640→480`, buffer `380→180` (`HeadlineSlide`) / `340→160`
(`BigStatSlide`), and `StatSlide` now sizes off its actual number+label+
icon-grid stack instead of a bare constant, using the same
`Math.max(480, stack + 160)` shape as its siblings. Still a real floor —
short content still gets a substantial card — just not one padded to
nearly 50% taller than its own text. `ListSlide` was audited too and
left alone: its 340 base is mostly real headline space (280px) plus a
60px bottom margin, not slack the way the others' flat buffers were.
**If a future pass needs to grow these again, grow them against a real
measured render, not a repeat of "canvas still looks empty" — that
diagnosis is what caused the overcorrection this entry just undid.**

## Component library extension: real texture + 21 new primitives (2026-07-25)

Two separate additions to `src/components/paper.tsx` — the shared theme
file this carousel pipeline and the YouTube/Instagram video pipeline both
import from directly, so both got these automatically:

1. **`PaperBackground`'s ground is now a real crumpled grid-paper photo**
   (`public/textures/grid-paper.jpg`), not a synthetic SVG grid pattern —
   replaces the earlier flat-cream-fill + drawn-grid combo. The existing
   grain/mottle turbulence layers and vignette are unchanged on top.
2. **21 new components + 1 icon set**, ported from a shared design
   reference (documentary/investigation-board vocabulary: cards, chips,
   annotations, charts, timelines) and adapted into this theme's own
   materials rather than copying the reference's surface — same mistake-
   avoidance as the Chrome redesign above. Full list and `whenToUse`
   guidance is in `LIBRARY/component-registry.json` (search there first,
   per `docs/COMPONENT_REGISTRY.md`'s rule) — highlights relevant to
   carousel decks: `ArticleCard`/`SourceCard`/`WikiFactCard` (richer
   containers than a plain `HeadlineSlide` panel), `DocLabel`/`LowerThird`/
   `SourceChip` (small label variety beyond `TornLabel`), `ArcChart`/
   `RankingList`/`EventTimeline`/`CounterCard` (dataviz beyond
   `DualBarChart`/`BigStatSlide`), `HighlightBox`/`MarkerCross` (annotation
   variety beyond `HighlightSwipe`), `BlueprintBackground`/
   `DarkArchivalBackground` (background alternatives to the default cream
   ground, for schematic/classified-toned posts).

**Root cause of "these never show up in real posts" (confirmed
2026-07-25):** this is a structural gap, not a discovery/indexing
problem. `src/carousel/carousel-index.tsx` registers exactly 6
Compositions — `HeadlineSlide`, `ListSlide`, `StatSlide`,
`ComparisonSlide`, `VisualHeadlineSlide`, `BigStatSlide` — and
`carousel-render-deck.js` only accepts an `archetype` string matching one
of those 6. There is currently NO `plan.json` field, on any archetype,
that can invoke `ArticleCard`, `WikiFactCard`, `EventTimeline`,
`ArcChart`, `RankingList`, `DocLabel`, `SourceChip`, `LowerThird`,
`HighlightBox`, `MarkerCross`, `CounterCard`, `RedactedText`,
`PaperClip`, `SourceCard`, `StickyNote`, `PHOTO_FILTERS`, or
`HalftoneOverlay` — even a posting agent that read
`LIBRARY/component-registry.json` in full and wanted to use one of them
has no way to express that in a plan.json, because none of the 6
archetypes' props schemas reference them. Fixing "the agent doesn't know
about them" (a docs/prompt fix) would not have fixed this — the fields
to invoke them don't exist yet regardless of agent awareness.

**Partially wired as of 2026-07-25:** `Pin` (small decorative brass
pushpin) is now baked directly into `HeadlineSlide`, `ListSlide`,
`ComparisonSlide`, and `BigStatSlide` as an automatic accent at the
panel's top corner — no `plan.json` change needed, every post using
those archetypes gets it for free. This was done alongside the
panel-sizing fix below (same visual-density motivation) and is a real
example of "wiring a library component in" rather than leaving it
registry-only.

**Still NOT wired, and what it would take:** the richer containers
(`ArticleCard`/`WikiFactCard`/`SourceCard`), the new chart types
(`ArcChart`/`RankingList`/`EventTimeline`/`CounterCard`), and the label/
annotation variety (`DocLabel`/`LowerThird`/`SourceChip`/`HighlightBox`/
`MarkerCross`) all still require either (a) building a fresh archetype
file around one and registering it as a new `Composition` in
`carousel-index.tsx` (same bar as `BigStatSlide`'s original addition —
a code change, not a `plan.json` change), or (b) adding a new prop to an
existing archetype (e.g. an `EventTimeline`-shaped `props.timeline`
field on a new archetype, or a `labelStyle` variant prop on an existing
one) and re-rendering. A posting agent hitting a beat that would
genuinely benefit from one of these should say so in its report rather
than silently falling back to an existing archetype — that's the signal
this list needs to grow. `design/component-gallery.html` video-preview
regeneration remains explicit follow-up, not part of this pass (see
`docs/COMPONENT_REGISTRY.md` — it was already ~80% behind on `paper.tsx`
before this addition).

## Multi-logo overlap + panel blank-space + currency-unit fixes (2026-07-25, third pass)

Caught on a real post (Stripe/OpenRouter acquisition carousel): the hook
slide's two logo cards (Stripe wordmark, wide+short aspect; OpenRouter
mark, square) overlapped each other AND the top-left slide-number chip,
and every plain-text/stat/list/comparison slide left 30-45% of the
1080×1350 canvas as bare cream paper below a small content panel.

- **`LogoCard`'s size formula had no ceiling.** `Math.max(minSize,
  Math.max(w,h) * 2.4)` — a wide wordmark logo (e.g. 200×95) blows the
  card up to 480px with nothing capping it, while a same-count sibling
  logo's slot assumed roughly matched sizes. Fixed: `LogoCard` now takes
  a `maxSize` prop, and `VisualHeadlineSlide` derives it from the actual
  slot width (`slotW * 0.8`) and a fixed vertical ceiling
  (`LOGO_CARD_MAX_VERTICAL = 380`) — whichever is tighter — so two
  differently-shaped logos can never grow into each other or into the
  chip band above. `LOGOS_BAND_WIDTH_FOR` also widened its 2+ floor
  (560→680) to give mismatched pairs more room before the cap kicks in.
- **Every archetype's panel/content sizing used a floor tuned for the
  OLD 1080×1080 canvas, then only nudged for the 1350 height** — the
  panel correctly fit short real content, but "correctly fits short
  content" left a large gap between the panel and the canvas edges,
  which reads as "so much empty space" regardless of whether the sizing
  math is technically working as designed. Fixed across `HeadlineSlide`,
  `ListSlide`, `ComparisonSlide`, `BigStatSlide`, and
  `VisualHeadlineSlide`: raised headline/body/stat font sizes, raised
  panel-height floors, and added a big, muted (`opacity: 0.14`) watermark
  echo of the slide's `eyebrow` text filling the headroom above the
  panel — using empty space as a deliberate design element instead of
  leaving it bare. `VisualHeadlineSlide` additionally centers its
  visual+text stack vertically in the available band (estimated from
  actual content) instead of always top-anchoring right below the chip
  row, so short visual+text combos no longer strand a large gap at the
  bottom specifically.
- **`DualBarChart`'s value label did bare suffix concatenation
  (`${value}${unit}`), which is wrong for currency units.** A
  `unit: "$B"` prop rendered `"10$B"` instead of `"$10B"` — the symbol
  needs to lead the number for currency, not trail it (caught on the
  same post: "STRIPE OFFER ($10B)" row showed "10$B"). Fixed with a
  `formatUnitValue` helper in `paper.tsx` that detects a leading currency
  symbol (`$`, `€`, `£`, `¥`) in `unit` and prefixes instead of
  suffixing; non-currency units (`x`, `%`, `T`) are unaffected.

## Entity rule (2026-07-20, revised same day after the K3/compute post)

**Every slide that names a specific person, company, or product must
carry that entity's real visual if it can be sourced — not just the hook
slide.** Preference order:

1. **Real people photos** of the specific people involved — always preferred
   over company logos alone when relevant people exist (e.g. a post about
   Apple/Google policy → Tim Cook + Sundar Pichai, not just the two logos).
2. **Company/product logos** — fallback when no specific person is the
   right focus, or as a small badge paired with a person photo (see below).
3. **Illustration** (e.g. `PhoneMockup`) — ONLY when the topic itself is
   genuinely app/software/mobile-UI shaped AND no real entity can be
   sourced. See "Fallback illustration scope" below — this is not a
   universal fallback for any topic.
4. **Plain text (no visual)** — when neither 1-3 apply. A clean
   `HeadlineSlide`/`ListSlide` with strong typography (and now always a
   `TapeStrip` accent, see above) is the right choice for a
   general-concept beat that isn't about a specific sourceable entity —
   prefer this over forcing a mismatched illustration.

**Entity extraction is whole-post, not just-the-hook.** Before building
`plan.json`, scan the ENTIRE rewritten insight text for every named
company, product, and person — not only whatever ends up on slide 1.
Failure case that prompted this rule: a post's hook line was "K3 hit #10
on OpenRouter," and the deck also stated "Meta sits on 7GW" — but only
Moonshot/Kimi and Meta were even considered as entities, OpenRouter was
never attempted, and Meta's logo (successfully sourced) ended up unused
because the beat it belonged to was a plain `ListSlide` bullet with
nowhere to place a logo.

**If a beat is centrally about one sourced entity, give it its own
`VisualHeadlineSlide`, don't bury the entity in a `ListSlide` bullet.**
A successfully-sourced logo that never appears anywhere in the deck is a
wasted sourcing step — if slide budget allows (max 9, see Narrative
structure below), promote that entity's beat to its own slide so the logo
is actually seen.

**Hard default for slide 1 (hook) and the closing/payoff slide (2026-07-24,
after the Microsoft+Harvey AI post):** these are the two highest-leverage
slides in the deck — the hook is what makes someone swipe at all, and a
sparse text-only hook undermines that. If ANY named entity in that beat's
content can be sourced (person, logo, or — for a concrete named event with
no person/logo — a relevant photo per the sourcing process below), **that
slide MUST render as `VisualHeadlineSlide`, not plain `HeadlineSlide`.**
This is no longer a judgment call about whether the entity feels "central
enough" — plain `HeadlineSlide` is only acceptable for these two slides
when sourcing was actually attempted (Wikimedia → lobehub, per the
Sourcing process below) and failed for every named entity in that beat.
Caught 2026-07-23: a hook slide named two trivially-sourceable entities
(Microsoft, Harvey AI) and still rendered as a bare text card with ~55% of
the canvas empty — that should never happen again.

Layout pattern for people: each person as a `CutoutPhoto`, with their
company's `LogoMark` as a small badge (via `LogoBadge`, which adds a
white sticker-chip backing — see the sourcing section below) pinned near
their lower-corner. Layout pattern for standalone logos: `LogoCard` (see
Chrome section above) — every logo gets a generously-sized white sticker
card, not a bare mark.

**Hook-slide richness rule (2026-07-25):** a bare headline+body+logo
still reads as thin for the single most important slide in the deck. The
hook slide should combine at least TWO of: `kicker`, the entity visual
itself, one documentary accent from the section above (`circleVisual`,
`highlightHeadline`, a `stampStyle="rubber"` seal), or a secondary
supporting number/fact folded into the body. Directly answers user
feedback wanting "a little more detail with more graphics" on slide 1 —
the fix isn't a new component, it's actually using the ones already
available together instead of one at a time.

## Fallback illustration scope (2026-07-20)

`PhoneMockup` was purpose-built as an app-store/mobile-UI fallback
illustration (see its own file comment) — it depicts a phone screen with
app icons. **It is only appropriate for topics that are themselves about
apps, mobile software, or app-store mechanics.** Using it for unrelated
topics (compute/GPU economics, regulation, hiring, anything not
app-shaped) is a real mismatch that reads as generic/lazy — this is
exactly what happened on the K3/compute-pricing post, where it was used
twice for a story about GPU hardware economics that has nothing to do
with phones.

Rule: if the topic doesn't fit `PhoneMockup`'s app/mobile theme and no
real entity (person/logo) can be sourced for that beat, **do not
substitute an illustration** — use a plain `HeadlineSlide` (with `kicker`
if it helps) instead. A clean typographic slide (with its `TapeStrip`
accent, see Chrome section) is stronger than a thematically mismatched
picture.

If a genuinely topic-neutral illustration style is needed later (e.g.
for infra/hardware concept beats), that's a new component to design
deliberately — not a reason to stretch `PhoneMockup` to cover topics it
was never built for.

## Format decision: not every post is a carousel (2026-07-28)

Until 2026-07-28, every single run built a carousel — text-only was a
failure fallback (carousel step broke), never a deliberate choice. That
changed based on a shared reference breakdown of carousel-vs-text-post
performance: carousels win for step-by-step/how-to/visual-teaching
content (higher dwell time); plain text wins for personal opinions, hot
takes, and reactive commentary (lower friction to read and reply,
spreads on a strong hook alone without needing visual structure). The
key line from that reference: **"Format doesn't win, your message
does."**

Most of what this job actually sources — "X said Y, here's why that
matters" reactions to a quote or announcement from the profile-scrape
path — is exactly the shape that works BETTER as plain text, not a
forced 6-9 slide deck. The cron prompt now has a **FORMAT DECISION**
step (right after logging the pick, before any carousel work starts)
that picks per-post based on content shape, not a fixed ratio/quota:
- **Text-only, by design**: single reaction/opinion/hot-take with no
  natural step-by-step structure, comparison, or multi-point breakdown.
  Logged as `SUCCESS-TEXT-BY-DESIGN` — deliberately distinct from
  `SUCCESS-TEXT-ONLY` (carousel broke, fell back) so historical
  performance data isn't muddled between "chose text" and "carousel
  failed" when analyzing what's working later.
- **Carousel**: genuine step-by-step/how-to structure, a real comparison
  (before/after, X vs Y), a data-driven stat worth visualizing, or a
  multi-point breakdown (3+ enumerable things — "10 rules," "8
  signals," the kind of content this pipeline's own recent posts,
  i-have-adhd and the Gen Z protest algorithm breakdown, are made of).

No fixed split is mandated — let the content decide per post, same as
the reference's own conclusion. Instagram cross-posting only applies to
the carousel path (nothing to post there for a text-only pick).

## Narrative structure — 6-9 slides, hook → build → payoff (2026-07-24)

Researched against real viral-carousel conventions (buffer.com's
LinkedIn-carousel writeup) after user feedback that decks felt sparse and
text-heavy rather than quick-to-read. Two changes:

**Slide count: target 6-9 slides, not 3-7.** Buffer's research: 6-9 is the
sweet spot — fewer feels incomplete, more fatigues swipers. `carousel-
render-deck.js` now hard-caps at 9 (was 7). The existing "don't pad"
escape hatch still applies — a genuinely thin insight (e.g. a 3-slide
hook+point+close) is still fine; the ceiling moved, the floor didn't.

**One takeaway per slide, hook → build → payoff/CTA arc:**
- Slide 1 makes a single bold promise or hook — no hedging, no supporting
  detail yet, that's what the rest of the deck is for.
- Every body slide after that delivers exactly one idea, incrementally.
  Never combine two distinct claims into one slide's headline+body just
  to save a slide — split them into two slides instead if slide budget
  (now up to 9) allows.
- The final slide closes with a clear payoff (the "so what") or an
  explicit call-to-action (follow, comment, a question worth sitting
  with) — not a trailing fact that happens to be last. **"CTA" here is
  shorthand for this slide's ROLE, never literal slide text.** Caught
  2026-07-25 on a real live post: a plan.json's closing slide had the
  literal word "CTA" stamped onto it (`"stamp": "CTA"`) instead of an
  actual call-to-action — write real actionable text instead, e.g.
  `"stamp": "FOLLOW FOR MORE"` or a body line that directly asks the
  reader to follow/comment/save. `carousel-render-deck.js` now hard-
  rejects the literal strings "CTA"/"call to action"/"placeholder"/"todo"
  in any slide's `stamp`/`headline`/`body`/`kicker` field as a defensive
  backstop, but don't rely on that catching it — write real copy the
  first time.
- Prefer a problem → solution → result shape across the deck when the
  source content supports it; this maps naturally onto hook →
  (list/stat/comparison beats) → close.

**A few sharper litmus tests (2026-07-25, mined from a creator's IG-carousel
copy process — the process itself is built around prompted image
generation, not applicable here, but these specific copy rules are
architecture-agnostic):**
- **The hook is the payoff-teaser, not a preview of the deck.** No "here's
  what you'll learn" subtitle under the hook headline — that's a table of
  contents, not a hook. The `body` under a hook headline should sharpen the
  claim, not summarize the deck.
- **Slide 2 delivers the first real payoff — it never restates slide 1's
  promise.** A recap/setup slide burns the one slide most likely to be
  seen right after the hook.
- **"If you need 'and' to describe a slide, it's two slides."** A quick,
  concrete test for the existing one-idea-per-slide rule above.
- **Keep total text per slide lean** — roughly under 25-30 words including
  body copy (not just the headline). Long text is exactly what makes a
  slide feel like a wall of words rather than something skimmable.
- **The close gets the same care as the hook, and asks for exactly ONE
  action** — comment a keyword, tap the link, or follow, never two at
  once; each extra option splits the response.

(What did NOT transfer: that source's core mechanism — regenerating raster
images via GPT-Image-2/an MCP image bridge, plus a "lock a visual anchor
image and match it across slides" consistency trick. Our component-based
rendering makes cross-slide consistency structural, not a discipline to
remember — every slide already shares the exact same `CarouselFrame`/theme
components, so there's no drift to correct for in the first place. And
real DOM text nodes mean no risk of an image model garbling/misspelling
text, which is a real limitation that source is working around.)

## Copy discipline & headline framing (2026-07-25)

**No em dashes in post copy, headlines, or slide body text.** Use a
period and a new short sentence instead. A real reference carousel's
punch came partly from this — short declarative sentences ("Not a board
seat. A build job."), not dash-joined clauses. Before finalizing the hook
slide's headline, draft 2-3 options (mixing the two templates below) and
pick the sharpest — don't settle for the first phrasing that comes out.

**Two available headline templates for the hook slide** — pick whichever
fits the content, this is not a hard default for either:
1. **Narrative hook** (current default): a punchy claim or observation,
   e.g. "AI Just Took Over Legal."
2. **Listicle framing**: `[bold claim/number]. [N] things you need to
   know.`, e.g. "OpenRouter Just 12X'd. 7 Things You Need to Know." —
   user hunch that number+listicle framing reads faster / more
   intuitively. **Track before committing further**: a structurally
   similar "number + challenge" headline hypothesis was tested on this
   user's Reels clip-lane pipeline and did NOT reliably replicate when
   deliberately applied across a full batch (see memory
   `project_cliplane_viral_formula.md`) — different platform/format here,
   so not disqualifying, but note which template each post used (in the
   `history.log` entry or the run report) so results are actually
   comparable later instead of pattern-matched after the fact.

## Legibility — supporting text must read at mobile-feed-thumbnail scale (2026-07-24)

LinkedIn's in-feed carousel preview scales the 1080×1350 canvas down to a
few hundred px on a phone screen. User feedback: "the sub text and along
text that are small and dimmed are not at all visible at all" — confirmed
directly against a real rendered deck (Microsoft+Harvey AI post,
2026-07-23): `HeadlineSlide`/`VisualHeadlineSlide`/`BigStatSlide`'s `body`/
`caption` text was both small (26-32px) and rendered in `PAPER_THEME.muted`
(55% opacity) — nearly illegible at thumbnail scale, exactly the "quick to
read" purpose a carousel is supposed to serve. `ListSlide`'s body text
(32px, full-strength `PAPER_THEME.text`) was never part of the complaint —
proof the fix pattern already existed in the codebase, just wasn't applied
consistently.

Fix: `muted` raised from 0.55 to 0.72 alpha (`src/components/paper.tsx`)
as the floor for genuinely tertiary uses (chip captions, `DualBarChart`'s
before/after row labels), and all primary supporting body copy promoted to
full-strength `PAPER_THEME.text` at a larger size:

| Location | Old | New |
|---|---|---|
| `HeadlineSlide` body | 32px, `muted` | 40px, `text` |
| `VisualHeadlineSlide` body | 26px, `muted` | 34px, `text` |
| `BigStatSlide` caption | 30px, `muted` | 38px, `text` |

**Rule going forward: `PAPER_THEME.muted` is for genuinely tertiary chrome
only (small chip captions, a de-emphasized "before" label next to a bold
"after" number) — never for a slide's primary supporting sentence.** If
text is meant to actually be read as part of the slide's core message, it
gets `PAPER_THEME.text`, full stop.

`HeadlineSlide` also grew its panel (420→560 baseline height, 900→940
width) to fill more of the canvas now that body text is bigger — a
mostly-empty plain-text card was part of the same "sparse" complaint, not
just dimness.

`VisualHeadlineSlide`'s logo/people bands (previously fixed at 760px/640px
regardless of item count) now scale with entity count
(`LOGOS_BAND_WIDTH_FOR`/`PEOPLE_BAND_WIDTH_FOR` in that file, min-clamped
to the old single/pair width, max 1000px) and `LogoCard`'s floor size
shrinks as count rises (220px for ≤3, 190px for 4, 165px for 5+) — a
4-logo "stakeholders" slide would previously overlap cards; this is the
fix for decks naming 3+ entities in one beat.

## Prefer data/graphic components over plain lists when content has real numbers (2026-07-20)

`ListSlide` is a fine default for qualitative points, but the library has
richer components for quantity-heavy content: `IconGrid` (counts/ratios,
e.g. "N of M"), `DualBarChart`/`ComparisonSlide` (magnitude comparisons),
`RaceTrack` (multi-entrant competitive comparisons), and — as of
2026-07-25 — `ListSlide`'s own `style: "facts"` mode for label:value bio
rows (e.g. "Built: GoCardless + Monzo · Then: YC Partner · Now: Anthropic
compute team" — 3-4 `{label, value}` items, thin hairline rule between
rows, value right-aligned in the accent color). Reach for `facts` mode
instead of `bullets` whenever a beat is genuinely a short aligned
list of attributes about one entity (a "then/now" bio, a spec sheet), not
prose points. When a beat's content
is fundamentally about scale, count, or comparison (e.g. "Meta sits on
7GW of compute" — a scale claim, not just a bullet point), consider
whether a stat/comparison archetype would tell the story more visually
than another `ListSlide` line. Don't default to `ListSlide` for every
multi-point beat just because it's the easiest archetype to fill in.

Known limitation of `ComparisonSlide`/`DualBarChart`: large magnitude
gaps (e.g. 100x+) compress the smaller bar down to a near-invisible
sliver — looks like a rendering bug, not an intentional "look how small
this is." Only use `ComparisonSlide` for gaps that stay bar-chart-legible
(roughly under ~10-20x); for bigger gaps, a `StatSlide` callout of the
ratio itself usually tells the story better than two unreadable bars.

**Two real misuse cases caught on a live post (2026-07-25), both examples
of picking an archetype that LOOKS data-driven without actually fitting
the content's shape:**

- **`StatSlide`'s `IconGrid` needs a genuine "N of M" fraction — a
  standalone magnitude does NOT have one, even if it sounds like a stat.**
  "280 million potential patients" was rendered as `StatSlide` with rows of
  tiny repeated building icons — meaningless here (280M of what total? the
  icons don't represent anything real) and visually messy (dense sprite
  strips, not a clear number callout). This is exactly `BigStatSlide`'s
  case: a single large standalone number with no natural "part of a
  whole." If you can't name the real, meaningful `total` a stat is a
  fraction OF, it's not a `StatSlide` — it's `BigStatSlide`.
- **Don't use `ComparisonSlide` when the baseline is 0 or near-zero.**
  "Patients with AI access to their records: last week vs. today (280M)"
  used `ComparisonSlide` with a baseline near 0 — the "before" bar renders
  as an invisible sliver, so there's nothing to actually compare against,
  just one real bar and an empty label floating above it. If there's no
  genuine prior state to show, that's a `BigStatSlide` (the new number
  alone) or a `HeadlineSlide`/`VisualHeadlineSlide` framing ("0 to 280M,
  overnight"), not a comparison chart with a fake "before."
- **`ComparisonSlide`/`DualBarChart`'s `baselineLabel` must embed its own
  value in the text — there is no separate field that renders a number
  next to the baseline bar** (caught 2026-07-25, live post: an
  Anthropic-vs-OpenAI ARR flip deck set `baselineLabel: "OpenAI"` with a
  correct `baselineValue: 41.3` driving the bar's *length*, but the
  actual "$41.3B" figure never appeared anywhere on the slide — only the
  `aiValue`/`aiLabel` pair gets a rendered number, by design, since
  `DualBarChart` only ever displays one number per row). Always write
  `baselineLabel` the same way the working examples in this doc do —
  `"COPILOT ($10K)"`, not `"COPILOT"` — folding the value into the label
  string itself.

## New archetypes from the video component registry (2026-08-07)

Audit of a real posted deck flagged that every slide across two live
decks used the same handful of archetypes in the same handful of ways —
a plain text card or a giant number, nothing else. Checked whether the
video pipeline's `LIBRARY/component-registry.json` had anything usable:
most of it (kinetic captions, avatar layouts, animation primitives) is
video-only and doesn't apply to a still. But six components already live
in `src/components/paper.tsx` — the SAME file carousel already pulls
`ScribbleCircle`/`HighlightSwipe`/etc. from, already `PAPER_THEME`-styled,
zero reskinning needed — that had never been given a carousel archetype
to be reachable from a `plan.json`. Four became new full-slide
archetypes; two became new accent props on `HeadlineSlide` (same pattern
as `circleVisual`/`highlightHeadline`).

**New archetypes — add to STEP 8's beat→archetype mapping:**

- **`ArcSlide`** (wraps `ArcChart`) — "X% vs Y% vs Z% of a whole," when
  the SHAPE of a share matters more than a magnitude (that's
  `ComparisonSlide`) or there's no natural total (that's `BigStatSlide`).
  `props: { headline, segments: [{value, color, label?}], caption?,
  eyebrow, slideIndex, totalSlides, accent? }`. 1-6 segments.
- **`RankingSlide`** (wraps `RankingList`) — "top N by Y," an ORDERED
  comparison without implying motion/competition (unlike a video-only
  `RaceTrack`) and without `ListSlide`'s flat unordered bullets losing the
  ranking itself. `props: { headline, rows: [{label, value}], caption?,
  eyebrow, slideIndex, totalSlides, accent? }`. 1-6 rows (render script
  hard-caps at 6 — a taller list stops being legible in one card).
- **`TimelineSlide`** (wraps `EventTimeline`) — a SEQUENCE of discrete
  dated milestones. Nothing else in the archetype set could show
  chronology before this; everything had to flatten into `HeadlineSlide`
  prose or `ListSlide`'s unordered bullets. `props: { headline, events:
  [{date, label}], caption?, eyebrow, slideIndex, totalSlides, accent? }`.
  2-5 events (render script hard-caps — a 1080-wide horizontal timeline
  stops being legible past ~5 nodes, and 1 event isn't a sequence).
- **`ProgressSlide`** (wraps `ProgressTimeline`) — visualizes a concrete
  duration/cadence claim as a filling bar instead of stating "30 DAYS" as
  flat text. `props: { headline, totalUnits, unitLabel, caption?, eyebrow,
  slideIndex, totalSlides, accent? }`. **Read `ProgressSlide.tsx`'s own
  file comment before reaching for this one** — the bar always animates to
  100% of `totalUnits` by design (it's a video-context component; a still
  capture just settles at its finished state), so it reads as "here is the
  full duration, visualized," NOT as a stuck-below-100%-status like "14 of
  30 days, still in progress." Use it for a window/cadence being described
  as a whole, not an ongoing partial-completion status.

**New `HeadlineSlide` accents** (optional, same "use where it earns its
place" discipline as `circleVisual`/`highlightHeadline` — see
"Documentary-style visual accents" above):

- **`squiggleHeadline?: boolean`** (wraps `DoodleSquiggle`) — a wavy
  hand-drawn underline under the headline, a second emphasis voice
  alongside `highlightHeadline`'s marker swipe. Use AT MOST ONE of the two
  per slide, never both — same visual role, stacking them is clutter, not
  double emphasis.
- **`serifAccent?: string`** (wraps `SerifStamp`) — a large muted serif
  word/phrase in the headroom above the panel, REPLACING (not stacking
  with) the default auto-echoed eyebrow watermark in that same slot. Use
  when a beat-level emphasis word is punchier/more specific than the
  eyebrow tag itself (eyebrow `"MONETIZE"`, `serifAccent: "$$$"`) — omit
  to keep the default eyebrow echo.

All four new archetypes render-verified against real content before
this entry was written (see the git history around this date for the
test renders) — including one real bug caught and fixed in the same
pass: `ArcChart`'s `position` prop is NOT its visual center, it's the
flat baseline the arc bulges upward from, and the first version of
`ArcSlide.tsx` treated it as a centered block, overlapping a 2-line
headline with the top of the chart. Fixed by tracking the space needed
above vs. below that point separately instead of a single symmetric
block height — see `ArcSlide.tsx`'s own comment. **Lesson for any future
archetype wrapping an existing component**: check whether the wrapped
component's `position` prop is genuinely its visual center before
assuming symmetric layout math — several of `paper.tsx`'s components
(anything built around a baseline, like a chart's ground line) are not.

## Headline rule (2026-07-20)

**Headline text (in `HeadlineSlide`, `VisualHeadlineSlide`, `ListSlide`,
`ComparisonSlide`) must be a short, punchy phrase — not a full sentence
lifted verbatim from the source post.** Target ≤40 characters, ~65 is the
practical ceiling before it has to wrap to 2+ lines and shrink. This is a
content-authoring rule, not just a font-size one: when writing a slide's
`plan.json`, trim the beat down to its core claim before putting it in the
`headline` field — put supporting detail in `body` (smaller, secondary
text) instead of cramming it all into the headline.

Why this is a rule and not just a size tweak: the font-size functions
(`headlineFontSize` in `HeadlineSlide.tsx` / `VisualHeadlineSlide.tsx`)
step *down* as text gets longer so long headlines don't overflow, but
that's a safety net, not the goal — a shrunk-to-fit 40px headline reads
worse than a real 72px one. Current size tables (assume the length rule
above is followed, so the ≤40-char case is the common one):

| headline length | `HeadlineSlide` | `VisualHeadlineSlide` (visual eats space above it) |
|---|---|---|
| ≤ 40 chars | 72px | 58px |
| 41–65 chars | 58px | 46px |
| > 65 chars (should be rare) | 46px | 36px |

`ListSlide`/`ComparisonSlide` headlines are a fixed 50px (their headlines
are already short by nature — a section label / claim, not the full
beat) — list item body text is 32px. `HeadlineSlide`/`VisualHeadlineSlide`
body/support text is 40px/34px respectively, full-strength `PAPER_THEME.text`
(see Legibility section above) — no longer a `muted` afterthought.

## Sourcing process (do not skip steps)

Per `docs/ASSET_SOURCING.md`:

1. **People & logos**: Wikimedia Commons first (search via the Commons API,
   don't guess file URLs), then official press kit. **For AI/dev-tool/lab
   logos not on Wikimedia** (Moonshot/Kimi, OpenRouter, Cursor, Windsurf,
   xAI, Zhipu/GLM, MiniMax, and similar — confirmed working 2026-07-20):
   fetch `https://unpkg.com/@lobehub/icons-static-svg@latest/icons/<name>.svg`
   (MIT-licensed icon set; the marks themselves remain their owners'
   trademarks, same caveat as Wikimedia logos). Verify the response
   actually starts with `<svg` — a 404 can return an HTML error body that
   silently renders as a broken image. Only after Wikimedia AND lobehub
   both fail: skip the photo/logo and use a text/name card instead — never
   fabricate a face or logo. (Caught 2026-07-20: a run gave up on
   Moonshot/Kimi's logo after Wikimedia alone came up empty, even though
   lobehub has had a working Kimi icon the whole time — don't stop at
   step 1.)
2. **Always preview the actual downloaded image before using it** —
   filenames and search relevance are not evidence of content. Caught
   twice already: a "Sundar Pichai (cropped)" file whose EXIF mentioned a
   second person (turned out fine, but had to check), and generic stock
   searches ("smartphone app icons", "courtroom gavel") returning
   near-100%-irrelevant results across 20+ candidates.
3. **People photos need `cutout-sticker.py` processing** before use with
   `CutoutPhoto` (silhouette + torn-white-border cutout, not a rectangular
   photo box — reads as collage, not "pasted screenshot"). Run via:
   `python3 scripts/cutout-sticker.py <in.jpg> <out.png>`
   (needs `rembg`/`PIL`/`numpy`, downloads a ~170MB model on first run).
4. **Generic stock B-roll (Pexels)** doesn't need the same real-vs-fabricated
   check, but does need a tone/appropriateness check — avoid staged clichés,
   prefer literal/abstract shots. Fetch several candidates
   (`scripts/carousel-fetch-candidates.py <query> <out_dir> [count]`) and
   preview all of them before picking one; expect a meaningful fraction of
   queries to return nothing usable.
5. Sourced assets live in `public/logos/` and `public/people/` — shared
   across video and carousel work; check there before re-fetching an
   entity that's already been sourced by either pipeline.
6. **A logo badge pinned onto a person photo must always get a white
   sticker-chip circle backing (`LogoBadge` in
   `src/carousel/VisualHeadlineSlide.tsx`), never a bare `LogoMark`.**
   Caught: a black Apple mark placed bare on Tim Cook's navy jacket went
   nearly invisible — no contrast guarantee against an unpredictable
   photo background. This is deliberately different from `paper.tsx`'s
   own guidance that logos/photos on the *clean paper background* skip
   the card (that's still correct there for a logo standing alone — see
   `LogoCard` above, which still gives it a card for scale/visibility
   reasons, just not for the same contrast reason); `LogoBadge`'s card is
   specifically about contrast against an unknown photo backdrop.

## Instagram cross-posting (2026-07-27)

Every carousel this pipeline renders now also gets posted to Instagram as
a real swipeable image carousel, same 4x/day cadence as LinkedIn, same
caption text (reused verbatim, not written separately — see
`scripts/publish-carousel-instagram.sh` usage in the cron prompt's step
12b). This is a fully SEPARATE channel from the video-clip pipeline's
Instagram Reels posting ([[project_publish_pipeline]] / `publish-clip.sh`)
— that one posts rendered `.mp4` clips as Reels via the "Clip Lane
Publisher" n8n workflow; this one posts the carousel's rendered
`slide-N.png` files (already produced before PDF assembly, no extra
render step) via a new **"IG Carousel Publisher"** n8n workflow
(id `c9a40293-0af5-4dcf-be83-2c5e13eca225`, webhook path
`ig-carousel-publish`). Both share the same "Meta Graph API Token"
credential, but are otherwise independent — a failure in one never
affects the other.

**Image hosting: Cloudflare R2, not a tunnel (as of 2026-07-27, second
pass).** The first version of this integration hosted images via a local
static file server + Cloudflare quick-tunnel, same as the video
pipeline. That proved too unreliable for a 4x/day unattended cron job —
the tunnel changes hostname every restart, dies/flaps unpredictably, and
a fresh restart sometimes needed 60+ seconds (or a second full restart)
before Cloudflare's edge actually routed to it, all confirmed live while
debugging real failures. Migrated to uploading each slide straight to a
Cloudflare R2 bucket (`carousel-images`, S3-compatible API, public via
its R2.dev URL) instead — once uploaded, a file is served by
Cloudflare's normal infrastructure, not this laptop's tunnel, so it's
reachable even if the laptop later goes offline. R2's free tier (10GB
storage, 1M writes/10M reads per month, zero egress fees) comfortably
covers this usage (~28 small images/day). Credentials live in `.env`
(`R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET`,
`R2_ENDPOINT`, `R2_PUBLIC_URL`) — never hardcode these elsewhere.
The video pipeline's Reels branch (`publish-clip.sh`) still uses the
tunnel — not migrated, out of scope for this change.

**Key implementation notes** (all caught building/testing this
2026-07-25/26/27, don't re-derive from scratch):
- Instagram's carousel endpoints are on **`graph.instagram.com`**, not
  `graph.facebook.com` — same host mistake the original video pipeline
  already made once (documented in [[project_publish_pipeline]]), made
  again independently while building this before checking that memory.
  Check existing working workflows first next time.
- The webhook responds immediately (`n8n` `responseMode: onReceived`) —
  it does NOT wait for the real Instagram publish to finish. Rather than
  change that (requires a full n8n restart, briefly taking down every
  other active workflow), `publish-carousel-instagram.sh` polls n8n's
  own event log file for the real terminal success/failure after firing,
  filtered to strictly-after the fire time (an earlier draft of this
  polling logic had a timestamp-comparison bug that would have kept
  matching a stale PREVIOUS run's result forever — verified fixed
  against both a real historical success and a "nothing yet" case before
  trusting it). A separate bug in this same check once misreported a
  REAL success as a failure — the grep pattern expected
  `"eventName":"n8n.workflow.success"` (no space) but Python's
  `json.dumps` default output has a space after the colon. Fixed with
  `json.dumps(..., separators=(",", ":"))` for compact, unambiguous
  output; confirmed against a real execution (963) that genuinely
  succeeded but which this script told the caller had failed, pre-fix.
- Caption/content: reused verbatim from the LinkedIn post text, by
  explicit user decision (2026-07-26) — not a separate Instagram-voiced
  rewrite. Revisit if engagement data ever suggests otherwise.
- **R2.dev's public URL blocks Python's default `urllib` User-Agent as
  bot protection** — the exact same failure class already documented in
  this file for Pexels (a 403, not a real reachability problem). The
  upload-then-verify step now sends `User-Agent: Mozilla/5.0` on its
  verification fetch. Separately confirmed (via a real small test post,
  2026-07-27) that Meta's OWN Graph API fetcher is NOT blocked the same
  way — it successfully fetches R2-hosted image_urls with no special
  handling needed on the R2 side.
- python.org's macOS Python build doesn't always trust the system CA
  store — `urllib.request.urlopen()` failed every attempt with
  `CERTIFICATE_VERIFY_FAILED` against a URL that `curl` fetched fine.
  Fixed by building an explicit `ssl.create_default_context(cafile=
  certifi.where())` rather than relying on the default context.

**Historical, tunnel-specific bugs (superseded by the R2 migration
above, kept for context in case the video pipeline's still-tunnel-based
Reels branch hits the same class of issue):**
- A dead/flapping Cloudflare tunnel surfaced as a confusing Meta API
  error — `"Only photo or video can be accepted as media type."` — not
  an obvious connection failure.
- The single most disruptive tunnel-era bug: the static file server's
  root IS the `out/` dir itself, so a URL had to be
  `<tunnel>/<slot>/slide-N.png` — but the natural calling convention
  (matching every other pipeline reference to a render dir) is
  `out/<slot>`. Passing that form literally built URLs like
  `.../out/2026-07-27.../slide-1.png` — a real 404 — which the
  tunnel-liveness check misread as "the tunnel is dead," tore down a
  perfectly fine tunnel, and retried in an escalating loop that could
  never succeed. A live cron run hit exactly this and reported it as
  "Cloudflare quick-tunnel unreachable — network isolation," a
  plausible-sounding but WRONG diagnosis. **Lesson, still generally
  useful**: before trusting a "tunnel/connection is dead" diagnosis from
  any log/report, check whether the actual HTTP status was
  000/connection-refused (real death) or 404 (reachable, wrong path) —
  they look similar in a quick glance but have completely different
  fixes.

## Known gotchas

- **n8n (required for the Instagram cross-post leg — the "IG Carousel
  Publisher" workflow) must run under Node 24, not this machine's
  default `node` (v26.7.0).** Went down silently 2026-08-18, stayed
  down through 2026-08-20 with every LinkedIn run logging `IG Status:
  FAILED (n8n not reachable)` — OpenClaw/the cron job itself was never
  the problem, it kept posting LinkedIn text/carousels the whole time
  per its own failure-isolation design. Root cause: n8n's native
  dependency `isolated-vm` (sandboxed Code-node execution) has no
  prebuilt binary for Node 26's ABI and fails to compile from source
  against that Node's V8 API (several methods its C++ calls —
  `PropertyCallbackInfo::This()`, `v8::Object::GetIsolate()`, etc. —
  were removed/renamed). A plain `npx n8n start` also re-downloads the
  entire package fresh every single invocation in this environment
  (doesn't cache), which is slow and occasionally left a corrupted
  partial install that broke the next attempt too (`ENOTEMPTY` on
  cleanup) — don't debug from an `npx` invocation, it hides the real
  error inconsistently. **Fixed properly**: n8n now lives standalone at
  `~/n8n-data/n8n-install-node24` (installed with Node 24, where
  `isolated-vm` has a matching prebuild — no compilation needed at all)
  and runs as a real persistent service via `launchd`
  (`~/Library/LaunchAgents/com.cliplane.n8n.plist` →
  `scripts/n8n-start.sh`, `RunAtLoad` + `KeepAlive` so it survives a
  crash or a reboot on its own). If n8n needs to be reinstalled for any
  reason, reinstall under Node 24
  (`/opt/homebrew/Cellar/node@24/24.19.0/bin`) — check `brew list
  --versions node@24` still shows it installed first, since a
  `brew upgrade`/cleanup could remove that keg.

- **`BigStatSlide`/`ListSlide` fields omitted from a plan.json don't
  fail loudly — they silently render `carousel-index.tsx`'s literal
  defaultProps, which look like real content, not an obvious error.**
  `bigStatDefaults` is `{value: 480, label: "EXAMPLE UNIT"}` — a
  plausible-looking fake stat card, not a blank/zero that would tip
  off a reviewer. Caught 2026-07-27 on a real live post: a plan.json
  omitted `value`/`label` for a `BigStatSlide`, and "480 EXAMPLE UNIT"
  went out looking like a real number. The same run's `ListSlide` had
  3 items present (so it didn't fall back to the 2-item "First point"/
  "Second point" default either) but each item's `text` was empty,
  rendering 3 bare bullet markers with nothing next to them.
  `carousel-render-deck.js` now hard-validates both: `BigStatSlide`
  requires a numeric `value` and non-empty `label`; `ListSlide` requires
  every item's `text` (bullets) or `label`+`value` (facts) to be a
  non-empty string, or the script exits before rendering anything.
- **`VisualHeadlineSlide`'s `logos`/`people` items MUST include real
  numeric `width`/`height` (logos) or `aspect` (people) — never just
  `{src, name}`.** `LogoCard`'s sizing is `Math.max(minSize, Math.max(logoWidth,
  logoHeight) * 2.4)`, and `Math.max(x, undefined)` is `NaN` — a missing
  dimension doesn't fall back to a sane default, it collapses the whole
  white sticker card to zero-size and leaves a bare, tiny, unstyled image
  floating at its raw pixel size (caught 2026-07-24, live post: a
  DeepSeek logo rendered as a near-invisible speck because the plan.json
  passed `{"src": "logos/deepseek.svg", "name": "DeepSeek"}` instead of
  `{"src": "logos/deepseek.svg", "width": 140, "height": 140}`).
  `carousel-render-deck.js` now hard-validates this — every `logos` item
  needs a positive-number `width` AND `height`, every `people` item needs
  a `photoSrc` string and a positive-number `aspect`, or the script exits
  before rendering anything (same treatment as the `slideIndex` and
  `visual.kind` validations already in place).
- **Any genuinely proportional font-size formula (e.g. `rowHeight * 0.18`)
  needs a hard floor, not just a sensible-looking multiplier.** A caller
  passing an unusually small dimension can shrink text below legibility —
  user feedback, 2026-07-24: "we have this text size issue a lot, take
  the minimum text size as 10px, no smaller than that." `MIN_FONT_SIZE = 10`
  is defined once in `paper.tsx` and wrapped around `DualBarChart`'s three
  row-label sizes, `ProgressTimeline`'s fill label, and `CountUp`'s label
  — the handful of genuinely parametric font sizes in the file. Most
  other font sizes are fixed pixel constants comfortably above 10px and
  don't need this treatment.
- **`HighlightSwipe`/`HighlightBox` must NOT be passed a slide's
  `accentColor` (red/blue) as their `color` prop.** At the swipe's own
  opacity, an accent color washes out as pink/lilac instead of reading as
  a real highlighter mark (caught 2026-07-24, live post). Both components
  now default to real highlighter yellow (`HIGHLIGHTER_YELLOW = "#FCE03B"`,
  the actual Vox reference material's marker color) when no `color` is
  passed — leave `color` unset for the marker look; only pass a color
  explicitly for a deliberately different effect.
- **`ComparisonSlide`/`DualBarChart`'s `unit` prop is prefix-aware ONLY
  for `$`/`€`/`£`/`¥`.** Pass `unit: "$B"` (not `"B"` with a `$` baked
  into `aiLabel` some other way) to get `$10B` — any other leading
  symbol renders as a plain suffix (`10xyz`), so don't invent a new
  currency-like prefix convention without extending `formatUnitValue` in
  `paper.tsx` first.
- Pexels blocks the default Python `urllib` User-Agent (403) — always set
  `User-Agent: Mozilla/5.0` on requests.
- Remotion's `--props` CLI flag merges with a composition's `defaultProps`
  rather than replacing them — omitted fields silently inherit the
  default. Pass every field explicitly per render.
- Any absolutely-positioned paper.tsx component (`TornLabel`, `CountUp`,
  `IconGrid`, etc.) positions in canvas-absolute coordinates, not relative
  to its JSX parent — nesting one inside a `PaperPanel` does NOT clip or
  offset it to that panel's box. **Exception, caught building
  `showJumpArrow` (2026-07-25):** `ArrowDoodle`'s own SVG is
  `position:absolute; inset:0`, so it fills whatever its *nearest
  positioned ancestor* is — if you nest it inside another
  `position:absolute` container div (as `DualBarChart` does), its `from`/
  `to` points become relative to THAT container's box, not the true
  canvas origin. Check each component's actual render tree before
  assuming "canvas-absolute" applies uniformly.
- Visual elements (photos/logos/illustrations) must keep their top edge
  below `VISUAL_TOP` (~y 190) or they'll overlap the eyebrow/index chips
  in the top corners.
- `DualBarChart`'s `showJumpArrow` originally tried to trace directly from
  the baseline bar's tip to the ai bar's tip, tuning the curve's bow
  direction/size to dodge `baselineLabel`'s text. **This doesn't work in
  general — the label sits at the exact same height immediately right of
  the bar, so any smooth curve toward the (further right, lower) ai-bar
  endpoint is mathematically forced to cross the label's y-band somewhere
  in its x-range,** and for baseline/ai values that are close together
  (leaving little horizontal room to route around a long label) even
  moving the start point past an estimated label width can overshoot
  past the target entirely (caught 2026-07-25 across several iterations
  on a real Anthropic-vs-OpenAI post, after the `baselineLabel` content
  fix above made labels longer and the old dodge-via-curve fix from
  earlier the same day stopped working). **Fixed properly**: both
  endpoints now sit at the same fixed y just below row0's own bottom edge
  (`rowHeight + 40` — the extra margin matters, `rowHeight + 16` still
  visually touched `aiLabel`'s text since actual rendered content runs
  taller than the nominal `rowHeight` parameter), with the arc bowing
  further down into that genuinely empty margin. Reads as an under-arc
  connecting the two bars instead of a diagonal through them — immune to
  either label's length. Relatedly: **`ArrowDoodle`'s wrapping `<svg>`
  defaults to `overflow: hidden`** (the CSS/SVG spec default for the
  outermost `svg` element, unlike ordinary elements) — moving the arrow's
  points below `DualBarChart`'s row-sized wrapper div silently clipped it
  to invisible until the wrapper's own height was extended to cover the
  arrow's full extent whenever `showJumpArrow` is set.
- `skills/public/linkedin-manager`'s `post`/`post-carousel` commands'
  `-c/--content` flag is a raw CLI argument — if the calling shell command
  double-quotes it, `$` in the content (e.g. "$40B") gets interpreted as
  shell variable expansion and silently disappears from the posted text
  (caught 2026-07-25, live). Use `--content-file <path>` instead for
  anything sourced from an agent/script: write the post text to a file
  first, pass the file path, zero shell-interpolation risk regardless of
  `$`, backticks, or quotes in the content.
- Headline text length varies a lot per post — always size font and
  container height dynamically off the actual string length, never assume
  a fixed number of lines. But don't rely on this alone for readability —
  see the Headline rule above; the real fix is writing shorter headlines,
  not just shrinking longer ones to fit.
- A fresh `remotion` bundle copies this repo's full `public/` dir
  (~1.9GB as of 2026-07-20) even for a carousel-only still render — this
  is the real cost of consolidation (the standalone project's `public/`
  was carousel-assets-only, tiny by comparison). Subsequent renders in
  the same process reuse the cached bundle and are fast; only the first
  render of a session pays this cost.

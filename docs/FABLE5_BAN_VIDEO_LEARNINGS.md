# Fable 5 Ban Video — Session Learnings

## What got made

`src/fable5-ban-blueprint.tsx` — "the secret behind the worldwide ban,"
an insider-reveal video on the real US Dept of Commerce export-control
shutdown of Anthropic's Fable 5 (June 12 – July 1, 2026), triggered by an
Amazon-discovered jailbreak. 95s, 11 segments, avatar in exactly 3 places
(hook split, shutdown reaction pip, closing full-bleed) — everything else
graphics-only, evidence-board/document-driven.

## The user's actual asks, in order

1. Pick a viral-level tech/AI topic for the channel — from first
   principles, not a menu of headlines. Researched real, fresh news
   (web search) rather than guessing; picked the Fable 5 ban over two
   other real candidates (UN AI governance commission, China/US AI race)
   because it had the strongest curiosity-gap + stakes + real named
   entities + fresh-but-already-resolved timing.
2. Reframe the hook as an "insider secret / hidden truth" reveal, not a
   chronological news readout — because the story was already resolved
   by the time this was made, "breaking news" framing reads stale;
   "here's what they didn't tell you" doesn't.
3. Make the evidence concrete and visual, not asserted: real photos of
   the real people/places involved, connected the way an investigator
   would connect evidence — specifically "polaroid + dotted arrow
   between two photos" as the explicit reference for one beat, then
   generalized to a whole visual motif for the video.
4. Use the component library's existing quality bar (FlowScene cited by
   name) as the target for build quality on anything new.

## New components (built for this video, now in the library)

- **`EvidencePhoto` / `EvidenceLink`** (`src/components/evidence-board.tsx`,
  new file) — corkboard-pinned photos joined by an animated dashed
  string with a traveling pulse and arrowhead; supports branching
  one-to-many links via the `bow` prop. This is the direct implementation
  of the user's literal example ("Amazon CEO polaroid → dotted arrow →
  White House polaroid").
- **`SealStamp`** (`src/components/editfx.tsx`) — DateStamp's rubber-stamp
  slam physicality reshaped as a circular government seal with a flag
  badge, for "an authority officially stamped this" beats.

## Real bugs caught and fixed

- **Queue's belt width/height were swapped for vertical direction**
  (unrelated Phase-2 library work earlier in the session) — a 4-item
  vertical queue only showed 2 items because the container ended up
  wide-and-short instead of narrow-and-tall. Caught by rendering the
  gallery demo and looking at the actual frame, not by reading the code.
- **Disk full killed the first render at frame 257** — `df -h` showed
  211MB free out of 228GB. Not a content bug. Freed ~17GB via
  `npm cache clean`, `pip cache purge`, clearing `~/.cache` and
  `~/Library/Caches` (all safe, regenerable) after confirming with the
  user which cleanup scope they wanted.
- **Stale `HEYGEN_AVATAR_ID`** — exactly the failure mode
  `docs/PRODUCTION_WORKFLOW.md` already warned about. Verified via
  `GET /v2/avatar_group.list` → `.../avatars`, visually confirmed the
  new id's `preview_image_url` was really the same person/look
  ("Smiling man at recording desk") before updating `.env`.
- **Near-miss: almost "fixed" a real logo into a wrong one.** Anthropic's
  actual wordmark draws its "I" as a slanted parallelogram — at the small
  render size this looked exactly like a rendering bug ("ANTHROP\C").
  Started hand-correcting the SVG path before the user supplied a real
  screenshot of the actual logo confirming the slant is genuine brand
  design. Reverted immediately. Full writeup in `docs/ASSET_SOURCING.md`
  ("Never hand-edit a sourced logo without a real reference to check
  against") — this is now a durable rule, not a one-off.

## Round 2 — "it's a slideshow with voiceover," not the visuals themselves

The first cut technically had no bugs but felt thin: several beats were
one static graphic held for 5-7s with a voiceover on top. Direct feedback
(with a screenshot) plus a new avatar upload drove this pass:

- **New HeyGen avatar mid-project.** User retrained/re-uploaded their
  avatar (new "bookshelf" look, motion-trained this time, not a
  photo-look). `HEYGEN_AVATAR_ID` had to be looked up fresh again — same
  drill as before (`avatar_group.list` -> `.../avatars`, confirm the
  preview image is really the right person before writing `.env`). This
  time `--fit contain` was correct (the avatar_list entry has an
  `avatar_id` field, not `id` — that's the heuristic for "real trained
  avatar" vs "photo-look" per `heygen-generate.sh`'s own doc comment).
  All three layouts (split/pip/full-bleed) worked with their **default**
  focusY on this look — recorded in `avatar-layout.tsx`.
- **`RedactedReveal`'s censor bars were genuinely unreadable** — solid
  `#000000` on this pipeline's near-black backgrounds (#0a0a0a-#1A1A1A)
  has almost no contrast; a real render showed three barely-visible
  rectangles, not a redaction effect. Fixed at the component level (a
  visible border + inset highlight + accent line) since it's used in 3
  other videos and the bug would exist in all of them, not just this one.
- **"Just a logo on a flat/dimmed background" was the actual complaint**,
  called out on three different beats (hook, launch, discovery). The fix
  wasn't more logos — it was: (1) real Pexels footage matched to what's
  being said (a confused-expression close-up for "nobody knows the real
  reason," real coding-desk footage for "researchers found," an abstract
  tech visual for the launch beat — sourced with multiple candidates
  downloaded and frame-previewed, rejecting a staged-fake-hacker-UI clip
  and an angry-face clip that were the wrong tone), and (2) actually using
  the component library instead of one `ElevatedImage` per beat — a
  `Timeline` repurposed as a model-generation ladder (Claude 3 -> Claude 4
  -> Fable 5, real names, no fabricated benchmark numbers) gave "most
  capable model ever" a real visual referent instead of just asserting it.
- **The "every 3-4 seconds something moves" rule is a real audit, not a
  vibe.** Went beat by beat checking for static stretches longer than
  ~4-5s with nothing new entering frame; found two (SEG04's second half,
  SEG08's tail) that had zero background motion at all and added dimmed
  B-roll to both rather than more foreground elements — background motion
  alone is enough to break the "slideshow" feeling.
- **`StampFlash` chip mode's text position is hardcoded (`top: 300`), not
  a prop.** New chips have to be planned around that fixed y, not placed
  wherever feels natural — caught by nearly stacking a new chip directly
  on top of a `DateStamp` at first draft.

## Round 3 — durations were padded far past what visual beats needed, and
## sparse beats needed real diagram/history/photo treatments, not more chips

Direct feedback with 5 screenshots, all substantive:

- **Every segment's audio ended well before its `Sequence` did** (padding
  of +40 to +90 frames per beat, added so trailing visual elements had
  room to land) — that gap is a felt silence-then-cut before every next
  scene. Fixed by recomputing every `D.sNN` tight against real audio
  duration (+~6f buffer only) and re-timing every visual beat to fit
  inside the tighter window instead of assuming slack. Verified with
  `ffmpeg ... -af volumedetect` on narrow windows straddling each segment
  boundary — consistent levels across the cut, no dead air.
- **A bare `<Sequence>` nested inside a normal-flow layout div silently
  breaks stacking.** `<Sequence>` absolutely-positions its content
  relative to the nearest positioned ancestor - fine as a full-screen
  time-window, but used to "fade in a later line inside a card" it made
  that line render on top of the earlier lines instead of below them.
  Real bug, caught on a real render (a screenshot showed "REST OF WORLD"
  and "OWN STAFF INCLUDED" overlapping). Fixed with a small `FadeIn`
  helper (plain frame-driven opacity div, no `Sequence`) for exactly this
  case - "delayed reveal within flowing content."
- **New avatar upload, second time this project.** Same drill: the
  avatar_group listing changes, has to be re-fetched and the
  preview_image visually confirmed before writing a new id to `.env`.
  This one was motion-trained ("bookshelf" look) and needed `--fit
  contain`, not `--fit cover` - use the avatar_list entry's field name
  (`avatar_id` vs `id`) to tell which mode a look needs, per
  `heygen-generate.sh`'s own doc comment.
- **Reused existing library components for genuinely different jobs
  instead of building bespoke one-offs**: `FlowScene` (built for system
  diagrams) modeled "multiple testers hitting one model, one blocked" -
  its `blocked:true` packet-burst feature was built for exactly this and
  had never been used outside gallery demos. `Timeline` (built for dated
  milestones) modeled a model-generation lineage AND a company-history
  arc in two different segments just by changing the data. Neither
  needed new component code - the direct instruction was "look at what
  the library already has," and it already had the right shapes.
- **One deliberately new one-off: `ComicReaction`** (speech bubble +
  thumbs-up over a stylized bot avatar) for a tone beat that didn't fit
  any existing component - built inline in the blueprint, not registered
  as a library component, since it's tied to this specific joke rather
  than a reusable shape.
- **Bigger real photos + a real logo next to each, stacked vertically
  instead of side-by-side** used the portrait canvas far better than two
  small cards with dead space below them - a direct instruction, and a
  good general lesson: this canvas is tall, evidence beats should default
  to vertical flow unless there's a specific reason for side-by-side.

## Round 4 — three separate beats really were one shot, just not built that way

Direct feedback with 3 screenshots: the history timeline, the "Ordered"
seal stamp, and the US-vs-rest-of-world split were three different
components across two segments telling what is actually one continuous
idea (history builds up, then the ban forks the world into two groups).
The ask was explicit: merge them, go top-to-bottom instead of left-to-
right, and build a real component for it rather than faking the merge
with careful positioning.

- **Built `BranchingTimeline`** (`src/components/gallery-media.tsx`): a
  vertical trunk of dated milestones that forks into two diagonal
  branches, each ending at its own outcome card. This fully replaced the
  standalone seal-stamp beat - the fork's emphasized last milestone
  ("Jun 12 · Government orders shutdown") carries that fact now, so a
  separate graphic for the same date was redundant, not additive.
- **The real trick for continuity across an audio cut**: call the same
  component twice with identical `milestones`/`width`/`trunkHeight`/
  `position` in both of the adjacent segments - once with the trunk
  animating in (segment A), once with `instant` (trunk already-settled,
  zero re-animation) plus `left`/`right` to animate just the fork
  (segment B). Same geometry both times = reads as one uncut shot across
  the cut, even though it's genuinely two separate Sequences with two
  separate audio files.
- **Real bug caught on render, not on read**: centering the dot+label row
  as one flex unit on the trunk's x-coordinate put the label text
  directly on top of the vertical line instead of beside it - looked fine
  in the code, wrong on the actual frame. Fixed by positioning the dot
  and its label as two independent absolutely-positioned elements instead
  of one centered row. Lesson holding up across this whole project: for
  anything with precise alignment against a line/edge, check a real
  rendered frame before calling it done - centering math that looks
  reasonable on paper doesn't always land where the read implies.

## Process notes

- Full Brief → Script → Shot Plan → Generate → Build → Verify pipeline,
  in order, with the script explicitly approved (in two rounds — the
  reframe to "insider secret") before any paid generation.
- Real per-word Cartesia timestamps were read directly from each
  segment's `.json` and used to time every visual beat (seal slams on
  "banned," evidence-links draw as each country is named, TallyBoard
  slots land on "classifiers"/"usage"/"bounty") — not eyeballed.
- Asset sourcing was delegated to a background research agent
  (self-contained, read-only work — a good fit per the workflow doc's
  delegation guidance) and then spot-verified personally (opened the
  actual downloaded photos, not just trusted the agent's manifest) before
  wiring anything into the blueprint.

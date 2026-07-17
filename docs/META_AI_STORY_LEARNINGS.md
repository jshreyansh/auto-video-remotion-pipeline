# Meta AI Story Video — Project Retrospective

"Meta's AI Agent Reality Check" (`src/meta-ai-story-blueprint.tsx`) is
finished and ready to post. This is a record of what it took to get there —
the specific arc of *this* video, not the general process (that's
`docs/PRODUCTION_WORKFLOW.md`, which now bakes in the reusable lessons
below). See `docs/STRIX_VIDEO_LEARNINGS.md` for the same kind of record on
the previous video.

## The arc, roughly

1. **Sourcing + build**: real Zuckerberg portrait, Meta logos, HQ photo,
   and a real article screenshot (the user's original source link was
   blocked to both WebFetch and browser navigation by safety restrictions,
   so this confirmed the same underlying Reuters wire story via several
   accessible outlets instead). Script drafted and confirmed before any
   paid generation. Built with HeyGen avatar in exactly 3 places (start,
   the admission/quote, the close) as directed.
2. **First fixes round**: numerals instead of spelled-out numbers in the
   script (a reversal of this project's earlier convention), creative
   component use (`PolaroidFrame`, `StampFlash`), a new `Timeline`
   component for the "here's the actual chronology" beat. Also: HeyGen's
   avatar ID had gone stale since the last session and had to be
   rediscovered via the API.
3. **Detail-fix round**: dollar values added to a bar chart that had been
   showing bare bars, an explicit hook-stamp rewrite, a zoom crop fixed
   after it cropped off the exact number ("$145B") the narration was
   saying at that moment, real "who got hired" evidence added (Alexandr
   Wang, Daniel Gross — both real, verified), a cramped chart-heavy beat
   rebuilt to actually use its space, and a CTA card fixed after its own
   entrance animation left the screen looking blank for the first couple
   of seconds.
4. **Evidence-placement correction** (the big one): a real 2021-vs-2026
   article comparison (Facebook's rename to Meta/"the metaverse" next to
   the current AI agents story — the same company making a huge promise
   twice) had been placed at the "here's the timeline" beat. It actually
   belonged three beats later, at the "we've heard this before" callback
   — moving it there made a skeptical assertion into a documented pattern.
   The `Timeline` component itself was also judged not good enough to
   reuse in its old form and was rebuilt at the component level (bigger,
   in a bordered container, with a header) rather than patched inline.
5. **Layout-shape correction**: the two article screenshots, once
   correctly placed, were still squeezed side-by-side into a short strip
   and unreadable. Fixed by adding a `direction` ("row"/"column") prop to
   `SplitScreen` and rebalancing the avatar split from 32/68 to 50/50 —
   the evidence needed real space, not a strip alongside a full-height
   avatar.
6. **Closing-card redesign**: the community-join buttons went from
   side-by-side colored pills to a vertical stack with a uniform bar
   background and bigger icon badges (built directly off a reference
   image), then the whole card was scaled up again after review — a
   component that's the only thing on screen in portrait mode needs to
   use much more of the canvas than one sharing space with other elements.

## What actually made the video better, ranked by impact

1. **Evidence-to-beat mapping.** The single biggest rework in this project
   was realizing that *where* real evidence sits matters as much as
   *whether* it exists. Good evidence at the wrong beat reads as
   disconnected; the same evidence at the beat it actually supports lands
   as proof.
2. **Sizing components for how much of the canvas they actually own.** A
   component sharing space with an avatar or other elements can stay
   modest. A component that's the *only* thing on screen (a solo chart, a
   closing CTA) needs to be sized like it — this came up three separate
   times (the bar chart beat, the article comparison, the CTA card)
   before it became a standing rule rather than a one-off fix.
3. **Data-bearing charts need the actual numbers on them.** A bar chart
   that visually compares two real dollar figures but never displays
   either figure looks finished and communicates nothing beyond "one bar
   is bigger."
4. **Verifying a zoom/crop actually keeps the referenced content in
   frame**, not just eyeballing whether the rect "looks about right" — a
   real number the narration was actively saying got cropped off by a
   reasonable-looking zoom before this became a checked step.
5. **Matching comparison layout to content shape.** Two portrait
   screenshots don't fit a landscape side-by-side layout — the fix wasn't
   a one-off resize, it was adding a real `direction` option to the shared
   component so this choice is deliberate every time, not assumed.

## Working with this feedback style

Same dense, single-message, multi-fix feedback pattern as the previous
project, plus a few things specific to this round:

- **A correction about *placement*, not just execution, is still a real
  bug report.** "These articles are wrong at this point" wasn't about
  quality — the component and the asset were both fine, the beat they
  were attached to was wrong. Treat structural/placement feedback with
  the same weight as a visual-quality complaint, not as a smaller ask.
- **When told a component "should never be used again in this form,"
  that's a component-level mandate, not a one-render patch.** The
  `Timeline` redesign and the `CommunityOutro` redesign were both fixed
  in the shared component file precisely because the feedback was framed
  that way — check whether feedback is about *this instance* or *the
  component itself* before deciding where the fix belongs.
- **A reference image is a literal spec, not a mood board.** When the
  user supplies a screenshot of a different UI ("take inspiration from
  this"), the expectation is a close structural match (stacked rows,
  badge-left/label-right, uniform background) — not a loose gesture at
  the same vibe.
- **"Too much empty space" is a real, specific complaint in portrait
  mode**, distinct from "make the text bigger." It's about how much of
  the 1080×1920 canvas a solo component actually occupies, and it came up
  more than once — worth checking proactively on any beat where nothing
  else shares the screen.

## Where the durable lessons actually live now

This file is the story. The reusable rules are in:
- `docs/PRODUCTION_WORKFLOW.md` — evidence-to-beat mapping as an explicit
  Shot Plan step, the HeyGen avatar ID staleness check, numerals-not-
  spelled-out narration, and four new Director Pass quality-bar items
  (solo-component sizing, avatar split ratio vs. content weight,
  data-bearing chart labels, comparison-layout orientation, zoom-crop
  verification).
- `LIBRARY/component-registry.json` — updated `Timeline`, `SplitScreen`,
  `BarChart`, `CommunityOutro`, `PolaroidFrame`, and `LowerThird` entries
  describing what changed and why.
- `README.md` — unchanged this round; already points to the above as the
  actual process, ahead of the legacy slide-video instructions.

If a future video re-discovers any of the above the hard way, that's a
signal this file (or the docs it points to) needs to be read first, not
that the lesson needs re-learning.

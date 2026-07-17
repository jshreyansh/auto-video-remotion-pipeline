# Strix Video — Project Retrospective

The Strix video (`src/strix-blueprint.tsx`, brand identity "The Missing
Context") is finished and ready to post. This is a record of what it took
to get there — not the general process (that's `docs/PRODUCTION_WORKFLOW.md`,
which now bakes in the reusable lessons below), but the specific arc of
*this* video: what broke, what got better, and in what order.

## The arc, roughly

1. **First pass**: avatar segments + graphics-only segments, built against
   the component library, real screenshots for the exploit/repo beats.
2. **Component-quality round**: `ComparisonChart`, `TallyBoard`, and `Pool`
   all shipped in a "technically correct but thin" state — two bare cards,
   a row of chips, a flat row of tiles — and needed a real content/detail
   pass before they read as finished graphics rather than wireframes.
3. **Screenshot-embedding bug round**: `BrowserWindow`/`TerminalWindow`
   zoom-pan had a real formula bug (using the source image's natural
   width instead of the actual container's rendered width), causing visible
   gaps/uneven crops. Root-caused and fixed at the component level, not
   patched per call site.
4. **CTA round**: the ending had dead air during a key line, generic
   WhatsApp/Discord buttons, and later got a full "designer" pass —
   real logos, corner-bracket brand motif, layered photo ring.
5. **Audio-cutoff bug round** (the most important bug in this project):
   two full segments were losing their back half of narration because
   `<Audio>` was nested inside a visual sub-Sequence shorter than the
   actual audio. This is now a hard rule in `PRODUCTION_WORKFLOW.md` and
   README's Permanent Rules, with a verification method (compare a
   suspect window's volume against a known baseline) that catches it
   even when "it plays" looks fine at a glance.
6. **Hook + creative-upgrade round**: added an opening pattern-interrupt
   hook (first a stock clip, then swapped for a custom AI-generated
   cinematic clip using the creator's own likeness), then went back
   through three abstract beats (`GUESS/PROOF`, `Graph of Agents`,
   toolkit grid) and grounded each one in something real — an actual
   screenshot as split-screen evidence, dimmed real b-roll behind the
   diagrams instead of flat color.
7. **Systemization round** (this pass): folded everything above into
   `docs/PRODUCTION_WORKFLOW.md`, `docs/ASSET_SOURCING.md`, and
   `LIBRARY/component-registry.json` so the next video starts from this
   quality bar instead of re-discovering it.

## What actually made the video better, ranked by impact

1. **Real evidence beats abstract assertion.** The single biggest quality
   jump in the whole project was replacing "GUESS / PROOF" text-only cards
   with a split-screen showing an actual generic code screen next to an
   actual crop of Strix's real vulnerability report. Same information,
   completely different credibility.
2. **Fixing the audio-cutoff bug.** Invisible in a quick preview, fatal on
   a real watch-through. This is the class of bug that "does it render"
   verification doesn't catch and "does it sound right for the full
   duration" verification does.
3. **Design detail pass on component beats.** Icons + one-line definitions
   instead of bare labels, subtext instead of a bare number, elevation/
   shadow instead of flat fills — none of these are individually dramatic,
   but a beat with all of them reads as considered instead of placeholder.
4. **Dimmed real b-roll behind diagram-heavy beats.** Cheap to add, and it
   stops UI-only beats from feeling like a slide deck.
5. **The hook clip.** A genuinely unrelated cold-open (per the format's own
   convention — see `ASSET_SOURCING.md`) with its own native audio and a
   real transition into the video proper. Using the creator's own custom
   AI-generated clip beat generic stock here, once we found the right one.

## Working with this feedback style

Feedback in this project consistently arrived as dense, single-message,
sometimes garbled-typing paragraphs covering several unrelated fixes at
once (a component redesign + an audio bug + a new asset to integrate, all
in one message). What worked:

- **Reconstruct intent from context, don't ask for clarification on typos**
  — the garbling was consistently mechanical (fast typing/autocorrect), not
  ambiguous intent. Re-reading in context of the screenshots/images attached
  almost always resolved it.
- **Verify before claiming done, every time** — real rendered frames, real
  `ffprobe`/`volumedetect` output, not "the code looks right." This user
  checks the actual output, so unverified claims of "fixed" get caught.
- **Flag content/appropriateness judgment calls transparently instead of
  silently complying or silently refusing** — e.g. the one flagged-unsafe
  hook clip. Surfacing the specific concern and the specific decision made
  (use the rest of the batch, exclude this one clip) was the right call;
  the user then gave general authorization for the pattern without
  specifically re-litigating the excluded clip.
- **Default to the more premium/considered version when given latitude** —
  "make it better" consistently meant "add another real layer of detail,"
  not "make a small tweak." Under-delivering on an open-ended aesthetic
  ask cost more follow-up rounds than over-delivering did.
- **Short CTAs.** When asked to shorten a line, cut aggressively rather
  than trimming a word or two — the accepted rewrite cut the line by
  roughly a quarter, not a trim.

## Where the durable lessons actually live now

This file is the story. The reusable rules are in:
- `docs/PRODUCTION_WORKFLOW.md` — Director Pass design-quality bar, Verify
  checklist, hook-clip convention.
- `docs/ASSET_SOURCING.md` — B-roll/hook vetting discipline.
- `LIBRARY/component-registry.json` — updated `Pool`/`ComparisonChart`/
  `CommunityOutro`/`SplitScreen` entries describing the glass treatment
  and real-evidence pairing pattern.
- `README.md` — now points to all of the above as the actual process,
  ahead of the older legacy slide-video instructions.

If a future video re-discovers any of the above the hard way, that's a
signal this file (or the docs it points to) needs to be read first, not
that the lesson needs re-learning.

# Agent-Reach Video — Project Retrospective

"Agent-Reach — China's solo builders strike again" (`src/agent-reach-blueprint.tsx`)
is finished and ready to post. Third video in this pipeline, first one made
by a new model reading the previous two retrospectives cold — which was
itself the test: could the docs alone carry the quality bar forward? Mostly
yes; what they didn't catch is written down below. See
`docs/STRIX_VIDEO_LEARNINGS.md` and `docs/META_AI_STORY_LEARNINGS.md` for
the earlier records.

## The arc, roughly

1. **Learnings-first start**: read both prior retrospectives +
   `PRODUCTION_WORKFLOW.md` before touching anything, per the user's
   explicit instruction ("as you are a new model... see the learnings").
2. **Research + sourcing**: repo facts via `gh api` (51,139 stars, dates,
   forks), trendshift rankings, a dated third-party review (which gave the
   "stars doubled in a month" stat), builder profile, real tweets
   (user-supplied screenshots after X blocked logged-out browsing),
   Wikimedia flags/logos/founder photos, and the lobehub MIT icon set for
   AI-tool logos Wikimedia doesn't have.
3. **New avatar look**: the user switched HeyGen looks between sessions
   ("Smiling man at recording desk", a photo-based look). The API rejected
   the documented `talking_photo` type — turned out photo looks work as
   plain `avatar_id`, and `fit: cover` reproduces what the HeyGen web UI
   makes. Verified against the user's own platform-generated test video
   before batch generation; recipe documented in `heygen-generate.sh`.
4. **First cut + self-caught bugs in verify**: an animated star-history
   SVG that rendered as an empty chart (replaced with a 3-bar chart of
   independently verified dated star counts after GitHub 404'd the full
   stargazers list), and a StampFlash chip whose text ran off the canvas.
5. **The user's review round** (the important one):
   - The presenter's **head was cut off** in the 50/50 avatar splits — the
     new look's framing invalidated the old `focusY` default.
   - **Remove the hook clip** — despite having asked for "the most viral"
     hook earlier, the cold open won. Hooks are now opt-in, default off.
   - **The whole opening needed line-by-line visual coverage**: "$700B"
     over a bare talking head became a split with lab logos, the founders'
     real faces (Altman/Amodei/Musk), and a dim US flag; "a solo dev from
     China" became the real GitHub profile zooming into his face with a
     China flag. "Your agent can write code" got the coding-agent logos.
     Two quick evidence shots in the first 8 seconds.
6. **Rework fallout, self-caught**: fixing `focusY` moved the face into
   the caption zone (captions moved to the lower third), and the new
   coding-agent grid exposed TallyBoard tiles ghosting faintly before
   their animation delay (fixed by wrapping in a real `<Sequence>`).

## What actually made the video better, ranked by impact

1. **Line-by-line visual coverage of the opening.** The single biggest
   note: every named thing in the first ~10 seconds gets a face, logo, or
   flag on screen *while it's said*. A chip with the number on it is not
   coverage; the people burning the $700B are.
2. **Real receipts over described receipts.** The user-supplied tweet
   screenshots (shown full-width, uncropped, one at a time) and the real
   profile-page zoom onto "Solo founder. All employees are AI." carry the
   story's credibility. The purpose-built `TweetCard` (no crop, unlike
   SplitScreen/Polaroid) exists because a cropped tweet is a dead tweet.
3. **Honest sparse data over fabricated smooth curves.** When the full
   star history was unavailable (API 404, empty animated SVG), three
   verified dated values as labeled bars told the doubling story without
   inventing a curve.
4. **Per-look avatar recipes.** `focusY`, split ratio, and caption
   position are one interdependent recipe per HeyGen look — a look change
   invalidates all three at once, and only a real rendered frame shows it.
5. **The standing "Top 3 use cases" beat** (user-mandated for all GitHub
   videos): concrete, word-synced, and it forces the script to answer
   "what would I actually use this for" instead of staying abstract.

## Working with this feedback style

Consistent with the prior two videos (dense multi-fix messages, intent
reconstructable from context), plus new this round:

- **A removed feature is feedback about defaults, not just this video.**
  The hook removal contradicted an earlier explicit request in the same
  session — when that happens, ask which way the *default* should go
  rather than guessing (answer: hooks default OFF now, opt-in per video).
- **"Make things more explainable" + a timestamp = rebuild that window's
  visuals clause by clause.** It's not a request for one more graphic;
  it's a coverage standard for the whole window.
- **The user tests external tools themselves and shares artifacts** (the
  HeyGen platform test video, the tweet screenshots). Verify against
  their artifact rather than re-deriving from scratch — it's both faster
  and the ground truth they'll compare against.
- **Suggestion lists numbered 1-8 are a checklist, not a menu.** Every
  numbered item in the brief got implemented and individually confirmed
  in the summary; the one judgment call inside them (which hook clip) was
  vetted through the catalog first.

## Where the durable lessons actually live now

This file is the story. The reusable rules are in:
- `docs/PRODUCTION_WORKFLOW.md` — line-by-line visual coverage of the
  opening (new Shot Plan step), hooks now opt-in/default-off, per-look
  avatar recipe re-verification, and three new Verify items (animated-SVG
  empty-chart trap, chip text length, ghost pre-render overlap).
- `docs/ASSET_SOURCING.md` — lobehub icon set for AI-tool logos,
  animated-SVG pitfall, verified-sparse-points-over-fabricated-curve rule.
- `LIBRARY/component-registry.json` — StampFlash chip nowrap constraint,
  TallyBoard ghost-tile constraint.
- `src/components/avatar-layout.tsx` — the per-look focusY recipe table
  (street-yapping vs recording-desk looks).
- `scripts/heygen-generate.sh` — photo-look avatars via plain `avatar_id`
  + `fit: cover` (v3 rejects `talking_photo`), verified against the API.
- `scripts/capture-screenshot.mjs` — new `--wait` / `--load-only` flags
  for animation-dependent and long-polling pages.

If a future video re-discovers any of the above the hard way, that's a
signal this file (or the docs it points to) needs to be read first, not
that the lesson needs re-learning.

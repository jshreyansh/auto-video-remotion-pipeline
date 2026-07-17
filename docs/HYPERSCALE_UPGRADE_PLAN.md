# Hyperscale Upgrade Plan — Website/Terminal Visuals + Real B-Roll Video

## External repo review (real findings, not the AI-summary that prompted it)

Five repos were checked directly (`gh repo view`, real READMEs, actual
registry/file listings, license files) after being handed an AI-generated
summary that turned out to have several wrong facts (wrong star counts,
one repo attributed to the wrong claim, "52,000 stars" was Remotion
itself, not the tool being described). Don't trust a research summary's
specifics without checking — including this section, if it matters later.

| Repo | Real stars | License | Verdict |
|---|---|---|---|
| `av/remotion-bits` | 396 | MIT (via package.json; GitHub's auto-detector just didn't parse the LICENSE file format) | **Useful.** 62 real components incl. `CodeBlock` — syntax-highlighted, line-by-line reveal, focus/highlight animations. Directly relevant to the terminal/code-display need. Has its own CLI/MCP for browsing more. |
| `ali-abassi/remotion-templates` | 7 | none found | Not a component library — a curated **index of links** to other repos. The "17 caption styles" claim in the summary actually belongs to a different linked repo (`ahgsql/remotion-subtitles`), not this one. Value is as a discovery tool; two leads from it were worth checking directly (below). |
| `remotion-dev/template-code-hike` (found via the index above) | 214 | official remotion-dev | Worth a look for code-snippet animation technique — official, well-starred. |
| `reactvideoeditor/remotion-templates` | 159 | **none — no LICENSE file at all** | 81 self-contained templates (charts, text, backgrounds, transitions, logo reveals, intros/outros) using plain Remotion hooks, no external deps. Includes a literal **Ken Burns** template and a full charts category (bar/line/pie/donut/area/progress/stat-counter). Genuinely relevant technique to study — but **no license means no legal right to copy the code**, default is all-rights-reserved. Treat as reference for how to build our own, not a source to paste from. |
| `ytrofr/claude-remotion-editor` | 22 | **MIT** | **Most relevant find.** Has a real **Playwright-based screenshot capture pipeline** (dark-mode injection, API interception) — exactly the sourcing problem in this plan — plus phone-mockup components with zoom transitions and a floating-hand/cursor gesture system. MIT means we can legitimately adapt this code with attribution, not just study it. |
| `brandonhimpfen/awesome-ui-components` | 9 | n/a (link list) | Generic web-UI awesome-list (Radix, ShadCN, MUI...) — for building web *apps*, not videos. No direct relevance beyond confirming `lucide-react` (already in use) as a sound icon choice. |

**This changes one earlier call in this plan**: I'd ruled out adding a
headless-browser dependency to keep the project lean. `ytrofr`'s
MIT-licensed Playwright capture pipeline is a real, working solution to
exactly the "get a real screenshot into the pipeline" problem — worth
adopting as a **separate sourcing script** (same pattern as
`heygen-generate.sh`: a standalone script with its own deps, not bundled
into the Remotion render itself), rather than reinventing it via manual
browser-tool screenshots every time. The core principle stands (the
*render* pipeline stays dependency-light), but the *sourcing* step can
now be more automated than "I manually screenshot via the browser tool."

## Why this exists

Grounded in a frame-by-frame review of a real reference video (a 63.67s
short about a developer's server-rack business — downloaded, sampled at
2s intervals, 32 frames inspected, not guessed from 3 stills), plus the
user's explicit ask. The reference mixes, in one 60s video: talking head,
real hand/hardware b-roll, **real website screenshots** (a government IT
auction portal, a GitHub repo page, an electricity bill), **a real
terminal/code-editor recording**, illustrated text cards, flat icon
graphics, and stock news photography — all tied together by one kinetic
caption style plus a callout box drawn around specific UI elements (a
"63.1k stars" highlight, panned into with a Ken Burns move).

Our pipeline today is strong at: talking-head (HeyGen + 3 layout
templates), real photo/logo sourcing (Wikimedia, documented in
`ASSET_SOURCING.md`), and a deep illustrated-graphics library (Cinematic
theme, editfx, structures). It has **no way to show a real website, repo,
article, or terminal session** — every AI/tech news video needs exactly
that, and right now the only option is describing it in words or faking
it with an illustrated box. That's the actual gap this plan closes.

## Gap analysis (what exists vs. what's missing)

| Need | Status |
|---|---|
| Real photo/logo of a person/company | **Have it** — `ASSET_SOURCING.md`, Wikimedia flow |
| Talking-head avatar, 3 layout modes | **Have it** — `avatar-layout.tsx` |
| Illustrated diagrams/stamps/graphics | **Have it** — 25-component Cinematic library |
| Real screenshot of a live website/repo/article | **Missing** |
| Zoom/pan into a specific region of a screenshot, timed to narration | **Missing** |
| "This is a browser/terminal" framing chrome | **Missing** |
| Real stock B-roll video (hands, hardware, generic tech b-roll) | **Script exists** (`pexels-video-search.sh`) but **unconfigured** (no `PEXELS_API_KEY` in `.env`) and never actually used in a build |

## What to build

### 1. Screenshot sourcing — a small standalone script, not a render-time dependency

Two viable ways to capture a real screenshot, and they're not mutually
exclusive:

- **Manual, via the browser tool** (like sourcing a Wikimedia photo
  today): I navigate to the real URL, take a full-page or targeted
  screenshot, save it to `public/images/<video-name>/`. Zero setup, fine
  for a one-off shot in a specific video.
- **Scripted, adapting `ytrofr/claude-remotion-editor`'s MIT-licensed
  Playwright capture pipeline** (dark-mode injection, API interception)
  as `scripts/capture-screenshot.mjs` — worth doing once we need this
  more than occasionally, since it's a real, working, legally-reusable
  solution rather than something to build from zero. This stays a
  standalone script with its own `devDependencies` entry (Playwright),
  same isolation pattern as `heygen-generate.sh` — the Remotion render
  pipeline itself still never touches a browser dependency, only
  consumes the static image the script produces.
- Either way: extend `docs/ASSET_SOURCING.md` with a third asset type
  (alongside people/logos): **screenshots of real websites/repos/
  articles**, same rule — must be the actual real page, provenance noted
  in the blueprint file header.

### 2. `ScreenZoomPan` component — the Ken Burns + callout piece

The actual technique in the reference (frame "63.1k stars"): a static
screenshot, camera pans/zooms across it over time, with a highlight box
drawn around the current focus region. Design:

```tsx
interface FocusKeyframe {
  atSeconds: number;      // when this focus becomes active — pair with real word timestamps
  rect: { x: number; y: number; width: number; height: number }; // pixel region in the SOURCE image
  highlight?: boolean;    // draw a callout box around this rect
}

<ScreenZoomPan
  src={staticFile("images/repo-story/github-screenshot.png")}
  keyframes={[
    { atSeconds: 0, rect: { x: 0, y: 0, width: 1470, height: 900 } },       // establishing, whole page
    { atSeconds: 2.3, rect: { x: 620, y: 440, width: 260, height: 60 }, highlight: true }, // "63.1k stars" pull-in
  ]}
  theme={T}
/>
```

Interpolates smoothly between rects (position + scale), same easing
language already used elsewhere (`interpolate`, spring). The highlight
box reuses the flat-orange brand border already established (matches
`AcquisitionSlam`/`CinematicPhotoCard`'s border treatment) — not a new
visual language, an application of the existing one.

Technique reference (study, don't copy — no LICENSE file, all rights
reserved by default): `reactvideoeditor/remotion-templates`'
`ken-burns.tsx` does exactly this pan/zoom move for a static image. Worth
reading for the interpolation approach before writing our own from
scratch, since re-deriving well-tested easing math from nothing is wasted
effort — just don't paste their code in.

### 3. `BrowserWindow` / `TerminalWindow` — minimal chrome, not fake OS UI

Consistent with `PhoneFeedMock`'s existing principle ("flat phone
silhouette, no fake OS chrome"): these should signal "this is a website"
/ "this is a terminal" with the *minimum* chrome needed, not a heavy fake
Safari/iTerm mockup.

- `BrowserWindow`: rounded card, thin top bar with a pill-shaped URL text
  (e.g. `github.com/addyosmani/agent-skills`), content area for a child
  (typically a `ScreenZoomPan` or static `Img`).
- `TerminalWindow`: dark card, thin title bar (optional), monospace
  content area — wraps either a typed-command animation (same pattern as
  `PromptToGame`'s character-by-character typing) or an embedded
  screen-recording/screenshot of a real terminal session.

Both are genuinely new library components (pass the governance doc's
gates — used across any AI/tech-news video, not a one-off).

For the code-display case specifically, `av/remotion-bits`' `CodeBlock`
component (MIT licensed via its package.json) does syntax-highlighting
with line-by-line reveal and focus/highlight animations, built on
`prism-react-renderer`. This one's actually reusable, not just a
reference — either adapt its approach into our own component (matching
our theme/prop conventions) or pull it via `npx jsrepo add` and restyle,
rather than building syntax highlighting from scratch.

### 4. Real B-roll video — configure and actually use what already exists

No new script needed. `scripts/pexels-video-search.sh` and
`pexels-download.sh` are already built and follow the right convention
(portrait-oriented, best-fit file picker). The gap is purely: (a) no
`PEXELS_API_KEY` in `.env` — get one (free tier, Pexels' license permits
commercial use without attribution, but double check current terms
before relying on that), (b) it's never been exercised in an actual
build this session — the SpaceX hook clip came from a specific
pre-existing file, not a fresh Pexels search. Add "search Pexels for
[topic] b-roll" as a normal step in the Asset Sourcing stage of
`docs/PRODUCTION_WORKFLOW.md`, same status as sourcing a photo. Worth
also noting Pixabay and Coverr as free alternates if a Pexels search
comes up empty for a specific query.

## Explicitly out of scope (for now)

- No Puppeteer/Playwright/headless-browser dependency in the render
  pipeline — screenshots are a sourced asset, not a runtime capability.
  If we ever need *many* screenshots per video routinely, revisit this;
  one-off sourcing via the browser tool is the right cost/complexity
  trade for current volume.
- No heavy fake-OS browser/terminal chrome (traffic-light buttons, fake
  menu bars) — matches the established "no fake chrome" principle.
- No new illustration/icon system — `lucide-react` is already in use
  (`LoadBalancer`, `Cache`) and covers the flat-icon-graphic need seen in
  the reference (person icon, cloud icon).

## Suggested build order

1. `docs/ASSET_SOURCING.md` update (screenshot sourcing rule) — 5 min, no code.
2. `BrowserWindow` + `TerminalWindow` — straightforward, no new patterns, buildable first.
3. `ScreenZoomPan` — the highest-value, most novel piece; build and verify against a real sourced screenshot (not a placeholder) before calling it done, same rigor as the avatar-layout work.
4. Get a `PEXELS_API_KEY`, verify the existing scripts actually work end-to-end with one real search+download, wire the workflow doc.
5. First real video that uses all of it — probably the best test is revisiting a past or upcoming AI/tech-news script and picking 2-3 beats that should show a real repo/site/terminal instead of an illustrated graphic.

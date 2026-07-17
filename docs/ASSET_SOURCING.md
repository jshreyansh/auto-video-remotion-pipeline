# Asset Sourcing — Real Companies & People

This document exists because a video is a factual claim about the world, not
just a design object: if it names Elon Musk, it has to actually look like
Elon Musk, from an image we're actually allowed to use — not a fabricated
stand-in, and not a random scrape whose rights are unknown.

## The Rule

Any video that names a real company or person uses that company's/person's
real likeness whenever a real, licensable image exists. A placeholder is
only acceptable when no real asset is sourceable, and it must be visibly,
honestly generic — never a fake trademark or an invented face standing in
for a real one. (Precedent: `gizmo-mark.svg` — the Gizmo app had no sourced
logo, so we built an obviously-generic mark instead of fabricating one.)

**This is a hard gate, not a preference (decided 2026-07-17).** Sourcing
every real person/company/logo/screenshot the script will name happens at
the Brief/Shot-Plan stage, BEFORE Script is finalized and before any paid
Generate step — not discovered as a gap mid-build. The Hassabis mini-doc
needed real assets sourced and swapped in across multiple review rounds
(v1→v12) specifically because sourcing hadn't been fully closed out before
building started. If an asset can't be found quickly, that's a decision
made now (drop the mention, or use the honest-generic-placeholder / name-
title-card fallback below) — not a scramble to patch in later. See
`docs/PRODUCTION_WORKFLOW.md` Stage 3 (Shot Plan) for where this gate sits
in the overall process.

## Density directive (2026-07-14)

This rule isn't limited to named people/companies/logos — it applies to
every visualizable thing a beat is about. If a line mentions a product,
an object, a place, or a real photographable moment (a packing box, a
delivery rider, a storefront, an IPO bell-ringing ceremony, a phone app
screen), source a REAL photo/logo for it before reaching for a generic
icon. Direct user feedback: "always try to source as many assets as
possible of everything around it, every [...] thing." A lucide icon is
the fallback when nothing real is sourceable in a reasonable time, not
the default. This is the same discipline as [[project_video_engine]]'s
paper-theme bar, extended to every prop, not just faces/logos.

## Sourcing priority — people

1. **Wikimedia Commons** — search for a CC-licensed or public-domain press
   photo. This is the default source: openly licensed, journalistically
   standard, rights are unambiguous.
2. **Official press kit / newsroom "leadership" page**, if the company
   publishes portraits under press-use terms.
3. **If neither exists cleanly licensed: skip the photo.** Fall back to a
   name/title card (text only). Do not pull an uncredited Google Images
   result or editorial wire-service stock (Getty, AFP, Reuters, etc.) into a
   rendered, distributed video — those are not free to use even for
   commentary, unlike a quick sanity-check preview.

## Turning a photo into a vox-style cutout

Every person/product photo used with `CutoutPhoto` needs the signature
torn-white-border silhouette treatment (see PRODUCTION_WORKFLOW.md's
"People are silhouette cutouts, never rectangles" rule) — which script to
use depends on whether the photo still has its background:

1. **Normal photo, background still present:**
   `scripts/cutout-sticker.py <input.jpg> <output.png>` — runs `rembg` to
   remove the background, then dilates/roughens the silhouette into a
   torn-paper white border.
2. **User already removed the background** (a PNG with a real alpha
   channel — check with `python3 -c "from PIL import Image; print(Image.open(f).mode)"`,
   should be `RGBA` with alpha min/max spanning 0-255): use
   `scripts/torn-border-from-alpha.py <input.png> <output.png>` instead.
   This applies the same torn-border logic directly from the existing
   alpha mask and **skips rembg entirely** — running rembg's segmentation
   model on an image that has no background to remove can degrade an
   already-clean cutout (it re-processes flattened RGB and can reintroduce
   edge artifacts). Added 2026-07-14 when a user supplied two
   pre-cutout photos (a delivery-guy stock photo, a woman-with-phone
   stock photo) for the Meesho video's origin-story beat.
3. Either way: **open the output and visually confirm the torn edge
   actually follows the silhouette** (no stray halo, no clipped limbs)
   before wiring it into a blueprint — same "look at the actual result"
   discipline as every other sourcing step in this doc.

## Sourcing priority — company logos

1. **Wikimedia Commons** SVG/PNG of the official logo.
2. **Official brand/press page** logo asset.
3. **If no official asset exists: do not invent one.** Use a clearly generic
   placeholder (rounded mark + initial, flat brand color) and don't present
   it as the real logo.

## Sourcing priority — website/repo/article screenshots

When a video describes a real website, GitHub repo, article, or document
(a common need for AI/tech news — see `docs/HYPERSCALE_UPGRADE_PLAN.md`),
the same rule applies: show the real page, not an illustrated
approximation.

1. **Screenshot the actual live URL.** Either manually via the browser
   tool for a one-off shot, or via `scripts/capture-screenshot.mjs` for
   anything routine. Either way, this is a sourcing action like any
   other — look at the result and confirm it's really the right page
   before using it, don't trust the URL alone (pages redirect, change,
   404).
2. **Save to `public/images/<video-name>/`** with a descriptive filename,
   same as any other sourced image.
3. **Record provenance** in the blueprint file header, same format as
   people/logos, but with the captured URL and capture date instead of a
   license (there's no license question for your own screenshot of a
   public page — you're not redistributing someone else's copyrighted
   photo, you're showing what the page looked like, the same way a
   review or news article would):
   ```
   // Screenshot sources:
   // - github-repo.png: https://github.com/example/repo, captured 2026-07-05
   ```
4. **Never fabricate a UI.** If a real screenshot can't be captured (site
   is down, requires auth, etc.), describe it in narration/graphics
   instead of building a fake mockup UI that claims to be a real product's
   interface — that's the same fabrication problem as inventing a logo.

## Sourcing priority — B-roll, atmosphere footage, and opening hooks

This is a different discipline from the person/logo/screenshot rule above:
generic stock footage (Pexels, etc.) doesn't have a "real vs. fabricated"
question, it has a **content-appropriateness and tone question** instead.
Two things caught in real use that make this worth its own section:

1. **Never trust a filename, a search query match, or a thumbnail —
   always preview real extracted frames before using any new clip.**
   A search for "server room data center" returned staged "hacker in
   handcuffs" footage and a literal Christmas tree before a plain,
   literal query ("circuit board macro close up") returned something
   actually usable. A downloaded hook clip named `low-battery.mp4` was
   actually cheeseburgers cooking; another was a suggestive clip with a
   third-party watermark despite an innocuous filename. Filenames and
   search relevance are not evidence of content — only looking at the
   frames is.
2. **Reject cliché-wrong-tone stock content even when it search-matches.**
   Generic libraries return a lot of staged "hooded hacker," "criminal in
   handcuffs," or otherwise tonally-off content for security/tech queries.
   That content implies a narrative (criminality, staged drama) the video
   isn't making. Prefer literal, abstract, or purely-technical shots
   (circuit boards, a real dev desk, hands on a keyboard) over anything
   with staged human drama unless the video is actually about that drama.
3. **Prefer plain, literal search terms over conceptual ones** when the
   first conceptual query keeps returning wrong-tone results — "circuit
   board macro" outperformed "server room data center" for exactly this
   reason.
4. **Every clip used goes in `LIBRARY/hooks-catalog.json`** (or an
   equivalent catalog for non-hook B-roll) with `reviewed`/`safe` fields
   and a one-line real description of what it actually shows — not what
   the filename claims. Never wire an unreviewed clip into a video.
   Flagged-unsafe clips stay in the folder for the record but are never
   used, and the catalog entry says why.
5. **Custom/personalized clips (e.g. AI-generated using the creator's own
   likeness) are the strongest choice when available** — no licensing
   ambiguity, no tone mismatch, and they read as more distinctive than
   generic stock. Still preview them like anything else before wiring in.

## Sourcing priority — AI/dev-tool logos and data charts

Three additions from the Agent-Reach video (2026-07-06):

1. **AI/dev-tool logos that aren't on Wikimedia** (Cursor, Windsurf,
   OpenCode, Moonshot/Kimi, Zhipu/GLM, MiniMax, xAI...): the
   `@lobehub/icons-static-svg` npm package is an MIT-licensed icon set
   with current, correct marks — fetch as
   `https://unpkg.com/@lobehub/icons-static-svg@latest/icons/<name>.svg`.
   The icon set's license covers the SVG files; the marks themselves
   remain their owners' trademarks (same caveat as Wikimedia logos).
   Verify each downloaded file actually starts with `<svg` — unpkg 404s
   return an error body that will silently render as a broken image.
2. **Animated SVGs are a trap for static use.** star-history.com's chart
   SVG draws its curve via animation — statically embedded, it renders
   axes with no data. Screenshot it after the animation
   (`capture-screenshot.mjs --wait 8`) or don't use it.
3. **When an API refuses the full dataset, chart only the verified
   points.** GitHub 404'd the stargazers listing for a 51k-star repo, so
   the star-growth "curve" became a 3-bar chart of independently verified
   dated values (creation date, a dated third-party review's count,
   today's API count) — labeled with those dates. An honest sparse chart
   of real numbers beats a fabricated smooth curve, always.

## Never hand-edit a sourced logo without a real reference to check against

A Wikimedia SVG of Anthropic's wordmark renders its "I" as a slanted
parallelogram, not a straight bar — at small sizes (a ~420px-wide logo
card) this reads as "ANTHROP\C," which looks exactly like a rendering
bug. It almost got "fixed" to a straight vertical bar on that assumption
alone. It is not a bug: the user supplied a real screenshot of Anthropic's
actual wordmark showing the identical slanted "I" — it's genuine brand
design, just easy to misread as broken at small scale. Lesson: a
sourced logo that LOOKS wrong is a prompt to find a real reference
image and compare, not a license to redraw the trademark from
assumptions about "normal" letterforms — redrawing a real company's mark
based on a guess is the same fabrication risk this doc exists to prevent,
just introduced via a well-intentioned "fix" instead of a fresh generation.
If a sourced asset looks broken, verify against the real thing (official
site, a user-supplied reference, a second independent source) before
touching the file.

## Process for every new video

Before writing the blueprint — and before Script is considered final,
per the hard gate above:

1. List every real company/person the script will name.
2. Source (download) a real image for each; open and visually confirm it's
   actually the right person/logo before saving — don't trust a filename or
   alt-text blindly.
3. Save to `public/images/<video-name>/` with a descriptive filename.
4. Record provenance as a comment block at the top of the blueprint file:
   ```
   // Image sources:
   // - musk.jpg: Wikimedia Commons, <url>, <license>
   // - spacex-logo.svg: Wikimedia Commons, <url>, <license>
   ```
5. If a clean, licensed photo can't be found for a named real person, don't
   put a face there at all — use a name/title card instead. Never fabricate
   a face for a real, identifiable individual.

## Why this is non-negotiable

Company/person accuracy is the credibility of the whole video. A wrong or
fabricated image of a real person is a far bigger failure than a plain
graphic. This rule applies by default to every video going forward, not
just when asked.

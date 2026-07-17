# Component Registry

`LIBRARY/component-registry.json` is a searchable catalog of every visual
component across `src/components/*.tsx` — name, file, theme, category, tags,
description, and when to use it.

## Browsing it visually: `design/component-gallery.html`

The registry JSON has a live, human-browsable counterpart:
`design/component-gallery.html` — a self-contained static page with a real
looping video preview of every component (from `out/gallery/*.mp4`), plus
its theme pill, source file, description, "use when" guidance, and tags,
with a search box. This is the page to open when you want to *look at*
the library rather than grep the JSON.

It's generated/kept in sync from this same `component-registry.json` +
`src/component-gallery.tsx` via `scripts/sync-gallery.mjs` and
`scripts/render-component-gallery.sh` — re-run those after adding or
changing a component so the previews don't go stale.

To view it: serve the repo root over local HTTP (the page's video paths are
relative — `../out/gallery/*.mp4` — so opening the file directly via
`file://` won't load them), e.g.:

```
python3 -m http.server 8899   # from the repo root
```

then open `http://localhost:8899/design/component-gallery.html`.

## The rule

**Before building a new animation/component from scratch, search this file
first.** Match on `tags` or `category`. Most explanatory needs (a stat
counter, a multi-step chain, a timeline, an error/negative state, a captioned
overlay) already have a component — the point of the library is that it
compounds instead of getting redrawn per video.

**When you do add a new component**, add its entry to
`component-registry.json` in the same change — same fields as the existing
entries (name, file, theme, category, tags, description, whenToUse). An
undocumented component is invisible to the next search and defeats the point.

## Why `theme` matters when searching

Components are theme-scoped:
- `CINEMATIC_THEME` (`cinematic.tsx`) — **the current default for new
  videos.** True black, flat orange accent (#ff4000, no gradients on
  text/backgrounds), real photos as first-class (`CinematicPhotoCard`),
  Libre Franklin typography.
- `PAPER_THEME` (`paper.tsx`) — Vox-style paper-collage explainer system
  (added 2026-07-12): warm cream paper with procedural grain, sticker
  cutouts, torn-paper labels (Anton), serif emphasis (Playfair Display),
  tape/torn-divider/icon-grid/hatched-map-overlay vocabulary. For
  editorial explainer beats; cinematic stays the dark punchy default.
  Note: this theme repurposes the Theme type's `mono` slot for its serif
  display face — it has no code surface.
- `TERMINAL_THEME` (`terminal.tsx`) — explored, chosen then un-chosen
  (Bloomberg-terminal direction didn't read well on review), kept for
  reference/reuse. Not the default despite the name suggesting otherwise.
- `SIGNAL_THEME` (`signal.tsx`) — explored, not chosen, kept for reference.
- `GLASS_THEME` (`modcontv2.tsx`) — legacy, still valid for its own videos.
- `structural` (`structures.tsx`) — theme-agnostic (colors passed as props),
  used inside `InternetBlueprint` regardless of the surrounding theme.
- `any (theme-driven)` — reads a `theme` prop and adapts (e.g. `Counter`,
  `Outro`, `KineticCaption`) — these are the ones actually worth reusing
  across themes, since they don't hardcode a look.

If a component you need exists in the wrong theme family (e.g. you want a
node/pulse visual but only `CellTower` from `SIGNAL_THEME` exists), check
whether the Terminal equivalent already exists (`TerminalNode`) before
porting or rebuilding.

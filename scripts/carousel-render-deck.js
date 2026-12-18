#!/usr/bin/env node
/**
 * Renders a full carousel deck from a plan.json and assembles it into a
 * single PDF (LinkedIn's native swipeable "document post" format).
 *
 * plan.json shape:
 * {
 *   "slides": [
 *     { "archetype": "VisualHeadlineSlide", "settleFrame": 90, "props": { ...full props... } },
 *     { "archetype": "ListSlide", "props": { ... } },
 *     ...
 *   ]
 * }
 *
 * - archetype must be one of the composition ids registered in
 *   src/carousel/carousel-index.tsx (HeadlineSlide, ListSlide, StatSlide,
 *   ComparisonSlide, VisualHeadlineSlide, BigStatSlide, plus four added
 *   2026-08-07 from a component-registry reuse pass — see docs/
 *   CAROUSEL_PIPELINE.md's "New archetypes from the video component
 *   registry" entry for when to reach for each: ArcSlide ("X% vs Y% vs
 *   Z% of a whole"), RankingSlide ("top N by Y", ordered), TimelineSlide
 *   (a sequence of dated milestones), ProgressSlide (one quantity filling
 *   toward a total, e.g. "a 30-day window").
 * - props must include every field the slide needs — remotion's --props
 *   merges with defaultProps rather than replacing them, so an omitted
 *   field silently falls back to the generic placeholder default (see
 *   CLAUDE.md gotcha). Always pass slideIndex/totalSlides/eyebrow explicitly.
 * - slideIndex is 1-INDEXED: the first slide is slideIndex 1, not 0.
 *   (Caught 2026-07-20: an independent agent run defaulted to 0-indexing,
 *   a very natural assumption in code, but wrong here — CarouselFrame's
 *   progress bar is slideIndex/totalSlides, so 0-indexing makes it start
 *   at 0% and top out at 80% instead of 100%; its swipe-arrow visibility
 *   is slideIndex < totalSlides, so 0-indexing incorrectly shows the arrow
 *   on the true last slide. This script now hard-validates slideIndex
 *   sequencing below so a bad plan.json fails loudly instead of rendering
 *   a silently-wrong deck.)
 * - settleFrame is optional; defaults to 90, except StatSlide and the four
 *   2026-08-07 archetypes (ArcSlide, RankingSlide, TimelineSlide,
 *   ProgressSlide) which need 130 — all of them stagger multiple items in
 *   (chart segments/rows/events) and need more time to fully pop in than
 *   a single text block does (see CLAUDE.md's StatSlide/IconGrid note,
 *   same root cause).
 *
 * Usage: node scripts/carousel-render-deck.js <plan.json> <out-dir> <out.pdf>
 *
 * Lives in auto-video-remotion-pipeline (merged 2026-07-20 from a
 * standalone linkedin-carousel-pipeline project) so the carousel system
 * shares this repo's real components/paper.tsx (no duplicate copy) and
 * its public/logos + public/people asset cache with video production.
 * The carousel composition registry is src/carousel/carousel-index.tsx —
 * a separate entry file from src/index.tsx (the per-video-topic clip
 * registry) since they're different content models entirely.
 */
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const DEFAULT_SETTLE_FRAME = 90;
const STAT_SETTLE_FRAME = 130;
// Same reasoning as StatSlide's IconGrid above — these four (added
// 2026-08-07) all stagger multiple items in (chart segments/rows/events),
// so the default 90-frame settle can capture mid-stagger on a real
// multi-item deck instead of the fully-popped-in final state.
const STAGGERED_ARCHETYPES = new Set(["ArcSlide", "RankingSlide", "TimelineSlide", "ProgressSlide"]);

function main() {
  const [, , planPath, outDir, outPdf] = process.argv;
  if (!planPath || !outDir || !outPdf) {
    console.error("Usage: node scripts/carousel-render-deck.js <plan.json> <out-dir> <out.pdf>");
    process.exit(1);
  }

  const plan = JSON.parse(fs.readFileSync(planPath, "utf-8"));
  if (!Array.isArray(plan.slides) || plan.slides.length === 0) {
    console.error("plan.json must have a non-empty 'slides' array");
    process.exit(1);
  }
  if (plan.slides.length > 9) {
    console.error(`plan.json has ${plan.slides.length} slides — max is 9 (LinkedIn carousel practical swipe limit)`);
    process.exit(1);
  }

  // slideIndex must be 1-indexed and match position exactly — see the
  // 2026-07-20 note above. Validated here, not just documented, so a
  // 0-indexed (or otherwise wrong) plan.json fails loudly instead of
  // silently rendering a broken progress bar / swipe-arrow deck.
  plan.slides.forEach((slide, i) => {
    const expectedIndex = i + 1;
    const actualIndex = slide.props && slide.props.slideIndex;
    const actualTotal = slide.props && slide.props.totalSlides;
    if (actualIndex !== expectedIndex) {
      console.error(
        `plan.json slide ${i} has props.slideIndex=${actualIndex}, expected ${expectedIndex} — slideIndex must be 1-indexed and match its position in the slides array (slide 1 is slideIndex 1, not 0).`
      );
      process.exit(1);
    }
    if (actualTotal !== plan.slides.length) {
      console.error(
        `plan.json slide ${i} has props.totalSlides=${actualTotal}, expected ${plan.slides.length} (the actual slide count) — every slide's totalSlides must match the deck length.`
      );
      process.exit(1);
    }

    // A plan.json's writer sometimes copies a STRUCTURAL/DOC label
    // verbatim into an actual content field instead of substituting real
    // text — caught 2026-07-25 on a real live post: the closing slide's
    // stamp literally read "CTA" (the doc's own shorthand for "this
    // slide's role is a call-to-action", from
    // docs/CAROUSEL_PIPELINE.md's "payoff/CTA arc" line) instead of an
    // actual call-to-action like "FOLLOW FOR MORE". Only checked on
    // stamp/headline/body/kicker — NOT eyebrow, which is *intentionally*
    // a short category word (this same deck legitimately used "SCALE",
    // "STRATEGY", "TURN" as real eyebrow content).
    const PLACEHOLDER_LABELS = ["cta", "call to action", "placeholder", "todo", "tbd", "n/a"];
    ["stamp", "headline", "body", "kicker"].forEach((field) => {
      const val = slide.props && slide.props[field];
      if (typeof val === "string" && PLACEHOLDER_LABELS.includes(val.trim().toLowerCase())) {
        console.error(
          `plan.json slide ${i}'s props.${field}=${JSON.stringify(
            val
          )} looks like a structural label copied verbatim, not real content — write the actual text (e.g. a stamp reading "FOLLOW FOR MORE" instead of the literal word "${val}").`
        );
        process.exit(1);
      }
    });

    // VisualHeadlineSlide.visual.kind must be one of the 4 kinds the
    // component actually switches on ("photo"|"phone"|"logos"|"people").
    // Caught 2026-07-23 (Microsoft+Harvey AI post): a plan.json passed
    // `visual: { kind: "logo", src: "..." }` (singular, not the real
    // "logos"+items shape) — VisualHeadlineSlide's render logic silently
    // matched none of its visual.kind branches, so the slide rendered with
    // NO image at all and nobody noticed until a human compared the output
    // to the source content. Same failure class as the slideIndex bug
    // above: an invalid value renders wrong instead of erroring. Validate
    // structurally here instead of trusting every caller to get the shape
    // right.
    if (slide.archetype === "VisualHeadlineSlide") {
      const visual = slide.props && slide.props.visual;
      const validKinds = ["photo", "phone", "logos", "people"];
      if (!visual || !validKinds.includes(visual.kind)) {
        console.error(
          `plan.json slide ${i} is a VisualHeadlineSlide with props.visual.kind=${JSON.stringify(
            visual && visual.kind
          )} — must be one of ${JSON.stringify(validKinds)} (note: "logos"/"people" are plural and take an "items" array, not a single "src").`
        );
        process.exit(1);
      }
      // Every logo/person item needs real numeric dimensions — LogoCard's
      // sizing math is `Math.max(minSize, Math.max(logoWidth, logoHeight) * 2.4)`,
      // and Math.max(anything, NaN) is NaN, so a missing/non-numeric
      // width or height doesn't just size wrong, it collapses the whole
      // white card to zero and leaves a bare unstyled image floating at
      // its raw pixel size — exactly the "tiny broken logo" bug caught
      // 2026-07-24 on a real live post (a plan.json passed
      // `{src, name}` instead of `{src, width, height}`). Same failure
      // class as the slideIndex/visual.kind checks above: fail loudly
      // before rendering, don't let a malformed item silently render
      // broken and go live.
      const isPositiveNumber = (n) => typeof n === "number" && Number.isFinite(n) && n > 0;
      if (visual.kind === "logos") {
        (visual.items || []).forEach((item, itemIdx) => {
          if (!isPositiveNumber(item.width) || !isPositiveNumber(item.height)) {
            console.error(
              `plan.json slide ${i}'s visual.items[${itemIdx}] (src=${JSON.stringify(item.src)}) is missing a valid width/height — got width=${JSON.stringify(item.width)}, height=${JSON.stringify(item.height)}. Both must be positive numbers (e.g. { "src": "logos/x.svg", "width": 140, "height": 140 }).`
            );
            process.exit(1);
          }
        });
      }
      if (visual.kind === "people") {
        (visual.items || []).forEach((item, itemIdx) => {
          if (typeof item.photoSrc !== "string" || !item.photoSrc) {
            console.error(`plan.json slide ${i}'s visual.items[${itemIdx}] is missing a valid "photoSrc" string.`);
            process.exit(1);
          }
          if (!isPositiveNumber(item.aspect)) {
            console.error(
              `plan.json slide ${i}'s visual.items[${itemIdx}] (photoSrc=${JSON.stringify(item.photoSrc)}) is missing a valid "aspect" — got ${JSON.stringify(item.aspect)}. Must be a positive number (width/height of the source photo).`
            );
            process.exit(1);
          }
        });
      }
    }

    // BigStatSlide's own defaultProps in carousel-index.tsx are
    // `{value: 480, label: "EXAMPLE UNIT"}` — real, literal placeholder
    // text, not a zero/empty fallback that would read as obviously
    // broken. Caught 2026-07-27 on a real live post: a plan.json omitted
    // `value`/`label` for a BigStatSlide entirely, Remotion's --props
    // merge silently filled in these exact defaults, and the resulting
    // slide (a plausible-looking "480 EXAMPLE UNIT" stat card) went out
    // to LinkedIn before anyone noticed it was fake. Same failure class
    // as every other check in this function: fail loudly before
    // rendering rather than let an omitted field silently render as
    // real-looking nonsense.
    if (slide.archetype === "BigStatSlide") {
      const p = slide.props || {};
      if (typeof p.value !== "number" || !Number.isFinite(p.value)) {
        console.error(`plan.json slide ${i} is a BigStatSlide missing a valid numeric "value" (got ${JSON.stringify(p.value)}).`);
        process.exit(1);
      }
      if (typeof p.label !== "string" || !p.label.trim()) {
        console.error(`plan.json slide ${i} is a BigStatSlide missing a non-empty "label" (got ${JSON.stringify(p.label)}).`);
        process.exit(1);
      }
    }

    // ListSlide's ListRow/FactRow just render whatever's in each item —
    // an item present but with an empty/missing text (bullets) or
    // label/value (facts) renders as a bare marker with nothing next to
    // it, no error, no visual cue beyond "this bullet looks blank."
    // Caught alongside the BigStatSlide bug above, same live post: a
    // ListSlide's 3 items array was present (so it didn't fall back to
    // the 2-item "First point"/"Second point" default, which would have
    // at least been an obvious tell) but each item's content field was
    // empty, rendering 3 colored circles with no text at all.
    if (slide.archetype === "ListSlide") {
      const p = slide.props || {};
      const style = p.style || "bullets";
      (p.items || []).forEach((item, itemIdx) => {
        if (style === "facts") {
          if (typeof item.label !== "string" || !item.label.trim() || typeof item.value !== "string" || !item.value.trim()) {
            console.error(
              `plan.json slide ${i}'s items[${itemIdx}] is a ListSlide "facts" row missing a non-empty "label"/"value" (got label=${JSON.stringify(item.label)}, value=${JSON.stringify(item.value)}).`
            );
            process.exit(1);
          }
        } else if (typeof item.text !== "string" || !item.text.trim()) {
          console.error(`plan.json slide ${i}'s items[${itemIdx}] is a ListSlide bullet missing non-empty "text" (got ${JSON.stringify(item.text)}).`);
          process.exit(1);
        }
      });
    }

    // Four archetypes added 2026-08-07 (component-registry reuse pass) —
    // same discipline as the checks above: fail loudly on malformed/empty
    // content instead of letting it render as something plausible-looking
    // but wrong (an empty chart, a NaN-driven collapse, an illegible
    // overcrowded row of items).
    const isPositiveNumber = (n) => typeof n === "number" && Number.isFinite(n) && n > 0;
    if (slide.archetype === "ArcSlide") {
      const segments = (slide.props && slide.props.segments) || [];
      if (segments.length === 0) {
        console.error(`plan.json slide ${i} is an ArcSlide with an empty "segments" array — needs at least one.`);
        process.exit(1);
      }
      segments.forEach((seg, segIdx) => {
        if (!isPositiveNumber(seg.value) || typeof seg.color !== "string" || !seg.color.trim()) {
          console.error(
            `plan.json slide ${i}'s segments[${segIdx}] needs a positive numeric "value" and a non-empty "color" (got value=${JSON.stringify(seg.value)}, color=${JSON.stringify(seg.color)}).`
          );
          process.exit(1);
        }
      });
    }
    if (slide.archetype === "RankingSlide") {
      const rows = (slide.props && slide.props.rows) || [];
      // Above ~6 rows the panel's content-aware height (row count *
      // ROW_HEIGHT) pushes well past a legible card size on a 1350-tall
      // canvas — same "past this many items it stops being legible"
      // reasoning as TimelineSlide's 5-event cap below, tuned to
      // RankingSlide's taller-per-item row instead of a horizontal node.
      if (rows.length === 0 || rows.length > 6) {
        console.error(`plan.json slide ${i} is a RankingSlide with ${rows.length} rows — needs 1-6 (more stops being legible in one card).`);
        process.exit(1);
      }
      rows.forEach((row, rowIdx) => {
        if (typeof row.label !== "string" || !row.label.trim() || !isPositiveNumber(row.value)) {
          console.error(
            `plan.json slide ${i}'s rows[${rowIdx}] needs a non-empty "label" and a positive numeric "value" (got label=${JSON.stringify(row.label)}, value=${JSON.stringify(row.value)}).`
          );
          process.exit(1);
        }
      });
    }
    if (slide.archetype === "TimelineSlide") {
      const events = (slide.props && slide.props.events) || [];
      // A horizontal timeline on a 1080-wide canvas stops being legible
      // past ~5 nodes (each needs room for a date chip + label under it) —
      // see TimelineSlide.tsx's own comment. Below 2, it's not a sequence.
      if (events.length < 2 || events.length > 5) {
        console.error(`plan.json slide ${i} is a TimelineSlide with ${events.length} events — needs 2-5 (fewer isn't a sequence, more crowds a 1080-wide canvas).`);
        process.exit(1);
      }
      events.forEach((ev, evIdx) => {
        if (typeof ev.date !== "string" || !ev.date.trim() || typeof ev.label !== "string" || !ev.label.trim()) {
          console.error(
            `plan.json slide ${i}'s events[${evIdx}] needs a non-empty "date" and "label" (got date=${JSON.stringify(ev.date)}, label=${JSON.stringify(ev.label)}).`
          );
          process.exit(1);
        }
      });
    }
    if (slide.archetype === "ProgressSlide") {
      const p = slide.props || {};
      if (!isPositiveNumber(p.totalUnits)) {
        console.error(`plan.json slide ${i} is a ProgressSlide missing a valid positive numeric "totalUnits" (got ${JSON.stringify(p.totalUnits)}).`);
        process.exit(1);
      }
      if (typeof p.unitLabel !== "string" || !p.unitLabel.trim()) {
        console.error(`plan.json slide ${i} is a ProgressSlide missing a non-empty "unitLabel" (got ${JSON.stringify(p.unitLabel)}).`);
        process.exit(1);
      }
    }
  });

  fs.mkdirSync(outDir, { recursive: true });
  const projectRoot = path.resolve(__dirname, "..");
  const entry = path.join(projectRoot, "src", "carousel", "carousel-index.tsx");
  const slidePaths = [];

  plan.slides.forEach((slide, i) => {
    const n = i + 1;
    const settleFrame =
      slide.settleFrame ?? (slide.archetype === "StatSlide" || STAGGERED_ARCHETYPES.has(slide.archetype) ? STAT_SETTLE_FRAME : DEFAULT_SETTLE_FRAME);
    const outPath = path.join(outDir, `slide-${n}.png`);
    console.log(`Rendering slide ${n}/${plan.slides.length} (${slide.archetype}, frame ${settleFrame})...`);
    execFileSync(
      "npx",
      [
        "remotion",
        "still",
        entry,
        slide.archetype,
        outPath,
        `--frame=${settleFrame}`,
        `--props=${JSON.stringify(slide.props)}`,
      ],
      { cwd: projectRoot, stdio: "inherit" }
    );
    slidePaths.push(outPath);
  });

  console.log("Assembling PDF...");
  execFileSync("python3", [path.join(projectRoot, "scripts", "carousel-assemble-pdf.py"), outPdf, ...slidePaths], {
    cwd: projectRoot,
    stdio: "inherit",
  });
  console.log(`Done: ${outPdf}`);
}

main();

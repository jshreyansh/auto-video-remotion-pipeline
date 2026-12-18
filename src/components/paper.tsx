/**
 * PAPER_THEME — Vox-style paper-collage explainer system (2026-07-12).
 *
 * Grounded in a real moodboard, not imagined: 4 finished collage-style ads
 * (frame-extracted) + 2 authentic Vox explainers sampled for their label
 * chips and hatched map overlays. The design system those references share:
 * warm cream paper ground with visible grain, flat cutouts with white
 * sticker borders + soft drop shadows, torn-paper label chips in bold
 * condensed uppercase connected to diagram parts by thin lines, serif
 * display words for emphasis, tape strips, repeated-icon stat patterns,
 * and torn horizontal edges as section dividers.
 *
 * Why this exists as a Remotion theme instead of a gen-video pipeline:
 * the two things gen models visibly fail at in this format — legible
 * on-screen text and consistent narration — are exactly what this
 * pipeline already does natively (one reference ad literally misspells
 * "CARTALAGE" in its own diagram). All textures here are procedural
 * (SVG turbulence grain, jittered clip-path tears) so the theme is fully
 * self-contained: no texture assets to source or license.
 *
 * Determinism: all jitter uses Remotion's random(seed) so every frame
 * renders identically across render passes.
 */

import React from "react";
import { AbsoluteFill, Img, random, staticFile, useCurrentFrame, useVideoConfig, spring, interpolate, Sequence } from "remotion";
import type { Theme, Point } from "./modcontv2";
import { ensureFontsLoaded } from "./fonts";

// Figtree pipeline-wide default (2026-08-06) — was Anton (condensed labels)
// + Playfair Display (serif display/mono role) + Caveat (cursive hand
// captions). Three separate families for one theme produced visibly
// inconsistent type across sibling components sharing the same visual role
// (e.g. StatSlide's CountUp read t.font/Anton while BigStatSlide and
// ComparisonSlide's big numbers read t.mono/Playfair — same "big bold
// number" role, two different typefaces). font/mono now both resolve to
// Figtree; hierarchy comes from fontWeight/fontStyle at each callsite
// instead of swapping families. `mono` name is legacy (Theme has no third
// font slot) — every PAPER component that wants the "display/emphasis"
// role still reads t.mono, so keep that meaning in mind when theming.
export const PAPER_THEME: Theme = {
  primary: "#c2402a", // muted brick red — label chips, emphasis (Vox-chip family, not CINEMATIC's neon orange)
  secondary: "#3d6fb4", // archival blue — icon grids, secondary chips
  accent: "#c9973a", // gold — numerals, burst highlights
  surface: "#f7f2e7", // chip/sticker paper (brighter than ground)
  surfaceAlt: "#e5dcc9", // aged paper variant
  glassBg: "rgba(255,255,255,0.5)", // tape
  glassBorder: "rgba(38,35,32,0.15)",
  bg: "#ece5d8", // warm cream paper ground
  text: "#262320", // soft ink, never pure black
  muted: "rgba(38,35,32,0.72)",
  font: "'Figtree', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  mono: "'Figtree', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
};

ensureFontsLoaded();

// Scrapbook caption voice — added 2026-07-15 for the "girl's scrapbook"
// aesthetic references: a short handwritten-feeling aside ("wow!",
// "cutie"), distinct from the label/display voice. Was literal cursive
// (Caveat); unified to Figtree italic 2026-08-06 (see PAPER_THEME comment
// above) — italic + weight is now the only signal distinguishing this
// voice from t.font/t.mono, so callsites also set fontStyle: "italic".
// Not part of Theme (every other paper component reads t.font/t.mono for a
// reason) — only SpeechBubble and PolaroidPhoto's caption use this, so it
// lives as its own constant.
const HAND_FONT = "'Figtree', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

// True highlighter yellow (2026-07-24) — the real Vox reference material's
// marker color (#FCE03B), not part of Theme for the same reason HAND_FONT
// isn't: only marker-stroke components need it, and using PAPER_THEME.accent
// (a muted gold, #c9973a — tuned for numerals/bursts, not a bright marker)
// or an accent-colored (red/blue) swipe both read wrong here — caught on a
// real post where HighlightSwipe defaulted to the slide's red/blue accent
// and rendered as a washed-out pink/lilac wash instead of an actual
// yellow-highlighter-over-print look.
const HIGHLIGHTER_YELLOW = "#FCE03B";

// Hard floor for any PROPORTIONAL font-size formula (e.g. `rowHeight * 0.18`)
// as opposed to a fixed pixel constant — a proportional formula can shrink
// below legibility if the caller passes an unusually small dimension
// (caught 2026-07-24, user feedback after a real post: "we have this text
// size issue a lot... take the minimum text size as 10px, no smaller than
// that"). Wrap any size-relative font-size expression in
// `Math.max(MIN_FONT_SIZE, ...)` — most font sizes in this file are
// already fixed pixel constants comfortably above this floor and don't
// need it; this only matters for the handful of genuinely parametric ones
// (DualBarChart's row labels, ProgressTimeline's fill label, CountUp's
// label).
const MIN_FONT_SIZE = 10;

const springIn = (frame: number, fps: number, delay: number) =>
  spring({ frame: frame - delay, fps, config: { damping: 14, stiffness: 160, mass: 0.8 } });

// ─── torn-edge geometry ─────────────────────────────────────────────────
// A clip-path polygon with per-point jitter reads as ripped paper. Jitter
// is seeded, so a given seed always tears the same way.

function tornPolygon(seed: string, steps = 14, ampX = 3.5, ampY = 9): string {
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * 100;
    const y = i === 0 || i === steps ? 0 : random(`${seed}-t${i}`) * ampY;
    pts.push(`${x.toFixed(2)}% ${y.toFixed(2)}%`);
  }
  for (let i = steps; i >= 0; i--) {
    const x = (i / steps) * 100;
    const y = i === 0 || i === steps ? 100 : 100 - random(`${seed}-b${i}`) * ampY;
    pts.push(`${(x + (i === 0 || i === steps ? 0 : (random(`${seed}-bx${i}`) - 0.5) * ampX)).toFixed(2)}% ${y.toFixed(2)}%`);
  }
  return `polygon(${pts.join(", ")})`;
}

// ─── VignetteOverlay ────────────────────────────────────────────────────
// Soft radial edge-darkening, extracted 2026-07-25 from PaperBackground's
// own inline vignette (unchanged values/behavior there — this is a
// refactor-and-reuse, not a visual change) so it can also be placed over
// a specific region/photo elsewhere, not just full-canvas.

export const VignetteOverlay: React.FC<{ strength?: number }> = ({ strength = 0.14 }) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(38,35,32,${strength}) 100%)`,
      pointerEvents: "none",
    }}
  />
);

// ─── PaperBackground ────────────────────────────────────────────────────
// Real crumpled grid-paper photo (public/textures/grid-paper.jpg, sourced
// 2026-07-25 — replaces the earlier flat-cream-fill + synthetic SVG grid
// pattern combo) as the base layer, with the existing procedural grain
// (SVG turbulence) and vignette still layered on top — the photo already
// has real crumple shading + a printed grid baked in, so a second
// synthetic grid drawn over it was redundant and read flatter than the
// real thing. Grain layer still does real work independent of the base
// image (extra print-grain texture at a different frequency).

export const PaperBackground: React.FC<{ theme?: Partial<Theme>; children?: React.ReactNode }> = ({ theme: tp, children }) => {
  const t = { ...PAPER_THEME, ...tp };
  return (
    <AbsoluteFill style={{ backgroundColor: t.bg }}>
      <Img
        src={staticFile("textures/grid-paper.jpg")}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }}
      />
      {/* two grain octaves: fine tooth + broad mottling — one octave alone
          reads as flat cream with faint static, not paper */}
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: 0.9, mixBlendMode: "multiply" }}>
        <filter id="paper-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.86  0 0 0 0 0.83  0 0 0 0 0.76  0 0 0 0.55 0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#paper-grain)" />
      </svg>
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: 0.5, mixBlendMode: "multiply" }}>
        <filter id="paper-mottle">
          <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="3" seed="11" stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.88  0 0 0 0 0.85  0 0 0 0 0.78  0 0 0 0.35 0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#paper-mottle)" />
      </svg>
      <VignetteOverlay />
      {children}
    </AbsoluteFill>
  );
};

// ─── StickerCutout ──────────────────────────────────────────────────────
// The core collage move: any image/illustration/child wrapped in a white
// sticker border with a soft paper shadow and a slight resting rotation.
// Pops in with a spring + settles — collage pieces get "placed", they
// don't fade in.

export const StickerCutout: React.FC<{
  position: Point;
  width: number;
  /** height optional — omit to let content size itself */
  height?: number;
  src?: string;
  children?: React.ReactNode;
  delay?: number;
  /** resting rotation in degrees; small values (-4..4) read as hand-placed */
  rotate?: number;
  /** white sticker border thickness */
  border?: number;
  seed?: string;
  theme?: Partial<Theme>;
}> = ({ position, width, height, src, children, delay = 0, rotate, border = 10, seed = "sticker", theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = springIn(frame, fps, delay);
  const restRotate = rotate ?? (random(`${seed}-rot`) - 0.5) * 5;
  const scale = interpolate(p, [0, 1], [0.6, 1]);
  const rot = interpolate(p, [0, 1], [restRotate + 8, restRotate]);
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        width,
        height,
        transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${scale})`,
        opacity: Math.min(p * 2, 1),
        background: "#fdfbf6",
        padding: border,
        boxShadow: "0 6px 18px rgba(38,35,32,0.28), 0 1px 4px rgba(38,35,32,0.18)",
      }}
    >
      {src ? <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /> : children}
    </div>
  );
};

// ─── TornLabel ──────────────────────────────────────────────────────────
// Torn-paper chip with bold condensed uppercase text — the format's
// signature label. Optional connector line + dot pointing at what the
// label names (draws outward from the chip after it lands).

export const TornLabel: React.FC<{
  text: string;
  position: Point;
  delay?: number;
  fontSize?: number;
  /** chip paper color — defaults to bright chip paper; pass t.primary etc. for colored chips (text flips to cream) */
  color?: string;
  /** absolute point the connector line reaches toward; omit for no line */
  pointTo?: Point;
  rotate?: number;
  seed?: string;
  theme?: Partial<Theme>;
// Default raised 34 -> 38 (2026-07-14 review): even "secondary"/attribution
// labels (e.g. "— the board") were called out as too small for TV/Reels
// viewing. If a label truly needs to read as secondary, de-emphasize with
// color/opacity/weight - don't drop the font size below ~28 to do it.
}> = ({ text, position, delay = 0, fontSize = 38, color, pointTo, rotate, seed, theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = springIn(frame, fps, delay);
  const s = seed ?? `label-${text}`;
  const restRotate = rotate ?? (random(`${s}-rot`) - 0.5) * 4;
  const chipBg = color ?? t.surface;
  const dark = color !== undefined;
  const lineP = interpolate(frame - delay, [8, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <>
      {pointTo && (
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
          <line
            x1={position.x}
            y1={position.y}
            x2={position.x + (pointTo.x - position.x) * lineP}
            y2={position.y + (pointTo.y - position.y) * lineP}
            stroke={t.text}
            strokeWidth={3}
          />
          {lineP >= 1 && <circle cx={pointTo.x} cy={pointTo.y} r={7} fill={t.text} />}
        </svg>
      )}
      <div
        style={{
          position: "absolute",
          left: position.x,
          top: position.y,
          transform: `translate(-50%, -50%) rotate(${restRotate}deg) scale(${interpolate(p, [0, 1], [0.5, 1])})`,
          opacity: Math.min(p * 2, 1),
          background: chipBg,
          clipPath: tornPolygon(s),
          padding: `${fontSize * 0.35}px ${fontSize * 0.62}px`,
          boxShadow: "0 3px 10px rgba(38,35,32,0.25)",
        }}
      >
        <span
          style={{
            fontFamily: t.font,
            fontSize,
            color: dark ? "#f7f2e7" : t.text,
            textTransform: "uppercase",
            letterSpacing: "0.02em",
            whiteSpace: "nowrap",
          }}
        >
          {text}
        </span>
      </div>
    </>
  );
};

// ─── SerifStamp ─────────────────────────────────────────────────────────
// Big serif display words ("STAY STRONG") — the editorial emphasis voice,
// distinct from the condensed label voice. Optional gold burst rays behind.

export const SerifStamp: React.FC<{
  text: string;
  position: Point;
  delay?: number;
  fontSize?: number;
  color?: string;
  /** gold accent rays radiating behind the words */
  burst?: boolean;
  theme?: Partial<Theme>;
}> = ({ text, position, delay = 0, fontSize = 72, color, burst = false, theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = springIn(frame, fps, delay);
  const rayP = interpolate(frame - delay, [4, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) scale(${interpolate(p, [0, 1], [0.85, 1])})`,
        opacity: Math.min(p * 2, 1),
      }}
    >
      {burst && (
        <svg
          width={fontSize * 8}
          height={fontSize * 5.2}
          viewBox="-400 -260 800 520"
          style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)" }}
        >
          {Array.from({ length: 14 }).map((_, i) => {
            const a = (i / 14) * Math.PI * 2 + 0.2;
            // radii scale with fontSize so rays clear the text block on
            // large multi-line stamps instead of scribbling through it
            const r1 = fontSize * 1.9 + random(`ray-${i}`) * 30;
            const r2 = r1 + (fontSize * 0.6 + random(`ray2-${i}`) * 50) * rayP;
            return (
              <line
                key={i}
                x1={Math.cos(a) * r1}
                y1={Math.sin(a) * r1 * 0.55}
                x2={Math.cos(a) * r2}
                y2={Math.sin(a) * r2 * 0.55}
                stroke={t.accent}
                strokeWidth={5}
                strokeLinecap="round"
                opacity={rayP}
              />
            );
          })}
        </svg>
      )}
      <div
        style={{
          position: "relative",
          fontFamily: t.mono,
          fontWeight: 800,
          fontSize,
          lineHeight: 1.05,
          color: color ?? t.text,
          textAlign: "center",
          whiteSpace: "pre-line",
        }}
      >
        {text}
      </div>
    </div>
  );
};

// ─── RubberStamp ────────────────────────────────────────────────────────
// Circular "official document" ink stamp — the CONFIDENTIAL / TOP SECRET
// seal you'd find on a classified file. Ring text wraps the border, the
// verdict sits in the middle. Slams in like a stamp hitting paper; ink
// multiplies into the paper grain.

export const RubberStamp: React.FC<{
  /** text repeated around the outer ring, e.g. "CONFIDENTIAL" */
  ringText: string;
  /** the word(s) in the middle, e.g. "TRADE SECRETS" */
  centerText: string;
  position: Point;
  size?: number;
  delay?: number;
  color?: string;
  rotate?: number;
  seed?: string;
  theme?: Partial<Theme>;
}> = ({ ringText, centerText, position, size = 240, delay = 0, color, rotate = -12, seed = "stamp", theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const ink = color ?? t.primary;
  const frame = useCurrentFrame();
  const rel = frame - delay;
  if (rel < 0) return null;
  // slam: drops oversized onto the paper with a tiny overshoot
  const p = interpolate(rel, [0, 5, 9], [0, 1.05, 1], { extrapolateRight: "clamp" });
  const scale = interpolate(p, [0, 1.05], [2.1, 1.05]);
  const opacity = Math.min(rel / 4, 0.9);
  const jitter = (random(`${seed}-rot`) - 0.5) * 6;
  const ringLoop = `${ringText.toUpperCase()} • `.repeat(10);
  const centerLines = centerText.toUpperCase().split("\n");
  const longest = Math.max(...centerLines.map((l) => l.length));
  const centerSize = Math.min(38, 200 / (longest * 0.5));
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) rotate(${rotate + jitter}deg) scale(${scale})`,
        opacity,
        mixBlendMode: "multiply",
      }}
    >
      <svg width={size} height={size} viewBox="-120 -120 240 240" style={{ display: "block" }}>
        <circle r={112} fill="none" stroke={ink} strokeWidth={7} />
        <circle r={76} fill="none" stroke={ink} strokeWidth={3} />
        <defs>
          <path id={`stamp-ring-${seed}`} d="M 0 -94 A 94 94 0 1 1 -0.001 -94" />
        </defs>
        <text fill={ink} fontFamily={t.font} fontSize={24} letterSpacing={4}>
          <textPath href={`#stamp-ring-${seed}`}>{ringLoop}</textPath>
        </text>
        {centerLines.map((line, i) => (
          <text
            key={i}
            y={(i - (centerLines.length - 1) / 2) * centerSize * 1.1 + centerSize * 0.36}
            textAnchor="middle"
            fill={ink}
            fontFamily={t.font}
            fontSize={centerSize}
            letterSpacing={2}
          >
            {line}
          </text>
        ))}
      </svg>
    </div>
  );
};

// ─── RectStamp ──────────────────────────────────────────────────────────
// Rectangular double-border ink stamp — the "NEVER" / "REJECTED" /
// official-badge style seal, as opposed to RubberStamp's circular
// classified-file seal. Same slam-in physics, no ring text (rectangular
// stamps read a short word or two, not a wrapped phrase).
//
// Keep width >= ~200 for a 2-word phrase (e.g. "NO STORE") and >= ~300
// for 3 words - a width of 110 renders the auto-fit font so large
// relative to the stamp's height (height = width * 0.34) that the text
// clips/overlaps the border and becomes illegible (caught 2026-07-14).
// Also: when placing 2+ stamps within ~250px of each other, use their
// actual rendered width/height (not just position) to check the
// bounding boxes don't overlap - rotated stamps collide sooner than the
// position deltas suggest.
// Prefer the FULL phrase over a generic repeated word when multiple
// stamps appear near each other (three stamps all reading "NO" is
// confusing; "NO STORE" / "NO STOCK" / "NO UPFRONT COST" each stand on
// their own).

export const RectStamp: React.FC<{
  text: string;
  position: Point;
  width?: number;
  delay?: number;
  color?: string;
  rotate?: number;
  seed?: string;
  fontSize?: number;
  theme?: Partial<Theme>;
}> = ({ text, position, width = 280, delay = 0, color, rotate = -10, seed = "rectstamp", fontSize, theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const ink = color ?? t.primary;
  const frame = useCurrentFrame();
  const rel = frame - delay;
  if (rel < 0) return null;
  const p = interpolate(rel, [0, 5, 9], [0, 1.05, 1], { extrapolateRight: "clamp" });
  const scale = interpolate(p, [0, 1.05], [1.9, 1]);
  const opacity = Math.min(rel / 4, 0.92);
  const jitter = (random(`${seed}-rot`) - 0.5) * 5;
  const height = width * 0.34;
  const lines = text.toUpperCase().split("\n");
  const size = fontSize ?? Math.min(46, (width * 0.8) / Math.max(...lines.map((l) => l.length)) / 0.52);
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        width,
        height,
        transform: `translate(-50%, -50%) rotate(${rotate + jitter}deg) scale(${scale})`,
        opacity,
        mixBlendMode: "multiply",
      }}
    >
      <div style={{ position: "absolute", inset: 0, border: `5px solid ${ink}` }} />
      <div style={{ position: "absolute", inset: 8, border: `2px solid ${ink}` }} />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 2,
        }}
      >
        {lines.map((line, i) => (
          <div key={i} style={{ fontFamily: t.font, fontWeight: 800, fontSize: size, letterSpacing: 3, color: ink, lineHeight: 1 }}>
            {line}
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── TapeStrip ──────────────────────────────────────────────────────────
// Translucent tape holding a collage piece down. Purely decorative — put
// it overlapping a StickerCutout corner.

export const TapeStrip: React.FC<{
  position: Point;
  width?: number;
  rotate?: number;
  delay?: number;
  theme?: Partial<Theme>;
}> = ({ position, width = 150, rotate = -35, delay = 0, theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = springIn(frame, fps, delay);
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        width,
        height: width * 0.3,
        transform: `translate(-50%, -50%) rotate(${rotate}deg)`,
        opacity: Math.min(p * 2, 1) * 0.75,
        background: t.glassBg,
        boxShadow: "0 1px 4px rgba(38,35,32,0.15)",
        // slightly ragged tape ends
        clipPath: "polygon(2% 0%, 98% 3%, 100% 30%, 97% 55%, 100% 78%, 98% 100%, 2% 97%, 0% 70%, 3% 45%, 0% 22%)",
      }}
    />
  );
};

// ─── PaperPanel ─────────────────────────────────────────────────────────
// A torn-edged sheet of colored paper — the layering surface that makes a
// scene read as a collage of stacked papers instead of elements floating
// on the ground. Put IconGrids, stamps, or anything else on top of one.

export const PaperPanel: React.FC<{
  position: Point;
  width: number;
  height: number;
  /** paper color — pastel/muted tints read best (bright saturated fills read as plastic) */
  color?: string;
  delay?: number;
  rotate?: number;
  seed?: string;
  children?: React.ReactNode;
  theme?: Partial<Theme>;
}> = ({ position, width, height, color, delay = 0, rotate, seed = "panel", children, theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = springIn(frame, fps, delay);
  const restRotate = rotate ?? (random(`${seed}-rot`) - 0.5) * 3;
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        width,
        height,
        transform: `translate(-50%, -50%) rotate(${interpolate(p, [0, 1], [restRotate + 5, restRotate])}deg) scale(${interpolate(p, [0, 1], [0.85, 1])})`,
        opacity: Math.min(p * 2, 1),
        background: color ?? t.surfaceAlt,
        clipPath: tornPolygon(seed, 18, 2.5, 4),
        boxShadow: "0 8px 22px rgba(38,35,32,0.3), 0 2px 6px rgba(38,35,32,0.18)",
      }}
    >
      {children}
    </div>
  );
};

// ─── TornDivider ────────────────────────────────────────────────────────
// Full-width torn paper edge — the format's section transition. A darker
// paper band tears across the frame; place at a beat boundary. `progress`
// override allows driving it from a Sequence if needed.

export const TornDivider: React.FC<{
  y: number;
  delay?: number;
  /** band height */
  height?: number;
  color?: string;
  seed?: string;
  theme?: Partial<Theme>;
}> = ({ y, delay = 0, height = 90, color, seed = "divider", theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const slideP = interpolate(frame - delay, [0, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: y - height / 2,
        width: `${slideP * 100}%`,
        height,
        // darker than surfaceAlt: the divider must clearly read as a
        // separate torn band, not a shadow on the same sheet
        background: color ?? "#d3c6ab",
        clipPath: tornPolygon(seed, 22, 2, 26),
        boxShadow: "0 4px 14px rgba(38,35,32,0.3)",
        overflow: "hidden",
      }}
    />
  );
};

// ─── Pin ────────────────────────────────────────────────────────────────
// Small brass pushpin — purely decorative, same "no animation, just a
// prop" precedent as TapeStrip (2026-07-25, component-library extension).

export const Pin: React.FC<{ position: Point; size?: number; delay?: number; theme?: Partial<Theme> }> = ({
  position,
  size = 22,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = springIn(frame, fps, delay);
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        width: size,
        height: size,
        borderRadius: "50%",
        background: "radial-gradient(circle at 32% 30%, #f5d76e, #b8860b)",
        boxShadow: `${size * 0.1}px ${size * 0.2}px ${size * 0.3}px rgba(38,35,32,0.4), inset -${size * 0.08}px -${size * 0.08}px ${size * 0.16}px rgba(0,0,0,0.25)`,
        transform: `translate(-50%,-50%) scale(${interpolate(p, [0, 1], [0.4, 1])})`,
        opacity: Math.min(p * 2, 1),
      }}
    />
  );
};

// ─── PaperClip ──────────────────────────────────────────────────────────
// Inline SVG paperclip, standalone or pinned onto a SourceCard corner.

export const PaperClip: React.FC<{
  position: Point;
  size?: number;
  rotate?: number;
  delay?: number;
  color?: string;
  theme?: Partial<Theme>;
}> = ({ position, size = 40, rotate = -12, delay = 0, color = "#a8a29e" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = springIn(frame, fps, delay);
  return (
    <svg
      width={size}
      height={size * 1.6}
      viewBox="0 0 24 38"
      fill="none"
      stroke={color}
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%,-50%) rotate(${rotate}deg) scale(${interpolate(p, [0, 1], [0.6, 1])})`,
        opacity: Math.min(p * 2, 1),
        filter: "drop-shadow(2px 3px 2px rgba(38,35,32,0.35))",
      }}
    >
      <path d="M18.4 12.7 8.6 22.5a7 7 0 0 0 9.9 9.9L28 22.9a4.7 4.7 0 0 0-6.6-6.6L11.9 25.8a2.3 2.3 0 0 0 3.3 3.3L23.6 20.7" />
    </svg>
  );
};

// ─── ArticleCard ────────────────────────────────────────────────────────
// A news-article-style card: eyebrow chip + dateline + headline + short
// body prose, cream/white card with a torn edge — the "we found a real
// article about this" container (2026-07-25, component-library extension
// from a shared design reference, adapted into this theme's own paper
// materials rather than the reference's flat Tailwind card look).

export const ArticleCard: React.FC<{
  position: Point;
  width?: number;
  eyebrow: string;
  dateline?: string;
  headline: string;
  body?: string;
  delay?: number;
  rotate?: number;
  accent?: string;
  seed?: string;
  theme?: Partial<Theme>;
}> = ({ position, width = 640, eyebrow, dateline, headline, body, delay = 0, rotate = -1.5, accent, seed = "article-card", theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = springIn(frame, fps, delay);
  const ink = accent ?? t.primary;
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        width,
        transform: `translate(-50%,-50%) rotate(${interpolate(p, [0, 1], [rotate + 4, rotate])}deg) scale(${interpolate(p, [0, 1], [0.85, 1])})`,
        opacity: Math.min(p * 2, 1),
        background: t.surface,
        clipPath: tornPolygon(seed, 16, 2.5, 3.5),
        boxShadow: "0 8px 22px rgba(38,35,32,0.28), 0 2px 6px rgba(38,35,32,0.16)",
        padding: "26px 30px 32px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
        <span
          style={{
            background: ink,
            color: t.surface,
            fontFamily: t.font,
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: "0.06em",
            padding: "3px 8px",
          }}
        >
          {eyebrow.toUpperCase()}
        </span>
        {dateline && <span style={{ fontFamily: t.mono, fontSize: 15, color: t.muted }}>{dateline}</span>}
      </div>
      <div style={{ fontFamily: t.mono, fontWeight: 800, fontSize: 30, lineHeight: 1.2, color: t.text }}>{headline}</div>
      {body && (
        <div style={{ fontFamily: t.mono, fontSize: 18, lineHeight: 1.4, color: t.muted, marginTop: 10 }}>{body}</div>
      )}
    </div>
  );
};

// ─── SourceCard ─────────────────────────────────────────────────────────
// A small citation/archive card with a PaperClip pinned at the top —
// "here is the actual source document" container, distinct from
// ArticleCard's full-width news-story shape (this is a small pinned note,
// not a headline card).

export const SourceCard: React.FC<{
  position: Point;
  width?: number;
  title: string;
  dateline?: string;
  delay?: number;
  rotate?: number;
  seed?: string;
  theme?: Partial<Theme>;
}> = ({ position, width = 340, title, dateline, delay = 0, rotate = -2, seed = "source-card", theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = springIn(frame, fps, delay);
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: position.x,
          top: position.y,
          width,
          transform: `translate(-50%,-50%) rotate(${interpolate(p, [0, 1], [rotate - 3, rotate])}deg) scale(${interpolate(p, [0, 1], [0.85, 1])})`,
          opacity: Math.min(p * 2, 1),
          background: t.surfaceAlt,
          boxShadow: "0 6px 16px rgba(38,35,32,0.25)",
          padding: "20px 22px",
        }}
      >
        <div
          style={{
            display: "inline-block",
            background: t.text,
            color: t.surface,
            fontFamily: t.font,
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: "0.08em",
            padding: "2px 8px",
            marginBottom: 8,
          }}
        >
          SOURCE
        </div>
        <div style={{ fontFamily: t.mono, fontWeight: 800, fontSize: 22, lineHeight: 1.2, color: t.text }}>{title}</div>
        {dateline && (
          <div style={{ borderTop: `1px solid ${t.muted}`, marginTop: 10, paddingTop: 8, fontFamily: t.font, fontSize: 14, color: t.muted }}>
            {dateline}
          </div>
        )}
      </div>
      <PaperClip position={{ x: position.x + width * 0.36, y: position.y - 90 }} size={34} rotate={-16} delay={delay + 6} />
    </>
  );
};

// ─── StickyNote ─────────────────────────────────────────────────────────
// A small colored square note with a TapeStrip at the top and a hand-
// lettered caption (HAND_FONT) — a quick handwritten aside, distinct from
// SpeechBubble's rounded reaction-caption shape (this is a flat sticky-
// note rectangle, no tail).

export const StickyNote: React.FC<{
  position: Point;
  width?: number;
  text: string;
  color?: string;
  delay?: number;
  rotate?: number;
  theme?: Partial<Theme>;
}> = ({ position, width = 300, text, color = "#fde047", delay = 0, rotate = 3, theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = springIn(frame, fps, delay);
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        width,
        transform: `translate(-50%,-50%) rotate(${interpolate(p, [0, 1], [rotate + 6, rotate])}deg) scale(${interpolate(p, [0, 1], [0.7, 1])})`,
        opacity: Math.min(p * 2, 1),
        background: color,
        boxShadow: "3px 8px 16px rgba(38,35,32,0.22)",
        padding: "22px 20px 26px",
      }}
    >
      <TapeStrip position={{ x: width / 2, y: -6 }} width={width * 0.4} rotate={-3} delay={0} />
      <div style={{ fontFamily: HAND_FONT, fontStyle: "italic", fontWeight: 700, fontSize: 26, lineHeight: 1.15, color: t.text }}>{text}</div>
    </div>
  );
};

// ─── WikiFactCard ───────────────────────────────────────────────────────
// A plain white "looked-up definition" card — header bar + bold title +
// short factual blurb, deliberately flatter/cleaner than the paper-
// collage cards above (reads as a reference lookup, not a hand-placed
// scrap) for a quick "here's what that term means" beat.

export const WikiFactCard: React.FC<{
  position: Point;
  width?: number;
  title: string;
  fact: string;
  delay?: number;
  theme?: Partial<Theme>;
}> = ({ position, width = 420, title, fact, delay = 0, theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = springIn(frame, fps, delay);
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        width,
        transform: `translate(-50%,-50%) scale(${interpolate(p, [0, 1], [0.9, 1])})`,
        opacity: Math.min(p * 2, 1),
        background: "#ffffff",
        border: `1px solid ${t.surfaceAlt}`,
        boxShadow: "0 6px 18px rgba(38,35,32,0.18)",
      }}
    >
      <div style={{ background: t.surfaceAlt, padding: "8px 16px", fontFamily: t.mono, fontWeight: 700, fontSize: 15, color: t.text }}>
        Reference
      </div>
      <div style={{ padding: "16px 18px 20px" }}>
        <div
          style={{
            fontFamily: t.font,
            fontWeight: 800,
            fontSize: 24,
            color: t.text,
            borderBottom: `1px solid ${t.surfaceAlt}`,
            paddingBottom: 8,
            marginBottom: 8,
          }}
        >
          {title}
        </div>
        <div style={{ fontFamily: t.mono, fontSize: 16, lineHeight: 1.45, color: t.muted }}>{fact}</div>
      </div>
    </div>
  );
};

// ─── RedactedText ───────────────────────────────────────────────────────
// Inline black-bar redaction over a span of text — a pure styling
// primitive, no animation (the "still hidden" state is the point, not a
// reveal). Pass the text that should read as blacked-out.

export const RedactedText: React.FC<{ text: string; color?: string; theme?: Partial<Theme> }> = ({ text, color, theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const ink = color ?? t.text;
  return (
    <span
      style={{
        background: ink,
        color: ink,
        padding: "0 5px",
        display: "inline-block",
        transform: "skewX(-2deg)",
      }}
    >
      {text}
    </span>
  );
};

// ─── HighlightBox ───────────────────────────────────────────────────────
// Hollow rectangular marker outline that draws itself around a region,
// sibling to HighlightSwipe (a filled swipe stroke) — use when the
// emphasis reads better as "circled with a box" than "underlined with a
// marker," e.g. calling out a whole numeral or short phrase.

export const HighlightBox: React.FC<{
  position: Point;
  width: number;
  height: number;
  delay?: number;
  color?: string;
  strokeWidth?: number;
  drawFrames?: number;
  rotate?: number;
  theme?: Partial<Theme>;
}> = ({ position, width, height, delay = 0, color, strokeWidth = 6, drawFrames = 14, rotate = -1, theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, drawFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (p <= 0) return null;
  const perim = 2 * (width + height);
  return (
    <svg
      width={width + strokeWidth * 2}
      height={height + strokeWidth * 2}
      viewBox={`0 0 ${width + strokeWidth * 2} ${height + strokeWidth * 2}`}
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%,-50%) rotate(${rotate}deg)`,
        overflow: "visible",
      }}
    >
      <rect
        x={strokeWidth}
        y={strokeWidth}
        width={width}
        height={height}
        fill="none"
        // Defaults to highlighter yellow, matching HighlightSwipe and the
        // real Vox reference's own "hollow marker box" variant — not
        // t.primary (2026-07-24, same fix as HighlightSwipe above).
        stroke={color ?? HIGHLIGHTER_YELLOW}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        strokeDasharray={perim}
        strokeDashoffset={perim * (1 - p)}
        opacity={0.9}
      />
    </svg>
  );
};

// ─── MarkerCross ────────────────────────────────────────────────────────
// Small hand-drawn X mark that draws itself — "this is wrong/rejected"
// emphasis lighter-weight than a full RectStamp/RubberStamp verdict seal,
// same draw-on convention as ScribbleCircle.

export const MarkerCross: React.FC<{
  position: Point;
  size?: number;
  delay?: number;
  color?: string;
  strokeWidth?: number;
  drawFrames?: number;
  seed?: string;
  theme?: Partial<Theme>;
}> = ({ position, size = 40, delay = 0, color, strokeWidth = 6, drawFrames = 10, seed = "cross", theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, drawFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (p <= 0) return null;
  const jitter = (random(`${seed}-rot`) - 0.5) * 8;
  const r = size / 2;
  const len = Math.hypot(size, size);
  const p1 = Math.min(p * 2, 1);
  const p2 = Math.max(0, Math.min((p - 0.5) * 2, 1));
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{ position: "absolute", left: position.x, top: position.y, transform: `translate(-50%,-50%) rotate(${jitter}deg)`, overflow: "visible" }}
    >
      <line x1={0} y1={0} x2={size} y2={size} stroke={color ?? t.primary} strokeWidth={strokeWidth} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - p1)} />
      <line x1={size} y1={0} x2={0} y2={size} stroke={color ?? t.primary} strokeWidth={strokeWidth} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - p2)} />
    </svg>
  );
};

// ─── DocLabel ───────────────────────────────────────────────────────────
// Small bordered uppercase chip with a color variant — covers the
// archive-label / evidence-tag / lower-third doc-label family (LOCATION,
// EFFECT, MYTH, HOW) with one flexible component instead of near-
// identical one-off chips.

export const DocLabel: React.FC<{
  text: string;
  position: Point;
  variant?: "outline" | "yellow" | "red" | "black";
  delay?: number;
  rotate?: number;
  theme?: Partial<Theme>;
}> = ({ text, position, variant = "outline", delay = 0, rotate = 0, theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = springIn(frame, fps, delay);
  const styles: Record<string, { bg: string; ink: string; border: string }> = {
    outline: { bg: t.surface, ink: t.text, border: t.text },
    yellow: { bg: t.accent, ink: t.text, border: t.text },
    red: { bg: t.primary, ink: t.surface, border: t.text },
    black: { bg: t.text, ink: t.surface, border: t.text },
  };
  const s = styles[variant];
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%,-50%) rotate(${rotate}deg) scale(${interpolate(p, [0, 1], [0.6, 1])})`,
        opacity: Math.min(p * 2, 1),
        background: s.bg,
        color: s.ink,
        border: `2px solid ${s.border}`,
        fontFamily: t.font,
        fontWeight: 800,
        fontSize: 16,
        letterSpacing: "0.08em",
        padding: "4px 10px",
        boxShadow: "2px 2px 0px rgba(38,35,32,0.9)",
        whiteSpace: "nowrap",
      }}
    >
      {text.toUpperCase()}
    </div>
  );
};

// ─── LowerThird ─────────────────────────────────────────────────────────
// Broadcast-style icon chip + bold name + italic role line — distinct in
// shape and purpose from TornLabel's fact chip (this identifies a PERSON
// on screen, not a stat/diagram part).

export const LowerThird: React.FC<{
  position: Point;
  name: string;
  role: string;
  icon?: React.ReactNode;
  delay?: number;
  accent?: string;
  theme?: Partial<Theme>;
}> = ({ position, name, role, icon, delay = 0, accent, theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = springIn(frame, fps, delay);
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%,-50%) translateX(${interpolate(p, [0, 1], [-30, 0])}px)`,
        opacity: Math.min(p * 2, 1),
        display: "flex",
        alignItems: "stretch",
        background: t.surface,
        boxShadow: "2px 4px 10px rgba(38,35,32,0.25)",
      }}
    >
      {icon && (
        <div style={{ background: accent ?? t.accent, padding: "14px 16px", display: "flex", alignItems: "center", color: t.text }}>{icon}</div>
      )}
      <div style={{ padding: "10px 18px" }}>
        <div style={{ fontFamily: t.font, fontWeight: 800, fontSize: 24, color: t.text, lineHeight: 1.1 }}>{name}</div>
        <div style={{ fontFamily: t.mono, fontStyle: "italic", fontSize: 15, color: t.muted }}>{role}</div>
      </div>
    </div>
  );
};

// ─── SourceChip ─────────────────────────────────────────────────────────
// Generic outlet/citation mark — name text + small color accent bar, one
// flexible component instead of a hardcoded card per outlet (a reference
// mockup this was adapted from had separate BBC/Nature/NASA cards; here
// the caller supplies the outlet name/color per use).

export const SourceChip: React.FC<{
  name: string;
  position: Point;
  accent?: string;
  delay?: number;
  rotate?: number;
  theme?: Partial<Theme>;
}> = ({ name, position, accent, delay = 0, rotate = 1, theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = springIn(frame, fps, delay);
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%,-50%) rotate(${rotate}deg) scale(${interpolate(p, [0, 1], [0.7, 1])})`,
        opacity: Math.min(p * 2, 1),
        background: t.surface,
        boxShadow: "0 4px 10px rgba(38,35,32,0.2)",
        padding: "10px 18px",
        display: "flex",
        alignItems: "center",
        gap: 10,
      }}
    >
      <div style={{ width: 10, height: 10, background: accent ?? t.primary, borderRadius: 2 }} />
      <span style={{ fontFamily: t.mono, fontWeight: 800, fontStyle: "italic", fontSize: 20, color: t.text }}>{name}</span>
    </div>
  );
};

// ─── IconGrid ───────────────────────────────────────────────────────────
// Repeated-icon stat pattern (the "14M+ lifters" wall): a grid of the same
// small icon popping in staggered, with an optional TornLabel-style count
// chip. Pass any icon element (lucide, SVG, emoji span).

export const IconGrid: React.FC<{
  icon: React.ReactNode;
  rows?: number;
  cols?: number;
  position: Point;
  width?: number;
  height?: number;
  delay?: number;
  /** frames between each icon's pop */
  stagger?: number;
  /** cell indices (row-major) drawn in highlightColor - lets a stat like
   * "1 in 4" be SHOWN (4 of 16 red) instead of just decorated */
  highlightIndices?: number[];
  highlightColor?: string;
  theme?: Partial<Theme>;
}> = ({ icon, rows = 4, cols = 5, position, width = 700, height = 640, delay = 0, stagger = 2, highlightIndices, highlightColor, theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const cellW = width / cols;
  const cellH = height / rows;
  return (
    <div
      style={{
        position: "absolute",
        left: position.x - width / 2,
        top: position.y - height / 2,
        width,
        height,
      }}
    >
      {Array.from({ length: rows * cols }).map((_, i) => {
        const r = Math.floor(i / cols);
        const c = i % cols;
        const p = springIn(frame, fps, delay + i * stagger);
        const jx = (random(`ig-x${i}`) - 0.5) * cellW * 0.25;
        const jy = (random(`ig-y${i}`) - 0.5) * cellH * 0.25;
        const rot = (random(`ig-r${i}`) - 0.5) * 14;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: c * cellW + cellW / 2 + jx,
              top: r * cellH + cellH / 2 + jy,
              transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${interpolate(p, [0, 1], [0, 1])})`,
              opacity: Math.min(p * 2, 1),
              color: highlightIndices?.includes(i) ? (highlightColor ?? t.primary) : t.secondary,
              filter: "drop-shadow(1px 2px 2px rgba(38,35,32,0.25))",
            }}
          >
            {icon}
          </div>
        );
      })}
    </div>
  );
};

// ─── OverlayRegion ──────────────────────────────────────────────────────
// Vox-map treatment: a tinted + diagonally-hatched region highlighted on
// top of a real image (map, photo, chart). Wraps its child; the region is
// an SVG polygon in the child's own coordinate space (0-100 both axes).

export const OverlayRegion: React.FC<{
  /** polygon points in percent coords of the child box, e.g. [[10,20],[40,15],...] */
  region: [number, number][];
  color?: string;
  delay?: number;
  /** id-unique-per-instance so hatch patterns don't collide */
  id?: string;
  children: React.ReactNode;
  theme?: Partial<Theme>;
}> = ({ region, color, delay = 0, id = "region", children, theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const fillP = interpolate(frame - delay, [0, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const c = color ?? t.primary;
  const pts = region.map(([x, y]) => `${x},${y}`).join(" ");
  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      {children}
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <defs>
          <pattern id={`hatch-${id}`} width="3" height="3" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
            <rect width="3" height="3" fill="transparent" />
            <line x1="0" y1="0" x2="0" y2="3" stroke={c} strokeWidth="1.1" />
          </pattern>
        </defs>
        <polygon points={pts} fill={c} opacity={0.35 * fillP} />
        <polygon points={pts} fill={`url(#hatch-${id})`} opacity={0.5 * fillP} />
        <polygon points={pts} fill="none" stroke={c} strokeWidth={0.7} opacity={fillP} />
      </svg>
    </div>
  );
};

// ─── CutoutPhoto ────────────────────────────────────────────────────────
// A pre-processed silhouette cutout PNG (scripts/cutout-sticker.py output:
// background removed along the subject outline + torn white border) placed
// with pop-in and slow ambient drift. THE signature Vox move for people —
// a person in a rectangular box reads as a pasted screenshot; a
// silhouette cutout reads as hand-scissored collage.

export const CutoutPhoto: React.FC<{
  src: string;
  position: Point;
  width: number;
  delay?: number;
  rotate?: number;
  /** ambient drift amplitude in px (0 disables) */
  drift?: number;
  seed?: string;
  theme?: Partial<Theme>;
}> = ({ src, position, width, delay = 0, rotate, drift = 6, seed = "cutout" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = springIn(frame, fps, delay);
  const restRotate = rotate ?? (random(`${seed}-rot`) - 0.5) * 4;
  const s = frame / fps;
  const dx = drift ? Math.sin(s * 0.7 + random(`${seed}-px`) * 6) * drift : 0;
  const dy = drift ? Math.cos(s * 0.55 + random(`${seed}-py`) * 6) * drift * 0.7 : 0;
  return (
    <div
      style={{
        position: "absolute",
        left: position.x + dx,
        top: position.y + dy,
        width,
        transform: `translate(-50%, -50%) rotate(${interpolate(p, [0, 1], [restRotate + 7, restRotate])}deg) scale(${interpolate(p, [0, 1], [0.7, 1])})`,
        opacity: Math.min(p * 2, 1),
        filter: "drop-shadow(0 10px 22px rgba(38,35,32,0.35)) drop-shadow(0 2px 6px rgba(38,35,32,0.2))",
      }}
    >
      <Img src={src} style={{ width: "100%", display: "block" }} />
    </div>
  );
};

// ─── hand-drawn stroke helpers ──────────────────────────────────────────
// Jittered paths that draw themselves via stroke-dashoffset — the marker/
// pen layer of the Vox grammar (scribbled circles, arrows, underlines).

// ─── ScribbleCircle ─────────────────────────────────────────────────────
// Hand-drawn ellipse (1.6 loops, seeded wobble) that draws itself around
// whatever sits at `position`. Use to circle THE thing the narration is
// about the moment it's said.

export const ScribbleCircle: React.FC<{
  position: Point;
  width: number;
  height: number;
  delay?: number;
  color?: string;
  strokeWidth?: number;
  /** frames the draw-on takes */
  drawFrames?: number;
  /**
   * how many times the pen circles around before lifting — 1.6 (default)
   * reads as a natural "circling twice for emphasis" stroke WHILE it's
   * still animating in video, but a still-frame capture freezes it at its
   * finished, fully-overlapped shape, where the >1 loop reads as a messy
   * pinched double-line rather than motion (caught 2026-07-25, a carousel
   * hook slide's circleVisual). Pass 1 for a clean single-pass ellipse in
   * still-image contexts.
   */
  loops?: number;
  seed?: string;
  theme?: Partial<Theme>;
}> = ({ position, width, height, delay = 0, color, strokeWidth = 7, drawFrames = 16, loops = 1.6, seed = "scribble", theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, drawFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (p <= 0) return null;
  const rx = width / 2;
  const ry = height / 2;
  const steps = 64;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2 * loops - Math.PI * 0.3;
    const wobble = 1 + (random(`${seed}-${i}`) - 0.5) * 0.13;
    const drift2 = (i / steps) * 6;
    pts.push(`${Math.cos(a) * rx * wobble},${Math.sin(a) * ry * wobble + drift2}`);
  }
  const path = `M ${pts.join(" L ")}`;
  const totalLen = Math.PI * 2 * loops * Math.max(rx, ry) * 1.15;
  return (
    <svg
      style={{ position: "absolute", left: position.x, top: position.y, overflow: "visible", pointerEvents: "none", transform: "translate(0,0)" }}
      width={1}
      height={1}
    >
      <path
        d={path}
        fill="none"
        stroke={color ?? t.primary}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={totalLen}
        strokeDashoffset={totalLen * (1 - p)}
        opacity={0.9}
      />
    </svg>
  );
};

// ─── ArrowDoodle ────────────────────────────────────────────────────────
// Hand-drawn curved arrow that draws itself from `from` to `to`, ending in
// a loose two-stroke head. The connective tissue between a label and the
// thing it explains — livelier than TornLabel's straight connector.

export const ArrowDoodle: React.FC<{
  from: Point;
  to: Point;
  /** perpendicular bow of the curve; negative bows the other way */
  curve?: number;
  delay?: number;
  color?: string;
  strokeWidth?: number;
  drawFrames?: number;
  seed?: string;
  theme?: Partial<Theme>;
}> = ({ from, to, curve = 60, delay = 0, color, strokeWidth = 6, drawFrames = 14, seed = "arrow", theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, drawFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (p <= 0) return null;
  const mx = (from.x + to.x) / 2;
  const my = (from.y + to.y) / 2;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const cx = mx + nx * curve + (random(`${seed}-c`) - 0.5) * 14;
  const cy = my + ny * curve + (random(`${seed}-c2`) - 0.5) * 14;
  const path = `M ${from.x} ${from.y} Q ${cx} ${cy} ${to.x} ${to.y}`;
  const approxLen = len * 1.25 + Math.abs(curve);
  // arrowhead direction = tangent at the end of the quadratic
  const ang = Math.atan2(to.y - cy, to.x - cx);
  const headLen = 22;
  const h1 = ang + Math.PI * 0.82;
  const h2 = ang - Math.PI * 0.82;
  const headP = interpolate(p, [0.75, 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const c = color ?? t.primary;
  return (
    <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
      <path d={path} fill="none" stroke={c} strokeWidth={strokeWidth} strokeLinecap="round" strokeDasharray={approxLen} strokeDashoffset={approxLen * (1 - p)} opacity={0.9} />
      {headP > 0 && (
        <>
          <line x1={to.x} y1={to.y} x2={to.x + Math.cos(h1) * headLen * headP} y2={to.y + Math.sin(h1) * headLen * headP} stroke={c} strokeWidth={strokeWidth} strokeLinecap="round" opacity={0.9} />
          <line x1={to.x} y1={to.y} x2={to.x + Math.cos(h2) * headLen * headP} y2={to.y + Math.sin(h2) * headLen * headP} stroke={c} strokeWidth={strokeWidth} strokeLinecap="round" opacity={0.9} />
        </>
      )}
    </svg>
  );
};

// ─── HighlightSwipe ─────────────────────────────────────────────────────
// A translucent marker stroke that swipes across behind a word/phrase —
// put it UNDER the text element (render order), timed to when the word is
// spoken. Slightly uneven top/bottom edges so it reads as marker, not a
// rectangle fill.

export const HighlightSwipe: React.FC<{
  position: Point;
  width: number;
  height?: number;
  delay?: number;
  color?: string;
  swipeFrames?: number;
  rotate?: number;
  seed?: string;
  theme?: Partial<Theme>;
}> = ({ position, width, height = 44, delay = 0, color, swipeFrames = 10, rotate = -1.2, seed = "hl", theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, swipeFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (p <= 0) return null;
  const jag = (i: number, amp: number) => (random(`${seed}-${i}`) - 0.5) * amp;
  return (
    <div
      style={{
        position: "absolute",
        left: position.x - width / 2,
        top: position.y - height / 2,
        width: width * p,
        height,
        transform: `rotate(${rotate}deg)`,
        // Defaults to real highlighter yellow, not t.accent (muted gold)
        // or a caller's slide accent (red/blue) — see HIGHLIGHTER_YELLOW's
        // own comment for why (caught 2026-07-24: defaulted to accent
        // color and rendered as a washed pink/lilac wash, not a marker).
        // multiply (not flat opacity) is what makes it read as translucent
        // ink over print rather than a flat color rectangle.
        background: color ?? HIGHLIGHTER_YELLOW,
        opacity: 0.85,
        mixBlendMode: "multiply",
        clipPath: `polygon(0% ${8 + jag(1, 10)}%, 25% ${4 + jag(2, 8)}%, 50% ${7 + jag(3, 8)}%, 75% ${3 + jag(4, 8)}%, 100% ${9 + jag(5, 10)}%, 100% ${92 + jag(6, 10)}%, 75% ${96 + jag(7, 8)}%, 50% ${93 + jag(8, 8)}%, 25% ${97 + jag(9, 8)}%, 0% ${91 + jag(10, 10)}%)`,
      }}
    />
  );
};

// ─── KenBurnsDrift ──────────────────────────────────────────────────────
// Wrapper adding slow ambient scale+translate to any child — collage
// pieces that breathe read as filmed paper, not a static slide. Wrap a
// whole beat's visual group, not individual chips.

export const KenBurnsDrift: React.FC<{
  /** total scale change across `seconds` (1.04 = +4%) */
  zoom?: number;
  /** px of lateral drift across the duration */
  pan?: Point;
  seconds?: number;
  children: React.ReactNode;
}> = ({ zoom = 1.045, pan = { x: -8, y: -12 }, seconds = 10, children }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = Math.min(frame / (seconds * fps), 1);
  const scale = 1 + (zoom - 1) * p;
  return (
    <AbsoluteFill style={{ transform: `scale(${scale}) translate(${pan.x * p}px, ${pan.y * p}px)` }}>
      {children}
    </AbsoluteFill>
  );
};

// ─── Chapter ────────────────────────────────────────────────────────────
// Sequential "one hero moment at a time" pacing (2026-07-14 Meesho
// review). The default choice for ANY beat with 2+ distinct visual ideas
// - cramming an opening, a person, and a reveal into one continuously-
// accumulating frame is the "coming and going too quickly" / "cramming
// explanation into one screen" complaint. Children pop in via their own
// entrance springs as usual, then the WHOLE group crossfades+scales out
// over the last `exitFrames` of this chapter's duration as the next
// chapter's Sequence begins beneath it - screen to screen, not layer on
// layer. Give each chapter at least ~1.5-2s (45-60 frames at 30fps): a
// visual with less than ~0.5s before the next cut reads as a flash, not
// a beat. If content is tied to a late-landing spoken word, extend the
// chapter's tail (a pad frame, a deliberate VO `<break>`) rather than
// cutting away the instant the word ends.

export const Chapter: React.FC<{ from: number; durationInFrames: number; exitFrames?: number; children: React.ReactNode }> =
  ({ from, durationInFrames, exitFrames = 10, children }) => {
    const Inner: React.FC = () => {
      const frame = useCurrentFrame();
      const exitP = interpolate(frame, [durationInFrames - exitFrames, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const scale = interpolate(exitP, [0, 1], [0.94, 1]);
      return <div style={{ position: "absolute", inset: 0, opacity: exitP, transform: `scale(${scale})` }}>{children}</div>;
    };
    return (
      <Sequence from={from} durationInFrames={durationInFrames} layout="none">
        <Inner />
      </Sequence>
    );
  };

// ─── BrowserChrome ──────────────────────────────────────────────────────
// Rounded browser-window frame (traffic-light dots + a URL pill) wrapping
// a screenshot — added 2026-07-15 for "receipt" article screenshots: a
// plain rectangular photo reads as "an image we pasted in," a browser
// frame around it reads as "we're looking at the real page." Same
// pop-in physics as StickerCutout, rounded corners throughout to match
// a real browser window rather than the collage's usual torn/square
// cutout language.

export const BrowserChrome: React.FC<{
  position: Point;
  width: number;
  height: number;
  url?: string;
  children: React.ReactNode;
  delay?: number;
  rotate?: number;
  seed?: string;
  theme?: Partial<Theme>;
}> = ({ position, width, height, url = "x.com/demishassabis", children, delay = 0, rotate, seed = "browser", theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = springIn(frame, fps, delay);
  const restRotate = rotate ?? (random(`${seed}-rot`) - 0.5) * 3;
  const scale = interpolate(p, [0, 1], [0.6, 1]);
  const rot = interpolate(p, [0, 1], [restRotate + 6, restRotate]);
  const barH = Math.round(height * 0.16);
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        width,
        height: height + barH,
        transform: `translate(-50%, -50%) rotate(${rot}deg) scale(${scale})`,
        opacity: Math.min(p * 2, 1),
        background: "#e9e4d8",
        borderRadius: 16,
        overflow: "hidden",
        boxShadow: "0 10px 24px rgba(38,35,32,0.32), 0 2px 8px rgba(38,35,32,0.2)",
      }}
    >
      <div style={{ height: barH, display: "flex", alignItems: "center", gap: barH * 0.25, padding: `0 ${barH * 0.5}px`, background: "#dcd5c4" }}>
        <div style={{ width: barH * 0.32, height: barH * 0.32, borderRadius: "50%", background: "#e5605a" }} />
        <div style={{ width: barH * 0.32, height: barH * 0.32, borderRadius: "50%", background: "#e5b95a" }} />
        <div style={{ width: barH * 0.32, height: barH * 0.32, borderRadius: "50%", background: "#5ec26a" }} />
        <div
          style={{
            marginLeft: barH * 0.4,
            flex: 1,
            height: barH * 0.62,
            borderRadius: barH * 0.31,
            background: "#fdfbf6",
            display: "flex",
            alignItems: "center",
            paddingLeft: barH * 0.5,
            fontFamily: t.font,
            fontSize: barH * 0.42,
            color: t.muted,
            letterSpacing: "0.01em",
          }}
        >
          {url}
        </div>
      </div>
      <div style={{ width: "100%", height, position: "relative" }}>{children}</div>
    </div>
  );
};

// ─── CountUp ────────────────────────────────────────────────────────────
// A stat that actually counts — added 2026-07-15 because static number
// stamps ("10x", "30 DAYS") read as decoration, not data. Ticks from
// `from` to `to` over `durationInFrames`, landing exactly on the beat
// the narration says the number.

export const CountUp: React.FC<{
  to: number;
  from?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  position: Point;
  fontSize?: number;
  color?: string;
  label?: string;
  labelColor?: string;
  delay?: number;
  durationInFrames?: number;
  rotate?: number;
  theme?: Partial<Theme>;
}> = ({ to, from = 0, prefix = "", suffix = "", decimals = 0, position, fontSize = 130, color, label, labelColor, delay = 0, durationInFrames = 22, rotate = 0, theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = springIn(frame, fps, delay);
  const raw = interpolate(frame - delay, [0, durationInFrames], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) rotate(${rotate}deg) scale(${interpolate(p, [0, 1], [0.7, 1])})`,
        opacity: Math.min(p * 2, 1),
        textAlign: "center",
      }}
    >
      <div style={{ fontFamily: t.font, fontSize, color: color ?? t.accent, fontWeight: 900, lineHeight: 1, filter: "drop-shadow(2px 3px 2px rgba(38,35,32,0.3))" }}>
        {prefix}{raw.toFixed(decimals)}{suffix}
      </div>
      {label && (
        <div style={{ fontFamily: t.font, fontSize: Math.max(MIN_FONT_SIZE, fontSize * 0.2), color: labelColor ?? t.text, marginTop: 8, letterSpacing: "0.02em" }}>
          {label}
        </div>
      )}
    </div>
  );
};

// ─── DualBarChart ───────────────────────────────────────────────────────
// Real comparison bars, not text stamps — for claims like "10x the
// Industrial Revolution at 10x the speed": each row grows a short
// baseline bar next to a genuinely longer one, both animating in.

// A bare `${value}${unit}` suffix-only concat (the original DualBarChart
// implementation) renders a currency unit like "$B" as "10$B" — the
// symbol needs to lead the number, not trail it (caught 2026-07-25 on a
// real post: "$10B" showed as "10$B"). Suffix-style units ("x", "%", "T")
// are unaffected and still render as a trailing suffix, same as before.
const CURRENCY_SYMBOLS = ["$", "€", "£", "¥"];
const formatUnitValue = (value: number, unit = "x") => {
  const symbol = CURRENCY_SYMBOLS.find((s) => unit.startsWith(s));
  return symbol ? `${symbol}${value}${unit.slice(symbol.length)}` : `${value}${unit}`;
};

export const DualBarChart: React.FC<{
  rows: { label: string; baseline: number; ai: number; unit?: string }[];
  baselineLabel?: string;
  aiLabel?: string;
  position: Point;
  width?: number;
  rowHeight?: number;
  gap?: number;
  delay?: number;
  stagger?: number;
  baselineColor?: string;
  aiColor?: string;
  /** draws one hand-drawn ArrowDoodle from the first row's baseline-bar end to its ai-bar end — the "look at the jump" cue (documentary-annotation pass, 2026-07-25). First row only, to avoid clutter on multi-row charts. */
  showJumpArrow?: boolean;
  seed?: string;
  theme?: Partial<Theme>;
}> = ({
  rows,
  baselineLabel = "BEFORE",
  aiLabel = "NOW",
  position,
  width = 820,
  rowHeight = 130,
  gap = 46,
  delay = 0,
  stagger = 16,
  baselineColor,
  aiColor,
  showJumpArrow,
  seed = "dualbar",
  theme: tp,
}) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const maxAi = Math.max(...rows.map((r) => r.ai));
  const totalH = rows.length * rowHeight + (rows.length - 1) * gap;
  const barTrack = width - 210;
  const containerLeft = position.x - width / 2;
  const containerTop = position.y - totalH / 2;
  // Row-0 bar-end geometry, replicated from the flex layout below, so
  // showJumpArrow can point at the actual rendered bar ends without a DOM
  // measurement — same "canvas-absolute coordinates" convention every
  // other paper.tsx primitive uses (see the repo's own known-gotchas doc).
  const row0 = rows[0];
  const row0P = row0 ? springIn(frame, fps, delay) : 0;
  const row0BaseFrac = row0 ? row0.baseline / maxAi : 0;
  const row0AiFrac = row0 ? row0.ai / maxAi : 0;
  const labelBlockH = rowHeight * 0.19 + 6;
  const baselineBarCenterY = labelBlockH + (rowHeight * 0.19) / 2;
  const aiBarTop = labelBlockH + rowHeight * 0.19 + 8;
  const aiBarCenterY = aiBarTop + (rowHeight * 0.32) / 2;
  // Relative to the container div's own box (rendered as a child of it
  // below), NOT canvas-absolute — ArrowDoodle's SVG fills its nearest
  // positioned ancestor (this container), so its own (0,0) already IS the
  // container's top-left corner, same local space the row divs above use.
  //
  // Tried and reverted (2026-07-25, in order): starting the arrow at the
  // raw bar-edge (crosses baselineLabel's text, since the label sits at
  // that exact height immediately to the right of the bar — no curve
  // direction/size avoids this, it's a fixed endpoint problem, not a
  // path-shape one); lifting the start point above the row (still crosses
  // the label because the path must transition through the label's
  // y-band somewhere in its x-range on the way to the lower/further-right
  // ai-bar endpoint); estimating the label's rendered width and starting
  // the arrow after it (works only when the bars differ enough in length
  // to leave room — for two CLOSE values, like 41.3 vs 74.1, the
  // estimated start point can land to the RIGHT of the ai bar's own end,
  // producing a tiny backwards squiggle instead of a jump).
  //
  // Fix that actually holds regardless of label length or how close the
  // two values are: don't route through the row's text-occupied space at
  // all. Both endpoints sit at the SAME fixed y, just below row0's own
  // bottom edge (below aiLabel, in the panel's genuinely empty margin) —
  // the arc bows further down into that empty space, never re-entering
  // any row's y-range, so it can't cross text no matter what either label
  // says. x positions still track each bar's real end, so it still reads
  // as "this value jumped to that value," just via an under-arc instead
  // of a direct diagonal.
  // +16 wasn't enough clearance in practice: row0's actual rendered
  // content (r.label + baseline row + ai row + aiLabel, stacked via
  // normal document flow with browser-default line-heights, not exactly
  // proportional to the rowHeight layout parameter) runs to roughly
  // rowHeight+13 on its own before any buffer — +16 left aiLabel's text
  // and the arrow's stroke width visually touching (caught 2026-07-25).
  // +40 gives real breathing room instead of a razor-thin margin.
  const belowRowY = rowHeight + 40;
  const jumpArrowFrom = { x: 4 + barTrack * row0BaseFrac, y: belowRowY };
  const jumpArrowTo = { x: 4 + barTrack * row0AiFrac, y: belowRowY };
  // ArrowDoodle's own <svg> sizes itself to 100% of this wrapping div —
  // and an SVG root's default overflow is `hidden` per spec (unlike
  // ordinary elements), so anything drawn below the div's own height gets
  // silently clipped even with no explicit overflow CSS anywhere (caught
  // 2026-07-25: the below-row arrow rendered completely invisible, not
  // just misplaced, until this was extended). Grow the container to
  // cover the arrow's own extent whenever it's in play.
  const containerHeight = showJumpArrow ? Math.max(totalH, belowRowY + rowHeight * 0.3) : totalH;
  return (
    <div style={{ position: "absolute", left: containerLeft, top: containerTop, width, height: containerHeight }}>
      {rows.map((r, i) => {
        const p = springIn(frame, fps, delay + i * stagger);
        const baseFrac = interpolate(p, [0, 1], [0, r.baseline / maxAi]);
        const aiFrac = interpolate(p, [0, 1], [0, r.ai / maxAi]);
        const y = i * (rowHeight + gap);
        return (
          <div key={i} style={{ position: "absolute", top: y, left: 0, width: "100%", height: rowHeight, opacity: Math.min(p * 2, 1) }}>
            <div style={{ fontFamily: t.font, fontSize: Math.max(MIN_FONT_SIZE, rowHeight * 0.19), color: t.text, marginBottom: 6, letterSpacing: "0.02em" }}>
              {r.label}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
              <div style={{ width: 4 + barTrack * baseFrac, height: rowHeight * 0.19, background: baselineColor ?? t.muted, borderRadius: 4 }} />
              <div style={{ fontFamily: t.font, fontSize: Math.max(MIN_FONT_SIZE, rowHeight * 0.18), color: t.muted }}>{baselineLabel}</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  width: 4 + barTrack * aiFrac,
                  height: rowHeight * 0.32,
                  background: aiColor ?? t.primary,
                  borderRadius: 6,
                  boxShadow: "1px 3px 4px rgba(38,35,32,0.3)",
                }}
              />
              <div style={{ fontFamily: t.font, fontSize: Math.max(MIN_FONT_SIZE, rowHeight * 0.2), color: aiColor ?? t.primary, fontWeight: 900 }}>
                {formatUnitValue(r.ai, r.unit)}
              </div>
            </div>
            <div style={{ fontFamily: t.font, fontSize: Math.max(MIN_FONT_SIZE, rowHeight * 0.17), color: t.muted, marginTop: 4 }}>{aiLabel}</div>
          </div>
        );
      })}
      {showJumpArrow && row0 && row0P > 0.85 && (
        <ArrowDoodle
          from={jumpArrowFrom}
          to={jumpArrowTo}
          // POSITIVE curve bows this DOWN (away from the row, further
          // into the empty margin below it) — from/to now share the same
          // y just below the row, so a downward bow is what keeps the
          // whole arc clear of row content; an upward bow would pull the
          // peak back up toward aiLabel's text.
          curve={rowHeight * 0.22}
          color={aiColor ?? t.primary}
          delay={delay + stagger + 4}
          seed={`${seed}-jump-arrow`}
          theme={tp}
        />
      )}
    </div>
  );
};

// ─── RaceTrack ──────────────────────────────────────────────────────────
// Replaces a static 2x2 logo grid with actual racing motion for "an
// intense global race" — each entrant's marker slides along its own
// lane toward a shared vertical finish line, arriving staggered so no
// single lab visually "wins" (the article doesn't say one does).

export const RaceTrack: React.FC<{
  entrants: { icon: React.ReactNode; label?: string }[];
  position: Point;
  width?: number;
  laneHeight?: number;
  delay?: number;
  stagger?: number;
  raceFrames?: number;
  finishFrac?: number;
  seed?: string;
  theme?: Partial<Theme>;
}> = ({ entrants, position, width = 860, laneHeight = 130, delay = 0, stagger = 6, raceFrames = 46, finishFrac = 0.82, seed = "race", theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalH = entrants.length * laneHeight;
  return (
    <div style={{ position: "absolute", left: position.x - width / 2, top: position.y - totalH / 2, width, height: totalH }}>
      {/* lane rules */}
      {entrants.map((_, i) => (
        <div
          key={`lane-${i}`}
          style={{ position: "absolute", top: i * laneHeight + laneHeight / 2, left: 0, width: "100%", height: 2, background: "rgba(38,35,32,0.14)" }}
        />
      ))}
      {/* finish line */}
      <div style={{ position: "absolute", top: 0, left: `${finishFrac * 100}%`, width: 3, height: totalH, background: t.primary, opacity: 0.55 }} />
      {entrants.map((e, i) => {
        const startDelay = delay + i * stagger;
        const jitterSpeed = 0.88 + random(`${seed}-spd${i}`) * 0.3;
        const localFrame = Math.max(0, frame - startDelay);
        const frac = interpolate(localFrame, [0, raceFrames * jitterSpeed], [0, finishFrac], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const pop = springIn(frame, fps, startDelay);
        const y = i * laneHeight + laneHeight / 2;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              top: y,
              left: `${frac * 100}%`,
              transform: `translate(-50%, -50%) scale(${interpolate(pop, [0, 1], [0.6, 1])})`,
              opacity: Math.min(pop * 2, 1),
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6,
            }}
          >
            <div
              style={{
                width: laneHeight * 0.62,
                height: laneHeight * 0.62,
                borderRadius: "50%",
                background: "#fdfbf6",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "1px 3px 6px rgba(38,35,32,0.3)",
                padding: laneHeight * 0.1,
              }}
            >
              {e.icon}
            </div>
            {/* motion streak trailing behind */}
            <div
              style={{
                position: "absolute",
                right: laneHeight * 0.34,
                top: "50%",
                transform: "translateY(-50%)",
                width: 30 + frac * 20,
                height: 4,
                background: "linear-gradient(90deg, transparent, rgba(38,35,32,0.25))",
                borderRadius: 2,
              }}
            />
          </div>
        );
      })}
    </div>
  );
};

// ─── ProgressTimeline ───────────────────────────────────────────────────
// A horizontal day/month tracker with a fill bar and a moving marker —
// for claims with a concrete duration ("tested for 30 days", "updated
// every few months") instead of just a text stamp.

export const ProgressTimeline: React.FC<{
  totalUnits: number;
  unitLabel: string;
  position: Point;
  width?: number;
  height?: number;
  tickEvery?: number;
  delay?: number;
  durationInFrames?: number;
  fillColor?: string;
  seed?: string;
  theme?: Partial<Theme>;
}> = ({ totalUnits, unitLabel, position, width = 820, height = 64, tickEvery, delay = 0, durationInFrames = 40, fillColor, seed = "timeline", theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = springIn(frame, fps, delay);
  const fillFrac = interpolate(frame - delay, [0, durationInFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const tickStep = tickEvery ?? Math.max(1, Math.round(totalUnits / 10));
  const ticks = Math.floor(totalUnits / tickStep);
  return (
    <div
      style={{
        position: "absolute",
        left: position.x - width / 2,
        top: position.y - height / 2,
        width,
        opacity: Math.min(p * 2, 1),
        transform: `scale(${interpolate(p, [0, 1], [0.94, 1])})`,
      }}
    >
      <div style={{ position: "relative", width: "100%", height: height * 0.4, background: "rgba(38,35,32,0.09)", borderRadius: height * 0.2, overflow: "hidden" }}>
        <div style={{ width: `${fillFrac * 100}%`, height: "100%", background: fillColor ?? t.primary, borderRadius: height * 0.2 }} />
        {Array.from({ length: ticks + 1 }).map((_, i) => (
          <div
            key={i}
            style={{ position: "absolute", left: `${(i / ticks) * 100}%`, top: 0, width: 2, height: "100%", background: "rgba(247,242,231,0.6)" }}
          />
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          left: `${fillFrac * 100}%`,
          top: -height * 0.32,
          transform: "translateX(-50%)",
          fontFamily: t.font,
          fontSize: Math.max(MIN_FONT_SIZE, height * 0.32),
          color: fillColor ?? t.primary,
          fontWeight: 900,
          whiteSpace: "nowrap",
        }}
      >
        {Math.round(fillFrac * totalUnits)} / {totalUnits} {unitLabel}
      </div>
    </div>
  );
};

// ─── ArcChart ───────────────────────────────────────────────────────────
// Parliament-style proportional arc/donut chart — genuinely distinct from
// DualBarChart (two-bar comparison) and RaceTrack (competitive motion):
// for "X% vs Y% vs Z% of a whole" claims where the shape of a share
// matters more than a magnitude comparison (2026-07-25, component-
// library extension).

export const ArcChart: React.FC<{
  segments: { value: number; color: string; label?: string }[];
  position: Point;
  radius?: number;
  strokeWidth?: number;
  delay?: number;
  stagger?: number;
  theme?: Partial<Theme>;
}> = ({ segments, position, radius = 140, strokeWidth = 28, delay = 0, stagger = 10, theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const total = segments.reduce((s, seg) => s + seg.value, 0) || 1;
  const circumference = Math.PI * radius; // half-circle (arc chart, not full donut)
  let cursor = 0;
  return (
    <div style={{ position: "absolute", left: position.x - radius - strokeWidth, top: position.y - radius - strokeWidth }}>
      <svg width={(radius + strokeWidth) * 2} height={radius + strokeWidth * 2} viewBox={`0 0 ${(radius + strokeWidth) * 2} ${radius + strokeWidth * 2}`}>
        <path
          d={`M ${strokeWidth} ${radius + strokeWidth} A ${radius} ${radius} 0 0 1 ${radius * 2 + strokeWidth} ${radius + strokeWidth}`}
          fill="none"
          stroke={t.surfaceAlt}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        {segments.map((seg, i) => {
          const p = springIn(frame, fps, delay + i * stagger);
          const frac = seg.value / total;
          const segLen = circumference * frac * Math.min(p, 1);
          const offset = circumference * (cursor / total);
          cursor += seg.value;
          return (
            <path
              key={i}
              d={`M ${strokeWidth} ${radius + strokeWidth} A ${radius} ${radius} 0 0 1 ${radius * 2 + strokeWidth} ${radius + strokeWidth}`}
              fill="none"
              stroke={seg.color}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={`${segLen} ${circumference}`}
              strokeDashoffset={-offset}
            />
          );
        })}
      </svg>
      {segments.some((s) => s.label) && (
        <div style={{ display: "flex", gap: 16, justifyContent: "center", marginTop: 4, flexWrap: "wrap", maxWidth: radius * 2 + strokeWidth * 2 }}>
          {segments.map(
            (seg, i) =>
              seg.label && (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 6, fontFamily: t.font, fontSize: 15, fontWeight: 800, color: t.text }}>
                  <div style={{ width: 12, height: 12, background: seg.color, borderRadius: 2 }} />
                  {seg.label} ({Math.round((seg.value / total) * 100)}%)
                </div>
              )
          )}
        </div>
      )}
    </div>
  );
};

// ─── RankingList ────────────────────────────────────────────────────────
// Static numbered leaderboard rows, rank number + label + proportional
// bar — distinct from RaceTrack's animated racing-lanes metaphor: use
// this for "top N by Y" claims that don't want to imply motion or a
// competitive race, just an ordered comparison.

export const RankingList: React.FC<{
  rows: { label: string; value: number }[];
  position: Point;
  width?: number;
  rowHeight?: number;
  delay?: number;
  stagger?: number;
  barColor?: string;
  theme?: Partial<Theme>;
}> = ({ rows, position, width = 700, rowHeight = 68, delay = 0, stagger = 8, barColor, theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const maxVal = Math.max(...rows.map((r) => r.value)) || 1;
  const totalH = rows.length * rowHeight;
  const barTrack = width - 220;
  return (
    <div style={{ position: "absolute", left: position.x - width / 2, top: position.y - totalH / 2, width, height: totalH }}>
      {rows.map((r, i) => {
        const p = springIn(frame, fps, delay + i * stagger);
        const frac = interpolate(p, [0, 1], [0, r.value / maxVal]);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              top: i * rowHeight,
              left: 0,
              width: "100%",
              height: rowHeight - 12,
              display: "flex",
              alignItems: "center",
              gap: 14,
              opacity: Math.min(p * 2, 1),
              transform: `translateX(${interpolate(p, [0, 1], [-20, 0])}px)`,
            }}
          >
            <div style={{ fontFamily: t.font, fontWeight: 800, fontSize: 20, color: t.muted, width: 30 }}>{String(i + 1).padStart(2, "0")}</div>
            <div style={{ fontFamily: t.mono, fontWeight: 700, fontSize: 18, color: t.text, width: 140, flexShrink: 0 }}>{r.label}</div>
            <div style={{ height: 14, width: barTrack * frac, background: barColor ?? t.primary, borderRadius: 3, boxShadow: "1px 2px 3px rgba(38,35,32,0.25)" }} />
          </div>
        );
      })}
    </div>
  );
};

// ─── CounterCard ────────────────────────────────────────────────────────
// Boxed label + big mono number panel — a thin wrapper around the
// existing CountUp (reuses its count-up animation, adds the card/label
// chrome around it) rather than reimplementing counting logic.

export const CounterCard: React.FC<{
  to: number;
  label: string;
  prefix?: string;
  suffix?: string;
  position: Point;
  width?: number;
  delay?: number;
  color?: string;
  theme?: Partial<Theme>;
}> = ({ to, label, prefix = "", suffix = "", position, width = 340, delay = 0, color, theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = springIn(frame, fps, delay);
  // Fixed height with the label TOP-anchored (not vertically centered) —
  // centering both the label and CountUp's own independently-positioned
  // number around the same box center collided the two (caught 2026-07-25
  // building this: "1245000" overlapped "TOTAL IMPACT"). Explicit offsets
  // from the box top keep them clearly stacked regardless of digit count.
  const height = 170;
  const top = position.y - height / 2;
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: position.x,
          top: position.y,
          width,
          height,
          transform: `translate(-50%,-50%) scale(${interpolate(p, [0, 1], [0.85, 1])})`,
          opacity: Math.min(p * 2, 1),
          background: t.surface,
          border: `1px solid ${t.surfaceAlt}`,
          boxShadow: "0 6px 16px rgba(38,35,32,0.18)",
        }}
      >
        <div style={{ position: "absolute", left: 24, top: 22, fontFamily: t.font, fontSize: 14, fontWeight: 800, letterSpacing: "0.08em", color: t.muted }}>
          {label.toUpperCase()}
        </div>
      </div>
      <CountUp to={to} prefix={prefix} suffix={suffix} position={{ x: position.x, y: top + 108 }} fontSize={44} color={color ?? t.text} delay={delay} theme={tp} />
    </>
  );
};

// ─── EventTimeline ──────────────────────────────────────────────────────
// Horizontal line with dated milestone nodes, alternating above/below —
// distinct from ProgressTimeline (a single fill-bar duration tracker):
// this is for a SEQUENCE of discrete dated events, not one quantity
// filling toward a total.

export const EventTimeline: React.FC<{
  events: { date: string; label: string }[];
  position: Point;
  width?: number;
  delay?: number;
  stagger?: number;
  accent?: string;
  theme?: Partial<Theme>;
}> = ({ events, position, width = 860, delay = 0, stagger = 10, accent, theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lineP = springIn(frame, fps, delay);
  const ink = accent ?? t.primary;
  return (
    <div style={{ position: "absolute", left: position.x - width / 2, top: position.y - 70, width, height: 140 }}>
      <div
        style={{
          position: "absolute",
          top: 70,
          left: 0,
          width: `${Math.min(lineP, 1) * 100}%`,
          height: 3,
          background: t.text,
          borderRadius: 2,
        }}
      />
      {events.map((ev, i) => {
        const n = events.length;
        const x = n > 1 ? (i / (n - 1)) * width : width / 2;
        const above = i % 2 === 0;
        const p = springIn(frame, fps, delay + 6 + i * stagger);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: 70,
              transform: `translate(-50%,-50%) scale(${interpolate(p, [0, 1], [0.5, 1])})`,
              opacity: Math.min(p * 2, 1),
              display: "flex",
              flexDirection: above ? "column-reverse" : "column",
              alignItems: "center",
              gap: 8,
            }}
          >
            <div style={{ width: 18, height: 18, borderRadius: "50%", border: `4px solid ${ink}`, background: t.surface, boxShadow: "0 2px 5px rgba(38,35,32,0.25)" }} />
            <div style={{ display: "flex", flexDirection: above ? "column-reverse" : "column", alignItems: "center", gap: 4 }}>
              <div style={{ fontFamily: t.font, fontWeight: 800, fontSize: 15, color: t.surface, background: ink, padding: "2px 8px" }}>{ev.date}</div>
              <div style={{ fontFamily: t.mono, fontSize: 14, color: t.muted, width: 110, textAlign: "center" }}>{ev.label}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ─── ColorBlockBackground ───────────────────────────────────────────────
// Added 2026-07-15 studying a RoyDMedia breakdown of Ali Abdaal's editing
// style: instead of the cream paper ground for every scene, each section
// gets its own bold flat color (teal/red/gold/blue), still grained so it
// reads as paper, not a flat UI slide. Use per-scene, cycling colors —
// white-bordered StickerCutouts and cream-text labels read fine on any of
// them; dark-ink text (T.text) does not and should switch to cream here.

export const ColorBlockBackground: React.FC<{ color: string; grainOpacity?: number; children?: React.ReactNode }> = ({ color, grainOpacity = 0.35, children }) => (
  <AbsoluteFill style={{ backgroundColor: color }}>
    <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: grainOpacity, mixBlendMode: "overlay" }}>
      <filter id="colorblock-grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" stitchTiles="stitch" />
        <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.4 0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#colorblock-grain)" />
    </svg>
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,0.2) 100%)" }} />
    {children}
  </AbsoluteFill>
);

// ─── BlueprintBackground ────────────────────────────────────────────────
// Sibling to ColorBlockBackground (2026-07-25) — dark navy ground + a
// white hairline grid, for schematic/verification/technical-spec beats
// (the "blueprint" register from the component-library reference). Same
// grain recipe as ColorBlockBackground, white-tinted, at lower opacity
// since it needs to stay legible over a much darker ground.

export const BlueprintBackground: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#16305c" }}>
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: 0.18 }}>
        <defs>
          <pattern id="blueprint-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#ffffff" strokeWidth={1} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#blueprint-grid)" />
      </svg>
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: 0.2, mixBlendMode: "overlay" }}>
        <filter id="blueprint-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.4 0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#blueprint-grain)" />
      </svg>
      <VignetteOverlay strength={0.35} />
      {children}
    </AbsoluteFill>
  );
};

// ─── DarkArchivalBackground ─────────────────────────────────────────────
// Near-black ground + the same two-octave grain recipe as PaperBackground
// (re-tinted for a dark ground) — for classified/archival/redacted-file
// beats where the warm cream ground would fight the tone. Cream-ink text
// (t.surface) reads on this, t.text (dark ink) does not — same caveat
// ColorBlockBackground already documents for its own dark-ish tints.

export const DarkArchivalBackground: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#161412" }}>
      <svg width="100%" height="100%" style={{ position: "absolute", inset: 0, opacity: 0.5, mixBlendMode: "overlay" }}>
        <filter id="dark-archival-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.25 0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#dark-archival-grain)" />
      </svg>
      {/* faint horizontal scan-line banding — reads as old archival film/
          fax stock rather than a plain dark UI background */}
      <AbsoluteFill
        style={{
          opacity: 0.12,
          backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, #fff 2px, #fff 4px)",
        }}
      />
      <VignetteOverlay strength={0.4} />
      {children}
    </AbsoluteFill>
  );
};

// ─── PageCurl ────────────────────────────────────────────────────────────
// The torn-paper-corner-peels-back transition between sections in the
// RoyDMedia/Ali-Abdaal reference — a flap covering the frame rotates away
// on a hinge (like a page turning) with a highlight+shadow band along its
// trailing edge, revealing the new scene underneath. Mount at the START
// of a Sequence (first ~15-20 frames) so it peels open onto that scene.

export const PageCurl: React.FC<{
  color?: string;
  direction?: "left" | "right";
  durationInFrames?: number;
  theme?: Partial<Theme>;
}> = ({ color, direction = "left", durationInFrames = 18, theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, durationInFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const sign = direction === "left" ? -1 : 1;
  const rotate = interpolate(p, [0, 1], [0, sign * 100]);
  const originSide = direction === "left" ? "left" : "right";
  const edgeSide = direction === "left" ? "right" : "left";
  if (p >= 1) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", perspective: 1800, zIndex: 50 }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: color ?? t.surface,
          transformOrigin: `${originSide} center`,
          transform: `rotateY(${rotate}deg)`,
          opacity: interpolate(p, [0, 0.82, 1], [1, 1, 0]),
          boxShadow: "0 0 70px rgba(0,0,0,0.55)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            [edgeSide]: 0,
            width: 46,
            background: `linear-gradient(${direction === "left" ? "90deg" : "270deg"}, rgba(255,255,255,0) 0%, rgba(255,255,255,0.55) 55%, rgba(0,0,0,0.3) 100%)`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ─── LetterTiles ─────────────────────────────────────────────────────────
// A word spelled out with each letter as its own colored scrap-paper tile
// (the "ransom note" title treatment from the same reference) instead of
// one solid label chip — for a single punchy word ("AGI", "FRONTIER").

const TILE_COLORS = ["#c2402a", "#c9973a", "#3d6fb4", "#5a9e6f", "#a85fb0", "#d68a3a"];

export const LetterTiles: React.FC<{
  text: string;
  position: Point;
  tileSize?: number;
  gap?: number;
  delay?: number;
  stagger?: number;
  colors?: string[];
  seed?: string;
  theme?: Partial<Theme>;
}> = ({ text, position, tileSize = 90, gap = 8, delay = 0, stagger = 3, colors = TILE_COLORS, seed = "tiles", theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const chars = text.split("");
  const totalW = chars.length * (tileSize + gap) - gap;
  return (
    <div style={{ position: "absolute", left: position.x - totalW / 2, top: position.y - tileSize / 2, width: totalW, height: tileSize, display: "flex", gap }}>
      {chars.map((ch, i) => {
        const p = springIn(frame, fps, delay + i * stagger);
        const rot = (random(`${seed}-r${i}`) - 0.5) * 24;
        const color = colors[i % colors.length];
        return (
          <div
            key={i}
            style={{
              width: tileSize,
              height: tileSize,
              transform: `rotate(${rot}deg) scale(${interpolate(p, [0, 1], [0.4, 1])}) translateY(${interpolate(p, [0, 1], [-30, 0])}px)`,
              opacity: Math.min(p * 2, 1),
              background: color,
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "2px 3px 4px rgba(38,35,32,0.35)",
              fontFamily: t.font,
              fontSize: tileSize * 0.62,
              color: "#fdfbf6",
              textTransform: "uppercase",
            }}
          >
            {ch}
          </div>
        );
      })}
    </div>
  );
};

// ─── OldFilmStutter ──────────────────────────────────────────────────────
// The "FPS-lag" B-roll treatment from the same reference: hold each frame
// for several output frames (a stepped, not continuous, sample of time)
// plus grayscale/contrast and a per-hold jitter, so an archival photo/clip
// reads as scratchy old low-frame-rate footage instead of smooth modern
// video. Wrap an Img/video child with it.

export const OldFilmStutter: React.FC<{
  children: React.ReactNode;
  holdFrames?: number;
  jitter?: number;
  grayscale?: boolean;
  seed?: string;
}> = ({ children, holdFrames = 3, jitter = 4, grayscale = true, seed = "film" }) => {
  const frame = useCurrentFrame();
  const steppedFrame = Math.floor(frame / holdFrames);
  const jx = (random(`${seed}-jx-${steppedFrame}`) - 0.5) * jitter;
  const jy = (random(`${seed}-jy-${steppedFrame}`) - 0.5) * jitter;
  const flicker = 0.92 + random(`${seed}-fl-${steppedFrame}`) * 0.12;
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        transform: `translate(${jx}px, ${jy}px)`,
        filter: `${grayscale ? "grayscale(1) " : ""}contrast(1.15) brightness(${flicker})`,
      }}
    >
      {children}
    </div>
  );
};

// ─── PHOTO_FILTERS ──────────────────────────────────────────────────────
// Named CSS filter strings for a plain STATIC color/print treatment on
// any <Img>/CutoutPhoto — distinct from OldFilmStutter above (which is an
// animated frame-stutter effect): use these when the beat wants a color
// mood shift without the archival-footage motion (2026-07-25, component-
// library extension). Apply via style={{ filter: PHOTO_FILTERS.sepia }}.

export const PHOTO_FILTERS = {
  duotoneYellow: "grayscale(1) sepia(1) hue-rotate(10deg) saturate(3) contrast(1.2)",
  duotoneBlue: "grayscale(1) sepia(1) hue-rotate(180deg) saturate(4) contrast(1.2)",
  sepia: "sepia(0.8) contrast(1.1) brightness(0.9)",
  bw: "grayscale(1) contrast(1.2)",
} as const;

// ─── HalftoneOverlay ────────────────────────────────────────────────────
// Dot-pattern radial-gradient overlay for a print-halftone look — lay
// over a photo/child, does not itself render the photo.

export const HalftoneOverlay: React.FC<{ dotSize?: number; opacity?: number; color?: string }> = ({ dotSize = 4, opacity = 0.5, color = "#000000" }) => (
  <div
    style={{
      position: "absolute",
      inset: 0,
      opacity,
      mixBlendMode: "overlay",
      backgroundImage: `radial-gradient(circle, ${color} 1px, transparent 1px)`,
      backgroundSize: `${dotSize}px ${dotSize}px`,
      pointerEvents: "none",
    }}
  />
);

// ─── PolaroidPhoto ──────────────────────────────────────────────────────
// Added 2026-07-15 for the "girl's scrapbook" reference moodboard: a thick
// bottom border (not StickerCutout's even border) plus an optional
// handwritten caption underneath — the "Summer's Here" / instant-camera
// framing those references share. Sits more crooked than StickerCutout by
// default (real polaroids get tossed onto a page, not placed square).

export const PolaroidPhoto: React.FC<{
  src: string;
  position: Point;
  width: number;
  /** photo height — defaults to a 4:3.3-ish instant-photo ratio */
  height?: number;
  caption?: string;
  delay?: number;
  rotate?: number;
  seed?: string;
  theme?: Partial<Theme>;
}> = ({ src, position, width, height, caption, delay = 0, rotate, seed = "polaroid", theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = springIn(frame, fps, delay);
  const restRotate = rotate ?? (random(`${seed}-rot`) - 0.5) * 9;
  const photoH = height ?? width * 0.82;
  const sideBorder = Math.round(width * 0.06);
  const bottomBorder = Math.round(width * 0.22);
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        width,
        transform: `translate(-50%, -50%) rotate(${interpolate(p, [0, 1], [restRotate + 10, restRotate])}deg) scale(${interpolate(p, [0, 1], [0.6, 1])})`,
        opacity: Math.min(p * 2, 1),
        background: "#fdfbf6",
        padding: `${sideBorder}px ${sideBorder}px ${bottomBorder}px`,
        boxShadow: "0 8px 20px rgba(38,35,32,0.32), 0 2px 6px rgba(38,35,32,0.2)",
      }}
    >
      <Img src={src} style={{ width: "100%", height: photoH, objectFit: "cover", display: "block" }} />
      {caption && (
        <div
          style={{
            marginTop: bottomBorder * 0.22,
            textAlign: "center",
            fontFamily: HAND_FONT,
            fontStyle: "italic",
            fontWeight: 700,
            fontSize: bottomBorder * 0.5,
            color: t.text,
            transform: "rotate(-1deg)",
          }}
        >
          {caption}
        </div>
      )}
    </div>
  );
};

// ─── DoodleStar ─────────────────────────────────────────────────────────
// Hand-cut-feeling 5-point star sticker (per-point jitter, not a perfect
// vector star) — scrapbook filler decoration, place a few near a headline
// or photo corner.

export const DoodleStar: React.FC<{
  position: Point;
  size?: number;
  color?: string;
  delay?: number;
  rotate?: number;
  filled?: boolean;
  seed?: string;
  theme?: Partial<Theme>;
}> = ({ position, size = 60, color, delay = 0, rotate, filled = true, seed = "star", theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = springIn(frame, fps, delay);
  const restRotate = rotate ?? (random(`${seed}-rot`) - 0.5) * 30;
  const c = color ?? t.accent;
  const spikes = 5;
  const pts: string[] = [];
  for (let i = 0; i < spikes * 2; i++) {
    const r = i % 2 === 0 ? 1 : 0.42;
    const jitter = 1 + (random(`${seed}-p${i}`) - 0.5) * 0.12;
    const a = (i / (spikes * 2)) * Math.PI * 2 - Math.PI / 2;
    pts.push(`${Math.cos(a) * r * jitter * 50},${Math.sin(a) * r * jitter * 50}`);
  }
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        width: size,
        height: size,
        transform: `translate(-50%, -50%) rotate(${interpolate(p, [0, 1], [restRotate + 60, restRotate])}deg) scale(${interpolate(p, [0, 1], [0, 1])})`,
        opacity: Math.min(p * 2, 1),
        filter: "drop-shadow(1px 2px 2px rgba(38,35,32,0.25))",
      }}
    >
      <svg viewBox="-50 -50 100 100" width="100%" height="100%">
        <polygon points={pts.join(" ")} fill={filled ? c : "none"} stroke={c} strokeWidth={filled ? 0 : 6} strokeLinejoin="round" />
      </svg>
    </div>
  );
};

// ─── DoodleHeart ────────────────────────────────────────────────────────
// Filled heart sticker with a gentle heartbeat pulse after landing.

export const DoodleHeart: React.FC<{
  position: Point;
  size?: number;
  color?: string;
  delay?: number;
  rotate?: number;
  seed?: string;
  theme?: Partial<Theme>;
}> = ({ position, size = 60, color, delay = 0, rotate, seed = "heart", theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = springIn(frame, fps, delay);
  const rel = Math.max(0, frame - delay);
  const beat = 1 + Math.max(0, Math.sin(rel / 8)) * 0.06 * Math.min(1, p);
  const restRotate = rotate ?? (random(`${seed}-rot`) - 0.5) * 20;
  const c = color ?? t.primary;
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        width: size,
        height: size,
        transform: `translate(-50%, -50%) rotate(${restRotate}deg) scale(${interpolate(p, [0, 1], [0, 1]) * beat})`,
        opacity: Math.min(p * 2, 1),
        filter: "drop-shadow(1px 2px 2px rgba(38,35,32,0.25))",
      }}
    >
      <svg viewBox="0 0 32 29" width="100%" height="100%">
        <path
          d="M16 29 C4 20 0 13 0 8 C0 3 3 0 7 0 C10 0 13 2 16 6 C19 2 22 0 25 0 C29 0 32 3 32 8 C32 13 28 20 16 29 Z"
          fill={c}
        />
      </svg>
    </div>
  );
};

// ─── Sparkle ────────────────────────────────────────────────────────────
// Small 4-point twinkle (the "✦" scrapbook filler) with a gentle scale
// twinkle loop once it lands — scatter a few around a photo or headline,
// staggered, rather than one big one.

export const Sparkle: React.FC<{
  position: Point;
  size?: number;
  color?: string;
  delay?: number;
  seed?: string;
  theme?: Partial<Theme>;
}> = ({ position, size = 34, color, delay = 0, seed = "sparkle", theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = springIn(frame, fps, delay);
  const rel = Math.max(0, frame - delay);
  const twinkle = 1 + Math.sin(rel / 10 + random(`${seed}-ph`) * 6) * 0.15 * Math.min(1, p);
  const c = color ?? t.accent;
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        width: size,
        height: size,
        transform: `translate(-50%, -50%) rotate(${(random(`${seed}-r`) - 0.5) * 40}deg) scale(${interpolate(p, [0, 1], [0, 1]) * twinkle})`,
        opacity: Math.min(p * 2, 1),
      }}
    >
      <svg viewBox="-50 -50 100 100" width="100%" height="100%">
        <path
          d="M0 -50 C4 -10 10 -4 50 0 C10 4 4 10 0 50 C-4 10 -10 4 -50 0 C-10 -4 -4 -10 0 -50 Z"
          fill={c}
        />
      </svg>
    </div>
  );
};

// ─── SpeechBubble ───────────────────────────────────────────────────────
// Rounded chat-bubble sticker with a hand-lettered caption ("wow!",
// "cutie") — the reaction-caption move from the scrapbook reference
// moodboard, distinct from TornLabel's condensed-uppercase fact chips.

export const SpeechBubble: React.FC<{
  text: string;
  position: Point;
  delay?: number;
  fontSize?: number;
  /** bubble fill — defaults to bright chip paper */
  color?: string;
  textColor?: string;
  tailDir?: "bl" | "br";
  rotate?: number;
  seed?: string;
  theme?: Partial<Theme>;
}> = ({ text, position, delay = 0, fontSize = 34, color, textColor, tailDir = "bl", rotate, seed = "bubble", theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = springIn(frame, fps, delay);
  const restRotate = rotate ?? (random(`${seed}-rot`) - 0.5) * 6;
  const bg = color ?? "#fdfbf6";
  const tx = textColor ?? t.text;
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) rotate(${restRotate}deg) scale(${interpolate(p, [0, 1], [0.5, 1])})`,
        opacity: Math.min(p * 2, 1),
      }}
    >
      <div
        style={{
          position: "relative",
          background: bg,
          borderRadius: 26,
          padding: `${fontSize * 0.4}px ${fontSize * 0.75}px`,
          boxShadow: "0 4px 12px rgba(38,35,32,0.28)",
          border: `2px solid rgba(38,35,32,0.13)`,
        }}
      >
        <span style={{ fontFamily: HAND_FONT, fontStyle: "italic", fontWeight: 700, fontSize, color: tx, whiteSpace: "nowrap" }}>{text}</span>
        <div
          style={{
            position: "absolute",
            bottom: -14,
            [tailDir === "bl" ? "left" : "right"]: 24,
            width: 0,
            height: 0,
            borderLeft: "10px solid transparent",
            borderRight: "10px solid transparent",
            borderTop: `16px solid ${bg}`,
            transform: tailDir === "bl" ? "rotate(-15deg)" : "rotate(15deg)",
          }}
        />
      </div>
    </div>
  );
};

// ─── DoodleSquiggle ─────────────────────────────────────────────────────
// A wavy hand-drawn line that draws itself under a word/phrase — the
// scrapbook "underline this" move, softer and livelier than a straight
// HighlightSwipe marker stroke. Position is the CENTER point just below
// the text it underlines.

export const DoodleSquiggle: React.FC<{
  position: Point;
  width: number;
  delay?: number;
  color?: string;
  strokeWidth?: number;
  drawFrames?: number;
  seed?: string;
  theme?: Partial<Theme>;
}> = ({ position, width, delay = 0, color, strokeWidth = 5, drawFrames = 12, seed = "squiggle", theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, drawFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (p <= 0) return null;
  const waves = Math.max(2, Math.round(width / 60));
  const steps = 40;
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = (i / steps) * width;
    const y = Math.sin((i / steps) * Math.PI * waves) * 7 + (random(`${seed}-${i}`) - 0.5) * 3;
    pts.push(`${x},${y}`);
  }
  const path = `M ${pts.join(" L ")}`;
  const len = width * 1.15;
  const c = color ?? t.primary;
  return (
    <svg
      style={{ position: "absolute", left: position.x - width / 2, top: position.y, overflow: "visible", pointerEvents: "none" }}
      width={1}
      height={1}
    >
      <path d={path} fill="none" stroke={c} strokeWidth={strokeWidth} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - p)} opacity={0.9} />
    </svg>
  );
};

// ─── CircleFrame / LogoMark / Attribution — promoted from
// hassabis-story-blueprint.tsx (2026-07-17) after the v1→v12 review found
// the same bug twice in different forms: a circular photo or a company
// logo placed inside `StickerCutout`'s square white sticker card reads as
// an obvious box behind an already-clean graphic ("remove the background
// from this its so obvious" on the flag-globe, then "logos... why so" on
// a later re-review). These three are the fix — bare clipped photo/logo +
// a real drop shadow, no card — now living here so every PAPER_THEME
// video gets it without redefining it per blueprint.

// A circular photo with NO square white sticker backing — just the
// clipped photo + a shadow ring.
export const CircleFrame: React.FC<{
  src: string;
  position: Point;
  size: number;
  delay?: number;
  rotate?: number;
}> = ({ src, position, size, delay = 0, rotate = 0 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        width: size,
        height: size,
        borderRadius: "50%",
        overflow: "hidden",
        transform: `translate(-50%, -50%) rotate(${rotate}deg) scale(${interpolate(p, [0, 1], [0.6, 1])})`,
        opacity: Math.min(p * 2, 1),
        boxShadow: "0 8px 20px rgba(38,35,32,0.32), 0 2px 6px rgba(38,35,32,0.2)",
      }}
    >
      <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
  );
};

// A bare company-logo cutout — no white card, no internal padding (full
// bleed sizing so it isn't shrunk inside a "safe area"), just a drop
// shadow so it reads as "placed."
export const LogoMark: React.FC<{
  src: string;
  position: Point;
  width: number;
  height?: number;
  delay?: number;
  rotate?: number;
}> = ({ src, position, width, height, delay = 0, rotate = 0 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        width,
        height: height ?? width * 0.5,
        transform: `translate(-50%, -50%) rotate(${rotate}deg) scale(${interpolate(p, [0, 1], [0.6, 1])})`,
        opacity: Math.min(p * 2, 1),
        filter: "drop-shadow(2px 5px 6px rgba(38,35,32,0.35))",
      }}
    >
      <Img src={src} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
    </div>
  );
};

// Quote-card attribution line ("— Demis Hassabis") — small italic serif,
// fades in under a big quote.
export const Attribution: React.FC<{
  text: string;
  position: Point;
  delay?: number;
  fontSize?: number;
  theme?: Partial<Theme>;
}> = ({ text, position, delay = 0, fontSize = 38, theme: tp }) => {
  const t = { ...PAPER_THEME, ...tp };
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: "translate(-50%, -50%)",
        opacity: p,
        fontFamily: t.mono,
        fontStyle: "italic",
        fontSize,
        color: t.text,
        textAlign: "center",
      }}
    >
      {text}
    </div>
  );
};

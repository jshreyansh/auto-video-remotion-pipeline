/**
 * Light SaaS — clean, on-brand product-demo treatment (2026-07-24, built
 * for the OrbitShift AI Sales OS explainer, the first landscape/16:9 video
 * in this repo). Every other named theme here (PAPER_THEME, CINEMATIC_THEME,
 * SIGNAL_THEME, GLASS_THEME) is dark or paper-collage — none fit a real
 * SaaS product's own light UI without visual clash. This file is
 * deliberately small: a light Theme object plus three new theme-agnostic
 * primitives (ScreenshotCard, CalloutArrow, AccentUnderline) built fresh
 * rather than reskinning paper.tsx's hand-drawn ArrowDoodle/HighlightSwipe
 * (wrong tone — those read as collage/documentary, not clean SaaS) or
 * chrome.tsx's BrowserWindow (hardcoded dark chrome). ScreenZoomPan and
 * ElevatedImage (chrome.tsx / media.tsx) are reused as-is — both are
 * already fully prop-driven with no hardcoded theme colors baked into
 * their structure, only a `theme.primary` reference each, which this
 * theme's purple naturally overrides.
 */

import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import type { Theme, Point } from "./modcontv2";
import "./fonts"; // Figtree is already loaded globally by this module's side effect

export const LIGHT_SAAS_THEME: Theme = {
  primary: "#4f43b4", // deep OrbitShift purple, sampled directly from Logo.png's darkest ring
  secondary: "#7b72cb", // mid purple, also sampled from the logo
  accent: "#ff4d00", // the logo's orange sparkle accent — used sparingly, for one emphasis moment, not as a second primary
  surface: "#ffffff", // card fill
  surfaceAlt: "#f2f0fb", // very light lavender — the "ground" tint behind cards, not flat white-on-white
  glassBg: "rgba(255,255,255,0.85)",
  glassBorder: "rgba(79,67,180,0.14)",
  bg: "#f8f7fc", // near-white with a whisper of lavender, the canvas background
  text: "#1e1b3a", // soft near-black ink with a slight indigo cast, never pure #000 (matches this repo's "never pure black" convention elsewhere)
  muted: "rgba(30,27,58,0.58)",
  font: "'Figtree', -apple-system, BlinkMacSystemFont, sans-serif",
  mono: "'Figtree', -apple-system, BlinkMacSystemFont, sans-serif", // this theme has no separate serif/mono voice — every text role reads Figtree at different weights
};

const springIn = (frame: number, fps: number, delay: number) =>
  spring({ frame: frame - delay, fps, config: { damping: 16, stiffness: 140, mass: 0.9 } });

// ─── ScreenshotCard ─────────────────────────────────────────────────────
// A real product screenshot in a soft-shadowed white/lavender card — the
// light-mode generalization of media.tsx's ElevatedImage (same pop-in
// physics, same "real screenshot as a placed card" idea) plus an optional
// thin title bar for beats that want a lightweight "this is the app"
// signal without chrome.tsx's dark fake-browser-window treatment, which
// reads wrong against a light SaaS product's own UI. Renders its
// `children` (typically a raw <Img> or a <ScreenZoomPan>) inside the
// card's content area — this component owns the frame/shadow/pop-in,
// not the image itself, so the same card can host either a static image
// or a panning/zooming one.
export const ScreenshotCard: React.FC<{
  position: Point;
  width: number;
  height: number;
  /** Optional thin title bar with app name + 3 muted dots — omit for a bare card. */
  titleBarLabel?: string;
  delay?: number;
  rotate?: number;
  theme?: Partial<Theme>;
  children: React.ReactNode;
}> = ({ position, width, height, titleBarLabel, delay = 0, rotate = 0, theme: tp, children }) => {
  const t = { ...LIGHT_SAAS_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = springIn(frame, fps, delay);
  const scale = interpolate(p, [0, 1], [0.92, 1]);
  const titleBarHeight = titleBarLabel ? 44 : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        width,
        height: height + titleBarHeight,
        transform: `translate(-50%, -50%) rotate(${interpolate(p, [0, 1], [rotate + 1.2, rotate])}deg) scale(${scale})`,
        opacity: Math.min(p * 2, 1),
        background: t.surface,
        borderRadius: 20,
        overflow: "hidden",
        border: `1px solid ${t.glassBorder}`,
        boxShadow: "0 30px 70px rgba(79,67,180,0.16), 0 8px 24px rgba(30,27,58,0.10)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {titleBarLabel && (
        <div
          style={{
            height: titleBarHeight,
            flexShrink: 0,
            background: t.surfaceAlt,
            borderBottom: `1px solid ${t.glassBorder}`,
            display: "flex",
            alignItems: "center",
            padding: "0 18px",
            gap: 10,
          }}
        >
          <div style={{ display: "flex", gap: 6 }}>
            {[0, 1, 2].map((i) => (
              <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: t.muted, opacity: 0.35 }} />
            ))}
          </div>
          <span style={{ fontFamily: t.font, fontSize: 13, fontWeight: 600, color: t.muted }}>{titleBarLabel}</span>
        </div>
      )}
      <div style={{ position: "relative", flex: 1, overflow: "hidden" }}>{children}</div>
    </div>
  );
};

// ─── CalloutArrow ───────────────────────────────────────────────────────
// A clean curved arrow + optional pill label pointing at a specific spot
// on screen — built fresh (quadratic-bezier geometry, smooth draw-on
// stroke) rather than reusing paper.tsx's ArrowDoodle, whose seeded
// per-frame wobble is a deliberate "hand-drawn" tell that reads as
// documentary/collage, wrong tone for a clean product-demo callout. No
// hand-jitter here — a steady curve reads as "designed UI annotation."

export const CalloutArrow: React.FC<{
  from: Point;
  to: Point;
  label?: string;
  /** perpendicular bow of the curve; negative bows the other way */
  curve?: number;
  delay?: number;
  drawFrames?: number;
  color?: string;
  strokeWidth?: number;
  theme?: Partial<Theme>;
}> = ({ from, to, label, curve = 50, delay = 0, drawFrames = 16, color, strokeWidth = 4, theme: tp }) => {
  const t = { ...LIGHT_SAAS_THEME, ...tp };
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, drawFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (p <= 0) return null;

  const ink = color ?? t.primary;
  const mx = (from.x + to.x) / 2;
  const my = (from.y + to.y) / 2;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const cx = mx + nx * curve;
  const cy = my + ny * curve;
  const path = `M ${from.x} ${from.y} Q ${cx} ${cy} ${to.x} ${to.y}`;
  const approxLen = len * 1.12 + Math.abs(curve) * 0.6;

  // Arrowhead direction = tangent of the quadratic at t=1 (points from the
  // control point toward the end point).
  const ang = Math.atan2(to.y - cy, to.x - cx);
  const headLen = 16;
  const h1 = ang + Math.PI * 0.82;
  const h2 = ang - Math.PI * 0.82;
  const headP = interpolate(p, [0.7, 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <>
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", overflow: "visible" }}>
        <path
          d={path}
          fill="none"
          stroke={ink}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={approxLen}
          strokeDashoffset={approxLen * (1 - p)}
        />
        {headP > 0 && (
          <>
            <line
              x1={to.x}
              y1={to.y}
              x2={to.x + Math.cos(h1) * headLen * headP}
              y2={to.y + Math.sin(h1) * headLen * headP}
              stroke={ink}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
            />
            <line
              x1={to.x}
              y1={to.y}
              x2={to.x + Math.cos(h2) * headLen * headP}
              y2={to.y + Math.sin(h2) * headLen * headP}
              stroke={ink}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
            />
          </>
        )}
      </svg>
      {label && (
        <div
          style={{
            position: "absolute",
            left: from.x,
            top: from.y,
            transform: "translate(-50%, -130%)",
            opacity: Math.min(p * 2, 1),
            background: ink,
            color: "#ffffff",
            fontFamily: t.font,
            fontWeight: 700,
            fontSize: 20,
            padding: "8px 16px",
            borderRadius: 100,
            whiteSpace: "nowrap",
            boxShadow: "0 8px 20px rgba(79,67,180,0.3)",
          }}
        >
          {label}
        </div>
      )}
    </>
  );
};

// ─── AccentUnderline ────────────────────────────────────────────────────
// A solid rounded-bar underline that swipes in under a word/phrase — the
// clean-SaaS equivalent of paper.tsx's HighlightSwipe, which is a
// translucent marker-texture stroke (right for a documentary/collage
// theme, wrong for this one). This is a flat, confident brand-color bar,
// not a highlighter — no texture, no jitter, just a swipe-in width tween.

export const AccentUnderline: React.FC<{
  position: Point;
  width: number;
  height?: number;
  delay?: number;
  swipeFrames?: number;
  color?: string;
  theme?: Partial<Theme>;
}> = ({ position, width, height = 10, delay = 0, swipeFrames = 14, color, theme: tp }) => {
  const t = { ...LIGHT_SAAS_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 18, stiffness: 120 } });
  const revealed = interpolate(frame - delay, [0, swipeFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (revealed <= 0) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: position.x - width / 2,
        top: position.y - height / 2,
        width: width * revealed,
        height,
        borderRadius: height / 2,
        background: color ?? t.accent,
        opacity: Math.min(p * 2, 1),
      }}
    />
  );
};

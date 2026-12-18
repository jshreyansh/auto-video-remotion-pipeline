/**
 * Cinematic — chosen brand system (Direction 4 from
 * design/brand-system-options-v2.html), revised per direct feedback:
 * flat Y Combinator orange (#FF4000) + white + black, no gradients on
 * text or backgrounds anywhere (the only gradient used at all is a plain
 * black-to-transparent photo vignette for caption legibility — the same
 * technique already used by every Scrim in this pipeline, not a brand
 * color effect). Real photos are first-class via CinematicPhotoCard.
 */

import React from "react";
import { AbsoluteFill, Img, useCurrentFrame, interpolate } from "remotion";
import type { Theme, Point } from "./modcontv2";
import { ensureFontsLoaded } from "./fonts";

ensureFontsLoaded();

// Figtree pipeline-wide default (2026-08-06) — was Libre Franklin (body) +
// JetBrains Mono (t.mono role). This theme also had no font-loading call at
// all before now, silently depending on Libre Franklin/JetBrains Mono
// being present as system fonts on whichever machine rendered a clip.
export const CINEMATIC_THEME: Theme = {
  primary: "#ff4000",
  secondary: "#ff4000",
  accent: "#ff4000",
  surface: "rgba(255,255,255,0.04)",
  surfaceAlt: "rgba(255,255,255,0.08)",
  glassBg: "rgba(255,255,255,0.05)",
  glassBorder: "rgba(255,64,0,0.35)",
  bg: "#000000",
  text: "#ffffff",
  muted: "rgba(255,255,255,0.55)",
  font: "'Figtree', -apple-system, BlinkMacSystemFont, sans-serif",
  mono: "'Figtree', -apple-system, BlinkMacSystemFont, sans-serif",
};

const linear = (frame: number, delay: number, durationFrames: number) =>
  interpolate(frame - delay, [0, durationFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

// ─── Photo card — real photo, name/title, plain black vignette only ───

export const CinematicPhotoCard: React.FC<{
  src: string;
  name: string;
  title?: string;
  width?: number;
  height?: number;
  position: Point;
  delay?: number;
  theme?: Partial<Theme>;
}> = ({ src, name, title, width = 500, height = 380, position, delay = 0, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const entrance = linear(frame, delay, 14);
  const scale = interpolate(entrance, [0, 1], [0.95, 1]);

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity: entrance,
        width,
        height,
        borderRadius: 18,
        overflow: "hidden",
        border: `1px solid ${t.glassBorder}`,
      }}
    >
      <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <AbsoluteFill style={{ background: "linear-gradient(to top, rgba(0,0,0,0.85), transparent 55%)" }} />
      <div style={{ position: "absolute", bottom: 18, left: 22 }}>
        <div style={{ color: t.text, fontFamily: t.font, fontWeight: 700, fontSize: 27 }}>{name}</div>
        {title && <div style={{ color: t.primary, fontFamily: t.font, fontWeight: 600, fontSize: 16, marginTop: 3 }}>{title}</div>}
      </div>
    </div>
  );
};

// ─── Labeled box — app-grid / generic callout box ──────────────────────

export const CinematicBox: React.FC<{
  label: string;
  highlight?: boolean;
  position: Point;
  delay?: number;
  theme?: Partial<Theme>;
}> = ({ label, highlight, position, delay = 0, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const entrance = linear(frame, delay, 10);
  const scale = interpolate(entrance, [0, 1], [0.8, 1]);

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity: entrance,
        minWidth: 150,
        padding: "16px 22px",
        borderRadius: 12,
        border: `2px solid ${highlight ? t.primary : t.glassBorder}`,
        background: highlight ? `${t.primary}1a` : t.glassBg,
        color: highlight ? t.primary : t.text,
        fontFamily: t.font,
        fontWeight: 700,
        fontSize: 20,
        textAlign: "center",
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </div>
  );
};

// ─── Path — flat-orange node line, no terminal tick marks ──────────────

export interface CinematicPathNode {
  label: string;
}

export const CinematicPath: React.FC<{
  nodes: CinematicPathNode[];
  position: Point;
  width?: number;
  delay?: number;
  cycleFrames?: number;
  /** Drive the dot's position (0-1) from real word timestamps instead of
   * an autonomous loop — same pattern as TerminalPath's progressOverride. */
  progressOverride?: number;
  theme?: Partial<Theme>;
}> = ({ nodes, position, width = 900, delay = 0, cycleFrames = 100, progressOverride, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const opacity = linear(frame, delay, 10);
  const relativeFrame = Math.max(0, frame - delay);
  const progress = progressOverride ?? (relativeFrame % cycleFrames) / cycleFrames;
  const step = 1 / (nodes.length - 1);

  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)", opacity }}>
      <div style={{ position: "relative", width, height: 80, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: "50%", height: 2, background: t.glassBorder, transform: "translateY(-50%)" }} />
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: `${progress * 100}%`,
            width: 16,
            height: 16,
            borderRadius: "50%",
            background: t.primary,
            boxShadow: `0 0 16px 2px ${t.primary}80`,
            transform: "translate(-50%, -50%)",
          }}
        />
        {nodes.map((node, i) => {
          const nodeProgress = i * step;
          const isPast = progress >= nodeProgress;
          return (
            <div key={node.label} style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              <div style={{ width: 9, height: 9, borderRadius: "50%", background: isPast ? t.primary : t.muted }} />
              <div
                style={{
                  position: "absolute",
                  top: 22,
                  whiteSpace: "nowrap",
                  color: isPast ? t.text : t.muted,
                  fontSize: 16,
                  fontWeight: 600,
                  fontFamily: t.font,
                }}
              >
                {node.label}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ─── QuoteCard — attributed real quotation ──────────────────────────────
// Adapted from reactvideoeditor/remotion-templates' Quote Card (MIT), in
// our idiom: flat card, no gradient background, real attribution only —
// pairs naturally with CinematicPhotoCard when the speaker's photo is
// sourced (see docs/ASSET_SOURCING.md).

export const QuoteCard: React.FC<{
  quote: string;
  attribution: string;
  role?: string;
  width?: number;
  position: Point;
  delay?: number;
  theme?: Partial<Theme>;
}> = ({ quote, attribution, role, width = 780, position, delay = 0, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const entrance = linear(frame, delay, 16);
  const translateY = interpolate(entrance, [0, 1], [16, 0]);

  // Design pass 2026-07-06: oversized display quote-mark watermark, glass
  // body with inner light, attribution row anchored by an accent dash -
  // reads as a pull-quote from a magazine spread, not a bordered div.
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) translateY(${translateY}px)`,
        opacity: entrance,
        width,
        padding: "44px 44px 36px",
        borderRadius: 20,
        background: "rgba(255,255,255,0.05)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255,255,255,0.11)",
        boxShadow: "inset 0 1px 1px rgba(255,255,255,0.12), 0 18px 44px rgba(0,0,0,0.5)",
        overflow: "hidden",
      }}
    >
      <div style={{ position: "absolute", top: -34, left: 18, fontFamily: t.font, fontWeight: 900, fontSize: 170, lineHeight: 1, color: t.primary, opacity: 0.16, pointerEvents: "none" }}>&ldquo;</div>
      <div style={{ position: "relative", fontFamily: t.font, fontWeight: 700, fontSize: 30, letterSpacing: "-0.01em", color: t.text, lineHeight: 1.4 }}>&ldquo;{quote}&rdquo;</div>
      <div style={{ marginTop: 24, display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 26, height: 3, borderRadius: 2, background: t.primary }} />
        <div style={{ fontFamily: t.font, fontWeight: 800, fontSize: 17, color: t.text }}>
          {attribution}
          {role && <span style={{ color: t.muted, fontWeight: 500 }}>&ensp;·&ensp;{role}</span>}
        </div>
      </div>
    </div>
  );
};

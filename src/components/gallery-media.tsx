/**
 * Gallery/Media — multi-image layout components (photo stack, polaroid,
 * carousel, gallery grid, masonry grid, split screen, lower third, follow
 * reminder). Built after direct feedback that beats showing multiple real
 * images (e.g. a row of model logos) had no proper component to lean on —
 * ElevatedImage alone can't express "these belong together" the way a real
 * gallery/grid treatment can. Scoped from reactvideoeditor/remotion-templates'
 * Image & Media / Intro & Outro categories (MIT), rewritten in this
 * pipeline's flat Cinematic idiom (no gradients/glow).
 */

import React from "react";
import { AbsoluteFill, Img, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import type { Point, Theme } from "./modcontv2";
import { CINEMATIC_THEME } from "./cinematic";

const linear = (frame: number, delay: number, durationFrames: number) =>
  interpolate(frame - delay, [0, durationFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

// ─── PhotoStack — 2-4 images stacked with depth, fanning out on entrance ─

export const PhotoStack: React.FC<{
  images: string[];
  width?: number;
  height?: number;
  position: Point;
  delay?: number;
  theme?: Partial<Theme>;
}> = ({ images, width = 320, height = 400, position, delay = 0, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fanAngle = 8;
  const fanOffset = 14;

  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)", width, height }}>
      {images.map((src, i) => {
        const n = images.length;
        const centered = i - (n - 1) / 2;
        const p = spring({ frame: frame - delay - i * 4, fps, config: { damping: 14, stiffness: 120 } });
        const rotation = interpolate(p, [0, 1], [0, centered * fanAngle]);
        const translateX = interpolate(p, [0, 1], [0, centered * fanOffset * (width / 160)]);
        const opacity = interpolate(p, [0, 1], [0, 1], { extrapolateLeft: "clamp" });
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width,
              height,
              transform: `translateX(${translateX}px) rotate(${rotation}deg)`,
              opacity,
              zIndex: n - Math.abs(centered),
              borderRadius: 14,
              overflow: "hidden",
              border: `1px solid ${t.glassBorder}`,
              boxShadow: "0 16px 32px rgba(0,0,0,0.45)",
            }}
          >
            <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        );
      })}
    </div>
  );
};

// ─── PolaroidFrame — single image, white border + caption, slight tilt ──

export const PolaroidFrame: React.FC<{
  src: string;
  caption?: string;
  rotation?: number;
  width?: number;
  captionFontSize?: number;
  position: Point;
  delay?: number;
  theme?: Partial<Theme>;
}> = ({ src, caption, rotation = -3, width = 340, captionFontSize = 22, position, delay = 0, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 14, stiffness: 130 } });
  const opacity = interpolate(p, [0, 1], [0, 1], { extrapolateLeft: "clamp" });
  const scale = interpolate(p, [0, 1], [0.85, 1]);
  const photoHeight = width * 0.9;

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) rotate(${rotation}deg) scale(${scale})`,
        opacity,
        width,
        background: "#fff",
        borderRadius: 4,
        padding: 16,
        paddingBottom: caption ? captionFontSize * 2.9 : 16,
        boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
      }}
    >
      <div style={{ width: "100%", height: photoHeight, overflow: "hidden", borderRadius: 2 }}>
        <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      {caption && (
        <div style={{ position: "absolute", bottom: 12, left: 0, right: 0, textAlign: "center", fontFamily: t.font, fontWeight: 700, fontSize: captionFontSize, lineHeight: 1.25, color: "#222" }}>
          {caption}
        </div>
      )}
    </div>
  );
};

// ─── ImageCarousel — center item scaled up, neighbors dimmed to the sides ─

export interface CarouselItem {
  src: string;
  label?: string;
}

export const ImageCarousel: React.FC<{
  items: CarouselItem[];
  /** Frames each item stays centered before advancing to the next. */
  holdFrames?: number;
  cellWidth?: number;
  cellHeight?: number;
  position: Point;
  delay?: number;
  theme?: Partial<Theme>;
}> = ({ items, holdFrames = 30, cellWidth = 280, cellHeight = 360, position, delay = 0, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rel = Math.max(0, frame - delay);
  const rawIndex = rel / holdFrames;
  const activeIndex = Math.min(items.length - 1, Math.floor(rawIndex));
  const withinItemP = spring({ frame: rel - activeIndex * holdFrames, fps, config: { damping: 20, stiffness: 90 } });
  const continuousIndex = activeIndex + Math.min(1, withinItemP) * 0 + (activeIndex < items.length - 1 ? interpolate(rel - activeIndex * holdFrames, [holdFrames - 10, holdFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0);
  const gap = 30;
  const entrance = linear(frame, delay, 14);

  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)", width: cellWidth * 1.6, height: cellHeight, overflow: "hidden", opacity: entrance }}>
      <div style={{ position: "relative", width: "100%", height: "100%" }}>
        {items.map((item, i) => {
          const offset = i - continuousIndex;
          const translateX = offset * (cellWidth * 0.55 + gap);
          const scale = interpolate(Math.abs(offset), [0, 1], [1, 0.78], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          const opacity = interpolate(Math.abs(offset), [0, 1.2], [1, 0.25], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: cellWidth,
                height: cellHeight,
                transform: `translate(-50%, -50%) translateX(${translateX}px) scale(${scale})`,
                opacity,
                zIndex: 100 - Math.round(Math.abs(offset) * 10),
                borderRadius: 16,
                overflow: "hidden",
                border: `1px solid ${t.glassBorder}`,
                boxShadow: "0 16px 36px rgba(0,0,0,0.45)",
              }}
            >
              <Img src={item.src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              {item.label && (
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "24px 14px 14px", background: "linear-gradient(to top, rgba(0,0,0,0.85), transparent)" }}>
                  <div style={{ fontFamily: t.font, fontWeight: 700, fontSize: 16, color: "#fff", textAlign: "center" }}>{item.label}</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ─── GalleryGrid — clean N-up grid of images/logos, real "belong together" ─
// Direct fix for the bare-floating-logos problem: a bordered container
// with a header, holding evenly-spaced tiles, instead of independent
// cards scattered with no visual container tying them together.

export interface GalleryItem {
  src: string;
  label?: string;
  background?: string;
}

export const GalleryGrid: React.FC<{
  items: GalleryItem[];
  cols?: number;
  cellSize?: number;
  header?: string;
  position: Point;
  delay?: number;
  staggerFrames?: number;
  theme?: Partial<Theme>;
}> = ({ items, cols, cellSize = 150, header, position, delay = 0, staggerFrames = 6, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const resolvedCols = cols ?? Math.min(items.length, 4);
  const rows = Math.ceil(items.length / resolvedCols);
  const gap = 20;
  const gridWidth = resolvedCols * cellSize + (resolvedCols - 1) * gap;
  const containerOpacity = linear(frame, delay, 14);

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: "translate(-50%, -50%)",
        opacity: containerOpacity,
        padding: 32,
        borderRadius: 20,
        background: t.glassBg,
        border: `1px solid ${t.glassBorder}`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {header && (
        <div style={{ fontFamily: t.font, fontWeight: 700, fontSize: 18, color: t.muted, marginBottom: 20, textTransform: "uppercase", letterSpacing: "0.08em" }}>
          {header}
        </div>
      )}
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${resolvedCols}, ${cellSize}px)`, gridTemplateRows: `repeat(${rows}, ${cellSize}px)`, gap }}>
        {items.map((item, i) => {
          const p = spring({ frame: frame - delay - i * staggerFrames, fps, config: { damping: 14, stiffness: 150 } });
          const scale = interpolate(p, [0, 1], [0.6, 1], { extrapolateLeft: "clamp" });
          const opacity = interpolate(p, [0, 1], [0, 1], { extrapolateLeft: "clamp" });
          return (
            <div
              key={i}
              style={{
                width: cellSize,
                height: cellSize,
                borderRadius: 16,
                background: item.background ?? "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: cellSize * 0.18,
                transform: `scale(${scale})`,
                opacity,
              }}
            >
              <Img src={item.src} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ─── MasonryGrid — Pinterest-style staggered-height columns ────────────

export interface MasonryItem {
  src: string;
  height: number;
}

export const MasonryGrid: React.FC<{
  items: MasonryItem[];
  cols?: number;
  colWidth?: number;
  gap?: number;
  position: Point;
  delay?: number;
  theme?: Partial<Theme>;
}> = ({ items, cols = 3, colWidth = 220, gap = 16, position, delay = 0, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Shortest-column-first bin packing — real masonry layout, not a fixed grid.
  const columns: { item: MasonryItem; originalIndex: number }[][] = Array.from({ length: cols }, () => []);
  const colHeights = new Array(cols).fill(0);
  items.forEach((item, i) => {
    const shortest = colHeights.indexOf(Math.min(...colHeights));
    columns[shortest].push({ item, originalIndex: i });
    colHeights[shortest] += item.height + gap;
  });

  const totalWidth = cols * colWidth + (cols - 1) * gap;

  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)", display: "flex", gap, width: totalWidth }}>
      {columns.map((col, ci) => (
        <div key={ci} style={{ display: "flex", flexDirection: "column", gap, width: colWidth }}>
          {col.map(({ item, originalIndex }) => {
            const p = spring({ frame: frame - delay - originalIndex * 4, fps, config: { damping: 15, stiffness: 140 } });
            const opacity = interpolate(p, [0, 1], [0, 1], { extrapolateLeft: "clamp" });
            const translateY = interpolate(p, [0, 1], [24, 0], { extrapolateLeft: "clamp" });
            return (
              <div
                key={originalIndex}
                style={{
                  width: colWidth,
                  height: item.height,
                  borderRadius: 12,
                  overflow: "hidden",
                  opacity,
                  transform: `translateY(${translateY}px)`,
                  border: `1px solid ${t.glassBorder}`,
                }}
              >
                <Img src={item.src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

// ─── SplitScreen — two images side by side, static (permanent) divider ──
// Distinct from ImageComparisonSlider (media.tsx), which is an animated
// before/after reveal — this is a permanent side-by-side, for "both at
// once" shots rather than a reveal moment.

export const SplitScreen: React.FC<{
  leftSrc: string;
  rightSrc: string;
  leftLabel?: string;
  rightLabel?: string;
  width: number;
  height: number;
  /** "row" (default) = side by side, for a wide container. "column" =
   * stacked one above the other - added after feedback that two portrait
   * screenshots squeezed side by side into a short, wide container came
   * out too small to actually read; stacking lets each one use the full
   * width and just half the height instead of half the width. */
  direction?: "row" | "column";
  position: Point;
  delay?: number;
  theme?: Partial<Theme>;
}> = ({ leftSrc, rightSrc, leftLabel, rightLabel, width, height, direction = "row", position, delay = 0, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const leftP = linear(frame, delay, 14);
  const rightP = linear(frame, delay + 6, 14);
  const isRow = direction === "row";
  const halfWidth = isRow ? (width - 4) / 2 : width;
  const halfHeight = isRow ? height : (height - 4) / 2;

  const Half: React.FC<{ src: string; label?: string; p: number; side: "left" | "right" }> = ({ src, label, p, side }) => (
    <div
      style={{
        position: "relative",
        width: halfWidth,
        height: halfHeight,
        overflow: "hidden",
        opacity: p,
        transform: isRow
          ? `translateX(${interpolate(p, [0, 1], [side === "left" ? -20 : 20, 0])}px)`
          : `translateY(${interpolate(p, [0, 1], [side === "left" ? -20 : 20, 0])}px)`,
      }}
    >
      <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      {label && (
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "20px 14px 14px", background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)" }}>
          <div style={{ fontFamily: t.font, fontWeight: 700, fontSize: 16, color: "#fff", textAlign: "center" }}>{label}</div>
        </div>
      )}
    </div>
  );

  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)", width, height, display: "flex", flexDirection: isRow ? "row" : "column", gap: 4, borderRadius: 14, overflow: "hidden" }}>
      <Half src={leftSrc} label={leftLabel} p={leftP} side="left" />
      <div style={isRow ? { width: 4, height, background: t.primary } : { width, height: 4, background: t.primary }} />
      <Half src={rightSrc} label={rightLabel} p={rightP} side="right" />
    </div>
  );
};

// ─── LowerThird — broadcast-style fact/stat bar near the bottom third ───

export const LowerThird: React.FC<{
  title: string;
  subtitle?: string;
  position: Point;
  delay?: number;
  theme?: Partial<Theme>;
}> = ({ title, subtitle, position, delay = 0, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 18, stiffness: 160 } });
  const translateX = interpolate(p, [0, 1], [-60, 0], { extrapolateLeft: "clamp" });
  const opacity = interpolate(p, [0, 1], [0, 1], { extrapolateLeft: "clamp" });

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translateY(-50%) translateX(${translateX}px)`,
        opacity,
        display: "flex",
        alignItems: "stretch",
        maxWidth: 820,
      }}
    >
      {/* Design pass 2026-07-06: broadcast-grade bar - glass body instead
          of flat black, glowing accent blade, kicker-style subtitle. */}
      <div style={{ width: 7, background: t.primary, borderRadius: 4, flexShrink: 0, boxShadow: `0 0 14px ${t.primary}88` }} />
      <div
        style={{
          background: "rgba(16,16,16,0.78)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderLeft: "none",
          padding: "18px 30px 18px 24px",
          borderRadius: "0 14px 14px 0",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08), 0 12px 30px rgba(0,0,0,0.45)",
        }}
      >
        <div style={{ fontFamily: t.font, fontWeight: 900, fontSize: 32, letterSpacing: "-0.015em", color: t.text, lineHeight: 1.15 }}>{title}</div>
        {subtitle && <div style={{ fontFamily: t.mono, fontWeight: 500, fontSize: 15.5, letterSpacing: "0.07em", textTransform: "uppercase", color: t.muted, marginTop: 7 }}>{subtitle}</div>}
      </div>
    </div>
  );
};

// ─── FollowReminder — brief mid-video nudge chip ────────────────────────
// Distinct from CommunityOutro (the full closing CTA card): this is a
// small, brief pop-in/pop-out reminder for mid-video, not the end.
// v2: replaced the plain dot with a real icon badge (caller-supplied,
// e.g. lucide-react's UserPlus) and added a pulsing "notification ping"
// ring behind the pill so it reads as an active nudge, not a static label.

export const FollowReminder: React.FC<{
  text: string;
  icon?: React.ReactNode;
  position: Point;
  delay?: number;
  holdFrames?: number;
  theme?: Partial<Theme>;
}> = ({ text, icon, position, delay = 0, holdFrames = 50, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const inP = spring({ frame: frame - delay, fps, config: { damping: 14, stiffness: 170 } });
  const outP = linear(frame, delay + holdFrames, 10);
  const scale = interpolate(inP, [0, 1], [0.7, 1], { extrapolateLeft: "clamp" }) * (1 - outP * 0.1);
  const opacity = interpolate(inP, [0, 1], [0, 1], { extrapolateLeft: "clamp" }) * (1 - outP);

  // Pulsing ring: a ring expands and fades, looping every 45 frames,
  // active only during the pill's hold (not while it's animating in/out).
  const pulseActive = frame >= delay + 8 && frame < delay + holdFrames;
  const pulseFrame = (frame - delay - 8) % 45;
  const pulseP = pulseActive ? pulseFrame / 45 : 0;
  const pulseScale = interpolate(pulseP, [0, 1], [1, 1.6]);
  const pulseOpacity = pulseActive ? interpolate(pulseP, [0, 1], [0.5, 0]) : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity,
        display: "flex",
        alignItems: "center",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 100,
          border: `2px solid ${t.primary}`,
          transform: `scale(${pulseScale})`,
          opacity: pulseOpacity,
        }}
      />
      <div
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          gap: 12,
          background: t.primary,
          borderRadius: 100,
          padding: "10px 26px 10px 10px",
          boxShadow: "0 10px 24px rgba(0,0,0,0.4)",
        }}
      >
        <div style={{ width: 34, height: 34, borderRadius: "50%", background: "#000", display: "flex", alignItems: "center", justifyContent: "center", color: t.primary, flexShrink: 0 }}>
          {icon}
        </div>
        <span style={{ fontFamily: t.font, fontWeight: 800, fontSize: 20, color: "#000" }}>{text}</span>
      </div>
    </div>
  );
};

// ─── Timeline — connected dated-milestone track ─────────────────────────
// Distinct from DateStamp (a single rubber-stamp date/label): this is a
// sequence of 2-5 real dated events on one connected line, for "here's
// the order this actually happened in" beats — a promise vs. reality
// arc, a chronology of events, etc. The connecting line draws in first,
// then each dot/label stack pops in left to right along it.

export interface TimelineMilestone {
  date: string;
  label: string;
  emphasize?: boolean;
}

export const Timeline: React.FC<{
  milestones: TimelineMilestone[];
  header?: string;
  width?: number;
  position: Point;
  delay?: number;
  theme?: Partial<Theme>;
}> = ({ milestones, header, width = 940, position, delay = 0, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const n = milestones.length;
  const lineP = linear(frame, delay, 24);
  const colWidth = width / n;
  const containerOpacity = linear(frame, delay, 14);

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: "translate(-50%, -50%)",
        width: width + 80,
        opacity: containerOpacity,
        padding: "36px 40px 44px",
        borderRadius: 24,
        background: t.glassBg,
        border: `1px solid ${t.glassBorder}`,
        boxShadow: "0 24px 60px rgba(0,0,0,0.45)",
      }}
    >
      {header && (
        <div style={{ fontFamily: t.font, fontWeight: 800, fontSize: 22, color: t.muted, marginBottom: 28, textTransform: "uppercase", letterSpacing: "0.08em", textAlign: "center" }}>
          {header}
        </div>
      )}
      <div style={{ position: "relative", width }}>
        <svg width={width} height={6} style={{ position: "absolute", top: 17, left: 0, overflow: "visible" }}>
          <line x1={colWidth / 2} y1={3} x2={width - colWidth / 2} y2={3} stroke="rgba(255,255,255,0.15)" strokeWidth={5} />
          <line x1={colWidth / 2} y1={3} x2={interpolate(lineP, [0, 1], [colWidth / 2, width - colWidth / 2])} y2={3} stroke={t.primary} strokeWidth={5} />
        </svg>
        <div style={{ display: "flex", position: "relative" }}>
          {milestones.map((m, i) => {
            const dotDelay = delay + 6 + i * 12;
            const p = spring({ frame: frame - dotDelay, fps, config: { damping: 14, stiffness: 170 } });
            const scale = interpolate(p, [0, 1], [0.3, 1], { extrapolateLeft: "clamp" });
            const opacity = interpolate(p, [0, 1], [0, 1], { extrapolateLeft: "clamp" });
            return (
              <div key={i} style={{ width: colWidth, display: "flex", flexDirection: "column", alignItems: "center", opacity, transform: `scale(${scale})` }}>
                <div
                  style={{
                    width: m.emphasize ? 36 : 26,
                    height: m.emphasize ? 36 : 26,
                    borderRadius: "50%",
                    background: m.emphasize ? t.primary : "#0a0a0a",
                    border: `3px solid ${m.emphasize ? t.primary : "rgba(255,255,255,0.5)"}`,
                    boxShadow: m.emphasize ? `0 0 0 10px ${t.primary}25` : "none",
                  }}
                />
                <div style={{ marginTop: 26, fontFamily: t.font, fontWeight: 800, fontSize: 27, color: m.emphasize ? t.primary : t.text }}>{m.date}</div>
                <div style={{ marginTop: 8, fontFamily: t.font, fontWeight: 500, fontSize: 19, color: t.muted, textAlign: "center", maxWidth: colWidth + 10, lineHeight: 1.35 }}>{m.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ─── BranchingTimeline — vertical history trunk that forks in two ───────
// Built to merge three previously-separate beats (a history timeline, an
// "order" stamp, and a US-vs-rest-of-world split) into one continuous
// top-to-bottom visual: a vertical trunk of dated milestones runs down the
// canvas (this portrait format has height to spare, unlike Timeline's
// horizontal row), then literally forks into two diagonal branches, each
// ending at its own outcome card - the fork IS the "then it split into two
// different outcomes" beat, not a separate cut to a separate diagram.
//
// Spans two adjacent video segments in practice: render once with
// `instant` unset (trunk animates in) in the earlier segment, then again
// in the next segment with `instant` set (trunk/milestones render already
// -settled, no re-animation) plus `left`/`right` to animate the fork -
// same position/geometry both times, so it reads as one uncut shot across
// the audio cut, not two different diagrams.

export interface BranchMilestone {
  date: string;
  label: string;
  emphasize?: boolean;
}

export interface BranchEnd {
  /** Real flag/logo image - use this OR emoji, not both. */
  iconSrc?: string;
  /** A literal emoji character (e.g. "🌍") when no real image applies. */
  emoji?: string;
  label: string;
  sublabel?: string;
  color: string;
  /** Extra content under the sublabel (e.g. a small logo + caption),
   * fading in on its own delay - kept in normal flow (not a Sequence) so
   * it stacks correctly instead of overlapping earlier siblings. */
  extra?: React.ReactNode;
  extraDelay?: number; // seconds, relative to forkDelay
}

export const BranchingTimeline: React.FC<{
  milestones: BranchMilestone[];
  header?: string;
  left?: BranchEnd;
  right?: BranchEnd;
  width?: number;
  trunkHeight?: number;
  branchDrop?: number;
  position: Point;
  delay?: number;
  /** Render the trunk + milestones already fully settled, no entrance
   * animation - use on the second (continuation) call. */
  instant?: boolean;
  forkDelay?: number;
  theme?: Partial<Theme>;
}> = ({
  milestones,
  header,
  left,
  right,
  width = 780,
  trunkHeight = 620,
  branchDrop = 230,
  position,
  delay = 0,
  instant = false,
  forkDelay = 0,
  theme: tp,
}) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const n = milestones.length;
  const trunkX = width / 2;
  const leftX = width * 0.16;
  const rightX = width * 0.84;
  const forkY = trunkHeight;
  const endY = trunkHeight + branchDrop;
  const cardRoom = 240;

  const containerOpacity = instant ? 1 : linear(frame, delay, 14);
  const trunkP = instant ? 1 : linear(frame, delay + 4, 26);
  const branchP = left || right ? linear(frame, forkDelay + 4, 22) : 0;

  const EndCard: React.FC<{ end: BranchEnd; x: number }> = ({ end, x }) => {
    const p = spring({ frame: frame - (forkDelay + 14), fps, config: { damping: 14, stiffness: 150 } });
    const scale = interpolate(p, [0, 1], [0.6, 1], { extrapolateLeft: "clamp" });
    const opacity = interpolate(p, [0, 1], [0, 1], { extrapolateLeft: "clamp" });
    const extraOpacity = end.extra ? interpolate(frame - (forkDelay + (end.extraDelay ?? 0) * fps), [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
    return (
      <div
        style={{
          position: "absolute",
          left: x,
          top: endY,
          transform: `translate(-50%, 0) scale(${scale})`,
          opacity,
          width: width * 0.42,
          padding: "26px 20px",
          borderRadius: 20,
          background: `${end.color}14`,
          border: `1.5px solid ${end.color}66`,
          textAlign: "center",
        }}
      >
        {end.iconSrc && <Img src={end.iconSrc} style={{ width: 84, height: 56, objectFit: "cover", borderRadius: 8, margin: "0 auto 14px" }} />}
        {end.emoji && <div style={{ fontSize: 48, lineHeight: 1, marginBottom: 10 }}>{end.emoji}</div>}
        <div style={{ fontFamily: t.font, fontWeight: 900, fontSize: 22, color: "#fff", marginBottom: 6 }}>{end.label}</div>
        {end.sublabel && <div style={{ fontFamily: t.mono, fontSize: 13, color: end.color, textTransform: "uppercase" }}>{end.sublabel}</div>}
        {end.extra && <div style={{ marginTop: 14, opacity: extraOpacity }}>{end.extra}</div>}
      </div>
    );
  };

  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)", opacity: containerOpacity, width, height: endY + cardRoom }}>
      {header && (
        <div style={{ textAlign: "center", fontFamily: t.font, fontWeight: 800, fontSize: 22, color: t.muted, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 18 }}>
          {header}
        </div>
      )}

      <svg width={width} height={endY} style={{ position: "absolute", top: header ? 40 : 0, left: 0, overflow: "visible" }}>
        <line x1={trunkX} y1={0} x2={trunkX} y2={trunkHeight} stroke="rgba(255,255,255,0.12)" strokeWidth={4} />
        <line x1={trunkX} y1={0} x2={trunkX} y2={trunkHeight * Math.min(1, trunkP)} stroke={t.primary} strokeWidth={4} />
        {left && (
          <line x1={trunkX} y1={forkY} x2={leftX} y2={endY} stroke={left.color} strokeWidth={3.5} opacity={branchP} />
        )}
        {right && (
          <line x1={trunkX} y1={forkY} x2={rightX} y2={endY} stroke={right.color} strokeWidth={3.5} opacity={branchP} />
        )}
      </svg>

      <div style={{ position: "absolute", top: header ? 40 : 0, left: 0, width, height: trunkHeight }}>
        {milestones.map((m, i) => {
          const y = (i / (n - 1)) * trunkHeight;
          const dotDelay = delay + 8 + i * 9;
          const p = instant ? 1 : spring({ frame: frame - dotDelay, fps, config: { damping: 14, stiffness: 170 } });
          const scale = interpolate(p, [0, 1], [0.3, 1], { extrapolateLeft: "clamp" });
          const opacity = interpolate(p, [0, 1], [0, 1], { extrapolateLeft: "clamp" });
          // Dot and label are two independently-centered elements, not one
          // flex row centered on the trunk - centering the whole row on
          // trunkX shifted the dot off the line and put the label text
          // right on top of it (caught on a real render).
          return (
            <React.Fragment key={i}>
              <div
                style={{
                  position: "absolute",
                  left: trunkX,
                  top: y,
                  transform: `translate(-50%, -50%) scale(${scale})`,
                  opacity,
                  width: m.emphasize ? 22 : 16,
                  height: m.emphasize ? 22 : 16,
                  borderRadius: "50%",
                  background: m.emphasize ? t.primary : "#0a0a0a",
                  border: `3px solid ${m.emphasize ? t.primary : "rgba(255,255,255,0.5)"}`,
                  boxShadow: m.emphasize ? `0 0 0 8px ${t.primary}25` : "none",
                }}
              />
              <div style={{ position: "absolute", left: trunkX + 26, top: y, transform: `translate(0, -50%) scale(${scale})`, transformOrigin: "left center", opacity, whiteSpace: "nowrap" }}>
                <span style={{ fontFamily: t.font, fontWeight: 800, fontSize: 24, color: m.emphasize ? t.primary : t.text }}>{m.date}</span>
                <span style={{ marginLeft: 12, fontFamily: t.font, fontWeight: 500, fontSize: 17, color: t.muted }}>{m.label}</span>
              </div>
            </React.Fragment>
          );
        })}
      </div>

      {left && <EndCard end={left} x={leftX} />}
      {right && <EndCard end={right} x={rightX} />}
    </div>
  );
};

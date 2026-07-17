/**
 * Chrome — minimal "this is a real website / this is a real terminal"
 * framing, the Ken Burns + callout technique for panning across a
 * captured screenshot, and a real syntax-highlighted code block. Built
 * per docs/HYPERSCALE_UPGRADE_PLAN.md and docs/REMOTION_TEMPLATE_REFERENCE.md.
 *
 * Same principle as PhoneFeedMock ("flat phone silhouette, no fake OS
 * chrome"): BrowserWindow/TerminalWindow signal what they are with the
 * minimum chrome needed — a thin title bar and three small muted dots,
 * not a full fake Safari toolbar or macOS menu bar. The content inside
 * (typically a real sourced screenshot, see ASSET_SOURCING.md) is the
 * point, not the frame around it.
 *
 * ScreenZoomPan's pan/zoom easing was informed by studying
 * reactvideoeditor/remotion-templates' ken-burns.tsx (MIT, verified by
 * reading the whole README including its License section, not just the
 * template tables), then written fresh in this project's own idiom.
 *
 * CodeBlock and CursorPoint are adapted from av/remotion-bits (MIT via
 * package.json) — CodeBlock uses the same prism-react-renderer syntax
 * highlighting they use, simplified to the features this pipeline
 * actually needs (line reveal + one highlighted line, not their full
 * focus-blur/4-direction-stagger feature set). CursorPoint takes their
 * "cursor flies over a screenshot" idea but drops their Scene3D camera
 * system entirely — that's a 3D-space camera abstraction that doesn't
 * fit this project's flat 2D Cinematic look; the flat version here is a
 * simple 2D point-to-point move.
 */
import React from "react";
import { Img, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { Highlight, themes, type Language } from "prism-react-renderer";
import type { Theme, Point } from "./modcontv2";
import { CINEMATIC_THEME } from "./cinematic";

const linear = (frame: number, delay: number, durationFrames: number) =>
  interpolate(frame - delay, [0, durationFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

// Three small muted dots — the minimum signal for "window", not a fake
// traffic-light control (no red/yellow/green, no functional pretense).
const WindowDots: React.FC<{ theme: Theme }> = ({ theme: t }) => (
  <div style={{ display: "flex", gap: 6 }}>
    {[0, 1, 2].map((i) => (
      <div key={i} style={{ width: 8, height: 8, borderRadius: "50%", background: t.muted }} />
    ))}
  </div>
);

// ─── BrowserWindow — real website/screenshot content ───────────────────

export const BrowserWindow: React.FC<{
  url: string;
  children: React.ReactNode;
  width: number;
  height: number;
  position: Point;
  delay?: number;
  theme?: Partial<Theme>;
}> = ({ url, children, width, height, position, delay = 0, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const entrance = linear(frame, delay, 14);
  const scale = interpolate(entrance, [0, 1], [0.96, 1]);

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
        borderRadius: 14,
        overflow: "hidden",
        border: `1px solid ${t.glassBorder}`,
        boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ height: 40, flexShrink: 0, background: "#161616", display: "flex", alignItems: "center", padding: "0 14px", gap: 14 }}>
        <WindowDots theme={t} />
        <div style={{ flex: 1, background: "rgba(255,255,255,0.06)", borderRadius: 100, padding: "5px 14px", textAlign: "center" }}>
          <span style={{ fontFamily: t.mono, fontSize: 12, color: t.muted }}>{url}</span>
        </div>
      </div>
      <div style={{ position: "relative", flex: 1, background: "#000", overflow: "hidden" }}>{children}</div>
    </div>
  );
};

// ─── TerminalWindow — command/output or a captured terminal session ────

export const TerminalWindow: React.FC<{
  title?: string;
  children: React.ReactNode;
  width: number;
  height: number;
  position: Point;
  delay?: number;
  theme?: Partial<Theme>;
}> = ({ title, children, width, height, position, delay = 0, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const entrance = linear(frame, delay, 14);
  const scale = interpolate(entrance, [0, 1], [0.96, 1]);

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
        borderRadius: 14,
        overflow: "hidden",
        border: `1px solid ${t.glassBorder}`,
        boxShadow: "0 20px 50px rgba(0,0,0,0.5)",
        background: "#0a0a0a",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ height: 36, flexShrink: 0, background: "#161616", display: "flex", alignItems: "center", padding: "0 14px", gap: 14 }}>
        <WindowDots theme={t} />
        {title && <span style={{ fontFamily: t.mono, fontSize: 12, color: t.muted }}>{title}</span>}
      </div>
      <div style={{ position: "relative", flex: 1, padding: 18, overflow: "hidden" }}>{children}</div>
    </div>
  );
};

// ─── ScreenZoomPan — Ken Burns pan/zoom across a captured screenshot,   ─
// ─── with an optional highlight box on the current focus region        ─
//
// Keep the source image's pixel dimensions modest (roughly ≤1000px on the
// long edge) and crop out any part of a full-page capture you don't
// actually zoom into first. A raw full-page screenshot (e.g. 2000x1500 or
// 1470x8260) combined with a tight zoom keyframe forces a large CSS
// scale() on a huge <img> — this was observed to render inconsistently
// in headless Chromium (same computed rect/scale, but different frames
// of the SAME render showed different crops, reproducibly, until the
// source image was downsized). Pre-crop to the region you use with PIL
// and resize down before pointing ScreenZoomPan at it.

export interface ScreenFocusKeyframe {
  /** When this focus becomes active, in seconds — pair with real word timestamps. */
  atSeconds: number;
  /** Pixel region in the SOURCE image the camera frames (fills the container). */
  rect: { x: number; y: number; width: number; height: number };
  /** Optional smaller sub-region (SOURCE pixel coords) to draw a callout
   * box around, once framed — e.g. one stat inside an otherwise-visible
   * sidebar. Independent of `rect`: the box highlights a specific element
   * without the camera zooming in until it's the only thing on screen. */
  highlightRect?: { x: number; y: number; width: number; height: number };
  /** Frames to ease into this keyframe from the previous one. */
  transitionFrames?: number;
}

export const ScreenZoomPan: React.FC<{
  src: string;
  /** Natural pixel size of the source screenshot — required to convert rects to a crop/scale transform. */
  naturalWidth: number;
  naturalHeight: number;
  /** Actual pixel size of the container this renders into (e.g. BrowserWindow's
   * content area, NOT the outer window width/height — subtract its header and
   * any padding). REQUIRED: scale must be computed against the real container
   * size, not naturalWidth — using naturalWidth here only "worked" by
   * coincidence when it happened to match the container, and produced a
   * silent gap or overflow on the right/bottom edge whenever it didn't. */
  containerWidth: number;
  containerHeight: number;
  keyframes: ScreenFocusKeyframe[];
  fps?: number;
  theme?: Partial<Theme>;
}> = ({ src, naturalWidth, naturalHeight, containerWidth, containerHeight, keyframes, fps = 30, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const sorted = [...keyframes].sort((a, b) => a.atSeconds - b.atSeconds);

  // Find the two keyframes surrounding the current frame and interpolate
  // between their rects — this is the actual Ken Burns move.
  let prev = sorted[0];
  let next = sorted[sorted.length - 1];
  for (let i = 0; i < sorted.length - 1; i++) {
    if (frame >= sorted[i].atSeconds * fps) {
      prev = sorted[i];
      next = sorted[i + 1];
    }
  }
  const prevFrame = prev.atSeconds * fps;
  const nextFrame = next.atSeconds * fps;
  const transitionFrames = next.transitionFrames ?? 24;
  // Hold at prev's rect, then ease in, arriving exactly at nextFrame —
  // NOT starting the ease at prevFrame regardless of how far away
  // nextFrame is (that made the camera snap to the next keyframe within
  // transitionFrames of the segment starting, then sit still for the
  // remaining hold time, instead of panning to arrive on the narration cue).
  const transitionStart = Math.max(prevFrame, nextFrame - transitionFrames);
  const segmentProgress = prev === next ? 1 : interpolate(frame, [transitionStart, nextFrame], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const rect = {
    x: interpolate(segmentProgress, [0, 1], [prev.rect.x, next.rect.x]),
    y: interpolate(segmentProgress, [0, 1], [prev.rect.y, next.rect.y]),
    width: interpolate(segmentProgress, [0, 1], [prev.rect.width, next.rect.width]),
    height: interpolate(segmentProgress, [0, 1], [prev.rect.height, next.rect.height]),
  };

  if (typeof window !== "undefined") {
    for (const kf of [prev, next]) {
      const rectAspect = kf.rect.width / kf.rect.height;
      const containerAspect = containerWidth / containerHeight;
      if (Math.abs(rectAspect - containerAspect) / containerAspect > 0.02) {
        console.warn(
          `ScreenZoomPan: keyframe rect aspect (${rectAspect.toFixed(3)}) doesn't match container aspect (${containerAspect.toFixed(3)}) — this will crop unevenly or show a gap on one edge. Recompute rect.width/height to match containerWidth/containerHeight's ratio.`,
        );
      }
    }
  }

  // object-fit:cover math: scale the whole source image up so `rect`
  // exactly fills the CONTAINER (not the source image's own natural
  // size - that was the bug: naturalWidth/rect.width only fills the
  // container when naturalWidth happens to equal containerWidth, and
  // silently gaps or overflows otherwise), then shift so `rect`'s
  // top-left lands at the container's origin. Container is assumed to
  // match `rect`'s aspect ratio (see the dev-time warning above) so
  // this is a pure fill, not a squash.
  const scale = containerWidth / rect.width;
  const translateX = -rect.x * scale;
  const translateY = -rect.y * scale;

  // The highlight box is a sub-region of the SOURCE image — map it through
  // the same camera transform to find where it lands on screen, rather
  // than covering the whole frame. Only show once the pan has mostly
  // settled onto the keyframe that actually wants a highlight.
  const activeKeyframe = segmentProgress > 0.85 ? next : prev;
  const highlightRect = activeKeyframe.highlightRect;
  const highlightOpacity = interpolate(segmentProgress, [0.85, 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <Img
        src={src}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: naturalWidth,
          height: naturalHeight,
          transform: `translate(${translateX}px, ${translateY}px) scale(${scale})`,
          transformOrigin: "top left",
        }}
      />
      {highlightRect && (
        <div
          style={{
            position: "absolute",
            left: (highlightRect.x - rect.x) * scale,
            top: (highlightRect.y - rect.y) * scale,
            width: highlightRect.width * scale,
            height: highlightRect.height * scale,
            border: `3px solid ${t.primary}`,
            borderRadius: 4,
            boxShadow: `0 0 16px 2px ${t.primary}80`,
            opacity: highlightOpacity,
          }}
        />
      )}
    </div>
  );
};

// ─── CodeBlock — real syntax highlighting, line-by-line reveal ─────────

export const CodeBlock: React.FC<{
  code: string;
  language?: Language;
  /** 1-indexed line number to tint as the important line. */
  highlightLine?: number;
  fontSize?: number;
  delay?: number;
  /** Frames between each line's reveal — 0 shows the whole block at once. */
  lineStagger?: number;
  theme?: Partial<Theme>;
}> = ({ code, language = "tsx", highlightLine, fontSize = 20, delay = 0, lineStagger = 4, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();

  return (
    <Highlight theme={themes.vsDark} code={code.replace(/\n$/, "")} language={language}>
      {({ tokens, getLineProps, getTokenProps }) => (
        <div style={{ fontFamily: t.mono, fontSize, lineHeight: 1.6, color: t.text }}>
          {tokens.map((line, i) => {
            const p = linear(frame, delay + i * lineStagger, 14);
            const isHighlighted = highlightLine === i + 1;
            return (
              <div
                key={i}
                {...getLineProps({ line })}
                style={{
                  opacity: p,
                  transform: `translateX(${interpolate(p, [0, 1], [10, 0])}px)`,
                  background: isHighlighted ? `${t.primary}22` : "transparent",
                  borderLeft: isHighlighted ? `3px solid ${t.primary}` : "3px solid transparent",
                  padding: "1px 8px",
                }}
              >
                {line.map((token, key) => (
                  <span key={key} {...getTokenProps({ token })} />
                ))}
              </div>
            );
          })}
        </div>
      )}
    </Highlight>
  );
};

// ─── CursorPoint — flat animated cursor moving between named targets ───

export interface CursorKeyframe {
  atSeconds: number;
  /** Position within the parent container (not source-image pixel coords — this sits on top of whatever's already been framed/panned to, e.g. inside a BrowserWindow). */
  position: Point;
  /** Show a click pulse once the cursor arrives at this keyframe. */
  click?: boolean;
}

export const CursorPoint: React.FC<{
  keyframes: CursorKeyframe[];
  /** Defaults to the composition's actual fps — override only for a nested Sequence rendered at a different rate. */
  fps?: number;
  theme?: Partial<Theme>;
}> = ({ keyframes, fps, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps: videoFps } = useVideoConfig();
  const actualFps = fps ?? videoFps;
  const sorted = [...keyframes].sort((a, b) => a.atSeconds - b.atSeconds);

  let prev = sorted[0];
  let next = sorted[sorted.length - 1];
  for (let i = 0; i < sorted.length - 1; i++) {
    if (frame >= sorted[i].atSeconds * actualFps) {
      prev = sorted[i];
      next = sorted[i + 1];
    }
  }
  const prevFrame = prev.atSeconds * actualFps;
  const nextFrame = next.atSeconds * actualFps;
  const moveP = prev === next ? 1 : interpolate(frame, [prevFrame, nextFrame], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const eased = interpolate(moveP, [0, 1], [0, 1], { easing: (x) => 1 - Math.pow(1 - x, 3) });

  const x = interpolate(eased, [0, 1], [prev.position.x, next.position.x]);
  const y = interpolate(eased, [0, 1], [prev.position.y, next.position.y]);

  const arrivedFrame = next.atSeconds * actualFps;
  const clickAge = frame - arrivedFrame;
  const clickPulse = next.click && clickAge >= 0 && clickAge < 20 ? interpolate(clickAge, [0, 20], [0, 1]) : null;

  return (
    <div style={{ position: "absolute", left: x, top: y, transform: "translate(-4px, -2px)", pointerEvents: "none" }}>
      {clickPulse !== null && (
        <div
          style={{
            position: "absolute",
            left: 8,
            top: 8,
            width: 28,
            height: 28,
            borderRadius: "50%",
            border: `2px solid ${t.primary}`,
            transform: `translate(-50%, -50%) scale(${1 + clickPulse * 1.4})`,
            opacity: 1 - clickPulse,
          }}
        />
      )}
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.5))" }}>
        <path d="M4 3 L4 20 L9 16 L12 22 L15 20.5 L12 14.5 L18 14 Z" fill={t.text} stroke="#000" strokeWidth={1} />
      </svg>
    </div>
  );
};

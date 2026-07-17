/**
 * Media — wrapper for images sourced from the internet (logos, badges,
 * screenshots). Plain <Img> renders flat and hard-edged, which reads as
 * a pasted sticker; ElevatedImage gives every downloaded image the same
 * rounded-corner + drop-shadow treatment so it looks like an intentional
 * card sitting on the scene, not a screenshot slapped on top.
 */

import React from "react";
import { Img, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import type { Point, Theme } from "./modcontv2";
import { CINEMATIC_THEME } from "./cinematic";

export const ElevatedImage: React.FC<{
  src: string;
  width: number;
  height?: number;
  position: Point;
  borderRadius?: number;
  background?: string;
  padding?: number;
  delay?: number;
  durationInFrames?: number;
}> = ({
  src,
  width,
  height,
  position,
  borderRadius = 24,
  background = "#ffffff",
  padding = 0,
  delay = 0,
  durationInFrames = 12,
}) => {
  const frame = useCurrentFrame();
  const entrance = interpolate(frame - delay, [0, durationInFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = interpolate(entrance, [0, 1], [0.85, 1]);

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity: entrance,
        width,
        height: height ?? width,
        borderRadius,
        background,
        padding,
        overflow: "hidden",
        boxShadow: "0 12px 32px rgba(0,0,0,0.45), 0 2px 8px rgba(0,0,0,0.3)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Img src={src} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
    </div>
  );
};

/**
 * ImageComparisonSlider — before/after divider sliding across two real
 * images. Adapted from reactvideoeditor/remotion-templates' Image
 * Comparison Slider (MIT), rewritten in this project's idiom. Genuinely
 * common in tech news: "old UI vs new UI", "before/after" product shots —
 * per docs/REMOTION_TEMPLATE_REFERENCE.md's Image & Media triage.
 */
export const ImageComparisonSlider: React.FC<{
  beforeSrc: string;
  afterSrc: string;
  beforeLabel?: string;
  afterLabel?: string;
  width: number;
  height: number;
  position: Point;
  /** Frame the divider reaches its resting position — driven by narration if you have a specific beat. */
  revealDelay?: number;
  theme?: Partial<Theme>;
}> = ({ beforeSrc, afterSrc, beforeLabel, afterLabel, width, height, position, revealDelay = 20, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - revealDelay, fps, config: { damping: 20, stiffness: 60 } });
  const dividerX = interpolate(p, [0, 1], [width * 0.85, width * 0.5]);

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: "translate(-50%, -50%)",
        width,
        height,
        borderRadius: 14,
        overflow: "hidden",
        border: `1px solid ${t.glassBorder}`,
      }}
    >
      <Img src={afterSrc} style={{ position: "absolute", width: "100%", height: "100%", objectFit: "cover" }} />
      <div style={{ position: "absolute", top: 0, left: 0, width: dividerX, height: "100%", overflow: "hidden" }}>
        <Img src={beforeSrc} style={{ width, height: "100%", objectFit: "cover" }} />
      </div>
      <div style={{ position: "absolute", top: 0, left: dividerX - 2, width: 4, height: "100%", background: t.primary }} />
      <div style={{ position: "absolute", top: "50%", left: dividerX, transform: "translate(-50%, -50%)", width: 36, height: 36, borderRadius: "50%", background: t.primary, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 12px rgba(0,0,0,0.4)" }}>
        <div style={{ width: 0, height: 0, borderTop: "6px solid transparent", borderBottom: "6px solid transparent", borderRight: "8px solid #000", marginRight: 4 }} />
        <div style={{ width: 0, height: 0, borderTop: "6px solid transparent", borderBottom: "6px solid transparent", borderLeft: "8px solid #000" }} />
      </div>
      {beforeLabel && (
        <div style={{ position: "absolute", top: 14, left: 14, background: "rgba(0,0,0,0.6)", padding: "4px 12px", borderRadius: 100, fontFamily: t.font, fontSize: 13, fontWeight: 700, color: t.text }}>{beforeLabel}</div>
      )}
      {afterLabel && (
        <div style={{ position: "absolute", top: 14, right: 14, background: "rgba(0,0,0,0.6)", padding: "4px 12px", borderRadius: 100, fontFamily: t.font, fontSize: 13, fontWeight: 700, color: t.text }}>{afterLabel}</div>
      )}
    </div>
  );
};

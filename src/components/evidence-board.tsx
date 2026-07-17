/**
 * Evidence Board — corkboard/investigation-board aesthetic: real photos
 * pinned in place, joined by an animated string that draws from one to
 * the other. Built for "insider secret" narration beats ("X called Y" /
 * "the letter named these two countries") where the fact IS a connection
 * between two real, sourced entities — the string draw makes that
 * connection a visible event instead of an implied one.
 *
 * Standalone, not a FlowScene preset: FlowScene's packets model a system
 * moving data between abstract nodes; this models a human investigator
 * connecting two pieces of real evidence. Different purpose, own file.
 */

import React from "react";
import { Img, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import type { Theme, Point } from "./modcontv2";
import { CINEMATIC_THEME } from "./cinematic";

const CANVAS_W = 1080;
const CANVAS_H = 1920;

// ─── EvidencePhoto — pinned polaroid, thumbtack + real drop shadow ─────

export const EvidencePhoto: React.FC<{
  src: string;
  caption?: string;
  captionFontSize?: number;
  position: Point;
  width?: number;
  rotation?: number;
  delay?: number;
  theme?: Partial<Theme>;
}> = ({ src, caption, captionFontSize = 15, position, width = 300, rotation = -3, delay = 0, theme: tp }) => {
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
      }}
    >
      {/* thumbtack */}
      <div
        style={{
          position: "absolute",
          top: -9,
          left: "50%",
          transform: "translate(-50%, 0)",
          width: 17,
          height: 17,
          borderRadius: "50%",
          background: "radial-gradient(circle at 35% 30%, #ff9270, #c92200)",
          boxShadow: "0 3px 6px rgba(0,0,0,0.55)",
          zIndex: 2,
        }}
      />
      <div style={{ background: "#fff", borderRadius: 4, padding: 14, paddingBottom: caption ? captionFontSize * 2.6 : 14, boxShadow: "0 16px 34px rgba(0,0,0,0.5)" }}>
        <div style={{ width, height: photoHeight, overflow: "hidden", background: "#111" }}>
          <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        {caption && (
          <div style={{ marginTop: 10, textAlign: "center", fontFamily: t.mono, fontSize: captionFontSize, color: "#111", textTransform: "uppercase", letterSpacing: "0.03em" }}>
            {caption}
          </div>
        )}
      </div>
    </div>
  );
};

// ─── EvidenceLink — animated string between two evidence points ───────
// Draws from `from` to `to` over `drawFrames`, then a bright pulse
// travels the line on a loop (the connection stays "live"). `bow` bends
// the line perpendicular to its axis (px) for branching/parallel links
// out of the same node so they don't overlap. Render this BEFORE the
// EvidencePhoto calls if the string should tuck behind the photos.

export const EvidenceLink: React.FC<{
  from: Point;
  to: Point;
  delay?: number;
  drawFrames?: number;
  bow?: number;
  color?: string;
  theme?: Partial<Theme>;
}> = ({ from, to, delay = 0, drawFrames = 18, bow = 0, color, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const resolvedColor = color ?? t.primary;
  const frame = useCurrentFrame();
  const rel = Math.max(0, frame - delay);
  const drawP = Math.max(0, Math.min(1, rel / drawFrames));

  const mx = (from.x + to.x) / 2;
  const my = (from.y + to.y) / 2;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const cx = mx + nx * bow;
  const cy = my + ny * bow;

  const pointAt = (tt: number) => ({
    x: (1 - tt) * (1 - tt) * from.x + 2 * (1 - tt) * tt * cx + tt * tt * to.x,
    y: (1 - tt) * (1 - tt) * from.y + 2 * (1 - tt) * tt * cy + tt * tt * to.y,
  });

  const SAMPLES = 24;
  let total = 0;
  const cum: number[] = [0];
  let prev = from;
  for (let i = 1; i <= SAMPLES; i++) {
    const pt = pointAt(i / SAMPLES);
    total += Math.hypot(pt.x - prev.x, pt.y - prev.y);
    cum.push(total);
    prev = pt;
  }

  const drawnLength = total * drawP;
  let tipTt = 1;
  for (let i = 0; i <= SAMPLES; i++) {
    if (cum[i] >= drawnLength) {
      tipTt = i / SAMPLES;
      break;
    }
  }
  const tip = pointAt(tipTt);
  const justBeforeTip = pointAt(Math.max(0, tipTt - 0.04));
  const arrowAngle = (Math.atan2(tip.y - justBeforeTip.y, tip.x - justBeforeTip.x) * 180) / Math.PI;

  const pulseCycle = 60;
  const pulseActive = drawP >= 1;
  const pulseT = pulseActive ? ((rel - drawFrames) % pulseCycle) / pulseCycle : 0;
  const pulsePoint = pointAt(pulseT);

  const pathD = `M ${from.x} ${from.y} Q ${cx} ${cy} ${to.x} ${to.y}`;

  return (
    <svg width={CANVAS_W} height={CANVAS_H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
      <path d={pathD} fill="none" stroke={resolvedColor} strokeWidth={2.5} strokeDasharray={`${drawnLength} ${total}`} strokeLinecap="round" opacity={0.85} />

      {/* arrowhead, appears once the line reaches the end */}
      {drawP >= 0.98 && (
        <polygon
          points="0,-7 16,0 0,7"
          fill={resolvedColor}
          transform={`translate(${to.x}, ${to.y}) rotate(${arrowAngle})`}
          style={{ filter: `drop-shadow(0 0 5px ${resolvedColor})` }}
        />
      )}

      {/* leading pulse while drawing */}
      {drawP > 0 && drawP < 1 && (
        <circle cx={tip.x} cy={tip.y} r={6} fill={resolvedColor} style={{ filter: `drop-shadow(0 0 7px ${resolvedColor})` }} />
      )}

      {/* traveling pulse once fully connected */}
      {pulseActive && (
        <circle cx={pulsePoint.x} cy={pulsePoint.y} r={5} fill="#fff" style={{ filter: `drop-shadow(0 0 9px ${resolvedColor})` }} />
      )}
    </svg>
  );
};

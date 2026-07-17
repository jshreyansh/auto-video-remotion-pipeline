/**
 * FlowScene — a data-driven "system in motion" kit, built after studying
 * two reference explainers (API-gateway and RAG shorts by
 * @krishnachaytanyaa) whose entire teaching power came from MOTION: glowing
 * node diagrams where request-packets visibly travel along edges, get
 * blocked at a gateway, tick live counters, and deplete rate-limit tokens.
 * Our library had 80+ "cards that animate in" but no way to show a system
 * DOING something - this family closes that gap.
 *
 * Modularity model (deliberately game-engine-like): a scene is DATA, not
 * bespoke JSX - nodes[] (who exists, where), edges[] (who talks to whom),
 * packets[] (what travels, when, and whether it survives). One component
 * renders any topology: hub-and-spoke gateway, RAG pipeline loop, queue
 * fan-out... new explainer = new data, zero new component code.
 *
 * STYLE NOTE: this family uses neon glow (drop-shadow filters) - a
 * deliberate, scoped exception to the flat/no-glow Cinematic idiom, same
 * as CommunityOutro's glass material: glow IS the visual language of the
 * "living system diagram" genre. Everything stays flat-color (no
 * gradients); glow is per-element light, not a fill.
 */

import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import type { Point, Theme } from "./modcontv2";
import { CINEMATIC_THEME } from "./cinematic";

const linear = (frame: number, delay: number, durationFrames: number) =>
  interpolate(frame - delay, [0, durationFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

const smooth = (t: number) => t * t * (3 - 2 * t); // ease-in-out for packet travel

// ─── Geometry: quadratic bezier between two nodes ───────────────────────

type XY = { x: number; y: number };

const bezierPoint = (a: XY, b: XY, curvature: number, t: number): XY => {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.max(1, Math.hypot(dx, dy));
  // control point offset perpendicular to the segment
  const cx = mx + (-dy / len) * curvature;
  const cy = my + (dx / len) * curvature;
  const u = 1 - t;
  return {
    x: u * u * a.x + 2 * u * t * cx + t * t * b.x,
    y: u * u * a.y + 2 * u * t * cy + t * t * b.y,
  };
};

const bezierPath = (a: XY, b: XY, curvature: number): string => {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.max(1, Math.hypot(dx, dy));
  const cx = mx + (-dy / len) * curvature;
  const cy = my + (dx / len) * curvature;
  return `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`;
};

// ─── NeonNode — glowing outlined icon + label, the scene's "entity" ─────

export const NeonNode: React.FC<{
  icon?: React.ReactNode;
  label?: string;
  sublabel?: string;
  color?: string;
  size?: number;
  /** External pulse triggers (frames) - e.g. packet arrivals. */
  pulseAt?: number[];
  appearDelay?: number;
  position?: Point; // omit when composed inside FlowScene (it positions)
  theme?: Partial<Theme>;
}> = ({ icon, label, sublabel, color, size = 84, pulseAt = [], appearDelay = 0, position, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = color ?? t.primary;

  const inP = spring({ frame: frame - appearDelay, fps, config: { damping: 13, stiffness: 160 } });
  const scale = interpolate(inP, [0, 1], [0.4, 1], { extrapolateLeft: "clamp" });
  const opacity = interpolate(inP, [0, 1], [0, 1], { extrapolateLeft: "clamp" });
  // idle "alive" breathing, like a game entity
  const breath = 0.55 + 0.45 * Math.sin((frame - appearDelay) / 14);

  // arrival pulse rings
  const rings = pulseAt
    .map((p) => frame - p)
    .filter((d) => d >= 0 && d < 16);

  return (
    <div style={{ position: position ? "absolute" : "relative", left: position?.x, top: position?.y, transform: position ? "translate(-50%, -50%)" : undefined, display: "flex", flexDirection: "column", alignItems: "center", opacity, scale: String(scale) }}>
      <div style={{ position: "relative", width: size, height: size }}>
        {rings.map((d, i) => (
          <div key={i} style={{ position: "absolute", inset: 0, borderRadius: size * 0.29, border: `2px solid ${c}`, opacity: 0.7 * (1 - d / 16), transform: `scale(${1 + (d / 16) * 0.8})` }} />
        ))}
        {/* soft halo pad behind the card - the "lit from within" read */}
        <div style={{ position: "absolute", inset: -size * 0.18, borderRadius: "50%", background: c, opacity: 0.05 + breath * 0.05, filter: "blur(14px)" }} />
        <div
          style={{
            position: "relative",
            width: size,
            height: size,
            borderRadius: size * 0.29,
            border: `1.5px solid ${c}`,
            boxShadow: `inset 0 0 0 1px rgba(255,255,255,0.05), inset 0 ${size * 0.12}px ${size * 0.3}px rgba(255,255,255,0.04), 0 10px 30px rgba(0,0,0,0.5)`,
            background: `rgba(255,255,255,0.035)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: c,
            filter: `drop-shadow(0 0 ${5 + breath * 6}px ${c}55)`,
          }}
        >
          {icon}
        </div>
      </div>
      {label && (
        <div style={{ marginTop: 13, padding: "5px 13px", borderRadius: 100, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", fontFamily: t.mono, fontWeight: 500, fontSize: 14.5, letterSpacing: "0.1em", color: t.text, textTransform: "uppercase", whiteSpace: "nowrap" }}>
          {label}
        </div>
      )}
      {sublabel && <div style={{ marginTop: 5, fontFamily: t.font, fontWeight: 500, fontSize: 13, color: t.muted, whiteSpace: "nowrap" }}>{sublabel}</div>}
    </div>
  );
};

// ─── FlowScene — nodes + edges + traveling packets, all declarative ─────

export interface FlowNode {
  id: string;
  x: number;
  y: number;
  icon?: React.ReactNode;
  label?: string;
  sublabel?: string;
  color?: string;
  size?: number;
  appearAt?: number; // seconds
}

export interface FlowEdge {
  from: string;
  to: string;
  /** Perpendicular bulge in px; 0 = straight line. */
  curvature?: number;
  color?: string;
  drawAt?: number; // seconds - dash draws in
}

export interface FlowPacket {
  from: string;
  to: string;
  departAt: number; // seconds
  duration?: number; // seconds, default 1.1
  color?: string;
  /** Blocked packets die at blockT along the path with a red burst
   * instead of arriving - the "gateway rejected it" moment. */
  blocked?: boolean;
  blockT?: number; // 0-1, default 0.55
  size?: number;
}

export const FlowScene: React.FC<{
  nodes: FlowNode[];
  edges: FlowEdge[];
  packets?: FlowPacket[];
  width: number;
  height: number;
  position: Point;
  /** Faint dot-grid "stage floor" behind the diagram (default on) - the
   * scene reads as a designed space instead of shapes floating in void. */
  grid?: boolean;
  theme?: Partial<Theme>;
}> = ({ nodes, edges, packets = [], width, height, position, grid = true, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

  // packet arrivals become node pulses (frames), keyed by node id
  const pulses: Record<string, number[]> = {};
  for (const p of packets) {
    if (p.blocked) continue;
    const arrive = Math.round((p.departAt + (p.duration ?? 1.1)) * fps);
    (pulses[p.to] ??= []).push(arrive);
  }

  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)", width, height }}>
      <svg width={width} height={height} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {grid && (
          <>
            <defs>
              <pattern id="fs-dots" width={44} height={44} patternUnits="userSpaceOnUse">
                <circle cx={2} cy={2} r={1.4} fill="rgba(255,255,255,0.07)" />
              </pattern>
              <radialGradient id="fs-fade" cx="50%" cy="50%" r="65%">
                <stop offset="60%" stopColor="white" stopOpacity="1" />
                <stop offset="100%" stopColor="white" stopOpacity="0" />
              </radialGradient>
              <mask id="fs-mask">
                <rect width={width} height={height} fill="url(#fs-fade)" />
              </mask>
            </defs>
            <rect width={width} height={height} fill="url(#fs-dots)" mask="url(#fs-mask)" />
          </>
        )}
        {edges.map((e, i) => {
          const a = byId[e.from];
          const b = byId[e.to];
          if (!a || !b) return null;
          const drawP = linear(frame, Math.round((e.drawAt ?? 0) * fps), 20);
          const c = e.color ?? "rgba(255,255,255,0.28)";
          return (
            <path
              key={i}
              d={bezierPath(a, b, e.curvature ?? 0)}
              fill="none"
              stroke={c}
              strokeWidth={2}
              strokeDasharray="7 7"
              opacity={drawP}
            />
          );
        })}
        {packets.map((p, i) => {
          const a = byId[p.from];
          const b = byId[p.to];
          if (!a || !b) return null;
          const edge = edges.find((e) => (e.from === p.from && e.to === p.to) || (e.from === p.to && e.to === p.from));
          const curv = edge ? (edge.from === p.from ? edge.curvature ?? 0 : -(edge.curvature ?? 0)) : 0;
          const dur = (p.duration ?? 1.1) * fps;
          const start = p.departAt * fps;
          const raw = (frame - start) / dur;
          const c = p.color ?? t.primary;
          const blockT = p.blockT ?? 0.55;

          if (raw < 0) return null;

          if (p.blocked && raw >= blockT) {
            // burst at the block point, then gone
            const burst = (frame - (start + blockT * dur)) / 12;
            if (burst > 1) return null;
            const pt = bezierPoint(a, b, curv, blockT);
            return (
              <g key={i}>
                <circle cx={pt.x} cy={pt.y} r={6 + burst * 16} fill="none" stroke="#ff3355" strokeWidth={2.5} opacity={1 - burst} />
                <g stroke="#ff3355" strokeWidth={3} strokeLinecap="round" opacity={1 - burst}>
                  <line x1={pt.x - 7} y1={pt.y - 7} x2={pt.x + 7} y2={pt.y + 7} />
                  <line x1={pt.x + 7} y1={pt.y - 7} x2={pt.x - 7} y2={pt.y + 7} />
                </g>
              </g>
            );
          }

          if (raw > 1) return null;
          const tt = smooth(Math.min(raw, 1)) * (p.blocked ? 1 : 1);
          const pt = bezierPoint(a, b, curv, tt);
          const tail = bezierPoint(a, b, curv, Math.max(0, tt - 0.07));
          const r = p.size ?? 6;
          return (
            <g key={i} style={{ filter: `drop-shadow(0 0 6px ${c})` }}>
              <line x1={tail.x} y1={tail.y} x2={pt.x} y2={pt.y} stroke={c} strokeWidth={r * 0.9} strokeLinecap="round" opacity={0.45} />
              <circle cx={pt.x} cy={pt.y} r={r} fill={c} />
            </g>
          );
        })}
      </svg>
      {nodes.map((n) => (
        <div key={n.id} style={{ position: "absolute", left: n.x, top: n.y, transform: "translate(-50%, -50%)" }}>
          <NeonNode icon={n.icon} label={n.label} sublabel={n.sublabel} color={n.color} size={n.size} appearDelay={Math.round((n.appearAt ?? 0) * 30)} pulseAt={pulses[n.id] ?? []} theme={tp} />
        </div>
      ))}
    </div>
  );
};

// ─── LiveCounter — ✓ ROUTED 25 / ✗ BLOCKED 2, ticking on events ────────

export const LiveCounter: React.FC<{
  label: string;
  variant?: "ok" | "blocked";
  /** Seconds at which the count increments. */
  events: number[];
  position: Point;
  appearAt?: number;
  theme?: Partial<Theme>;
}> = ({ label, variant = "ok", events, position, appearAt = 0, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c = variant === "ok" ? "#2ee6a8" : "#ff3355";
  const count = events.filter((e) => e * fps <= frame).length;
  const lastEvent = events.map((e) => e * fps).filter((e) => e <= frame).pop();
  const pop = lastEvent !== undefined ? Math.max(0, 1 - (frame - lastEvent) / 8) : 0;
  const inP = linear(frame, Math.round(appearAt * fps), 12);

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) scale(${1 + pop * 0.1})`,
        opacity: inP,
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "13px 26px 13px 15px",
        borderRadius: 100,
        border: `1px solid ${c}44`,
        background: "rgba(255,255,255,0.045)",
        boxShadow: `inset 0 1px 0 rgba(255,255,255,0.07), 0 10px 26px rgba(0,0,0,0.45)${pop > 0 ? `, 0 0 ${18 * pop}px ${c}44` : ""}`,
      }}
    >
      <div style={{ width: 36, height: 36, borderRadius: "50%", background: `${c}1a`, border: `1.5px solid ${c}`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <svg width={18} height={18} viewBox="0 0 22 22">
          {variant === "ok" ? (
            <path d="M5 11.5 L9.2 15.5 L17 6.5" fill="none" stroke={c} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
          ) : (
            <g stroke={c} strokeWidth={2.6} strokeLinecap="round">
              <line x1={6.5} y1={6.5} x2={15.5} y2={15.5} />
              <line x1={15.5} y1={6.5} x2={6.5} y2={15.5} />
            </g>
          )}
        </svg>
      </div>
      <span style={{ fontFamily: t.font, fontWeight: 900, fontSize: 34, letterSpacing: "-0.02em", color: t.text, fontVariantNumeric: "tabular-nums", lineHeight: 1 }}>{count}</span>
      <span style={{ fontFamily: t.mono, fontWeight: 500, fontSize: 13.5, letterSpacing: "0.14em", color: c, textTransform: "uppercase", paddingTop: 3 }}>{label}</span>
    </div>
  );
};

// ─── TokenMeter — rate-limit bucket: tokens spent and refilled ──────────

export const TokenMeter: React.FC<{
  label?: string;
  sublabel?: string;
  capacity: number;
  /** Seconds at which one token is consumed / refilled. */
  spendAt?: number[];
  refillAt?: number[];
  position: Point;
  appearAt?: number;
  theme?: Partial<Theme>;
}> = ({ label = "RATE LIMIT", sublabel, capacity, spendAt = [], refillAt = [], position, appearAt = 0, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const spent = spendAt.filter((s) => s * fps <= frame).length;
  const refilled = refillAt.filter((s) => s * fps <= frame).length;
  const available = Math.max(0, Math.min(capacity, capacity - spent + refilled));
  const inP = linear(frame, Math.round(appearAt * fps), 12);
  const gold = "#f5b942";

  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)", opacity: inP, textAlign: "center" }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 14, padding: "0 4px" }}>
        <span style={{ fontFamily: t.mono, fontWeight: 500, fontSize: 14, letterSpacing: "0.16em", color: t.text }}>{label}</span>
        <span style={{ fontFamily: t.font, fontWeight: 900, fontSize: 22, color: gold, fontVariantNumeric: "tabular-nums", letterSpacing: "-0.01em" }}>
          {available}<span style={{ fontWeight: 600, fontSize: 14, color: t.muted }}> / {capacity}</span>
        </span>
      </div>
      {/* capsule housing so the tokens read as a bucket, not loose dots */}
      <div
        style={{
          display: "flex",
          gap: 11,
          padding: "13px 16px",
          borderRadius: 100,
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.12)",
          boxShadow: "inset 0 2px 8px rgba(0,0,0,0.45), inset 0 -1px 0 rgba(255,255,255,0.05)",
        }}
      >
        {Array.from({ length: capacity }).map((_, i) => {
          const filled = i < available;
          return (
            <div
              key={i}
              style={{
                width: 24,
                height: 24,
                borderRadius: "50%",
                background: filled ? gold : "rgba(255,255,255,0.04)",
                border: `1.5px solid ${filled ? gold : "rgba(255,255,255,0.16)"}`,
                boxShadow: filled ? `inset 0 2px 3px rgba(255,255,255,0.45), 0 0 9px ${gold}66` : "inset 0 2px 4px rgba(0,0,0,0.4)",
                transition: "none",
              }}
            />
          );
        })}
      </div>
      {sublabel && <div style={{ fontFamily: t.mono, fontWeight: 500, fontSize: 12.5, color: t.muted, marginTop: 12, letterSpacing: "0.04em" }}>{sublabel}</div>}
    </div>
  );
};

// ─── StagePill — the rotating one-line "what's happening now" caption ───

export const StagePill: React.FC<{
  stages: { text: string; atSeconds: number }[];
  position: Point;
  width?: number;
  theme?: Partial<Theme>;
}> = ({ stages, position, width = 700, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sorted = [...stages].sort((a, b) => a.atSeconds - b.atSeconds);
  const idx = sorted.reduce((acc, s, i) => (frame >= s.atSeconds * fps ? i : acc), 0);
  const current = sorted[idx];
  const since = frame - current.atSeconds * fps;
  const fadeIn = Math.min(1, since / 7);
  const rise = (1 - fadeIn) * 10;

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) translateY(${rise}px)`,
        maxWidth: width,
        opacity: Math.max(0.001, fadeIn),
        display: "flex",
        alignItems: "center",
        gap: 16,
        padding: "12px 28px 12px 12px",
        borderRadius: 100,
        background: "rgba(255,255,255,0.055)",
        border: "1px solid rgba(255,255,255,0.13)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.07), 0 12px 30px rgba(0,0,0,0.5)",
        whiteSpace: "nowrap",
      }}
    >
      <div style={{ width: 38, height: 38, borderRadius: "50%", background: `${t.primary}22`, border: `1.5px solid ${t.primary}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: t.font, fontWeight: 900, fontSize: 19, color: t.primary, flexShrink: 0 }}>
        {idx + 1}
      </div>
      {/* progress dots for the remaining stages - "where are we" at a glance */}
      <span style={{ fontFamily: t.font, fontWeight: 600, fontSize: 24, color: t.text, letterSpacing: "-0.01em" }}>{current.text}</span>
      <span style={{ display: "flex", gap: 5, paddingLeft: 4 }}>
        {sorted.map((_, i) => (
          <span key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: i <= idx ? t.primary : "rgba(255,255,255,0.18)" }} />
        ))}
      </span>
    </div>
  );
};

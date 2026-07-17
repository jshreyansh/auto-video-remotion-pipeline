/**
 * Terminal — the chosen unified brand system (Bloomberg-terminal /
 * data-dense direction, picked from design/brand-system-options.html).
 * Monospace throughout, functional signal colors (green/amber/red)
 * instead of decorative ones, precise linear motion instead of springs —
 * deliberately mechanical/exact rather than bouncy or restrained-premium.
 * This replaces GLASS_THEME/SIGNAL_THEME as the default for new videos.
 *
 * v2: bigger scale throughout, layered secondary motion (comet trails,
 * scanline sweeps, signal-strength ticks) instead of a single static
 * shape per component, plus TerminalHUD/ScanlineOverlay — built to
 * composite over real video, not just over a flat background.
 */

import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { X, RadioTower } from "lucide-react";
import type { Theme, Point } from "./modcontv2";

export const TERMINAL_THEME: Theme = {
  primary: "#4ade80", // terminal green
  secondary: "#f59e0b", // amber
  accent: "#ef4444", // red — errors/negative only
  surface: "rgba(74,222,128,0.06)",
  surfaceAlt: "rgba(74,222,128,0.1)",
  glassBg: "#0d1117",
  glassBorder: "rgba(74,222,128,0.3)",
  bg: "#05070a",
  text: "#e5ffe9",
  muted: "rgba(229,255,233,0.5)",
  font: "'JetBrains Mono', 'SF Mono', monospace",
  mono: "'JetBrains Mono', 'SF Mono', monospace",
};

const blink = (frame: number, everyFrames = 15) => (Math.floor(frame / everyFrames) % 2 === 0 ? 1 : 0);

// Precise linear ease-in/out — mechanical rather than springy.
const linear = (frame: number, delay: number, durationFrames: number) =>
  interpolate(frame - delay, [0, durationFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

// ─── Scanline Overlay — composites over ANYTHING, including real video ─

export const ScanlineOverlay: React.FC<{ color?: string; opacity?: number; theme?: Partial<Theme> }> = ({
  color,
  opacity = 0.5,
  theme: tp,
}) => {
  const t = { ...TERMINAL_THEME, ...tp };
  const c = color || t.primary;
  const frame = useCurrentFrame();
  const sweepY = ((frame * 6) % 1920);

  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity }}>
      <AbsoluteFill
        style={{
          backgroundImage: `repeating-linear-gradient(0deg, ${c}0d 0px, transparent 1px, transparent 3px)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: sweepY,
          height: 120,
          background: `linear-gradient(to bottom, transparent, ${c}14, transparent)`,
        }}
      />
    </AbsoluteFill>
  );
};

// ─── Terminal HUD — corner readout meant to sit over real video ───────

export const TerminalHUD: React.FC<{
  label: string;
  value?: string;
  corner?: "tl" | "tr" | "bl" | "br";
  delay?: number;
  theme?: Partial<Theme>;
}> = ({ label, value, corner = "tr", delay = 0, theme: tp }) => {
  const t = { ...TERMINAL_THEME, ...tp };
  const frame = useCurrentFrame();
  const opacity = linear(frame, delay, 10);
  const isTop = corner[0] === "t";
  const isLeft = corner[1] === "l";

  return (
    <div
      style={{
        position: "absolute",
        [isTop ? "top" : "bottom"]: 64,
        [isLeft ? "left" : "right"]: 48,
        opacity,
        display: "flex",
        alignItems: "center",
        gap: 8,
        fontFamily: t.mono,
        fontSize: 16,
        background: "rgba(5,7,10,0.55)",
        border: `1px solid ${t.primary}4d`,
        padding: "8px 14px",
      } as React.CSSProperties}
    >
      <div style={{ width: 8, height: 8, borderRadius: "50%", background: t.accent, opacity: blink(frame, 20) }} />
      <span style={{ color: t.primary, fontWeight: 700, letterSpacing: "0.04em" }}>{label}</span>
      {value && <span style={{ color: t.text, opacity: 0.8 }}>{value}</span>}
    </div>
  );
};

// ─── Terminal Node — labeled box, scan-sweep highlight, signal ticks ───

export const TerminalNode: React.FC<{
  label: string;
  sublabel?: string;
  position: Point;
  color?: string;
  delay?: number;
  theme?: Partial<Theme>;
  icon?: React.FC<{ size?: number; color?: string; strokeWidth?: number }>;
}> = ({ label, sublabel, position, color, delay = 0, theme: tp, icon: Icon = RadioTower }) => {
  const t = { ...TERMINAL_THEME, ...tp };
  const c = color || t.primary;
  const frame = useCurrentFrame();
  const entrance = linear(frame, delay, 12);
  const rel = Math.max(0, frame - delay);
  const sweepX = ((rel * 2.4) % 340) - 40;

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: "translate(-50%, -50%)",
        opacity: entrance,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
      }}
    >
      {/* Signal strength ticks */}
      <div style={{ display: "flex", alignItems: "flex-end", gap: 4 }}>
        {[0, 1, 2, 3, 4].map((i) => {
          const active = Math.floor(rel / 8) % 5 >= i;
          return (
            <div
              key={i}
              style={{
                width: 6,
                height: 10 + i * 6,
                background: active ? c : `${c}25`,
                transition: "background 0.1s",
              }}
            />
          );
        })}
      </div>

      <div
        style={{
          position: "relative",
          minWidth: 260,
          padding: "26px 40px",
          border: `2px solid ${c}`,
          background: t.glassBg,
          overflow: "hidden",
          whiteSpace: "nowrap",
        }}
      >
        {/* Scanning highlight sweep */}
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: sweepX,
            width: 60,
            background: `linear-gradient(90deg, transparent, ${c}22, transparent)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: -8,
            border: `1px solid ${c}4d`,
            opacity: blink(rel),
          }}
        />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}>
          <Icon size={26} color={c} strokeWidth={1.75} />
          <div style={{ fontFamily: t.font, fontSize: 30, fontWeight: 700, color: c, textAlign: "center", letterSpacing: "0.02em" }}>
            {label}
          </div>
        </div>
        {sublabel && (
          <div style={{ fontFamily: t.mono, fontSize: 17, color: t.muted, textAlign: "center", marginTop: 8 }}>
            {sublabel}
          </div>
        )}
      </div>
    </div>
  );
};

// ─── Terminal Path — tick-marked line, comet-trail traveling node ──────

export interface TerminalPathNode {
  label: string;
}

export const TerminalPath: React.FC<{
  nodes: TerminalPathNode[];
  position: Point;
  width?: number;
  color?: string;
  delay?: number;
  cycleFrames?: number;
  /** Drive the traveling node's position (0-1) directly instead of an
   * autonomous loop — pass this computed from real word timestamps so the
   * dot reaches each node exactly when that word is spoken, e.g.
   * interpolate(frame, [gizmoFrame, acquiredFrame, ...], [0, 0.25, ...]). */
  progressOverride?: number;
  theme?: Partial<Theme>;
}> = ({ nodes, position, width = 960, color, delay = 0, cycleFrames = 90, progressOverride, theme: tp }) => {
  const t = { ...TERMINAL_THEME, ...tp };
  const c = color || t.primary;
  const frame = useCurrentFrame();
  const opacity = linear(frame, delay, 10);
  const relativeFrame = Math.max(0, frame - delay);
  const progress = progressOverride ?? (relativeFrame % cycleFrames) / cycleFrames; // linear, no spring/ease
  const step = 1 / (nodes.length - 1);
  const TRAIL = 5;

  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)", opacity }}>
      <div style={{ position: "relative", width, height: 90, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: "50%", height: 2, background: `${c}40`, transform: "translateY(-50%)" }} />
        {Array.from({ length: 41 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: "50%",
              left: `${(i / 40) * 100}%`,
              width: 1.5,
              height: i % 5 === 0 ? 16 : 8,
              background: `${c}59`,
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}

        {/* Comet trail behind the moving node */}
        {Array.from({ length: TRAIL }).map((_, i) => {
          const clamped =
            progressOverride !== undefined
              ? Math.max(0, progressOverride - i * 0.012)
              : (() => {
                  const trailProgress = ((relativeFrame - i * 2.2) % cycleFrames) / cycleFrames;
                  return trailProgress < 0 ? trailProgress + 1 : trailProgress;
                })();
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                top: "50%",
                left: `${clamped * 100}%`,
                width: 14 - i * 2,
                height: 14 - i * 2,
                borderRadius: "50%",
                background: c,
                opacity: 1 - i / TRAIL,
                transform: "translate(-50%, -50%)",
              }}
            />
          );
        })}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: `${progress * 100}%`,
            width: 16,
            height: 16,
            borderRadius: "50%",
            background: c,
            boxShadow: `0 0 20px 4px ${c}80`,
            transform: "translate(-50%, -50%)",
          }}
        />

        {nodes.map((node, i) => {
          const nodeProgress = i * step;
          const isPast = progress >= nodeProgress;
          return (
            <div key={node.label} style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 6,
                  height: 6,
                  background: isPast ? c : t.muted,
                  boxShadow: isPast ? `0 0 10px 2px ${c}80` : "none",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: 28,
                  whiteSpace: "nowrap",
                  color: isPast ? t.text : t.muted,
                  fontSize: 19,
                  fontWeight: 700,
                  fontFamily: t.font,
                  textTransform: "uppercase",
                  letterSpacing: "0.02em",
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

// ─── Terminal Waveform — sharp-edged bars with mirrored reflection ─────

export const TerminalWaveform: React.FC<{
  position: Point;
  width?: number;
  height?: number;
  bars?: number;
  color?: string;
  delay?: number;
  theme?: Partial<Theme>;
}> = ({ position, width = 640, height = 130, bars = 40, color, delay = 0, theme: tp }) => {
  const t = { ...TERMINAL_THEME, ...tp };
  const c = color || t.primary;
  const frame = useCurrentFrame();
  const opacity = linear(frame, delay, 10);
  const relativeFrame = Math.max(0, frame - delay);
  const barWidth = width / bars - 3;

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: "translate(-50%, -50%)",
        width,
        opacity,
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", height }}>
        {Array.from({ length: bars }).map((_, i) => {
          const phase = i * 0.6;
          const amp = 0.2 + 0.8 * Math.abs(Math.sin(relativeFrame * 0.14 + phase));
          return <div key={i} style={{ width: barWidth, height: Math.max(4, amp * height), background: c, opacity: 0.7 + amp * 0.3 }} />;
        })}
      </div>
      {/* Mirrored reflection, faded */}
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", height: height * 0.4, opacity: 0.25 }}>
        {Array.from({ length: bars }).map((_, i) => {
          const phase = i * 0.6;
          const amp = 0.2 + 0.8 * Math.abs(Math.sin(relativeFrame * 0.14 + phase));
          return <div key={i} style={{ width: barWidth, height: Math.max(3, amp * height * 0.4), background: c }} />;
        })}
      </div>
    </div>
  );
};

// ─── Two-endpoint node (caller / receiver) ─────────────────────────────

export const TerminalEndpoint: React.FC<{
  label: string;
  position: Point;
  connected?: boolean;
  color?: string;
  delay?: number;
  theme?: Partial<Theme>;
}> = ({ label, position, connected = true, color, delay = 0, theme: tp }) => {
  const t = { ...TERMINAL_THEME, ...tp };
  const c = color || t.primary;
  const frame = useCurrentFrame();
  const opacity = linear(frame, delay, 10);
  const rel = Math.max(0, frame - delay);
  const pulse = connected ? 1 + Math.sin(rel * 0.15) * 0.04 : 1;

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) scale(${pulse})`,
        opacity,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 14,
      }}
    >
      <div
        style={{
          position: "relative",
          width: 130,
          height: 130,
          border: `2px solid ${connected ? c : t.glassBorder}`,
          background: t.glassBg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: t.mono,
          fontSize: 16,
          color: connected ? c : t.muted,
        }}
      >
        <div style={{ position: "absolute", inset: -6, border: `1px solid ${c}33`, opacity: blink(rel, 24) }} />
        [{label.slice(0, 4).toUpperCase()}]
      </div>
      <div style={{ color: t.text, fontSize: 24, fontWeight: 700, fontFamily: t.font }}>{label}</div>
    </div>
  );
};

export const TerminalError: React.FC<{ position: Point; delay?: number; theme?: Partial<Theme> }> = ({
  position,
  delay = 0,
  theme: tp,
}) => {
  const t = { ...TERMINAL_THEME, ...tp };
  const frame = useCurrentFrame();
  const rel = frame - delay;
  const entrance = linear(frame, delay, 8);
  const shake = rel > 0 && rel < 16 ? Math.sin(rel * 2.2) * (16 - rel) * 0.4 : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(calc(-50% + ${shake}px), -50%)`,
        opacity: Math.max(entrance * blink(rel, 20), 0.35),
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: 68,
        height: 68,
        border: `2px solid ${t.accent}`,
        boxShadow: `0 0 24px ${t.accent}40`,
      }}
    >
      <X size={30} color={t.accent} strokeWidth={2.5} />
    </div>
  );
};

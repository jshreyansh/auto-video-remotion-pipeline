/**
 * Signal — Apple HIG-inspired design language for network/telecom topics.
 *
 * Deliberately not a re-skin of GLASS_THEME: one accent color instead of
 * three, true black background, restrained critically-damped motion
 * (little to no spring overshoot), San Francisco via the -apple-system
 * font stack (renders as real SF Pro on macOS), generous corner radii.
 * Compatible with the existing `Theme` interface, so Intro/Hook/Outro/
 * Section/AttrBar/GlassStat/Counter all work unchanged with this theme.
 */

import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { RadioTower, Phone, X } from "lucide-react";
import type { Theme, Point } from "./modcontv2";

export const SIGNAL_THEME: Theme = {
  primary: "#0a84ff", // Apple system blue (dark mode)
  secondary: "#0a84ff", // one accent, not three — Apple restraint
  accent: "#ff9f0a", // Apple system orange — reserved for "live" moments only
  surface: "rgba(255,255,255,0.05)",
  surfaceAlt: "rgba(255,255,255,0.09)",
  glassBg: "rgba(255,255,255,0.07)",
  glassBorder: "rgba(255,255,255,0.12)",
  bg: "#000000",
  text: "#ffffff",
  muted: "rgba(255,255,255,0.56)",
  font: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', sans-serif",
  mono: "'SF Mono', 'SF Pro Text', -apple-system, monospace",
};

// Critically-damped spring — settles smoothly, minimal bounce.
const calm = (frame: number, fps: number, delay: number) =>
  spring({ frame: frame - delay, fps, config: { damping: 26, stiffness: 160, mass: 0.9 } });

// ─── Cell Tower — icon badge with expanding radio-pulse rings ──────────

export const CellTower: React.FC<{
  label?: string;
  position: Point;
  color?: string;
  delay?: number;
  theme?: Partial<Theme>;
}> = ({ label, position, color, delay = 0, theme: tp }) => {
  const t = { ...SIGNAL_THEME, ...tp };
  const c = color || t.primary;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entrance = calm(frame, fps, delay);
  const scale = interpolate(entrance, [0, 1], [0.85, 1]);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 14,
      }}
    >
      <div style={{ position: "relative", width: 140, height: 140, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {[0, 1, 2].map((ring) => {
          const ringFrame = frame - delay - ring * 18;
          const p = ((ringFrame % 72) + 72) % 72;
          const active = ringFrame >= 0;
          const ringScale = 0.4 + (p / 72) * 1.1;
          const ringOpacity = active ? Math.max(0, 1 - p / 72) * 0.5 : 0;
          return (
            <div
              key={ring}
              style={{
                position: "absolute",
                width: 100,
                height: 100,
                borderRadius: "50%",
                border: `1.5px solid ${c}`,
                transform: `scale(${ringScale})`,
                opacity: ringOpacity,
              }}
            />
          );
        })}
        <div
          style={{
            width: 84,
            height: 84,
            borderRadius: "50%",
            background: `${c}1a`,
            border: `1px solid ${c}40`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <RadioTower size={36} color={c} strokeWidth={1.75} />
        </div>
      </div>
      {label && (
        <div style={{ color: t.text, fontSize: 20, fontWeight: 600, fontFamily: t.font, letterSpacing: "-0.01em" }}>
          {label}
        </div>
      )}
    </div>
  );
};

// ─── Signal Path — multi-hop traveling pulse with a fading trail ───────

export interface SignalNode {
  label: string;
}

export const SignalPath: React.FC<{
  nodes: SignalNode[];
  position: Point;
  width?: number;
  color?: string;
  delay?: number;
  cycleFrames?: number;
  theme?: Partial<Theme>;
}> = ({ nodes, position, width = 900, color, delay = 0, cycleFrames = 90, theme: tp }) => {
  const t = { ...SIGNAL_THEME, ...tp };
  const c = color || t.primary;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entrance = calm(frame, fps, delay);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);

  const relativeFrame = Math.max(0, frame - delay);
  const progress = (relativeFrame % cycleFrames) / cycleFrames;
  const step = 1 / (nodes.length - 1);

  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)", opacity }}>
      <div style={{ position: "relative", width, height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ position: "absolute", left: 0, right: 0, top: "50%", height: 2, background: `${c}25`, transform: "translateY(-50%)" }} />
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: `${progress * 100}%`,
            width: 14,
            height: 14,
            borderRadius: "50%",
            background: c,
            boxShadow: `0 0 16px ${c}, 0 0 4px ${c}`,
            transform: "translate(-50%, -50%)",
          }}
        />
        {nodes.map((node, i) => {
          const nodeProgress = i * step;
          const isPast = progress >= nodeProgress;
          return (
            <div
              key={node.label}
              style={{
                position: "relative",
                zIndex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
              }}
            >
              <div
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  background: isPast ? c : "rgba(255,255,255,0.2)",
                  transition: "background 0.2s",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  top: 24,
                  whiteSpace: "nowrap",
                  color: isPast ? t.text : t.muted,
                  fontSize: 16,
                  fontWeight: 600,
                  fontFamily: t.font,
                  letterSpacing: "-0.01em",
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

// ─── Call Waveform — voice-as-data bar visualization ───────────────────

export const CallWaveform: React.FC<{
  position: Point;
  width?: number;
  height?: number;
  bars?: number;
  color?: string;
  delay?: number;
  theme?: Partial<Theme>;
}> = ({ position, width = 480, height = 100, bars = 28, color, delay = 0, theme: tp }) => {
  const t = { ...SIGNAL_THEME, ...tp };
  const c = color || t.primary;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entrance = calm(frame, fps, delay);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const relativeFrame = Math.max(0, frame - delay);
  const barWidth = width / bars - 4;

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: "translate(-50%, -50%)",
        width,
        height,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        opacity,
      }}
    >
      {Array.from({ length: bars }).map((_, i) => {
        const phase = i * 0.7;
        const amp = 0.25 + 0.75 * Math.abs(Math.sin(relativeFrame * 0.15 + phase));
        return (
          <div
            key={i}
            style={{
              width: barWidth,
              height: Math.max(6, amp * height),
              borderRadius: barWidth / 2,
              background: c,
              opacity: 0.55 + amp * 0.45,
            }}
          />
        );
      })}
    </div>
  );
};

// ─── Two-endpoint card (caller / receiver) ─────────────────────────────

export const PhoneCard: React.FC<{
  label: string;
  position: Point;
  connected?: boolean;
  color?: string;
  delay?: number;
  theme?: Partial<Theme>;
}> = ({ label, position, connected = true, color, delay = 0, theme: tp }) => {
  const t = { ...SIGNAL_THEME, ...tp };
  const c = color || t.primary;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entrance = calm(frame, fps, delay);
  const scale = interpolate(entrance, [0, 1], [0.85, 1]);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
      }}
    >
      <div
        style={{
          width: 88,
          height: 88,
          borderRadius: 24,
          background: t.glassBg,
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: `1px solid ${connected ? c + "50" : t.glassBorder}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Phone size={34} color={connected ? c : t.muted} strokeWidth={1.75} />
      </div>
      <div style={{ color: t.text, fontSize: 20, fontWeight: 600, fontFamily: t.font, letterSpacing: "-0.01em" }}>
        {label}
      </div>
    </div>
  );
};

export const NoDirectLine: React.FC<{ position: Point; delay?: number; theme?: Partial<Theme> }> = ({
  position,
  delay = 0,
  theme: tp,
}) => {
  const t = { ...SIGNAL_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entrance = calm(frame, fps, delay);
  const opacity = interpolate(entrance, [0, 1], [0, 1]);
  const scale = interpolate(entrance, [0, 1], [0.5, 1]);

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity,
        width: 56,
        height: 56,
        borderRadius: "50%",
        background: "rgba(255,69,58,0.12)",
        border: "1px solid rgba(255,69,58,0.4)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <X size={26} color="#ff453a" strokeWidth={2} />
    </div>
  );
};

/**
 * modcontv2 — Modular Content v2
 *
 * Glassmorphism aesthetic. Lucide icons. Proper portrait scale.
 * Soft complementary palette. Zero emojis.
 */

import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring, AbsoluteFill, Sequence } from "remotion";
import {
  Server, Database, Cpu, Activity, Zap, ArrowRight, ArrowLeft,
  Check, X, Circle, Globe, HardDrive, Layers, Gauge as GaugeIcon,
  BarChart3, Box, Hash, Clock, Loader2, Wifi, Shield,
} from "lucide-react";
import { ensureFontsLoaded } from "./fonts";

ensureFontsLoaded();

// ─── Types ───────────────────────────────────────────────────────

export interface Point { x: number; y: number }

export interface Theme {
  primary: string;
  secondary: string;
  accent: string;
  surface: string;
  surfaceAlt: string;
  glassBg: string;
  glassBorder: string;
  bg: string;
  text: string;
  muted: string;
  font: string;
  mono: string;
}

export const GLASS_THEME: Theme = {
  primary: "#818cf8",      // indigo-400
  secondary: "#2dd4bf",     // teal-400
  accent: "#f472b6",        // pink-400
  surface: "rgba(255,255,255,0.04)",
  surfaceAlt: "rgba(255,255,255,0.08)",
  glassBg: "rgba(255,255,255,0.06)",
  glassBorder: "rgba(255,255,255,0.08)",
  bg: "#0a0a12",
  text: "#ffffff",
  muted: "rgba(255,255,255,0.45)",
  font: "'Figtree', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  mono: "'Figtree', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
};

// Soft variant (for variety)
export const ROSE_THEME: Theme = { ...GLASS_THEME,
  primary: "#fb7185", secondary: "#a78bfa", accent: "#34d399",
};

// ─── Helpers ─────────────────────────────────────────────────────

function fadeIn(frame: number, start: number, dur = 20): number {
  return Math.max(0, Math.min(1, (frame - start) / dur));
}

function springIn(frame: number, fps: number, start = 0, cfg = { damping: 16, stiffness: 130 }) {
  return spring({ frame: frame - start, fps, config: cfg });
}

// Glassmorphism shared style
const glass = (theme: Theme) => ({
  background: theme.glassBg,
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  border: `1px solid ${theme.glassBorder}`,
  borderRadius: 20,
  boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
});

// Lucide icon wrapper
const IconWrap: React.FC<{ icon: React.FC<{ size?: number; color?: string }>; size?: number; color?: string }> = ({ icon: I, size = 24, color }) => (
  <I size={size} color={color} />
);

// ─── 1. INTRO ────────────────────────────────────────────────────

interface IntroProps {
  title: string;
  subtitle?: string;
  duration?: number;
  theme?: Partial<Theme>;
}

export const Intro: React.FC<IntroProps> = ({ title, subtitle, duration = 90, theme: tp }) => {
  const t = { ...GLASS_THEME, ...tp };
  const frame = useCurrentFrame();
  const lo = fadeIn(frame, 0, 18);
  const to = fadeIn(frame, 30, 20);
  const so = fadeIn(frame, 48, 15);
  const ex = 1 - fadeIn(frame, duration - 18, 18);

  return (
    <AbsoluteFill style={{ backgroundColor: t.bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: ex }}>
      <div style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", background: `radial-gradient(circle, ${t.primary}10, transparent)`, filter: "blur(70px)", opacity: lo }} />
      <div style={{ position: "absolute", width: 400, height: 400, borderRadius: "50%", background: `radial-gradient(circle, ${t.secondary}08, transparent)`, filter: "blur(60px)", right: -100, bottom: 200, opacity: lo }} />

      <div style={{ ...glass(t), padding: "20px 40px", opacity: lo }}>
        <Cpu size={36} color={t.primary} />
      </div>

      <div style={{ width: 50, height: 3, background: `linear-gradient(90deg, ${t.primary}, ${t.secondary})`, borderRadius: 2, margin: "24px 0 28px", opacity: lo, transform: `scaleX(${lo})` }} />

      <div style={{ fontSize: 54, fontWeight: 800, color: t.text, fontFamily: t.font, letterSpacing: "-0.03em", textAlign: "center", maxWidth: 800, padding: "0 40px", opacity: to }}>
        {title}
      </div>

      {subtitle && (
        <div style={{ fontSize: 22, fontWeight: 500, color: t.muted, fontFamily: t.font, marginTop: 14, opacity: so, textAlign: "center" }}>
          {subtitle}
        </div>
      )}

      <div style={{ position: "absolute", bottom: 0, left: 0, height: 3, background: `linear-gradient(90deg, ${t.primary}, ${t.secondary}, ${t.accent})`, width: `${(frame / duration) * 100}%`, opacity: 0.35 }} />
    </AbsoluteFill>
  );
};

// ─── 2. HOOK ──────────────────────────────────────────────────────

interface HookProps {
  text: string;
  context?: string;
  duration?: number;
  theme?: Partial<Theme>;
}

export const Hook: React.FC<HookProps> = ({ text, context, duration = 90, theme: tp }) => {
  const t = { ...GLASS_THEME, ...tp };
  const frame = useCurrentFrame();
  const to = fadeIn(frame, 0, 28);
  const co = fadeIn(frame, 28, 18);
  const ex = 1 - fadeIn(frame, duration - 18, 18);
  const pulse = 1 + Math.sin(frame * 0.05) * 0.035;

  return (
    <AbsoluteFill style={{ backgroundColor: t.bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: ex, padding: 60 }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.02) 1px, transparent 1px)`, backgroundSize: "40px 40px" }} />

      <div style={{ fontSize: 56, fontWeight: 800, color: t.text, fontFamily: t.font, textAlign: "center", letterSpacing: "-0.03em", lineHeight: 1.25, maxWidth: 800, opacity: to }}>
        {text}
      </div>

      <div style={{ marginTop: 16, opacity: to * 0.3, transform: `scale(${pulse})` }}>
        <Circle size={24} color={t.primary} fill={t.primary} fillOpacity={0.3} />
      </div>

      {context && (
        <div style={{ fontSize: 20, fontWeight: 500, color: t.muted, fontFamily: t.font, textAlign: "center", marginTop: 20, maxWidth: 600, opacity: co }}>
          {context}
        </div>
      )}

      <div style={{ position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)", height: 2, width: 40, background: t.primary, opacity: to * 0.35 }} />
    </AbsoluteFill>
  );
};

// ─── 3. OUTRO ─────────────────────────────────────────────────────

interface OutroProps {
  takeaway: string;
  cta?: string;
  duration?: number;
  theme?: Partial<Theme>;
}

export const Outro: React.FC<OutroProps> = ({ takeaway, cta = "Keep building", duration = 120, theme: tp }) => {
  const t = { ...GLASS_THEME, ...tp };
  const frame = useCurrentFrame();
  const f = fadeIn(frame, 0, 18);
  const tk = fadeIn(frame, 15, 22);
  const c = fadeIn(frame, 38, 18);

  return (
    <AbsoluteFill style={{ backgroundColor: t.bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: f, padding: 60 }}>
      <div style={{ position: "absolute", top: 60, left: 60, width: 80, height: 2, background: `linear-gradient(90deg, ${t.primary}, transparent)`, opacity: 0.25 }} />
      <div style={{ position: "absolute", bottom: 60, right: 60, width: 80, height: 2, background: `linear-gradient(90deg, transparent, ${t.secondary})`, opacity: 0.25 }} />

      <div style={{ fontSize: 15, fontWeight: 600, color: t.primary, fontFamily: t.font, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 16, opacity: f }}>
        Key Takeaway
      </div>

      <div style={{ fontSize: 46, fontWeight: 800, color: t.text, fontFamily: t.font, textAlign: "center", letterSpacing: "-0.02em", maxWidth: 700, lineHeight: 1.3, opacity: tk }}>
        {takeaway}
      </div>

      <div style={{ width: 40, height: 2, background: t.accent, marginTop: 22, marginBottom: 22, opacity: c * 0.5 }} />

      <div style={{ fontSize: 18, fontWeight: 500, color: t.muted, fontFamily: t.font, opacity: c }}>
        {cta}
      </div>

      <div style={{ marginTop: 18, opacity: c * 0.7 }}>
        <Cpu size={28} color={t.primary} />
      </div>
    </AbsoluteFill>
  );
};

// ─── 4. SECTION DIVIDER ───────────────────────────────────────────

interface SectionProps {
  title: string;
  number?: number;
  duration?: number;
  theme?: Partial<Theme>;
}

export const Section: React.FC<SectionProps> = ({ title, number, duration = 35, theme: tp }) => {
  const t = { ...GLASS_THEME, ...tp };
  const frame = useCurrentFrame();
  const p = fadeIn(frame, 0, 16);
  const ex = 1 - fadeIn(frame, duration - 8, 8);

  return (
    <AbsoluteFill style={{ backgroundColor: t.bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", opacity: ex }}>
      {number !== undefined && (
        <div style={{ fontSize: 18, fontWeight: 700, color: t.primary, fontFamily: t.mono, opacity: p * 0.5, marginBottom: 8 }}>
          {String(number).padStart(2, "0")}
        </div>
      )}
      <div style={{ height: 3, background: `linear-gradient(90deg, ${t.primary}, ${t.secondary})`, borderRadius: 2, width: interpolate(p, [0, 1], [0, 70]), marginBottom: 14, opacity: p * 0.5 }} />
      <div style={{ fontSize: 38, fontWeight: 800, color: t.text, fontFamily: t.font, letterSpacing: "-0.02em", opacity: p }}>
        {title}
      </div>
    </AbsoluteFill>
  );
};

// ─── 5. ATTR BAR ─────────────────────────────────────────────────

interface AttrProps {
  text: string;
  position?: "bottom" | "top";
  theme?: Partial<Theme>;
  delay?: number;
}

export const AttrBar: React.FC<AttrProps> = ({ text, position = "bottom", theme: tp, delay = 0 }) => {
  const t = { ...GLASS_THEME, ...tp };
  const frame = useCurrentFrame();
  const p = fadeIn(frame, delay, 12);
  const y = position === "bottom" ? 1860 : 30;

  return (
    <div style={{ position: "absolute", left: 40, top: y, right: 40, display: "flex", alignItems: "center", gap: 8, opacity: p }}>
      <Zap size={14} color={t.primary} />
      <span style={{ color: t.muted, fontSize: 13, fontWeight: 500, fontFamily: t.font }}>{text}</span>
      <span style={{ marginLeft: "auto", color: `${t.primary}50`, fontSize: 11, fontWeight: 700, fontFamily: t.mono }}>
        MCv2
      </span>
    </div>
  );
};

// ─── 6. LABEL ─────────────────────────────────────────────────────

interface LabelProps {
  text: string;
  position: Point;
  fontSize?: number;
  color?: string;
  fontWeight?: number;
  delay?: number;
}

export const Label: React.FC<LabelProps> = ({ text, position, fontSize = 30, color, fontWeight = 700, delay = 0 }) => {
  const t = { ...GLASS_THEME };
  const frame = useCurrentFrame();
  const p = fadeIn(frame, delay, 14);
  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)", opacity: p }}>
      <div style={{ color: color || t.text, fontSize, fontWeight, fontFamily: t.font, letterSpacing: "-0.02em" }}>{text}</div>
    </div>
  );
};

// ─── 7. GLASS CARD ────────────────────────────────────────────────

interface CardProps {
  children: React.ReactNode;
  position: Point;
  width?: number;
  height?: number;
  delay?: number;
  theme?: Partial<Theme>;
}

export const GlassCard: React.FC<CardProps> = ({ children, position, width = 600, height = 400, delay = 0, theme: tp }) => {
  const t = { ...GLASS_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = springIn(frame, fps, delay);
  const sc = interpolate(s, [0, 1], [0.92, 1]);

  return (
    <div style={{
      position: "absolute", left: position.x, top: position.y,
      transform: `translate(-50%, -50%) scale(${sc})`,
      width, height, ...glass(t), opacity: interpolate(s, [0, 0.3, 1], [0, 0, 1]),
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
    }}>
      {children}
    </div>
  );
};

// ─── 8. COUNTER ───────────────────────────────────────────────────

interface CtrProps {
  from?: number;
  to: number;
  suffix?: string;
  label?: string;
  fontSize?: number;
  position: Point;
  color?: string;
  delay?: number;
  theme?: Partial<Theme>;
}

// Typography pass 2026-07-06: display numerals in the brand display face
// (900 weight, tight tracking, tabular figures) instead of the code font -
// mono said "log output," this says "headline stat." Kicker label above,
// hairline accent rule below: the classic editorial stat-block anatomy.
export const Counter: React.FC<CtrProps> = ({ from = 0, to, suffix = "", label, fontSize = 76, position, color, delay = 0, theme: tp }) => {
  const t = { ...GLASS_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = springIn(frame, fps, delay, { damping: 13 });
  const val = interpolate(s, [0, 1], [from, to]);
  const p = interpolate(s, [0, 0.3, 1], [0, 0, 1]);
  const c = color || t.primary;
  const ruleW = interpolate(s, [0.35, 1], [0, fontSize * 0.9], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)", textAlign: "center", opacity: p }}>
      {label && <div style={{ color: t.muted, fontSize: Math.max(15, fontSize * 0.21), fontWeight: 700, marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.16em", fontFamily: t.font }}>{label}</div>}
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: 6 }}>
        <span style={{ color: c, fontSize, fontWeight: 900, fontFamily: t.font, fontVariantNumeric: "tabular-nums", letterSpacing: "-0.03em", lineHeight: 1 }}>
          {Math.round(val).toLocaleString("en-US")}
        </span>
        {suffix && <span style={{ color: t.muted, fontSize: fontSize * 0.3, fontWeight: 600, fontFamily: t.font }}>{suffix}</span>}
      </div>
      <div style={{ width: ruleW, height: 3, background: c, borderRadius: 2, margin: "14px auto 0", opacity: 0.9 }} />
    </div>
  );
};

// ─── 9. GLASS PROGRESS BAR ────────────────────────────────────────

interface ProgProps {
  progress: number;
  max?: number;
  label?: string;
  width?: number;
  height?: number;
  position: Point;
  color?: string;
  delay?: number;
  theme?: Partial<Theme>;
}

export const GlassProgress: React.FC<ProgProps> = ({ progress, max = 100, label, width = 600, height = 12, position, color, delay = 0, theme: tp }) => {
  const t = { ...GLASS_THEME, ...tp };
  const frame = useCurrentFrame();
  const p = fadeIn(frame, delay, 25);
  const fill = (progress / max) * 100 * p;
  const shimmer = ((frame * 3) % width) - width / 2;

  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)", display: "flex", flexDirection: "column", width }}>
      {(label) && (
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
          <span style={{ color: t.muted, fontSize: 16, fontWeight: 500 }}>{label}</span>
          <span style={{ color: color || t.primary, fontSize: 15, fontWeight: 700 }}>{Math.round((progress / max) * 100)}%</span>
        </div>
      )}
      <div style={{ width: "100%", height, background: "rgba(255,255,255,0.06)", borderRadius: height / 2, overflow: "hidden" }}>
        <div style={{ width: `${fill}%`, height: "100%", background: `linear-gradient(90deg, ${color || t.primary}80, ${color || t.primary})`, borderRadius: height / 2, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", left: shimmer - 40, top: 0, width: 60, height: "100%", background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)" }} />
        </div>
      </div>
    </div>
  );
};

// ─── 10. GRID SLOTS (Glass) ────────────────────────────────────────

interface Slot {
  id: string;
  label: string;
  active: boolean;
}

interface GridSlotsProps {
  slots: Slot[];
  position: Point;
  slotWidth?: number;
  slotHeight?: number;
  label?: string;
  color?: string;
  cols?: number;
  delay?: number;
  theme?: Partial<Theme>;
}

export const GlassSlots: React.FC<GridSlotsProps> = ({ slots, position, slotWidth = 130, slotHeight = 220, label, color, cols = 4, delay = 0, theme: tp }) => {
  const t = { ...GLASS_THEME, ...tp };
  const activeColor = color || t.primary;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)", display: "flex", flexDirection: "column", alignItems: "center" }}>
      {label && (
        <div style={{ color: t.text, fontSize: 28, fontWeight: 700, marginBottom: 16, opacity: fadeIn(frame, delay, 12) }}>{label}</div>
      )}
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, ${slotWidth + 10}px)`, gap: 8 }}>
        {slots.map((slot, i) => {
          const s = springIn(frame, fps, delay + i * 5, { damping: 13, stiffness: 160 });
          const scale = interpolate(s, [0, 1], [0.3, 1]);
          const br = slot.active ? `0 0 ${14 + 6 * Math.sin((frame + i * 20) * 0.05)}px ${activeColor}40` : "none";
          return (
            <div key={slot.id} style={{
              width: slotWidth, height: slotHeight, borderRadius: 16,
              ...(slot.active ? { ...glass(t), border: `1px solid ${activeColor}30`, boxShadow: br } : {
                background: t.surface, border: `1px solid ${t.glassBorder}`, borderRadius: 16,
              }),
              transform: `scale(${scale})`, opacity: s,
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            }}>
              <div style={{ ...glass(t), padding: 8, borderRadius: 12, marginBottom: 10 }}>
                {slot.active ? <Activity size={18} color={activeColor} /> : <Clock size={18} color={t.muted} />}
              </div>
              <div style={{ color: slot.active ? "#fff" : t.muted, fontSize: 16, fontWeight: 600, fontFamily: t.font }}>{slot.label}</div>
              <div style={{ color: slot.active ? activeColor : t.muted, fontSize: 12, fontWeight: 500, marginTop: 4, opacity: 0.7 }}>
                {slot.active ? "ACTIVE" : "IDLE"}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ─── 11. SERVER ROW (Glass) ───────────────────────────────────────

interface Server { id: string; label: string; load: number }

interface ServerRowProps {
  servers: Server[];
  position: Point;
  label?: string;
  color?: string;
  delay?: number;
  theme?: Partial<Theme>;
}

export const GlassServers: React.FC<ServerRowProps> = ({ servers, position, label, color, delay = 0, theme: tp }) => {
  const t = { ...GLASS_THEME, ...tp };
  const activeColor = color || t.secondary;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const targetIdx = Math.floor(((frame - delay) % 120) / 120 * servers.length) % servers.length;

  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)", display: "flex", flexDirection: "column", alignItems: "center" }}>
      {label && <div style={{ color: t.text, fontSize: 28, fontWeight: 700, marginBottom: 20, opacity: fadeIn(frame, delay, 12) }}>{label}</div>}
      <div style={{ display: "flex", gap: 18 }}>
        {servers.map((sv, i) => {
          const s = springIn(frame, fps, delay + 12 + i * 7, { damping: 13, stiffness: 130 });
          const scale = interpolate(s, [0, 1], [0.3, 1]);
          const isTarget = i === targetIdx;
          const lh = interpolate(sv.load, [0, 100], [20, 120]);
          return (
            <div key={sv.id} style={{ display: "flex", flexDirection: "column", alignItems: "center", transform: `scale(${scale})`, opacity: s }}>
              <div style={{
                width: 140, height: 170, borderRadius: 18,
                ...(isTarget ? {
                  ...glass(t), border: `1.5px solid ${activeColor}40`, boxShadow: `0 0 28px ${activeColor}25, ${glass(t).boxShadow}`
                } : glass(t)),
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                position: "relative", overflow: "hidden",
              }}>
                <div style={{ ...glass(t), padding: 8, borderRadius: 12, marginBottom: 8 }}>
                  <Server size={22} color={isTarget ? activeColor : t.muted} />
                </div>
                <div style={{ color: "#fff", fontSize: 13, fontWeight: 600, fontFamily: t.font }}>{sv.label}</div>
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: `${lh}%`, background: `linear-gradient(to top, ${activeColor}20, transparent)`, opacity: 0.5 }} />
                <div style={{ position: "absolute", bottom: 8, color: activeColor, fontSize: 12, fontWeight: 600, fontFamily: t.mono }}>{sv.load}%</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ─── 12. STACK BAR (Glass) ────────────────────────────────────────

interface StackLayer { label: string; value: number; color: string }

interface StackBarProps {
  layers: StackLayer[];
  position: Point;
  width?: number;
  height?: number;
  title?: string;
  delay?: number;
  theme?: Partial<Theme>;
}

export const GlassStack: React.FC<StackBarProps> = ({ layers, position, width = 600, height = 60, title, delay = 0, theme: tp }) => {
  const t = { ...GLASS_THEME, ...tp };
  const frame = useCurrentFrame();
  const total = layers.reduce((s, l) => s + l.value, 0);
  const p = fadeIn(frame, delay, 35);

  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)", display: "flex", flexDirection: "column", width, opacity: p }}>
      {title && <div style={{ color: t.muted, fontSize: 18, fontWeight: 600, marginBottom: 10, textAlign: "center" }}>{title}</div>}
      <div style={{ ...glass(t), padding: 4, borderRadius: 14, display: "flex", gap: 4 }}>
        {layers.map((layer, i) => {
          const sp = Math.max(0, Math.min(1, (frame - delay - i * 3) / 25));
          const frac = (layer.value / total) * sp;
          return (
            <div key={layer.label} style={{ flex: frac, height, background: `${layer.color}60`, borderRadius: 10, opacity: sp, minWidth: frac < 0.05 ? 0 : 4 }} />
          );
        })}
      </div>
      <div style={{ display: "flex", gap: 18, marginTop: 10, flexWrap: "wrap", justifyContent: "center", opacity: fadeIn(frame, delay + 25, 10) }}>
        {layers.map(l => (
          <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 12, height: 12, borderRadius: 4, background: `${l.color}80` }} />
            <span style={{ color: "#fff", fontSize: 15, fontWeight: 500, fontFamily: t.font }}>{l.label}</span>
            <span style={{ color: t.muted, fontSize: 13 }}>{Math.round((l.value / total) * 100)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

// ─── 13. GLASS GAUGE (Speedometer) ───────────────────────────────

interface GaugeProps {
  value: number;
  max?: number;
  label?: string;
  position: Point;
  size?: number;
  color?: string;
  delay?: number;
  theme?: Partial<Theme>;
  showScale?: boolean;
}

export const GlassGauge: React.FC<GaugeProps> = ({ value, max = 100, label, position, size = 340, color: clr, delay = 0, theme: tp, showScale = true }) => {
  const t = { ...GLASS_THEME, ...tp };
  const frame = useCurrentFrame();
  const p = Math.max(0, Math.min(1, (frame - delay) / 45));
  const av = p * (value / max) * 100;
  const color = clr || (av >= 85 ? "#fb7185" : av >= 60 ? "#fbbf24" : "#34d399");
  const cx = size / 2;
  const cy = size / 2 + 10;
  const r = size / 2 - 40;
  const endAngle = -180 + 180 * (av / 100);
  const sweep = endAngle + 180;

  const pt = (angle: number) => ({
    x: cx + r * Math.cos((angle - 90) * Math.PI / 180),
    y: cy + r * Math.sin((angle - 90) * Math.PI / 180),
  });
  const arc = (s: number, e: number) => {
    const sP = pt(s), eP = pt(e);
    const large = e - s > 180 ? 1 : 0;
    return `M ${sP.x} ${sP.y} A ${r} ${r} 0 ${large} 0 ${eP.x} ${eP.y}`;
  };

  // Scale markers
  const scaleMarks = [0, 20, 40, 60, 80, 100];

  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)", display: "flex", flexDirection: "column", alignItems: "center" }}>
      {label && <div style={{ color: t.muted, fontSize: 16, fontWeight: 600, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.06em", fontFamily: t.font }}>{label}</div>}
      
      <div style={{ width: size + 40, height: size / 2 + 30, ...glass(t), borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", padding: 8 }}>
        <svg width={size + 20} height={size / 2 + 10} style={{ overflow: "visible" }}>
          {/* Background arc — glass track */}
          <path d={arc(-180, 0)} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={22} strokeLinecap="round" />
          
          {/* Value arc */}
          <path d={arc(-180, endAngle)} fill="none" stroke={color} strokeWidth={22} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 14px ${color}50)` }} />
          
          {/* Value text */}
          <text x={cx} y={cy + 8} textAnchor="middle" fill="#fff" fontSize={38} fontWeight={800} fontFamily={t.mono}>
            {Math.round(av)}<tspan fontSize={22} fill={t.muted}>%</tspan>
          </text>
          
          {/* Needle */}
          <line x1={cx} y1={cy} x2={pt(endAngle).x} y2={pt(endAngle).y} stroke={color} strokeWidth={4} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 12px ${color})` }} />
          
          {/* Center cap */}
          <circle cx={cx} cy={cy} r={10} fill={color} stroke={t.bg} strokeWidth={3} />
          <circle cx={cx} cy={cy} r={4} fill="#fff" opacity={0.7} />
        </svg>
      </div>
      
      {/* Scale labels */}
      {showScale && (
        <div style={{ display: "flex", justifyContent: "space-between", width: size - 10, marginTop: 4, opacity: fadeIn(frame, delay + 32, 10) }}>
          {scaleMarks.map((v) => (
            <span key={v} style={{ color: v >= 85 ? "#fb7185" : v >= 60 ? "#fbbf24" : t.muted, fontSize: 12, fontWeight: 600, fontFamily: t.mono }}>
              {v}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

// ─── 14. BULLET LIST (Glass) ──────────────────────────────────────

interface BulletListProps {
  items: string[];
  position: Point;
  color?: string;
  delay?: number;
  stagger?: number;
  theme?: Partial<Theme>;
}

export const GlassBullets: React.FC<BulletListProps> = ({ items, position, color, delay = 0, stagger = 7, theme: tp }) => {
  const t = { ...GLASS_THEME, ...tp };
  const dotColor = color || t.primary;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, 0)", display: "flex", flexDirection: "column", gap: 14 }}>
      {items.map((item, i) => {
        const s = springIn(frame, fps, delay + i * stagger, { damping: 15, stiffness: 190 });
        const scale = interpolate(s, [0, 1], [0.88, 1]);
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, transform: `scale(${scale})`, opacity: s }}>
            <div style={{ ...glass(t), padding: 6, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Check size={14} color={dotColor} />
            </div>
            <span style={{ color: t.text, fontSize: 20, fontWeight: 500, fontFamily: t.font }}>{item}</span>
          </div>
        );
      })}
    </div>
  );
};

// ─── 15. DATA FLOW (Glass) ────────────────────────────────────────

interface FlowProps {
  from: string;
  to: string;
  label?: string;
  position: Point;
  color?: string;
  delay?: number;
  theme?: Partial<Theme>;
}

export const GlassFlow: React.FC<FlowProps> = ({ from, to, label, position, color, delay = 0, theme: tp }) => {
  const t = { ...GLASS_THEME, ...tp };
  const flowColor = color || t.primary;
  const frame = useCurrentFrame();
  const p = fadeIn(frame, delay, 20);
  const dp = Math.max(0, Math.min(1, (frame - delay) / 40));

  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)", opacity: p }}>
      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
        <div style={{ ...glass(t), padding: "14px 22px", border: `1px solid ${flowColor}30` }}>
          <div style={{ fontSize: 17, color: "#fff", fontWeight: 600, fontFamily: t.font }}>{from}</div>
        </div>
        <div style={{ position: "relative", width: 120, height: 36, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ position: "absolute", left: 0, right: 0, height: 2, background: `${flowColor}20`, borderRadius: 1 }} />
          <div style={{ position: "absolute", left: dp * 100, width: 12, height: 12, borderRadius: "50%", background: flowColor, boxShadow: `0 0 14px ${flowColor}` }} />
          {label && <div style={{ position: "absolute", bottom: -18, color: t.muted, fontSize: 13, fontWeight: 500, whiteSpace: "nowrap", fontFamily: t.font }}>{label}</div>}
        </div>
        <div style={{ ...glass(t), padding: "14px 22px", border: `1px solid ${flowColor}15` }}>
          <div style={{ fontSize: 17, color: "#fff", fontWeight: 600, fontFamily: t.font }}>{to}</div>
        </div>
      </div>
    </div>
  );
};

// ─── 16. TEXT OVERLAY (Glass) ─────────────────────────────────────

interface TextOverlayProps {
  children: React.ReactNode;
  position: Point;
  delay?: number;
  maxWidth?: number;
  theme?: Partial<Theme>;
}

export const GlassOverlay: React.FC<TextOverlayProps> = ({ children, position, delay = 0, maxWidth = 700, theme: tp }) => {
  const t = { ...GLASS_THEME, ...tp };
  const frame = useCurrentFrame();
  const p = fadeIn(frame, delay, 16);
  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)", opacity: p, maxWidth }}>
      <div style={{ ...glass(t), padding: "18px 28px" }}>
        {children}
      </div>
    </div>
  );
};

// ─── 17. SYSTEM BOX (Glass) ───────────────────────────────────────

interface SysBoxProps {
  title: string;
  children?: React.ReactNode;
  position: Point;
  width?: number;
  height?: number;
  color?: string;
  delay?: number;
  theme?: Partial<Theme>;
}

export const GlassSysBox: React.FC<SysBoxProps> = ({ title, children, position, width = 800, height = 500, color, delay = 0, theme: tp }) => {
  const t = { ...GLASS_THEME, ...tp };
  const frame = useCurrentFrame();
  const p = fadeIn(frame, delay, 16);
  const scale = interpolate(p, [0, 1], [0.5, 1]);

  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: `translate(-50%, -50%) scale(${scale})`, opacity: p }}>
      <div style={{ ...glass(t), padding: "10px 22px", borderRadius: "16px 16px 0 0", borderBottom: "none" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Box size={18} color={color || t.primary} />
          <span style={{ color: "#fff", fontSize: 20, fontWeight: 700, fontFamily: t.font }}>{title}</span>
        </div>
      </div>
      <div style={{ width, height, ...glass(t), borderRadius: "0 0 16px 16px", borderTop: "none", background: `radial-gradient(ellipse at center, ${color || t.primary}03, transparent)`, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
        {children || <span style={{ color: t.muted, fontSize: 15 }}>Internal components</span>}
      </div>
    </div>
  );
};

// ─── 18. STAT CARD ────────────────────────────────────────────────

interface StatCardProps {
  icon: React.FC<{ size?: number; color?: string }>;
  value: string;
  label: string;
  position: Point;
  color?: string;
  delay?: number;
  theme?: Partial<Theme>;
}

export const GlassStat: React.FC<StatCardProps> = ({ icon: Icon, value, label, position, color, delay = 0, theme: tp }) => {
  const t = { ...GLASS_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = springIn(frame, fps, delay);
  const sc = interpolate(s, [0, 1], [0.85, 1]);

  return (
    <div style={{
      position: "absolute", left: position.x, top: position.y,
      transform: `translate(-50%, -50%) scale(${sc})`,
      ...glass(t), padding: "20px 28px", minWidth: 180,
      textAlign: "center", opacity: interpolate(s, [0, 0.3, 1], [0, 0, 1]),
    }}>
      <div style={{ marginBottom: 8, opacity: 0.8 }}>
        <Icon size={28} color={color || t.primary} />
      </div>
      <div style={{ color: "#fff", fontSize: 30, fontWeight: 800, fontFamily: t.mono, fontVariantNumeric: "tabular-nums" }}>{value}</div>
      <div style={{ color: t.muted, fontSize: 14, fontWeight: 500, fontFamily: t.font, marginTop: 2 }}>{label}</div>
    </div>
  );
};

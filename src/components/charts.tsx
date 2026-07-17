/**
 * Charts — data visualization family, adapted from studying
 * reactvideoeditor/remotion-templates' Charts & Data category (MIT
 * licensed per their README's License section — verified by reading the
 * whole file, not just the template tables; see
 * docs/REMOTION_TEMPLATE_REFERENCE.md for the correction that led to
 * checking this properly). Rewritten in this project's own idiom: flat
 * Cinematic theme colors, no gradients anywhere (their Area Chart uses a
 * gradient fill — reskinned to a flat semi-transparent fill here), same
 * prop contract as the rest of the library (position, color, delay).
 *
 * This was a deliberate library investment ahead of a specific video
 * (an explicit exception to docs/COMPONENT_GOVERNANCE.md's "don't
 * stockpile unused components" rule, agreed directly with the user) —
 * verify each one still applies once a real video actually uses it.
 */
import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import type { Theme, Point } from "./modcontv2";
import { CINEMATIC_THEME } from "./cinematic";

const linear = (frame: number, delay: number, durationFrames: number) =>
  interpolate(frame - delay, [0, durationFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

// Multi-series color order — primary first, then muted/white variants so
// a chart with several series still reads as one flat, ungraded palette.
const SERIES_COLORS = (t: Theme) => [t.primary, t.text, t.muted, "rgba(255,255,255,0.35)"];

export interface ChartDatum {
  label: string;
  value: number;
  /** Pre-formatted display string shown above the bar once grown (e.g.
   * "$145B") - not auto-derived from value, since the right prefix/suffix
   * (currency, unit) varies per chart and shouldn't be guessed. */
  valueLabel?: string;
}

// ─── BarChart — vertical bars growing up from a baseline ────────────────

export const BarChart: React.FC<{
  data: ChartDatum[];
  width: number;
  height: number;
  position: Point;
  maxValue?: number;
  delay?: number;
  color?: string;
  theme?: Partial<Theme>;
}> = ({ data, width, height, position, maxValue, delay = 0, color, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const max = maxValue ?? Math.max(...data.map((d) => d.value));
  const barGap = 16;
  const barWidth = (width - barGap * (data.length - 1)) / data.length;
  const axisH = 28;
  const chartH = height - axisH;

  // Design pass 2026-07-06: full-height tracks behind each bar (the bar
  // reads against its own container, not empty void), a real baseline,
  // rounded caps, value labels in 900-weight display face, mono axis.
  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)", width, height }}>
      <div style={{ position: "relative", width, height: chartH, display: "flex", alignItems: "flex-end", gap: barGap }}>
        {data.map((d, i) => {
          const growth = spring({ frame: frame - delay - i * 4, fps, config: { damping: 16, stiffness: 120 } });
          const barH = interpolate(growth, [0, 1], [0, (d.value / max) * chartH]);
          const labelOpacity = interpolate(growth, [0.7, 1], [0, 1], { extrapolateLeft: "clamp" });
          const c = color ?? t.primary;
          return (
            <div key={d.label} style={{ position: "relative", width: barWidth, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end", height: chartH }}>
              <div style={{ position: "absolute", inset: 0, borderRadius: 10, background: "rgba(255,255,255,0.035)", border: "1px solid rgba(255,255,255,0.06)" }} />
              {d.valueLabel && (
                <div style={{ position: "relative", marginBottom: 12, opacity: labelOpacity, fontFamily: t.font, fontWeight: 900, fontSize: 26, letterSpacing: "-0.02em", color: t.text, whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>{d.valueLabel}</div>
              )}
              <div style={{ position: "relative", width: "100%", height: Math.max(0, barH), background: c, borderRadius: 10, boxShadow: `inset 0 3px 0 rgba(255,255,255,0.28), 0 6px 22px ${c}33` }} />
            </div>
          );
        })}
      </div>
      <div style={{ width, height: 1.5, background: "rgba(255,255,255,0.18)", marginTop: 0 }} />
      <div style={{ display: "flex", gap: barGap, marginTop: 12 }}>
        {data.map((d) => (
          <div key={d.label} style={{ width: barWidth, textAlign: "center", fontFamily: t.mono, fontSize: 13.5, letterSpacing: "0.08em", textTransform: "uppercase", color: t.muted }}>{d.label}</div>
        ))}
      </div>
    </div>
  );
};

// ─── LineChart — polyline drawing left to right with point markers ─────

export const LineChart: React.FC<{
  data: ChartDatum[];
  width: number;
  height: number;
  position: Point;
  maxValue?: number;
  delay?: number;
  color?: string;
  theme?: Partial<Theme>;
}> = ({ data, width, height, position, maxValue, delay = 0, color, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const max = maxValue ?? Math.max(...data.map((d) => d.value));
  const stepX = width / (data.length - 1);
  const points = data.map((d, i) => ({ x: i * stepX, y: height - (d.value / max) * height }));
  const pathD = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");

  const drawProgress = linear(frame, delay, 30);
  const pathLength = 2000; // generous upper bound, works with any reasonable data length

  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)", width, height }}>
      <svg width={width} height={height} style={{ overflow: "visible" }}>
        <path
          d={pathD}
          fill="none"
          stroke={color ?? t.primary}
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={pathLength}
          strokeDashoffset={pathLength * (1 - drawProgress)}
        />
        {points.map((p, i) => {
          const dotP = linear(frame, delay + i * (30 / data.length), 8);
          return <circle key={i} cx={p.x} cy={p.y} r={5} fill={color ?? t.primary} opacity={dotP} />;
        })}
      </svg>
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
        {data.map((d) => (
          <div key={d.label} style={{ fontFamily: t.font, fontSize: 13, color: t.muted }}>{d.label}</div>
        ))}
      </div>
    </div>
  );
};

// ─── PieChart / DonutChart — segmented circle, sequential reveals ──────

const arcPath = (cx: number, cy: number, r: number, startAngle: number, endAngle: number, innerR = 0) => {
  const toXY = (angle: number, radius: number) => ({ x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle) });
  const start = toXY(startAngle, r);
  const end = toXY(endAngle, r);
  const largeArc = endAngle - startAngle > Math.PI ? 1 : 0;
  if (innerR === 0) {
    return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 1 ${end.x} ${end.y} Z`;
  }
  const innerStart = toXY(endAngle, innerR);
  const innerEnd = toXY(startAngle, innerR);
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 1 ${end.x} ${end.y} L ${innerStart.x} ${innerStart.y} A ${innerR} ${innerR} 0 ${largeArc} 0 ${innerEnd.x} ${innerEnd.y} Z`;
};

const SegmentedCircle: React.FC<{
  data: ChartDatum[];
  size: number;
  position: Point;
  delay?: number;
  donut?: boolean;
  centerLabel?: string;
  theme?: Partial<Theme>;
}> = ({ data, size, position, delay = 0, donut = false, centerLabel, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const total = data.reduce((a, d) => a + d.value, 0);
  const r = size / 2;
  const innerR = donut ? r * 0.6 : 0;
  const colors = SERIES_COLORS(t);
  let cursor = -Math.PI / 2;

  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)", width: size, height: size }}>
      <svg width={size} height={size}>
        {data.map((d, i) => {
          const sweep = (d.value / total) * Math.PI * 2;
          const revealDelay = delay + i * 6;
          const p = spring({ frame: frame - revealDelay, fps, config: { damping: 18, stiffness: 100 } });
          const end = cursor + sweep * p;
          const path = arcPath(r, r, r - 2, cursor, Math.max(end, cursor + 0.001), innerR);
          const segment = <path key={d.label} d={path} fill={colors[i % colors.length]} />;
          cursor += sweep;
          return segment;
        })}
      </svg>
      {donut && centerLabel && (
        <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
          <div style={{ fontFamily: t.font, fontWeight: 800, fontSize: size * 0.16, color: t.text }}>{centerLabel}</div>
        </div>
      )}
    </div>
  );
};

export const PieChart: React.FC<{ data: ChartDatum[]; size: number; position: Point; delay?: number; theme?: Partial<Theme> }> = (props) => (
  <SegmentedCircle {...props} donut={false} />
);

export const DonutChart: React.FC<{ data: ChartDatum[]; size: number; position: Point; centerLabel: string; delay?: number; theme?: Partial<Theme> }> = (props) => (
  <SegmentedCircle {...props} donut />
);

// ─── AreaChart — flat semi-transparent fill under a drawn line ─────────
// (Their version uses a gradient fill — flat fill here, no gradients rule.)

export const AreaChart: React.FC<{
  data: ChartDatum[];
  width: number;
  height: number;
  position: Point;
  maxValue?: number;
  delay?: number;
  color?: string;
  theme?: Partial<Theme>;
}> = ({ data, width, height, position, maxValue, delay = 0, color, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const max = maxValue ?? Math.max(...data.map((d) => d.value));
  const stepX = width / (data.length - 1);
  const points = data.map((d, i) => ({ x: i * stepX, y: height - (d.value / max) * height }));
  const lineD = points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
  const areaD = `${lineD} L ${width} ${height} L 0 ${height} Z`;

  const fillOpacity = linear(frame, delay, 20);
  const drawProgress = linear(frame, delay, 30);
  const pathLength = 2000;
  const fill = color ?? t.primary;

  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)", width, height }}>
      <svg width={width} height={height} style={{ overflow: "visible" }}>
        <path d={areaD} fill={fill} opacity={fillOpacity * 0.18} />
        <path
          d={lineD}
          fill="none"
          stroke={fill}
          strokeWidth={3}
          strokeLinecap="round"
          strokeDasharray={pathLength}
          strokeDashoffset={pathLength * (1 - drawProgress)}
        />
      </svg>
    </div>
  );
};

// ─── ProgressBars — horizontal bars filling to labeled percentages ─────

export const ProgressBars: React.FC<{
  data: ChartDatum[]; // value = 0-100
  width: number;
  position: Point;
  delay?: number;
  color?: string;
  theme?: Partial<Theme>;
}> = ({ data, width, position, delay = 0, color, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const rowH = 40;
  const rowGap = 18;

  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)", width }}>
      {data.map((d, i) => {
        const p = linear(frame, delay + i * 6, 24);
        return (
          <div key={d.label} style={{ marginBottom: i < data.length - 1 ? rowGap : 0 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontFamily: t.font, fontSize: 15, color: t.text }}>
              <span>{d.label}</span>
              <span style={{ color: t.muted }}>{Math.round(d.value * p)}%</span>
            </div>
            <div style={{ height: rowH * 0.3, background: t.glassBg, borderRadius: 100, overflow: "hidden" }}>
              <div style={{ width: `${d.value * p}%`, height: "100%", background: color ?? t.primary, borderRadius: 100 }} />
            </div>
          </div>
        );
      })}
    </div>
  );
};

// ─── ComparisonChart — side-by-side before/after metric ────────────────

export const ComparisonChart: React.FC<{
  before: { label: string; value: string; subtext?: string };
  after: { label: string; value: string; subtext?: string };
  width: number;
  position: Point;
  delay?: number;
  theme?: Partial<Theme>;
}> = ({ before, after, width, position, delay = 0, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const leftP = linear(frame, delay, 16);
  const rightP = linear(frame, delay + 8, 16);
  const subtextP = linear(frame, delay + 20, 14);
  const cardW = (width - 40) / 2;

  const Card: React.FC<{ item: { label: string; value: string; subtext?: string }; p: number; highlight?: boolean }> = ({ item, p, highlight }) => (
    <div
      style={{
        width: cardW,
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [16, 0])}px)`,
        background: highlight ? `${t.primary}1a` : "rgba(255,255,255,0.05)",
        backdropFilter: "blur(16px) saturate(150%)",
        WebkitBackdropFilter: "blur(16px) saturate(150%)",
        border: `1px solid ${highlight ? `${t.primary}90` : "rgba(255,255,255,0.1)"}`,
        boxShadow: highlight
          ? ["inset 0 1px 1px rgba(255,255,255,0.3)", "inset 0 -8px 16px rgba(0,0,0,0.2)", "0 16px 32px rgba(0,0,0,0.4)"].join(", ")
          : ["inset 0 1px 1px rgba(255,255,255,0.08)", "0 10px 20px rgba(0,0,0,0.3)"].join(", "),
        borderRadius: 16,
        padding: "24px 20px",
        textAlign: "center",
      }}
    >
      <div style={{ fontFamily: t.font, fontWeight: 900, fontSize: 40, color: highlight ? t.primary : t.text }}>{item.value}</div>
      <div style={{ fontFamily: t.font, fontWeight: 600, fontSize: 15, color: t.muted, marginTop: 6 }}>{item.label}</div>
      {item.subtext && (
        <div
          style={{
            fontFamily: t.font,
            fontWeight: 500,
            fontSize: 13,
            color: highlight ? t.text : t.muted,
            marginTop: 12,
            paddingTop: 12,
            borderTop: `1px solid ${highlight ? `${t.primary}40` : t.glassBorder}`,
            lineHeight: 1.4,
            opacity: subtextP,
          }}
        >
          {item.subtext}
        </div>
      )}
    </div>
  );

  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)", width, display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
      <Card item={before} p={leftP} />
      <Card item={after} p={rightP} highlight />
    </div>
  );
};

// ─── CircularProgress — single ring with a percentage in the center ────

export const CircularProgress: React.FC<{
  value: number; // 0-100
  size: number;
  label?: string;
  position: Point;
  delay?: number;
  color?: string;
  theme?: Partial<Theme>;
}> = ({ value, size, label, position, delay = 0, color, theme: tp }) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 18, stiffness: 90 } });
  const shownValue = Math.round(value * p);
  const r = size / 2 - 8;
  const circumference = 2 * Math.PI * r;

  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)", width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={t.glassBg} strokeWidth={10} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color ?? t.primary}
          strokeWidth={10}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - (value / 100) * p)}
        />
      </svg>
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <div style={{ fontFamily: t.font, fontWeight: 900, fontSize: size * 0.22, color: t.text }}>{shownValue}%</div>
        {label && <div style={{ fontFamily: t.font, fontSize: size * 0.07, color: t.muted, marginTop: 4 }}>{label}</div>}
      </div>
    </div>
  );
};

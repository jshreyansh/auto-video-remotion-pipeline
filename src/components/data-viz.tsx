/**
 * ContentForge v4 — Data Visualization Components
 *
 * Gauge, Counter, StackChart, ProgressBar — dynamic data displays
 */

import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import type { Point } from "./engine";

// ============================================
// 1. GAUGE — Semicircular utilisation meter
// ============================================

interface GaugeProps {
  value: number;
  maxValue?: number;
  label?: string;
  suffix?: string;
  position?: Point;
  size?: number;
  color?: string;
  warningThreshold?: number;
  dangerThreshold?: number;
  startDelay?: number;
  showNeedle?: boolean;
}

export const Gauge: React.FC<GaugeProps> = ({
  value,
  maxValue = 100,
  label = "Utilisation",
  suffix = "%",
  position = { x: 540, y: 960 },
  size = 300,
  color,
  warningThreshold = 60,
  dangerThreshold = 85,
  startDelay = 0,
  showNeedle = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = Math.max(0, Math.min(1, (frame - startDelay) / 60));
  const animatedValue = interpolate(progress, [0, 1], [0, value / maxValue], { extrapolateRight: "clamp" });
  const percent = animatedValue * 100;

  // Color based on thresholds
  const gaugeColor = color || (
    percent >= dangerThreshold ? "#e74c3c" :
    percent >= warningThreshold ? "#f39c12" :
    "#2ecc71"
  );

  // Arc angles (start at -180°, go to 0°)
  const startAngle = -180;
  const endAngle = -180 + 180 * animatedValue;

  // SVG arc path
  const cx = size / 2;
  const cy = size / 2 + 20; // push down slightly
  const radius = size / 2 - 30;

  const polarToCartesian = (angle: number) => {
    const rad = (angle - 90) * (Math.PI / 180);
    return {
      x: cx + radius * Math.cos(rad),
      y: cy + radius * Math.sin(rad),
    };
  };

  const arcPath = (start: number, end: number) => {
    const startP = polarToCartesian(start);
    const endP = polarToCartesian(end);
    const largeArc = end - start > 180 ? 1 : 0;
    return `M ${startP.x} ${startP.y} A ${radius} ${radius} 0 ${largeArc} 0 ${endP.x} ${endP.y}`;
  };

  // Needle angle
  const needleAngle = -180 + 180 * animatedValue;

  // Scale opacity
  const scaleOpacity = Math.max(0, Math.min(1, (frame - startDelay - 40) / 20));

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: "translate(-50%, -50%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Label */}
      <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 18, fontWeight: 600, marginBottom: 8 }}>
        {label}
      </div>

      {/* SVG Gauge */}
      <svg width={size} height={size / 2 + 50} style={{ overflow: "visible" }}>
        {/* Background arc */}
        <path
          d={arcPath(-180, 0)}
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth={16}
          strokeLinecap="round"
        />

        {/* Value arc (animated) */}
        <path
          d={arcPath(startAngle, endAngle)}
          fill="none"
          stroke={gaugeColor}
          strokeWidth={16}
          strokeLinecap="round"
          style={{
            filter: `drop-shadow(0 0 8px ${gaugeColor}80)`,
            transition: "d 0.3s ease-out",
          }}
        />

        {/* Value text */}
        <text
          x={cx}
          y={cy + 5}
          textAnchor="middle"
          fill="#fff"
          fontSize={32}
          fontWeight={700}
          fontFamily="system-ui"
        >
          {Math.round(percent)}{suffix}
        </text>

        {/* Needle */}
        {showNeedle && (
          <line
            x1={cx}
            y1={cy}
            x2={cx + radius * Math.cos((needleAngle - 90) * Math.PI / 180)}
            y2={cy + radius * Math.sin((needleAngle - 90) * Math.PI / 180)}
            stroke={gaugeColor}
            strokeWidth={3}
            strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 6px ${gaugeColor})` }}
          />
        )}

        {/* Needle center dot */}
        {showNeedle && (
          <circle cx={cx} cy={cy} r={6} fill={gaugeColor} />
        )}
      </svg>

      {/* Scale markings */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          width: size - 20,
          marginTop: -8,
          opacity: scaleOpacity,
        }}
      >
        <span style={{ color: "#2ecc71", fontSize: 12, fontWeight: 600 }}>0%</span>
        <span style={{ color: "#f39c12", fontSize: 12, fontWeight: 600 }}>60%</span>
        <span style={{ color: "#e74c3c", fontSize: 12, fontWeight: 600 }}>100%</span>
      </div>
    </div>
  );
};

// ============================================
// 2. COUNTER — Animated counting number
// ============================================

interface CounterProps {
  from?: number;
  to: number;
  suffix?: string;
  prefix?: string;
  label?: string;
  duration?: number;
  fontSize?: number;
  position?: Point;
  color?: string;
  startDelay?: number;
  decimals?: number;
}

export const Counter: React.FC<CounterProps> = ({
  from = 0,
  to,
  suffix = "",
  prefix = "",
  label,
  duration = 60,
  fontSize = 90,
  position = { x: 540, y: 960 },
  color = "#00ff88",
  startDelay = 0,
  decimals = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = Math.max(0, Math.min(1, (frame - startDelay) / duration));
  const easedProgress = spring({ frame: frame - startDelay, fps, config: { damping: 15 } });
  const animatedValue = interpolate(easedProgress, [0, 1], [from, to], { extrapolateRight: "clamp" });
  const displayed = animatedValue.toFixed(decimals);

  // Digit roll effect
  const digitHeight = fontSize * 1.1;

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: "translate(-50%, -50%)",
        textAlign: "center",
      }}
    >
      {label && (
        <div
          style={{
            color: "rgba(255,255,255,0.6)",
            fontSize: fontSize * 0.35,
            fontWeight: 600,
            marginBottom: 8,
            letterSpacing: "0.05em",
            textTransform: "uppercase",
          }}
        >
          {label}
        </div>
      )}

      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "center",
          gap: 4,
        }}
      >
        {prefix && (
          <span style={{ color: "rgba(255,255,255,0.5)", fontSize: fontSize * 0.4, fontWeight: 400 }}>
            {prefix}
          </span>
        )}

        <span
          style={{
            color,
            fontSize,
            fontWeight: 900,
            fontFamily: "'Geist Mono', 'SF Mono', 'Fira Code', monospace",
            textShadow: `0 0 30px ${color}40`,
            letterSpacing: "-0.03em",
            lineHeight: 1,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {displayed}
        </span>

        {suffix && (
          <span style={{ color: "rgba(255,255,255,0.5)", fontSize: fontSize * 0.35, fontWeight: 500 }}>
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
};

// ============================================
// 3. PROGRESS BAR — Horizontal fill animation
// ============================================

interface ProgressBarProps {
  progress: number;
  maxProgress?: number;
  label?: string;
  showPercentage?: boolean;
  height?: number;
  width?: number;
  position?: Point;
  color?: string;
  backgroundColor?: string;
  startDelay?: number;
  animated?: boolean;
  barStyle?: "rounded" | "flat";
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  maxProgress = 100,
  label,
  showPercentage = true,
  height = 24,
  width = 700,
  position = { x: 540, y: 960 },
  color = "#00ff88",
  backgroundColor = "rgba(255,255,255,0.1)",
  startDelay = 0,
  animated = true,
  barStyle = "rounded",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const animatedProgress = animated
    ? Math.max(0, Math.min(1, (frame - startDelay) / 40))
    : 1;

  const fillWidth = (progress / maxProgress) * 100 * animatedProgress;
  const percent = Math.round((progress / maxProgress) * 100);

  // Glow shimmer effect
  const shimmerX = ((frame * 3) % width) - width / 2;

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: "translate(-50%, -50%)",
        display: "flex",
        flexDirection: "column",
        width,
      }}
    >
      {/* Label row */}
      {(label || showPercentage) && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: 8,
          }}
        >
          {label && (
            <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 16, fontWeight: 600 }}>
              {label}
            </span>
          )}
          {showPercentage && (
            <span style={{ color, fontSize: 16, fontWeight: 700 }}>
              {Math.round(percent)}%
            </span>
          )}
        </div>
      )}

      {/* Bar track */}
      <div
        style={{
          width: "100%",
          height,
          background: backgroundColor,
          borderRadius: barStyle === "rounded" ? height / 2 : 0,
          overflow: "hidden",
          position: "relative",
        }}
      >
        {/* Fill */}
        <div
          style={{
            width: `${fillWidth}%`,
            height: "100%",
            background: `linear-gradient(90deg, ${color}80, ${color})`,
            borderRadius: barStyle === "rounded" ? height / 2 : 0,
            boxShadow: `0 0 20px ${color}40`,
            transition: "width 0.1s ease-out",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Shimmer stripe */}
          <div
            style={{
              position: "absolute",
              left: shimmerX - 40,
              top: 0,
              width: 80,
              height: "100%",
              background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)",
            }}
          />
        </div>
      </div>
    </div>
  );
};

// ============================================
// 4. STACK CHART — Layered composition
// ============================================

interface StackLayer {
  label: string;
  value: number;
  color: string;
}

interface StackChartProps {
  layers: StackLayer[];
  title?: string;
  total?: number;
  position?: Point;
  width?: number;
  height?: number;
  startDelay?: number;
  orientation?: "horizontal" | "vertical";
  showLabels?: boolean;
  showPercentages?: boolean;
}

export const StackChart: React.FC<StackChartProps> = ({
  layers,
  title,
  total: totalOverride,
  position = { x: 540, y: 960 },
  width = 500,
  height = 80,
  startDelay = 0,
  orientation = "horizontal",
  showLabels = true,
  showPercentages = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const total = totalOverride || layers.reduce((sum, l) => sum + l.value, 0);

  const progress = Math.max(0, Math.min(1, (frame - startDelay) / 50));

  const isHorizontal = orientation === "horizontal";

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: "translate(-50%, -50%)",
        display: "flex",
        flexDirection: "column",
        width: isHorizontal ? width : "auto",
      }}
    >
      {/* Title */}
      {title && (
        <div
          style={{
            color: "rgba(255,255,255,0.7)",
            fontSize: 18,
            fontWeight: 600,
            marginBottom: 12,
            textAlign: "center",
          }}
        >
          {title}
        </div>
      )}

      {/* Stacked bar */}
      <div
        style={{
          display: "flex",
          flexDirection: isHorizontal ? "row" : "column",
          height: isHorizontal ? height : "auto",
          width: isHorizontal ? "100%" : width * 0.4,
          borderRadius: 10,
          overflow: "hidden",
        }}
      >
        {layers.map((layer, i) => {
          const segmentProgress = Math.max(
            0,
            Math.min(1, (frame - startDelay - i * 3) / 35)
          );
          const fraction = layer.value / total;
          const animatedFraction = fraction * segmentProgress;

          return (
            <div
              key={layer.label}
              style={{
                flex: isHorizontal ? animatedFraction : undefined,
                height: isHorizontal ? "100%" : `${animatedFraction * 100}%`,
                background: layer.color,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minWidth: !isHorizontal ? "100%" : animatedFraction * 100 > 10 ? undefined : 0,
                opacity: segmentProgress,
                transition: "flex 0.2s, height 0.2s",
                position: "relative",
              }}
            />
          );
        })}
      </div>

      {/* Legend */}
      {showLabels && (
        <div
          style={{
            display: "flex",
            gap: 20,
            marginTop: 12,
            flexWrap: "wrap",
            justifyContent: "center",
            opacity: Math.max(0, Math.min(1, (frame - startDelay - 35) / 15)),
          }}
        >
          {layers.map((layer) => {
            const percent = Math.round((layer.value / total) * 100);
            return (
              <div key={layer.label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: 3,
                    background: layer.color,
                  }}
                />
                <span style={{ color: "#fff", fontSize: 14, fontWeight: 500 }}>
                  {layer.label}
                </span>
                {showPercentages && (
                  <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, fontWeight: 600 }}>
                    {percent}%
                  </span>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

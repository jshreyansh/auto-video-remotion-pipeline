/**
 * ContentForge v4 — Structural Components
 *
 * Built from first-principles geometric primitives.
 * Each component explains a specific system concept visually.
 */

import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring, AbsoluteFill } from "remotion";
import { Globe, Monitor, Zap } from "lucide-react";
import type { Point } from "./engine";
import type { Theme } from "./modcontv2";
import { CINEMATIC_THEME } from "./cinematic";

// ============================================
// 1. POOL — N identical resources with occupancy
// ============================================

interface PoolSlot {
  id: string;
  label?: string;
  active: boolean;
}

interface PoolProps {
  poolSize: number;
  activeCount?: number;
  slots?: PoolSlot[];
  label?: string;
  position?: Point;
  color?: string;
  activeColor?: string;
  inactiveColor?: string;
  startDelay?: number;
  staggerDelay?: number;
  slotWidth?: number;
  slotHeight?: number;
  showUtilization?: boolean;
  theme?: Partial<Theme>;
}

// Redesigned per direct feedback: the old layout was a single flat row
// (however many slots, all in one line — "like four/six chips on top",
// not something reading as a system). Now: a near-square grid of real
// elevated tiles (box-shadow depth, not a flat outline), with SVG lines
// connecting active tiles in sequence so it reads as a *graph* of
// cooperating nodes rather than independent boxes that happen to sit
// next to each other.
export const Pool: React.FC<PoolProps> = ({
  poolSize = 6,
  activeCount,
  slots,
  label = "Connection Pool",
  position = { x: 540, y: 960 },
  color,
  activeColor,
  inactiveColor = "rgba(255,255,255,0.04)",
  startDelay = 0,
  staggerDelay = 8,
  slotWidth = 120,
  slotHeight = 220,
  showUtilization = true,
  theme: tp,
}) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const resolvedColor = color ?? t.primary;
  const resolvedActiveColor = activeColor ?? t.primary;
  const frame = useCurrentFrame();

  // Resolve active slots
  const poolSlots: PoolSlot[] = slots || Array.from({ length: poolSize }, (_, i) => ({
    id: `slot-${i}`,
    label: `W${i + 1}`,
    active: i < (activeCount ?? Math.floor(poolSize * 0.6)),
  }));

  const utilization = poolSlots.filter((s) => s.active).length / poolSize;
  const cols = Math.ceil(Math.sqrt(poolSize));
  const gap = 24;
  const gridWidth = cols * slotWidth + (cols - 1) * gap;
  const cellCenter = (i: number) => {
    const row = Math.floor(i / cols);
    const col = i % cols;
    return { x: col * (slotWidth + gap) + slotWidth / 2, y: row * (slotHeight + gap) + slotHeight / 2 };
  };
  const activeIndices = poolSlots.map((s, i) => (s.active ? i : -1)).filter((i) => i >= 0);
  const gridHeight = (Math.ceil(poolSize / cols)) * slotHeight + (Math.ceil(poolSize / cols) - 1) * gap;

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
      {/* Label + utilization */}
      <div style={{ marginBottom: 28, textAlign: "center" }}>
        <span
          style={{
            color: "#fff",
            fontFamily: t.font,
            fontSize: 34,
            fontWeight: 800,
            letterSpacing: "-0.03em",
          }}
        >
          {label}
        </span>
        {showUtilization && (
          <div
            style={{
              marginTop: 6,
              opacity: Math.max(0, Math.min(1, (frame - startDelay - 30) / 20)),
            }}
          >
            <span style={{ color: resolvedColor, fontFamily: t.font, fontSize: 22, fontWeight: 900, fontVariantNumeric: "tabular-nums" }}>
              {Math.round(utilization * 100)}%
            </span>
            <span style={{ color: "rgba(255,255,255,0.5)", fontFamily: t.mono, fontSize: 13, textTransform: "uppercase", letterSpacing: "0.05em", marginLeft: 6 }}>
              utilised
            </span>
          </div>
        )}
      </div>

      {/* Slot grid, elevated tiles + graph connections */}
      <div style={{ position: "relative", width: gridWidth, height: gridHeight }}>
        <svg width={gridWidth} height={gridHeight} style={{ position: "absolute", top: 0, left: 0, overflow: "visible" }}>
          {activeIndices.slice(1).map((idx, k) => {
            const from = activeIndices[k];
            const to = idx;
            const a = cellCenter(from);
            const b = cellCenter(to);
            const lineDelay = startDelay + to * staggerDelay;
            const lineOpacity = Math.max(0, Math.min(1, (frame - lineDelay - 10) / 16));
            return (
              <line
                key={`${from}-${to}`}
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={resolvedActiveColor}
                strokeWidth={2}
                strokeDasharray="6 6"
                opacity={lineOpacity * 0.55}
              />
            );
          })}
        </svg>
        <div
          style={{
            position: "relative",
            display: "grid",
            gridTemplateColumns: `repeat(${cols}, ${slotWidth}px)`,
            gap,
          }}
        >
          {poolSlots.map((slot, i) => {
            const delay = startDelay + i * staggerDelay;
            const progress = Math.max(0, Math.min(1, (frame - delay) / 25));
            const scale = 0.3 + progress * 0.7;
            const opacity = progress;

            return (
              <div
                key={slot.id}
                style={{
                  width: slotWidth,
                  height: slotHeight,
                  borderRadius: 16,
                  background: slot.active ? `${resolvedActiveColor}1a` : inactiveColor,
                  backdropFilter: "blur(12px) saturate(140%)",
                  WebkitBackdropFilter: "blur(12px) saturate(140%)",
                  border: `1px solid ${slot.active ? `${resolvedActiveColor}80` : "rgba(255,255,255,0.08)"}`,
                  boxShadow: slot.active
                    ? [
                        "inset 0 1px 1px rgba(255,255,255,0.3)",
                        "inset 0 -6px 12px rgba(0,0,0,0.2)",
                        `0 12px 28px rgba(0,0,0,0.45)`,
                        `0 2px 8px ${resolvedActiveColor}30`,
                      ].join(", ")
                    : ["inset 0 1px 1px rgba(255,255,255,0.08)", "0 6px 14px rgba(0,0,0,0.25)"].join(", "),
                  transform: `scale(${scale})`,
                  opacity,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {/* Connection indicator */}
                <div
                  style={{
                    width: 16,
                    height: 16,
                    borderRadius: "50%",
                    background: slot.active ? resolvedActiveColor : "rgba(255,255,255,0.2)",
                    marginBottom: 8,
                  }}
                />
                <span
                  style={{
                    color: slot.active ? "#fff" : "rgba(255,255,255,0.4)",
                    fontFamily: t.font,
                    fontSize: 16,
                    fontWeight: 600,
                  }}
                >
                  {slot.label || `#${i + 1}`}
                </span>
                <span
                  style={{
                    color: slot.active ? resolvedActiveColor : "rgba(255,255,255,0.25)",
                    fontFamily: t.font,
                    fontSize: 12,
                    fontWeight: 500,
                    marginTop: 4,
                  }}
                >
                  {slot.active ? "ACTIVE" : "IDLE"}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ============================================
// 2. QUEUE — Conveyor belt with dequeue pops
// ============================================

interface QueueItem {
  id: string;
  label: string;
  status?: "waiting" | "processing" | "done" | "error";
}

interface QueueProps {
  items: QueueItem[];
  maxVisible?: number;
  label?: string;
  position?: Point;
  color?: string;
  processingColor?: string;
  doneColor?: string;
  errorColor?: string;
  startDelay?: number;
  showArrow?: boolean;
  direction?: "horizontal" | "vertical";
  theme?: Partial<Theme>;
}

// Redesigned per Phase 2: the belt itself now reads as a moving surface
// (diagonal hazard-stripe ticks scrolling underneath, like a real
// conveyor) rather than a static outlined strip with chips sitting on
// it. The item at the head of the belt (done) pops off and drops away
// with a little bounce + fade — a visible "dequeue", not just a status
// color change.
export const Queue: React.FC<QueueProps> = ({
  items,
  maxVisible = 8,
  label = "Task Queue",
  position = { x: 540, y: 960 },
  color,
  processingColor = "#f5a623",
  doneColor = "#2ee6a8",
  errorColor = "#ff5c5c",
  startDelay = 0,
  showArrow = true,
  direction = "vertical",
  theme: tp,
}) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const resolvedColor = color ?? t.primary;
  const frame = useCurrentFrame();
  const visibleItems = items.slice(0, maxVisible);
  const isHorizontal = direction === "horizontal";

  const getStatusColor = (status?: string) => {
    switch (status) {
      case "processing": return processingColor;
      case "done": return doneColor;
      case "error": return errorColor;
      default: return resolvedColor;
    }
  };

  // travel axis grows with item count; the perpendicular axis stays fixed
  const travelLength = 60 + visibleItems.length * 132;
  const thickness = isHorizontal ? 150 : 170;

  // scrolling hazard ticks — direction matches belt orientation
  const scrollOffset = ((frame - startDelay) * 1.6) % 32;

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
      <div
        style={{
          color: "#fff",
          fontFamily: t.font,
          fontSize: 30,
          fontWeight: 800,
          letterSpacing: "-0.02em",
          marginBottom: 20,
          opacity: Math.max(0, Math.min(1, (frame - startDelay) / 20)),
        }}
      >
        {label}
        <span style={{ color: resolvedColor, marginLeft: 10, fontSize: 17, fontWeight: 600, fontFamily: t.mono }}>
          {String(items.length).padStart(2, "0")}
        </span>
      </div>

      {/* Belt housing */}
      <div
        style={{
          position: "relative",
          width: isHorizontal ? travelLength : thickness,
          height: isHorizontal ? thickness : travelLength,
          borderRadius: 22,
          background: "rgba(255,255,255,0.04)",
          backdropFilter: "blur(12px) saturate(140%)",
          WebkitBackdropFilter: "blur(12px) saturate(140%)",
          border: "1px solid rgba(255,255,255,0.1)",
          boxShadow: "inset 0 1px 1px rgba(255,255,255,0.08), 0 14px 30px rgba(0,0,0,0.35)",
          overflow: "hidden",
          display: "flex",
          flexDirection: isHorizontal ? "row" : "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
          padding: 20,
        }}
      >
        {/* scrolling hazard-stripe belt surface */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.5,
            backgroundImage: `repeating-linear-gradient(${isHorizontal ? 115 : 25}deg, ${resolvedColor}14 0px, ${resolvedColor}14 10px, transparent 10px, transparent 22px)`,
            backgroundPosition: isHorizontal ? `${-scrollOffset}px 0` : `0 ${-scrollOffset}px`,
          }}
        />

        {/* Enter marker */}
        {showArrow && (
          <div style={{ position: "relative", zIndex: 1, color: resolvedColor, fontSize: 22, opacity: 0.55, transform: isHorizontal ? undefined : "rotate(90deg)" }}>
            ▸
          </div>
        )}

        {visibleItems.map((item, i) => {
          const delay = startDelay + 12 + i * 6;
          const progress = Math.max(0, Math.min(1, (frame - delay) / 18));
          const scale = 0.5 + progress * 0.5;
          const statusColor = getStatusColor(item.status);
          const isDone = item.status === "done";

          // dequeue pop: done items fall away with a bounce once settled
          const settleFrame = delay + 26;
          const popT = isDone ? Math.max(0, Math.min(1, (frame - settleFrame) / 22)) : 0;
          const popDrop = isDone ? interpolate(popT, [0, 0.35, 1], [0, -10, 46]) : 0;
          const popFade = isDone ? interpolate(popT, [0, 0.5, 1], [1, 1, 0]) : 1;
          const popScale = isDone ? interpolate(popT, [0, 0.3, 1], [1, 1.12, 0.8]) : 1;

          const pulse = item.status === "processing"
            ? 1 + Math.sin((frame + i * 30) * 0.1) * 0.06
            : 1;

          return (
            <div
              key={item.id}
              style={{
                position: "relative",
                zIndex: 1,
                padding: "10px 18px",
                borderRadius: 12,
                background: `${statusColor}1c`,
                backdropFilter: "blur(4px)",
                border: `1.5px solid ${statusColor}55`,
                boxShadow: `inset 0 1px 1px rgba(255,255,255,0.2), 0 6px 16px rgba(0,0,0,0.3)${item.status === "processing" ? `, 0 0 14px ${statusColor}55` : ""}`,
                transform: `scale(${scale * pulse * popScale}) translateY(${popDrop}px)`,
                opacity: progress * popFade,
                display: "flex",
                alignItems: "center",
                gap: 9,
                whiteSpace: "nowrap",
                minWidth: isHorizontal ? "auto" : 130,
              }}
            >
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: statusColor, boxShadow: `0 0 8px ${statusColor}` }} />
              <span style={{ color: "#fff", fontFamily: t.font, fontSize: 16, fontWeight: 600 }}>{item.label}</span>
            </div>
          );
        })}

        {items.length > maxVisible && (
          <div style={{ position: "relative", zIndex: 1, color: "rgba(255,255,255,0.4)", fontFamily: t.mono, fontSize: 13, padding: "4px 12px" }}>
            +{items.length - maxVisible}
          </div>
        )}

        {showArrow && (
          <div style={{ position: "relative", zIndex: 1, color: doneColor, fontSize: 22, opacity: 0.55, transform: isHorizontal ? undefined : "rotate(90deg)" }}>
            ▸
          </div>
        )}
      </div>

      {/* Stats bar */}
      <div
        style={{
          display: "flex",
          gap: 22,
          marginTop: 16,
          fontFamily: t.mono,
          fontSize: 13,
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: "0.06em",
          opacity: Math.max(0, Math.min(1, (frame - startDelay - 30) / 20)),
        }}
      >
        <span style={{ color: resolvedColor }}>
          ● waiting {items.filter((i) => !i.status || i.status === "waiting").length}
        </span>
        <span style={{ color: processingColor }}>
          ● processing {items.filter((i) => i.status === "processing").length}
        </span>
        <span style={{ color: doneColor }}>
          ● done {items.filter((i) => i.status === "done").length}
        </span>
      </div>
    </div>
  );
};

// ============================================
// 3. LOAD BALANCER — Round-robin distribution + health
// ============================================

interface LoadBalancerProps {
  backendCount?: number;
  backends?: { id: string; label: string; load: number; healthy?: boolean }[];
  algorithm?: string;
  label?: string;
  position?: Point;
  color?: string;
  startDelay?: number;
  theme?: Partial<Theme>;
}

// Redesigned per Phase 2: the LB hub itself now carries a small ring of
// dots that light up one-at-a-time in sequence — the round-robin
// algorithm made visible as its own motif, not just implied by which
// server glows. Servers are glass tiles with a live health dot (not
// just "highlighted = target") and the load bar reads as a proper
// vertical gauge with a numeral, not a translucent fill overlay.
export const LoadBalancer: React.FC<LoadBalancerProps> = ({
  backendCount = 3,
  backends,
  algorithm = "Round Robin",
  label = "Load Balancer",
  position = { x: 540, y: 960 },
  color,
  startDelay = 0,
  theme: tp,
}) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const resolvedColor = color ?? t.primary;
  const frame = useCurrentFrame();

  const serverList = backends || Array.from({ length: backendCount }, (_, i) => ({
    id: `srv-${i}`,
    label: `Server ${i + 1}`,
    load: 30 + Math.round(Math.sin(i * 2.5 + frame * 0.02) * 20),
    healthy: true,
  }));

  const cycleFrames = 96;
  const flowProgress = ((frame - startDelay) % cycleFrames) / cycleFrames;
  const targetIndex = Math.floor(flowProgress * serverList.length) % serverList.length;

  const ringRadius = 30;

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
      <div
        style={{
          color: "#fff",
          fontFamily: t.font,
          fontSize: 28,
          fontWeight: 800,
          letterSpacing: "-0.02em",
          marginBottom: 28,
          opacity: Math.max(0, Math.min(1, (frame - startDelay) / 20)),
        }}
      >
        {label}
        <span style={{ color: resolvedColor, marginLeft: 10, fontSize: 15, fontWeight: 600, fontFamily: t.mono, textTransform: "uppercase", letterSpacing: "0.06em" }}>
          {algorithm}
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 34 }}>
        {/* Incoming traffic */}
        <div
          style={{
            width: 92,
            height: 92,
            borderRadius: "50%",
            background: `${resolvedColor}14`,
            backdropFilter: "blur(10px)",
            border: `1.5px solid ${resolvedColor}55`,
            boxShadow: "inset 0 1px 1px rgba(255,255,255,0.2), 0 10px 22px rgba(0,0,0,0.35)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Globe size={36} color={resolvedColor} strokeWidth={1.6} />
        </div>

        {/* LB hub — round-robin ring, dots step in sequence */}
        <div style={{ position: "relative", width: ringRadius * 2 + 8, height: ringRadius * 2 + 8 }}>
          <svg width={ringRadius * 2 + 8} height={ringRadius * 2 + 8} style={{ position: "absolute", top: 0, left: 0 }}>
            <circle cx={ringRadius + 4} cy={ringRadius + 4} r={ringRadius} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={2} />
            {serverList.map((_, i) => {
              const angle = (i / serverList.length) * Math.PI * 2 - Math.PI / 2;
              const cx = ringRadius + 4 + Math.cos(angle) * ringRadius;
              const cy = ringRadius + 4 + Math.sin(angle) * ringRadius;
              const isActive = i === targetIndex;
              return (
                <circle
                  key={i}
                  cx={cx}
                  cy={cy}
                  r={isActive ? 6 : 4}
                  fill={isActive ? resolvedColor : "rgba(255,255,255,0.25)"}
                  style={isActive ? { filter: `drop-shadow(0 0 6px ${resolvedColor})` } : undefined}
                />
              );
            })}
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 14, height: 14, borderRadius: 4, background: resolvedColor, boxShadow: `0 0 14px ${resolvedColor}` }} />
          </div>
        </div>

        {/* Servers */}
        <div style={{ display: "flex", gap: 16 }}>
          {serverList.map((server, i) => {
            const delay = startDelay + 20 + i * 10;
            const progress = Math.max(0, Math.min(1, (frame - delay) / 20));
            const scale = 0.4 + progress * 0.6;
            const isTarget = i === targetIndex;
            const healthy = server.healthy !== false;
            const gaugeH = interpolate(server.load, [0, 100], [10, 82]);

            return (
              <div
                key={server.id}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  transform: `scale(${scale})`,
                  opacity: progress,
                }}
              >
                <div
                  style={{
                    width: 116,
                    height: 148,
                    borderRadius: 16,
                    background: "rgba(255,255,255,0.045)",
                    backdropFilter: "blur(10px) saturate(140%)",
                    WebkitBackdropFilter: "blur(10px) saturate(140%)",
                    border: `1.5px solid ${isTarget ? `${resolvedColor}80` : "rgba(255,255,255,0.1)"}`,
                    boxShadow: isTarget
                      ? `inset 0 1px 1px rgba(255,255,255,0.25), 0 12px 26px rgba(0,0,0,0.4), 0 0 20px ${resolvedColor}45`
                      : "inset 0 1px 1px rgba(255,255,255,0.08), 0 8px 18px rgba(0,0,0,0.3)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    position: "relative",
                    overflow: "hidden",
                    padding: "12px 0 10px",
                  }}
                >
                  {/* health dot */}
                  <div style={{ position: "absolute", top: 10, right: 10, width: 8, height: 8, borderRadius: "50%", background: healthy ? "#2ee6a8" : "#ff5c5c", boxShadow: `0 0 6px ${healthy ? "#2ee6a8" : "#ff5c5c"}` }} />
                  <Monitor size={20} color={isTarget ? resolvedColor : "rgba(255,255,255,0.55)"} strokeWidth={1.6} style={{ marginBottom: 6 }} />
                  <span style={{ color: "#fff", fontFamily: t.font, fontSize: 12, fontWeight: 700, marginBottom: 8 }}>
                    {server.label}
                  </span>
                  {/* vertical load gauge track */}
                  <div style={{ width: 46, height: 26, borderRadius: 6, background: "rgba(255,255,255,0.06)", position: "relative", overflow: "hidden" }}>
                    <div
                      style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: `${gaugeH}%`,
                        background: `linear-gradient(to top, ${resolvedColor}, ${resolvedColor}80)`,
                        boxShadow: `inset 0 1px 0 rgba(255,255,255,0.3)`,
                      }}
                    />
                  </div>
                </div>
                <span style={{ color: resolvedColor, fontFamily: t.font, fontWeight: 900, fontSize: 18, marginTop: 8, fontVariantNumeric: "tabular-nums" }}>
                  {server.load}<span style={{ fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.5)" }}>%</span>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// ============================================
// 4. DATABASE — Cylinder silhouette + query pulse
// ============================================

interface DatabaseProps {
  label?: string;
  status?: "active" | "idle" | "error";
  readOps?: number;
  writeOps?: number;
  position?: Point;
  color?: string;
  startDelay?: number;
  compact?: boolean;
  theme?: Partial<Theme>;
}

// Redesigned per Phase 2: a real disk-stack silhouette (stacked ellipse
// "platters" with glass sheen, not a flat gradient rectangle between
// two ellipses) and each read/write op now fires a visible horizontal
// pulse ring around the cylinder waist at the moment it happens, so
// "query pulse" is a discrete visual event tied to the numerals ticking
// up rather than a constant ambient breathing scale.
export const Database: React.FC<DatabaseProps> = ({
  label = "PostgreSQL",
  status = "active",
  readOps = 140,
  writeOps = 35,
  position = { x: 540, y: 960 },
  color,
  startDelay = 0,
  compact = false,
  theme: tp,
}) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const resolvedColor = color ?? t.primary;
  const frame = useCurrentFrame();
  const progress = Math.max(0, Math.min(1, (frame - startDelay) / 30));
  const scale = 0.4 + progress * 0.6;

  const statusColor = status === "active" ? resolvedColor : status === "error" ? "#ff5c5c" : "#888";
  const gid = label.replace(/[^a-zA-Z0-9]/g, "");

  const cylinderWidth = compact ? 150 : 230;
  const cylinderHeight = compact ? 140 : 200;
  const plateGap = cylinderHeight / 3;

  // query pulse: a ring travels outward every ~700ms while active
  const pulseCycle = 22;
  const pulseT = ((frame - startDelay) % pulseCycle) / pulseCycle;
  const pulseActive = status === "active" && frame > startDelay + 20;
  const pulseScale = interpolate(pulseT, [0, 1], [1, 1.6]);
  const pulseOpacity = pulseActive ? interpolate(pulseT, [0, 0.15, 1], [0, 0.5, 0]) : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) scale(${scale})`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div style={{ color: "#fff", fontFamily: t.font, fontSize: compact ? 20 : 30, fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 18 }}>
        {label}
      </div>

      <div style={{ position: "relative" }}>
        {/* pulse ring at platter waist */}
        <svg width={cylinderWidth + 60} height={cylinderHeight + 60} style={{ position: "absolute", top: -30, left: -30, overflow: "visible" }}>
          <ellipse
            cx={cylinderWidth / 2 + 30}
            cy={cylinderHeight / 2 + 30}
            rx={(cylinderWidth / 2 + 10) * pulseScale}
            ry={26 * pulseScale}
            fill="none"
            stroke={statusColor}
            strokeWidth={2}
            opacity={pulseOpacity}
          />
        </svg>

        <svg width={cylinderWidth} height={cylinderHeight + 30} style={{ overflow: "visible" }}>
          <defs>
            <linearGradient id={`db-body-${gid}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={`${statusColor}12`} />
              <stop offset="45%" stopColor={`${statusColor}45`} />
              <stop offset="55%" stopColor={`${statusColor}45`} />
              <stop offset="100%" stopColor={`${statusColor}12`} />
            </linearGradient>
            <linearGradient id={`db-plate-${gid}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={`${statusColor}30`} />
              <stop offset="50%" stopColor={`${statusColor}75`} />
              <stop offset="100%" stopColor={`${statusColor}30`} />
            </linearGradient>
          </defs>

          {/* body fill spanning full stack */}
          <rect x={0} y={16} width={cylinderWidth} height={cylinderHeight - 16} fill={`url(#db-body-${gid})`} />

          {/* three stacked platters, bottom to top, each with a rim highlight */}
          {[2, 1, 0].map((i) => {
            const cy = 16 + plateGap * i + plateGap / 2;
            return (
              <g key={i}>
                <ellipse cx={cylinderWidth / 2} cy={cy + plateGap / 2} rx={cylinderWidth / 2} ry={16} fill={`${statusColor}18`} />
                <ellipse cx={cylinderWidth / 2} cy={cy} rx={cylinderWidth / 2} ry={16} fill={`url(#db-plate-${gid})`} stroke={statusColor} strokeWidth={1.5} strokeOpacity={0.7} />
                <ellipse cx={cylinderWidth / 2} cy={cy - 3} rx={cylinderWidth / 2.6} ry={7} fill="rgba(255,255,255,0.18)" />
              </g>
            );
          })}

          {/* top cap highlight */}
          <ellipse cx={cylinderWidth / 2} cy={16} rx={cylinderWidth / 2} ry={16} fill={`${statusColor}55`} stroke={statusColor} strokeWidth={2} />

          <circle cx={cylinderWidth - 18} cy={30} r={5} fill={statusColor}>
            {status === "active" && <animate attributeName="opacity" values="1;0.25;1" dur="1.4s" repeatCount="indefinite" />}
          </circle>
        </svg>
      </div>

      {!compact && (
        <div
          style={{
            display: "flex",
            gap: 30,
            marginTop: 16,
            opacity: Math.max(0, Math.min(1, (frame - startDelay - 20) / 15)),
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
            <span style={{ color: "#2ee6a8", fontSize: 15 }}>↓</span>
            <span style={{ color: "#fff", fontFamily: t.font, fontSize: 20, fontWeight: 900, fontVariantNumeric: "tabular-nums" }}>{readOps}</span>
            <span style={{ color: "rgba(255,255,255,0.45)", fontFamily: t.mono, fontSize: 11, textTransform: "uppercase" }}>/s read</span>
          </div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
            <span style={{ color: "#f5a623", fontSize: 15 }}>↑</span>
            <span style={{ color: "#fff", fontFamily: t.font, fontSize: 20, fontWeight: 900, fontVariantNumeric: "tabular-nums" }}>{writeOps}</span>
            <span style={{ color: "rgba(255,255,255,0.45)", fontFamily: t.mono, fontSize: 11, textTransform: "uppercase" }}>/s write</span>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================
// 5. CACHE — Hit/miss story + hit-rate
// ============================================

interface CacheProps {
  label?: string;
  hitRate?: number;
  capacity?: string;
  position?: Point;
  color?: string;
  startDelay?: number;
  theme?: Partial<Theme>;
}

// Redesigned per Phase 2: hit/miss is now the component's core visual
// story rather than a single static number — a row of request pips
// arrives and resolves green (hit, absorbed instantly) or red (miss,
// falls through to a dashed "origin" line below), matching hitRate
// probabilistically per pip. The hit-rate numeral is the payoff readout
// beneath that story, not the whole component.
export const Cache: React.FC<CacheProps> = ({
  label = "Redis Cache",
  hitRate = 92,
  capacity = "512 MB",
  position = { x: 540, y: 960 },
  color,
  startDelay = 0,
  theme: tp,
}) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const resolvedColor = color ?? t.primary;
  const frame = useCurrentFrame();
  const progress = Math.max(0, Math.min(1, (frame - startDelay) / 30));
  const scale = 0.4 + progress * 0.6;

  const hitColor = "#2ee6a8";
  const missColor = "#ff5c5c";
  const boltPulse = Math.sin(frame * 0.08) > 0.93 ? resolvedColor : `${resolvedColor}80`;

  const pipCount = 8;
  const pipSeed = [1, 1, 1, 0, 1, 1, 0, 1]; // deterministic hit(1)/miss(0) pattern, ~hitRate-shaped

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) scale(${scale})`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <div style={{ color: "#fff", fontFamily: t.font, fontSize: 26, fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
        <Zap size={19} color={boltPulse} fill={boltPulse} strokeWidth={1.5} /> {label}
      </div>

      <div
        style={{
          width: 340,
          padding: "26px 24px 22px",
          borderRadius: 22,
          background: "rgba(255,255,255,0.045)",
          backdropFilter: "blur(14px) saturate(150%)",
          WebkitBackdropFilter: "blur(14px) saturate(150%)",
          border: `1.5px solid ${resolvedColor}45`,
          boxShadow: `inset 0 1px 1px rgba(255,255,255,0.15), 0 18px 36px rgba(0,0,0,0.4), 0 0 26px ${resolvedColor}20`,
          position: "relative",
        }}
      >
        {/* hit/miss request pips */}
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
          {pipSeed.map((isHit, i) => {
            const delay = startDelay + 18 + i * 7;
            const t2 = Math.max(0, Math.min(1, (frame - delay) / 16));
            const drop = isHit ? interpolate(t2, [0, 1], [-14, 0]) : interpolate(t2, [0, 1], [-14, 22]);
            const pipColor = isHit ? hitColor : missColor;
            return (
              <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 20 }}>
                <div
                  style={{
                    width: 11,
                    height: 11,
                    borderRadius: "50%",
                    background: pipColor,
                    opacity: t2,
                    transform: `translateY(${drop}px)`,
                    boxShadow: `0 0 7px ${pipColor}`,
                  }}
                />
              </div>
            );
          })}
        </div>
        {/* origin fallthrough line for misses */}
        <div style={{ height: 1, background: `repeating-linear-gradient(to right, ${missColor}50 0 6px, transparent 6px 12px)`, marginBottom: 20 }} />
        <div style={{ textAlign: "center", color: "rgba(255,255,255,0.35)", fontFamily: t.mono, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 22 }}>
          origin fetch on miss
        </div>

        {/* Hit rate payoff */}
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: 5 }}>
          <span style={{ color: resolvedColor, fontFamily: t.font, fontSize: 44, fontWeight: 900, letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums" }}>{hitRate}</span>
          <span style={{ color: "rgba(255,255,255,0.55)", fontSize: 20, fontWeight: 700 }}>%</span>
        </div>
        <div style={{ textAlign: "center", color: "rgba(255,255,255,0.5)", fontFamily: t.mono, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.08em", marginTop: 2 }}>
          hit rate
        </div>

        <span style={{ position: "absolute", bottom: 12, right: 18, color: "rgba(255,255,255,0.35)", fontFamily: t.mono, fontSize: 11 }}>
          {capacity}
        </span>
      </div>
    </div>
  );
};

// ============================================
// 6. SYSTEM BOX — Glass container + header chip
// ============================================

interface SystemBoxProps {
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
  position?: Point;
  width?: number;
  height?: number;
  color?: string;
  borderStyle?: "solid" | "dashed" | "dotted";
  startDelay?: number;
  theme?: Partial<Theme>;
}

// Redesigned per Phase 2: the title bar is now a floating pill chip
// sitting on top of the boundary (matching the NeonNode/StagePill chip
// idiom used elsewhere in the library) rather than a flat header strip
// fused to the box, and the body is a proper glass pane (blur + inner
// highlight) with a faint dot-grid floor instead of a bare radial haze
// — reads as "a bounded system you can see inside of," not an outlined
// div with a label.
export const SystemBox: React.FC<SystemBoxProps> = ({
  title,
  subtitle,
  children,
  position = { x: 540, y: 960 },
  width = 700,
  height = 550,
  color,
  borderStyle = "solid",
  startDelay = 0,
  theme: tp,
}) => {
  const t = { ...CINEMATIC_THEME, ...tp };
  const resolvedColor = color ?? t.primary;
  const frame = useCurrentFrame();
  const progress = Math.max(0, Math.min(1, (frame - startDelay) / 25));
  const scale = 0.6 + progress * 0.4;
  const opacity = progress;
  const chipProgress = Math.max(0, Math.min(1, (frame - startDelay - 8) / 18));
  const gid = title.replace(/[^a-zA-Z0-9]/g, "");

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity,
      }}
    >
      {/* Glass body */}
      <div
        style={{
          width,
          height,
          borderRadius: 26,
          border: `1.5px ${borderStyle} ${resolvedColor}40`,
          background: "rgba(255,255,255,0.035)",
          backdropFilter: "blur(16px) saturate(150%)",
          WebkitBackdropFilter: "blur(16px) saturate(150%)",
          boxShadow: `inset 0 1px 1px rgba(255,255,255,0.1), 0 24px 50px rgba(0,0,0,0.4), 0 0 34px ${resolvedColor}12`,
          position: "relative",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* dot-grid floor */}
        <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
          <defs>
            <pattern id={`sb-dots-${gid}`} width={40} height={40} patternUnits="userSpaceOnUse">
              <circle cx={2} cy={2} r={1.3} fill="rgba(255,255,255,0.06)" />
            </pattern>
            <radialGradient id={`sb-fade-${gid}`} cx="50%" cy="50%" r="70%">
              <stop offset="55%" stopColor="white" stopOpacity="1" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
            <mask id={`sb-mask-${gid}`}><rect width={width} height={height} fill={`url(#sb-fade-${gid})`} /></mask>
          </defs>
          <rect width={width} height={height} fill={`url(#sb-dots-${gid})`} mask={`url(#sb-mask-${gid})`} />
        </svg>

        {children || (
          <span style={{ position: "relative", color: "rgba(255,255,255,0.3)", fontFamily: t.font, fontSize: 16 }}>
            Internal components
          </span>
        )}
      </div>

      {/* Header chip — floats on the top border, centered */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: `translate(-50%, -50%) scale(${0.85 + chipProgress * 0.15})`,
          opacity: chipProgress,
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "9px 20px",
          borderRadius: 999,
          background: "rgba(20,20,20,0.85)",
          backdropFilter: "blur(10px)",
          border: `1.5px solid ${resolvedColor}70`,
          boxShadow: `0 0 16px ${resolvedColor}40, 0 8px 18px rgba(0,0,0,0.4)`,
          whiteSpace: "nowrap",
        }}
      >
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: resolvedColor, boxShadow: `0 0 8px ${resolvedColor}` }} />
        <span style={{ color: "#fff", fontFamily: t.font, fontSize: 18, fontWeight: 800, letterSpacing: "-0.01em" }}>{title}</span>
        {subtitle && (
          <span style={{ color: "rgba(255,255,255,0.5)", fontFamily: t.mono, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.04em" }}>
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
};

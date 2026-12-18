import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PAPER_THEME } from "../components/paper";

// Abstract illustrated phone screen — deliberately not a real app store
// (no logos, no readable app names), just colored rounded-square "icons"
// in a grid. Used when no usable real photo exists for a slide's topic,
// so the slide still gets a visual anchor instead of just being a text card.

const ICON_COLORS = [PAPER_THEME.primary, PAPER_THEME.secondary, PAPER_THEME.accent];
const COLS = 3;
const ROWS = 4;

export const PhoneMockup: React.FC<{
  position: { x: number; y: number };
  width?: number;
  height?: number;
  delay?: number;
  rotate?: number;
}> = ({ position, width = 360, height = 480, delay = 0, rotate = -3 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 14, stiffness: 160, mass: 0.8 } });
  const bezel = 16;
  const screenTop = 46;
  const screenW = width - bezel * 2;
  const screenH = height - screenTop - bezel;
  const gap = 14;
  const cellW = (screenW - gap * (COLS - 1)) / COLS;
  const cellH = (screenH - gap * (ROWS - 1)) / ROWS;

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        width,
        height,
        transform: `translate(-50%, -50%) rotate(${interpolate(p, [0, 1], [rotate + 6, rotate])}deg) scale(${interpolate(p, [0, 1], [0.8, 1])})`,
        opacity: Math.min(p * 2, 1),
        background: "#2a2724",
        borderRadius: 42,
        boxShadow: "0 10px 26px rgba(38,35,32,0.35), 0 3px 8px rgba(38,35,32,0.2)",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 16,
          left: "50%",
          transform: "translateX(-50%)",
          width: 46,
          height: 6,
          borderRadius: 3,
          background: "#4a453f",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: bezel,
          top: screenTop,
          width: screenW,
          height: screenH,
          background: PAPER_THEME.surface,
          borderRadius: 26,
          overflow: "hidden",
        }}
      >
        {Array.from({ length: COLS * ROWS }).map((_, i) => {
          const r = Math.floor(i / COLS);
          const c = i % COLS;
          const iconP = spring({ frame: frame - delay - 14 - i * 2, fps, config: { damping: 14, stiffness: 160, mass: 0.8 } });
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: c * (cellW + gap),
                top: r * (cellH + gap),
                width: cellW,
                height: cellH,
                borderRadius: cellW * 0.28,
                background: ICON_COLORS[(r + c) % ICON_COLORS.length],
                opacity: Math.min(iconP * 2, 1),
                transform: `scale(${interpolate(iconP, [0, 1], [0.4, 1])})`,
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

/**
 * KineticCaption — per-word animated caption line
 *
 * Shows one line at a time from `lines`, auto-advancing every
 * `perLineDuration` frames. Words within the active line fade/bounce
 * in from below, staggered a few frames apart.
 */

import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";
import type { Point } from "./modcontv2";

export interface KineticCaptionProps {
  lines: string[];
  startFrame: number;
  perLineDuration: number;
  position?: Point;
  fontSize?: number;
  maxWidth?: number;
}

const WORD_STAGGER = 4; // frames between each word's animation start
const SPRING_CONFIG = { damping: 12, stiffness: 180, mass: 0.6 };

export const KineticCaption: React.FC<KineticCaptionProps> = ({
  lines,
  startFrame,
  perLineDuration,
  position = { x: 540, y: 1420 },
  fontSize = 44,
  maxWidth = 880,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const relativeFrame = frame - startFrame;

  if (relativeFrame < 0 || lines.length === 0) return null;

  const lineIndex = Math.min(Math.floor(relativeFrame / perLineDuration), lines.length - 1);
  const localFrame = relativeFrame - lineIndex * perLineDuration;
  const words = lines[lineIndex].split(" ");

  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: "translate(-50%, -50%)",
        maxWidth,
        padding: "24px 36px",
        borderRadius: 24,
        background: "rgba(255,255,255,0.06)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.1)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.35)",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "0 12px",
      }}
    >
      {words.map((word, i) => {
        const wordFrame = localFrame - i * WORD_STAGGER;
        const progress = wordFrame < 0 ? 0 : spring({ frame: wordFrame, fps, config: SPRING_CONFIG });
        const opacity = interpolate(progress, [0, 1], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const translateY = interpolate(progress, [0, 1], [24, 0], { extrapolateLeft: "clamp" });

        return (
          <span
            key={`${lineIndex}-${i}`}
            style={{
              display: "inline-block",
              fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
              fontWeight: 700,
              fontSize,
              color: "#ffffff",
              textShadow: "0 0 24px rgba(129,140,248,0.6), 0 0 8px rgba(255,255,255,0.5)",
              opacity,
              transform: `translateY(${translateY}px)`,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

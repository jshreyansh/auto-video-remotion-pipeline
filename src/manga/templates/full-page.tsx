/**
 * MANGA VIDEO TEMPLATE - Full Page Layout
 * 
 * Displays manga page at top, subtitle below
 */

import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring, useSpring } from "remotion";
import { Point } from "../../components/engine";

interface FullPageTemplateProps {
  imagePath: string;
  subtitles: { startFrame: number; endFrame: number; text: string }[];
  config: {
    fps: number;
    width: number;
    height: number;
    fontFamily: string;
    subtitleColor: string;
    backgroundColor: string;
  };
}

// Calculate subtitle for current frame
function getCurrentSubtitle(
  frame: number,
  subtitles: { startFrame: number; endFrame: number; text: string }[]
): string | null {
  for (const sub of subtitles) {
    if (frame >= sub.startFrame && frame < sub.endFrame) {
      return sub.text;
    }
  }
  return null;
}

export const FullPageTemplate: React.FC<FullPageTemplateProps> = ({
  imagePath,
  subtitles,
  config,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = config;
  
  // Get current subtitle
  const currentSubtitle = getCurrentSubtitle(frame, subtitles);
  
  // Image fade-in animation
  const imageOpacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: "clamp" });
  
  // Subtitle appearance animation
  const subtitleIndex = subtitles.findIndex(
    s => frame >= s.startFrame && frame < s.endFrame
  );
  const subtitleDelay = subtitleIndex * 10;
  const subtitleScale = spring({ frame: frame - subtitleDelay, config: { damping: 15, stiffness: 100 } });
  
  // Page turn effect (subtle)
  const pageShift = interpolate(frame, [0, 20], [0.02, 0], { extrapolateRight: "clamp" });
  
  return (
    <div
      style={{
        width,
        height,
        backgroundColor: config.backgroundColor,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Manga Page - takes 72% height */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: `${0.68 * 100}%`,
          backgroundImage: `url(${imagePath})`,
          backgroundSize: "contain",
          backgroundPosition: "center top",
          backgroundRepeat: "no-repeat",
          opacity: imageOpacity,
          transform: `translateX(${pageShift * 100}%)`,
          transition: "transform 0.3s ease",
        }}
      />
      
      {/* Gradient overlay for readability */}
      <div
        style={{
          position: "absolute",
          top: `${0.65 * 100}%`,
          left: 0,
          width: "100%",
          height: "15%",
          background: "linear-gradient(to bottom, transparent, rgba(0,0,0,0.95))",
        }}
      />
      
      {/* Subtitle Area */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: 40,
          right: 40,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {currentSubtitle && (
          <div
            style={{
              fontSize: 28,
              color: config.subtitleColor,
              fontFamily: config.fontFamily,
              textAlign: "center",
              backgroundColor: "rgba(0,0,0,0.8)",
              padding: "12px 24px",
              borderRadius: 8,
              maxWidth: "90%",
              transform: `scale(${Math.min(subtitleScale, 1.1)})`,
              opacity: subtitleScale > 0.5 ? 1 : subtitleScale * 2,
              textShadow: "0 2px 4px rgba(0,0,0,0.5)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            {currentSubtitle}
          </div>
        )}
      </div>
      
      {/* Page indicator */}
      <div
        style={{
          position: "absolute",
          top: 20,
          right: 20,
          fontSize: 14,
          color: "rgba(255,255,255,0.5)",
          fontFamily: config.fontFamily,
        }}
      >
        Page 1
      </div>
    </div>
  );
};

export default FullPageTemplate;
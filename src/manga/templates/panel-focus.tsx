/**
 * MANGA VIDEO TEMPLATE - Panel Focus Layout
 * 
 * Shows one manga panel at a time with zoom effect
 */

import React from "react";
import { useCurrentFrame, interpolate, spring } from "remotion";

interface PanelFocusTemplateProps {
  imagePath: string;
  panelRegion: { x: number; y: number; width: number; height: number };
  subtitle: string;
  config: {
    fps: number;
    width: number;
    height: number;
    fontFamily: string;
    subtitleColor: string;
    backgroundColor: string;
    accentColor: string;
  };
}

export const PanelFocusTemplate: React.FC<PanelFocusTemplateProps> = ({
  imagePath,
  panelRegion,
  subtitle,
  config,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = config;
  
  // Panel zoom animation - scale from 1.0 to 1.3 and zoom into region
  const panelScale = interpolate(frame, [0, 40], [1.0, 1.4], { extrapolateRight: "clamp" });
  const panelX = interpolate(frame, [0, 40], [0, panelRegion.x * 100], { extrapolateRight: "clamp" });
  const panelY = interpolate(frame, [0, 40], [0, panelRegion.y * 100], { extrapolateRight: "clamp" });
  
  // Spring animation for subtitle
  const subtitleSpring = spring({ frame: frame - 30, config: { damping: 15, stiffness: 80 } });
  
  // Panel highlight animation
  const highlightPulse = interpolate(
    frame % 60,
    [0, 30, 60],
    [0.8, 1.0, 0.8],
    { extrapolateRight: "clamp" }
  );
  
  // Calculate dimensions
  const regionWidth = panelRegion.width * width;
  const regionHeight = panelRegion.height * height;
  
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
      {/* Darkened background */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.3)",
          zIndex: 1,
        }}
      />
      
      {/* Zoomed Panel */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: regionWidth,
          height: regionHeight,
          transform: `translate(-50%, -50%) scale(${panelScale}) translate(${panelX}px, ${panelY}px)`,
          zIndex: 2,
          overflow: "visible",
        }}
      >
        <img
          src={imagePath}
          alt="Manga Panel"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "fill",
            borderRadius: 4,
            boxShadow: `0 0 ${30 * highlightPulse}px rgba(0,255,136,${0.3 * highlightPulse})`,
          }}
        />
      </div>
      
      {/* Corner brackets to highlight panel */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          width: regionWidth + 20,
          height: regionHeight + 20,
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
          zIndex: 3,
        }}
      >
        {/* Top-left corner */}
        <div
          style={{
            position: "absolute",
            top: -2,
            left: -2,
            width: 30,
            height: 3,
            backgroundColor: config.accentColor,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: -2,
            left: -2,
            width: 3,
            height: 30,
            backgroundColor: config.accentColor,
          }}
        />
        
        {/* Top-right corner */}
        <div
          style={{
            position: "absolute",
            top: -2,
            right: -2,
            width: 30,
            height: 3,
            backgroundColor: config.accentColor,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: -2,
            right: -2,
            width: 3,
            height: 30,
            backgroundColor: config.accentColor,
          }}
        />
        
        {/* Bottom-left corner */}
        <div
          style={{
            position: "absolute",
            bottom: -2,
            left: -2,
            width: 30,
            height: 3,
            backgroundColor: config.accentColor,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -2,
            left: -2,
            width: 3,
            height: 30,
            backgroundColor: config.accentColor,
          }}
        />
        
        {/* Bottom-right corner */}
        <div
          style={{
            position: "absolute",
            bottom: -2,
            right: -2,
            width: 30,
            height: 3,
            backgroundColor: config.accentColor,
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -2,
            right: -2,
            width: 3,
            height: 30,
            backgroundColor: config.accentColor,
          }}
        />
      </div>
      
      {/* Subtitle overlay */}
      <div
        style={{
          position: "absolute",
          bottom: 60,
          left: "50%",
          transform: `translateX(-50%) scale(${subtitleSpring})`,
          opacity: subtitleSpring > 0.3 ? 1 : subtitleSpring * 3,
          zIndex: 4,
        }}
      >
        <div
          style={{
            fontSize: 24,
            color: config.subtitleColor,
            fontFamily: config.fontFamily,
            backgroundColor: "rgba(0,0,0,0.85)",
            padding: "16px 32px",
            borderRadius: 12,
            border: `2px solid ${config.accentColor}`,
            textAlign: "center",
            maxWidth: width * 0.8,
            boxShadow: `0 4px 20px rgba(0,0,0,0.5)`,
          }}
        >
          {subtitle}
        </div>
      </div>
      
      {/* Panel indicator */}
      <div
        style={{
          position: "absolute",
          top: 20,
          right: 20,
          fontSize: 14,
          color: config.accentColor,
          fontFamily: config.fontFamily,
          zIndex: 4,
        }}
      >
        Panel View
      </div>
    </div>
  );
};

export default PanelFocusTemplate;
/**
 * MANGA VIDEO TEMPLATE - Split Screen Layout
 * 
 * Manga page on left (50%), translated text on right (45%)
 */

import React from "react";
import { useCurrentFrame, interpolate, spring } from "remotion";

interface SplitTemplateProps {
  imagePath: string;
  translatedPanels: { originalText: string; translatedText: string }[];
  config: {
    fps: number;
    width: number;
    height: number;
    fontFamily: string;
    textColor: string;
    backgroundColor: string;
    accentColor: string;
  };
}

export const SplitTemplate: React.FC<SplitTemplateProps> = ({
  imagePath,
  translatedPanels,
  config,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = config;
  
  const centerX = width / 2;
  const imageWidth = width * 0.48;
  const textWidth = width * 0.42;
  
  // Animations
  const imageSlideIn = interpolate(frame, [0, 30], [-50, 0], { extrapolateRight: "clamp" });
  const textSlideIn = interpolate(frame, [20, 50], [50, 0], { extrapolateRight: "clamp" });
  
  // Filter only translated text
  const validTexts = translatedPanels.filter(
    p => p.translatedText && !p.translatedText.startsWith("[")
  );
  
  return (
    <div
      style={{
        width,
        height,
        backgroundColor: config.backgroundColor,
        position: "relative",
        display: "flex",
        flexDirection: "row",
      }}
    >
      {/* Left: Manga Page */}
      <div
        style={{
          width: imageWidth,
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px",
          transform: `translateX(${imageSlideIn}px)`,
        }}
      >
        <img
          src={imagePath}
          alt="Manga Page"
          style={{
            maxWidth: "100%",
            maxHeight: "100%",
            objectFit: "contain",
          }}
        />
      </div>
      
      {/* Divider */}
      <div
        style={{
          width: 2,
          height: "100%",
          backgroundColor: "rgba(255,255,255,0.1)",
        }}
      />
      
      {/* Right: Translated Text */}
      <div
        style={{
          width: textWidth,
          height: "100%",
          padding: "40px 30px",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          transform: `translateX(${textSlideIn}px)`,
          overflow: "hidden",
        }}
      >
        {/* Title */}
        <div
          style={{
            fontSize: 18,
            color: config.accentColor,
            fontFamily: config.fontFamily,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            borderBottom: `2px solid ${config.accentColor}`,
            paddingBottom: "10px",
          }}
        >
          Translation
        </div>
        
        {/* Panel Texts */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {validTexts.map((panel, index) => {
            const delay = index * 15;
            const opacity = interpolate(frame, [delay, delay + 20], [0, 1], { 
              extrapolateRight: "clamp",
              extrapolateLeft: "clamp"
            });
            
            return (
              <div
                key={index}
                style={{
                  opacity: Math.min(opacity, 1),
                  transform: `translateY(${(1 - opacity) * 20}px)`,
                  transition: "all 0.3s ease",
                }}
              >
                {/* Original (small, faded) */}
                <div
                  style={{
                    fontSize: 12,
                    color: "rgba(255,255,255,0.4)",
                    fontFamily: "sans-serif",
                    marginBottom: "4px",
                  }}
                >
                  {panel.originalText}
                </div>
                
                {/* Translation (main) */}
                <div
                  style={{
                    fontSize: 20,
                    color: config.textColor,
                    fontFamily: config.fontFamily,
                    lineHeight: 1.4,
                    backgroundColor: "rgba(255,255,255,0.05)",
                    padding: "12px",
                    borderRadius: 8,
                    borderLeft: `3px solid ${config.accentColor}`,
                  }}
                >
                  {panel.translatedText}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default SplitTemplate;
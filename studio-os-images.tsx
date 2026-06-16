/**
 * Studio OS - With Images + Voiceover
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

const THEME = { primary: "#00d4ff", background: "#0a0a0a", accent: "#ff6b35" };
const PAGE_COUNT = 11;

// Frame timings synced to audio (77.18s total)
const PAGE_FRAMES = [247, 212, 227, 227, 192, 211, 188, 200, 171, 168, 272];
const TOTAL_FRAMES = PAGE_FRAMES.reduce((a, b) => a + b, 0);

const getCumulativeFrames = (pageIndex: number): number => {
  let total = 0;
  for (let i = 0; i < pageIndex; i++) total += PAGE_FRAMES[i];
  return total;
};

const StudioOSVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Find current page
  let currentPage = 0;
  let pageStartFrame = 0;
  for (let i = 0; i < PAGE_FRAMES.length; i++) {
    if (frame < pageStartFrame + PAGE_FRAMES[i]) {
      currentPage = i;
      break;
    }
    pageStartFrame += PAGE_FRAMES[i];
  }

  const pageFrame = frame - pageStartFrame;
  const duration = PAGE_FRAMES[currentPage];

  // Animations
  const fadeIn = interpolate(pageFrame, [0, 25], [0, 1], { extrapolateRight: "clamp" });
  const slideUp = interpolate(pageFrame, [0, 30], [20, 0], { extrapolateRight: "clamp" });
  const scale = interpolate(pageFrame, [0, duration], [1.03, 1], { extrapolateRight: "clamp" });
  const pageOut = interpolate(pageFrame, [duration - 30, duration], [1, 0], { extrapolateRight: "clamp" });

  return (
    <div style={{ width, height, backgroundColor: "#000", position: "relative", overflow: "hidden" }}>
      {/* Background gradient */}
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%)" }} />

      {/* Brand watermark */}
      <div style={{ position: "absolute", top: 18, left: 30, fontSize: 16, color: THEME.primary, fontFamily: "Geist, sans-serif", letterSpacing: "0.15em", textTransform: "uppercase" }}>
        Studio OS
      </div>

      {/* Page indicator */}
      <div style={{ position: "absolute", top: 18, right: 30, fontSize: 14, color: "rgba(255,255,255,0.4)", fontFamily: "Geist, sans-serif" }}>
        {currentPage + 1}/{PAGE_COUNT}
      </div>

      {/* Slide image */}
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: `translate(-50%, -50%) scale(${scale * fadeIn})`,
        opacity: pageOut,
      }}>
        <img
          src={`studio_pages/slide_${String(currentPage + 1).padStart(2, '0')}.png`}
          alt={`Slide ${currentPage + 1}`}
          style={{
            width: "auto",
            height: height * 0.78,
            maxWidth: width * 0.92,
            objectFit: "contain",
            borderRadius: 10,
            boxShadow: "0 30px 80px rgba(0,0,0,0.7)"
          }}
        />
      </div>

      {/* Progress bar */}
      <div style={{ position: "absolute", bottom: 0, left: 0, height: 3, width: `${(frame / TOTAL_FRAMES) * 100}%`, backgroundColor: THEME.primary }} />
    </div>
  );
};

registerRoot(() => (
  <Composition
    id="StudioOSVideo"
    component={StudioOSVideo}
    durationInFrames={TOTAL_FRAMES}
    fps={30}
    width={1080}
    height={1920}
  />
));
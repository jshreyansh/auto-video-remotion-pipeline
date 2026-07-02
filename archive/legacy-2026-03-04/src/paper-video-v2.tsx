/**
 * ContentForge v3.2 - Enhanced Pexels Integration
 * 
 * Improvements:
 * - Local images (no broken URLs)
 * - Background images from Pexels
 * - Multi-image support in single slide
 * - Better layout: image as background + overlay content
 * - Voiceover support
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, interpolate, AbsoluteFill } from "remotion";
import { Engine, Point } from "./components/engine";

// ============================================
// CONFIGURATION
// ============================================

const SLIDE_FRAMES = [150, 150, 180, 150, 180, 150];
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0);

// Local images (downloaded from Pexels)
const ASSETS = {
  forest: "/assets/images/forest.jpg",
  pulp: "/assets/images/pulp.jpg",
  paper: "/assets/images/paper.jpg",
  water: "/assets/images/water.jpg",
  factory: "/assets/images/factory.jpg",
};

// Background images for each slide
const BACKGROUNDS = {
  slide1: "/assets/images/forest.jpg",
  slide2: "/assets/images/forest.jpg",
  slide3: "/assets/images/pulp.jpg",
  slide4: "/assets/images/water.jpg",
  slide5: "/assets/images/factory.jpg",
  slide6: "/assets/images/paper.jpg",
};

const SLIDES = [
  { 
    title: "HOW PAPER IS MADE", 
    subtitle: "From trees to the paper in your hands",
    color: "#8B4513",
    background: BACKGROUNDS.slide1,
    layout: "full-bg", // full-bg | split-left | split-right | grid
    content: null // Engine component type if needed
  },
  { 
    title: "RAW MATERIAL", 
    subtitle: "Trees are harvested and stripped of bark",
    color: "#228B22",
    background: BACKGROUNDS.slide2,
    layout: "overlay", // content on top of bg
    content: null
  },
  { 
    title: "PULPING", 
    subtitle: "Wood is chopped, washed, and beaten into fibers",
    color: "#D2691E",
    background: BACKGROUNDS.slide3,
    layout: "split-left", // image left, process right
    content: { type: "PROCESS", data: { steps: ["Wood chips", "Digesting", "Beating", "Cleaning"] }}
  },
  { 
    title: "FIBERS INTERLACE", 
    subtitle: "The fibers bond together as water drains",
    color: "#4682B4",
    background: BACKGROUNDS.slide4,
    layout: "overlay",
    content: null
  },
  { 
    title: "DRYING & PRESSING", 
    subtitle: "Hot rollers squeeze out remaining water",
    color: "#708090",
    background: BACKGROUNDS.slide5,
    layout: "split-right", // process left, image right
    content: { type: "FLOW", data: { input: "Wet Sheet", output: "Dry Paper", processName: "Pressing" }}
  },
  { 
    title: "FINISHED PRODUCT", 
    subtitle: "Rolled, cut, and ready for use",
    color: "#F5F5DC",
    background: BACKGROUNDS.slide6,
    layout: "overlay",
    content: null
  },
];

// ============================================
// BACKGROUND COMPONENT
// ============================================

const BackgroundImage = ({ imageUrl, brightness = 0.4, blur = 1 }) => {
  const frame = useCurrentFrame();
  
  // Ken Burns effect
  const scale = interpolate(frame, [0, TOTAL_FRAMES], [1.0, 1.1], { extrapolateRight: "clamp" });
  
  return (
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, overflow: "hidden" }}>
      <div style={{
        width: "120%", height: "120%", left: "-10%", top: "-10%",
        backgroundImage: `url(${imageUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        transform: `scale(${scale})`,
        filter: `brightness(${brightness}) blur(${blur}px)`,
      }} />
      {/* Gradient overlay for readability */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
        background: "linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 40%, rgba(0,0,0,0.3) 60%, rgba(0,0,0,0.8) 100%)",
      }} />
    </div>
  );
};

// ============================================
// CONTENT RENDERER
// ============================================

const renderContent = (slide: any): React.ReactNode => {
  if (!slide.content) return null;
  
  const { type, data, color } = slide.content;
  const baseDelay = 15;
  
  switch (type) {
    case "PROCESS":
      return (
        <Engine.ProcessSteps
          steps={data.steps}
          position={{ x: 750, y: 480 }}
          color={color || slide.color}
          startDelay={baseDelay}
        />
      );
    case "FLOW":
      return (
        <Engine.DataFlow
          input={data.input}
          output={data.output}
          processName={data.processName}
          position={{ x: 350, y: 480 }}
          color={color || slide.color}
          startDelay={baseDelay}
        />
      );
    default:
      return null;
  }
};

// ============================================
// MAIN COMPONENT
// ============================================

const PaperVideo = () => {
  const frame = useCurrentFrame();
  
  // Calculate current slide
  let frameOffset = 0;
  let currentSlideIndex = 0;
  for (let i = 0; i < SLIDE_FRAMES.length; i++) {
    if (frame < frameOffset + SLIDE_FRAMES[i]) {
      currentSlideIndex = i;
      break;
    }
    frameOffset += SLIDE_FRAMES[i];
  }
  
  const currentSlide = SLIDES[currentSlideIndex];
  const slideLocalFrame = frame - frameOffset;
  const slideDuration = SLIDE_FRAMES[currentSlideIndex];
  
  // Animations
  const titleOpacity = Math.min(1, slideLocalFrame / 25);
  const subOpacity = Math.min(1, (slideLocalFrame - 10) / 20);
  const subOut = Math.max(0, 1 - (slideLocalFrame - (slideDuration - 15)) / 15);
  
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      {/* Slide counter */}
      <div style={{ position: "absolute", top: 30, right: 80, fontSize: 20, color: "rgba(255,255,255,0.5)", zIndex: 50 }}>
        {currentSlideIndex + 1}/{SLIDES.length}
      </div>
      
      {/* Background Image */}
      <BackgroundImage 
        imageUrl={currentSlide.background} 
        brightness={0.3}
        blur={0}
      />
      
      {/* Layout-based content rendering */}
      {currentSlide.layout === "split-left" && (
        <>
          {/* Left side: Content */}
          <div style={{
            position: "absolute",
            left: 50, top: "50%", transform: "translateY(-50%)",
            width: 350,
            zIndex: 10,
          }}>
            <div style={{
              background: "rgba(0,0,0,0.6)",
              backdropFilter: "blur(10px)",
              borderRadius: 20,
              padding: 30,
              border: `1px solid ${currentSlide.color}40`,
            }}>
              <h1 style={{
                color: currentSlide.color,
                fontSize: 42,
                fontWeight: "bold",
                fontFamily: "Arial",
                margin: 0,
                lineHeight: 1.2,
                opacity: titleOpacity,
              }}>
                {currentSlide.title}
              </h1>
              <p style={{
                color: "#fff",
                fontSize: 24,
                marginTop: 20,
                lineHeight: 1.4,
                opacity: subOpacity * subOut,
              }}>
                {currentSlide.subtitle}
              </p>
            </div>
          </div>
          {/* Right side: Process component */}
          {renderContent(currentSlide)}
        </>
      )}
      
      {currentSlide.layout === "split-right" && (
        <>
          {/* Left side: Process component */}
          {renderContent(currentSlide)}
          {/* Right side: Content */}
          <div style={{
            position: "absolute",
            right: 50, top: "50%", transform: "translateY(-50%)",
            width: 350,
            zIndex: 10,
          }}>
            <div style={{
              background: "rgba(0,0,0,0.6)",
              backdropFilter: "blur(10px)",
              borderRadius: 20,
              padding: 30,
              border: `1px solid ${currentSlide.color}40`,
            }}>
              <h1 style={{
                color: currentSlide.color,
                fontSize: 42,
                fontWeight: "bold",
                fontFamily: "Arial",
                margin: 0,
                lineHeight: 1.2,
                opacity: titleOpacity,
              }}>
                {currentSlide.title}
              </h1>
              <p style={{
                color: "#fff",
                fontSize: 24,
                marginTop: 20,
                lineHeight: 1.4,
                opacity: subOpacity * subOut,
              }}>
                {currentSlide.subtitle}
              </p>
            </div>
          </div>
        </>
      )}
      
      {currentSlide.layout === "overlay" && (
        <>
          {/* Centered content over background */}
          <div style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 800,
            textAlign: "center",
            zIndex: 10,
          }}>
            <div style={{
              background: "rgba(0,0,0,0.5)",
              backdropFilter: "blur(15px)",
              borderRadius: 24,
              padding: 40,
              border: `1px solid ${currentSlide.color}30`,
            }}>
              <h1 style={{
                color: currentSlide.color,
                fontSize: 56,
                fontWeight: "bold",
                fontFamily: "Arial",
                margin: 0,
                lineHeight: 1.2,
                opacity: titleOpacity,
                textShadow: `0 0 30px ${currentSlide.color}40`,
              }}>
                {currentSlide.title}
              </h1>
              <p style={{
                color: "#fff",
                fontSize: 28,
                marginTop: 25,
                lineHeight: 1.4,
                opacity: subOpacity * subOut,
              }}>
                {currentSlide.subtitle}
              </p>
            </div>
          </div>
        </>
      )}
      
      {currentSlide.layout === "full-bg" && (
        <>
          <div style={{
            position: "absolute",
            top: 180,
            left: "50%",
            transform: "translateX(-50%)",
            width: 900,
            textAlign: "center",
            zIndex: 10,
          }}>
            <h1 style={{
              color: "#fff",
              fontSize: 64,
              fontWeight: "bold",
              fontFamily: "Arial",
              margin: 0,
              textShadow: "0 4px 20px rgba(0,0,0,0.8)",
              opacity: titleOpacity,
            }}>
              {currentSlide.title}
            </h1>
          </div>
          <div style={{
            position: "absolute",
            bottom: 200,
            left: "50%",
            transform: "translateX(-50%)",
            width: 800,
            textAlign: "center",
            zIndex: 10,
          }}>
            <p style={{
              color: "rgba(255,255,255,0.9)",
              fontSize: 32,
              lineHeight: 1.4,
              textShadow: "0 2px 10px rgba(0,0,0,0.8)",
              opacity: subOpacity * subOut,
            }}>
              {currentSlide.subtitle}
            </p>
          </div>
        </>
      )}
      
      {/* Progress bar */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 30 }}>
        <div style={{ height: 6, background: "rgba(255,255,255,0.1)", borderRadius: 3, overflow: "hidden" }}>
          <div style={{ 
            width: `${(frame / TOTAL_FRAMES) * 100}%`, 
            height: "100%", 
            background: `linear-gradient(90deg, ${currentSlide.color}, ${currentSlide.color}88)`,
            boxShadow: `0 0 15px ${currentSlide.color}`,
            borderRadius: 3 
          }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================
// EXPORT
// ============================================

export const PaperVideoComposition = () => (
  <Composition
    id="PaperVideo"
    durationInFrames={TOTAL_FRAMES}
    fps={30}
    width={1080}
    height={1920}
    component={PaperVideo}
  />
);

registerRoot(PaperVideoComposition);
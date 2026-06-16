/**
 * Auto Video: xAI Co-founder Departures - WITH IMAGES
 * Now with ImageBackground integration
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame } from "remotion";
import { Engine, Point, extractEntities } from "./src/components/engine";

// ============================================
// TOPIC: xAI CO-FOUNDER DEPARTURES
// ============================================

// Sample local image paths (from public folder)
const SAMPLE_IMAGES = {
  elon: "/image_1.jpg", // Use existing local image
  xai: null, // Will show logo overlay
  spacex: null,
};

// Extract entities from the content
const content = "Elon Musk's last co-founder leaves xAI. The company was acquired by SpaceX. Both Kroiss and Nordeen reported directly to Musk.";
const entities = extractEntities(content);

const xaiDSL = {
  version: "1.0" as const,
  metadata: {
    id: "xai_cofounder_departure_v2",
    title: "xAI Co-Founders Leave",
    style: "educational" as const,
    resolution: { width: 1080, height: 1920 },
    fps: 30,
    duration: 1080,
  },
  theme: {
    background: "#0a0a0a",
    text: "#ffffff",
    primary: "#00ff88",
    accent: "#ff00ff",
    secondary: "#3498db",
  },
  scenes: [
    // SCENE 1: HEADLINE WITH IMAGE BACKGROUND
    {
      id: "intro",
      type: "intro" as const,
      duration: 180, // Longer for image to load
      elements: [
        {
          id: "headline",
          type: "glow_text" as const,
          content: "xAI's Last Co-Founder Leaves",
          position: { x: 540, y: 700 },
          style: { fontSize: 64, color: "#00ff88", letterSpacing: "-0.03em" },
          animation: { type: "spring" as const, delay: 20 },
        },
        {
          id: "sub",
          type: "text" as const,
          content: "Elon Musk's AI startup loses key leadership",
          position: { x: 540, y: 880 },
          style: { fontSize: 28, color: "#aaaaaa" },
          animation: { type: "spring" as const, delay: 60 },
        },
      ],
    },
    // SCENE 2: THE DEPARTURE - with image
    {
      id: "news",
      type: "concept_explain" as const,
      duration: 200,
      elements: [
        {
          id: "title",
          type: "glow_text" as const,
          content: "The Departure",
          position: { x: 540, y: 350 },
          style: { fontSize: 52, color: "#00ff88", letterSpacing: "-0.03em" },
          animation: { type: "spring" as const, delay: 0 },
        },
        {
          id: "point1",
          type: "text" as const,
          content: "• Manuel Kroiss - led pretraining team",
          position: { x: 540, y: 550 },
          style: { fontSize: 26, color: "#ffffff" },
          animation: { type: "spring" as const, delay: 40 },
        },
        {
          id: "point2",
          type: "text" as const,
          content: "• Ross Nordeen - Musk's right-hand operator",
          position: { x: 540, y: 700 },
          style: { fontSize: 26, color: "#ffffff" },
          animation: { type: "spring" as const, delay: 70 },
        },
        {
          id: "point3",
          type: "text" as const,
          content: "Both reported directly to Elon Musk",
          position: { x: 540, y: 850 },
          style: { fontSize: 24, color: "#aaaaaa" },
          animation: { type: "spring" as const, delay: 100 },
        },
      ],
    },
    // SCENE 3: CONTEXT
    {
      id: "context",
      type: "story" as const,
      duration: 180,
      elements: [
        {
          id: "ctx_title",
          type: "glow_text" as const,
          content: "What Happened?",
          position: { x: 540, y: 300 },
          style: { fontSize: 48, color: "#ff00ff", letterSpacing: "-0.03em" },
          animation: { type: "spring" as const, delay: 0 },
        },
        {
          id: "ctx1",
          type: "text" as const,
          content: "Earlier this month: 9 of 11 co-founders had already left",
          position: { x: 540, y: 500 },
          style: { fontSize: 24, color: "#ffffff" },
          animation: { type: "spring" as const, delay: 30 },
        },
        {
          id: "ctx2",
          type: "text" as const,
          content: "Now: All 11 co-founders have departed",
          position: { x: 540, y: 650 },
          style: { fontSize: 28, color: "#00ff88" },
          animation: { type: "spring" as const, delay: 60 },
        },
        {
          id: "ctx3",
          type: "text" as const,
          content: "Musk: xAI 'was not built right the first time'",
          position: { x: 540, y: 850 },
          style: { fontSize: 22, color: "#aaaaaa", fontStyle: "italic" as any },
          animation: { type: "spring" as const, delay: 90 },
        },
      ],
    },
    // SCENE 4: BACKGROUND
    {
      id: "background",
      type: "step_by_step" as const,
      duration: 180,
      elements: [
        {
          id: "bg_title",
          type: "glow_text" as const,
          content: "The Bigger Picture",
          position: { x: 540, y: 280 },
          style: { fontSize: 44, color: "#00ff88", letterSpacing: "-0.03em" },
          animation: { type: "spring" as const, delay: 0 },
        },
        {
          id: "bg1",
          type: "text" as const,
          content: "xAI acquired by SpaceX (Feb 2026)",
          position: { x: 540, y: 480 },
          style: { fontSize: 26, color: "#ffffff" },
          animation: { type: "spring" as const, delay: 25 },
        },
        {
          id: "bg2",
          type: "text" as const,
          content: "Now part of SpaceX + X + xAI umbrella",
          position: { x: 540, y: 640 },
          style: { fontSize: 26, color: "#ffffff" },
          animation: { type: "spring" as const, delay: 55 },
        },
        {
          id: "bg3",
          type: "text" as const,
          content: "SpaceX reportedly planning IPO",
          position: { x: 540, y: 800 },
          style: { fontSize: 26, color: "#ff00ff" },
          animation: { type: "spring" as const, delay: 85 },
        },
      ],
    },
    // SCENE 5: SUMMARY
    {
      id: "summary",
      type: "summary" as const,
      duration: 150,
      elements: [
        {
          id: "summary_title",
          type: "glow_text" as const,
          content: "Key Takeaways",
          position: { x: 540, y: 400 },
          style: { fontSize: 48, color: "#00ff88", letterSpacing: "-0.03em" },
          animation: { type: "spring" as const, delay: 0 },
        },
        {
          id: "takeaway1",
          type: "text" as const,
          content: "• All xAI co-founders have now left",
          position: { x: 540, y: 580 },
          style: { fontSize: 24, color: "#ffffff" },
          animation: { type: "spring" as const, delay: 30 },
        },
        {
          id: "takeaway2",
          type: "text" as const,
          content: "• Company rebuilding from foundations",
          position: { x: 540, y: 720 },
          style: { fontSize: 24, color: "#ffffff" },
          animation: { type: "spring" as const, delay: 55 },
        },
        {
          id: "takeaway3",
          type: "text" as const,
          content: "• xAI now part of SpaceX empire",
          position: { x: 540, y: 860 },
          style: { fontSize: 24, color: "#ffffff" },
          animation: { type: "spring" as const, delay: 80 },
        },
        {
          id: "cta",
          type: "text" as const,
          content: "What next for xAI? 🤔",
          position: { x: 540, y: 1100 },
          style: { fontSize: 32, color: "#ff00ff" },
          animation: { type: "spring" as const, delay: 110 },
        },
      ],
    },
  ],
};

// ============================================
// RENDERER WITH IMAGE BACKGROUND
// ============================================

const XAIVideoWithImages: React.FC = () => {
  const frame = useCurrentFrame();
  const theme = xaiDSL.theme;
  const scenes = xaiDSL.scenes;
  
  const sceneDurations = scenes.map(s => s.duration);
  
  let frameOffset = 0;
  let activeSceneIndex = 0;
  
  for (let i = 0; i < sceneDurations.length; i++) {
    if (frame < frameOffset + sceneDurations[i]) {
      activeSceneIndex = i;
      break;
    }
    frameOffset += sceneDurations[i];
  }
  
  const activeScene = scenes[activeSceneIndex];
  
  // Select local image based on scene
  const getLocalImage = () => {
    // Scene 0 (intro) - show Elon
    if (activeSceneIndex === 0) return SAMPLE_IMAGES.elon || undefined;
    // Scene 1 (news) - show xAI logo (will show logo overlay)
    if (activeSceneIndex === 1) return undefined; // Use logo only
    // Scene 2 (context) - use animated gradient fallback
    if (activeSceneIndex === 2) return undefined;
    // Default - no image
    return undefined;
  };
  
  const localImage = getLocalImage();
  const showLogo = activeSceneIndex === 1; // Show xAI logo in scene 2
  
  // Fallback pattern for scenes without images
  const getFallbackPattern = () => {
    if (activeSceneIndex === 2) return "dots"; // Animated dots for context
    return "gradient";
  };
  
  const renderElement = (el: any): React.ReactNode => {
    const pos = { x: el.position.x, y: el.position.y };
    const delay = el.animation?.delay || 0;
    
    switch (el.type) {
      case "glow_text":
        return (
          <Engine.GlowText
            key={el.id}
            text={el.content}
            position={pos}
            fontSize={el.style?.fontSize || 48}
            color={el.style?.color || theme.primary}
            letterSpacing={el.style?.letterSpacing || "-0.03em"}
            glowIntensity="medium"
            delay={delay}
          />
        );
        
      case "text":
        return (
          <Engine.ElasticText
            key={el.id}
            text={el.content}
            position={pos}
            fontSize={el.style?.fontSize || 24}
            color={el.style?.color || theme.text}
            fontWeight={el.style?.fontWeight as any}
            fontStyle={el.style?.fontStyle as any}
            delay={delay}
          />
        );
        
      default:
        return null;
    }
  };
  
  // Use ImageBackground with local image, logo, or fallback pattern
  return (
    <Engine.ImageBackground
      imageUrl={localImage ? undefined : undefined}
      localImage={localImage}
      fallbackPattern={getFallbackPattern() as any}
      brightness={0.3}
      blur={2}
      showLogo={showLogo}
      logoPosition="top-right"
      logoGlow={true}
      animationDuration={sceneDurations[activeSceneIndex]}
    >
      {activeScene.elements.map(renderElement)}
    </Engine.ImageBackground>
  );
};

// ============================================
// REGISTER
// ============================================

registerRoot(() => (
  <Composition
    id="XAIVideoWithImages"
    component={XAIVideoWithImages}
    durationInFrames={890}
    fps={30}
    width={1080}
    height={1920}
  />
));
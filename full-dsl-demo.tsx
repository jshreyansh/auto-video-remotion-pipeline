import React from "react";
import { registerRoot, Composition, useCurrentFrame } from "remotion";
import { VideoDSL } from "./src/dls/schema";
import { Engine, Point, TYPOGRAPHY, SPRING_CONFIG } from "./src/components/engine";

// ============================================
// COMPLETE DSL WITH ALL SCENES (No Black Gaps)
// ============================================

const fullDSL: VideoDSL = {
  version: "1.0",
  metadata: {
    id: "full_api_demo",
    title: "What is an API?",
    style: "educational",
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
    // SCENE 1: INTRO (150 frames)
    {
      id: "intro",
      type: "intro",
      duration: 150,
      background: { type: "solid" },
      elements: [
        {
          id: "title",
          type: "glow_text",
          content: "What is an API?",
          position: { x: 540, y: 800 },
          style: { fontSize: 64, color: "#00ff88", letterSpacing: "-0.02em" },
          animation: { type: "spring", delay: 0 },
        },
        {
          id: "subtitle",
          type: "text",
          content: "A simple explanation",
          position: { x: 540, y: 950 },
          style: { fontSize: 28, color: "#ffffff" },
          animation: { type: "spring", delay: 60 },
        },
      ],
    },
    
    // SCENE 2: DEFINITION (210 frames - no gap from 150)
    {
      id: "definition",
      type: "concept_explain",
      duration: 210,
      background: { type: "solid" },
      elements: [
        {
          id: "acronym",
          type: "glow_text",
          content: "API",
          position: { x: 540, y: 600 },
          style: { fontSize: 56, color: "#00ff88", letterSpacing: "-0.02em" },
          animation: { type: "spring", delay: 0 },
        },
        {
          id: "box",
          type: "rect",
          position: { x: 540, y: 800 },
          size: { width: 450, height: 80 },
          style: { 
            background: "#1a1a2e", 
            border: { color: "#00ff88", width: 3, radius: 12 } 
          },
          animation: { type: "spring", delay: 40 },
          children: [
            {
              id: "fullform",
              type: "text",
              content: "Application Programming Interface",
              position: { x: 225, y: 40 },
              style: { fontSize: 22, color: "#ffffff" },
            },
          ],
        },
      ],
    },
    
    // SCENE 3: RESTAURANT ANALOGY (240 frames - no gap from 360)
    {
      id: "restaurant",
      type: "story",
      duration: 240,
      background: { type: "solid" },
      elements: [
        {
          id: "analogy_title",
          type: "glow_text",
          content: "Think of it like a restaurant",
          position: { x: 540, y: 200 },
          style: { fontSize: 40, color: "#ff00ff", letterSpacing: "-0.02em" },
          animation: { type: "spring", delay: 0 },
        },
        // Customer (You)
        {
          id: "customer",
          type: "circle",
          position: { x: 540, y: 500 },
          size: { width: 80 },
          style: { background: "#3498db" },
          animation: { type: "spring", delay: 15 },
        },
        {
          id: "customer_label",
          type: "text",
          content: "You",
          position: { x: 540, y: 580 },
          style: { fontSize: 22, color: "#ffffff" },
          animation: { type: "spring", delay: 25 },
        },
        // Waiter (API)
        {
          id: "waiter",
          type: "circle",
          position: { x: 540, y: 900 },
          size: { width: 80 },
          style: { background: "#f39c12" },
          animation: { type: "spring", delay: 35 },
        },
        {
          id: "waiter_label",
          type: "text",
          content: "API (Waiter)",
          position: { x: 540, y: 980 },
          style: { fontSize: 22, color: "#ffffff" },
          animation: { type: "spring", delay: 45 },
        },
        // Server (Kitchen)
        {
          id: "server",
          type: "circle",
          position: { x: 540, y: 1300 },
          size: { width: 80 },
          style: { background: "#95a5a6" },
          animation: { type: "spring", delay: 55 },
        },
        {
          id: "server_label",
          type: "text",
          content: "Server (Kitchen)",
          position: { x: 540, y: 1380 },
          style: { fontSize: 22, color: "#ffffff" },
          animation: { type: "spring", delay: 65 },
        },
        // Connector arrows
        {
          id: "arrow1",
          type: "connector",
          position: { x: 540, y: 550 },
          label: "Order",
          animation: { type: "draw", delay: 80 },
        },
        {
          id: "arrow2",
          type: "connector",
          position: { x: 540, y: 950 },
          label: "Request",
          animation: { type: "draw", delay: 100 },
        },
        {
          id: "arrow3",
          type: "connector",
          position: { x: 540, y: 1150 },
          label: "Response",
          animation: { type: "draw", delay: 120 },
        },
      ],
    },
    
    // SCENE 4: WEATHER API EXAMPLE (180 frames - no gap from 600)
    {
      id: "weather",
      type: "concept_explain",
      duration: 180,
      background: { type: "solid" },
      elements: [
        {
          id: "weather_title",
          type: "glow_text",
          content: "Real Example: Weather API",
          position: { x: 540, y: 250 },
          style: { fontSize: 36, color: "#00ff88", letterSpacing: "-0.02em" },
          animation: { type: "spring", delay: 0 },
        },
        // Request box
        {
          id: "request_box",
          type: "rect",
          position: { x: 540, y: 500 },
          size: { width: 400, height: 50 },
          style: { background: "#1e1e1e", border: { color: "#00ff88", width: 2, radius: 6 } },
          animation: { type: "spring", delay: 20 },
          children: [
            {
              id: "request_code",
              type: "text",
              content: "GET /weather?city=London",
              position: { x: 200, y: 25 },
              style: { fontSize: 18, color: "#00ff88" },
            },
          ],
        },
        // Arrow
        {
          id: "down_arrow",
          type: "connector",
          position: { x: 540, y: 550 },
          animation: { type: "draw", delay: 50 },
        },
        // Response box
        {
          id: "response_box",
          type: "rect",
          position: { x: 540, y: 680 },
          size: { width: 380, height: 50 },
          style: { background: "#1e1e1e", border: { color: "#ff00ff", width: 2, radius: 6 } },
          animation: { type: "spring", delay: 70 },
          children: [
            {
              id: "response_code",
              type: "text",
              content: '{"temp": 22, "sunny"}',
              position: { x: 190, y: 25 },
              style: { fontSize: 16, color: "#ff00ff" },
            },
          ],
        },
        // Labels
        {
          id: "request_label",
          type: "text",
          content: "Request",
          position: { x: 540, y: 420 },
          style: { fontSize: 18, color: "#00ff88" },
          animation: { type: "fade", delay: 30 },
        },
        {
          id: "response_label",
          type: "text",
          content: "Response",
          position: { x: 540, y: 760 },
          style: { fontSize: 18, color: "#ff00ff" },
          animation: { type: "fade", delay: 80 },
        },
      ],
    },
    
    // SCENE 5: COMPARISON (180 frames - no gap from 780)
    {
      id: "comparison",
      type: "comparison",
      duration: 180,
      background: { type: "solid" },
      elements: [
        {
          id: "comp_title",
          type: "glow_text",
          content: "Without API vs With API",
          position: { x: 540, y: 200 },
          style: { fontSize: 36, color: "#00ff88", letterSpacing: "-0.02em" },
          animation: { type: "spring", delay: 0 },
        },
        // Left side - Without
        {
          id: "without_title",
          type: "text",
          content: "❌ WITHOUT API",
          position: { x: 540, y: 350 },
          style: { fontSize: 24, color: "#ff4444" },
          animation: { type: "spring", delay: 20 },
        },
        {
          id: "without_list",
          type: "list",
          content: "Manual integration|Hard to maintain|Brittle & slow",
          position: { x: 540, y: 420 },
          style: { fontSize: 20 },
          animation: { type: "stagger", delay: 40, duration: 25 },
        },
        // Right side - With (delayed)
        {
          id: "with_title",
          type: "text",
          content: "✅ WITH API",
          position: { x: 540, y: 800 },
          style: { fontSize: 24, color: "#00ff88" },
          animation: { type: "spring", delay: 100 },
        },
        {
          id: "with_list",
          type: "list",
          content: "Standard interface|Easy to scale|Flexible & robust",
          position: { x: 540, y: 870 },
          style: { fontSize: 20 },
          animation: { type: "stagger", delay: 110, duration: 25 },
        },
      ],
    },
    
    // SCENE 6: SUMMARY (120 frames - no gap from 960)
    {
      id: "summary",
      type: "summary",
      duration: 120,
      background: { type: "solid" },
      elements: [
        {
          id: "summary_title",
          type: "glow_text",
          content: "What We Learned",
          position: { x: 540, y: 400 },
          style: { fontSize: 44, color: "#00ff88", letterSpacing: "-0.02em" },
          animation: { type: "spring", delay: 0 },
        },
        {
          id: "takeaways",
          type: "list",
          content: "APIs enable software to talk|They act like intermediaries|APIs power the modern internet",
          position: { x: 540, y: 600 },
          style: { fontSize: 24 },
          animation: { type: "stagger", delay: 30, duration: 35 },
        },
        {
          id: "cta",
          type: "text",
          content: "That's it! 🎉",
          position: { x: 540, y: 1400 },
          style: { fontSize: 32, color: "#ff00ff" },
          animation: { type: "spring", delay: 100 },
        },
      ],
    },
  ],
};

// ============================================
// RENDERER WITH PROPER SCENE TIMING (Zero Gaps)
// ============================================

const FullDSLVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const theme = fullDSL.theme;
  const scenes = fullDSL.scenes;
  
  // Scene durations - NO GAPS (cumulative)
  const sceneDurations = [150, 210, 240, 180, 180, 120]; // Total: 1080
  
  // Calculate which scene and local frame
  let frameOffset = 0;
  let activeSceneIndex = 0;
  let localFrame = 0;
  
  for (let i = 0; i < sceneDurations.length; i++) {
    if (frame < frameOffset + sceneDurations[i]) {
      activeSceneIndex = i;
      localFrame = frame - frameOffset;
      break;
    }
    frameOffset += sceneDurations[i];
  }
  
  const activeScene = scenes[activeSceneIndex];
  
  // Helper to render element with proper types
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
            letterSpacing={el.style?.letterSpacing || "-0.02em"}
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
            delay={delay}
          />
        );
        
      case "circle":
        return (
          <Engine.SpringCircle
            key={el.id}
            position={pos}
            radius={(el.size?.width as number) / 2 || 40}
            color={el.style?.background || theme.secondary}
            borderColor="#ffffff"
            borderWidth={3}
            delay={delay}
          />
        );
        
      case "rect":
        const rectStyle = el.style as any;
        return (
          <Engine.SpringBox
            key={el.id}
            position={pos}
            width={el.size?.width || 400}
            height={el.size?.height || 80}
            background={rectStyle?.background || "#1a1a2e"}
            borderColor={rectStyle?.border?.color || theme.primary}
            borderWidth={rectStyle?.border?.width || 2}
            borderRadius={rectStyle?.border?.radius || 8}
            delay={delay}
            autoScale={true}
          >
            {el.children?.map((child: any, i: number) => 
              <React.Fragment key={child.id || i}>
                {renderElement(child)}
              </React.Fragment>
            )}
          </Engine.SpringBox>
        );
        
      case "list":
        const items = (el.content || "").split("|");
        return (
          <Engine.StaggeredList
            key={el.id}
            items={items}
            baseDelay={delay}
            staggerFrames={el.animation?.duration || 30}
            position={pos}
            textStyle={{ fontSize: el.style?.fontSize || 24 }}
          />
        );
        
      case "connector":
        // Draw connectors between vertical positions
        if (el.label === "Order") {
          return (
            <Engine.SmartConnector
              key={el.id}
              from={{ x: 540, y: 540 }}
              to={{ x: 540, y: 860 }}
              color={theme.primary}
              startDelay={delay}
              label={el.label}
            />
          );
        } else if (el.label === "Request") {
          return (
            <Engine.SmartConnector
              key={el.id}
              from={{ x: 540, y: 940 }}
              to={{ x: 540, y: 1260 }}
              color={theme.primary}
              startDelay={delay}
              label={el.label}
            />
          );
        } else if (el.label === "Response") {
          return (
            <Engine.SmartConnector
              key={el.id}
              from={{ x: 540, y: 1260 }}
              to={{ x: 540, y: 940 }}
              color={theme.accent}
              startDelay={delay}
              label={el.label}
            />
          );
        } else {
          // Down arrow for weather
          return (
            <Engine.SmartConnector
              key={el.id}
              from={{ x: 540, y: 525 }}
              to={{ x: 540, y: 635 }}
              color={theme.primary}
              startDelay={delay}
              strokeWidth={2}
            />
          );
        }
        
      default:
        return null;
    }
  };
  
  // Global Premium Background (Phase 1 - no black screens!)
  return (
    <Engine.PremiumBackground style="full">
      {activeScene.elements.map(renderElement)}
    </Engine.PremiumBackground>
  );
};

// ============================================
// REGISTER
// ============================================

registerRoot(() => (
  <Composition
    id="FullDSL"
    component={FullDSLVideo}
    durationInFrames={1080}
    fps={30}
    width={1080}
    height={1920}
  />
));
import React from "react";
import { registerRoot, Composition, useCurrentFrame } from "remotion";
import { parsePromptToDSL } from "./src/dls/parser";
import { resolveDSLToComponents } from "./src/dls/resolver";
import { VideoDSL } from "./src/dls/schema";
import { Engine, Point } from "./src/components/engine";

// ============================================
// DEMO: AUTO-GENERATED VIDEO FROM PROMPT
// ============================================

// First, let's create a DSL manually for the demo
const demoDSL: VideoDSL = {
  version: "1.0",
  metadata: {
    id: "demo_api",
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
          style: { fontSize: 56, color: "#00ff88" },
          animation: { type: "spring", delay: 10 },
        },
        {
          id: "box",
          type: "rect",
          position: { x: 540, y: 800 },
          size: { width: 450, height: 80 },
          style: { background: "#1a1a2e", border: { color: "#00ff88", width: 3, radius: 12 } },
          animation: { type: "scale", delay: 40 },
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
          style: { fontSize: 40, color: "#ff00ff" },
          animation: { type: "spring", delay: 0 },
        },
        // Customer circle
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
          style: { fontSize: 22 },
          animation: { type: "spring", delay: 20 },
        },
        // Waiter circle
        {
          id: "waiter",
          type: "circle",
          position: { x: 540, y: 900 },
          size: { width: 80 },
          style: { background: "#f39c12" },
          animation: { type: "spring", delay: 30 },
        },
        {
          id: "waiter_label",
          type: "text",
          content: "API",
          position: { x: 540, y: 980 },
          style: { fontSize: 22 },
          animation: { type: "spring", delay: 35 },
        },
        // Server circle  
        {
          id: "server",
          type: "circle",
          position: { x: 540, y: 1300 },
          size: { width: 80 },
          style: { background: "#95a5a6" },
          animation: { type: "spring", delay: 45 },
        },
        {
          id: "server_label",
          type: "text",
          content: "Server",
          position: { x: 540, y: 1380 },
          style: { fontSize: 22 },
          animation: { type: "spring", delay: 50 },
        },
        // Arrows
        {
          id: "arrow1",
          type: "connector",
          position: { x: 540, y: 550 },
          from: "customer",
          to: "waiter",
          label: "Order",
          animation: { type: "draw", delay: 65 },
        },
        {
          id: "arrow2",
          type: "connector",
          position: { x: 540, y: 950 },
          from: "waiter",
          to: "server",
          label: "Request",
          animation: { type: "draw", delay: 90 },
        },
      ],
    },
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
          style: { fontSize: 44, color: "#00ff88" },
          animation: { type: "spring", delay: 0 },
        },
        {
          id: "takeaways",
          type: "list",
          content: "APIs enable software to talk to each other|They act like intermediaries (like a waiter)|APIs power the modern internet",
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
          animation: { type: "spring", delay: 130 },
        },
      ],
    },
  ],
};

// ============================================
// RENDERER FOR THE DEMO DSL
// ============================================

const DSLDemoVideo: React.FC = () => {
  const frame = useCurrentFrame();
  
  // Calculate which scene we're in
  const sceneDurations = [150, 210, 240, 120];
  let frameOffset = 0;
  let sceneIndex = 0;
  
  for (let i = 0; i < sceneDurations.length; i++) {
    if (frame < frameOffset + sceneDurations[i]) {
      sceneIndex = i;
      break;
    }
    frameOffset += sceneDurations[i];
  }
  
  const theme = demoDSL.theme;
  const currentScene = demoDSL.scenes[sceneIndex];
  
  const renderElement = (el: any) => {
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
            {el.children?.map((child: any) => renderElement(child))}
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
        // Simplified connector - draw from position
        return null;
        
      default:
        return null;
    }
  };
  
  return (
    <Engine.PremiumBackground style="full">
      {currentScene.elements.map(renderElement)}
    </Engine.PremiumBackground>
  );
};

// ============================================
// REGISTER COMPOSITION
// ============================================

registerRoot(() => (
  <Composition
    id="DSLDemo"
    component={DSLDemoVideo}
    durationInFrames={720}
    fps={30}
    width={1080}
    height={1920}
  />
));
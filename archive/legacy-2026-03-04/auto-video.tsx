/**
 * Dynamic Video Generator from Prompt
 * Phase 3 - Complete Automation
 * 
 * Takes any topic and generates a full video automatically
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame } from "remotion";
import { Engine, Point, TYPOGRAPHY } from "./src/components/engine";
import { parsePromptToDSL } from "./src/dls/parser";
import { VideoDSL } from "./src/dls/schema";

// ============================================
// TOPIC-BASED SCENE GENERATOR
// ============================================

function generateTopicScenes(topic: string): VideoDSL {
  const topicLower = topic.toLowerCase();
  
  // Determine topic category for content generation
  let scenes: any[] = [];
  
  // SCENE 1: INTRO (larger text)
  scenes.push({
    id: "intro",
    type: "intro",
    duration: 150,
    background: { type: "solid" },
    elements: [
      {
        id: "title",
        type: "glow_text",
        content: `What is ${topic}?`,
        position: { x: 540, y: 800 },
        style: { fontSize: 72, color: "#00ff88", letterSpacing: "-0.02em" }, // BIGGER
        animation: { type: "spring", delay: 0 },
      },
      {
        id: "subtitle",
        type: "text",
        content: "A simple explanation",
        position: { x: 540, y: 960 },
        style: { fontSize: 32, color: "#ffffff" }, // BIGGER
        animation: { type: "spring", delay: 60 },
      },
    ],
  });
  
  // SCENE 2: DEFINITION
  scenes.push({
    id: "definition",
    type: "concept_explain",
    duration: 180,
    background: { type: "solid" },
    elements: [
      {
        id: "def_title",
        type: "glow_text",
        content: `Understanding ${topic}`,
        position: { x: 540, y: 500 },
        style: { fontSize: 52, color: "#00ff88", letterSpacing: "-0.02em" }, // BIGGER
        animation: { type: "spring", delay: 0 },
      },
      {
        id: "def_box",
        type: "rect",
        position: { x: 540, y: 750 },
        size: { width: 650, height: 80 }, // WIDER for padding
        style: { background: "#1a1a2e", border: { color: "#00ff88", width: 3, radius: 12 } },
        animation: { type: "spring", delay: 40 },
        children: [
          {
            id: "def_text",
            type: "text",
            content: `${topic} is a way for systems to communicate`,
            position: { x: 325, y: 40 },
            style: { fontSize: 24, color: "#ffffff" }, // BIGGER
          },
        ],
      },
    ],
  });
  
  // SCENE 3: ANALOGY (simple story)
  const analogyItems = [
    "Imagine a real-world example",
    "Like a messenger delivering information",
    "Connecting different parts together"
  ];
  
  scenes.push({
    id: "analogy",
    type: "story",
    duration: 200,
    background: { type: "solid" },
    elements: [
      {
        id: "analogy_title",
        type: "glow_text",
        content: "Let's break it down",
        position: { x: 540, y: 250 },
        style: { fontSize: 48, color: "#ff00ff", letterSpacing: "-0.02em" }, // BIGGER
        animation: { type: "spring", delay: 0 },
      },
      {
        id: "analogy_list",
        type: "list",
        content: analogyItems.join("|"),
        position: { x: 540, y: 550 },
        style: { fontSize: 28 }, // BIGGER
        animation: { type: "stagger", delay: 30, duration: 30 },
      },
    ],
  });
  
  // SCENE 4: HOW IT WORKS
  scenes.push({
    id: "how_it_works",
    type: "step_by_step",
    duration: 180,
    background: { type: "solid" },
    elements: [
      {
        id: "how_title",
        type: "glow_text",
        content: "How it works",
        position: { x: 540, y: 250 },
        style: { fontSize: 48, color: "#00ff88", letterSpacing: "-0.02em" }, // BIGGER
        animation: { type: "spring", delay: 0 },
      },
      {
        id: "step1",
        type: "text",
        content: "1️⃣ Input - Data comes in",
        position: { x: 540, y: 450 },
        style: { fontSize: 28, color: "#ffffff" }, // BIGGER
        animation: { type: "spring", delay: 20 },
      },
      {
        id: "step2",
        type: "text",
        content: "2️⃣ Processing - Analysis happens",
        position: { x: 540, y: 650 },
        style: { fontSize: 28, color: "#ffffff" }, // BIGGER
        animation: { type: "spring", delay: 50 },
      },
      {
        id: "step3",
        type: "text",
        content: "3️⃣ Output - Result is delivered",
        position: { x: 540, y: 850 },
        style: { fontSize: 28, color: "#ffffff" }, // BIGGER
        animation: { type: "spring", delay: 80 },
      },
    ],
  });
  
  // SCENE 5: USE CASES
  const useCases = [
    "Used in apps you use daily",
    "Powers the modern internet",
    "Makes technology smarter"
  ];
  
  scenes.push({
    id: "use_cases",
    type: "comparison",
    duration: 180,
    background: { type: "solid" },
    elements: [
      {
        id: "usecases_title",
        type: "glow_text",
        content: "Why it matters",
        position: { x: 540, y: 250 },
        style: { fontSize: 44, color: "#00ff88", letterSpacing: "-0.02em" }, // BIGGER
        animation: { type: "spring", delay: 0 },
      },
      {
        id: "usecases_list",
        type: "list",
        content: useCases.join("|"),
        position: { x: 540, y: 500 },
        style: { fontSize: 26 }, // BIGGER
        animation: { type: "stagger", delay: 30, duration: 25 },
      },
    ],
  });
  
  // SCENE 6: SUMMARY
  const takeaways = [
    `${topic} enables communication between systems`,
    "It's the foundation of modern technology",
    "Understanding it helps you understand the future"
  ];
  
  scenes.push({
    id: "summary",
    type: "summary",
    duration: 150,
    background: { type: "solid" },
    elements: [
      {
        id: "summary_title",
        type: "glow_text",
        content: "Key Takeaways",
        position: { x: 540, y: 400 },
        style: { fontSize: 52, color: "#00ff88", letterSpacing: "-0.02em" }, // BIGGER
        animation: { type: "spring", delay: 0 },
      },
      {
        id: "takeaways",
        type: "list",
        content: takeaways.join("|"),
        position: { x: 540, y: 650 },
        style: { fontSize: 26 }, // BIGGER
        animation: { type: "stagger", delay: 30, duration: 30 },
      },
      {
        id: "cta",
        type: "text",
        content: "That's it! 🎉",
        position: { x: 540, y: 1200 },
        style: { fontSize: 36, color: "#ff00ff" }, // BIGGER
        animation: { type: "spring", delay: 120 },
      },
    ],
  });
  
  return {
    version: "1.0",
    metadata: {
      id: `auto_${topic.replace(/\s+/g, "_").toLowerCase()}`,
      title: `What is ${topic}?`,
      style: "educational",
      resolution: { width: 1080, height: 1920 },
      fps: 30,
      duration: 1040,
    },
    theme: {
      background: "#0a0a0a",
      text: "#ffffff",
      primary: "#00ff88",
      accent: "#ff00ff",
      secondary: "#3498db",
    },
    scenes,
  };
}

// ============================================
// MAIN VIDEO COMPONENT
// ============================================

interface VideoGeneratorProps {
  topic: string;
}

const AutoVideo: React.FC<VideoGeneratorProps> = ({ topic }) => {
  const frame = useCurrentFrame();
  
  // Generate DSL for the topic
  const dsl = generateTopicScenes(topic);
  const theme = dsl.theme;
  const scenes = dsl.scenes;
  
  // Scene durations (no gaps)
  const sceneDurations = scenes.map(s => s.duration);
  
  // Find active scene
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
  
  // Render element helper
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
        
      case "rect":
        const rectStyle = el.style as any;
        return (
          <Engine.SpringBox
            key={el.id}
            position={pos}
            width={el.size?.width || 500}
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
            textStyle={{ 
              fontSize: el.style?.fontSize || 24,
              color: theme.text,
            }}
          />
        );
        
      default:
        return null;
    }
  };
  
  // PremiumBackground with particles - covers entire video
  return (
    <Engine.PremiumBackground style="full" enableParticles={true}>
      {activeScene.elements.map(renderElement)}
    </Engine.PremiumBackground>
  );
};

// ============================================
// GENERATE VIDEO FOR ANY TOPIC
// ============================================

export function createVideo(topic: string): React.FC {
  return () => <AutoVideo topic={topic} />;
}

// ============================================
// CLI MODE - Generate from command line (Basic version)
// ============================================

// Register with a default topic - for demo purposes
registerRoot(() => (
  <Composition
    id="AutoVideo"
    component={AutoVideo}
    durationInFrames={1040}
    fps={30}
    width={1080}
    height={1920}
    defaultProps={{ topic: "Cloud Computing" }}
  />
));
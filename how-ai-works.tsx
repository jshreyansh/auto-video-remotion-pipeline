import React from "react";
import { registerRoot, Composition, useCurrentFrame } from "remotion";
import { VideoDSL } from "./src/dls/schema";
import { Engine, Point, TYPOGRAPHY } from "./src/components/engine";

// ============================================
// HOW AI WORKS - COMPLETE VIDEO DSL
// ============================================

const aiDSL: VideoDSL = {
  version: "1.0",
  metadata: {
    id: "how_ai_works",
    title: "How AI Works",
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
          content: "How Does AI Work?",
          position: { x: 540, y: 800 },
          style: { fontSize: 58, color: "#00ff88", letterSpacing: "-0.02em" },
          animation: { type: "spring", delay: 0 },
        },
        {
          id: "subtitle",
          type: "text",
          content: "Breaking down the magic",
          position: { x: 540, y: 950 },
          style: { fontSize: 28, color: "#ffffff" },
          animation: { type: "spring", delay: 60 },
        },
      ],
    },
    
    // SCENE 2: WHAT IS AI (210 frames)
    {
      id: "what_is_ai",
      type: "concept_explain",
      duration: 210,
      background: { type: "solid" },
      elements: [
        {
          id: "ai_title",
          type: "glow_text",
          content: "AI = Artificial Intelligence",
          position: { x: 540, y: 500 },
          style: { fontSize: 42, color: "#00ff88", letterSpacing: "-0.02em" },
          animation: { type: "spring", delay: 0 },
        },
        {
          id: "box1",
          type: "rect",
          position: { x: 540, y: 700 },
          size: { width: 500, height: 70 },
          style: { background: "#1a1a2e", border: { color: "#00ff88", width: 3, radius: 12 } },
          animation: { type: "spring", delay: 40 },
          children: [
            {
              id: "def1",
              type: "text",
              content: "Machines that simulate human intelligence",
              position: { x: 250, y: 35 },
              style: { fontSize: 20, color: "#ffffff" },
            },
          ],
        },
        {
          id: "box2",
          type: "rect",
          position: { x: 540, y: 850 },
          size: { width: 500, height: 70 },
          style: { background: "#1a1a2e", border: { color: "#ff00ff", width: 3, radius: 12 } },
          animation: { type: "spring", delay: 80 },
          children: [
            {
              id: "def2",
              type: "text",
              content: "Learns from data to make decisions",
              position: { x: 250, y: 35 },
              style: { fontSize: 20, color: "#ffffff" },
            },
          ],
        },
      ],
    },
    
    // SCENE 3: THE BIG PICTURE (240 frames)
    {
      id: "big_picture",
      type: "story",
      duration: 240,
      background: { type: "solid" },
      elements: [
        {
          id: "section_title",
          type: "glow_text",
          content: "The AI Pipeline",
          position: { x: 540, y: 200 },
          style: { fontSize: 40, color: "#ff00ff", letterSpacing: "-0.02em" },
          animation: { type: "spring", delay: 0 },
        },
        // Input (Data)
        {
          id: "data_circle",
          type: "circle",
          position: { x: 540, y: 450 },
          size: { width: 100 },
          style: { background: "#3498db" },
          animation: { type: "spring", delay: 20 },
        },
        {
          id: "data_label",
          type: "text",
          content: "DATA",
          position: { x: 540, y: 530 },
          style: { fontSize: 20, color: "#3498db" },
          animation: { type: "spring", delay: 30 },
        },
        // Arrow 1
        {
          id: "arrow1",
          type: "connector",
          position: { x: 540, y: 550 },
          label: "feeds",
          animation: { type: "draw", delay: 50 },
        },
        // Processing (Model)
        {
          id: "model_circle",
          type: "circle",
          position: { x: 540, y: 750 },
          size: { width: 120 },
          style: { background: "#f39c12" },
          animation: { type: "spring", delay: 40 },
        },
        {
          id: "model_label",
          type: "text",
          content: "MODEL",
          position: { x: 540, y: 840 },
          style: { fontSize: 20, color: "#f39c12" },
          animation: { type: "spring", delay: 50 },
        },
        {
          id: "model_sub",
          type: "text",
          content: "(Neural Network)",
          position: { x: 540, y: 870 },
          style: { fontSize: 16, color: "#aaaaaa" },
          animation: { type: "spring", delay: 60 },
        },
        // Arrow 2
        {
          id: "arrow2",
          type: "connector",
          position: { x: 540, y: 900 },
          label: "produces",
          animation: { type: "draw", delay: 80 },
        },
        // Output (Prediction)
        {
          id: "output_circle",
          type: "circle",
          position: { x: 540, y: 1100 },
          size: { width: 100 },
          style: { background: "#00ff88" },
          animation: { type: "spring", delay: 60 },
        },
        {
          id: "output_label",
          type: "text",
          content: "OUTPUT",
          position: { x: 540, y: 1180 },
          style: { fontSize: 20, color: "#00ff88" },
          animation: { type: "spring", delay: 70 },
        },
        {
          id: "output_sub",
          type: "text",
          content: "(Prediction/Decision)",
          position: { x: 540, y: 1210 },
          style: { fontSize: 16, color: "#aaaaaa" },
          animation: { type: "spring", delay: 80 },
        },
      ],
    },
    
    // SCENE 4: NEURAL NETWORK ANALOGY (180 frames)
    {
      id: "neural_network",
      type: "concept_explain",
      duration: 180,
      background: { type: "solid" },
      elements: [
        {
          id: "nn_title",
          type: "glow_text",
          content: "Like a Brain",
          position: { x: 540, y: 250 },
          style: { fontSize: 44, color: "#00ff88", letterSpacing: "-0.02em" },
          animation: { type: "spring", delay: 0 },
        },
        // Input neurons
        {
          id: "input_label",
          type: "text",
          content: "Input Layer",
          position: { x: 540, y: 400 },
          style: { fontSize: 18, color: "#3498db" },
          animation: { type: "spring", delay: 20 },
        },
        {
          id: "input_neurons",
          type: "list",
          content: "Images|Text|Audio|Sensors",
          position: { x: 540, y: 460 },
          style: { fontSize: 18 },
          animation: { type: "stagger", delay: 30, duration: 15 },
        },
        // Middle (hidden)
        {
          id: "hidden_label",
          type: "text",
          content: "Hidden Layer (The Magic)",
          position: { x: 540, y: 650 },
          style: { fontSize: 18, color: "#f39c12" },
          animation: { type: "spring", delay: 60 },
        },
        {
          id: "hidden_desc",
          type: "text",
          content: "Finds patterns in the data",
          position: { x: 540, y: 700 },
          style: { fontSize: 20, color: "#ffffff" },
          animation: { type: "spring", delay: 80 },
        },
        // Output
        {
          id: "output_label",
          type: "text",
          content: "Output Layer",
          position: { x: 540, y: 900 },
          style: { fontSize: 18, color: "#00ff88" },
          animation: { type: "spring", delay: 100 },
        },
        {
          id: "output_result",
          type: "list",
          content: "Cat or Dog?|Spam or Not?|Translate!",
          position: { x: 540, y: 960 },
          style: { fontSize: 18 },
          animation: { type: "stagger", delay: 110, duration: 15 },
        },
      ],
    },
    
    // SCENE 5: TRAINING (180 frames)
    {
      id: "training",
      type: "step_by_step",
      duration: 180,
      background: { type: "solid" },
      elements: [
        {
          id: "train_title",
          type: "glow_text",
          content: "How AI Learns",
          position: { x: 540, y: 200 },
          style: { fontSize: 40, color: "#ff00ff", letterSpacing: "-0.02em" },
          animation: { type: "spring", delay: 0 },
        },
        // Step 1
        {
          id: "step1",
          type: "text",
          content: "1️⃣ Collect Data",
          position: { x: 540, y: 380 },
          style: { fontSize: 24, color: "#ffffff" },
          animation: { type: "spring", delay: 20 },
        },
        {
          id: "step1_desc",
          type: "text",
          content: "Millions of photos, texts, or sounds",
          position: { x: 540, y: 430 },
          style: { fontSize: 18, color: "#aaaaaa" },
          animation: { type: "spring", delay: 30 },
        },
        // Step 2
        {
          id: "step2",
          type: "text",
          content: "2️⃣ Train the Model",
          position: { x: 540, y: 580 },
          style: { fontSize: 24, color: "#ffffff" },
          animation: { type: "spring", delay: 50 },
        },
        {
          id: "step2_desc",
          type: "text",
          content: "Find patterns in the data",
          position: { x: 540, y: 630 },
          style: { fontSize: 18, color: "#aaaaaa" },
          animation: { type: "spring", delay: 60 },
        },
        // Step 3
        {
          id: "step3",
          type: "text",
          content: "3️⃣ Make Predictions",
          position: { x: 540, y: 780 },
          style: { fontSize: 24, color: "#ffffff" },
          animation: { type: "spring", delay: 80 },
        },
        {
          id: "step3_desc",
          type: "text",
          content: "Apply learning to NEW data",
          position: { x: 540, y: 830 },
          style: { fontSize: 18, color: "#aaaaaa" },
          animation: { type: "spring", delay: 90 },
        },
      ],
    },
    
    // SCENE 6: REAL EXAMPLES (180 frames)
    {
      id: "examples",
      type: "comparison",
      duration: 180,
      background: { type: "solid" },
      elements: [
        {
          id: "ex_title",
          type: "glow_text",
          content: "AI in Action",
          position: { x: 540, y: 200 },
          style: { fontSize: 36, color: "#00ff88", letterSpacing: "-0.02em" },
          animation: { type: "spring", delay: 0 },
        },
        // Left side
        {
          id: "ex1",
          type: "text",
          content: "🤖 ChatGPT",
          position: { x: 540, y: 380 },
          style: { fontSize: 22, color: "#3498db" },
          animation: { type: "spring", delay: 20 },
        },
        {
          id: "ex1_desc",
          type: "text",
          content: "Understands & generates text",
          position: { x: 540, y: 420 },
          style: { fontSize: 16, color: "#aaaaaa" },
          animation: { type: "spring", delay: 30 },
        },
        // Middle
        {
          id: "ex2",
          type: "text",
          content: "🚗 Self-Driving Cars",
          position: { x: 540, y: 600 },
          style: { fontSize: 22, color: "#f39c12" },
          animation: { type: "spring", delay: 50 },
        },
        {
          id: "ex2_desc",
          type: "text",
          content: "Sees roads & makes decisions",
          position: { x: 540, y: 640 },
          style: { fontSize: 16, color: "#aaaaaa" },
          animation: { type: "spring", delay: 60 },
        },
        // Right side  
        {
          id: "ex3",
          type: "text",
          content: "🎨 DALL-E / Midjourney",
          position: { x: 540, y: 820 },
          style: { fontSize: 22, color: "#ff00ff" },
          animation: { type: "spring", delay: 80 },
        },
        {
          id: "ex3_desc",
          type: "text",
          content: "Creates images from text",
          position: { x: 540, y: 860 },
          style: { fontSize: 16, color: "#aaaaaa" },
          animation: { type: "spring", delay: 90 },
        },
      ],
    },
    
    // SCENE 7: SUMMARY (120 frames)
    {
      id: "summary",
      type: "summary",
      duration: 120,
      background: { type: "solid" },
      elements: [
        {
          id: "summary_title",
          type: "glow_text",
          content: "Key Takeaways",
          position: { x: 540, y: 350 },
          style: { fontSize: 44, color: "#00ff88", letterSpacing: "-0.02em" },
          animation: { type: "spring", delay: 0 },
        },
        {
          id: "takeaways",
          type: "list",
          content: "AI learns from large amounts of data|Neural networks find patterns|It gets better with more training|AI is everywhere around us",
          position: { x: 540, y: 550 },
          style: { fontSize: 22 },
          animation: { type: "stagger", delay: 30, duration: 25 },
        },
        {
          id: "cta",
          type: "text",
          content: "The future is here! 🚀",
          position: { x: 540, y: 1100 },
          style: { fontSize: 32, color: "#ff00ff" },
          animation: { type: "spring", delay: 100 },
        },
      ],
    },
  ],
};

// ============================================
// RENDERER
// ============================================

const AIVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const theme = aiDSL.theme;
  const scenes = aiDSL.scenes;
  
  // Scene durations - NO GAPS
  const sceneDurations = [150, 210, 240, 180, 180, 180, 120]; // Total: 1260
  
  // Calculate which scene and local frame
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
        // Handle different connector positions
        if (pos.y < 600) {
          // First arrow - data to model
          return (
            <Engine.SmartConnector
              key={el.id}
              from={{ x: 540, y: 490 }}
              to={{ x: 540, y: 690 }}
              color={theme.primary}
              startDelay={delay}
              label={el.label}
            />
          );
        } else if (pos.y < 800) {
          // Second arrow - model to output  
          return (
            <Engine.SmartConnector
              key={el.id}
              from={{ x: 540, y: 810 }}
              to={{ x: 540, y: 1050 }}
              color={theme.accent}
              startDelay={delay}
              label={el.label}
            />
          );
        } else {
          // Vertical arrow for other scenes
          return (
            <Engine.SmartConnector
              key={el.id}
              from={{ x: 540, y: pos.y - 50 }}
              to={{ x: 540, y: pos.y + 50 }}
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
    id="HowAIWorks"
    component={AIVideo}
    durationInFrames={1260}
    fps={30}
    width={1080}
    height={1920}
  />
));
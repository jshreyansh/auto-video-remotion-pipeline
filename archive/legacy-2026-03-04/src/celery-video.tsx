/**
 * Celery & Workers How It Works (v3.3)
 * 
 * Audio: 33.28s = 998 frames (matched)
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, AbsoluteFill } from "remotion";
import { Engine } from "./components/engine";

// ============================================
// SLIDE CONFIGURATION
// ============================================

// Total: ~33.3 seconds = 998 frames (matched to audio)
const SLIDE_FRAMES = [130, 150, 150, 150, 150, 148, 120]; // 998 frames = 33.3s

const SLIDES = [
  {
    title: "Workers & Celery in Python",
    subtitle: "Understanding distributed task queues",
    color: "#4CAF50",
    visualType: "CONCEPT",
    visualData: { icon: "⚙️", concept: "Task Queue" },
    bgImage: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800"
  },
  {
    title: "What is Celery?",
    subtitle: "A distributed task queue that runs tasks asynchronously in the background, without blocking your main application",
    color: "#2196F3",
    visualType: "CONCEPT",
    visualData: { icon: "📬", concept: "Async Tasks" },
    bgImage: "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?w=800"
  },
  {
    title: "Message Broker",
    subtitle: "Celery uses Redis or RabbitMQ to pass messages between your app and workers",
    color: "#FF9800",
    visualType: "FLOW",
    visualData: {
      input: "Your App",
      processName: "Redis/RabbitMQ",
      output: "Task Message"
    },
    bgImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800"
  },
  {
    title: "Workers",
    subtitle: "Workers are separate processes that pick up tasks from the queue and execute them",
    color: "#9C27B0",
    visualType: "PROCESS",
    visualData: {
      steps: [
        "📥 Pick up task",
        "⚡ Execute it",
        "✅ Return result",
        "🔔 Notify done"
      ]
    },
    bgImage: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800"
  },
  {
    title: "Task Execution Flow",
    subtitle: "Your app sends a task, the broker stores it, a worker picks it up and runs it",
    color: "#E91E63",
    visualType: "PROCESS",
    visualData: {
      steps: [
        "📤 app.send_task()",
        "💾 Broker queues",
        "👷 Worker picks up",
        "🚀 Executes async"
      ]
    },
    bgImage: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800"
  },
  {
    title: "Use Cases",
    subtitle: "Perfect for sending emails, processing images, data exports, and notifications",
    color: "#00BCD4",
    visualType: "CLUSTER",
    visualData: {
      items: [
        { icon: "📧", label: "Send Email" },
        { icon: "🖼️", label: "Image Process" },
        { icon: "📊", label: "Data Export" },
        { icon: "🔔", label: "Notifications" }
      ],
      columns: 2
    },
    bgImage: "https://images.unsplash.com/photo-1571171637578-41bc2dd41cd4?w=800"
  },
  {
    title: "Why Celery?",
    subtitle: "Scale your app, handle heavy tasks, and keep your API fast and responsive",
    color: "#8BC34A",
    visualType: "CONCEPT",
    visualData: { icon: "🚀", concept: "Scale & Speed" },
    bgImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800"
  }
];

const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0);

// ============================================
// COMPONENTS
// ============================================

const ImageBackground = ({ localImage, fallbackPattern = "gradient", brightness = 0.3, children }) => {
  const isRemoteUrl = localImage && (localImage.startsWith('http://') || localImage.startsWith('https://'));
  
  return (
    <AbsoluteFill>
      {isRemoteUrl ? (
        <div style={{
          width: "100%",
          height: "100%",
          backgroundImage: `url(${localImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: `brightness(${brightness})`,
        }} />
      ) : (
        <div style={{
          width: "100%",
          height: "100%",
          background: fallbackPattern === "gradient" 
            ? `linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)`
            : "#0a0a0a",
        }} />
      )}
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        background: "rgba(0,0,0,0.6)",
      }} />
      {children}
    </AbsoluteFill>
  );
};

const GlassCard = ({ children, glowColor = "#00ff88" }) => (
  <div style={{
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(20px)",
    borderRadius: 24,
    border: `1px solid ${glowColor}40`,
    boxShadow: `0 0 60px ${glowColor}20`,
    padding: 40,
  }}>
    {children}
  </div>
);

const GlowProgressBar = ({ progress }) => (
  <div style={{ height: 8, background: "rgba(255,255,255,0.1)", borderRadius: 4, overflow: "hidden" }}>
    <div style={{ width: `${progress}%`, height: "100%", background: `linear-gradient(90deg, #00ff88, #00cc66)`, boxShadow: "0 0 20px #00ff88", borderRadius: 4 }} />
  </div>
);

// ============================================
// VISUAL RENDERER
// ============================================

const RenderVisual = ({ slideIndex, slide }) => {
  const { visualType, visualData, color } = slide;
  const baseDelay = 10;

  switch (visualType) {
    case "CONCEPT":
      return (
        <Engine.ConceptBox
          concept={visualData.concept || "Concept"}
          icon={visualData.icon || "💡"}
          description={visualData.description}
          position={{ x: 500, y: 480 }}
          color={color}
          startDelay={baseDelay}
        />
      );

    case "PROCESS":
      return (
        <Engine.ProcessSteps
          steps={visualData.steps || ["Step 1", "Step 2", "Step 3"]}
          position={{ x: 500, y: 480 }}
          color={color}
          startDelay={baseDelay}
        />
      );

    case "FLOW":
      return (
        <Engine.DataFlow
          input={visualData.input || "Input"}
          output={visualData.output || "Output"}
          processName={visualData.processName || "Process"}
          position={{ x: 500, y: 480 }}
          color={color}
          startDelay={baseDelay}
        />
      );

    case "CLUSTER":
      return (
        <Engine.IconCluster
          items={visualData.items || [{ icon: "📦", label: "Item" }]}
          position={{ x: 500, y: 480 }}
          color={color}
          startDelay={baseDelay}
          columns={visualData.columns || 3}
        />
      );

    default:
      return (
        <div style={{ fontSize: 100, opacity: 0.8 }}>
          {visualData?.icon || "📺"}
        </div>
      );
  }
};

// ============================================
// MAIN COMPONENT
// ============================================

const CeleryVideo = () => {
  const frame = useCurrentFrame();
  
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
  
  const titleOpacity = Math.min(1, slideLocalFrame / 30);
  const subOpacity = Math.min(1, (slideLocalFrame - 15) / 25);
  const subOut = Math.max(0, 1 - (slideLocalFrame - (slideDuration - 20)) / 20);
  
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      <ImageBackground 
        localImage={currentSlide.bgImage}
        fallbackPattern="gradient"
        brightness={0.3}
      >
        <div style={{
          position: "absolute",
          top: 0, left: 0, right: 0, bottom: 0,
          background: `radial-gradient(circle at 50% 30%, ${currentSlide.color}20 0%, transparent 50%)`,
        }} />
      </ImageBackground>
      
      <div style={{ position: "absolute", top: 30, right: 80, fontSize: 20, color: "rgba(255,255,255,0.5)", zIndex: 20 }}>
        {currentSlideIndex + 1}/{SLIDES.length}
      </div>
      
      {/* Title - AT TOP */}
      <div style={{
        position: "absolute",
        top: 40,
        left: "50%",
        transform: "translateX(-50%)",
        width: 1000,
        height: 800,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        paddingTop: 20,
        zIndex: 5,
      }}>
        <div style={{ marginBottom: 60 }}>
          <GlassCard glowColor={currentSlide.color}>
            <h1 style={{
              color: currentSlide.color,
              fontSize: 48,
              fontWeight: "bold",
              fontFamily: "Arial",
              textAlign: "center",
              margin: 0,
              lineHeight: 1.2,
              opacity: titleOpacity,
            }}>
              {currentSlide.title}
            </h1>
          </GlassCard>
        </div>
        
        {/* Visual - IN MIDDLE */}
        <div style={{
          position: "absolute",
          top: 560,
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: 1000,
          height: 600,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
          <RenderVisual slideIndex={currentSlideIndex} slide={currentSlide} />
        </div>
      </div>
      
      {/* Subtitle - AT BOTTOM */}
      <div style={{ 
        position: "absolute", 
        bottom: 120, 
        left: "50%", 
        transform: "translateX(-50%)", 
        opacity: subOpacity * subOut, 
        zIndex: 30,
        maxWidth: 900,
      }}>
        <GlassCard>
          <span style={{ fontSize: 32, color: "#fff", textAlign: "center", lineHeight: 1.4, display: "block" }}>
            {currentSlide.subtitle}
          </span>
        </GlassCard>
      </div>
      
      {/* Progress Bar */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 30 }}>
        <GlowProgressBar progress={(frame / TOTAL_FRAMES) * 100} />
      </div>
    </AbsoluteFill>
  );
};

// ============================================
// EXPORT
// ============================================

export const CeleryVideoComposition = () => (
  <Composition
    id="CeleryVideo"
    durationInFrames={TOTAL_FRAMES}
    fps={30}
    width={1080}
    height={1920}
    component={CeleryVideo}
  />
);

registerRoot(CeleryVideoComposition);

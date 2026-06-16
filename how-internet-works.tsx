/**
 * How Internet Works - ContentForge v3.3
 * Testing audio sync and background images
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, interpolate, AbsoluteFill } from "remotion";

// Content with subtitles
const SLIDES = [
  { 
    title: "HOW INTERNET WORKS", 
    subtitle: "The internet. The invisible infrastructure connecting billions of devices worldwide.",
    color: "#00ff88",
    visualType: "CONCEPT",
    visualData: { icon: "🌐", concept: "Global Network" },
    bgImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800"
  },
  { 
    title: "CLIENT & SERVER", 
    subtitle: "Your device is the client. Websites are servers. Request and response.",
    color: "#3498db",
    visualType: "COMPARISON",
    visualData: { left: "Client (You)", right: "Server (Website)", leftVal: "Request", rightVal: "Response" },
    bgImage: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800"
  },
  { 
    title: "IP ADDRESS", 
    subtitle: "Every device has a unique IP address. Like a postal address for computers.",
    color: "#9b59b6",
    visualType: "CONCEPT",
    visualData: { icon: "📍", concept: "IP Address" },
    bgImage: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800"
  },
  { 
    title: "DNS", 
    subtitle: "DNS translates domain names like google.com into IP addresses.",
    color: "#e74c3c",
    visualType: "PROCESS",
    visualData: { steps: ["Type URL", "DNS Lookup", "Get IP", "Connect"] },
    bgImage: "https://images.unsplash.com/photo-1563206767-5b1d97289374?w=800"
  },
  { 
    title: "ROUTERS & PACKETS", 
    subtitle: "Data is broken into packets. Routers guide them across the network.",
    color: "#f39c12",
    visualType: "FLOW",
    visualData: { input: "Data", process: "Routers", output: "Destination" },
    bgImage: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800"
  },
  { 
    title: "PROTOCOLS", 
    subtitle: "TCP/IP, HTTP, HTTPS. Rules that govern how data travels.",
    color: "#1abc9c",
    visualType: "TIMELINE",
    visualData: { phases: ["TCP/IP", "HTTP", "HTTPS", "TLS/SSL"] },
    bgImage: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800"
  },
  { 
    title: "UNDSEA CABLES", 
    subtitle: "95% of international data flows through undersea fiber optic cables.",
    color: "#00cec9",
    visualType: "CONCEPT",
    visualData: { icon: "海底", concept: "Undersea Cables" },
    bgImage: "https://images.unsplash.com/photo-1551244072-5d12893278ab?w=800"
  },
  { 
    title: "THE CLOUD", 
    subtitle: "Cloud computing stores your data on servers around the world.",
    color: "#6c5ce7",
    visualType: "CLUSTER",
    visualData: { icons: ["☁️", "🖥️", "💾", "🌍"] },
    bgImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800"
  },
];

// Audio is 33.2s = 996 frames - adjusted to match
const SLIDE_FRAMES = [100, 130, 150, 150, 140, 130, 110, 90];
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0);

// Engine Components
const GlassCard = ({ children, glowColor = "#00ff88", style = {} }) => (
  <div style={{
    background: "rgba(255,255,255,0.08)",
    backdropFilter: "blur(20px)",
    borderRadius: 24,
    border: `1px solid ${glowColor}40`,
    boxShadow: `0 0 60px ${glowColor}20`,
    padding: 40,
    ...style,
  }}>
    {children}
  </div>
);

const GlowProgressBar = ({ progress }) => (
  <div style={{ height: 8, background: "rgba(255,255,255,0.1)", borderRadius: 4, overflow: "hidden" }}>
    <div style={{ width: `${progress}%`, height: "100%", background: "linear-gradient(90deg, #00ff88, #00cc66)", boxShadow: "0 0 20px #00ff88", borderRadius: 4 }} />
  </div>
);

// Visual Components
const ConceptBox = ({ icon, concept, color, progress }) => {
  const scale = interpolate(progress, [0, 0.5, 1], [0.8, 1.05, 1]);
  const opacity = interpolate(progress, [0, 0.3], [0, 1]);
  
  return (
    <div style={{
      position: "absolute",
      left: 500,
      top: 560,
      transform: `translate(-50%, -50%) scale(${scale})`,
      opacity,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 20,
    }}>
      <div style={{ fontSize: 120 }}>{icon}</div>
      <GlassCard glowColor={color}>
        <span style={{ fontSize: 36, color: "#fff", fontWeight: 600 }}>{concept}</span>
      </GlassCard>
    </div>
  );
};

const ComparisonBox = ({ left, right, leftVal, rightVal, color, progress }) => {
  const opacity = interpolate(progress, [0, 0.5], [0, 1]);
  
  return (
    <div style={{
      position: "absolute",
      left: 500,
      top: 560,
      transform: `translate(-50%, -50%)`,
      opacity,
      display: "flex",
      gap: 60,
      alignItems: "center",
    }}>
      <GlassCard glowColor="#3498db">
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 28, color: "#fff", marginBottom: 10 }}>{left}</div>
          <div style={{ fontSize: 48, color: "#3498db", fontWeight: "bold" }}>{leftVal}</div>
        </div>
      </GlassCard>
      <div style={{ fontSize: 40, color: "#fff" }}>vs</div>
      <GlassCard glowColor="#e74c3c">
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 28, color: "#fff", marginBottom: 10 }}>{right}</div>
          <div style={{ fontSize: 48, color: "#e74c3c", fontWeight: "bold" }}>{rightVal}</div>
        </div>
      </GlassCard>
    </div>
  );
};

const ProcessSteps = ({ steps, color, progress }) => {
  const opacity = interpolate(progress, [0, 0.5], [0, 1]);
  
  return (
    <div style={{
      position: "absolute",
      left: 500,
      top: 560,
      transform: `translate(-50%, -50%)`,
      opacity,
      display: "flex",
      gap: 30,
    }}>
      {steps.map((step, i) => (
        <GlassCard key={i} glowColor={color} style={{ padding: 30 }}>
          <span style={{ fontSize: 28, color: "#fff", whiteSpace: "nowrap" }}>{step}</span>
        </GlassCard>
      ))}
    </div>
  );
};

const DataFlow = ({ input, process, output, color, progress }) => {
  const opacity = interpolate(progress, [0, 0.5], [0, 1]);
  
  return (
    <div style={{
      position: "absolute",
      left: 500,
      top: 560,
      transform: `translate(-50%, -50%)`,
      opacity,
      display: "flex",
      alignItems: "center",
      gap: 20,
    }}>
      <GlassCard glowColor={color} style={{ padding: 30 }}>
        <span style={{ fontSize: 24, color: "#fff" }}>{input}</span>
      </GlassCard>
      <div style={{ fontSize: 30, color: "#fff" }}>→</div>
      <GlassCard glowColor={color} style={{ padding: 30 }}>
        <span style={{ fontSize: 24, color: "#fff" }}>{process}</span>
      </GlassCard>
      <div style={{ fontSize: 30, color: "#fff" }}>→</div>
      <GlassCard glowColor="#00ff88" style={{ padding: 30 }}>
        <span style={{ fontSize: 24, color: "#fff" }}>{output}</span>
      </GlassCard>
    </div>
  );
};

const Timeline = ({ phases, color, progress }) => {
  const opacity = interpolate(progress, [0, 0.5], [0, 1]);
  
  return (
    <div style={{
      position: "absolute",
      left: 500,
      top: 560,
      transform: `translate(-50%, -50%)`,
      opacity,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 15,
    }}>
      {phases.map((phase, i) => (
        <GlassCard key={i} glowColor={color} style={{ padding: 20, minWidth: 200 }}>
          <span style={{ fontSize: 28, color: "#fff" }}>{phase}</span>
        </GlassCard>
      ))}
    </div>
  );
};

const IconCluster = ({ icons, color, progress }) => {
  const opacity = interpolate(progress, [0, 0.5], [0, 1]);
  
  return (
    <div style={{
      position: "absolute",
      left: 500,
      top: 560,
      transform: `translate(-50%, -50%)`,
      opacity,
      display: "flex",
      gap: 40,
    }}>
      {icons.map((icon, i) => (
        <div key={i} style={{ fontSize: 80 }}>{icon}</div>
      ))}
    </div>
  );
};

// Render Visual based on type
const RenderVisual = ({ type, data, color, progress }) => {
  switch (type) {
    case "CONCEPT":
      return <ConceptBox icon={data.icon} concept={data.concept} color={color} progress={progress} />;
    case "COMPARISON":
      return <ComparisonBox left={data.left} right={data.right} leftVal={data.leftVal} rightVal={data.rightVal} color={color} progress={progress} />;
    case "PROCESS":
      return <ProcessSteps steps={data.steps} color={color} progress={progress} />;
    case "FLOW":
      return <DataFlow input={data.input} process={data.process} output={data.output} color={color} progress={progress} />;
    case "TIMELINE":
      return <Timeline phases={data.phases} color={color} progress={progress} />;
    case "CLUSTER":
      return <IconCluster icons={data.icons} color={color} progress={progress} />;
    default:
      return null;
  }
};

// Image Background Component
const ImageBackground = ({ imageUrl, children, brightness = 0.3 }) => {
  const frame = useCurrentFrame();
  
  // Ken Burns effect
  const scale = interpolate(frame, [0, 900], [1.0, 1.15], { extrapolateRight: "clamp" });
  
  return (
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, overflow: "hidden" }}>
      {imageUrl && (
        <div style={{
          position: "absolute",
          top: -20, left: -20, right: -20, bottom: -20,
          backgroundImage: `url(${imageUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          transform: `scale(${scale})`,
          filter: `brightness(${brightness})`,
          opacity: 0.6,
        }} />
      )}
      {children}
    </div>
  );
};

const InternetVideo = () => {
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
  const progress = Math.min(1, slideLocalFrame / 60);
  const titleOpacity = Math.min(1, slideLocalFrame / 25);
  const subOpacity = Math.min(1, (slideLocalFrame - 20) / 30);
  const subOut = Math.max(0, 1 - (slideLocalFrame - (slideDuration - 25)) / 25);
  
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      {/* Background Image */}
      <ImageBackground imageUrl={currentSlide.bgImage} brightness={0.4}>
        {/* Grid overlay */}
        <div style={{
          position: "absolute",
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }} />
      </ImageBackground>
      
      {/* Slide counter */}
      <div style={{ position: "absolute", top: 30, right: 80, fontSize: 20, color: "rgba(255,255,255,0.5)", zIndex: 20 }}>
        {currentSlideIndex + 1}/{SLIDES.length}
      </div>
      
      {/* Ambient background color */}
      <div style={{
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        background: `radial-gradient(circle at 50% 30%, ${currentSlide.color}20 0%, transparent 60%)`,
      }} />
      
      {/* Main content container */}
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
        {/* Title at top */}
        <div style={{ marginBottom: 60, opacity: titleOpacity }}>
          <GlassCard glowColor={currentSlide.color}>
            <h1 style={{
              color: currentSlide.color,
              fontSize: 56,
              fontWeight: "bold",
              fontFamily: "Arial, sans-serif",
              textAlign: "center",
              margin: 0,
              lineHeight: 1.2,
              textShadow: `0 0 40px ${currentSlide.color}40`,
            }}>
              {currentSlide.title}
            </h1>
          </GlassCard>
        </div>
        
        {/* Visual in middle */}
        <RenderVisual 
          type={currentSlide.visualType} 
          data={currentSlide.visualData} 
          color={currentSlide.color}
          progress={progress}
        />
      </div>
      
      {/* Subtitle at bottom */}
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
      
      {/* Progress bar */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 30 }}>
        <GlowProgressBar progress={(frame / TOTAL_FRAMES) * 100} />
      </div>
    </AbsoluteFill>
  );
};

export const HowInternetWorks = () => (
  <Composition
    id="HowInternetWorks"
    durationInFrames={TOTAL_FRAMES}
    fps={30}
    width={1080}
    height={1920}
    component={InternetVideo}
  />
);

registerRoot(HowInternetWorks);
export default HowInternetWorks;

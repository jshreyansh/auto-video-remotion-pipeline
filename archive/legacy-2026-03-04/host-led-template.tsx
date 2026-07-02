/**
 * ContentForge: Host-Led Educational Template (v4.0)
 * 
 * v4.0 Standard:
 * - 3 Layers: Background → Host PiP (top-left fixed) → UI/Typography
 * - Host persists across all scenes (fixed position)
 * - Spring animations for callouts
 * - Pexels API for free images
 * - Schema JSON for agent automation
 * 
 * Usage:
 * npx remotion render host-led-template.tsx HostLedVideo --codec=h264 -o out/HostLedVideo.mp4
 */

import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring, AbsoluteFill, Img, Sequence, staticFile, Audio, registerRoot, Composition } from "remotion";

// ============================================
// SCHEMA TYPES
// ============================================

type Theme = {
  primaryColor: string;
  fontFamily: string;
};

type Host = {
  name: string;
  title: string;
  image: string; // URL to headshot
};

type Scene = {
  audio: string; // Local file path (e.g., "narration-1.m4a")
  visual: string; // Pexels image URL
  caption: string;
  overlayIcon?: "warning_high" | "info" | "check" | "question";
};

type VideoData = {
  theme: Theme;
  host: Host;
  title: string;
  subtitle: string;
  cta: string;
  scenes: Scene[];
};

// ============================================
// CONFIGURATION - Edit per video
// ============================================

const VIDEO_DATA: VideoData = {
  theme: {
    primaryColor: "#E8C5A7",
    fontFamily: "Inter-Bold",
  },
  host: {
    name: "Dr. Sanjay",
    title: "Cardiologist",
    image: "https://images.pexels.com/photos/5327656/pexels-photo-5327656.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  title: "Blood Sugar & Air Pollution",
  subtitle: "What doctors won't tell you",
  cta: "Follow for more health tips",
  scenes: [
    {
      audio: "scene1-audio.m4a",
      visual: "https://images.pexels.com/photo/5090235/pexels-photo-5090235.jpeg?auto=compress&cs=tinysrgb&w=1080",
      caption: "Did you know? Air pollution can spike your sugar levels.",
      overlayIcon: "warning_high",
    },
    {
      audio: "scene2-audio.m4a",
      visual: "https://images.pexels.com/photo/4386339/pexels-photo-4386339.jpeg?auto=compress&cs=tinysrgb&w=1080",
      caption: "Keep track with tech using your health apps.",
      overlayIcon: "info",
    },
  ],
};

// ============================================
// THEME CONSTANTS
// ============================================

const COLORS = {
  background: "#0a0a0a",
  primary: VIDEO_DATA.theme.primaryColor,
  text: "#ffffff",
  textSecondary: "#aaaaaa",
  overlay: "rgba(0,0,0,0.7)",
  warning: "#ff4444",
  success: "#44ff88",
  info: "#4488ff",
};

const DIMS = {
  width: 1080,
  height: 1920,
  padding: 60,
  hostSize: 200,
  hostX: 50,
  hostY: 50,
};

// ============================================
// HOST PIP COMPONENT - Fixed position across all scenes
// ============================================

const HostPip = ({ image, name, title, size = DIMS.hostSize }) => {
  const frame = useCurrentFrame();
  
  // Spring animation for entrance
  const scale = spring({ frame, fps: 30, from: 0, to: 1, config: { stiffness: 100 } });
  const opacity = interpolate(scale, [0, 0.5], [0, 1]);
  
  return (
    <div style={{
      position: "absolute",
      left: DIMS.hostX,
      top: DIMS.hostY,
      width: size,
      height: size,
      borderRadius: size / 2,
      overflow: "hidden",
      border: "4px solid white",
      boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
      transform: `scale(${scale})`,
      opacity,
    }}>
      <Img src={image} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
  );
};

// ============================================
// HOST NAME LABEL
// ============================================

const HostLabel = ({ name, title }) => {
  const frame = useCurrentFrame();
  const opacity = spring({ frame, fps: 30, from: 0, to: 1, config: { stiffness: 80, damping: 10 } });
  
  return (
    <div style={{
      position: "absolute",
      left: DIMS.hostX,
      top: DIMS.hostY + DIMS.hostSize + 10,
      fontFamily: "Inter",
      fontSize: 18,
      fontWeight: "bold",
      color: COLORS.text,
      opacity,
      textShadow: "0 2px 4px rgba(0,0,0,0.8)",
    }}>
      {name}
    </div>
  );
};

const HostTitle = ({ title }) => (
  <div style={{
    position: "absolute",
    left: DIMS.hostX,
    top: DIMS.hostY + DIMS.hostSize + 32,
    fontFamily: "Inter",
    fontSize: 14,
    color: COLORS.textSecondary,
  }}>
    {title}
  </div>
);

// ============================================
// BACKGROUND LAYER
// ============================================

const BackgroundLayer = ({ imageUrl, fallbackGradient = true }) => {
  const frame = useCurrentFrame();
  
  // Subtle zoom effect
  const scale = interpolate(frame, [0, 300], [1, 1.05], { extrapolateRight: "clamp" });
  
  return (
    <div style={{
      position: "absolute",
      width: "100%",
      height: "100%",
      background: fallbackGradient 
        ? `linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)`
        : COLORS.background,
      transform: `scale(${scale})`,
    }}>
      {imageUrl && (
        <>
          <img 
            src={imageUrl} 
            style={{
              position: "absolute",
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }} 
          />
          <div style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.65)",
          }} />
        </>
      )}
    </div>
  );
};

// ============================================
// OVERLAY ICONS - Spring animated callouts
// ============================================

const OverlayIcon = ({ type }: { type: "warning_high" | "info" | "check" | "question" }) => {
  const frame = useCurrentFrame();
  
  const icons = {
    warning_high: { emoji: "⚠️", color: COLORS.warning },
    info: { emoji: "ℹ️", color: COLORS.info },
    check: { emoji: "✅", color: COLORS.success },
    question: { emoji: "❓", color: COLORS.text },
  };
  
  const { emoji, color } = icons[type] || icons.info;
  
  // Pop-in animation
  const scale = spring({ frame, fps: 30, from: 0, to: 1, config: { stiffness: 150, damping: 8 } });
  const opacity = interpolate(scale, [0, 0.3], [0, 1]);
  
  return (
    <div style={{
      position: "absolute",
      right: 80,
      top: 400,
      fontSize: 80,
      transform: `scale(${scale})`,
      opacity,
      filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.5))",
    }}>
      {emoji}
    </div>
  );
};

// ============================================
// CAPTION/TEXT LAYER
// ============================================

const CaptionText = ({ text }: { text: string }) => {
  const frame = useCurrentFrame();
  
  // Fade in animation
  const opacity = spring({ frame, fps: 30, from: 0, to: 1, config: { stiffness: 60 } });
  const y = interpolate(opacity, [0, 1], [30, 0]);
  
  // Text wrapping (basic)
  const words = text.split(" ");
  const mid = Math.ceil(words.length / 2);
  const line1 = words.slice(0, mid).join(" ");
  const line2 = words.slice(mid).join(" ");
  
  return (
    <div style={{
      position: "absolute",
      bottom: 300,
      left: DIMS.padding,
      right: DIMS.padding,
      opacity,
      transform: `translateY(${y}px)`,
    }}>
      <div style={{
        fontFamily: VIDEO_DATA.theme.fontFamily,
        fontSize: 48,
        fontWeight: "bold",
        color: COLORS.text,
        textAlign: "center",
        lineHeight: 1.3,
        textShadow: "0 2px 8px rgba(0,0,0,0.8)",
      }}>
        {line1}
        {line2 && (
          <>
            <br />
            {line2}
          </>
        )}
      </div>
    </div>
  );
};

// ============================================
// INTRO SEQUENCE
// ============================================

const IntroSequence = () => {
  const { fps } = useVideoConfig();
  const frame = useCurrentFrame();
  
  // Duration: 90 frames (3 seconds at 30fps)
  const duration = 90;
  
  // Skip if past intro
  if (frame > duration) return null;
  
  const progress = frame / duration;
  const opacity = interpolate(progress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const scale = interpolate(progress, [0, 0.3], [0.8, 1]);
  
  return (
    <AbsoluteFill>
      {/* Solid color background */}
      <div style={{
        width: "100%",
        height: "100%",
        background: VIDEO_DATA.theme.primaryColor,
      }} />
      
      {/* Dot pattern overlay - subtle */}
      <div style={{
        position: "absolute",
        width: "100%",
        height: "100%",
        opacity: 0.1,
        backgroundImage: "radial-gradient(circle, #fff 2px, transparent 2px)",
        backgroundSize: "30px 30px",
      }} />
      
      {/* Host image - centered for intro */}
      <div style={{
        position: "absolute",
        top: 400,
        left: "50%",
        transform: `translateX(-50%) scale(${scale})`,
        width: 250,
        height: 250,
        borderRadius: 125,
        overflow: "hidden",
        border: "6px solid white",
        boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
      }}>
        <Img src={VIDEO_DATA.host.image} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      
      {/* Title */}
      <div style={{
        position: "absolute",
        top: 700,
        left: DIMS.padding,
        right: DIMS.padding,
        textAlign: "center",
        opacity,
      }}>
        <div style={{
          fontFamily: VIDEO_DATA.theme.fontFamily,
          fontSize: 56,
          fontWeight: "bold",
          color: "#000",
          textShadow: "0 2px 4px rgba(255,255,255,0.3)",
        }}>
          {VIDEO_DATA.title}
        </div>
        <div style={{
          fontFamily: "Inter",
          fontSize: 32,
          color: "#333",
          marginTop: 20,
        }}>
          {VIDEO_DATA.subtitle}
        </div>
      </div>
      
      {/* Host info */}
      <HostLabel name={VIDEO_DATA.host.name} title={VIDEO_DATA.host.title} />
    </AbsoluteFill>
  );
};

// ============================================
// CONTENT SCENE - Dynamic per scene
// ============================================

const ContentScene = ({ scene, startFrame }: { scene: Scene; startFrame: number }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  // Calculate scene duration based on audio (placeholder: estimate 180 frames per scene)
  const sceneDuration = 180;
  const relativeFrame = frame - startFrame;
  
  // Skip if not in this scene
  if (relativeFrame < 0 || relativeFrame > sceneDuration) return null;
  
  return (
    <AbsoluteFill>
      {/* Background with dynamic image */}
      <BackgroundLayer imageUrl={scene.visual} />
      
      {/* Host PIP - persists across all scenes */}
      <HostPip 
        image={VIDEO_DATA.host.image} 
        name={VIDEO_DATA.host.name} 
        title={VIDEO_DATA.host.title}
      />
      
      {/* Caption text */}
      <CaptionText text={scene.caption} />
      
      {/* Overlay icon if specified */}
      {scene.overlayIcon && <OverlayIcon type={scene.overlayIcon} />}
      
      {/* Audio would be handled by Sequence component in parent */}
    </AbsoluteFill>
  );
};

// ============================================
// OUTRO SEQUENCE
// ============================================

const OutroSequence = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  // Duration: 90 frames
  const duration = 90;
  const startFrame = 400; // After content scenes
  
  const relativeFrame = frame - startFrame;
  if (relativeFrame < 0 || relativeFrame > duration) return null;
  
  const progress = relativeFrame / duration;
  const opacity = interpolate(progress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  
  return (
    <AbsoluteFill>
      <div style={{
        width: "100%",
        height: "100%",
        background: `linear-gradient(135deg, ${VIDEO_DATA.theme.primaryColor} 0%, #1a1a2e 100%)`,
      }} />
      
      <div style={{
        position: "absolute",
        top: 500,
        left: DIMS.padding,
        right: DIMS.padding,
        textAlign: "center",
        opacity,
      }}>
        <div style={{
          fontFamily: VIDEO_DATA.theme.fontFamily,
          fontSize: 44,
          fontWeight: "bold",
          color: "#fff",
        }}>
          {VIDEO_DATA.cta}
        </div>
        
        <div style={{
          fontFamily: "Inter",
          fontSize: 28,
          color: COLORS.textSecondary,
          marginTop: 40,
        }}>
          👍 Like & Follow for more
        </div>
      </div>
      
      <HostPip 
        image={VIDEO_DATA.host.image} 
        name={VIDEO_DATA.host.name} 
        title={VIDEO_DATA.host.title}
      />
    </AbsoluteFill>
  );
};

// ============================================
// MAIN COMPOSITION
// ============================================

export const HostLedVideo = () => {
  const { fps } = useVideoConfig();
  
  // Calculate total frames based on scenes
  const introDuration = 90;
  const sceneDuration = 180;
  const outroDuration = 90;
  const totalFrames = introDuration + (VIDEO_DATA.scenes.length * sceneDuration) + outroDuration;
  
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.background }}>
      {/* Intro */}
      <Sequence from={0} duration={introDuration}>
        <IntroSequence />
      </Sequence>
      
      {/* Content Scenes */}
      {VIDEO_DATA.scenes.map((scene, index) => (
        <Sequence
          key={index}
          from={introDuration + index * sceneDuration}
          duration={sceneDuration}
        >
          <ContentScene scene={scene} startFrame={0} />
          <Audio src={staticFile("scene-audio.m4a")} startFrom={index * 180} />
        </Sequence>
      ))}
      
      {/* Outro */}
      <Sequence from={introDuration + VIDEO_DATA.scenes.length * sceneDuration} duration={outroDuration}>
        <OutroSequence />
      </Sequence>
    </AbsoluteFill>
  );
};

registerRoot(() => (
  <Composition
    id="HostLedVideo"
    component={HostLedVideo}
    durationInFrames={630}
    fps={30}
    width={1080}
    height={1920}
  />
));
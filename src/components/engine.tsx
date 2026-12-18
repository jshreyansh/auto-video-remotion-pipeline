import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate, Sequence, AbsoluteFill } from "remotion";
import { ensureFontsLoaded } from "./fonts";

ensureFontsLoaded();

// ContentForge v4 — Import new component modules
import {
  Pool,
  Queue,
  LoadBalancer,
  Database as DbComponent,
  Cache as CacheComponent,
  SystemBox,
} from "./structures";
import {
  Gauge,
  Counter,
  StackChart,
  ProgressBar,
} from "./data-viz";
import {
  IntroCard,
  OutroCard,
  HookSlide,
  SectionDivider,
  AttributionBar,
  BrandTheme,
  DEFAULT_BRAND,
} from "./brand";
import {
  FlowLine,
  CounterUp,
  FillUp,
  CycleColors,
  StaggerIn,
} from "./animations";

// ============================================
// PREMIUM TYPOGRAPHY (Figtree — pipeline-wide default, was Inter + JetBrains Mono)
// ============================================

export const TYPOGRAPHY = {
  fontFamily: '"Figtree", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  fontMono: '"Figtree", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  letterSpacing: {
    tight: "-0.03em",
    tighter: "-0.04em",
    normal: "0",
    wide: "0.02em",
  },
  fontWeight: {
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    black: 900,
  },
  glow: {
    subtle: "0 0 20px rgba(0, 255, 136, 0.3)",
    medium: "0 0 40px rgba(0, 255, 136, 0.5)",
    strong: "0 0 60px rgba(0, 255, 136, 0.7)",
  },
};

// ============================================
// DYNAMIC FONT SIZE CALCULATOR
// ============================================

export function calculateFontSize(text: string): number {
  const charCount = text.length;
  const wordCount = text.split(/\s+/).length;
  
  // Short text (< 20 chars): huge headline
  if (charCount < 20) return 80;
  // Medium text (20-50 chars): large headline
  if (charCount < 50) return 56;
  // Long text (50-80 chars): medium headline
  if (charCount < 80) return 44;
  // Very long text: body size
  return 32;
}

// Calculate subtitle size based on headline
export function calculateSubtitleSize(headlineSize: number): number {
  return Math.round(headlineSize * 0.4);
}

// Calculate body text size
export function calculateBodySize(textLength: number): number {
  if (textLength < 30) return 28;
  if (textLength < 60) return 24;
  return 20;
}

// ============================================
// TEXT GRADIENT COMPONENT (Apple-style emerald to mint)
// ============================================

interface TextGradientProps {
  text: string;
  position: Point;
  fontSize?: number;
  fontWeight?: string | number;
  delay?: number;
  gradientType?: "emerald" | "purple" | "blue" | "gold";
  letterSpacing?: string;
}

export const TextGradient: React.FC<TextGradientProps> = ({
  text,
  position,
  fontSize = 64,
  fontWeight = TYPOGRAPHY.fontWeight.black,
  delay = 0,
  gradientType = "emerald",
  letterSpacing = TYPOGRAPHY.letterSpacing.tight,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 15, stiffness: 120, mass: 0.5 },
  });
  
  const opacity = interpolate(progress, [0, 0.3, 1], [0, 0, 1], { extrapolateRight: "clamp" });
  
  // Gradient definitions
  const gradients = {
    emerald: "linear-gradient(135deg, #00ff88 0%, #00cc6a 50%, #00ffaa 100%)",
    purple: "linear-gradient(135deg, #ff00ff 0%, #cc00ff 50%, #ff66ff 100%)",
    blue: "linear-gradient(135deg, #3498db 0%, #2980b9 50%, #5dade2 100%)",
    gold: "linear-gradient(135deg, #f39c12 0%, #e67e22 50%, #f1c40f 100%)",
  };
  
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: "translate(-50%, -50%)",
        fontFamily: TYPOGRAPHY.fontFamily,
        fontSize,
        fontWeight,
        letterSpacing,
        background: gradients[gradientType],
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        opacity,
        textShadow: "none",
      }}
    >
      {text}
    </div>
  );
};

// ============================================
// MOTION BLUR SETTINGS (Snappier feel)
// ============================================

export const MOTION_BLUR = {
  intensity: 4,
  direction: "horizontal" as const,
};

export const SPRING_PRESETS = {
  snap: { damping: 15, stiffness: 120, mass: 0.5 },
  smooth: { damping: 20, stiffness: 100, mass: 1 },
  gentle: { damping: 30, stiffness: 60, mass: 1.5 },
};

// ============================================
// IMAGE BACKGROUND COMPONENT (Ken Burns Effect) - With Local Fallback
// ============================================

interface ImageBackgroundProps {
  imageUrl?: string;
  localImage?: string; // Local path in public/
  fallbackPattern?: "gradient" | "dots" | "grid" | "noise";
  children?: React.ReactNode;
  position?: Point;
  size?: "cover" | "contain";
  brightness?: number;
  blur?: number;
  showLogo?: boolean;
  logoPosition?: "top-left" | "top-right" | "bottom-left" | "bottom-right" | "center-top";
  logoGlow?: boolean;
  animationDuration?: number;
}

export const ImageBackground: React.FC<ImageBackgroundProps> = ({
  imageUrl,
  localImage,
  fallbackPattern = "gradient",
  children,
  position = { x: 540, y: 960 },
  size = "cover",
  brightness = 0.4,
  blur = 2,
  showLogo = false,
  logoPosition = "top-right",
  logoGlow = true,
  animationDuration = 1080,
}) => {
  const frame = useCurrentFrame();
  
  // Ken Burns effect: slow scale from 1.0 to 1.15
  const scale = interpolate(
    frame,
    [0, animationDuration],
    [1.0, 1.15],
    { extrapolateRight: "clamp" }
  );
  
  // Slight rotation for visual interest
  const rotate = interpolate(
    frame,
    [0, animationDuration],
    [0, 2],
    { extrapolateRight: "clamp" }
  );
  
  // Determine what to render as background
  const hasValidImage = imageUrl || localImage;
  
  // Get background style based on pattern
  const getFallbackPattern = () => {
    switch (fallbackPattern) {
      case "dots":
        return `
          radial-gradient(circle at 20% 30%, rgba(0,255,136,0.15) 0%, transparent 50%),
          radial-gradient(circle at 80% 70%, rgba(255,0,255,0.1) 0%, transparent 50%),
          radial-gradient(circle at 50% 50%, rgba(52,152,219,0.1) 0%, transparent 70%)
        `;
      case "grid":
        return `
          linear-gradient(rgba(0,255,136,0.05) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0,255,136,0.05) 1px, transparent 1px),
          radial-gradient(ellipse at center, #1a1a2e 0%, #0a0a0a 70%, #000000 100%)
        `;
      case "noise":
        return `
          radial-gradient(circle at 30% 20%, #1a2b1a 0%, transparent 50%),
          radial-gradient(circle at 70% 80%, #1a1a2b 0%, transparent 50%),
          radial-gradient(ellipse at center, #0f1a0f 0%, #0a0a0a 60%, #000000 100%)
        `;
      default:
        return `
          radial-gradient(ellipse at 30% 20%, #1a2b1a 0%, transparent 50%),
          radial-gradient(ellipse at 70% 80%, #1a1a2b 0%, transparent 50%),
          radial-gradient(ellipse at center, #0f1a0f 0%, #0a0a0a 60%, #000000 100%)
        `;
    }
  };
  
  // Logo position calculation
  const getLogoPosition = () => {
    const logoSize = 80;
    const margin = 40;
    switch (logoPosition) {
      case "top-left":
        return { left: margin, top: margin };
      case "top-right":
        return { right: margin, top: margin };
      case "bottom-left":
        return { left: margin, bottom: margin };
      case "bottom-right":
        return { right: margin, bottom: margin };
      case "center-top":
        return { left: "50%", top: margin, transform: "translateX(-50%)" };
      default:
        return { right: margin, top: margin };
    }
  };
  
  return (
    <div style={{ width: "100%", height: "100%", overflow: "hidden", position: "relative" }}>
      {/* Background */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          ...(hasValidImage
            ? {
                backgroundImage: `url(${localImage || imageUrl})`,
                backgroundSize: size,
                backgroundPosition: "center",
                transform: `scale(${scale}) rotate(${rotate}deg)`,
                filter: `brightness(${brightness}) blur(${blur}px)`,
              }
            : {
                background: getFallbackPattern(),
                backgroundSize: fallbackPattern === "grid" ? "50px 50px" : "cover",
                transform: `scale(${1 + frame * 0.00005}) rotate(${frame * 0.002}deg)`,
              }),
        }}
      />
      
      {/* Gradient overlay for readability */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background: "linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, transparent 25%, transparent 75%, rgba(0,0,0,0.9) 100%)",
        }}
      />
      
      {/* Animated particles overlay */}
      <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
        {Array.from({ length: 15 }).map((_, i) => {
          const baseX = (i * 73 + 37) % 1080;
          const baseY = (i * 131 + 53 + frame * 0.3) % 1920;
          const opacity = Math.sin(frame * 0.02 + i) * 0.15 + 0.15;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: baseX,
                top: baseY,
                width: 2 + (i % 3),
                height: 2 + (i % 3),
                borderRadius: "50%",
                background: i % 2 === 0 ? "#00ff88" : "#ff00ff",
                opacity,
              }}
            />
          );
        })}
      </div>
      
      {/* Logo overlay */}
      {showLogo && (
        <div
          style={{
            position: "absolute",
            ...getLogoPosition(),
            width: 80,
            height: 80,
            borderRadius: 16,
            background: "rgba(0,0,0,0.6)",
            backdropFilter: "blur(10px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: logoGlow ? "0 0 40px rgba(0,255,136,0.5), inset 0 0 20px rgba(0,255,136,0.1)" : "none",
            border: "2px solid rgba(0,255,136,0.5)",
          }}
        >
          <span style={{ fontSize: 36, filter: "drop-shadow(0 0 10px #00ff88)" }}>✕</span>
        </div>
      )}
      
      {/* Content layer */}
      {children && (
        <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}>
          {children}
        </div>
      )}
    </div>
  );
};

// ============================================
// ENTITY DETECTOR (for assets)
// ============================================

export interface Entity {
  name: string;
  type: "person" | "company" | "product" | "logo";
  confidence?: number;
}

// Common entity patterns for detection
const KNOWN_ENTITIES: Record<string, Entity> = {
  "elon musk": { name: "Elon Musk", type: "person", confidence: 0.95 },
  "xai": { name: "xAI", type: "company", confidence: 0.9 },
  "spacex": { name: "SpaceX", type: "company", confidence: 0.95 },
  "tesla": { name: "Tesla", type: "company", confidence: 0.9 },
  "twitter": { name: "X (Twitter)", type: "company", confidence: 0.85 },
  "openai": { name: "OpenAI", type: "company", confidence: 0.95 },
  "google": { name: "Google", type: "company", confidence: 0.9 },
  "microsoft": { name: "Microsoft", type: "company", confidence: 0.9 },
  "meta": { name: "Meta", type: "company", confidence: 0.85 },
  "chatgpt": { name: "ChatGPT", type: "product", confidence: 0.95 },
  "grok": { name: "Grok", type: "product", confidence: 0.9 },
  "gemini": { name: "Gemini", type: "product", confidence: 0.9 },
};

// Extract entities from text
export function extractEntities(text: string): Entity[] {
  const entities: Entity[] = [];
  const lowerText = text.toLowerCase();
  
  for (const [key, entity] of Object.entries(KNOWN_ENTITIES)) {
    if (lowerText.includes(key)) {
      entities.push(entity);
    }
  }
  
  return entities;
}

// ============================================
// BACKGROUND PRIMITIVE (Glassmorphism + Grid + Noise + Particles)
// ============================================

interface BackgroundProps {
  children?: React.ReactNode;
  style?: "gradient" | "grid" | "noise" | "full";
  enableParticles?: boolean;
}

export const PremiumBackground: React.FC<BackgroundProps> = ({ 
  children,
  style = "full",
  enableParticles = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  // Subtle scale for forward momentum
  const scale = 1 + interpolate(frame, [0, 1080], [0, 0.05], { extrapolateRight: "clamp" });
  
  // Generate particle positions with animation
  const particles = Array.from({ length: 20 }).map((_, i) => {
    const baseX = (i * 73 + 37) % 1080; // Spread across width
    const baseY = (i * 131 + 53) % 1920; // Spread across height
    
    // Slow floating animation
    const floatOffset = interpolate(
      frame,
      [0, 300],
      [0, (i % 2 === 0 ? -20 : 20)],
      { extrapolateRight: "clamp" }
    );
    
    const opacity = interpolate(
      frame + i * 20,
      [0, 100, 200, 300],
      [0.1, 0.4, 0.4, 0.1],
      { extrapolateRight: "clamp" }
    );
    
    const size = 1 + (i % 3) * 0.5;
    
    return { x: baseX, y: baseY + floatOffset, opacity, size };
  });
  
  return (
    <div style={{ width: "100%", height: "100%", overflow: "hidden", position: "relative" }}>
      {/* Multi-stop gradient with slow rotation */}
      {style === "gradient" || style === "full" ? (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: `
              radial-gradient(ellipse at 30% 20%, #1a2b1a 0%, transparent 50%),
              radial-gradient(ellipse at 70% 80%, #1a1a2b 0%, transparent 50%),
              radial-gradient(ellipse at center, #0f1a0f 0%, #0a0a0a 60%, #000000 100%)
            `,
            backgroundBlendMode: "overlay",
            transform: `scale(${scale}) rotate(${frame * 0.005}deg)`,
            transformOrigin: "center",
          }}
        />
      ) : null}
      
      {/* Subtle grid pattern */}
      {style === "grid" || style === "full" ? (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundImage: `
              linear-gradient(rgba(0, 255, 136, 0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 255, 136, 0.03) 1px, transparent 1px)
            `,
            backgroundSize: "50px 50px",
            opacity: 0.5,
          }}
        />
      ) : null}
      
      {/* Floating particles */}
      {enableParticles && (
        <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}>
          {particles.map((p, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: p.x,
                top: p.y,
                width: p.size,
                height: p.size,
                borderRadius: "50%",
                background: i % 2 === 0 ? "#00ff88" : "#ff00ff",
                opacity: p.opacity * 0.3,
                boxShadow: `0 0 ${p.size * 2}px ${i % 2 === 0 ? "#00ff88" : "#ff00ff"}`,
              }}
            />
          ))}
        </div>
      )}
      
      {/* Noise texture overlay - simplified */}
      {style === "noise" || style === "full" ? (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: `
              radial-gradient(circle at 20% 30%, rgba(0,255,136,0.02) 0%, transparent 50%),
              radial-gradient(circle at 80% 70%, rgba(255,0,255,0.02) 0%, transparent 50%)
            `,
            opacity: 0.8,
          }}
        />
      ) : null}
      
      {/* Content layer */}
      {children && (
        <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}>
          {children}
        </div>
      )}
    </div>
  );
};

// ============================================
// AUDIO COMPONENT (Background Music)
// ============================================

interface AudioTrackProps {
  src?: string; // Path to mp3 file
  volume?: number; // 0-1
  loop?: boolean;
}

export const AudioTrack: React.FC<AudioTrackProps> = ({
  src,
  volume = 0.3,
  loop = true,
}) => {
  // Note: Audio in Remotion requires special handling
  // This is a placeholder - actual implementation uses useAudio from @remotion/audio
  // For now, we'll document the interface
  if (!src) return null;
  
  return (
    <div style={{ display: "none" }}>
      {/* 
        Actual implementation would use:
        const { volume: audioVolume } = useAudio({ src, loop, volume });
        <Audio src={src} loop={loop} volume={volume} />
      */}
    </div>
  );
};

// ============================================
// AUTO-CAPTION COMPONENT (Word highlighting)
// ============================================

interface AutoCaptionProps {
  text: string;
  position?: Point;
  fontSize?: number;
  color?: string;
  highlightColor?: string;
  delay?: number;
  duration?: number;
}

export const AutoCaption: React.FC<AutoCaptionProps> = ({
  text,
  position = { x: 540, y: 1600 },
  fontSize = 28,
  color = "#ffffff",
  highlightColor = "#00ff88",
  delay = 0,
  duration = 60,
}) => {
  const frame = useCurrentFrame();
  const words = text.split(" ");
  const wordsPerSecond = 2; // Average speaking pace
  
  const currentWordIndex = Math.floor((frame - delay) / (30 / wordsPerSecond));
  
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: "translate(-50%, -50%)",
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: 8,
        maxWidth: 900,
        padding: 20,
        background: "rgba(0, 0, 0, 0.7)",
        borderRadius: 12,
      }}
    >
      {words.map((word, i) => {
        const isHighlighted = i <= currentWordIndex && i >= Math.max(0, currentWordIndex - 2);
        const isPast = i < currentWordIndex;
        
        return (
          <span
            key={i}
            style={{
              fontSize,
              color: isHighlighted ? highlightColor : isPast ? "#aaaaaa" : color,
              fontWeight: isHighlighted ? "bold" : "normal",
              textShadow: isHighlighted ? `0 0 10px ${highlightColor}` : "none",
              transition: "all 0.2s ease",
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

// ============================================
// SCENE TRANSITION COMPONENT
// ============================================

type TransitionType = "none" | "slide_left" | "slide_right" | "slide_up" | "slide_down" | "zoom_in" | "fade";

interface SceneTransitionProps {
  type: TransitionType;
  children: React.ReactNode;
  fromFrame: number;
  toFrame: number;
}

export const SceneTransition: React.FC<SceneTransitionProps> = ({
  type,
  children,
  fromFrame,
  toFrame,
}) => {
  const frame = useCurrentFrame();
  
  if (type === "none") return <>{children}</>;
  
  const progress = spring({
    frame: frame - fromFrame,
    fps: 30,
    config: { damping: 20, stiffness: 100 },
  });
  
  let transform = "";
  let opacity = 1;
  
  switch (type) {
    case "slide_left":
      transform = `translateX(${interpolate(progress, [0, 1], [100, 0])}px)`;
      break;
    case "slide_right":
      transform = `translateX(${interpolate(progress, [0, 1], [-100, 0])}px)`;
      break;
    case "slide_up":
      transform = `translateY(${interpolate(progress, [0, 1], [50, 0])}px)`;
      break;
    case "slide_down":
      transform = `translateY(${interpolate(progress, [0, 1], [-50, 0])}px)`;
      break;
    case "zoom_in":
      const scale = interpolate(progress, [0, 1], [0.9, 1], { extrapolateRight: "clamp" });
      transform = `scale(${scale})`;
      break;
    case "fade":
      opacity = progress;
      break;
  }
  
  return (
    <div style={{ transform, opacity }}>
      {children}
    </div>
  );
};

// ============================================
// GLOW TEXT COMPONENT
// ============================================

interface GlowTextProps {
  text: string;
  position: Point;
  fontSize?: number;
  color?: string;
  fontWeight?: string | number;
  delay?: number;
  glowColor?: string;
  glowIntensity?: "subtle" | "medium" | "strong";
  letterSpacing?: string;
}

export const GlowText: React.FC<GlowTextProps> = ({
  text,
  position,
  fontSize = 36,
  color = "#ffffff",
  fontWeight = "bold",
  delay = 0,
  glowColor = "#00ff88",
  glowIntensity = "subtle",
  letterSpacing = "0",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const progress = spring({
    frame: frame - delay,
    fps,
    config: SPRING_CONFIG.smooth,
  });
  
  const opacity = interpolate(progress, [0, 0.3, 1], [0, 0, 1], { extrapolateRight: "clamp" });
  const scale = interpolate(progress, [0, 0.5, 1], [0.9, 1.05, 1], { extrapolateRight: "clamp" });
  const glowStyle = TYPOGRAPHY.glow[glowIntensity];
  
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) scale(${scale})`,
        fontFamily: TYPOGRAPHY.fontFamily,
        fontSize,
        fontWeight,
        color,
        letterSpacing,
        textShadow: glowStyle,
        opacity,
      }}
    >
      {text}
    </div>
  );
};

// ============================================
// SPRING CONFIGURATION
// ============================================

export const SPRING_CONFIG = {
  smooth: { damping: 20, stiffness: 100 },
  bouncy: { damping: 15, stiffness: 150 },
  gentle: { damping: 30, stiffness: 60 },
};

// ============================================
// COORDINATE SYSTEM
// ============================================

export interface Point {
  x: number;
  y: number;
}

export interface LayoutGrid {
  cols: number;
  rows: number;
  width: number;
  height: number;
  padding: number;
}

// Calculate position on a virtual grid
export const calculatePosition = (
  col: number,
  row: number,
  grid: LayoutGrid
): Point => {
  const cellWidth = (grid.width - grid.padding * 2) / grid.cols;
  const cellHeight = (grid.height - grid.padding * 2) / grid.rows;
  
  return {
    x: grid.padding + col * cellWidth + cellWidth / 2,
    y: grid.padding + row * cellHeight + cellHeight / 2,
  };
};

// Standard 1920x1080 grid
export const DEFAULT_GRID: LayoutGrid = {
  cols: 12,
  rows: 8,
  width: 1920,
  height: 1080,
  padding: 100,
};

// ============================================
// STAGGERED LIST (Fixed - vertical spacing with translateY)
// ============================================

interface StaggeredListProps {
  items: string[];
  baseDelay?: number;
  staggerFrames?: number;
  position?: Point;
  spacing?: number;
  style?: "bullet" | "numbered" | "plain";
  itemStyle?: React.CSSProperties;
  textStyle?: React.CSSProperties;
  animateBullet?: boolean;
  align?: "left" | "center" | "right";
}

export const StaggeredList: React.FC<StaggeredListProps> = ({
  items,
  baseDelay = 0,
  staggerFrames = 25,
  position = { x: 540, y: 400 }, // Default to portrait center
  spacing = 70,
  style = "bullet",
  itemStyle = {},
  textStyle = {},
  animateBullet = true,
  align = "center",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const textAlign = align;
  
  // Micro-animation: impact effect when items appear
  const getImpactScale = (index: number) => {
    const itemStartFrame = baseDelay + index * staggerFrames;
    const progress = spring({
      frame: frame - itemStartFrame,
      fps,
      config: { damping: 15, stiffness: 200 },
    });
    // Brief scale up to 1.05 then settle back to 1
    return interpolate(progress, [0, 0.3, 1], [1.08, 1.02, 1], { extrapolateRight: "clamp" });
  };
  
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: "translate(-50%, 0)",
        display: "flex",
        flexDirection: "column",
        alignItems: textAlign,
        width: "100%",
        maxWidth: 900,
      }}
    >
      {items.map((item, index) => {
        const itemDelay = baseDelay + index * staggerFrames;
        const yOffset = index * spacing;
        const impactScale = getImpactScale(index);
        
        return (
          <Sequence key={index} from={itemDelay}>
            <div 
              style={{ 
                display: "flex", 
                alignItems: "center",
                marginBottom: spacing - 40,
                transform: `translateY(${yOffset}px) scale(${impactScale})`,
                transition: "transform 0.1s ease-out",
                ...itemStyle 
              }}
            >
              {/* Animated bullet */}
              {style === "bullet" && (
                <BulletPoint 
                  delay={0} 
                  animate={animateBullet} 
                  color="#00ff88" 
                />
              )}
              {style === "numbered" && (
                <span style={{ 
                  color: "#00ff88", 
                  marginRight: 12, 
                  fontWeight: TYPOGRAPHY.fontWeight.bold,
                  fontFamily: TYPOGRAPHY.fontFamily,
                  ...textStyle 
                }}>
                  {index + 1}.
                </span>
              )}
              <span style={{ 
                color: "#ffffff", 
                fontFamily: TYPOGRAPHY.fontFamily,
                letterSpacing: TYPOGRAPHY.letterSpacing.normal,
                ...textStyle, 
                textAlign: "left", 
                maxWidth: 800 
              }}>{item}</span>
            </div>
          </Sequence>
        );
      })}
    </div>
  );
};

// Animated bullet point with spring
interface BulletPointProps {
  delay?: number;
  animate?: boolean;
  color?: string;
  size?: number;
}

const BulletPoint: React.FC<BulletPointProps> = ({ 
  delay = 0, 
  animate = true, 
  color = "#00ff88",
  size = 10,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  if (!animate) {
    return <span style={{ color, marginRight: 12, fontSize: size }}>•</span>;
  }
  
  const progress = spring({
    frame: frame - delay,
    fps,
    config: { damping: 15, stiffness: 200 },
  });
  
  const scale = interpolate(progress, [0, 0.5, 1], [0, 1.3, 1], { extrapolateRight: "clamp" });
  const opacity = interpolate(progress, [0, 0.3, 1], [0, 0, 1], { extrapolateRight: "clamp" });
  
  return (
    <span 
      style={{ 
        color, 
        marginRight: 12, 
        fontSize: size,
        display: "inline-block",
        transform: `scale(${scale})`,
        opacity,
      }}
    >
      •
    </span>
  );
};

// ============================================
// RESPONSIVE CONTAINER (with auto-scaling for portrait)
// ============================================

interface ResponsiveContainerProps {
  children: React.ReactNode;
  position: Point;
  width?: number | "90%";
  maxWidth?: number;
  padding?: number;
  background?: string;
  borderRadius?: number;
  align?: "left" | "center" | "right";
  autoScale?: boolean;
  baseWidth?: number;
}

export const ResponsiveContainer: React.FC<ResponsiveContainerProps> = ({
  children,
  position,
  width = "90%",
  maxWidth = 600,
  padding = 30,
  background = "transparent",
  borderRadius = 0,
  align = "center",
  autoScale = false,
  baseWidth = 1080, // Portrait default
}) => {
  const textAlign = align;
  const justifyContent = align === "center" ? "center" : align === "left" ? "flex-start" : "flex-end";
  
  // For portrait mode, cap width at 90% of container
  const containerWidth = autoScale ? Math.min(maxWidth, baseWidth * 0.9) : maxWidth;
  
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: "translate(-50%, -50%)",
        width: width === "90%" ? "90%" : containerWidth,
        maxWidth: containerWidth,
        padding,
        background,
        borderRadius,
        textAlign,
        display: "flex",
        flexDirection: "column",
        justifyContent,
      }}
    >
      {children}
    </div>
  );
};

// ============================================
// SPRING BOX (with auto-width for portrait)
// ============================================

interface SpringBoxProps {
  position: Point;
  width?: number | "90%";
  height?: number;
  background?: string;
  borderColor?: string;
  borderWidth?: number;
  borderRadius?: number;
  delay?: number;
  autoScale?: boolean;
  children?: React.ReactNode;
}

export const SpringBox: React.FC<SpringBoxProps> = ({
  position,
  width = 400,
  height,
  background = "#1a1a2e",
  borderColor = "#00ff88",
  borderWidth = 2,
  borderRadius = 8,
  delay = 0,
  autoScale = false,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  // For portrait mode, reduce width
  const actualWidth = autoScale ? Math.min(width as number, 900) : width;
  
  const progress = spring({
    frame: frame - delay,
    fps,
    config: SPRING_CONFIG.smooth,
  });
  
  const opacity = interpolate(progress, [0, 0.3, 1], [0, 0, 1], { extrapolateRight: "clamp" });
  const scale = interpolate(progress, [0, 1], [0.9, 1], { extrapolateRight: "clamp" });
  
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) scale(${scale})`,
        width: actualWidth,
        height,
        background,
        border: `${borderWidth}px solid ${borderColor}`,
        borderRadius,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity,
      }}
    >
      {children}
    </div>
  );
};

// ============================================
// SMART CONNECTOR (Spring-based SVG)
// ============================================

interface SmartConnectorProps {
  from: Point;
  to: Point;
  color?: string;
  strokeWidth?: number;
  headSize?: number;
  startDelay?: number;
  duration?: number;
  label?: string;
  labelPosition?: number; // 0-1 along the line
  springConfig?: { damping: number; stiffness: number };
  curve?: "straight" | "elbow" | "curved";
}

export const SmartConnector: React.FC<SmartConnectorProps> = ({
  from,
  to,
  color = "#00ff88",
  strokeWidth = 3,
  headSize = 12,
  startDelay = 0,
  duration = 40,
  label,
  labelPosition = 0.5,
  springConfig = SPRING_CONFIG.smooth,
  curve = "straight",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  // Spring-based progress
  const springProgress = spring({
    frame: frame - startDelay,
    fps,
    config: springConfig,
  });
  
  // Interpolate for smoother feel
  const progress = interpolate(springProgress, [0, 1], [0, 1], { extrapolateRight: "clamp" });
  
  // Calculate current end point
  const currentX = from.x + (to.x - from.x) * progress;
  const currentY = from.y + (to.y - from.y) * progress;
  
  // Calculate angle for arrow head
  const angle = Math.atan2(to.y - from.y, to.x - from.x);
  const headAngle = 25;
  
  // Arrow head points
  const arrowHead1 = {
    x: to.x - headSize * Math.cos((angle - headAngle) * Math.PI / 180),
    y: to.y - headSize * Math.sin((angle - headAngle) * Math.PI / 180),
  };
  const arrowHead2 = {
    x: to.x - headSize * Math.cos((angle + headAngle) * Math.PI / 180),
    y: to.y - headSize * Math.sin((angle + headAngle) * Math.PI / 180),
  };
  
  // Label position
  const labelX = from.x + (to.x - from.x) * labelPosition;
  const labelY = from.y + (to.y - from.y) * labelPosition - 15;
  
  return (
    <svg
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
      }}
    >
      {/* Main line */}
      <line
        x1={from.x}
        y1={from.y}
        x2={currentX}
        y2={currentY}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      
      {/* Arrow head (only when progress > 0.8) */}
      {progress > 0.75 && (
        <polygon
          points={`${to.x},${to.y} ${arrowHead1.x},${arrowHead1.y} ${arrowHead2.x},${arrowHead2.y}`}
          fill={color}
        />
      )}
      
      {/* Label */}
      {label && progress > 0.9 && (
        <text
          x={labelX}
          y={labelY}
          fill={color}
          fontSize={18}
          fontFamily="Inter, sans-serif"
          textAnchor="middle"
          fontWeight="bold"
        >
          {label}
        </text>
      )}
    </svg>
  );
};

// ============================================
// ELASTIC TEXT (Spring-based scale + fade)
// ============================================

interface ElasticTextProps {
  text: string;
  position: Point;
  fontSize?: number;
  color?: string;
  fontWeight?: string | number;
  fontFamily?: string;
  letterSpacing?: string;
  textShadow?: string;
  delay?: number;
  springConfig?: { damping: number; stiffness: number };
}

export const ElasticText: React.FC<ElasticTextProps> = ({
  text,
  position,
  fontSize = 36,
  color = "#ffffff",
  fontWeight = "bold",
  fontFamily = TYPOGRAPHY.fontFamily,
  letterSpacing = TYPOGRAPHY.letterSpacing.normal,
  textShadow,
  delay = 0,
  springConfig = SPRING_CONFIG.smooth,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const progress = spring({
    frame: frame - delay,
    fps,
    config: springConfig,
  });
  
  const opacity = interpolate(progress, [0, 0.3, 1], [0, 0, 1], { extrapolateRight: "clamp" });
  const scale = interpolate(progress, [0, 0.5, 1], [0.5, 1.1, 1], { extrapolateRight: "clamp" });
  
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity,
        fontSize,
        color,
        fontWeight,
        fontFamily,
        letterSpacing,
        textShadow,
      }}
    >
      {text}
    </div>
  );
};

// ============================================
// SPRING CIRCLE (Bouncy entry)
// ============================================

interface SpringCircleProps {
  position: Point;
  radius: number;
  color?: string;
  borderColor?: string;
  borderWidth?: number;
  delay?: number;
  springConfig?: { damping: number; stiffness: number };
}

export const SpringCircle: React.FC<SpringCircleProps> = ({
  position,
  radius,
  color = "#3498db",
  borderColor = "#ffffff",
  borderWidth = 3,
  delay = 0,
  springConfig = SPRING_CONFIG.bouncy,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const progress = spring({
    frame: frame - delay,
    fps,
    config: springConfig,
  });
  
  const scale = interpolate(progress, [0, 0.5, 1], [0, 1.2, 1], { extrapolateRight: "clamp" });
  const opacity = interpolate(progress, [0, 0.3, 1], [0, 0, 1], { extrapolateRight: "clamp" });
  
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) scale(${scale})`,
        width: radius * 2,
        height: radius * 2,
        borderRadius: "50%",
        background: color,
        border: `${borderWidth}px solid ${borderColor}`,
        opacity,
      }}
    />
  );
};

// ============================================
// SLIDE IN (Directional spring)
// ============================================

interface SlideInProps {
  children: React.ReactNode;
  from: "left" | "right" | "top" | "bottom";
  position: Point;
  distance?: number;
  delay?: number;
  springConfig?: { damping: number; stiffness: number };
}

export const SlideIn: React.FC<SlideInProps> = ({
  children,
  from,
  position,
  distance = 100,
  delay = 0,
  springConfig = SPRING_CONFIG.smooth,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  
  const progress = spring({
    frame: frame - delay,
    fps,
    config: springConfig,
  });
  
  const offset = distance * (1 - progress);
  const opacity = interpolate(progress, [0, 0.3, 1], [0, 0, 1], { extrapolateRight: "clamp" });
  
  let transform = "";
  switch (from) {
    case "left":
      transform = `translate(calc(-50% - ${offset}px), -50%)`;
      break;
    case "right":
      transform = `translate(calc(-50% + ${offset}px), -50%)`;
      break;
    case "top":
      transform = `translate(-50%, calc(-50% - ${offset}px))`;
      break;
    case "bottom":
      transform = `translate(-50%, calc(-50% + ${offset}px))`;
      break;
  }
  
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform,
        opacity,
      }}
    >
      {children}
    </div>
  );
};

// ============================================
// LAYOUT HELPERS
// ============================================

// Create a row of evenly spaced items
export const createRow = (
  startX: number,
  y: number,
  count: number,
  spacing: number
): Point[] => {
  return Array.from({ length: count }, (_, i) => ({
    x: startX + i * spacing,
    y,
  }));
};

// Create a grid of positions
export const createGrid = (
  startX: number,
  startY: number,
  cols: number,
  rows: number,
  colSpacing: number,
  rowSpacing: number
): Point[] => {
  const points: Point[] = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      points.push({
        x: startX + col * colSpacing,
        y: startY + row * rowSpacing,
      });
    }
  }
  return points;
};

// ============================================
// CONCEPTUAL VISUAL COMPONENTS (Phase 3 - Enhanced)
// ============================================

// PROCESS STEPS - Animated numbered steps with connector lines
interface ProcessStepsProps {
  steps: string[];
  position?: Point;
  color?: string;
  startDelay?: number;
  stagger?: number;
}

export const ProcessSteps: React.FC<ProcessStepsProps> = ({
  steps,
  position = { x: 500, y: 480 },
  color = "#00ff88",
  startDelay = 0,
  stagger = 40,
}) => {
  const frame = useCurrentFrame();
  const stepHeight = 100;
  
  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)" }}>
      {steps.map((step, i) => {
        const delay = startDelay + i * stagger;
        const progress = Math.max(0, Math.min(1, (frame - delay) / 30));
        const yOffset = (1 - progress) * 30;
        const opacity = progress;
        
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", marginBottom: 30, transform: `translateY(${yOffset}px)`, opacity }}>
            {/* Number circle */}
            <div style={{
              width: 50, height: 50,
              borderRadius: "50%",
              background: color,
              display: "flex", alignItems: "center", justifyContent: "center",
              marginRight: 20,
              boxShadow: `0 0 20px ${color}50`,
            }}>
              <span style={{ color: "#000", fontSize: 24, fontWeight: "bold" }}>{i + 1}</span>
            </div>
            {/* Step text */}
            <span style={{ color: "#fff", fontSize: 28, fontWeight: "500" }}>{step}</span>
            {/* Connector line (except last) */}
            {i < steps.length - 1 && (
              <div style={{
                position: "absolute", left: 25, top: 55,
                width: 3, height: stepHeight - 50,
                background: `${color}40`,
              }} />
            )}
          </div>
        );
      })}
    </div>
  );
};

// PART DIAGRAM - Labeled parts of a structure
interface PartDiagramProps {
  parts: { icon: string; label: string }[];
  position?: Point;
  color?: string;
  startDelay?: number;
}

export const PartDiagram: React.FC<PartDiagramProps> = ({
  parts,
  position = { x: 500, y: 480 },
  color = "#00ff88",
  startDelay = 0,
}) => {
  const frame = useCurrentFrame();
  
  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)" }}>
      <div style={{ display: "flex", gap: 30, justifyContent: "center", flexWrap: "wrap", maxWidth: 900 }}>
        {parts.map((part, i) => {
          const delay = startDelay + i * 25;
          const progress = Math.max(0, Math.min(1, (frame - delay) / 25));
          const scale = 1.2 + progress * 0.3;
          const opacity = progress;
          
          return (
            <div key={i} style={{ textAlign: "center", transform: `scale(${scale})`, opacity }}>
              <div style={{
                width: 120, height: 120,
                borderRadius: 20,
                background: "rgba(255,255,255,0.1)",
                border: `2px solid ${color}40`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 50,
                marginBottom: 10,
              }}>
                {part.icon}
              </div>
              <span style={{ color: "#fff", fontSize: 20, fontWeight: "600" }}>{part.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// DATA FLOW - Animated input to output visualization
interface DataFlowProps {
  input: string;
  output: string;
  processName?: string;
  position?: Point;
  color?: string;
  startDelay?: number;
}

export const DataFlow: React.FC<DataFlowProps> = ({
  input,
  output,
  processName = "Process",
  position = { x: 500, y: 480 },
  color = "#00ff88",
  startDelay = 0,
}) => {
  const frame = useCurrentFrame();
  
  // Animate progress along the path
  const pathProgress = Math.max(0, Math.min(1, (frame - startDelay) / 60));
  
  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
        {/* Input box */}
        <div style={{
          padding: 20, borderRadius: 16,
          background: "rgba(255,255,255,0.1)",
          border: `2px solid ${color}`,
          textAlign: "center",
        }}>
          <div style={{ fontSize: 40, marginBottom: 10 }}>📥</div>
          <span style={{ color: "#fff", fontSize: 24, fontWeight: "600" }}>{input}</span>
        </div>
        
        {/* Arrow path with animated dot */}
        <div style={{ position: "relative", width: 200, height: 60 }}>
          <div style={{
            position: "absolute", top: 30, left: 0, right: 0,
            height: 4, background: `${color}40`, borderRadius: 2,
          }} />
          <div style={{
            position: "absolute", top: 22,
            left: pathProgress * 180,
            width: 16, height: 16,
            borderRadius: "50%",
            background: color,
            boxShadow: `0 0 20px ${color}`,
          }} />
          <div style={{
            position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
            color: color, fontSize: 18, fontWeight: "600", whiteSpace: "nowrap",
          }}>
            {processName}
          </div>
        </div>
        
        {/* Output box */}
        <div style={{
          padding: 20, borderRadius: 16,
          background: "rgba(255,255,255,0.1)",
          border: `2px solid ${color}`,
          textAlign: "center",
        }}>
          <div style={{ fontSize: 40, marginBottom: 10 }}>📤</div>
          <span style={{ color: "#fff", fontSize: 24, fontWeight: "600" }}>{output}</span>
        </div>
      </div>
    </div>
  );
};

// COMPARISON BOX - Side by side comparison
interface ComparisonBoxProps {
  left: { title: string; icon: string };
  right: { title: string; icon: string };
  position?: Point;
  leftColor?: string;
  rightColor?: string;
  startDelay?: number;
}

export const ComparisonBox: React.FC<ComparisonBoxProps> = ({
  left,
  right,
  position = { x: 500, y: 480 },
  leftColor = "#ff4444",
  rightColor = "#44ff44",
  startDelay = 0,
}) => {
  const frame = useCurrentFrame();
  
  const leftProgress = Math.max(0, Math.min(1, (frame - startDelay) / 30));
  const rightProgress = Math.max(0, Math.min(1, (frame - startDelay - 20) / 30));
  
  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)" }}>
      <div style={{ display: "flex", gap: 60 }}>
        {/* Left side */}
        <div style={{
          width: 300, padding: 30, borderRadius: 20,
          background: "rgba(255,68,68,0.1)",
          border: `2px solid ${leftColor}`,
          opacity: leftProgress,
          textAlign: "center",
        }}>
          <div style={{ fontSize: 60, marginBottom: 20 }}>{left.icon}</div>
          <div style={{ color: leftColor, fontSize: 32, fontWeight: "bold" }}>{left.title}</div>
        </div>
        
        {/* VS */}
        <div style={{ display: "flex", alignItems: "center", fontSize: 40, color: "#666", fontWeight: "bold" }}>VS</div>
        
        {/* Right side */}
        <div style={{
          width: 300, padding: 30, borderRadius: 20,
          background: "rgba(68,255,68,0.1)",
          border: `2px solid ${rightColor}`,
          opacity: rightProgress,
          textAlign: "center",
        }}>
          <div style={{ fontSize: 60, marginBottom: 20 }}>{right.icon}</div>
          <div style={{ color: rightColor, fontSize: 32, fontWeight: "bold" }}>{right.title}</div>
        </div>
      </div>
    </div>
  );
};

// TIMELINE - Horizontal timeline with markers
interface TimelineProps {
  phases: { label: string; description?: string }[];
  position?: Point;
  color?: string;
  startDelay?: number;
}

export const Timeline: React.FC<TimelineProps> = ({
  phases,
  position = { x: 500, y: 480 },
  color = "#00ff88",
  startDelay = 0,
}) => {
  const frame = useCurrentFrame();
  const segmentWidth = 800 / (phases.length - 1);
  
  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%, -50%)" }}>
      {/* Track line */}
      <div style={{ width: 800, height: 4, background: `${color}30`, borderRadius: 2, marginBottom: 40 }} />
      
      {/* Markers */}
      <div style={{ display: "flex", justifyContent: "space-between", width: 800 }}>
        {phases.map((phase, i) => {
          const delay = startDelay + i * 30;
          const progress = Math.max(0, Math.min(1, (frame - delay) / 25));
          const scale = 1.2 + progress * 0.3;
          
          return (
            <div key={i} style={{ textAlign: "center", transform: `scale(${scale})` }}>
              <div style={{
                width: 40, height: 40,
                borderRadius: "50%",
                background: color,
                margin: "0 auto 15px",
                boxShadow: `0 0 20px ${color}`,
              }} />
              <div style={{ color: "#fff", fontSize: 22, fontWeight: "600", marginBottom: 5 }}>{phase.label}</div>
              {phase.description && (
                <div style={{ color: "#888", fontSize: 16, maxWidth: 150 }}>{phase.description}</div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ICON CLUSTER - Grouped icons with labels
interface IconClusterProps {
  items: { icon: string; label: string }[];
  position?: Point;
  color?: string;
  startDelay?: number;
  columns?: number;
}

export const IconCluster: React.FC<IconClusterProps> = ({
  items,
  position = { x: 500, y: 480 },
  color = "#00ff88",
  startDelay = 0,
  columns = 3,
}) => {
  const frame = useCurrentFrame();
  
  return (
    <div style={{ 
      position: "absolute", 
      left: position.x, 
      top: position.y, 
      transform: "translate(-50%, -50%)",
      display: "grid",
      gridTemplateColumns: `repeat(${columns}, 1fr)`,
      gap: 30,
      maxWidth: 800,
    }}>
      {items.map((item, i) => {
        const delay = startDelay + i * 15;
        const progress = Math.max(0, Math.min(1, (frame - delay) / 20));
        
        return (
          <div key={i} style={{ 
            textAlign: "center", 
            padding: 20, 
            borderRadius: 16,
            background: "rgba(255,255,255,0.05)",
            border: `1px solid ${color}20`,
            opacity: progress,
          }}>
            <div style={{ fontSize: 48, marginBottom: 10 }}>{item.icon}</div>
            <div style={{ color: "#fff", fontSize: 18 }}>{item.label}</div>
          </div>
        );
      })}
    </div>
  );
};

// CONCEPT BOX - Abstract concept visualization
interface ConceptBoxProps {
  concept: string;
  icon?: string;
  description?: string;
  position?: Point;
  color?: string;
  startDelay?: number;
}

export const ConceptBox: React.FC<ConceptBoxProps> = ({
  concept,
  icon = "💡",
  description,
  position = { x: 500, y: 480 },
  color = "#00ff88",
  startDelay = 0,
}) => {
  const frame = useCurrentFrame();
  const progress = Math.max(0, Math.min(1, (frame - startDelay) / 40));
  const scale = 1.2 + progress * 0.3;
  
  return (
    <div style={{ 
      position: "absolute", 
      left: position.x, 
      top: position.y, 
      transform: `translate(-50%, -50%) scale(${scale})`,
      textAlign: "center",
    }}>
      <div style={{ 
        fontSize: 120, 
        marginBottom: 30,
        filter: `drop-shadow(0 0 30px ${color})`,
      }}>
        {icon}
      </div>
      <div style={{
        fontSize: 48,
        fontWeight: "bold",
        color: color,
        textShadow: `0 0 40px ${color}`,
        marginBottom: description ? 20 : 0,
      }}>
        {concept}
      </div>
      {description && (
        <div style={{ color: "#ccc", fontSize: 24, maxWidth: 600 }}>
          {description}
        </div>
      )}
    </div>
  );
};

// ============================================
// EXPORTS
// ============================================

// Pexels Image Component - defined before Engine export to avoid reference error
const PexelsImageComponent: React.FC<{
  imageUrl: string;
  alt?: string;
  position?: Point;
  scale?: number;
  startDelay?: number;
  animation?: "fade" | "zoom" | "slide";
}> = ({
  imageUrl,
  alt = "Pexels image",
  position = { x: 500, y: 480 },
  scale = 1,
  startDelay = 0,
  animation = "fade",
}) => {
  const frame = useCurrentFrame();
  
  const progress = Math.max(0, Math.min(1, (frame - startDelay) / 30));
  
  let transform = `translate(-50%, -50%) scale(${scale})`;
  let opacity = progress;
  
  if (animation === "zoom") {
    const zoomProgress = interpolate(progress, [0, 1], [0.8, 1], { extrapolateRight: "clamp" });
    transform = `translate(-50%, -50%) scale(${scale * zoomProgress})`;
  } else if (animation === "slide") {
    const slideX = interpolate(progress, [0, 1], [100, 0], { extrapolateRight: "clamp" });
    transform = `translate(calc(-50% + ${slideX}px), -50%) scale(${scale})`;
  }
  
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform,
        opacity,
        width: 600,
        height: 400,
        borderRadius: 16,
        overflow: "hidden",
        boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
      }}
    >
      <img
        src={imageUrl}
        alt={alt}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </div>
  );
};

export const Engine = {
  // Primitives
  StaggeredList,
  SmartConnector,
  ElasticText,
  SpringCircle,
  SpringBox,
  SlideIn,
  PremiumBackground,
  GlowText,
  
  // Phase 2.5 - Sensory Bridge
  AudioTrack,
  AutoCaption,
  SceneTransition,
  
  // Phase 3 - Conceptual Visuals
  ProcessSteps,
  PartDiagram,
  DataFlow,
  ComparisonBox,
  Timeline,
  IconCluster,
  ConceptBox,
  
  // Typography & Config
  TYPOGRAPHY,
  SPRING_CONFIG,
  SPRING_PRESETS,
  MOTION_BLUR,
  
  // Font calculators
  calculateFontSize,
  calculateBodySize,
  
  // Layout helpers
  calculatePosition,
  createRow,
  createGrid,
  DEFAULT_GRID,
  
  // New: Text Gradient & Image Background
  TextGradient,
  ImageBackground,
  extractEntities,
  
  // Pexels Image Component
  PexelsImage: PexelsImageComponent,
  
  // =============== v4 STRUCTURAL COMPONENTS ===============
  Pool,
  Queue,
  LoadBalancer,
  Database: DbComponent,
  Cache: CacheComponent,
  SystemBox,
  
  // =============== v4 DATA VISUALIZATION ===============
  Gauge,
  Counter,
  StackChart,
  ProgressBar,
  
  // =============== v4 BRAND COMPONENTS ===============
  IntroCard,
  OutroCard,
  HookSlide,
  SectionDivider,
  AttributionBar,
  DEFAULT_BRAND,
  
  // =============== v4 ANIMATION PRIMITIVES ===============
  FlowLine,
  CounterUp,
  FillUp,
  CycleColors,
  StaggerIn,
};

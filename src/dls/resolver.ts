// ============================================
// DSL TO COMPONENT MAPPER (Phase 1 Integration)
// Converts VideoDSL JSON → High-Quality React Components
// ============================================

import React from "react";
import { useCurrentFrame } from "remotion";
import { VideoDSL, DSLElement, DSLScene, ElementType, AnimationConfig } from "./schema";
import { Engine, Point, TYPOGRAPHY, SPRING_CONFIG, calculateFontSize, calculateBodySize, SPRING_PRESETS } from "../components/engine";

// ============================================
// POSITION RESOLVER (with layout randomization)
// ============================================

type LayoutType = "center" | "top-weighted" | "bottom-weighted";

function resolvePosition(
  pos: DSLElement["position"], 
  containerWidth = 1080, 
  containerHeight = 1920,
  layoutType: LayoutType = "center"
): Point {
  const baseX = typeof pos.x === "number" ? pos.x : 
            pos.x === "center" ? containerWidth / 2 :
            pos.x === "left" ? containerWidth * 0.15 :
            pos.x === "right" ? containerWidth * 0.85 : 540;
            
  // Apply layout randomization to Y
  let baseY = typeof pos.y === "number" ? pos.y :
            pos.y === "center" ? containerHeight / 2 :
            pos.y === "top" ? containerHeight * 0.15 :
            pos.y === "bottom" ? containerHeight * 0.85 : 960;
  
  // Shift Y based on layout type for variety
  const yOffset = {
    "center": 0,
    "top-weighted": -80,
    "bottom-weighted": 80,
  }[layoutType];
  
  return { x: baseX, y: baseY + yOffset };
}

// ============================================
// SMART TIMING CALCULATOR
// ============================================

export function calculateSceneDuration(text: string, minFrames = 90, charsPerFrame = 3): number {
  const wordCount = text.split(/\s+/).length;
  const charCount = text.length;
  // More content = more time to read
  const calculated = Math.max(charCount / charsPerFrame, wordCount * 8);
  return Math.max(minFrames, Math.round(calculated));
}

// ============================================
// ANIMATION RESOLVER
// ============================================

function resolveAnimation(animation?: AnimationConfig) {
  if (!animation) return { delay: 0, config: SPRING_CONFIG.smooth };
  
  const configMap = {
    smooth: SPRING_CONFIG.smooth,
    bouncy: SPRING_CONFIG.bouncy,
    gentle: SPRING_CONFIG.gentle,
  };
  
  return {
    delay: animation.delay || 0,
    duration: animation.duration || 30,
    config: configMap[animation.easing || "smooth"],
    direction: animation.direction || "up",
  };
}

// ============================================
// STYLE RESOLVER
// ============================================

interface TextStyleResolved {
  fontSize?: number;
  color?: string;
  fontWeight?: string | number;
  letterSpacing?: string;
  textShadow?: string;
  textAlign?: "left" | "center" | "right";
}

interface ShapeStyleResolved {
  background?: string;
  borderColor?: string;
  borderWidth?: number;
  borderRadius?: number;
  padding?: number;
}

function resolveTextStyle(style?: DSLElement["style"]): TextStyleResolved {
  if (!style || typeof style === "string") return {};
  if ("fontSize" in style) {
    return {
      fontSize: style.fontSize,
      color: style.color,
      fontWeight: style.fontWeight,
      letterSpacing: style.letterSpacing || TYPOGRAPHY.letterSpacing.normal,
      textShadow: style.textShadow,
      textAlign: (style as any).align,
    };
  }
  return {};
}

function resolveShapeStyle(style?: DSLElement["style"]): ShapeStyleResolved {
  if (!style || typeof style === "string") return {};
  if ("background" in style) {
    return {
      background: style.background,
      borderColor: (style as any).border?.color,
      borderWidth: (style as any).border?.width,
      borderRadius: (style as any).border?.radius,
      padding: (style as any).padding,
    };
  }
  return {};
}

// ============================================
// ELEMENT RENDERERS (Phase 1 Primitives)
// ============================================

interface ElementRendererProps {
  element: DSLElement;
  theme: VideoDSL["theme"];
}

function renderElement(props: ElementRendererProps): React.ReactNode {
  const { element, theme } = props;
  const position = resolvePosition(element.position);
  const anim = resolveAnimation(element.animation);
  const textStyle = resolveTextStyle(element.style);
  const shapeStyle = resolveShapeStyle(element.style);
  
  switch (element.type) {
    case "text":
      // ElasticText with spring animation (Phase 1 primitive)
      return (
        <Engine.ElasticText
          key={element.id}
          text={element.content || ""}
          position={position}
          fontSize={textStyle.fontSize || 36}
          color={textStyle.color || theme.text}
          fontWeight={textStyle.fontWeight || "bold"}
          letterSpacing={textStyle.letterSpacing || TYPOGRAPHY.letterSpacing.normal}
          delay={anim.delay}
        />
      );
      
    case "glow_text":
      // GlowText with shadow (Phase 1 primitive)
      return (
        <Engine.GlowText
          key={element.id}
          text={element.content || ""}
          position={position}
          fontSize={textStyle.fontSize || 64}
          color={textStyle.color || theme.primary}
          letterSpacing={textStyle.letterSpacing || TYPOGRAPHY.letterSpacing.tight}
          glowIntensity="medium"
          delay={anim.delay}
        />
      );
      
    case "circle":
      // SpringCircle with bouncy entry (Phase 1 primitive)
      return (
        <Engine.SpringCircle
          key={element.id}
          position={position}
          radius={(element.size?.width as number) / 2 || 40}
          color={shapeStyle.background || theme.secondary}
          borderColor="#ffffff"
          borderWidth={3}
          delay={anim.delay}
        />
      );
      
    case "rect":
      // SpringBox with scale animation (Phase 1 primitive)
      return (
        <Engine.SpringBox
          key={element.id}
          position={position}
          width={(element.size?.width as number) || 400}
          height={(element.size?.height as number) || 80}
          background={shapeStyle.background || "#1a1a2e"}
          borderColor={shapeStyle.borderColor || theme.primary}
          borderWidth={shapeStyle.borderWidth || 2}
          borderRadius={shapeStyle.borderRadius || 8}
          delay={anim.delay}
          autoScale={true}
        >
          {element.children?.map((child, i) => 
            React.cloneElement(renderElement({ element: child, theme }) as React.ReactElement, { key: child.id || i })
          )}
        </Engine.SpringBox>
      );
      
    case "list":
      // StaggeredList with vertical spacing (Phase 1 primitive)
      const items = (element.content || "").split("|").filter(Boolean);
      return (
        <Engine.StaggeredList
          key={element.id}
          items={items}
          baseDelay={anim.delay}
          staggerFrames={anim.duration || 25}
          position={position}
          spacing={70}
          textStyle={{ 
            fontSize: textStyle.fontSize || 24,
            color: textStyle.color || theme.text,
          }}
        />
      );
      
    case "connector":
      // SmartConnector with spring draw (Phase 1 primitive)
      // Note: connectors need from/to positions - using position as midpoint
      return (
        <Engine.SmartConnector
          key={element.id}
          from={{ x: position.x - 100, y: position.y }}
          to={{ x: position.x + 100, y: position.y }}
          color={theme.primary}
          startDelay={anim.delay}
          label={element.label}
        />
      );
      
    case "code":
      return (
        <Engine.SpringBox
          key={element.id}
          position={position}
          width={(element.size?.width as number) || 400}
          height={(element.size?.height as number) || 50}
          background="#1e1e1e"
          borderColor={theme.primary}
          borderWidth={2}
          borderRadius={6}
          delay={anim.delay}
        >
          <div style={{ 
            fontFamily: TYPOGRAPHY.fontFamily, 
            fontSize: 18, 
            color: theme.primary,
            letterSpacing: "-0.01em"
          }}>
            {element.content}
          </div>
        </Engine.SpringBox>
      );
      
    case "group":
      return (
        <div key={element.id} style={{ position: "absolute", left: position.x, top: position.y }}>
          {element.children?.map((child, i) => 
            renderElement({ element: child, theme })
          )}
        </div>
      );
      
    default:
      return null;
  }
}

// ============================================
// SCENE RENDERER WITH PROPER TIMING
// ============================================

interface SceneRendererProps {
  scene: DSLScene;
  theme: VideoDSL["theme"];
  sceneStartFrame: number;
}

function SceneRenderer({ scene, theme, sceneStartFrame }: SceneRendererProps): React.ReactNode {
  return (
    <div style={{ display: "none" }}>
      {/* Scene is rendered globally - this is placeholder for scene-level logic */}
    </div>
  );
}

// ============================================
// MAIN COMPONENT (Zero Black Screen)
// ============================================

interface DSLToComponentsOptions {
  dsl: VideoDSL;
}

export function resolveDSLToComponents(options: DSLToComponentsOptions): React.FC {
  const { dsl } = options;
  const { metadata, theme, scenes } = dsl;
  
  // Calculate total duration and scene frame ranges
  const totalDuration = scenes.reduce((sum, s) => sum + s.duration, 0);
  
  // Build frame ranges for each scene (no gaps!)
  let currentFrame = 0;
  const sceneRanges: [number, number][] = scenes.map(scene => {
    const start = currentFrame;
    const end = start + scene.duration;
    currentFrame = end;
    return [start, end];
  });
  
  // Build the component
  const DSLVideo: React.FC = () => {
    const frame = useCurrentFrame();
    
    // Find active scene (zero gaps - frame always falls in some scene)
    let activeSceneIndex = 0;
    let localFrame = 0;
    
    for (let i = 0; i < sceneRanges.length; i++) {
      if (frame >= sceneRanges[i][0] && frame < sceneRanges[i][1]) {
        activeSceneIndex = i;
        localFrame = frame - sceneRanges[i][0];
        break;
      }
    }
    
    const activeScene = scenes[activeSceneIndex];
    
    // Global PremiumBackground (Phase 1 - Glassmorphism + grid + gradient)
    return (
      <Engine.PremiumBackground style="full">
        {activeScene.elements.map(element => 
          renderElement({ element, theme })
        )}
      </Engine.PremiumBackground>
    );
  };
  
  return DSLVideo;
}

// ============================================
// FULL PIPELINE
// ============================================

export interface GenerateVideoOptions {
  prompt: string;
  style?: "educational" | "startup" | "dark" | "tech";
  duration?: number;
}

export function generateVideoComponent(options: GenerateVideoOptions): React.FC {
  const { Parser } = require("./parser");
  const dsl = Parser.parsePromptToDSL(options.prompt, {
    style: options.style || "educational",
    duration: options.duration || 1080,
  });
  
  return resolveDSLToComponents({ dsl });
}

// ============================================
// EXPORTS
// ============================================

export const Resolver = {
  resolveDSLToComponents,
  resolvePosition,
  resolveAnimation,
  generateVideoComponent,
};
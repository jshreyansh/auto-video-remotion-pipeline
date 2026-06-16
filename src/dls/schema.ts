// ============================================
// VIDEO DSL (Domain Specific Language) - Schema Types
// ============================================

import { Point } from "../components/engine";

// ============================================
// CORE TYPES
// ============================================

export type VideoStyle = "educational" | "startup" | "dark" | "tech";

export type TransitionType = "none" | "slide_left" | "slide_right" | "slide_up" | "slide_down" | "zoom_in" | "fade";

export interface VideoMetadata {
  id: string;
  title: string;
  style: VideoStyle;
  resolution: { width: number; height: number };
  fps: number;
  duration: number; // in frames
}

// Audio configuration
export interface AudioConfig {
  backgroundMusic?: {
    src: string;
    volume: number; // 0-1
    loop: boolean;
  };
  voiceover?: {
    src: string;
    volume: number;
  };
}

// Caption configuration
export interface CaptionConfig {
  enabled: boolean;
  position?: Point;
  fontSize?: number;
  color?: string;
  highlightColor?: string;
}

// SCENE TYPES
export type SceneType = 
  | "intro"
  | "concept_explain"
  | "step_by_step"
  | "comparison"
  | "story"
  | "data_vis"
  | "summary";

// ELEMENT TYPES
export type ElementType =
  | "text"
  | "glow_text"
  | "circle"
  | "rect"
  | "arrow"
  | "connector"
  | "code"
  | "chart"
  | "list"
  | "image"
  | "group";

// ANIMATION TYPES
export type AnimationType =
  | "none"
  | "fade"
  | "slide"
  | "scale"
  | "spring"
  | "draw"
  | "word_reveal"
  | "typing"
  | "stagger"
  | "bounce";

export interface AnimationConfig {
  type: AnimationType;
  delay?: number;
  duration?: number;
  direction?: "left" | "right" | "up" | "down";
  easing?: "smooth" | "bouncy" | "gentle";
}

// ============================================
// POSITIONING
// ============================================

export interface Position {
  x: number | "center" | "left" | "right";
  y: number | "center" | "top" | "bottom";
  unit?: "px" | "%";
}

export interface Size {
  width?: number | "auto" | "90%";
  height?: number | "auto";
}

// ============================================
// STYLING
// ============================================

export interface TextStyle {
  fontSize?: number;
  fontWeight?: string | number;
  color?: string;
  letterSpacing?: string;
  textShadow?: string;
  align?: "left" | "center" | "right";
}

export interface ShapeStyle {
  background?: string;
  border?: { color: string; width: number; radius?: number };
  padding?: number;
}

// ============================================
// DSL ELEMENT
// ============================================

export interface DSLElement {
  id: string;
  type: ElementType;
  content?: string;
  position: Position;
  size?: Size;
  style?: TextStyle | ShapeStyle;
  animation?: AnimationConfig;
  children?: DSLElement[];
  
  // Special props
  label?: string;
  from?: string; // for connectors
  to?: string; // for connectors
  data?: unknown; // for charts
  language?: string; // for code blocks
}

// ============================================
// DSL SCENE
// ============================================

export interface DSLScene {
  id: string;
  type: SceneType;
  duration: number; // frames
  transition?: { 
    type: TransitionType; 
    duration: number; 
  };
  background?: {
    type: "solid" | "gradient";
    color?: string;
  };
  camera?: {
    mode: "static" | "pan" | "zoom" | "follow";
    target?: string;
  };
  elements: DSLElement[];
}

// ============================================
// FULL VIDEO DSL
// ============================================

export interface VideoDSL {
  version: "1.0";
  metadata: VideoMetadata;
  theme: {
    background: string;
    text: string;
    primary: string;
    accent: string;
    secondary: string;
  };
  scenes: DSLScene[];
  
  // Phase 2.5 - Sensory Bridge
  audio?: AudioConfig;
  captions?: CaptionConfig;
  
  // Scene transitions
  defaultTransition?: TransitionType;
}

// ============================================
// PARSER OPTIONS
// ============================================

export interface ParserOptions {
  style?: VideoStyle;
  duration?: number; // total frames
  fps?: number;
  resolution?: { width: number; height: number };
}

// ============================================
// EXAMPLE DSL OUTPUT
// ============================================

export const EXAMPLE_DSL: VideoDSL = {
  version: "1.0",
  metadata: {
    id: "api_explanation",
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
      id: "scene_1",
      type: "intro",
      duration: 150,
      background: { type: "solid", color: "#0a0a0a" },
      elements: [
        {
          id: "title",
          type: "glow_text",
          content: "What is an API?",
          position: { x: 540, y: 800 },
          style: { fontSize: 64, color: "#00ff88", letterSpacing: "-0.02em" },
          animation: { type: "spring", delay: 0 },
        },
      ],
    },
  ],
};
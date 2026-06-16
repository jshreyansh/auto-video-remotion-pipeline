// ============================================
// PROMPT TO DSL PARSER
// ============================================

import { 
  VideoDSL, 
  DSLScene, 
  DSLElement, 
  SceneType, 
  ElementType,
  AnimationConfig,
  VideoStyle,
  ParserOptions 
} from "./schema";

import { calculateFontSize, calculateSubtitleSize } from "../components/engine";

interface ParsedScene {
  type: SceneType;
  content: string;
  elements: string[];
}

// ============================================
// SCENE TYPE DETECTION
// ============================================

const SCENE_PATTERNS: { type: SceneType; keywords: string[] }[] = [
  { type: "intro", keywords: ["what is", "intro", "introduction", "explain", "hello", "welcome"] },
  { type: "concept_explain", keywords: ["means", "stands for", "definition", "is a", "is an"] },
  { type: "step_by_step", keywords: ["step", "first", "then", "process", "how to", "tutorial"] },
  { type: "comparison", keywords: ["vs", "versus", "compare", "difference", "without", "with"] },
  { type: "story", keywords: ["like", "imagine", "analogy", "metaphor", "example", "scenario"] },
  { type: "data_vis", keywords: ["data", "chart", "graph", "stats", "percentage", "show"] },
  { type: "summary", keywords: ["learned", "summary", "recap", "conclusion", "key takeaways", "finally"] },
];

function detectSceneType(prompt: string): SceneType {
  const lowerPrompt = prompt.toLowerCase();
  
  for (const pattern of SCENE_PATTERNS) {
    for (const keyword of pattern.keywords) {
      if (lowerPrompt.includes(keyword)) {
        return pattern.type;
      }
    }
  }
  
  return "concept_explain"; // default
}

// ============================================
// CONTENT EXTRACTION
// ============================================

function extractMainTopic(prompt: string): string {
  // Remove common question words and get the core topic
  const cleaned = prompt
    .replace(/^(what is|how do I|explain|describe|define)\s+(an?\s+)?/i, "")
    .replace(/\?$/, "")
    .trim();
  
  return cleaned || prompt;
}

function extractListItems(prompt: string): string[] {
  // Look for bullet points or numbered lists
  const bulletMatches = prompt.match(/[•\-\d\.]\s*([^\n]+)/g);
  if (bulletMatches) {
    return bulletMatches.map(item => item.replace(/^[•\-\d\.]\s*/, "").trim());
  }
  return [];
}

// ============================================
// DSL ELEMENT GENERATORS
// ============================================

function createTextElement(
  content: string,
  position: { x: number; y: number },
  style: "headline" | "body" | "label" = "body"
): DSLElement {
  const styles = {
    headline: { fontSize: 64, color: "#00ff88", letterSpacing: "-0.02em" as string },
    body: { fontSize: 32, color: "#ffffff" },
    label: { fontSize: 24, color: "#aaaaaa" },
  };
  
  return {
    id: `text_${Date.now()}`,
    type: "text",
    content,
    position: { x: position.x, y: position.y, unit: "px" },
    style: styles[style],
    animation: { type: "spring", delay: 0 },
  };
}

function createGlowTextElement(
  content: string,
  position: { x: number; y: number },
  color: string = "#00ff88"
): DSLElement {
  return {
    id: `glow_${Date.now()}`,
    type: "glow_text",
    content,
    position: { x: position.x, y: position.y, unit: "px" },
    style: {
      fontSize: 64,
      color,
      letterSpacing: "-0.02em" as string,
      textShadow: `0 0 20px ${color}50`,
    },
    animation: { type: "spring", delay: 0 },
  };
}

function createListElement(
  items: string[],
  position: { x: number; y: number }
): DSLElement {
  return {
    id: `list_${Date.now()}`,
    type: "list",
    content: items.join("|"), // delimiter for parsing
    position: { x: position.x, y: position.y, unit: "px" },
    style: { fontSize: 24, color: "#ffffff" },
    animation: { type: "stagger", delay: 30, duration: 20 },
  };
}

// ============================================
// SCENE BUILDERS
// ============================================

// ============================================
// SMART TIMING - Calculate scene duration based on content
// ============================================

function calculateSmartDuration(text: string): number {
  const wordCount = text.split(/\s+/).length;
  const charCount = text.length;
  // At 30fps, allow ~3 chars per frame for reading
  const baseFrames = Math.max(charCount / 3, wordCount * 10);
  // Minimum 90 frames (3 seconds), maximum 300 frames (10 seconds)
  return Math.min(300, Math.max(90, Math.round(baseFrames)));
}

function buildIntroScene(topic: string): DSLScene {
  const title = `What is ${topic}?`;
  const subtitle = "A simple explanation";
  const totalContent = title + " " + subtitle;
  
  const elements: DSLElement[] = [];
  
  // Use dynamic font sizing
  const titleSize = calculateFontSize(title);
  const subtitleSize = calculateSubtitleSize(titleSize);
  
  // Title with gradient
  elements.push({
    id: "title",
    type: "glow_text",
    content: title,
    position: { x: 540, y: 750 },
    style: { fontSize: titleSize, color: "#00ff88", letterSpacing: "-0.03em" },
    animation: { type: "spring", delay: 0 },
  });
  
  // Subtitle
  elements.push(createTextElement(subtitle, { x: 540, y: 920 }, "label"));
  
  return {
    id: "scene_intro",
    type: "intro",
    duration: calculateSmartDuration(totalContent),
    background: { type: "solid", color: "#0a0a0a" },
    elements,
  };
}

function buildConceptScene(topic: string): DSLScene {
  const elements: DSLElement[] = [];
  
  // Acronym
  const acronym = topic.split(" ")[0].toUpperCase();
  elements.push(createGlowTextElement(acronym, { x: 540, y: 600 }, "#00ff88"));
  
  // Full form box
  elements.push({
    id: `box_${Date.now()}`,
    type: "rect",
    position: { x: 540, y: 800, unit: "px" },
    size: { width: 450, height: 80 },
    style: {
      background: "#1a1a2e",
      border: { color: "#00ff88", width: 3, radius: 12 },
    },
    animation: { type: "scale", delay: 40 },
    children: [
      {
        id: "fullform",
        type: "text",
        content: topic,
        position: { x: 225, y: 40, unit: "px" },
        style: { fontSize: 22, color: "#ffffff" },
      },
    ],
  });
  
  return {
    id: "scene_concept",
    type: "concept_explain",
    duration: 210,
    background: { type: "solid", color: "#0a0a0a" },
    elements,
  };
}

function buildComparisonScene(positive: string[], negative: string[]): DSLScene {
  const elements: DSLElement[] = [];
  
  // Title
  elements.push(createGlowTextElement("Without vs With", { x: 540, y: 200 }, "#00ff88"));
  
  // Left (negative)
  elements.push(createTextElement("❌ WITHOUT", { x: 540, y: 350 }, "label"));
  elements.push(createListElement(negative.map(i => `❌ ${i}`), { x: 540, y: 420 }));
  
  // Right (positive) - delayed
  elements.push({
    id: "right_panel_delayed",
    type: "group",
    position: { x: 540, y: 850, unit: "px" },
    animation: { type: "fade", delay: 80 },
  });
  elements.push(createTextElement("✅ WITH", { x: 540, y: 850 }, "label"));
  elements.push(createListElement(positive.map(i => `✅ ${i}`), { x: 540, y: 920 }));
  
  return {
    id: "scene_comparison",
    type: "comparison",
    duration: 180,
    background: { type: "solid", color: "#0a0a0a" },
    elements,
  };
}

function buildSummaryScene(takeaways: string[]): DSLScene {
  const elements: DSLElement[] = [];
  
  // Title
  elements.push(createGlowTextElement("What We Learned", { x: 540, y: 400 }, "#00ff88"));
  
  // List
  elements.push(createListElement(takeaways, { x: 540, y: 600 }));
  
  return {
    id: "scene_summary",
    type: "summary",
    duration: 120,
    background: { type: "solid", color: "#0a0a0a" },
    elements,
  };
}

// ============================================
// MAIN PARSER FUNCTION
// ============================================

export function parsePromptToDSL(
  prompt: string,
  options: ParserOptions = {}
): VideoDSL {
  const {
    style = "educational",
    duration = 1080,
    fps = 30,
    resolution = { width: 1080, height: 1920 },
  } = options;
  
  const topic = extractMainTopic(prompt);
  const sceneType = detectSceneType(prompt);
  
  // Theme based on style
  const themes: Record<VideoStyle, VideoDSL["theme"]> = {
    educational: {
      background: "#0a0a0a",
      text: "#ffffff",
      primary: "#00ff88",
      accent: "#ff00ff",
      secondary: "#3498db",
    },
    startup: {
      background: "#ffffff",
      text: "#1a1a1a",
      primary: "#0066ff",
      accent: "#ff6600",
      secondary: "#2ecc71",
    },
    dark: {
      background: "#000000",
      text: "#ffffff",
      primary: "#ffffff",
      accent: "#ffff00",
      secondary: "#ff4444",
    },
    tech: {
      background: "#0d1117",
      text: "#c9d1d9",
      primary: "#58a6ff",
      accent: "#f78166",
      secondary: "#7ee787",
    },
  };
  
  // Build scenes based on prompt content
  const scenes: DSLScene[] = [];
  
  // Always start with intro
  scenes.push(buildIntroScene(topic));
  
  // Add concept scene for definitions
  if (sceneType === "concept_explain" || sceneType === "intro") {
    scenes.push(buildConceptScene(topic));
  }
  
  // Add comparison if keywords present
  if (prompt.toLowerCase().includes("vs") || prompt.toLowerCase().includes("without")) {
    scenes.push(buildComparisonScene(
      ["Standard interface", "Easy to scale", "Flexible"],
      ["Manual integration", "Hard to maintain", "Brittle"]
    ));
  }
  
  // Add summary
  scenes.push(buildSummaryScene([
    "APIs enable software to communicate",
    "They act as intermediaries",
    "APIs power modern software",
  ]));
  
  return {
    version: "1.0",
    metadata: {
      id: `video_${Date.now()}`,
      title: `What is ${topic}?`,
      style,
      resolution,
      fps,
      duration,
    },
    theme: themes[style],
    scenes,
  };
}

// ============================================
// EXPORTS
// ============================================

export const Parser = {
  parsePromptToDSL,
  detectSceneType,
  extractMainTopic,
  extractListItems,
};
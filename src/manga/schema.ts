// ============================================
// MANGA VIDEO PIPELINE - SCHEMA
// ============================================

export type Language = "ja" | "en" | "es" | "fr" | "de" | "ko" | "zh";

export interface MangaPage {
  pageNumber: number;
  imagePath: string;
  width: number;
  height: number;
}

export interface MangaPanel {
  id: string;
  pageIndex: number;
  panelIndex: number;
  // Bounding box (normalized 0-1)
  x: number;
  y: number;
  width: number;
  height: number;
  // Extracted text
  originalText: string;
  translatedText: string;
  // Position in panel (for OCR)
  textRegion?: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
}

export interface MangaScene {
  sceneId: string;
  sourcePages: number[]; // Page indices
  panels: MangaPanel[];
  // Display config
  layout: "full-page" | "split" | "panel-focus" | "story";
  // Timing
  duration: number; // frames
  audioFile?: string;
  // Narration
  narrationText: string;
  subtitles: SubtitleEntry[];
}

export interface SubtitleEntry {
  id: string;
  startFrame: number;
  endFrame: number;
  text: string;
  translation?: string;
}

export interface MangaVideoConfig {
  // Source
  pdfPath: string;
  sourceLanguage: Language;
  targetLanguage: Language;
  // Output
  resolution: { width: number; height: number };
  fps: number;
  // Style
  template: "full-page" | "split" | "panel-focus" | "story";
  // Font
  fontFamily: string;
  subtitlePosition: "top" | "bottom" | "below-image";
  // Voiceover
  voiceoverEnabled: boolean;
  voiceoverVoice?: string;
  voiceoverSpeed?: number;
  // Music
  backgroundMusic?: string;
  musicVolume: number;
  // Effect
  panelTransitionDuration: number;
}

export interface MangaVideoOutput {
  videoPath: string;
  scenes: MangaScene[];
  duration: number;
  metadata: {
    pagesProcessed: number;
    scenesCreated: number;
    totalSubtitles: number;
  };
}

// ============================================
// DEFAULT CONFIG
// ============================================

export const DEFAULT_MANGA_CONFIG: Partial<MangaVideoConfig> = {
  resolution: { width: 1080, height: 1920 },
  fps: 30,
  sourceLanguage: "ja",
  targetLanguage: "en",
  template: "full-page",
  fontFamily: "Figtree",
  subtitlePosition: "below-image",
  voiceoverEnabled: false,
  musicVolume: 0.3,
  panelTransitionDuration: 30,
};

export const LAYOUT_PRESETS = {
  "full-page": {
    imageHeight: 0.75, // 75% of screen
    subtitleHeight: 0.20,
    margin: 20,
  },
  "split": {
    imageWidth: 0.50, // 50% left panel
    textWidth: 0.45,
    gap: 20,
  },
  "panel-focus": {
    panelScale: 1.0,
    transitionFrames: 30,
  },
  "story": {
    panelsPerScene: 3,
    transitionFrames: 20,
  },
};
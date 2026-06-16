// ============================================
// MANGA MODULE - Main Entry Point
// ============================================

// Schema & Types
export * from "./schema";

// Extractor
export { extractMangaPages, detectPanels, cropPanel, copyToPublic } from "./extractor";

// OCR & Translation
export { 
  extractTextFromPage, 
  extractPanelText, 
  translateText,
  simpleTranslate,
  TranslationResult 
} from "./ocr";

// TTS & Voiceover
export {
  generateTTS,
  generateNarrationScript,
  chunkText,
  TTS_VOICES,
  TTSResult,
  SpeechConfig,
} from "./tts";

// Composer
export {
  composeScene,
  calculateTotalDuration,
  generateTimeline,
  TimelineEntry,
} from "./composer";

// Templates
export { FullPageTemplate } from "./full-page";
export { SplitTemplate } from "./split";
export { PanelFocusTemplate } from "./panel-focus";
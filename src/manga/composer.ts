// ============================================
// MANGA SCENE COMPOSER - Assembles Video Scenes
// ============================================

import { MangaScene, MangaPanel, SubtitleEntry, MangaVideoConfig, LAYOUT_PRESETS } from "./schema";
import { extractMangaPages, detectPanels, copyToPublic } from "./extractor";
import { extractTextFromPage, extractPanelText, translateText } from "./ocr";
import { generateTTS, generateNarrationScript, SpeechConfig, toWebSpeechOptions } from "./tts";
import fs from "fs";
import path from "path";

interface ComposerOptions {
  outputDir: string;
  publicDir: string;
  config: MangaVideoConfig;
}

// Generate a scene from manga pages
export async function composeScene(
  pages: { pageNumber: number; imagePath: string }[],
  layout: MangaScene["layout"],
  options: ComposerOptions
): Promise<MangaScene[]> {
  const scenes: MangaScene[] = [];
  
  switch (layout) {
    case "full-page":
      return await composeFullPage(pages, options);
    case "split":
      return await composeSplit(pages, options);
    case "panel-focus":
      return await composePanelFocus(pages, options);
    case "story":
      return await composeStory(pages, options);
    default:
      return await composeFullPage(pages, options);
  }
}

// ============================================
// LAYOUT: FULL PAGE (Manga page + subtitle below)
// ============================================

async function composeFullPage(
  pages: { pageNumber: number; imagePath: string }[],
  options: ComposerOptions
): Promise<MangaScene[]> {
  const scenes: MangaScene[] = [];
  const { config, publicDir, outputDir } = options;
  
  const IMAGE_HEIGHT = 0.72; // 72% for manga page
  const SUBTITLE_MARGIN = 40;
  
  for (let i = 0; i < pages.length; i++) {
    const page = pages[i];
    
    // Copy page to public folder
    const publicPath = await copyToPublic(page.imagePath, page.pageNumber, publicDir);
    
    // Extract text from page
    const ocrResult = await extractTextFromPage(page.imagePath, config.sourceLanguage);
    
    // Translate panel texts
    const translatedPanels = await Promise.all(
      ocrResult.panels.map(async (p) => {
        const result = await translateText(
          p.text,
          config.sourceLanguage,
          config.targetLanguage
        );
        return {
          panelIndex: p.panelIndex,
          originalText: p.text,
          translatedText: result.translated,
        };
      })
    );
    
    // Generate narration
    const narration = generateNarrationScript(translatedPanels);
    
    // Generate TTS if enabled
    let audioFile: string | undefined;
    if (config.voiceoverEnabled) {
      const ttsResult = await generateTTS(
        narration,
        path.join(outputDir, "audio"),
        config.voiceoverVoice || "en_male",
        config.voiceoverSpeed || 1.0
      );
      audioFile = ttsResult.audioPath;
    }
    
    // Create subtitle entries
    const subtitles: SubtitleEntry[] = translatedPanels
      .filter(p => p.translatedText && !p.translatedText.startsWith("["))
      .map((p, idx) => ({
        id: `subtitle-${i}-${idx}`,
        startFrame: idx * 90, // 3 seconds per subtitle
        endFrame: (idx + 1) * 90,
        text: p.translatedText,
      }));
    
    const duration = Math.max(180, subtitles.length * 90 + 30); // Min 6 seconds
    
    scenes.push({
      sceneId: `scene-full-${page.pageNumber}`,
      sourcePages: [page.pageNumber],
      panels: translatedPanels.map((p, idx) => ({
        id: `panel-${page.pageNumber}-${idx}`,
        pageIndex: i,
        panelIndex: idx,
        x: 0,
        y: 0,
        width: 1,
        height: 1,
        originalText: p.originalText,
        translatedText: p.translatedText,
      })),
      layout: "full-page",
      duration,
      audioFile,
      narrationText: narration,
      subtitles,
    });
  }
  
  return scenes;
}

// ============================================
// LAYOUT: SPLIT (Page on left, text on right)
// ============================================

async function composeSplit(
  pages: { pageNumber: number; imagePath: string }[],
  options: ComposerOptions
): Promise<MangaScene[]> {
  // Similar to full-page but with split layout
  const basicScenes = await composeFullPage(pages, options);
  
  // Update layout type
  return basicScenes.map(scene => ({
    ...scene,
    layout: "split" as const,
  }));
}

// ============================================
// LAYOUT: PANEL FOCUS (One panel at a time with zoom)
// ============================================

async function composePanelFocus(
  pages: { pageNumber: number; imagePath: string }[],
  options: ComposerOptions
): Promise<MangaScene[]> {
  const scenes: MangaScene[] = [];
  const { config, publicDir, outputDir } = options;
  
  for (let i = 0; i < pages.length; i++) {
    const page = pages[i];
    const publicPath = await copyToPublic(page.imagePath, page.pageNumber, publicDir);
    
    // Detect panels on this page
    const detectedPanels = await detectPanels(page.imagePath);
    
    // Process each panel
    for (let p = 0; p < detectedPanels.length; p++) {
      const region = detectedPanels[p];
      
      // OCR this panel
      const text = await extractPanelText(page.imagePath, region);
      const translation = await translateText(text, config.sourceLanguage, config.targetLanguage);
      
      const duration = 120; // 4 seconds per panel
      
      scenes.push({
        sceneId: `scene-focus-${page.pageNumber}-${p}`,
        sourcePages: [page.pageNumber],
        panels: [{
          id: `panel-${page.pageNumber}-${p}`,
          pageIndex: i,
          panelIndex: p,
          x: region.x,
          y: region.y,
          width: region.width,
          height: region.height,
          originalText: text,
          translatedText: translation.translated,
        }],
        layout: "panel-focus",
        duration,
        narrationText: translation.translated,
        subtitles: [{
          id: `subtitle-${page.pageNumber}-${p}`,
          startFrame: 0,
          endFrame: duration,
          text: translation.translated,
        }],
      });
    }
  }
  
  return scenes;
}

// ============================================
// LAYOUT: STORY (Multiple panels with narration)
// ============================================

async function composeStory(
  pages: { pageNumber: number; imagePath: string }[],
  options: ComposerOptions
): Promise<MangaScene[]> {
  const panelsPerScene = 3;
  const scenes: MangaScene[] = [];
  const { config, publicDir, outputDir } = options;
  
  // Group pages into scenes
  for (let i = 0; i < pages.length; i += 2) {
    const pageGroups = pages.slice(i, i + 2);
    
    // Collect all panel texts
    const allPanels: {
      pageIndex: number;
      panelIndex: number;
      originalText: string;
      translatedText: string;
    }[] = [];
    
    for (const page of pageGroups) {
      const publicPath = await copyToPublic(page.imagePath, page.pageNumber, publicDir);
      const ocrResult = await extractTextFromPage(page.imagePath, config.sourceLanguage);
      
      for (let p = 0; p < ocrResult.panels.length; p++) {
        const panelText = ocrResult.panels[p].text;
        const translation = await translateText(panelText, config.sourceLanguage, config.targetLanguage);
        
        allPanels.push({
          pageIndex: page.pageNumber - 1,
          panelIndex: p,
          originalText: panelText,
          translatedText: translation.translated,
        });
      }
    }
    
    const narration = generateNarrationScript(allPanels);
    const duration = Math.max(240, allPanels.length * 80);
    
    scenes.push({
      sceneId: `scene-story-${i}`,
      sourcePages: pageGroups.map(p => p.pageNumber),
      panels: allPanels.map((p, idx) => ({
        id: `panel-${idx}`,
        pageIndex: p.pageIndex,
        panelIndex: p.panelIndex,
        x: 0,
        y: 0,
        width: 1,
        height: 1,
        originalText: p.originalText,
        translatedText: p.translatedText,
      })),
      layout: "story",
      duration,
      narrationText: narration,
      subtitles: allPanels.map((p, idx) => ({
        id: `subtitle-${idx}`,
        startFrame: idx * 80,
        endFrame: (idx + 1) * 80,
        text: p.translatedText,
      })),
    });
  }
  
  return scenes;
}

// ============================================
// UTILITY: Calculate Total Duration
// ============================================

export function calculateTotalDuration(scenes: MangaScene[]): number {
  return scenes.reduce((sum, scene) => sum + scene.duration, 0);
}

// ============================================
// UTILITY: Generate Scene Timeline
// ============================================

export interface TimelineEntry {
  sceneId: string;
  startFrame: number;
  endFrame: number;
  layout: MangaScene["layout"];
  page: number;
  narration: string;
}

export function generateTimeline(scenes: MangaScene[]): TimelineEntry[] {
  let frame = 0;
  return scenes.map(scene => {
    const entry: TimelineEntry = {
      sceneId: scene.sceneId,
      startFrame: frame,
      endFrame: frame + scene.duration,
      layout: scene.layout,
      page: scene.sourcePages[0],
      narration: scene.narrationText,
    };
    frame += scene.duration;
    return entry;
  });
}
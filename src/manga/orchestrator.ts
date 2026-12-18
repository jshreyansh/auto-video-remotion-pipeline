// ============================================
// MANGA VIDEO ORCHESTRATOR - Main API
// ============================================

import fs from "fs";
import path from "path";
import { MangaVideoConfig, MangaVideoOutput, MangaScene, MangaPage } from "./schema";
import { extractMangaPages } from "./extractor";
import { composeScene, calculateTotalDuration, generateTimeline } from "./composer";
import { FullPageTemplate, SplitTemplate, PanelFocusTemplate } from "./templates";
import React from "react";
import { registerRoot, Composition, useCurrentFrame, useVideoConfig } from "remotion";

const DEFAULT_CONFIG: Partial<MangaVideoConfig> = {
  resolution: { width: 1080, height: 1920 },
  fps: 30,
  sourceLanguage: "ja",
  targetLanguage: "en",
  template: "full-page",
  fontFamily: "Figtree",
  subtitlePosition: "bottom",
  voiceoverEnabled: false,
  musicVolume: 0.3,
  panelTransitionDuration: 30,
};

// ============================================
// MAIN ORCHESTRATOR CLASS
// ============================================

export class MangaVideoGenerator {
  private config: MangaVideoConfig;
  private pages: MangaPage[] = [];
  private scenes: MangaScene[] = [];
  private outputDir: string;
  private publicDir: string;
  
  constructor(
    pdfPath: string,
    outputDir: string = "./out",
    publicDir: string = "./public",
    partialConfig?: Partial<MangaVideoConfig>
  ) {
    // Merge configs
    this.config = {
      ...DEFAULT_CONFIG,
      pdfPath,
      ...partialConfig,
    } as MangaVideoConfig;
    
    this.outputDir = outputDir;
    this.publicDir = publicDir;
  }
  
  // Run the complete pipeline
  async generate(): Promise<MangaVideoOutput> {
    console.log("🎬 Starting Manga Video Pipeline...");
    console.log(`📄 Source: ${this.config.pdfPath}`);
    console.log(`📐 Resolution: ${this.config.resolution.width}x${this.config.resolution.height}`);
    console.log(`🎭 Template: ${this.config.template}`);
    
    // Step 1: Extract pages from PDF
    console.log("\n📑 Step 1: Extracting pages from PDF...");
    const pagesDir = path.join(this.outputDir, "pages");
    this.pages = await extractMangaPages(this.config.pdfPath, pagesDir);
    console.log(`✅ Extracted ${this.pages.length} pages`);
    
    // Step 2: Compose scenes
    console.log("\n🎬 Step 2: Composing video scenes...");
    const composerOptions = {
      outputDir: this.outputDir,
      publicDir: this.publicDir,
      config: this.config,
    };
    
    this.scenes = await composeScene(this.pages, this.config.template, composerOptions);
    console.log(`✅ Created ${this.scenes.length} scenes`);
    
    // Calculate total duration
    const totalDuration = calculateTotalDuration(this.scenes);
    console.log(`⏱️ Total duration: ${(totalDuration / this.config.fps).toFixed(1)}s`);
    
    // Step 3: Generate timeline
    console.log("\n📅 Step 3: Generating timeline...");
    const timeline = generateTimeline(this.scenes);
    
    console.log("\n✅ Pipeline complete!");
    console.log(`   - ${this.pages.length} manga pages processed`);
    console.log(`   - ${this.scenes.length} scenes created`);
    console.log(`   - ${timeline.length} timeline entries`);
    
    return {
      videoPath: "", // Will be set by render step
      scenes: this.scenes,
      duration: totalDuration,
      metadata: {
        pagesProcessed: this.pages.length,
        scenesCreated: this.scenes.length,
        totalSubtitles: this.scenes.reduce((sum, s) => sum + s.subtitles.length, 0),
      },
    };
  }
  
  // Get scenes for rendering
  getScenes(): MangaScene[] {
    return this.scenes;
  }
  
  // Get config
  getConfig(): MangaVideoConfig {
    return this.config;
  }
  
  // Get page count
  getPageCount(): number {
    return this.pages.length;
  }
  
  // Get scene count
  getSceneCount(): number {
    return this.scenes.length;
  }
}

// ============================================
// CONVENIENCE FUNCTION
// ============================================

export async function generateMangaVideo(
  pdfPath: string,
  outputDir?: string,
  config?: Partial<MangaVideoConfig>
): Promise<MangaVideoOutput> {
  const generator = new MangaVideoGenerator(
    pdfPath,
    outputDir,
    undefined,
    config
  );
  
  return generator.generate();
}

// ============================================
// REACT COMPONENT - MangaVideoComposition
// ============================================

interface MangaCompositionProps {
  scenes: MangaScene[];
  config: MangaVideoConfig;
}

const MangaVideoComposition: React.FC<MangaCompositionProps> = ({ scenes, config }) => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  
  // Find active scene
  let frameOffset = 0;
  let activeScene: MangaScene | null = null;
  
  for (const scene of scenes) {
    if (frame < frameOffset + scene.duration) {
      activeScene = scene;
      break;
    }
    frameOffset += scene.duration;
  }
  
  if (!activeScene) {
    activeScene = scenes[scenes.length - 1];
  }
  
  // Render based on layout
  const imagePath = `/manga-page-${activeScene.sourcePages[0]}.png`;
  
  switch (activeScene.layout) {
    case "full-page":
      return (
        <FullPageTemplate
          imagePath={imagePath}
          subtitles={activeScene.subtitles.map(s => ({
            startFrame: s.startFrame + frameOffset,
            endFrame: s.endFrame + frameOffset,
            text: s.text,
          }))}
          config={{
            fps,
            width,
            height,
            fontFamily: config.fontFamily,
            subtitleColor: "#00ff88",
            backgroundColor: "#0a0a0a",
          }}
        />
      );
      
    case "split":
      return (
        <SplitTemplate
          imagePath={imagePath}
          translatedPanels={activeScene.panels.map(p => ({
            originalText: p.originalText,
            translatedText: p.translatedText,
          }))}
          config={{
            fps,
            width,
            height,
            fontFamily: config.fontFamily,
            textColor: "#ffffff",
            backgroundColor: "#0a0a0a",
            accentColor: "#00ff88",
          }}
        />
      );
      
    case "panel-focus":
      const panel = activeScene.panels[0];
      return (
        <PanelFocusTemplate
          imagePath={imagePath}
          panelRegion={{
            x: panel.x,
            y: panel.y,
            width: panel.width,
            height: panel.height,
          }}
          subtitle={panel.translatedText}
          config={{
            fps,
            width,
            height,
            fontFamily: config.fontFamily,
            subtitleColor: "#ffffff",
            backgroundColor: "#0a0a0a",
            accentColor: "#00ff88",
          }}
        />
      );
      
    default:
      return null;
  }
};

// ============================================
// REGISTER COMPOSITION
// ============================================

registerRoot(() => (
  <Composition
    id="MangaVideo"
    component={() => (
      <MangaVideoComposition
        scenes={[]}
        config={DEFAULT_CONFIG as any}
      />
    )}
    durationInFrames={300}
    fps={30}
    width={1080}
    height={1920}
  />
));

export { MangaVideoComposition };
export default MangaVideoGenerator;
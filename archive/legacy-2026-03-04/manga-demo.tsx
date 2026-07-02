/**
 * Manga Video Demo - Shows the pipeline in action
 * 
 * This creates a sample manga video without requiring an actual PDF
 * In production, pass a real manga PDF to generateMangaVideo()
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, useVideoConfig } from "remotion";
import { MangaScene, MangaVideoConfig, DEFAULT_MANGA_CONFIG } from "./src/manga/schema";

// Demo scene data
const DEMO_PANELS = [
  { originalText: "オイラ、何とかするんだ！", translatedText: "I'll handle this somehow!" },
  { originalText: "見たか、あれが...", translatedText: "Did you see that?" },
  { originalText: "いや、正直俺も...", translatedText: "No way, honestly I..." },
  { originalText: "でも、結果はこうだ", translatedText: "But the result is this" },
  { originalText: "次に、何する？", translatedText: "So, what's next?" },
  { originalText: "...", translatedText: "..." },
];

// Sample scenes
const DEMO_SCENES: MangaScene[] = [
  // Scene 1: Full page intro
  {
    sceneId: "demo-scene-1",
    sourcePages: [1],
    panels: DEMO_PANELS.slice(0, 2).map((p, i) => ({
      id: `panel-1-${i}`,
      pageIndex: 0,
      panelIndex: i,
      x: i * 0.5,
      y: 0,
      width: 0.5,
      height: 0.5,
      originalText: p.originalText,
      translatedText: p.translatedText,
    })),
    layout: "full-page",
    duration: 180,
    narrationText: "I'll handle this somehow! Did you see that?",
    subtitles: [
      { id: "sub-1-1", startFrame: 0, endFrame: 90, text: "I'll handle this somehow!" },
      { id: "sub-1-2", startFrame: 90, endFrame: 180, text: "Did you see that?" },
    ],
  },
  // Scene 2: Split layout
  {
    sceneId: "demo-scene-2",
    sourcePages: [1],
    panels: DEMO_PANELS.slice(2, 4).map((p, i) => ({
      id: `panel-2-${i}`,
      pageIndex: 0,
      panelIndex: i,
      x: i * 0.5,
      y: 0.5,
      width: 0.5,
      height: 0.5,
      originalText: p.originalText,
      translatedText: p.translatedText,
    })),
    layout: "split",
    duration: 180,
    narrationText: "No way, honestly I... But the result is this",
    subtitles: [
      { id: "sub-2-1", startFrame: 0, endFrame: 90, text: "No way, honestly I..." },
      { id: "sub-2-2", startFrame: 90, endFrame: 180, text: "But the result is this" },
    ],
  },
  // Scene 3: Panel focus
  {
    sceneId: "demo-scene-3",
    sourcePages: [2],
    panels: [{
      id: "panel-3-0",
      pageIndex: 1,
      panelIndex: 0,
      x: 0.1,
      y: 0.2,
      width: 0.4,
      height: 0.35,
      originalText: "次に、何する？",
      translatedText: "So, what's next?",
    }],
    layout: "panel-focus",
    duration: 150,
    narrationText: "So what's next?",
    subtitles: [
      { id: "sub-3-1", startFrame: 0, endFrame: 150, text: "So, what's next?" },
    ],
  },
  // Scene 4: Summary
  {
    sceneId: "demo-scene-4",
    sourcePages: [2],
    panels: DEMO_PANELS.slice(4).map((p, i) => ({
      id: `panel-4-${i}`,
      pageIndex: 1,
      panelIndex: i,
      x: 0,
      y: 0,
      width: 1,
      height: 1,
      originalText: p.originalText,
      translatedText: p.translatedText,
    })),
    layout: "full-page",
    duration: 180,
    narrationText: "And then... silence.",
    subtitles: [
      { id: "sub-4-1", startFrame: 0, endFrame: 180, text: "To be continued..." },
    ],
  },
];

// ============================================
// VIDEO COMPONENT
// ============================================

const MangaDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  
  // Find active scene
  let frameOffset = 0;
  let activeScene: MangaScene | null = null;
  let sceneFrame = 0;
  
  for (const scene of DEMO_SCENES) {
    if (frame < frameOffset + scene.duration) {
      activeScene = scene;
      sceneFrame = frame - frameOffset;
      break;
    }
    frameOffset += scene.duration;
  }
  
  if (!activeScene) {
    activeScene = DEMO_SCENES[DEMO_SCENES.length - 1];
    sceneFrame = activeScene.duration - 1;
  }
  
  // Colors
  const theme = {
    primary: "#00ff88",
    accent: "#ff00ff",
    background: "#0a0a0a",
    text: "#ffffff",
  };
  
  // Get current subtitle
  const currentSubtitle = activeScene.subtitles.find(
    s => sceneFrame >= s.startFrame && sceneFrame < s.endFrame
  );
  
  // Animation values
  const introProgress = Math.min(sceneFrame / 30, 1);
  const subtitleScale = sceneFrame < 20 ? sceneFrame / 20 : 1;
  
  // Render based on layout
  if (activeScene.layout === "panel-focus") {
    // Panel focus: show zoomed panel
    const panel = activeScene.panels[0];
    const zoom = 1 + (sceneFrame / 60) * 0.3;
    
    return (
      <div style={{ width, height, backgroundColor: theme.background, position: "relative" }}>
        {/* Darkened background */}
        <div style={{ 
          position: "absolute", 
          top: 0, 
          left: 0, 
          width: "100%", 
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.5)",
        }} />
        
        {/* Sample manga page placeholder */}
        <div style={{
          position: "absolute",
          top: "25%",
          left: "27%",
          width: "45%",
          height: "45%",
          background: `linear-gradient(135deg, #1a1a2e 0%, #2d2d44 100%)`,
          transform: `scale(${zoom})`,
          borderRadius: 4,
          boxShadow: `0 0 ${30 + sceneFrame * 0.5}px rgba(0,255,136,0.3)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}>
          {/* Panel outline */}
          <div style={{
            position: "absolute",
            top: `${panel.y * 100}%`,
            left: `${panel.x * 100}%`,
            width: `${panel.width * 100}%`,
            height: `${panel.height * 100}%`,
            border: `3px solid ${theme.primary}`,
            borderRadius: 2,
          }} />
          <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 14 }}>Manga Page</span>
        </div>
        
        {/* Subtitle */}
        {currentSubtitle && (
          <div style={{
            position: "absolute",
            bottom: 80,
            left: "50%",
            transform: `translateX(-50%) scale(${subtitleScale})`,
            backgroundColor: "rgba(0,0,0,0.85)",
            padding: "16px 32px",
            borderRadius: 12,
            border: `2px solid ${theme.primary}`,
            fontSize: 24,
            color: theme.text,
            fontFamily: "Geist, sans-serif",
          }}>
            {currentSubtitle.text}
          </div>
        )}
      </div>
    );
  }
  
  // Full page / Split layout
  return (
    <div style={{ 
      width, 
      height, 
      backgroundColor: theme.background, 
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Animated background */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: `
          radial-gradient(ellipse at 20% 20%, rgba(0,255,136,0.1) 0%, transparent 50%),
          radial-gradient(ellipse at 80% 80%, rgba(255,0,255,0.08) 0%, transparent 50%),
          linear-gradient(180deg, #0a0a0a 0%, #121218 100%)
        `,
        transform: `scale(${1 + frame * 0.00005})`,
      }} />
      
      {/* Page indicator */}
      <div style={{
        position: "absolute",
        top: 30,
        right: 40,
        fontSize: 14,
        color: "rgba(255,255,255,0.4)",
        fontFamily: "Geist, sans-serif",
      }}>
        Page {activeScene.sourcePages[0]}
      </div>
      
      {/* Title */}
      <div style={{
        position: "absolute",
        top: 30,
        left: 40,
        fontSize: 18,
        color: theme.primary,
        fontFamily: "Geist, sans-serif",
        letterSpacing: "0.1em",
        textTransform: "uppercase",
      }}>
        {activeScene.layout === "split" ? "Translation" : "Manga Scene"}
      </div>
      
      {/* Main content area */}
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: `translate(-50%, -50%) scale(${introProgress})`,
        opacity: introProgress,
        transition: "all 0.5s ease",
      }}>
        {/* Manga page placeholder */}
        <div style={{
          width: activeScene.layout === "split" ? width * 0.42 : width * 0.85,
          height: activeScene.layout === "split" ? height * 0.75 : height * 0.70,
          background: `linear-gradient(135deg, #1a1a2e 0%, #252538 100%)`,
          borderRadius: 12,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          border: "1px solid rgba(255,255,255,0.1)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
        }}>
          {/* Panel grid */}
          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(2, 1fr)", 
            gap: 8,
            width: "90%",
            height: "80%",
          }}>
            {activeScene.panels.slice(0, 4).map((panel, i) => (
              <div key={i} style={{
                background: i % 2 === 0 ? "#1f1f2f" : "#252535",
                borderRadius: 4,
                border: "1px solid rgba(255,255,255,0.05)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                minHeight: 60,
              }}>
                <span style={{ 
                  fontSize: 10, 
                  color: "rgba(255,255,255,0.4)",
                  fontFamily: "sans-serif",
                }}>
                  {panel.originalText}
                </span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Side panel for split layout */}
        {activeScene.layout === "split" && (
          <div style={{
            position: "absolute",
            right: -width * 0.45,
            top: 0,
            width: width * 0.38,
            height: height * 0.70,
            padding: "30px 20px",
            background: "rgba(255,255,255,0.02)",
            borderRadius: 12,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}>
            <div style={{
              fontSize: 16,
              color: theme.primary,
              fontFamily: "Geist, sans-serif",
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              paddingBottom: 12,
              borderBottom: `2px solid ${theme.primary}`,
            }}>
              Translation
            </div>
            {activeScene.panels.map((panel, i) => (
              <div key={i} style={{
                opacity: Math.min(1, (sceneFrame - i * 15) / 30),
                transform: `translateY(${Math.max(0, (i * 15 - sceneFrame) * 0.5)}px)`,
              }}>
                <div style={{
                  fontSize: 18,
                  color: theme.text,
                  fontFamily: "Geist, sans-serif",
                  background: "rgba(255,255,255,0.05)",
                  padding: 12,
                  borderRadius: 8,
                  borderLeft: `3px solid ${theme.primary}`,
                }}>
                  {panel.translatedText}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      
      {/* Subtitle at bottom */}
      {currentSubtitle && activeScene.layout !== "split" && (
        <div style={{
          position: "absolute",
          bottom: 50,
          left: "50%",
          transform: `translateX(-50%) scale(${subtitleScale})`,
          backgroundColor: "rgba(0,0,0,0.85)",
          padding: "14px 28px",
          borderRadius: 10,
          fontSize: 22,
          color: theme.text,
          fontFamily: "Geist, sans-serif",
          maxWidth: "80%",
          textAlign: "center",
          border: "1px solid rgba(255,255,255,0.1)",
        }}>
          {currentSubtitle.text}
        </div>
      )}
      
      {/* Scene indicator */}
      <div style={{
        position: "absolute",
        bottom: 30,
        left: 40,
        fontSize: 12,
        color: "rgba(255,255,255,0.3)",
        fontFamily: "Geist, sans-serif",
      }}>
        Scene {DEMO_SCENES.indexOf(activeScene) + 1}/{DEMO_SCENES.length}
      </div>
    </div>
  );
};

// ============================================
// REGISTER
// ============================================

registerRoot(() => (
  <Composition
    id="MangaDemo"
    component={MangaDemo}
    durationInFrames={690}
    fps={30}
    width={1080}
    height={1920}
  />
));
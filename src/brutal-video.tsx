/**
 * ContentForge - Brutal to Action Map
 * A founder's system to turn weaknesses into scalable strengths
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, AbsoluteFill, Sequence, Html5Audio, staticFile } from "remotion";

const FPS = 30;

// ~53 seconds total, 5 slides (10.7 sec each)
const AUDIO_TIMING = [
  { start: 0, end: 10.7 },
  { start: 10.7, end: 21.4 },
  { start: 21.4, end: 32.1 },
  { start: 32.1, end: 42.8 },
  { start: 42.8, end: 53.5 },
];

const SLIDE_FRAMES = AUDIO_TIMING.map(t => Math.round((t.end - t.start) * FPS));
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0);

// Condensed voiceover for 5 slides
const VOICEOVER = [
  "This is the Brutal to Action Map. A founder system to turn weaknesses into scalable strengths. Most founders have blind spots that cost them years. This map gives you the mirrors and the tools.",
  "First: Focus Dilution. You chase too many ideas. Create a 3-Focus Rule: pick 3 priorities per quarter. Everything else goes to backlog. Second: Delegation Trust. Write 3-line briefs. Use Loom videos. Delegate one more task each week.",
  "Third: Process Avoidance. Use templates, not rules. When you repeat something twice, template it. Fourth: Emotional Extremes. Design your energy schedule. Identify high-flow hours. Protect flow zones like sacred time.",
  "Fifth: Delayed Closure. Add a ship ritual at 95%. If you touch it 3 times, ship it. Sixth: Data Blind Spot. Add one metric to every intuition. Ask: what metric proves or disproves this?",
  "The mantras to remember: Perfect is dead. Shipped is alive. Leverage is art too. Systems over struggle. Your weaknesses are just systems waiting to be built."
];

const SLIDES = [
  { 
    title: "BRUTAL TO ACTION MAP", 
    subtitle: VOICEOVER[0], 
    color: "#E74C3C", 
    background: "https://images.pexels.com/photos/8293774/pexels-photo-8293774.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940" 
  },
  { 
    title: "FOCUS & DELEGATION", 
    subtitle: VOICEOVER[1], 
    color: "#3498DB", 
    background: "https://images.pexels.com/photos/6699296/pexels-photo-6699296.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940" 
  },
  { 
    title: "PROCESS & ENERGY", 
    subtitle: VOICEOVER[2], 
    color: "#9B59B6", 
    background: "https://images.pexels.com/photos/6837644/pexels-photo-6837644.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940" 
  },
  { 
    title: "CLOSURE & DATA", 
    subtitle: VOICEOVER[3], 
    color: "#27AE60", 
    background: "https://images.pexels.com/photos/97080/pexels-photo-97080.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940" 
  },
  { 
    title: "MANTRAS", 
    subtitle: VOICEOVER[4], 
    color: "#F39C12", 
    background: "https://images.pexels.com/photos/12467595/pexels-photo-12467595.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940" 
  },
];

const Slide: React.FC<{ slide: typeof SLIDES[0]; timing: typeof AUDIO_TIMING[0]; index: number }> = ({ slide, timing, index }) => {
  const frame = useCurrentFrame();
  const duration = SLIDE_FRAMES[index];
  
  const titleOpacity = Math.min(1, frame / 15);
  const subOpacity = Math.min(1, (frame - 8) / 15);
  
  return (
    <>
      <Html5Audio
        src={staticFile("brutal-combined.mp3")}
        trimBefore={Math.round(timing.start * FPS)}
        trimAfter={Math.round(timing.end * FPS)}
      />
      
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, overflow: "hidden" }}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: `url(${slide.background})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "brightness(0.35)",
        }} />
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          background: "linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 35%, rgba(0,0,0,0.2) 65%, rgba(0,0,0,0.7) 100%)",
        }} />
      </div>
      
      <div style={{ position: "absolute", top: 160, left: "50%", transform: "translateX(-50%)", width: 900, textAlign: "center", zIndex: 10, opacity: titleOpacity }}>
        <h1 style={{ 
          color: slide.color, 
          fontSize: 52, 
          fontWeight: "bold", 
          fontFamily: "Arial, sans-serif", 
          margin: 0, 
          lineHeight: 1.1, 
          textShadow: `0 0 30px ${slide.color}40, 0 3px 15px rgba(0,0,0,0.9)`,
        }}>
          {slide.title}
        </h1>
      </div>
      
      <div style={{ position: "absolute", bottom: 140, left: "50%", transform: "translateX(-50%)", width: 850, textAlign: "center", zIndex: 10, opacity: subOpacity }}>
        <p style={{ 
          color: "#fff", 
          fontSize: 24, 
          lineHeight: 1.35, 
          textShadow: "0 2px 12px rgba(0,0,0,0.9)",
          background: "rgba(0,0,0,0.5)",
          padding: "16px 30px",
          borderRadius: 16,
          fontFamily: "Arial, sans-serif",
        }}>
          {slide.subtitle}
        </p>
      </div>
    </>
  );
};

const BrutalVideo = () => {
  const frame = useCurrentFrame();
  
  let frameOffset = 0;
  let currentSlideIndex = 0;
  for (let i = 0; i < SLIDE_FRAMES.length; i++) {
    if (frame < frameOffset + SLIDE_FRAMES[i]) { currentSlideIndex = i; break; }
    frameOffset += SLIDE_FRAMES[i];
  }
  
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      <div style={{ position: "absolute", top: 30, right: 60, fontSize: 24, color: "rgba(255,255,255,0.6)", zIndex: 50, fontFamily: "Arial" }}>
        {currentSlideIndex + 1}/{SLIDES.length}
      </div>
      
      {SLIDES.map((slide, i) => {
        const offset = AUDIO_TIMING.slice(0, i).reduce((a, b) => a + Math.round((b.end - b.start) * FPS), 0);
        return (
          <Sequence key={i} from={offset} durationInFrames={SLIDE_FRAMES[i]}>
            <Slide slide={slide} timing={AUDIO_TIMING[i]} index={i} />
          </Sequence>
        );
      })}
      
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 30 }}>
        <div style={{ height: 10, background: "rgba(255,255,255,0.15)", borderRadius: 5, overflow: "hidden" }}>
          <div style={{ 
            width: `${(frame / TOTAL_FRAMES) * 100}%`, 
            height: "100%", 
            background: `linear-gradient(90deg, ${SLIDES[currentSlideIndex].color}, ${SLIDES[currentSlideIndex].color}CC)`,
            boxShadow: `0 0 15px ${SLIDES[currentSlideIndex].color}`,
            borderRadius: 5 
          }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const BrutalVideoComposition = () => (
  <Composition 
    id="BrutalVideo" 
    durationInFrames={TOTAL_FRAMES} 
    fps={FPS}
    width={1080} 
    height={1920} 
    component={BrutalVideo} 
  />
);

registerRoot(BrutalVideoComposition);
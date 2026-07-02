/**
 * ContentForge - Why Some People Get Wiser While Others Get Rigid
 * Based on psychology research article
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, AbsoluteFill, Sequence, Html5Audio, staticFile } from "remotion";

const FPS = 30;

// ~51 seconds total, split into 5 slides (10.2 sec each)
const AUDIO_TIMING = [
  { start: 0, end: 10.3 },
  { start: 10.3, end: 20.6 },
  { start: 20.6, end: 30.9 },
  { start: 30.9, end: 41.2 },
  { start: 41.2, end: 51.5 },
];

const SLIDE_FRAMES = AUDIO_TIMING.map(t => Math.round((t.end - t.start) * FPS));
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0);

const VOICEOVER = [
  "Some people soften with age. They hold space for complexity. They're still curious. But others calcify. They stop asking questions because they already know the answers. Same generation, wildly different outcomes.",
  "Intelligence doesn't explain this. Neither does education. Psychology says the real split comes down to whether a person ever learned to sit with discomfort. It's called distress tolerance.",
  "Distress tolerance means staying present with negative feelings without fleeing. It includes tolerating uncertainty, ambiguity, and having your beliefs challenged. Low tolerance leads to avoidance, which stops wisdom from developing.",
  "Research shows that ambiguity tolerance positively predicts wisdom. People who can sit with unclear information develop better judgment. Wisdom isn't knowing a lot. It's knowing how to navigate situations with no clean answers.",
  "The cruel irony: behaviors that protect from short-term discomfort prevent long-term growth. The person who practices staying with discomfort can afford to be curious, to change their mind, to not know."
];

const SLIDES = [
  { 
    title: "WISE VS RIGID", 
    subtitle: VOICEOVER[0], 
    color: "#9B59B6", 
    background: "https://images.pexels.com/photos/7276172/pexels-photo-7276172.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940" 
  },
  { 
    title: "THE KEY FACTOR", 
    subtitle: VOICEOVER[1], 
    color: "#3498DB", 
    background: "https://images.pexels.com/photos/6246200/pexels-photo-6246200.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940" 
  },
  { 
    title: "DISTRESS TOLERANCE", 
    subtitle: VOICEOVER[2], 
    color: "#E74C3C", 
    background: "https://images.pexels.com/photos/6192326/pexels-photo-6192326.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940" 
  },
  { 
    title: "WISDOM & UNCLEAR", 
    subtitle: VOICEOVER[3], 
    color: "#27AE60", 
    background: "https://images.pexels.com/photos/7640479/pexels-photo-7640479.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940" 
  },
  { 
    title: "THE IRONY", 
    subtitle: VOICEOVER[4], 
    color: "#F39C12", 
    background: "https://images.pexels.com/photos/17661203/pexels-photo-17661203.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940" 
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
        src={staticFile("wisdom-combined.mp3")}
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
      
      <div style={{ position: "absolute", top: 180, left: "50%", transform: "translateX(-50%)", width: 900, textAlign: "center", zIndex: 10, opacity: titleOpacity }}>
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
          fontSize: 26, 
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

const WisdomVideo = () => {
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

export const WisdomVideoComposition = () => (
  <Composition 
    id="WisdomVideo" 
    durationInFrames={TOTAL_FRAMES} 
    fps={FPS}
    width={1080} 
    height={1920} 
    component={WisdomVideo} 
  />
);

registerRoot(WisdomVideoComposition);
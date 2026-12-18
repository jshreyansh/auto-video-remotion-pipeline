import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, staticFile } from "remotion";
import { Audio } from "remotion";
import { Img } from "remotion";
import { ensureFontsLoaded } from "./components/fonts";

ensureFontsLoaded();

const SLIDES = [
  { id: "intro", title: "What is Inference?", subtitle: "The moment AI actually thinks", startFrame: 0, endFrame: 120 },
  { id: "training", title: "Training vs Inference", subtitle: "Two phases of AI", startFrame: 120, endFrame: 270 },
  { id: "definition", title: "Definition", subtitle: "Inference = using a trained model", startFrame: 270, endFrame: 420 },
  { id: "analogy", title: "Simple Analogy", subtitle: "Like a trained chef cooking", startFrame: 420, endFrame: 570 },
  { id: "examples", title: "Real Examples", subtitle: "ChatGPT, Gemini, Claude", startFrame: 570, endFrame: 720 },
  { id: "scale", title: "The Scale", subtitle: "Billions of inferences per day", startFrame: 720, endFrame: 840 },
];

const DURATION_FRAMES = 840;
const FPS = 30;

export const TutorialVideo = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const currentSlide = SLIDES.find(s => frame >= s.startFrame && frame < s.endFrame) || SLIDES[0];
  const slideFrame = frame - currentSlide.startFrame;
  
  const opacity = interpolate(slideFrame, [0, 20, 40], [0, 1, 1], { extrapolateRight: "clamp" });
  const progress = frame / DURATION_FRAMES;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0f", width, height, justifyContent: "center", alignItems: "center" }}>
      {/* Animated gradient background */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "radial-gradient(circle at 50% 50%, #1a1a2e 0%, #0a0a0f 70%)",
      }} />

      {/* Title at center */}
      <div style={{
        position: "absolute",
        top: "35%",
        left: 0,
        right: 0,
        textAlign: "center",
        opacity,
      }}>
        <span style={{
          fontFamily: "'Figtree', -apple-system, sans-serif",
          fontSize: 62,
          fontWeight: 800,
          color: "#ffffff",
          textShadow: "0 0 60px rgba(99, 102, 241, 0.5)",
          lineHeight: 1.2,
        }}>
          {currentSlide.title}
        </span>
      </div>

      {/* Subtitle below */}
      <div style={{
        position: "absolute",
        top: "55%",
        left: 0,
        right: 0,
        textAlign: "center",
        opacity,
      }}>
        <span style={{
          fontFamily: "'Figtree', -apple-system, sans-serif",
          fontSize: 28,
          color: "#a5b4fc",
          fontStyle: "italic",
        }}>
          {currentSlide.subtitle}
        </span>
      </div>

      {/* Progress bar */}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 6,
        backgroundColor: "rgba(255,255,255,0.1)",
      }}>
        <div style={{
          width: `${progress * 100}%`,
          height: "100%",
          backgroundColor: "#6366f1",
        }} />
      </div>

      {/* Audio - rate 175 for more natural voice */}
      <Audio src={staticFile("inference-daniel.m4a")} />
    </AbsoluteFill>
  );
};

export { DURATION_FRAMES, FPS };
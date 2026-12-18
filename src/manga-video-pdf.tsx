import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, staticFile } from "remotion";
import { Img } from "remotion";
import { Audio } from "remotion";
import { ensureFontsLoaded } from "./components/fonts";

ensureFontsLoaded();

// 9 slides
const SLIDES = [
  { id: "title", title: "One Piece Ch 1177", subtitle: "Furious - Elbaph Arc • March 23, 2026", pageNum: 1, startFrame: 0, endFrame: 252 },
  { id: "western-setup", title: "Western Village", subtitle: "Demonized Giants try to recruit Dorry & Brogy", pageNum: 2, startFrame: 252, endFrame: 534 },
  { id: "zoro-fight", title: "Battle at Western Village", subtitle: "Zoro, Dorry, Brogy cut down all demons", pageNum: 3, startFrame: 534, endFrame: 821 },
  { id: "chopper", title: "Chopper's Monster Point", subtitle: "Transforms and reverts the giant to normal", pageNum: 5, startFrame: 821, endFrame: 1168 },
  { id: "killingham", title: "Killingham Captured", subtitle: "Straw Hats capture him at Owl Village", pageNum: 8, startFrame: 1168, endFrame: 1427 },
  { id: "nami", title: "Nami vs Fire", subtitle: "Feeds Zeus to extinguish fires", pageNum: 9, startFrame: 1427, endFrame: 1638 },
  { id: "loki", title: "Luffy & Loki Reunite", subtitle: "Loki blasts Luffy but rubber-body absorbs it", pageNum: 10, startFrame: 1638, endFrame: 1976 },
  { id: "usopp", title: "Usopp vs Imu", subtitle: "Usopp attempts rescue, defeated by explosion", pageNum: 12, startFrame: 1976, endFrame: 2147 },
  { id: "confrontation", title: "Imu Confrontation", subtitle: "Luffy & Loki vs Imu - will split world", pageNum: 14, startFrame: 2147, endFrame: 2352 },
];

const DURATION_FRAMES = 2352;
const FPS = 30;

export const MangaVideo = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Find current slide
  const currentSlide = SLIDES.find(s => frame >= s.startFrame && frame < s.endFrame) || SLIDES[0];
  const slideFrame = frame - currentSlide.startFrame;
  
  // Get PDF page image
  const pageNum = currentSlide.pageNum;
  const pageImageUrl = staticFile(`manga-images-latest/page_${pageNum.toString().padStart(2, '0')}.png`);
  
  // Animations
  const imageOpacity = interpolate(slideFrame, [0, 30, 50], [0, 1, 1], { extrapolateRight: "clamp" });
  const titleOpacity = interpolate(slideFrame, [0, 20, 40], [0, 1, 1], { extrapolateRight: "clamp" });
  const subtitleOpacity = interpolate(slideFrame, [15, 35, 55], [0, 1, 1], { extrapolateRight: "clamp" });
  
  // Progress
  const progress = frame / DURATION_FRAMES;

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000", width, height }}>
      {/* Fullscreen manga page - fill entire frame */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        opacity: imageOpacity,
        backgroundColor: "#000000",
      }}>
        <Img 
          src={pageImageUrl} 
          style={{ 
            width: "100%", 
            height: "100%",
            objectFit: "fill",  // Changed to fill - stretch to fit exactly
          }} 
        />
      </div>

      {/* Title at TOP */}
      <div style={{
        position: "absolute",
        top: 60,
        left: 0,
        right: 0,
        textAlign: "center",
        opacity: titleOpacity,
      }}>
        <span style={{
          fontFamily: "'Figtree', sans-serif",
          fontWeight: 900,
          fontSize: 48,
          color: "#ffffff",
          textShadow: "0 2px 15px rgba(0,0,0,0.95)",
          backgroundColor: "rgba(0,0,0,0.8)",
          padding: "15px 30px",
          borderRadius: 10,
        }}>
          {currentSlide.title}
        </span>
      </div>

      {/* Subtitle at BOTTOM */}
      <div style={{
        position: "absolute",
        bottom: 80,
        left: 0,
        right: 0,
        textAlign: "center",
        opacity: subtitleOpacity,
      }}>
        <span style={{
          fontFamily: "'Figtree', sans-serif",
          fontSize: 28,
          color: "#ffffff",
          textShadow: "0 2px 12px rgba(0,0,0,0.95)",
          backgroundColor: "rgba(0,0,0,0.8)",
          padding: "15px 30px",
          borderRadius: 10,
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
        height: 8,
        backgroundColor: "rgba(255,255,255,0.2)",
      }}>
        <div style={{
          width: `${progress * 100}%`,
          height: "100%",
          backgroundColor: "#ff6b35",
        }} />
      </div>

      {/* Audio */}
      <Audio src={staticFile("manga-improved-audio.m4a")} />
    </AbsoluteFill>
  );
};

export { DURATION_FRAMES, FPS };
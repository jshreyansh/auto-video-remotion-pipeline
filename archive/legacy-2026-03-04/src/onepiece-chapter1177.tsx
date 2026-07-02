import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig, staticFile } from "remotion";
import { Img } from "remotion";
import { Audio } from "remotion";
import { Text } from "remotion";

// Chapter cover image
const CHAPTER_IMAGE = "https://static.wikia.nocookie.net/onepiece/images/c/c2/Chapter_1177.png/revision/latest?cb=20260322150056";

// Total duration: 27.2 seconds = 816 frames at 30fps
const DURATION_FRAMES = 816;
const FPS = 30;

const SLIDES = [
  { id: "title", title: "One Piece Chapter 1177", subtitle: "Furious", startFrame: 0, endFrame: 106 },
  { id: "western", title: "Western Village", subtitle: "Zoro and giants decimate demonized pirates", startFrame: 106, endFrame: 254 },
  { id: "chopper", title: "Chopper's Monster Point", subtitle: "Transforms and reverts giant to normal", startFrame: 254, endFrame: 459 },
  { id: "capture", title: "Killingham Captured", subtitle: "Straw Hats capture him at Owl Village", startFrame: 459, endFrame: 603 },
  { id: "imu", title: "Imu Confrontation", subtitle: "Luffy & Loki vs Imu - battle will split world", startFrame: 603, endFrame: 816 },
];

export const OnePieceChapter1177 = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Find current slide
  const currentSlide = SLIDES.find(s => frame >= s.startFrame && frame < s.endFrame) || SLIDES[0];
  const slideFrame = frame - currentSlide.startFrame;

  // Animation values
  const titleOpacity = interpolate(slideFrame, [0, 15, 30], [0, 1, 1], { extrapolateRight: "clamp" });
  const imageOpacity = interpolate(slideFrame, [20, 40, 60], [0, 1, 1], { extrapolateRight: "clamp" });
  const subtitleOpacity = interpolate(slideFrame, [0, 20, 40], [0, 1, 1], { extrapolateRight: "clamp" });

  // Progress
  const progress = frame / DURATION_FRAMES;

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a12", width, height }}>
      {/* Full background image (dimmed) */}
      <AbsoluteFill style={{ opacity: 0.08 }}>
        <Img src={CHAPTER_IMAGE} style={{ width, height, objectFit: "cover" }} />
      </AbsoluteFill>

      {/* TITLE at TOP */}
      <div style={{
        position: "absolute",
        top: 60,
        left: 0,
        right: 0,
        textAlign: "center",
        opacity: titleOpacity,
      }}>
        <span style={{
          fontFamily: "Impact, sans-serif",
          fontSize: 52,
          color: "#ff6b35",
          textShadow: "0 0 30px rgba(255,107,53,0.6)",
          letterSpacing: 6,
        }}>
          {currentSlide.title}
        </span>
      </div>

      {/* VISUAL in MIDDLE */}
      <div style={{
        position: "absolute",
        top: 140,
        left: 0,
        right: 0,
        bottom: 220,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        opacity: imageOpacity,
      }}>
        <Img 
          src={CHAPTER_IMAGE} 
          style={{ 
            height: "100%", 
            maxWidth: "85%",
            objectFit: "contain",
            borderRadius: 16,
            boxShadow: "0 25px 80px rgba(0,0,0,0.6)",
          }} 
        />
      </div>

      {/* SUBTITLE at BOTTOM */}
      <div style={{
        position: "absolute",
        bottom: 130,
        left: 0,
        right: 0,
        textAlign: "center",
        opacity: subtitleOpacity,
        padding: "0 40px",
      }}>
        <span style={{
          fontFamily: "Georgia, serif",
          fontSize: 28,
          color: "#ffffff",
          textShadow: "0 2px 15px rgba(0,0,0,0.9)",
          backgroundColor: "rgba(0,0,0,0.65)",
          padding: "20px 40px",
          borderRadius: 12,
          display: "inline-block",
        }}>
          {currentSlide.subtitle}
        </span>
      </div>

      {/* PROGRESS BAR at bottom */}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 6,
        backgroundColor: "rgba(255,255,255,0.15)",
      }}>
        <div style={{
          width: `${progress * 100}%`,
          height: "100%",
          backgroundColor: "#ff6b35",
        }} />
      </div>

      {/* Audio - using staticFile for local file */}
      <Audio src={staticFile("final-audio.m4a")} />
    </AbsoluteFill>
  );
};

export { DURATION_FRAMES, FPS };
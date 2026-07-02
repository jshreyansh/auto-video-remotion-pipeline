import {AbsoluteFill} from "remotion";
import {interpolate, useCurrentFrame} from "remotion";
import {registerRoot, Composition, Audio} from "remotion";

const QUOTE = "He who has a why to live can bear almost any how.";
const AUTHOR = "Friedrich Nietzsche";

const QuoteVideo = () => {
  const frame = useCurrentFrame();
  const totalFrames = 150;
  
  const fadeIn = frame < 30 ? frame / 30 : 1;
  const fadeOut = frame > totalFrames - 30 ? (totalFrames - frame) / 30 : 1;
  const subtitleFade = frame > 60 && frame < totalFrames - 60 ? 1 : frame > 30 && frame < 90 ? (frame - 30) / 60 : 0;
  const quoteOpacity = fadeIn * fadeOut;

  return (
    <AbsoluteFill style={{backgroundColor: "#0a0a0a"}}>
      <Audio src="./public/quote.mp3" />

      <div style={{
        position: "absolute",
        top: 120,
        left: 120,
        color: "#333",
        fontSize: 200,
        fontFamily: "Georgia",
        opacity: fadeIn * 0.3
      }}>
        "
      </div>

      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        opacity: quoteOpacity
      }}>
        <div style={{
          color: "white",
          fontSize: 52,
          fontFamily: "Georgia",
          fontStyle: "italic",
          textAlign: "center",
          padding: "0 80px",
          lineHeight: 1.5,
          textShadow: "0 4px 30px rgba(0,0,0,0.5)"
        }}>
          {QUOTE}
        </div>
      </div>

      <div style={{
        position: "absolute",
        bottom: 200,
        left: "50%",
        transform: "translateX(-50%)",
        color: "#666",
        fontSize: 28,
        fontFamily: "Arial",
        fontWeight: "bold",
        opacity: quoteOpacity
      }}>
        — {AUTHOR}
      </div>

      <div style={{
        position: "absolute",
        bottom: 80,
        left: "50%",
        transform: "translateX(-50%)",
        backgroundColor: "rgba(0,0,0,0.7)",
        padding: "12px 24px",
        borderRadius: 8,
        opacity: subtitleFade
      }}>
        <div style={{
          fontSize: 24,
          fontFamily: "Arial",
          color: "#00FFFF",
          textAlign: "center"
        }}>
          {QUOTE}
        </div>
      </div>

      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        height: 4,
        width: `${(frame / totalFrames) * 100}%`,
        backgroundColor: "#00FFFF"
      }} />
    </AbsoluteFill>
  );
};

registerRoot(() => (
  <Composition
    id="QuoteVideo"
    component={QuoteVideo}
    durationInFrames={150}
    fps={30}
    width={1080}
    height={1920}
  />
));
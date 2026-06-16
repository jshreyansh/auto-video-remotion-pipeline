import { AbsoluteFill, useVideoConfig } from "remotion";
import { useCurrentFrame } from "remotion";
import { 
  Fade, 
  Slide, 
  Scale, 
  Rotate, 
  Shake, 
  Pulse, 
  Typing, 
  WordReveal,
  Stagger
} from "./components/animations";

const DemoAnimation = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a", padding: 60 }}>
      {/* Section 1: Basic Fades */}
      <div style={{ marginBottom: 40 }}>
        <div style={{ color: "#666", fontSize: 24, marginBottom: 20 }}>Fade In</div>
        <Fade direction="in" duration={60} delay={0}>
          <div style={{ color: "white", fontSize: 40 }}>This fades in smoothly</div>
        </Fade>
      </div>

      <div style={{ marginBottom: 40 }}>
        <div style={{ color: "#666", fontSize: 24, marginBottom: 20 }}>Fade Out</div>
        <Fade direction="out" duration={60} delay={0}>
          <div style={{ color: "white", fontSize: 40 }}>This fades out smoothly</div>
        </Fade>
      </div>

      {/* Section 2: Slides */}
      <div style={{ marginBottom: 40 }}>
        <div style={{ color: "#666", fontSize: 24, marginBottom: 20 }}>Slide Directions</div>
        <Slide direction="left" distance={200} delay={120}>
          <div style={{ color: "#00ff88", fontSize: 36 }}>← Slides from right</div>
        </Slide>
        <Slide direction="right" distance={200} delay={180}>
          <div style={{ color: "#00ff88", fontSize: 36, marginTop: 10 }}>→ Slides from left</div>
        </Slide>
        <Slide direction="up" distance={100} delay={240}>
          <div style={{ color: "#00ff88", fontSize: 36, marginTop: 10 }}>↑ Slides from bottom</div>
        </Slide>
        <Slide direction="down" distance={100} delay={300}>
          <div style={{ color: "#00ff88", fontSize: 36, marginTop: 10 }}>↓ Slides from top</div>
        </Slide>
      </div>

      {/* Section 3: Scale */}
      <div style={{ marginBottom: 40 }}>
        <div style={{ color: "#666", fontSize: 24, marginBottom: 20 }}>Scale Animations</div>
        <Scale to={1.5} duration={60} delay={360}>
          <div style={{ color: "#ff6600", fontSize: 36 }}>Scales up</div>
        </Scale>
        <Scale bounce delay={420}>
          <div style={{ color: "#ff6600", fontSize: 36, marginTop: 10 }}>Bouncy scale!</div>
        </Scale>
      </div>

      {/* Section 4: Rotate */}
      <div style={{ marginBottom: 40 }}>
        <div style={{ color: "#666", fontSize: 24, marginBottom: 20 }}>Rotate</div>
        <Rotate from={0} to={360} duration={90} delay={480}>
          <div style={{ color: "#ff00ff", fontSize: 36, width: 200 }}>Spins around</div>
        </Rotate>
      </div>

      {/* Section 5: Shake & Pulse */}
      <div style={{ marginBottom: 40 }}>
        <div style={{ color: "#666", fontSize: 24, marginBottom: 20 }}>Attention Effects</div>
        <Shake intensity={15} duration={30} delay={570}>
          <div style={{ color: "#ffff00", fontSize: 36 }}>Shake!</div>
        </Shake>
        <Pulse scale={1.2} duration={60} delay={600}>
          <div style={{ color: "#00ffff", fontSize: 36, marginTop: 10 }}>Pulse!</div>
        </Pulse>
      </div>

      {/* Section 6: Text Effects */}
      <div style={{ marginBottom: 40 }}>
        <div style={{ color: "#666", fontSize: 24, marginBottom: 20 }}>Text Animations</div>
        <Typing text="Typewriter effect..." speed={3} delay={660} style={{ color: "white", fontSize: 32 }} />
        <WordReveal 
          text="Word by word reveal effect" 
          wordDelay={12} 
          delay={720} 
          style={{ color: "white", fontSize: 32, display: "block", marginTop: 20 }} 
        />
      </div>

      {/* Section 7: Stagger */}
      <div style={{ marginBottom: 40 }}>
        <div style={{ color: "#666", fontSize: 24, marginBottom: 20 }}>Stagger Animation</div>
        <Stagger animation="slide" stagger={15} slideDirection="right">
          <div style={{ color: "#ff9966", fontSize: 28 }}>First</div>
          <div style={{ color: "#ff9966", fontSize: 28 }}>Second</div>
          <div style={{ color: "#ff9966", fontSize: 28 }}>Third</div>
          <div style={{ color: "#ff9966", fontSize: 28 }}>Fourth</div>
          <div style={{ color: "#ff9966", fontSize: 28 }}>Fifth</div>
        </Stagger>
      </div>
    </AbsoluteFill>
  );
};

export { DemoAnimation };
import { registerRoot, Composition, AbsoluteFill } from "remotion";
import { useCurrentFrame, interpolate, spring } from "remotion";
import { Fade, Slide, Scale, WordReveal, Stagger } from "./src/components/animations";

const AmazingVideo = () => {
  const frame = useCurrentFrame();
  
  // Part 1: Hook (0-90)
  if (frame < 90) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#000000" }}>
        <div style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: `translate(-50%, -50%) scale(${interpolate(frame, [0, 30], [0.5, 1], { extrapolateRight: "clamp" })})`,
          opacity: interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" }),
        }}>
          <WordReveal 
            text="AI just killed the coding interview" 
            wordDelay={6}
            style={{
              color: "#ffffff",
              fontSize: 80,
              fontWeight: "bold",
              fontFamily: "Arial",
              textAlign: "center",
              lineHeight: 1.1,
            }}
          />
        </div>
      </AbsoluteFill>
    );
  }
  
  // Part 2: The Problem (90-180)
  if (frame < 180) {
    const localFrame = frame - 90;
    return (
      <AbsoluteFill style={{ backgroundColor: "#0a0a0a", padding: 80 }}>
        <Fade direction="in" duration={40} delay={0}>
          <div style={{ color: "#ff4444", fontSize: 42, fontWeight: "bold", marginBottom: 50 }}>
            The old way is dead:
          </div>
        </Fade>
        <Stagger animation="slide" stagger={20} slideDirection="right">
          <div style={{ color: "#ffffff", fontSize: 36, marginBottom: 20 }}>❌ Whiteboard coding</div>
          <div style={{ color: "#ffffff", fontSize: 36, marginBottom: 20 }}>❌ LeetCode grinding</div>
          <div style={{ color: "#ffffff", fontSize: 36, marginBottom: 20 }}>❌ System design interviews</div>
          <div style={{ color: "#ffffff", fontSize: 36 }}>❌ Hours of debugging</div>
        </Stagger>
      </AbsoluteFill>
    );
  }
  
  // Part 3: The Solution (180-270)
  if (frame < 270) {
    const localFrame = frame - 180;
    return (
      <AbsoluteFill style={{ backgroundColor: "#0a0a0a", padding: 80 }}>
        <Fade direction="in" duration={40} delay={0}>
          <div style={{ color: "#00ff88", fontSize: 42, fontWeight: "bold", marginBottom: 50 }}>
            The new reality:
          </div>
        </Fade>
        <Stagger animation="slide" stagger={20} slideDirection="left">
          <div style={{ color: "#00ff88", fontSize: 36, marginBottom: 20 }}>✅ AI writes your code</div>
          <div style={{ color: "#00ff88", fontSize: 36, marginBottom: 20 }}>✅ Debugging is automated</div>
          <div style={{ color: "#00ff88", fontSize: 36, marginBottom: 20 }}>✅ Tests generate themselves</div>
          <div style={{ color: "#00ff88", fontSize: 36 }}>✅ You ship in minutes, not days</div>
        </Stagger>
      </AbsoluteFill>
    );
  }
  
  // Part 4: The Stat (270-360)
  if (frame < 360) {
    return (
      <AbsoluteFill style={{ backgroundColor: "#000000", justifyContent: "center", alignItems: "center" }}>
        <Scale bounce delay={0}>
          <div style={{ textAlign: "center" }}>
            <div style={{ 
              color: "#ff00ff", 
              fontSize: 200, 
              fontWeight: "bold",
              textShadow: "0 0 50px rgba(255,0,255,0.5)",
            }}>
              10x
            </div>
            <div style={{ color: "#ffffff", fontSize: 48, marginTop: 20 }}>
              Faster Development
            </div>
          </div>
        </Scale>
      </AbsoluteFill>
    );
  }
  
  // Part 5: The CTA (360-450)
  return (
    <AbsoluteFill style={{ backgroundColor: "#000000", justifyContent: "center", alignItems: "center" }}>
      <Fade direction="in" duration={30}>
        <div style={{ textAlign: "center" }}>
          <Scale bounce delay={10}>
            <div style={{ 
              color: "#ff6600", 
              fontSize: 64, 
              fontWeight: "bold",
              marginBottom: 30,
            }}>
              Adapt or get left behind
            </div>
          </Scale>
          <Fade direction="in" duration={40} delay={60}>
            <div style={{ color: "#aaaaaa", fontSize: 28 }}>
              The future belongs to those who leverage AI
            </div>
          </Fade>
        </div>
      </Fade>
    </AbsoluteFill>
  );
};

registerRoot(() => (
  <Composition
    id="AmazingVideo"
    component={AmazingVideo}
    durationInFrames={450}
    fps={30}
    width={1920}
    height={1080}
  />
));
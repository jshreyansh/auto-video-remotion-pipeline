import {AbsoluteFill} from "remotion";
import {interpolate, useCurrentFrame} from "remotion";
import {registerRoot, Composition} from "remotion";

const segments = [
  {text: "Hard times create strong men", color: "#ff4444"},
  {text: "Strong men create good times", color: "#44ff88"},
  {text: "Good times create weak men", color: "#8888ff"},
  {text: "Weak men create hard times", color: "#ff8844"}
];

const Segment = () => {
  const frame = useCurrentFrame();
  const segmentDuration = 90;
  const segmentIndex = Math.floor(frame / segmentDuration);
  const localFrame = frame % segmentDuration;
  
  const seg = segments[segmentIndex] || segments[0];
  const opacity = localFrame < 20 ? localFrame / 20 : localFrame > segmentDuration - 20 ? (segmentDuration - localFrame) / 20 : 1;
  const scale = 0.8 + (0.2 * Math.min(localFrame / 30, 1));

  return (
    <AbsoluteFill style={{backgroundColor: "#0a0a0a"}}>
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 8,
        backgroundColor: seg.color, opacity: 0.3
      }}/>
      
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity
      }}>
        <div style={{
          color: "white",
          fontSize: 52,
          fontFamily: "Georgia",
          fontStyle: "italic",
          textAlign: "center"
        }}>
          {seg.text}
        </div>
      </div>
      
      <div style={{
        position: "absolute", bottom: 40, left: "50%", transform: "translateX(-50%)",
        display: "flex", gap: 12
      }}>
        {segments.map((s, i) => (
          <div key={i} style={{
            width: i === segmentIndex ? 30 : 8, height: 8, borderRadius: 4,
            backgroundColor: i === segmentIndex ? seg.color : "#333"
          }}/>
        ))}
      </div>
      
      <div style={{
        position: "absolute", top: 40, right: 40,
        color: seg.color, fontSize: 24, fontFamily: "Arial", fontWeight: "bold"
      }}>
        {segmentIndex + 1}/{segments.length}
      </div>
    </AbsoluteFill>
  );
};

registerRoot(() => (
  <Composition 
    id="QuoteVideo" 
    component={Segment} 
    durationInFrames={360} 
    fps={30} 
    width={1920} 
    height={1080} 
  />
));
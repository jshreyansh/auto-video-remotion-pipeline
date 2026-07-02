import {AbsoluteFill} from "remotion";
import {registerRoot, Composition} from "remotion";

const QuoteVideo = () => {
  return (
    <AbsoluteFill style={{backgroundColor: "#0a0a0a", justifyContent: "center", alignItems: "center"}}>
      <div style={{color: "white", fontSize: 48, fontFamily: "Arial"}}>
        Test render works
      </div>
    </AbsoluteFill>
  );
};

registerRoot(() => (
  <Composition
    id="QuoteVideo"
    component={QuoteVideo}
    durationInFrames={30}
    fps={30}
    width={1920}
    height={1080}
  />
));
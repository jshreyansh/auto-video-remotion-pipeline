import {AbsoluteFill, Img} from "remotion";
import {useCurrentFrame} from "remotion";
import {registerRoot, Composition} from "remotion";

const SLIDE_COUNT = 6;
const SLIDE_DURATION = 60;
const HOOK = "My landlord said I can't change anything so I showed her what AI thinks it could look like";

const IMAGES = [
  "./public/image_1.jpg",
  "./public/image_2.jpg",
  "./public/image_3.jpg",
  "./public/image_4.jpg",
  "./public/image_5.jpg",
  "./public/image_6.jpg",
];

const Carousel = () => {
  const frame = useCurrentFrame();
  const currentSlide = Math.floor(frame / SLIDE_DURATION);
  const slideStart = currentSlide * SLIDE_DURATION;
  const localFrame = frame - slideStart;
  
  const fadeIn = localFrame < 15 ? localFrame / 15 : 1;
  const fadeOut = localFrame > SLIDE_DURATION - 15 ? (SLIDE_DURATION - localFrame) / 15 : 1;
  const opacity = fadeIn * fadeOut;
  const scale = 1 + (localFrame < 30 ? localFrame / 300 : 0);
  
  const image = IMAGES[currentSlide];

  return (
    <AbsoluteFill style={{opacity}}>
      {image && (
        <Img
          src={image}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${scale})`,
          }}
        />
      )}
      
      {currentSlide === 0 && (
        <div style={{
          position: "absolute",
          bottom: 180,
          left: 0,
          right: 0,
          backgroundColor: "rgba(0,0,0,0.7)",
          padding: "24px 32px",
        }}>
          <div style={{
            color: "white",
            fontSize: 36,
            fontFamily: "Arial",
            fontWeight: "bold",
            textAlign: "center",
            lineHeight: 1.4,
          }}>
            {HOOK}
          </div>
        </div>
      )}
      
      <div style={{
        position: "absolute",
        bottom: 60,
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        gap: 12,
      }}>
        {IMAGES.map((_, i) => (
          <div key={i} style={{
            width: i === currentSlide ? 24 : 8,
            height: 8,
            borderRadius: 4,
            backgroundColor: i === currentSlide ? "white" : "rgba(255,255,255,0.4)",
          }} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

registerRoot(() => (
  <Composition
    id="Carousel"
    component={Carousel}
    durationInFrames={SLIDE_COUNT * SLIDE_DURATION}
    fps={30}
    width={1080}
    height={1920}
  />
));
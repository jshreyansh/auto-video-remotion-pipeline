import {AbsoluteFill, Img} from "remotion";
import {useCurrentFrame} from "remotion";
import {registerRoot, Composition} from "remotion";

const SLIDE_COUNT = 5;
const SLIDE_DURATION = 90;

const DESTINATIONS = [
  { name: "Greece", sub: "Santorini", desc: "White-washed buildings & stunning sunsets" },
  { name: "Italy", sub: "Amalfi Coast", desc: "Dramatic cliffs & crystal waters" },
  { name: "Spain", sub: "Barcelona", desc: "Beach vibes & architectural wonders" },
  { name: "Thailand", sub: "Tropical Paradise", desc: "Pristine beaches & rich culture" },
  { name: "Japan", sub: "Kyoto", desc: "Ancient temples & cherry blossoms" },
];

const IMAGES = [
  "./public/summer/1.jpg",
  "./public/summer/2.jpg",
  "./public/summer/3.jpg",
  "./public/summer/4.jpg",
  "./public/summer/5.jpg",
];

const Carousel = () => {
  const frame = useCurrentFrame();
  const currentSlide = Math.floor(frame / SLIDE_DURATION);
  const slideStart = currentSlide * SLIDE_DURATION;
  const localFrame = frame - slideStart;
  
  const fadeIn = localFrame < 20 ? localFrame / 20 : 1;
  const fadeOut = localFrame > SLIDE_DURATION - 20 ? (SLIDE_DURATION - localFrame) / 20 : 1;
  const opacity = fadeIn * fadeOut;
  
  const dest = DESTINATIONS[currentSlide] || DESTINATIONS[0];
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
          }}
        />
      )}
      
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0,0,0,0.35)",
      }} />
      
      <div style={{
        position: "absolute",
        top: 180,
        left: 0,
        right: 0,
        textAlign: "center",
      }}>
        <div style={{
          color: "#FFD700",
          fontSize: 28,
          fontFamily: "Arial",
          fontWeight: "bold",
          letterSpacing: 4,
        }}>
          #{currentSlide + 1}
        </div>
        <div style={{
          color: "white",
          fontSize: 56,
          fontFamily: "Georgia",
          fontWeight: "bold",
          textShadow: "0 4px 20px rgba(0,0,0,0.8)",
        }}>
          {dest.name}
        </div>
        <div style={{
          color: "rgba(255,255,255,0.9)",
          fontSize: 32,
          fontFamily: "Arial",
          fontWeight: "300",
          marginTop: 8,
        }}>
          {dest.sub}
        </div>
      </div>
      
      <div style={{
        position: "absolute",
        bottom: 220,
        left: 40,
        right: 40,
        textAlign: "center",
      }}>
        <div style={{
          color: "white",
          fontSize: 22,
          fontFamily: "Arial",
          backgroundColor: "rgba(0,0,0,0.7)",
          padding: "14px 28px",
          borderRadius: 8,
          display: "inline-block",
        }}>
          {dest.desc}
        </div>
      </div>
      
      <div style={{
        position: "absolute",
        bottom: 80,
        left: 0,
        right: 0,
        textAlign: "center",
      }}>
        <div style={{
          color: "white",
          fontSize: 24,
          fontFamily: "Arial",
          fontWeight: "bold",
          letterSpacing: 3,
        }}>
          TOP 5 SUMMER DESTINATIONS
        </div>
      </div>
      
      <div style={{
        position: "absolute",
        bottom: 40,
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
            backgroundColor: i === currentSlide ? "#FFD700" : "rgba(255,255,255,0.5)",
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
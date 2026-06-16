import { registerRoot, Composition } from "remotion";
import { AbsoluteFill } from "remotion";
import { 
  HookTemplate, 
  BodyTemplate, 
  CTATemplate, 
  QuoteTemplate,
  calculateTotalDuration 
} from "./components/templates";

const segments = [
  {
    type: "hook" as const,
    props: {
      text: "AI is changing everything you know about software",
      duration: 90,
    },
  },
  {
    type: "body" as const,
    props: {
      title: "3 Reasons Why:",
      points: [
        { text: "Code writes itself now", emoji: "🤖" },
        { text: "Debugging is automated", emoji: "🐛" },
        { text: "APIs talk to APIs", emoji: "🔗" },
      ],
      duration: 150,
    },
  },
  {
    type: "quote" as const,
    props: {
      quote: "The future is not about writing more code. It's about writing less.",
      author: "Sam Altman",
      duration: 120,
    },
  },
  {
    type: "cta" as const,
    props: {
      text: "Subscribe for more",
      subtext: "Tech insights, delivered weekly",
      duration: 90,
    },
  },
];

const totalDuration = calculateTotalDuration(segments);

const DemoFullVideo = () => {
  return (
    <AbsoluteFill>
      <HookTemplate 
        text="AI is changing everything you know about software"
        duration={90}
      />
    </AbsoluteFill>
  );
};

// We can use multiple compositions for sequential segments
// For now, let's show all segments overlaid with proper timing

const FullDemoVideo = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      {/* Segment 1: Hook (frames 0-90) */}
      <HookTemplate 
        text="AI is changing everything you know about software"
        duration={90}
      />
    </AbsoluteFill>
  );
};

registerRoot(() => (
  <>
    <Composition
      id="DemoFullVideo"
      component={FullDemoVideo}
      durationInFrames={totalDuration}
      fps={30}
      width={1920}
      height={1080}
    />
  </>
));
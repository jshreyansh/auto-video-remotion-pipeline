/**
 * Tacit launch-film opening — hybrid master composition.
 *
 * Picture sources:
 * - 3D ident plate: authored in Blender in the Tacit landing-page workspace.
 * - News excerpts: broadcaster clips selected and transcript-trimmed in the
 *   Tacit storyboard asset manifest; publication rights supplied by the user.
 * - Founder/product stills: source notes live beside the originals in the
 *   Tacit storyboard asset folder.
 * - AI product marks: @lobehub/icons-static-svg 1.95.1 (MIT); trademarks
 *   remain the property of their respective owners. Meta Muse uses Meta's
 *   official mark plus the product name because no standalone Muse mark was
 *   published in the icon set.
 * - Music: “In All Seriousness” — Howard Harper-Barnes, user-supplied
 *   Epidemic Sound download.
 */

import React from "react";
import {
  AbsoluteFill,
  Audio,
  Composition,
  Img,
  OffthreadVideo,
  Sequence,
  Series,
  interpolate,
  registerRoot,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const FPS = 24;
const IDENT_FRAMES = 15 * FPS;
const NEWS_FRAMES = 108;
const STORY_FRAMES = 144;
const STORY_OVERLAP = 12;
export const TACIT_TAIL_FRAMES = NEWS_FRAMES + STORY_FRAMES - STORY_OVERLAP;
export const TACIT_OPENING_FRAMES = IDENT_FRAMES + TACIT_TAIL_FRAMES;

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

const NEWS = [
  "01-abc-news-ai.mp4",
  "02-nbc-news-artificial-intelligence.mp4",
  "03-bloomberg-ai.mp4",
  "04-bbc-news-ai.mp4",
  "05-cnbc-artificial-intelligence.mp4",
  "06-cnn-ai.mp4",
  "07-sky-ai.mp4",
  "08-cbs-ai.mp4",
  "09-reuters-artificial-intelligence.mp4",
];

const FOUNDERS = [
  "01-demis-alphago.jpg",
  "02-sam-openai-devday.jpg",
  "03-dario-claude.jpg",
  "04-sundar-gemini.jpg",
  "05-satya-copilot.jpg",
  "06-elon-grok.jpg",
];

const AGENTS = [
  {name: "Claude", src: "claude-color.svg"},
  {name: "Codex", src: "codex-color.svg"},
  {name: "OpenClaw", src: "openclaw-color.svg"},
  {name: "Hermes", sub: "Nous Research", src: "hermesagent.svg", dark: true},
  {name: "Meta Muse", src: "meta-muse.png"},
  {name: "Grokbot", sub: "xAI", src: "grokbot-user.png", dark: true},
  {name: "Kimi", src: "kimi-color.svg"},
  {name: "DeepSeek", src: "deepseek-color.svg"},
];

const Noise: React.FC = () => (
  <AbsoluteFill
    style={{
      pointerEvents: "none",
      opacity: 0.14,
      mixBlendMode: "screen",
      backgroundImage:
        "repeating-linear-gradient(0deg, transparent 0px, transparent 3px, rgba(255,255,255,.075) 4px)",
    }}
  />
);

const NewsChorus: React.FC = () => {
  const frame = useCurrentFrame();
  const screenScale = interpolate(frame, [0, 22, 92, NEWS_FRAMES], [0.48, 0.70, 0.89, 0.92], clamp);
  const screenRadius = interpolate(frame, [0, 90], [34, 12], clamp);
  const segments = [13, 14, 11, 12, 13, 12, 13, 10, 10];

  return (
    <AbsoluteFill style={{backgroundColor: "#000", overflow: "hidden", opacity: interpolate(frame, [NEWS_FRAMES - 14, NEWS_FRAMES], [1, 0], clamp)}}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${screenScale})`,
          borderRadius: screenRadius,
          overflow: "hidden",
          boxShadow: `0 0 ${90 * (1 - screenScale)}px rgba(178,239,238,.3)`,
        }}
      >
        <Series>
          {NEWS.map((clip, index) => (
            <Series.Sequence key={clip} durationInFrames={segments[index]}>
              <AbsoluteFill>
                <OffthreadVideo
                  src={staticFile(`tacit-opening/video/news/${clip}`)}
                  volume={index === NEWS.length - 1 ? (clipFrame) => interpolate(clipFrame, [0, 10], [0.92, 0], clamp) : 0.92}
                  style={{width: "100%", height: "100%", objectFit: "contain", backgroundColor: "#000"}}
                />
                <AbsoluteFill
                  style={{
                    boxShadow: "inset 0 0 150px rgba(0,0,0,.48)",
                    background: "linear-gradient(90deg, rgba(0,0,0,.14), transparent 35%, rgba(0,0,0,.14))",
                  }}
                />
              </AbsoluteFill>
            </Series.Sequence>
          ))}
        </Series>
      </div>
      <Noise />
    </AbsoluteFill>
  );
};

const PaperPhoto: React.FC<{src: string; index: number}> = ({src, index}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const delay = index * 6;
  const p = spring({frame: frame - delay, fps, config: {damping: 13, stiffness: 105, mass: 0.8}});
  const settle = spring({frame: frame - delay - 8, fps, config: {damping: 17, stiffness: 75, mass: 1.1}});
  const rotations = [-11, 8, -5, 12, -8, 5];
  const xs = [350, 640, 925, 1215, 1510, 1050];
  const ys = [455, 330, 505, 325, 500, 700];
  const approachY = interpolate(p, [0, 1], [-520 - index * 45, 0], clamp);
  const curl = interpolate(settle, [0, 0.45, 1], [72, -10, 0], clamp);
  // Keep the card invisible while its leading edge is still outside frame;
  // the reveal begins only once the full photograph is safely on canvas.
  const opacity = interpolate(p, [0, 0.34, 0.68, 1], [0, 0, 1, 1], clamp);
  return (
    <div
      style={{
        position: "absolute",
        left: xs[index],
        top: ys[index],
        width: 430,
        height: 270,
        padding: 13,
        background: "#f2f1ec",
        transformOrigin: index % 2 ? "8% 92%" : "92% 92%",
        transform: `translate(-50%, -50%) translateY(${approachY}px) perspective(900px) rotateX(${curl}deg) rotateZ(${rotations[index]}deg)`,
        opacity,
        borderRadius: 7,
        boxShadow: "0 28px 70px rgba(0,0,0,.72), 0 2px 0 rgba(255,255,255,.7) inset",
      }}
    >
      <Img src={staticFile(`tacit-opening/images/${src}`)} style={{width: "100%", height: "100%", objectFit: "cover"}} />
    </div>
  );
};

const GlassAgentTile: React.FC<{agent: (typeof AGENTS)[number]}> = ({agent}) => {
  return (
    <div
      style={{
        flex: "0 0 252px",
        height: 210,
        borderRadius: 32,
        background: "rgba(255,255,255,0.105)",
        border: "1px solid rgba(255,255,255,0.28)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,.34), inset 0 -1px 0 rgba(255,255,255,.08), 0 24px 60px rgba(0,0,0,.4)",
        backdropFilter: "blur(28px) saturate(150%)",
        WebkitBackdropFilter: "blur(28px) saturate(150%)",
        display: "flex",
        alignItems: "center",
        padding: "0 28px",
        gap: 22,
      }}
    >
      <div style={{width: 92, height: 92, flex: "0 0 92px", borderRadius: 25, overflow: "hidden", background: "rgba(255,255,255,.96)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "inset 0 0 0 1px rgba(0,0,0,.06), 0 8px 24px rgba(0,0,0,.24)"}}>
        <Img src={staticFile(`tacit-opening/logos/${agent.src}`)} style={{width: "78%", height: "78%", objectFit: "contain"}} />
      </div>
      <div style={{minWidth: 0}}>
        <div style={{fontFamily: "Arial, sans-serif", fontSize: 25, lineHeight: 1.05, fontWeight: 760, letterSpacing: "-.035em", color: "#fff"}}>{agent.name}</div>
        {agent.sub && <div style={{marginTop: 8, fontFamily: "Arial, sans-serif", fontSize: 13, fontWeight: 650, letterSpacing: ".04em", color: "rgba(255,255,255,.6)", textTransform: "uppercase"}}>{agent.sub}</div>}
      </div>
    </div>
  );
};

const AgentLanes: React.FC = () => {
  const frame = useCurrentFrame();
  const reveal = interpolate(frame, [36, 56], [0, 1], clamp);
  const distance = interpolate(frame, [36, STORY_FRAMES], [0, 1120], clamp);
  const repeated = [...AGENTS, ...AGENTS, ...AGENTS];
  return (
    <div style={{position: "absolute", inset: 0, opacity: reveal, overflow: "hidden", maskImage: "linear-gradient(90deg, transparent 0%, black 7%, black 93%, transparent 100%)"}}>
      <div style={{position: "absolute", top: 285, left: 0, display: "flex", gap: 24, transform: `translateX(${-2100 + distance}px)`}}>
        {repeated.map((agent, index) => <GlassAgentTile key={`top-${agent.name}-${index}`} agent={agent} />)}
      </div>
      <div style={{position: "absolute", top: 575, left: 0, display: "flex", gap: 24, transform: `translateX(${520 - distance}px)`}}>
        {repeated.slice().reverse().map((agent, index) => <GlassAgentTile key={`bottom-${agent.name}-${index}`} agent={agent} />)}
      </div>
    </div>
  );
};

const LivingWork: React.FC = () => {
  const frame = useCurrentFrame();
  const camera = interpolate(frame, [0, 52, STORY_FRAMES], [1.1, 0.93, 1.0], clamp);
  const photosFade = interpolate(frame, [34, 62], [1, 0.12], clamp);
  const sceneOpacity = interpolate(frame, [0, 12], [0, 1], clamp);
  return (
    <AbsoluteFill style={{backgroundColor: "#030405", overflow: "hidden", opacity: sceneOpacity}}>
      <AbsoluteFill style={{transform: `scale(${camera})`}}>
        <div style={{position: "absolute", inset: 0, opacity: photosFade}}>
          {FOUNDERS.map((src, index) => <PaperPhoto key={src} src={src} index={index} />)}
        </div>
        <AgentLanes />
      </AbsoluteFill>
      <AbsoluteFill style={{boxShadow: "inset 0 0 190px rgba(0,0,0,.8)"}} />
      <Noise />
    </AbsoluteFill>
  );
};

export const TacitOpening: React.FC = () => {
  return (
    <AbsoluteFill style={{backgroundColor: "#000"}}>
      <Sequence from={0} durationInFrames={IDENT_FRAMES}>
        <OffthreadVideo src={staticFile("tacit-opening/video/tacit-ident-v23.mp4")} style={{width: "100%", height: "100%", objectFit: "cover"}} />
      </Sequence>
      <Sequence from={IDENT_FRAMES} durationInFrames={TACIT_TAIL_FRAMES}>
        <TacitEditorialTail />
      </Sequence>
      <Sequence from={300} durationInFrames={TACIT_OPENING_FRAMES - 300}>
        <Audio
          src={staticFile("audio/music/storytelling/in-all-seriousness.mp3")}
          startFrom={0}
          volume={(f) => interpolate(f, [0, 35, 160, 260], [0, 0.045, 0.04, 0.065], clamp)}
        />
      </Sequence>
    </AbsoluteFill>
  );
};

export const TacitEditorialTail: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: "#000"}}>
    <Sequence from={0} durationInFrames={NEWS_FRAMES}>
      <NewsChorus />
    </Sequence>
    <Sequence from={NEWS_FRAMES - STORY_OVERLAP} durationInFrames={STORY_FRAMES}>
      <LivingWork />
      <Sequence from={6} durationInFrames={STORY_FRAMES - 6}>
        <Audio src={staticFile("tacit-opening/audio/opening-vo-race.wav")} volume={1} />
      </Sequence>
    </Sequence>
  </AbsoluteFill>
);

const Root: React.FC = () => (
  <>
    <Composition
      id="TacitOpening"
      component={TacitOpening}
      durationInFrames={TACIT_OPENING_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="TacitEditorialTail"
      component={TacitEditorialTail}
      durationInFrames={TACIT_TAIL_FRAMES}
      fps={FPS}
      width={1920}
      height={1080}
    />
  </>
);

registerRoot(Root);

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
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const FPS = 24;
// End on the black gap after the emblem passage, before the wordmark reveal.
const IDENT_FRAMES = 300;
// Whole utterances, longest first; round up to avoid cutting final syllables.
const NEWS_SEGMENTS = [36, 29, 21, 20, 17, 16, 15, 13, 12];
const NEWS_CUT_END = NEWS_SEGMENTS.reduce((sum, frames) => sum + frames, 0);
const NEWS_FRAMES = NEWS_CUT_END + 5;
const STORY_FRAMES = 168;
const NEWS_PAUSE = 6;
const LANES_START = 20;
export const TACIT_TAIL_FRAMES = NEWS_FRAMES + NEWS_PAUSE + STORY_FRAMES;
export const TACIT_OPENING_FRAMES = IDENT_FRAMES + TACIT_TAIL_FRAMES;

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

const NEWS = [
  "09-reuters-artificial-intelligence.mp4",
  "02-nbc-news-artificial-intelligence.mp4",
  "05-cnbc-artificial-intelligence.mp4",
  "06-cnn-ai.mp4",
  "08-cbs-ai.mp4",
  "07-sky-ai.mp4",
  "04-bbc-news-ai.mp4",
  "01-abc-news-ai.mp4",
  "03-bloomberg-ai.mp4",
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
  {name: "Apple Intelligence", src: "Apple_Intelligence.png"},
  {name: "ByteDance", src: "bytedance-icon.png"},
  {name: "Cerebras", src: "cerebras-net-logo.png"},
  {name: "Cognition", src: "cognition-ai-logo.png"},
  {name: "Copilot", src: "Copilot icon.png"},
  {name: "Cursor", src: "cursor-com-logo.png"},
  {name: "DeepMind", src: "deepmind-com-logo.png"},
  {name: "ElevenLabs", src: "elevenlabs-io-logo.png"},
  {name: "Hugging Face", src: "huggingface-co-logo.png"},
  {name: "Mistral", src: "mistral-ai-logo.png"},
  {name: "Pika", src: "pika-art-logo.png"},
  {name: "Qwen", src: "Qwen_logo.png"},
  {name: "Runway", src: "runwayml-com-logo.png"},
  {name: "SSI", src: "ssi-inc-logo.png"},
  {name: "Thinking Machines", src: "thinkingmachinesai_logo.png"},
  {name: "Gemini", src: "unnamed.png"},
  {name: "Supplied glass mark", src: "vvoaguaD5inxpz96kncmL2JbZbQ.png"},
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
  const screenScale = interpolate(frame, [0, 29, NEWS_CUT_END], [0.48, 0.70, 0.92], clamp);
  const screenRadius = interpolate(frame, [0, 90], [34, 12], clamp);
  const boundaries = NEWS_SEGMENTS.slice(0, -1).map((_, i) => NEWS_SEGMENTS.slice(0, i + 1).reduce((a, b) => a + b, 0));
  const cutIndex = boundaries.findIndex(cut => frame >= cut - 2 && frame <= cut + 1);
  const glitch = cutIndex >= 0;
  const shift = glitch ? (frame % 2 ? -1 : 1) * (3 + cutIndex * 0.6) : 0;

  return (
    <AbsoluteFill style={{backgroundColor: "#000", overflow: "hidden"}}>
      <svg width="0" height="0" style={{position: "absolute"}} aria-hidden="true">
        <defs><filter id="news-cut-glitch" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.002 0.12" numOctaves="1" seed={Math.max(0, cutIndex) + 3} result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale={glitch ? 18 : 0} xChannelSelector="R" yChannelSelector="G" result="torn" />
          <feColorMatrix in="torn" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="red" />
          <feOffset in="red" dx={shift} result="red-shift" />
          <feColorMatrix in="torn" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0" result="cyan" />
          <feOffset in="cyan" dx={-shift} result="cyan-shift" />
          <feBlend in="red-shift" in2="cyan-shift" mode="screen" />
        </filter></defs>
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `scale(${screenScale})`,
          borderRadius: screenRadius,
          overflow: "hidden",
          filter: glitch ? "url(#news-cut-glitch)" : undefined,
          boxShadow: `0 0 ${90 * (1 - screenScale)}px rgba(178,239,238,.3)`,
        }}
      >
        <Series>
          {NEWS.map((clip, index) => (
            <Series.Sequence key={clip} durationInFrames={NEWS_SEGMENTS[index]}>
              <AbsoluteFill>
                <OffthreadVideo
                  src={staticFile(`tacit-opening/video/news/${clip}`)}
                  volume={0.92}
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
      <Sequence from={NEWS_CUT_END} durationInFrames={5}>
        <Audio src={staticFile("tacit-opening/audio/news-burst-v8.wav")} startFrom={11} volume={0.30} />
      </Sequence>
      {frame >= NEWS_CUT_END && <AbsoluteFill style={{backgroundColor: "#000", justifyContent: "center"}}>
        <div style={{height: Math.max(1, 10 - (frame - NEWS_CUT_END) * 3), background: "#e8f1f4", opacity: interpolate(frame, [NEWS_CUT_END, NEWS_CUT_END + 4], [0.85, 0], clamp), boxShadow: "0 0 24px #c6e4e9", transform: `scaleX(${interpolate(frame, [NEWS_CUT_END, NEWS_CUT_END + 4], [0.92, 0.02], clamp)})`}} />
      </AbsoluteFill>}
    </AbsoluteFill>
  );
};

const PaperPhoto: React.FC<{src: string; index: number}> = ({src, index}) => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const portrait = height > width;
  const delay = index * 16;
  const progress = interpolate(frame - delay, [0, 13], [0, 1], clamp);
  const p = 1 - Math.pow(1 - progress, 3);
  const rotations = [-4, 3, -2, 4, -3, 1];
  const xs = [-12, 18, -8, 14, -16, 0].map(x => width / 2 + x);
  const ys = [8, -8, 5, -5, 8, 0].map(y => height * (portrait ? 0.57 : 0.59) + y);
  const approachY = interpolate(p, [0, 1], [height * 0.9, 0], clamp);
  // Keep each sheet opaque and in one 2D stacking context. The former
  // perspective/alpha combination produced black occlusion bands and ghosts.
  if (frame < delay) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: xs[index],
        top: ys[index],
        width: portrait ? 880 : 1120,
        height: portrait ? 550 : 630,
        padding: 9,
        background: "#f2f1ec",
        transformOrigin: "50% 50%",
        transform: `translate(-50%, -50%) translateY(${approachY}px) rotate(${rotations[index]}deg)`,
        zIndex: index + 1,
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
        flex: "0 0 150px",
        height: 150,
        boxSizing: "border-box",
        borderRadius: 26,
        background: agent.name === "Grokbot" || agent.name === "Kimi" ? "#08090b" : "linear-gradient(145deg, rgba(255,255,255,.15), rgba(255,255,255,.065))",
        border: "1px solid rgba(255,255,255,0.28)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,.34), inset 0 -1px 0 rgba(255,255,255,.08), 0 24px 60px rgba(0,0,0,.4)",
        // Layered translucent glass avoids Chromium backdrop-filter tile flicker
        // when these long masked strips move across the photo stack.
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 14,
      }}
    >
      <Img src={staticFile(`tacit-opening/logos/${agent.src}`)} style={{width: "100%", height: "100%", objectFit: "contain", borderRadius: 12, filter: agent.name === "Hermes" ? "invert(1)" : undefined}} />
    </div>
  );
};

const AgentLanes: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const reveal = interpolate(frame, [LANES_START, LANES_START + 16, 112], [0, 0.65, 1], clamp);
  const move = interpolate(frame, [70, 118], [0, 1], clamp);
  const easedMove = move * move * (3 - 2 * move);
  const laneTop = interpolate(easedMove, [0, 1], [height * 0.035, height / 2 - 175]);
  const laneBottom = interpolate(easedMove, [0, 1], [height * 0.965 - 150, height / 2 + 25]);
  // Disjoint finite strips: every supplied mark appears once across both lanes.
  const topAgents = AGENTS.filter((_, index) => index % 2 === 0);
  const bottomAgents = AGENTS.filter((_, index) => index % 2 === 1);
  const progress = interpolate(frame, [LANES_START, STORY_FRAMES - 1], [0, 1], clamp);
  const topTravel = Math.max(0, topAgents.length * 174 - 24 - width);
  const bottomTravel = Math.max(0, bottomAgents.length * 174 - 24 - width);
  return (
    <div style={{position: "absolute", inset: 0, opacity: reveal, overflow: "hidden", maskImage: "linear-gradient(90deg, transparent 0%, black 7%, black 93%, transparent 100%)"}}>
      <div style={{position: "absolute", top: laneTop, left: 0, display: "flex", gap: 24, transform: `translateX(${-topTravel * (1 - progress)}px)`}}>
        {topAgents.map((agent) => <GlassAgentTile key={agent.name} agent={agent} />)}
      </div>
      <div style={{position: "absolute", top: laneBottom, left: 0, display: "flex", gap: 24, transform: `translateX(${-bottomTravel * progress}px)`}}>
        {bottomAgents.map((agent) => <GlassAgentTile key={agent.name} agent={agent} />)}
      </div>
    </div>
  );
};

const LivingWork: React.FC = () => {
  const frame = useCurrentFrame();
  const camera = interpolate(frame, [0, 112, STORY_FRAMES], [0.98, 1, 1], clamp);
  const photosFade = interpolate(frame, [94, 122], [1, 0.10], clamp);
  const sceneOpacity = interpolate(frame, [0, 10], [0, 1], clamp);
  return (
    <AbsoluteFill style={{backgroundColor: "#030405", overflow: "hidden", opacity: sceneOpacity}}>
      <AbsoluteFill style={{transform: `scale(${camera})`, isolation: "isolate"}}>
        <div style={{position: "absolute", inset: 0, opacity: photosFade, zIndex: 0, isolation: "isolate"}}>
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
        <OffthreadVideo src={staticFile("tacit-opening/video/tacit-ident-v23.mp4")} volume={(f) => interpolate(f, [IDENT_FRAMES - 8, IDENT_FRAMES], [1, 0], clamp)} style={{width: "100%", height: "100%", objectFit: "cover"}} />
      </Sequence>
      <Sequence from={IDENT_FRAMES} durationInFrames={TACIT_TAIL_FRAMES}>
        <OffthreadVideo
          src={staticFile("tacit-opening/video/tacit-editorial-tail-precomp-me.mp4")}
          style={{width: "100%", height: "100%", objectFit: "cover"}}
        />
      </Sequence>
      <Sequence from={IDENT_FRAMES - 60} durationInFrames={TACIT_OPENING_FRAMES - IDENT_FRAMES + 60}>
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
    <Sequence from={NEWS_FRAMES + NEWS_PAUSE} durationInFrames={STORY_FRAMES}>
      <LivingWork />
      <Sequence from={16} durationInFrames={STORY_FRAMES - 16}>
        <Audio src={staticFile("tacit-opening/audio/opening-vo-race-me.wav")} volume={1} />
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
      id="TacitEditorialTailPortrait"
      component={TacitEditorialTail}
      durationInFrames={TACIT_TAIL_FRAMES}
      fps={FPS}
      width={1080}
      height={1920}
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

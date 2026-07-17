/**
 * How the Internet Works — hybrid blueprint: real B-roll for the hook
 * (grounds it in something relatable), then diagram components for the
 * body (the subject — DNS/routing/caching — is inherently more
 * diagram-friendly than filmable). Reuses src/components/structures.tsx's
 * Engine.* components, which until now only appeared in library-showcase
 * demos (mcv2/mcv3-demo.tsx), never in a finished narrated video.
 */

import "react";
import { Audio, OffthreadVideo, Sequence, staticFile, AbsoluteFill } from "remotion";
import { KineticCaption } from "./components/kinetic-captions";
import { GlassFlow, Counter, Outro, GLASS_THEME } from "./components/modcontv2";
import { SystemBox, LoadBalancer, Cache, Database } from "./components/structures";

const BRAND = { ...GLASS_THEME };
const VO_VOLUME = 10 ** (-6 / 20);
const MUSIC_VOLUME = 10 ** (-12 / 20);

const vo = (segment: string) => staticFile(`audio/internet-blueprint/${segment}.wav`);

const Scrim = () => (
  <AbsoluteFill
    style={{
      background:
        "linear-gradient(to bottom, rgba(0,0,0,0) 55%, rgba(0,0,0,0.8) 100%)",
    }}
  />
);

const DarkBg = () => <AbsoluteFill style={{ backgroundColor: BRAND.bg }} />;

// ─── Duration map (frames @30fps) ───────────────────────────
// Narration: hook 3.16s, context 3.44s, explain 6.04s, impact 3.99s,
// outro 2.18s (scripts/explainer-script.txt via generate-voiceover.sh
// --provider cartesia --voice morganfreeman). Hook video is real B-roll
// (public/video/internet/hook.mp4); everything else is diagram-only.

const D = {
  hook: 135, // hook.mp4: 4.5s real footage
  context: 124,
  explain: 212, // split into 4 sub-phases: DNS / load balancer / CDN / database
  impact: 140,
  outro: 110,
} as const;

const explainPhase = Math.floor(D.explain / 4);

const hookStart = 0;
const contextStart = hookStart + D.hook;
const explainStart = contextStart + D.context;
const impactStart = explainStart + D.explain;
const outroStart = impactStart + D.impact;

export const DURATION = outroStart + D.outro;
export const FPS = 30;

export const InternetBlueprint: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <Audio
      src={staticFile("audio/music/tech/investigations.mp3")}
      volume={MUSIC_VOLUME}
    />

    {/* Hook — real footage */}
    <Sequence from={hookStart} durationInFrames={D.hook}>
      <OffthreadVideo src={staticFile("video/internet/hook.mp4")} />
      <Audio src={vo("segment00")} volume={VO_VOLUME} />
      <Scrim />
      <KineticCaption
        lines={["Ever wondered what happens", "when you hit enter?"]}
        startFrame={0}
        totalDuration={D.hook}
        position={{ x: 540, y: 1650 }}
        fontSize={38}
      />
    </Sequence>

    {/* Context — transition into the diagram world */}
    <Sequence from={contextStart} durationInFrames={D.context}>
      <DarkBg />
      <Audio src={vo("segment01")} volume={VO_VOLUME} />
      <SystemBox
        title="Your Browser"
        subtitle="sends a request"
        position={{ x: 540, y: 860 }}
        width={520}
        height={320}
        color={BRAND.primary}
        startDelay={10}
      />
      <KineticCaption
        lines={["A chain of systems", "works together."]}
        startFrame={0}
        totalDuration={D.context}
        position={{ x: 540, y: 1650 }}
        fontSize={34}
      />
    </Sequence>

    {/* Explain — one system at a time */}
    <Sequence from={explainStart} durationInFrames={explainPhase}>
      <DarkBg />
      <SystemBox
        title="DNS Lookup"
        subtitle="yoursite.com → 192.0.2.1"
        position={{ x: 540, y: 860 }}
        width={560}
        height={280}
        color={BRAND.secondary}
        startDelay={5}
      />
    </Sequence>
    <Sequence from={explainStart + explainPhase} durationInFrames={explainPhase}>
      <DarkBg />
      <LoadBalancer label="Load Balancer" position={{ x: 540, y: 860 }} startDelay={5} />
    </Sequence>
    <Sequence from={explainStart + explainPhase * 2} durationInFrames={explainPhase}>
      <DarkBg />
      <Cache label="CDN Cache" hitRate={94} position={{ x: 540, y: 860 }} startDelay={5} />
    </Sequence>
    <Sequence from={explainStart + explainPhase * 3} durationInFrames={D.explain - explainPhase * 3}>
      <DarkBg />
      <Database label="Database" position={{ x: 540, y: 860 }} startDelay={5} />
    </Sequence>
    <Sequence from={explainStart} durationInFrames={D.explain}>
      <Audio src={vo("segment02")} volume={VO_VOLUME} />
      <KineticCaption
        lines={["DNS lookups.", "Load balancers.", "CDNs.", "Databases — all in milliseconds."]}
        startFrame={0}
        totalDuration={D.explain}
        lineDurations={[explainPhase, explainPhase, explainPhase, D.explain - explainPhase * 3]}
        position={{ x: 540, y: 1650 }}
        fontSize={36}
      />
    </Sequence>

    {/* Impact — the assembled chain */}
    <Sequence from={impactStart} durationInFrames={D.impact}>
      <DarkBg />
      <Audio src={vo("segment03")} volume={VO_VOLUME} />
      <GlassFlow from="You" to="DNS" label="lookup" position={{ x: 540, y: 700 }} color={BRAND.primary} delay={10} theme={BRAND} />
      <GlassFlow from="DNS" to="LB + CDN" label="routed" position={{ x: 540, y: 860 }} color={BRAND.secondary} delay={30} theme={BRAND} />
      <GlassFlow from="LB + CDN" to="Database" label="query" position={{ x: 540, y: 1020 }} color={BRAND.accent} delay={50} theme={BRAND} />
      <Counter from={0} to={80} suffix="ms" label="Typical round trip" position={{ x: 540, y: 1250 }} fontSize={56} color={BRAND.secondary} delay={65} theme={BRAND} />
      <KineticCaption
        lines={["That's frontend vs.", "systems architecture."]}
        startFrame={0}
        totalDuration={D.impact}
        position={{ x: 540, y: 1650 }}
        fontSize={34}
      />
    </Sequence>

    {/* Outro */}
    <Sequence from={outroStart} durationInFrames={D.outro}>
      <Audio src={vo("segment04")} volume={VO_VOLUME} />
      <Outro
        takeaway="That's the chain behind every page load."
        cta="Follow for more system deep-dives"
        duration={D.outro}
        theme={BRAND}
      />
    </Sequence>
  </AbsoluteFill>
);

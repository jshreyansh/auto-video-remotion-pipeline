/**
 * Explainer Blueprint — 5-beat explainer video
 * Hook → Context → Explain → Impact → CTA
 */

import "react";
import { Audio, Sequence, staticFile } from "remotion";
import { AlertTriangle, Clock, TrendingUp, Users } from "lucide-react";
import {
  Intro, Hook, Outro, Section, AttrBar,
  Label, GlassBullets, GlassFlow,
  GlassGauge, GlassStat, Counter, GlassStack, GlassProgress,
  GLASS_THEME,
} from "./components/modcontv2";
import { KineticCaption } from "./components/kinetic-captions";

// ─── Theme ──────────────────────────────────────────────────

const BRAND = { ...GLASS_THEME };

// ─── Audio ───────────────────────────────────────────────────
// VO -6dB, music bed -12dB per VISION.md's audio pipeline spec
// (10 ** (dB / 20) converts to Remotion's linear 0-1 volume).
const VO_VOLUME = 10 ** (-6 / 20);
const MUSIC_VOLUME = 10 ** (-12 / 20);

const vo = (segment: string) => staticFile(`audio/explainer-blueprint/${segment}.wav`);

// ─── Duration map (frames @30fps) ───────────────────────────
// hook1/context/explain/impact/outro durations are the actual narration
// segment lengths from scripts/explainer-blueprint-narration.txt, generated via
// `bash scripts/generate-audio.sh scripts/explainer-blueprint-narration.txt output/explainer-blueprint`,
// rounded up to frames plus a short trailing pause. Section dividers carry no
// narration and keep a fixed short duration.

const D = {
  intro: 90,
  hook1: 164, // segment00: 4.95s
  secProblem: 30,
  context: 362, // segment01: 11.56s
  secHow: 30,
  explain: 313, // segment02: 9.92s
  secImpact: 30,
  impact: 377, // segment03: 12.05s
  outro: 192, // segment04: 5.05s
} as const;

type K = keyof typeof D;

function s(key: K): [number, number] {
  let start = 0;
  for (const [k, v] of Object.entries(D)) {
    if (k === key) return [start, start + v];
    start += v;
  }
  return [0, 0];
}

// ─── 1. Intro / Hook ────────────────────────────────────────

const SIntro = () => (
  <Intro title="Why Most Teams Miss Deadlines" subtitle="An Explainer Blueprint" theme={BRAND} duration={D.intro} />
);

const SHook1 = () => (
  <>
    <Audio src={vo("segment00")} volume={VO_VOLUME} />
    <Hook text="What if the bottleneck isn't your team — it's your process?" context="A 5-minute breakdown." duration={D.hook1} theme={BRAND} />
  </>
);

// ─── 2. Context (The Problem) ───────────────────────────────

const SSecProblem = () => (
  <Section title="The Problem" number={1} duration={D.secProblem} theme={BRAND} />
);

const SContext = () => (
  <div style={{ width: "100%", height: "100%", backgroundColor: BRAND.bg }}>
    <Audio src={vo("segment01")} volume={VO_VOLUME} />
    <Label text="Where time actually goes" position={{ x: 540, y: 420 }} fontSize={32} delay={0} />
    <GlassBullets
      items={[
        "Teams spend 40% of their week in status meetings",
        "Handoffs between tools lose context every time",
        "Decisions stall waiting on the wrong approver",
        "Rework eats the time saved by moving fast",
      ]}
      position={{ x: 540, y: 560 }}
      color={BRAND.accent}
      delay={10}
      stagger={8}
      theme={BRAND}
    />
    <KineticCaption
      lines={["Time keeps leaking through", "meetings, handoffs, and rework."]}
      startFrame={0}
      perLineDuration={Math.floor(D.context / 2)}
      position={{ x: 540, y: 1650 }}
      fontSize={34}
    />
    <AttrBar text="Explainer Blueprint — The Problem" theme={BRAND} />
  </div>
);

// ─── 3. Explain (How It Works) ──────────────────────────────

const SSecHow = () => (
  <Section title="How It Works" number={2} duration={D.secHow} theme={BRAND} />
);

const SExplain = () => (
  <div style={{ width: "100%", height: "100%", backgroundColor: BRAND.bg }}>
    <Audio src={vo("segment02")} volume={VO_VOLUME} />
    <Label text="One continuous flow, not four handoffs" position={{ x: 540, y: 420 }} fontSize={30} delay={0} />
    <GlassFlow from="Request" to="Triage" label="auto" position={{ x: 540, y: 780 }} color={BRAND.primary} delay={10} />
    <GlassFlow from="Triage" to="Owner" label="routed" position={{ x: 540, y: 960 }} color={BRAND.secondary} delay={30} />
    <GlassFlow from="Owner" to="Shipped" label="tracked" position={{ x: 540, y: 1140 }} color={BRAND.accent} delay={50} />
    <KineticCaption
      lines={["Triaged automatically,", "routed, and tracked until it ships."]}
      startFrame={60}
      perLineDuration={Math.floor((D.explain - 60) / 2)}
      position={{ x: 540, y: 1650 }}
      fontSize={34}
    />
    <AttrBar text="Explainer Blueprint — How It Works" theme={BRAND} />
  </div>
);

// ─── 4. Impact ───────────────────────────────────────────────

const SSecImpact = () => (
  <Section title="The Impact" number={3} duration={D.secImpact} theme={BRAND} />
);

const SImpact = () => (
  <div style={{ width: "100%", height: "100%", backgroundColor: BRAND.bg }}>
    <Audio src={vo("segment03")} volume={VO_VOLUME} />
    <GlassStat icon={Clock} value="-63%" label="Cycle Time" position={{ x: 175, y: 500 }} color={BRAND.secondary} delay={0} theme={BRAND} />
    <GlassStat icon={AlertTriangle} value="-80%" label="Missed Deadlines" position={{ x: 540, y: 500 }} color={BRAND.accent} delay={5} theme={BRAND} />
    <GlassStat icon={Users} value="4x" label="Team Capacity" position={{ x: 905, y: 500 }} color={BRAND.primary} delay={10} theme={BRAND} />

    <GlassGauge value={94} label="On-Time Delivery" position={{ x: 310, y: 860 }} size={280} delay={14} />
    <Counter from={0} to={2400} suffix="hrs" label="Time Saved / Year" position={{ x: 810, y: 860 }} fontSize={56} color={BRAND.secondary} delay={20} />

    <GlassStack
      layers={[
        { label: "Meetings", value: 15, color: BRAND.primary },
        { label: "Focused Work", value: 65, color: BRAND.secondary },
        { label: "Handoffs", value: 20, color: BRAND.accent },
      ]}
      position={{ x: 540, y: 1280 }}
      width={640}
      height={48}
      title="Time Allocation After"
      delay={26}
      theme={BRAND}
    />

    <GlassProgress progress={94} label="Adoption" position={{ x: 540, y: 1440 }} width={640} color={BRAND.primary} delay={32} />
    <GlassProgress progress={87} label="Team Satisfaction" position={{ x: 540, y: 1500 }} width={640} color={BRAND.secondary} delay={36} />

    <KineticCaption
      lines={["Cycle time down 63%.", "Team capacity up 4x."]}
      startFrame={0}
      perLineDuration={Math.floor(D.impact / 2)}
      position={{ x: 540, y: 1680 }}
      fontSize={34}
    />

    <AttrBar text="Explainer Blueprint — The Impact" theme={BRAND} />
  </div>
);

// ─── 5. CTA ──────────────────────────────────────────────────

const SOutro = () => (
  <>
    <Audio src={vo("segment04")} volume={VO_VOLUME} />
    <Outro
      takeaway="Fix the process, and the deadlines fix themselves."
      cta="Start your free trial today"
      duration={D.outro}
      theme={BRAND}
    />
  </>
);

// ─── Main Composition ───────────────────────────────────────

export const ExplainerBlueprint: React.FC = () => (
  <>
    <Audio
      src={staticFile("audio/explainer-blueprint/music-bed.wav")}
      volume={MUSIC_VOLUME}
    />
    <Sequence from={s("intro")[0]} durationInFrames={D.intro}><SIntro /></Sequence>
    <Sequence from={s("hook1")[0]} durationInFrames={D.hook1}><SHook1 /></Sequence>
    <Sequence from={s("secProblem")[0]} durationInFrames={D.secProblem}><SSecProblem /></Sequence>
    <Sequence from={s("context")[0]} durationInFrames={D.context}><SContext /></Sequence>
    <Sequence from={s("secHow")[0]} durationInFrames={D.secHow}><SSecHow /></Sequence>
    <Sequence from={s("explain")[0]} durationInFrames={D.explain}><SExplain /></Sequence>
    <Sequence from={s("secImpact")[0]} durationInFrames={D.secImpact}><SSecImpact /></Sequence>
    <Sequence from={s("impact")[0]} durationInFrames={D.impact}><SImpact /></Sequence>
    <Sequence from={s("outro")[0]} durationInFrames={D.outro}><SOutro /></Sequence>
  </>
);

// ─── Export metadata for registration ───────────────────────

export const DURATION = Object.values(D).reduce((a, b) => a + b, 0);
export const FPS = 30;

/**
 * MCv3 Demo — Polished portrait showcase
 * Comic Neue · Glassmorphism · Lucide · Bounds-checked
 */

import "react";
import { Sequence } from "remotion";
import { Activity, Cpu, Zap, Server as ServerIcon, Database } from "lucide-react";
import {
  Intro, Hook, Outro, Section, AttrBar,
  Counter, GlassProgress, GlassGauge, GlassStack,
  GlassSlots, GlassServers, GlassFlow,
  GlassBullets, GlassCard, GlassSysBox, GlassStat,
  GLASS_THEME,
} from "./components/modcontv2";

// ─── Theme ──────────────────────────────────────────────────

const BRAND = { ...GLASS_THEME };

// ─── Duration map (frames @30fps) ───────────────────────────

const D = {
  intro: 90, hook1: 70, hook2: 70,
  sec1: 30, slots: 100,
  sec2: 30, servers: 100,
  sec3: 30, flow: 90,
  sec4: 30, stats: 130,
  sec5: 30, cards: 100,
  sec6: 30, summary: 110,
  outro: 110,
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

// ─── Scenes ─────────────────────────────────────────────────

const SIntro =       () => <Intro title="MCv3 — Modular Content Engine" subtitle="Comic Neue · Glassmorphism · Portrait-first" theme={BRAND} duration={D.intro} />;
const SHook1 =       () => <Hook text="What if every component was designed for the canvas it lives on?" context="Portrait-first. Not retrofitted." duration={D.hook1} theme={BRAND} />;
const SHook2 =       () => <Hook text="Consistent design language across every slide" context="Same palette. Same radii. Same animation rhythm." duration={D.hook2} theme={BRAND} />;

const SSec1 = () => (<Section title="Resource Pools" number={1} duration={D.sec1} theme={BRAND} />);
const SSec2 = () => (<Section title="Load Distribution" number={2} duration={D.sec2} theme={BRAND} />);
const SSec3 = () => (<Section title="Data Flow" number={3} duration={D.sec3} theme={BRAND} />);
const SSec4 = () => (<Section title="Live Metrics" number={4} duration={D.sec4} theme={BRAND} />);
const SSec5 = () => (<Section title="System Cards" number={5} duration={D.sec5} theme={BRAND} />);
const SSec6 = () => (<Section title="Architecture" number={6} duration={D.sec6} theme={BRAND} />);

// ─── 1. Resource Pools ──────────────────────────────────────

const SSlots = () => {
  const slots = Array.from({ length: 8 }, (_, i) => ({
    id: `w${i + 1}`, label: `Worker ${i + 1}`, active: i < 5,
  }));
  return (
    <div style={{ width: "100%", height: "100%", backgroundColor: BRAND.bg }}>
      <GlassSlots slots={slots} position={{ x: 540, y: 960 }} label="Connection Pool" color={BRAND.primary} cols={4} delay={0} />
      <AttrBar text="MCv3 — Resource Pools" theme={BRAND} />
    </div>
  );
};

// ─── 2. Load Distribution ───────────────────────────────────

const SServers = () => {
  const servers = Array.from({ length: 4 }, (_, i) => ({
    id: `s${i + 1}`, label: `Server ${i + 1}`, load: 28 + Math.round(Math.sin(i * 2.5) * 16),
  }));
  return (
    <div style={{ width: "100%", height: "100%", backgroundColor: BRAND.bg }}>
      <GlassServers servers={servers} position={{ x: 540, y: 960 }} label="Load Balancer" color={BRAND.secondary} delay={0} />
      <AttrBar text="MCv3 — Load Distribution" theme={BRAND} />
    </div>
  );
};

// ─── 3. Data Flow ───────────────────────────────────────────

const SFlow = () => (
  <div style={{ width: "100%", height: "100%", backgroundColor: BRAND.bg }}>
    <GlassFlow from="Client" to="Gateway" label="HTTPS" position={{ x: 540, y: 780 }} color={BRAND.primary} delay={0} />
    <GlassFlow from="Gateway" to="Services" label="gRPC" position={{ x: 540, y: 960 }} color={BRAND.secondary} delay={15} />
    <GlassFlow from="Services" to="Database" label="SQL" position={{ x: 540, y: 1140 }} color={BRAND.accent} delay={30} />
    <AttrBar text="MCv3 — Data Flow" theme={BRAND} />
  </div>
);

// ─── 4. Live Metrics ────────────────────────────────────────

const SStats = () => (
  <div style={{ width: "100%", height: "100%", backgroundColor: BRAND.bg }}>
    {/* Stat row — spread across top */}
    <GlassStat icon={Cpu} value="1.2k" label="RPS" position={{ x: 175, y: 680 }} color={BRAND.primary} delay={0} theme={BRAND} />
    <GlassStat icon={Activity} value="99.9%" label="Uptime" position={{ x: 540, y: 680 }} color={BRAND.secondary} delay={5} theme={BRAND} />
    <GlassStat icon={Zap} value="42ms" label="Latency" position={{ x: 905, y: 680 }} color={BRAND.accent} delay={10} theme={BRAND} />

    {/* Speedometer gauge — center-left */}
    <GlassGauge value={78} label="CPU Utilisation" position={{ x: 310, y: 1060 }} size={300} delay={12} />

    {/* Counter — right side */}
    <Counter from={0} to={99.9} suffix="%" label="Cache Hit Rate" position={{ x: 810, y: 1060 }} color={BRAND.secondary} delay={18} />

    {/* Stack chart */}
    <GlassStack
      layers={[
        { label: "Web", value: 42, color: BRAND.primary },
        { label: "API", value: 28, color: BRAND.secondary },
        { label: "DB", value: 18, color: BRAND.accent },
        { label: "Cache", value: 12, color: "#fbbf24" },
      ]}
      position={{ x: 540, y: 1360 }}
      width={640} height={48}
      title="Traffic"
      delay={22}
      theme={BRAND}
    />

    {/* Progress bars */}
    <GlassProgress progress={91} label="Health" position={{ x: 540, y: 1490 }} width={640} color={BRAND.primary} delay={26} />
    <GlassProgress progress={67} label="Cache Hit" position={{ x: 540, y: 1550 }} width={640} color={BRAND.secondary} delay={30} />

    <AttrBar text="MCv3 — Live Metrics" theme={BRAND} />
  </div>
);

// ─── 5. System Cards ────────────────────────────────────────

const SCards = () => (
  <div style={{ width: "100%", height: "100%", backgroundColor: BRAND.bg }}>
    <GlassCard position={{ x: 540, y: 740 }} width={700} height={220} delay={0}>
      <div style={{ marginBottom: 12 }}><ServerIcon size={36} color={BRAND.primary} /></div>
      <div style={{ color: "#fff", fontSize: 26, fontWeight: 700, fontFamily: BRAND.font, marginBottom: 6 }}>Edge Servers</div>
      <div style={{ color: BRAND.muted, fontSize: 18, fontFamily: BRAND.font, textAlign: "center", maxWidth: 500 }}>
        12 nodes across 4 regions · <span style={{ color: BRAND.secondary }}>99.9%</span> uptime
      </div>
    </GlassCard>

    <GlassCard position={{ x: 540, y: 1020 }} width={700} height={220} delay={10}>
      <div style={{ marginBottom: 12 }}><Database size={36} color={BRAND.secondary} /></div>
      <div style={{ color: "#fff", fontSize: 26, fontWeight: 700, fontFamily: BRAND.font, marginBottom: 6 }}>Database Cluster</div>
      <div style={{ color: BRAND.muted, fontSize: 18, fontFamily: BRAND.font, textAlign: "center", maxWidth: 500 }}>
        Primary + 3 replicas · <span style={{ color: BRAND.accent }}>~2ms</span> read latency
      </div>
    </GlassCard>

    <AttrBar text="MCv3 — System Cards" theme={BRAND} />
  </div>
);

// ─── 6. Architecture Summary ─────────────────────────────────

const SSummary = () => (
  <div style={{ width: "100%", height: "100%", backgroundColor: BRAND.bg }}>
    <GlassSysBox title="MCv3 Architecture" position={{ x: 540, y: 960 }} width={860} height={520} color={BRAND.primary} delay={0}>
      <GlassBullets
        items={[
          "1080×1920 portrait — designed for the canvas",
          "Glassmorphism with soft complementary colours",
          "Lucide icons throughout — clean and scalable",
          "Inter typography for social readability",
          "Consistent glass aesthetics across all scenes",
          "Spring-animated entry for every element",
        ]}
        position={{ x: 540, y: 970 }}
        color={BRAND.primary}
        delay={12}
        stagger={5}
        theme={BRAND}
      />
    </GlassSysBox>
    <AttrBar text="MCv3 — Architecture" theme={BRAND} />
  </div>
);

// ─── Outro ──────────────────────────────────────────────────

const SOutro = () => (
  <Outro
    takeaway="Build for the canvas, not for the editor."
    cta="MCv3 — Consistent. Playful. Polished."
    duration={D.outro}
    theme={BRAND}
  />
);

// ─── Main Composition ───────────────────────────────────────

export const MCv3Demo: React.FC = ({ }) => (
  <>
    <Sequence from={s("intro")[0]} durationInFrames={D.intro}><SIntro /></Sequence>
    <Sequence from={s("hook1")[0]} durationInFrames={D.hook1}><SHook1 /></Sequence>
    <Sequence from={s("hook2")[0]} durationInFrames={D.hook2}><SHook2 /></Sequence>
    <Sequence from={s("sec1")[0]} durationInFrames={D.sec1}><SSec1 /></Sequence>
    <Sequence from={s("slots")[0]} durationInFrames={D.slots}><SSlots /></Sequence>
    <Sequence from={s("sec2")[0]} durationInFrames={D.sec2}><SSec2 /></Sequence>
    <Sequence from={s("servers")[0]} durationInFrames={D.servers}><SServers /></Sequence>
    <Sequence from={s("sec3")[0]} durationInFrames={D.sec3}><SSec3 /></Sequence>
    <Sequence from={s("flow")[0]} durationInFrames={D.flow}><SFlow /></Sequence>
    <Sequence from={s("sec4")[0]} durationInFrames={D.sec4}><SSec4 /></Sequence>
    <Sequence from={s("stats")[0]} durationInFrames={D.stats}><SStats /></Sequence>
    <Sequence from={s("sec5")[0]} durationInFrames={D.sec5}><SSec5 /></Sequence>
    <Sequence from={s("cards")[0]} durationInFrames={D.cards}><SCards /></Sequence>
    <Sequence from={s("sec6")[0]} durationInFrames={D.sec6}><SSec6 /></Sequence>
    <Sequence from={s("summary")[0]} durationInFrames={D.summary}><SSummary /></Sequence>
    <Sequence from={s("outro")[0]} durationInFrames={D.outro}><SOutro /></Sequence>
  </>
);

// ─── Export metadata for registration ───────────────────────

export const DURATION = Object.values(D).reduce((a, b) => a + b, 0);
export const FPS = 30;

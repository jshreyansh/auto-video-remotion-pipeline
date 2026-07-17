/**
 * MCv2 Demo — Glassmorphism showcase
 * modcontv2 components with Lucide icons and soft palette
 */

import React from "react";
import { AbsoluteFill, Sequence } from "remotion";

import { Cpu, Activity, Zap } from "lucide-react";
import {
  Intro, Hook, Outro, Section, AttrBar,
  Counter, GlassProgress, GlassGauge, GlassStack,
  GlassSlots, GlassServers, GlassFlow,
  GlassBullets, GlassCard, GlassSysBox, GlassStat,
  GLASS_THEME,
} from "./components/modcontv2";

// ─── Palette ──────────────────────────────────────────────────

const BRAND = {
  ...GLASS_THEME,
  primary: "#818cf8",
  secondary: "#2dd4bf",
  accent: "#f472b6",
};

// ─── Scene durations ──────────────────────────────────────────

const DURATIONS = {
  intro: 90,
  hook1: 75,
  section1: 35,
  gridSlots: 120,
  section2: 35,
  serverRow: 120,
  section3: 35,
  dataFlow: 100,
  section4: 35,
  stats: 130,
  section5: 35,
  summary: 100,
  outro: 120,
};

function t(name: keyof typeof DURATIONS): [number, number] {
  let start = 0;
  for (const [k, v] of Object.entries(DURATIONS)) {
    if (k === name) return [start, start + v];
    start += v;
  }
  return [0, 0];
}

// ─── Scenes ───────────────────────────────────────────────────

const SceneIntro: React.FC = () => (
  <Intro title="Modular Content Engine" subtitle="Glassmorphism · Lucide · Portrait-first" theme={BRAND} duration={DURATIONS.intro} />
);

const SceneHook: React.FC = () => (
  <Hook text="What if every component was built for portrait first?" context="No retrofitting. Soft. Modern." duration={DURATIONS.hook1} theme={BRAND} />
);

const SceneDiv1: React.FC = () => (
  <Section title="Resource Pools" number={1} duration={DURATIONS.section1} theme={BRAND} />
);

const SceneSlots: React.FC = () => {
  const slots = Array.from({ length: 8 }, (_, i) => ({
    id: `w${i + 1}`, label: `Worker ${i + 1}`, active: i < 5,
  }));
  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.bg }}>
      <GlassSlots slots={slots} position={{ x: 540, y: 960 }} label="Connection Pool" color={BRAND.primary} cols={4} delay={0} />
      <AttrBar text="MCv2 — Resource Pools" theme={BRAND} />
    </AbsoluteFill>
  );
};

const SceneDiv2: React.FC = () => (
  <Section title="Load Balancing" number={2} duration={DURATIONS.section2} theme={BRAND} />
);

const SceneServers: React.FC = () => {
  const servers = Array.from({ length: 4 }, (_, i) => ({
    id: `s${i + 1}`, label: `Server ${i + 1}`,
    load: 25 + Math.round(Math.sin(i * 2.5) * 18),
  }));
  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.bg }}>
      <GlassServers servers={servers} position={{ x: 540, y: 960 }} label="Load Balancer" color={BRAND.secondary} delay={0} />
      <AttrBar text="MCv2 — Load Balancing" theme={BRAND} />
    </AbsoluteFill>
  );
};

const SceneDiv3: React.FC = () => (
  <Section title="Data Flow" number={3} duration={DURATIONS.section3} theme={BRAND} />
);

const SceneFlow: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: BRAND.bg }}>
    <GlassFlow from="Client" to="API Gateway" label="HTTP" position={{ x: 540, y: 820 }} color={BRAND.primary} delay={0} />
    <GlassFlow from="API Gateway" to="Services" label="gRPC" position={{ x: 540, y: 970 }} color={BRAND.secondary} delay={15} />
    <GlassFlow from="Services" to="Database" label="SQL" position={{ x: 540, y: 1120 }} color={BRAND.accent} delay={30} />
    <AttrBar text="MCv2 — Data Flow" theme={BRAND} />
  </AbsoluteFill>
);

const SceneDiv4: React.FC = () => (
  <Section title="Live Metrics" number={4} duration={DURATIONS.section4} theme={BRAND} />
);

const SceneStats: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: BRAND.bg }}>
    {/* Stat cards at top */}
    <GlassStat icon={Cpu} value="1.2k" label="RPS" position={{ x: 270, y: 680 }} color={BRAND.primary} delay={0} theme={BRAND} />
    <GlassStat icon={Activity} value="99.9%" label="Uptime" position={{ x: 540, y: 680 }} color={BRAND.secondary} delay={5} theme={BRAND} />
    <GlassStat icon={Zap} value="42ms" label="Latency" position={{ x: 810, y: 680 }} color={BRAND.accent} delay={10} theme={BRAND} />

    {/* Gauge */}
    <GlassGauge value={76} label="CPU Utilisation" position={{ x: 320, y: 1080 }} size={280} delay={12} />

    {/* Stack */}
    <GlassStack
      layers={[
        { label: "Web", value: 45, color: "#818cf8" },
        { label: "API", value: 30, color: "#2dd4bf" },
        { label: "DB", value: 20, color: "#f472b6" },
        { label: "Cache", value: 10, color: "#fbbf24" },
      ]}
      position={{ x: 540, y: 1380 }}
      width={600} height={50}
      title="Traffic Distribution"
      delay={15}
    />

    {/* Progress bars */}
    <GlassProgress progress={92} label="System Health" position={{ x: 540, y: 1500 }} width={600} color={BRAND.primary} delay={18} />
    <GlassProgress progress={68} label="Cache Hit Rate" position={{ x: 540, y: 1550 }} width={600} color={BRAND.secondary} delay={22} />

    <AttrBar text="MCv2 — Live Metrics" theme={BRAND} />
  </AbsoluteFill>
);

const SceneDiv5: React.FC = () => (
  <Section title="Architecture" number={5} duration={DURATIONS.section5} theme={BRAND} />
);

const SceneSummary: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: BRAND.bg }}>
    <GlassSysBox title="MCv2 Architecture" position={{ x: 540, y: 960 }} width={850} height={550} color={BRAND.primary} delay={0}>
      <GlassBullets
        items={[
          "Built for 1080×1920 portrait from day one",
          "Glassmorphism with soft complementary colours",
          "Lucide icons — zero emoji dependencies",
          "Consistent API across all 18 components",
          "Spring-animated entry for every element",
        ]}
        position={{ x: 540, y: 970 }}
        color={BRAND.primary}
        delay={12}
        stagger={6}
        theme={BRAND}
      />
    </GlassSysBox>
    <AttrBar text="MCv2 — Architecture" theme={BRAND} />
  </AbsoluteFill>
);

const SceneOutro: React.FC = () => (
  <Outro
    takeaway="Design for the canvas, not for the code."
    cta="modcontv2 — Soft. Clean. Scalable."
    duration={DURATIONS.outro}
    theme={BRAND}
  />
);

// ─── Main Composition ─────────────────────────────────────────

export const MCv2Demo: React.FC = () => (
  <>
    <Sequence from={t("intro")[0]} durationInFrames={DURATIONS.intro}><SceneIntro /></Sequence>
    <Sequence from={t("hook1")[0]} durationInFrames={DURATIONS.hook1}><SceneHook /></Sequence>
    <Sequence from={t("section1")[0]} durationInFrames={DURATIONS.section1}><SceneDiv1 /></Sequence>
    <Sequence from={t("gridSlots")[0]} durationInFrames={DURATIONS.gridSlots}><SceneSlots /></Sequence>
    <Sequence from={t("section2")[0]} durationInFrames={DURATIONS.section2}><SceneDiv2 /></Sequence>
    <Sequence from={t("serverRow")[0]} durationInFrames={DURATIONS.serverRow}><SceneServers /></Sequence>
    <Sequence from={t("section3")[0]} durationInFrames={DURATIONS.section3}><SceneDiv3 /></Sequence>
    <Sequence from={t("dataFlow")[0]} durationInFrames={DURATIONS.dataFlow}><SceneFlow /></Sequence>
    <Sequence from={t("section4")[0]} durationInFrames={DURATIONS.section4}><SceneDiv4 /></Sequence>
    <Sequence from={t("stats")[0]} durationInFrames={DURATIONS.stats}><SceneStats /></Sequence>
    <Sequence from={t("section5")[0]} durationInFrames={DURATIONS.section5}><SceneDiv5 /></Sequence>
    <Sequence from={t("summary")[0]} durationInFrames={DURATIONS.summary}><SceneSummary /></Sequence>
    <Sequence from={t("outro")[0]} durationInFrames={DURATIONS.outro}><SceneOutro /></Sequence>
  </>
);

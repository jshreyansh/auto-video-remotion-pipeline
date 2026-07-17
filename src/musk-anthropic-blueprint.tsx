/**
 * "I was clearly wrong" — Musk praises Mythos/Fable, promises not to cut
 * off Anthropic (2026-07-12). PAPER_THEME, frenemies framing, receipts
 * side-by-side.
 *
 * Source: TechCrunch, "Elon Musk praises Mythos/Fable, promises not to
 * cut off Anthropic", Julie Bort, July 9 2026,
 * https://techcrunch.com/2026/07/09/elon-musk-praises-mythos-fable-promises-not-to-cut-off-anthropic/
 *
 * Image sources:
 * - musk.jpg: Wikimedia (reused from spacex-story), musk-cutout.png via cutout-sticker.py
 * - dario-amodei.jpg: Wikimedia (reused from agent-reach-story), dario-cutout.png via cutout-sticker.py
 * - xai-logo-white.svg (white-fill copy of xai-logo.svg for dark chips) / anthropic-logo.svg /
 *   spacex-logo.svg / google-logo.svg: reused (see origin stories)
 * - claude-logo.svg: Wikimedia, "Claude AI symbol.svg" (CC0)
 * - pexels-datacenter.jpg: Pexels photo 17489151 (free license)
 * - article-headline.png: crop of the article page, captured 2026-07-12
 */

import "react";
import React from "react";
import { Audio, Sequence, staticFile, AbsoluteFill, Img, useCurrentFrame, interpolate, random } from "remotion";
import {
  PAPER_THEME, PaperBackground, StickerCutout, TornLabel, SerifStamp, TapeStrip, TornDivider, PaperPanel,
  CutoutPhoto, ScribbleCircle, ArrowDoodle, HighlightSwipe, KenBurnsDrift,
} from "./components/paper";
import { KineticCaption } from "./components/kinetic-captions";
import { Heart, UserPlus, Scissors, Server, Crown, Banknote } from "lucide-react";
import seg00 from "../public/audio/musk-anthropic/segment00.json";
import seg01 from "../public/audio/musk-anthropic/segment01.json";
import seg02 from "../public/audio/musk-anthropic/segment02.json";
import seg03 from "../public/audio/musk-anthropic/segment03.json";
import seg04 from "../public/audio/musk-anthropic/segment04.json";
import seg05 from "../public/audio/musk-anthropic/segment05.json";

const T = PAPER_THEME;
export const FPS = 30;
const f = (s: number) => Math.round(s * FPS);
const VO_VOLUME = 10 ** (-6 / 20);
const MUSIC_VOLUME = 10 ** (-22 / 20);
const vo = (s: string) => staticFile(`audio/musk-anthropic/${s}.wav`);
const img = (n: string) => staticFile(`images/musk-anthropic-story/${n}`);

const D = {
  s00: f(5.108) + 6, s01: f(4.923) + 6, s02: f(6.455) + 6,
  s03: f(10.031) + 6, s04: f(6.409) + 6, s05: f(3.901) + 24, s06: f(6.2),
} as const;
let cursor = 0;
const START: Record<keyof typeof D, number> = {} as never;
for (const [k, v] of Object.entries(D)) { START[k as keyof typeof D] = cursor; cursor += v; }
export const DURATION = cursor;

const captionProps = { position: { x: 540, y: 1560 }, fontSize: 42, maxWidth: 940, theme: T };

/** Money raining down over the numbers wall — the $1.25B/month made
 *  visceral. Banknotes tumble from above the panel to the floor. */
const MoneyRain: React.FC<{ delay: number; duration: number }> = ({ delay, duration }) => {
  const frame = useCurrentFrame();
  return (
    <>
      {Array.from({ length: 14 }).map((_, i) => {
        const start = delay + i * 6 + Math.round(random(`mr-d${i}`) * 8);
        const rel = frame - start;
        if (rel < 0 || frame > delay + duration) return null;
        const fall = 100 + Math.round(random(`mr-f${i}`) * 30); // frames to cross the screen
        const x = 50 + random(`mr-x${i}`) * 960;
        const y = interpolate(rel, [0, fall], [-120, 1750]);
        const sway = Math.sin(rel / 9 + i) * 34;
        // sway like falling paper — never accumulate into a vertical spin
        const rot = (random(`mr-r${i}`) - 0.5) * 40 + Math.sin(rel / 11 + i * 2) * 20;
        const size = 58 + Math.round(random(`mr-z${i}`) * 42);
        return (
          <div key={i} style={{ position: "absolute", left: x + sway, top: y, color: PAPER_THEME.accent, transform: `rotate(${rot}deg)`, opacity: 0.9, filter: "drop-shadow(1px 2px 2px rgba(38,35,32,0.25))" }}>
            <Banknote size={size} strokeWidth={1.8} fill="rgba(201,151,58,0.22)" />
          </div>
        );
      })}
    </>
  );
};

const L = {
  s00: ["Elon Musk just said 4 words", "nobody expected: \"I was clearly wrong.\""],
  s01: ["In 2025, he posted that winning", "was never even possible for Anthropic."],
  s02: ["Now? He calls them \"obviously the", "leader in AI,\" and says no", "model matches Mythos and Fable."],
  s03: ["Here's the twist: Anthropic's AI runs", "on his servers. A $40 billion", "contract, $1.25 billion a month, for", "300 megawatts of SpaceX compute."],
  s04: ["So when users asked, would you", "ever cut them off? Musk promised:", "\"That's not my style.\""],
  s05: ["Your biggest rival hosts your AI.", "Welcome to the frenemy era."],
};

export const MuskAnthropicBlueprint: React.FC = () => (
  <AbsoluteFill>
    <PaperBackground theme={T} />
    <Audio src={staticFile("audio/music/calm/meditation-impromptu-02.mp3")} volume={MUSIC_VOLUME} />

    {/* S00 — HOOK: Musk cutout + the four words as a giant serif stamp */}
    <Sequence from={START.s00} durationInFrames={D.s00}>
      <Audio src={vo("segment00")} volume={VO_VOLUME} />
      <KenBurnsDrift zoom={1.06} pan={{ x: 6, y: -8 }} seconds={5.4}>
        <PaperPanel position={{ x: 540, y: 640 }} width={920} height={1020} color="#f4efe2" delay={0} rotate={-1} seed="s00-panel" />
        <TapeStrip position={{ x: 200, y: 170 }} delay={4} rotate={-38} />
        <TapeStrip position={{ x: 875, y: 175 }} delay={6} rotate={35} />
        <CutoutPhoto src={img("musk-cutout.png")} position={{ x: 540, y: 520 }} width={500} delay={3} rotate={-1.5} seed="s00-musk" />
        <StickerCutout position={{ x: 220, y: 300 }} width={150} height={150} delay={f(0.7)} rotate={-4} seed="s00-xai">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a0a0a", padding: 16 }}>
            <Img src={img("xai-logo-white.svg")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        </StickerCutout>
        <StickerCutout position={{ x: 860, y: 300 }} width={150} height={150} delay={f(1.0)} rotate={4} seed="s00-spacex">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", padding: 18 }}>
            <Img src={img("spacex-logo.svg")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        </StickerCutout>
        <SerifStamp text={'"I was\nclearly wrong"'} position={{ x: 540, y: 1010 }} delay={f(2.6)} fontSize={88} color={T.primary} />
        <TornLabel text="— Elon Musk, on Anthropic" position={{ x: 540, y: 1200 }} delay={f(3.4)} fontSize={26} seed="s00-attr" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s00} startFrame={0} totalDuration={D.s00} wordTimings={seg00} {...captionProps} />
    </Sequence>

    {/* S01 — THE RECEIPT: his 2025 take, stamped and dated */}
    <Sequence from={START.s01} durationInFrames={D.s01}>
      <Audio src={vo("segment01")} volume={VO_VOLUME} />
      <TornDivider y={115} delay={0} seed="s01-div" />
      <KenBurnsDrift zoom={1.05} pan={{ x: -6, y: -8 }} seconds={5.2}>
        <SerifStamp text="The receipts" position={{ x: 540, y: 250 }} delay={4} fontSize={62} />
        <PaperPanel position={{ x: 540, y: 700 }} width={860} height={560} color="#ecdfd5" delay={f(0.6)} rotate={-1.5} seed="s01-panel" />
        <TapeStrip position={{ x: 230, y: 450 }} delay={f(0.9)} rotate={-36} />
        <TornLabel text="September 2025" position={{ x: 350, y: 540 }} delay={f(1.2)} color={T.secondary} fontSize={28} rotate={-2} seed="s01-date" />
        <TornLabel text='"Winning was never in the set' position={{ x: 540, y: 680 }} delay={f(1.8)} fontSize={30} rotate={-1} seed="s01-q1" />
        <TornLabel text='of possible outcomes for Anthropic"' position={{ x: 540, y: 780 }} delay={f(2.1)} fontSize={30} rotate={1} seed="s01-q2" />
        <TornLabel text="— @elonmusk" position={{ x: 760, y: 890 }} delay={f(2.6)} fontSize={24} seed="s01-handle" />
        <ScribbleCircle position={{ x: 540, y: 730 }} width={760} height={220} delay={f(3.2)} seed="s01-circ" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s01} startFrame={0} totalDuration={D.s01} wordTimings={seg01} {...captionProps} />
    </Sequence>

    {/* S02 — THE REVERSAL: Anthropic praised, Dario enters */}
    <Sequence from={START.s02} durationInFrames={D.s02}>
      <Audio src={vo("segment02")} volume={VO_VOLUME} />
      <KenBurnsDrift zoom={1.05} pan={{ x: 6, y: -6 }} seconds={6.8}>
        <StickerCutout position={{ x: 290, y: 420 }} width={230} height={230} delay={f(0.4)} rotate={-3} seed="s02-anthropic">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", padding: 26 }}>
            <Img src={img("anthropic-logo.svg")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        </StickerCutout>
        <CutoutPhoto src={img("dario-cutout.png")} position={{ x: 760, y: 520 }} width={380} delay={f(0.9)} rotate={2} seed="s02-dario" />
        <TornLabel text="Dario Amodei, Anthropic CEO" position={{ x: 740, y: 800 }} delay={f(1.5)} fontSize={24} seed="s02-dario-label" />
        <TornLabel text='"Obviously the leader in AI"' position={{ x: 420, y: 950 }} delay={f(2.2)} color={T.primary} fontSize={34} rotate={-2} seed="s02-praise" />
        <HighlightSwipe position={{ x: 420, y: 950 }} width={620} height={66} delay={f(2.8)} seed="s02-hl" />
        {/* the thing being praised: Claude, wearing the crown Musk just gave it */}
        <StickerCutout position={{ x: 250, y: 700 }} width={190} height={190} delay={f(3.8)} rotate={-3} seed="s02-claude">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", padding: 30 }}>
            <Img src={img("claude-logo.svg")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        </StickerCutout>
        <div style={{ position: "absolute", left: 148, top: 560, color: T.accent, transform: "rotate(-18deg)", filter: "drop-shadow(2px 3px 3px rgba(38,35,32,0.3))" }}>
          <Sequence from={f(4.2)} durationInFrames={D.s02 - f(4.2)} layout="none">
            <Crown size={86} strokeWidth={1.8} fill="rgba(201,151,58,0.35)" />
          </Sequence>
        </div>
        <TornLabel text="Claude" position={{ x: 250, y: 830 }} delay={f(4.4)} fontSize={26} seed="s02-claude-label" rotate={2} />
        <TornLabel text="Mythos + Fable — unmatched" position={{ x: 560, y: 1110 }} delay={f(4.2)} color={T.secondary} fontSize={30} rotate={1.5} seed="s02-models" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s02} startFrame={0} totalDuration={D.s02} wordTimings={seg02} {...captionProps} />
    </Sequence>

    {/* S03 — THE TWIST: the numbers wall over a real datacenter photo */}
    <Sequence from={START.s03} durationInFrames={D.s03}>
      <Audio src={vo("segment03")} volume={VO_VOLUME} />
      <TornDivider y={115} delay={0} seed="s03-div" color="#c9bda2" />
      <KenBurnsDrift zoom={1.05} pan={{ x: -6, y: -8 }} seconds={10.5}>
        <SerifStamp text="The twist" position={{ x: 540, y: 240 }} delay={4} fontSize={62} color={T.primary} />
        <StickerCutout position={{ x: 540, y: 620 }} width={880} height={540} delay={f(0.8)} rotate={-1.2} seed="s03-dc">
          <Img src={img("pexels-datacenter.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </StickerCutout>
        <TapeStrip position={{ x: 225, y: 380 }} delay={f(1.1)} rotate={-36} />
        <TornLabel text="Anthropic runs on HIS servers" position={{ x: 540, y: 880 }} delay={f(1.6)} color={T.primary} fontSize={36} rotate={-2} seed="s03-runs" />
        {/* the numbers, landing as they're spoken */}
        <SerifStamp text="$40B" position={{ x: 260, y: 1080 }} delay={f(4.4)} fontSize={92} color={T.accent} />
        <TornLabel text="contract" position={{ x: 260, y: 1190 }} delay={f(4.8)} fontSize={24} seed="s03-n1" />
        <SerifStamp text="$1.25B" position={{ x: 560, y: 1080 }} delay={f(6.0)} fontSize={78} color={T.accent} />
        <TornLabel text="per month" position={{ x: 560, y: 1190 }} delay={f(6.4)} fontSize={24} seed="s03-n2" />
        <SerifStamp text="300MW" position={{ x: 850, y: 1080 }} delay={f(7.8)} fontSize={72} color={T.accent} />
        <TornLabel text="Colossus 1" position={{ x: 850, y: 1190 }} delay={f(8.2)} fontSize={24} seed="s03-n3" />
        {/* $1.25B a MONTH — make it rain over the whole wall */}
        <MoneyRain delay={f(4.2)} duration={D.s03 - f(4.2)} />
      </KenBurnsDrift>
      <KineticCaption lines={L.s03} startFrame={0} totalDuration={D.s03} wordTimings={seg03} {...captionProps} />
    </Sequence>

    {/* S04 — THE PROMISE: scissors hover over the cord... then the vow */}
    <Sequence from={START.s04} durationInFrames={D.s04}>
      <Audio src={vo("segment04")} volume={VO_VOLUME} />
      <KenBurnsDrift zoom={1.06} pan={{ x: 6, y: -8 }} seconds={6.8}>
        <PaperPanel position={{ x: 540, y: 640 }} width={880} height={860} color="#f4efe2" delay={0} rotate={-0.8} seed="s04-panel" />
        <div style={{ position: "absolute", left: 300, top: 400, color: T.text, filter: "drop-shadow(2px 4px 4px rgba(38,35,32,0.3))" }}>
          <Server size={200} strokeWidth={1.3} />
        </div>
        <div style={{ position: "absolute", left: 620, top: 360, color: T.primary, transform: "rotate(20deg)", filter: "drop-shadow(2px 4px 4px rgba(38,35,32,0.3))" }}>
          <Scissors size={170} strokeWidth={1.5} />
        </div>
        <TornLabel text="Could he just... cut the cord?" position={{ x: 540, y: 780 }} delay={f(1.4)} fontSize={32} rotate={-2} seed="s04-fear" />
        <SerifStamp text={'"That\'s not\nmy style"'} position={{ x: 540, y: 1020 }} delay={f(3.8)} fontSize={84} color={T.text} />
        <HighlightSwipe position={{ x: 540, y: 1085 }} width={440} height={62} delay={f(4.6)} seed="s04-hl" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s04} startFrame={0} totalDuration={D.s04} wordTimings={seg04} {...captionProps} />
    </Sequence>

    {/* S05 — KICKER: the frenemy era */}
    <Sequence from={START.s05} durationInFrames={D.s05}>
      <Audio src={vo("segment05")} volume={VO_VOLUME} />
      <TornDivider y={115} delay={0} seed="s05-div" color="#c9bda2" />
      <KenBurnsDrift zoom={1.05} pan={{ x: 0, y: -10 }} seconds={4.4}>
        <StickerCutout position={{ x: 350, y: 420 }} width={190} height={190} delay={4} rotate={-4} seed="s05-xai">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a0a0a", padding: 20 }}>
            <Img src={img("xai-logo-white.svg")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        </StickerCutout>
        <StickerCutout position={{ x: 730, y: 420 }} width={190} height={190} delay={10} rotate={4} seed="s05-anthropic">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", padding: 22 }}>
            <Img src={img("anthropic-logo.svg")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        </StickerCutout>
        {/* rivals, linked by the cord neither can cut */}
        <ArrowDoodle from={{ x: 450, y: 420 }} to={{ x: 630, y: 420 }} curve={-40} delay={f(0.7)} color={T.secondary} seed="s05-cord" />
        <SerifStamp text={"Welcome to\nthe frenemy era"} position={{ x: 540, y: 920 }} delay={f(1.5)} fontSize={84} />
        <HighlightSwipe position={{ x: 540, y: 985 }} width={620} height={64} delay={f(2.4)} seed="s05-hl" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s05} startFrame={0} totalDuration={D.s05} wordTimings={seg05} {...captionProps} />
    </Sequence>

    {/* S06 — OUTRO */}
    <Sequence from={START.s06} durationInFrames={D.s06}>
      <TornDivider y={130} delay={0} seed="s06o-div" color="#d3c6ab" />
      <KenBurnsDrift zoom={1.055} pan={{ x: 0, y: -8 }} seconds={6.2}>
        <StickerCutout position={{ x: 540, y: 400 }} width={210} height={210} delay={3} rotate={-2} seed="s06o-logo">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a0a0a", padding: 22 }}>
            <Img src={staticFile("brands/brand-asset-1/logo-mark.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        </StickerCutout>
        <TapeStrip position={{ x: 445, y: 305 }} delay={8} rotate={-38} />
        <SerifStamp text={"Stay ahead\nof the curve"} position={{ x: 540, y: 700 }} delay={f(0.7)} fontSize={92} />
        <HighlightSwipe position={{ x: 540, y: 762 }} width={480} height={62} delay={f(1.5)} seed="s06o-hl" />
        <TornLabel text="The Missing Context" position={{ x: 540, y: 940 }} delay={f(1.9)} color={T.primary} fontSize={42} seed="s06o-name" rotate={-1.5} />
        <StickerCutout position={{ x: 320, y: 1240 }} width={190} height={190} delay={f(2.6)} rotate={-4} seed="s06o-like">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6" }}>
            <Heart size={110} color={T.primary} fill={T.primary} strokeWidth={1} />
          </div>
        </StickerCutout>
        <TornLabel text="Like" position={{ x: 320, y: 1390 }} delay={f(3.0)} fontSize={30} seed="s06o-like-label" rotate={2} />
        <StickerCutout position={{ x: 760, y: 1240 }} width={190} height={190} delay={f(3.2)} rotate={3} seed="s06o-follow">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6" }}>
            <UserPlus size={104} color={T.secondary} strokeWidth={1.8} />
          </div>
        </StickerCutout>
        <TornLabel text="Follow" position={{ x: 760, y: 1390 }} delay={f(3.6)} color={T.secondary} fontSize={30} seed="s06o-follow-label" rotate={-2} />
        <ScribbleCircle position={{ x: 760, y: 1240 }} width={260} height={250} delay={f(4.2)} seed="s06o-circ" />
        <ArrowDoodle from={{ x: 560, y: 1050 }} to={{ x: 660, y: 1160 }} curve={40} delay={f(4.6)} seed="s06o-arrow" />
      </KenBurnsDrift>
    </Sequence>
  </AbsoluteFill>
);

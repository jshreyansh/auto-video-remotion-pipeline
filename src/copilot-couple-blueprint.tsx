/**
 * The AI situationship — GPT-5.6 "preferred" for Copilot amid breakup
 * chatter (2026-07-12). PAPER_THEME, relationship-drama framing (the
 * article's own metaphor).
 *
 * Source: TechCrunch, "OpenAI says GPT-5.6 is the preferred model for
 * Microsoft Copilot amid breakup chatter", Lucas Ropek, July 9 2026,
 * https://techcrunch.com/2026/07/09/openai-says-gpt-5-6-is-the-preferred-model-for-microsoft-copilot-amid-breakup-chatter/
 *
 * Image sources:
 * - altman-cutout.png: Wikimedia (CC BY 2.0), cutout via cutout-sticker.py (reused)
 * - nadella.jpg: Wikimedia, "MS-Exec-Nadella-Satya-2017-08-31-22 (cropped).jpg" (CC BY-SA 4.0),
 *   nadella-cutout.png via cutout-sticker.py
 * - microsoft-logo.svg / openai-logo.svg: Wikimedia (reused)
 * - copilot-logo.png: Wikimedia, "Microsoft 365 Copilot Icon one-color.svg" (PD, rendered PNG)
 * - bloomberg-logo.svg: Wikimedia, "Bloomberg logo-2556aaa618.svg" (PD)
 * - article-headline.png: crop of the article page, captured 2026-07-12
 */

import "react";
import React from "react";
import { Audio, Sequence, staticFile, AbsoluteFill, Img } from "remotion";
import {
  PAPER_THEME, PaperBackground, StickerCutout, TornLabel, SerifStamp, TapeStrip, TornDivider, PaperPanel,
  CutoutPhoto, ScribbleCircle, ArrowDoodle, HighlightSwipe, KenBurnsDrift,
} from "./components/paper";
import { KineticCaption } from "./components/kinetic-captions";
import { Heart, UserPlus, HeartCrack, FileText, Table, Presentation, Cpu } from "lucide-react";
import seg00 from "../public/audio/copilot-couple/segment00.json";
import seg01 from "../public/audio/copilot-couple/segment01.json";
import seg02 from "../public/audio/copilot-couple/segment02.json";
import seg03 from "../public/audio/copilot-couple/segment03.json";
import seg04 from "../public/audio/copilot-couple/segment04.json";
import seg05 from "../public/audio/copilot-couple/segment05.json";

const T = PAPER_THEME;
export const FPS = 30;
const f = (s: number) => Math.round(s * FPS);
const VO_VOLUME = 10 ** (-6 / 20);
const MUSIC_VOLUME = 10 ** (-22 / 20);
const vo = (s: string) => staticFile(`audio/copilot-couple/${s}.wav`);
const img = (n: string) => staticFile(`images/copilot-couple-story/${n}`);

const D = {
  s00: f(5.526) + 6, s01: f(8.127) + 6, s02: f(8.127) + 6,
  s03: f(4.598) + 6, s04: f(2.74) + 6, s05: f(3.251) + 24, s06: f(6.2),
} as const;
let cursor = 0;
const START: Record<keyof typeof D, number> = {} as never;
for (const [k, v] of Object.entries(D)) { START[k as keyof typeof D] = cursor; cursor += v; }
export const DURATION = cursor;

const captionProps = { position: { x: 540, y: 1560 }, fontSize: 42, maxWidth: 940, theme: T };

const L = {
  s00: ["The biggest couple in AI just", "updated their relationship status: it's complicated."],
  s01: ["OpenAI announced GPT-5.6 is now the", "\"preferred model\" for Microsoft Copilot, powering", "Word, Excel, and PowerPoint."],
  s02: ["Sounds like commitment, except Bloomberg reported", "Microsoft is quietly replacing OpenAI software", "with its own in-house models to", "cut costs."],
  s03: ["And nobody will say what \"preferred", "model\" actually means."],
  s04: ["So they're together, but seeing other", "models."],
  s05: ["13 billion dollars in, and still", "not exclusive."],
};

export const CopilotCoupleBlueprint: React.FC = () => (
  <AbsoluteFill>
    <PaperBackground theme={T} />
    <Audio src={staticFile("audio/music/calm/meditation-impromptu-02.mp3")} volume={MUSIC_VOLUME} />

    {/* S00 — HOOK: the couple. Two CEO cutouts, a paper heart between them
        cracking, "IT'S COMPLICATED" status chip */}
    <Sequence from={START.s00} durationInFrames={D.s00}>
      <Audio src={vo("segment00")} volume={VO_VOLUME} />
      <KenBurnsDrift zoom={1.06} pan={{ x: 0, y: -8 }} seconds={5.8}>
        <PaperPanel position={{ x: 540, y: 640 }} width={920} height={1000} color="#f4efe2" delay={0} rotate={-1} seed="s00-panel" />
        <TapeStrip position={{ x: 200, y: 175 }} delay={4} rotate={-38} />
        <TapeStrip position={{ x: 875, y: 180 }} delay={6} rotate={35} />
        <CutoutPhoto src={img("altman-cutout.png")} position={{ x: 300, y: 560 }} width={380} delay={f(0.4)} rotate={-2} seed="s00-altman" />
        <CutoutPhoto src={img("nadella-cutout.png")} position={{ x: 790, y: 560 }} width={380} delay={f(0.8)} rotate={2} seed="s00-nadella" />
        <TornLabel text="Sam Altman" position={{ x: 290, y: 850 }} delay={f(1.2)} fontSize={26} seed="s00-sam" />
        <TornLabel text="Satya Nadella" position={{ x: 790, y: 850 }} delay={f(1.4)} fontSize={26} seed="s00-satya" />
        {/* the cracked heart between them */}
        <div style={{ position: "absolute", left: 478, top: 380, color: T.primary, filter: "drop-shadow(2px 4px 4px rgba(38,35,32,0.3))" }}>
          <HeartCrack size={120} strokeWidth={1.6} fill="rgba(194,64,42,0.2)" />
        </div>
        <TornLabel text="It's complicated" position={{ x: 540, y: 1030 }} delay={f(2.6)} color={T.primary} fontSize={44} rotate={-2.5} seed="s00-status" />
        <ScribbleCircle position={{ x: 540, y: 1030 }} width={520} height={120} delay={f(3.2)} seed="s00-circ" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s00} startFrame={0} totalDuration={D.s00} wordTimings={seg00} {...captionProps} />
    </Sequence>

    {/* S01 — THE ANNOUNCEMENT: Copilot + GPT-5.6, app chips */}
    <Sequence from={START.s01} durationInFrames={D.s01}>
      <Audio src={vo("segment01")} volume={VO_VOLUME} />
      <TornDivider y={115} delay={0} seed="s01-div" />
      <KenBurnsDrift zoom={1.05} pan={{ x: -8, y: -6 }} seconds={8.4}>
        <StickerCutout position={{ x: 340, y: 420 }} width={220} height={220} delay={f(0.4)} rotate={-3} seed="s01-copilot">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", padding: 26 }}>
            <Img src={img("copilot-logo.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        </StickerCutout>
        <StickerCutout position={{ x: 740, y: 420 }} width={220} height={220} delay={f(0.8)} rotate={3} seed="s01-openai">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", padding: 26 }}>
            <Img src={img("openai-logo.svg")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        </StickerCutout>
        <ArrowDoodle from={{ x: 460, y: 420 }} to={{ x: 620, y: 420 }} curve={-36} delay={f(1.2)} color={T.secondary} seed="s01-link" />
        <TornLabel text='GPT-5.6 = "preferred model"' position={{ x: 540, y: 620 }} delay={f(1.7)} color={T.secondary} fontSize={36} rotate={-2} seed="s01-pref" />
        {/* the office suite it powers */}
        {[
          { icon: <FileText size={72} strokeWidth={1.6} />, label: "Word", x: 260 },
          { icon: <Table size={72} strokeWidth={1.6} />, label: "Excel", x: 540 },
          { icon: <Presentation size={72} strokeWidth={1.6} />, label: "PowerPoint", x: 820 },
        ].map((a, i) => (
          <React.Fragment key={a.label}>
            <StickerCutout position={{ x: a.x, y: 860 }} width={150} height={150} delay={f(4.6) + i * 6} rotate={(i - 1) * 3} seed={`s01-${a.label}`}>
              <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", color: T.secondary }}>
                {a.icon}
              </div>
            </StickerCutout>
            <TornLabel text={a.label} position={{ x: a.x, y: 985 }} delay={f(4.9) + i * 6} fontSize={24} seed={`s01-${a.label}-l`} />
          </React.Fragment>
        ))}
      </KenBurnsDrift>
      <KineticCaption lines={L.s01} startFrame={0} totalDuration={D.s01} wordTimings={seg01} {...captionProps} />
    </Sequence>

    {/* S02 — THE CHATTER: Microsoft seeing other models */}
    <Sequence from={START.s02} durationInFrames={D.s02}>
      <Audio src={vo("segment02")} volume={VO_VOLUME} />
      <KenBurnsDrift zoom={1.05} pan={{ x: 6, y: -8 }} seconds={8.4}>
        <SerifStamp text="The breakup chatter" position={{ x: 540, y: 240 }} delay={4} fontSize={58} color={T.primary} />
        <PaperPanel position={{ x: 540, y: 760 }} width={900} height={800} color="#ecdfd5" delay={8} rotate={0.8} seed="s02-panel" />
        <StickerCutout position={{ x: 300, y: 560 }} width={200} height={200} delay={f(1.2)} rotate={-3} seed="s02-ms">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", padding: 24 }}>
            <Img src={img("microsoft-logo.svg")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        </StickerCutout>
        {/* MAI: Microsoft's in-house models — chip sticker with its own
            paper card, no invented logo */}
        <StickerCutout position={{ x: 760, y: 450 }} width={170} height={170} delay={f(2.4)} rotate={3} seed="s02-mai-chip">
          <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#fdfbf6", color: T.secondary, gap: 6 }}>
            <Cpu size={68} strokeWidth={1.6} />
            <div style={{ fontFamily: T.font, fontSize: 34, color: T.text, letterSpacing: 2 }}>MAI</div>
          </div>
        </StickerCutout>
        <TornLabel text="Microsoft AI — in-house models" position={{ x: 760, y: 600 }} delay={f(2.8)} fontSize={24} rotate={-1.5} seed="s02-mai" />
        <ArrowDoodle from={{ x: 420, y: 520 }} to={{ x: 630, y: 470 }} curve={-40} delay={f(2.1)} seed="s02-swap" />
        <TornLabel text="Quietly replacing OpenAI software" position={{ x: 520, y: 780 }} delay={f(3.6)} color={T.primary} fontSize={32} rotate={-2} seed="s02-swap-label" />
        <TornLabel text="Reason: cutting costs" position={{ x: 480, y: 940 }} delay={f(6.2)} fontSize={30} rotate={1.5} seed="s02-costs" />
        <HighlightSwipe position={{ x: 520, y: 780 }} width={700} height={64} delay={f(4.2)} seed="s02-hl" />
        {/* the source gets its real masthead, not just a text credit */}
        <StickerCutout position={{ x: 750, y: 1080 }} width={330} height={96} delay={f(6.7)} rotate={-2} seed="s02-bloomberg">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", padding: "18px 26px" }}>
            <Img src={img("bloomberg-logo.svg")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        </StickerCutout>
        <TornLabel text="reported" position={{ x: 750, y: 1170 }} delay={f(7.0)} fontSize={22} seed="s02-src" rotate={2} />
      </KenBurnsDrift>
      <KineticCaption lines={L.s02} startFrame={0} totalDuration={D.s02} wordTimings={seg02} {...captionProps} />
    </Sequence>

    {/* S03 — THE AMBIGUITY: what does "preferred" even mean */}
    <Sequence from={START.s03} durationInFrames={D.s03}>
      <Audio src={vo("segment03")} volume={VO_VOLUME} />
      <KenBurnsDrift zoom={1.06} pan={{ x: -6, y: -8 }} seconds={5}>
        <StickerCutout position={{ x: 540, y: 540 }} width={950} height={500} delay={0} rotate={-1.4} seed="s03-article">
          <Img src={img("article-headline.png")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 42%", display: "block" }} />
        </StickerCutout>
        <TapeStrip position={{ x: 205, y: 315 }} delay={4} rotate={-33} />
        <TapeStrip position={{ x: 880, y: 310 }} delay={6} rotate={30} />
        {/* circle the actual headline text at the bottom of the article card */}
        <ScribbleCircle position={{ x: 395, y: 768 }} width={540} height={86} delay={f(0.7)} seed="s03-circ" />
        {/* scattered hand-drawn question marks — the ambiguity made visible */}
        {[
          { x: 250, y: 900, s: 72, r: -10, d: 1.6 },
          { x: 480, y: 960, s: 96, r: 5, d: 1.9 },
          { x: 720, y: 890, s: 68, r: 12, d: 2.2 },
          { x: 850, y: 1000, s: 80, r: -6, d: 2.5 },
        ].map((q, i) => (
          <TornLabel key={i} text="?" position={{ x: q.x, y: q.y }} delay={f(q.d)} color={i % 2 ? T.secondary : T.primary} fontSize={q.s} rotate={q.r} seed={`s03-q${i}`} />
        ))}
        <TornLabel text="Nobody defined it" position={{ x: 540, y: 1140 }} delay={f(3.0)} fontSize={32} rotate={-2} seed="s03-nodef" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s03} startFrame={0} totalDuration={D.s03} wordTimings={seg03} {...captionProps} />
    </Sequence>

    {/* S04 — THE STATUS: together but seeing other models */}
    <Sequence from={START.s04} durationInFrames={D.s04}>
      <Audio src={vo("segment04")} volume={VO_VOLUME} />
      <KenBurnsDrift zoom={1.06} pan={{ x: 0, y: -10 }} seconds={3.4}>
        <StickerCutout position={{ x: 380, y: 480 }} width={200} height={200} delay={2} rotate={-3} seed="s04-ms">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", padding: 24 }}>
            <Img src={img("microsoft-logo.svg")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        </StickerCutout>
        <StickerCutout position={{ x: 700, y: 480 }} width={200} height={200} delay={6} rotate={3} seed="s04-oai">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", padding: 24 }}>
            <Img src={img("openai-logo.svg")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        </StickerCutout>
        <div style={{ position: "absolute", left: 495, top: 420, color: T.primary, filter: "drop-shadow(2px 4px 4px rgba(38,35,32,0.3))" }}>
          <HeartCrack size={96} strokeWidth={1.6} fill="rgba(194,64,42,0.2)" />
        </div>
        <SerifStamp text={"Together, but\nseeing other models"} position={{ x: 540, y: 900 }} delay={f(0.8)} fontSize={72} />
        <HighlightSwipe position={{ x: 540, y: 962 }} width={660} height={60} delay={f(1.6)} seed="s04-hl" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s04} startFrame={0} totalDuration={D.s04} wordTimings={seg04} {...captionProps} />
    </Sequence>

    {/* S05 — KICKER: $13B and not exclusive */}
    <Sequence from={START.s05} durationInFrames={D.s05}>
      <Audio src={vo("segment05")} volume={VO_VOLUME} />
      <TornDivider y={115} delay={0} seed="s05-div" color="#c9bda2" />
      <KenBurnsDrift zoom={1.05} pan={{ x: 0, y: -10 }} seconds={4}>
        <SerifStamp text="$13B" position={{ x: 540, y: 480 }} delay={f(0.3)} fontSize={160} color={T.accent} burst />
        <SerifStamp text={"and still\nnot exclusive"} position={{ x: 540, y: 900 }} delay={f(1.2)} fontSize={84} />
        <HighlightSwipe position={{ x: 540, y: 965 }} width={560} height={64} delay={f(2.0)} seed="s05-hl" />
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

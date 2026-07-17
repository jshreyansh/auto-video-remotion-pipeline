/**
 * Apple v. OpenAI — trade secret lawsuit (2026-07-12). PAPER_THEME,
 * built against the Director Pass paper bar (conflict story → versus
 * treatment + allegation rain).
 *
 * Source: TechCrunch, "Apple sues OpenAI over alleged trade secret theft",
 * Sarah Perez, July 10 2026,
 * https://techcrunch.com/2026/07/10/apple-sues-openai-over-alleged-trade-secret-theft/
 *
 * Image sources:
 * - altman-cutout.png: Wikimedia (CC BY 2.0), cutout via cutout-sticker.py (reused)
 * - ive.jpg: Wikimedia (reused from spacex-story), ive-cutout.png via cutout-sticker.py
 * - apple-logo.svg (PD) / openai-logo.svg: Wikimedia (reused)
 * - pexels-gavel.jpg: Pexels photo 6077326 (free license)
 * - pexels-iphone.jpg: Pexels photo 7068406 / pexels-watch.jpg: Pexels photo 1682821
 *   (free license), device cutouts via cutout-sticker.py
 * - article-headline.png: crop of the article page, captured 2026-07-12
 * Note: Tang Tan and Chang Liu have no clean licensed photos on Commons —
 * name cards per ASSET_SOURCING.md (never fabricate a face).
 */

import "react";
import React from "react";
import { Audio, Sequence, staticFile, AbsoluteFill, Img } from "remotion";
import {
  PAPER_THEME, PaperBackground, StickerCutout, TornLabel, SerifStamp, TapeStrip, TornDivider, PaperPanel,
  CutoutPhoto, ScribbleCircle, ArrowDoodle, HighlightSwipe, KenBurnsDrift, RubberStamp,
} from "./components/paper";
import { KineticCaption } from "./components/kinetic-captions";
import { Heart, UserPlus, Laptop, Smartphone, KeyRound, ShieldOff, FileQuestion, Download, FileText } from "lucide-react";
import seg00 from "../public/audio/apple-sues/segment00.json";
import seg01 from "../public/audio/apple-sues/segment01.json";
import seg02 from "../public/audio/apple-sues/segment02.json";
import seg03 from "../public/audio/apple-sues/segment03.json";
import seg04 from "../public/audio/apple-sues/segment04.json";
import seg05 from "../public/audio/apple-sues/segment05.json";
import seg06 from "../public/audio/apple-sues/segment06.json";

const T = PAPER_THEME;
export const FPS = 30;
const f = (s: number) => Math.round(s * FPS);
const VO_VOLUME = 10 ** (-6 / 20);
const MUSIC_VOLUME = 10 ** (-22 / 20);
const vo = (s: string) => staticFile(`audio/apple-sues/${s}.wav`);
const img = (n: string) => staticFile(`images/apple-sues-story/${n}`);

const D = {
  s00: f(3.158) + 6, s01: f(5.387) + 6, s02: f(7.152) + 6, s03: f(6.548) + 6,
  s04: f(7.616) + 6, s05: f(3.39) + 6, s06: f(1.997) + 24, s07: f(6.2),
} as const;
let cursor = 0;
const START: Record<keyof typeof D, number> = {} as never;
for (const [k, v] of Object.entries(D)) { START[k as keyof typeof D] = cursor; cursor += v; }
export const DURATION = cursor;

const captionProps = { position: { x: 540, y: 1560 }, fontSize: 42, maxWidth: 940, theme: T };

const L = {
  s00: ["Apple just sued OpenAI, and the", "details are wild."],
  s01: ["Their new hardware chief, Tang Tan,", "spent 24 years at Apple building", "the iPhone and the Watch."],
  s02: ["The lawsuit says he used Apple's", "secret code names in recruiting, and", "even asked candidates to bring Apple", "hardware to interviews."],
  s03: ["One engineer allegedly kept his Apple", "laptop after joining OpenAI, and downloaded", "confidential technical documents."],
  s04: ["This is the company that bought", "Jony Ive's startup for $6.5 billion,", "and is rumored to be building", "an iPhone competitor."],
  s05: ["Apple's own words: this is \"the", "tip of the iceberg.\""],
  s06: ["The phone war just moved to", "a courtroom."],
};

export const AppleSuesBlueprint: React.FC = () => (
  <AbsoluteFill>
    <PaperBackground theme={T} />
    <Audio src={staticFile("audio/music/calm/meditation-impromptu-02.mp3")} volume={MUSIC_VOLUME} />

    {/* S00 — HOOK: the versus frame. Apple and OpenAI stickers face off
        over a real gavel photo, SUED stamped between them */}
    <Sequence from={START.s00} durationInFrames={D.s00}>
      <Audio src={vo("segment00")} volume={VO_VOLUME} />
      <KenBurnsDrift zoom={1.06} pan={{ x: 0, y: -8 }} seconds={3.4}>
        <StickerCutout position={{ x: 540, y: 660 }} width={880} height={620} delay={0} rotate={-1.2} seed="s00-gavel">
          <Img src={img("pexels-gavel.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </StickerCutout>
        <TapeStrip position={{ x: 220, y: 380 }} delay={4} rotate={-36} />
        <TapeStrip position={{ x: 860, y: 375 }} delay={6} rotate={33} />
        <StickerCutout position={{ x: 250, y: 280 }} width={190} height={190} delay={f(0.3)} rotate={-4} seed="s00-apple">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", padding: 22 }}>
            <Img src={img("apple-logo.svg")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        </StickerCutout>
        <StickerCutout position={{ x: 830, y: 280 }} width={190} height={190} delay={f(0.6)} rotate={4} seed="s00-openai">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", padding: 22 }}>
            <Img src={img("openai-logo.svg")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        </StickerCutout>
        {/* tension: hand-drawn strike between the two */}
        <ArrowDoodle from={{ x: 360, y: 280 }} to={{ x: 710, y: 280 }} curve={-40} delay={f(0.9)} seed="s00-vs" />
        <TornLabel text="SUED" position={{ x: 540, y: 430 }} delay={f(1.2)} color={T.primary} fontSize={54} rotate={-4} seed="s00-sued" />
        {/* the classified-file seal slams onto the photo as the charge lands */}
        <RubberStamp ringText="Confidential" centerText={"TRADE\nSECRETS"} position={{ x: 790, y: 860 }} size={280} delay={f(1.8)} rotate={-14} seed="s00-seal" />
        <TornLabel text="Trade secret theft" position={{ x: 540, y: 1090 }} delay={f(2.2)} color={T.primary} fontSize={40} rotate={-2} seed="s00-label" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s00} startFrame={0} totalDuration={D.s00} wordTimings={seg00} {...captionProps} />
    </Sequence>

    {/* S01 — THE DEFECTION: Tang Tan name card travels Apple → OpenAI */}
    <Sequence from={START.s01} durationInFrames={D.s01}>
      <Audio src={vo("segment01")} volume={VO_VOLUME} />
      <TornDivider y={115} delay={0} seed="s01-div" />
      <KenBurnsDrift zoom={1.05} pan={{ x: -8, y: -6 }} seconds={5.6}>
        <PaperPanel position={{ x: 540, y: 640 }} width={900} height={840} color="#f4efe2" delay={2} rotate={-0.8} seed="s01-panel" />
        <StickerCutout position={{ x: 260, y: 420 }} width={200} height={200} delay={f(0.5)} rotate={-3} seed="s01-apple">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", padding: 24 }}>
            <Img src={img("apple-logo.svg")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        </StickerCutout>
        <StickerCutout position={{ x: 820, y: 420 }} width={200} height={200} delay={f(1.1)} rotate={3} seed="s01-openai">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", padding: 24 }}>
            <Img src={img("openai-logo.svg")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        </StickerCutout>
        <ArrowDoodle from={{ x: 380, y: 420 }} to={{ x: 700, y: 420 }} curve={-70} delay={f(1.6)} color={T.secondary} seed="s01-move" />
        {/* Tang Tan: no licensed photo exists — honest name card, never a fabricated face */}
        <PaperPanel position={{ x: 540, y: 700 }} width={520} height={260} color="#e8e0cf" delay={f(2.0)} rotate={1.5} seed="s01-tan-card" />
        <TornLabel text="Tang Tan" position={{ x: 540, y: 660 }} delay={f(2.2)} fontSize={44} seed="s01-tan" />
        <TornLabel text="24 years at Apple → OpenAI hardware chief" position={{ x: 540, y: 760 }} delay={f(2.6)} fontSize={24} rotate={-1} seed="s01-tan-sub" />
        {/* the things he built — real device photos, scissor-cut */}
        <CutoutPhoto src={img("iphone-cutout.png")} position={{ x: 330, y: 990 }} width={160} delay={f(3.6)} rotate={-5} seed="s01-iphone" />
        <CutoutPhoto src={img("watch-cutout.png")} position={{ x: 700, y: 1000 }} width={280} delay={f(4.0)} rotate={4} seed="s01-watch" />
        <ArrowDoodle from={{ x: 540, y: 830 }} to={{ x: 430, y: 940 }} curve={-36} delay={f(3.9)} color={T.secondary} seed="s01-built" />
        <TornLabel text="He built these" position={{ x: 540, y: 1180 }} delay={f(4.4)} color={T.secondary} fontSize={30} rotate={-2} seed="s01-role" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s01} startFrame={0} totalDuration={D.s01} wordTimings={seg01} {...captionProps} />
    </Sequence>

    {/* S02 — THE ALLEGATIONS RAIN: charge chips slam in like case exhibits */}
    <Sequence from={START.s02} durationInFrames={D.s02}>
      <Audio src={vo("segment02")} volume={VO_VOLUME} />
      <KenBurnsDrift zoom={1.05} pan={{ x: 6, y: -8 }} seconds={7.4}>
        <SerifStamp text="The allegations" position={{ x: 540, y: 240 }} delay={4} fontSize={62} color={T.primary} />
        <PaperPanel position={{ x: 540, y: 800 }} width={900} height={900} color="#ecdfd5" delay={8} rotate={0.8} seed="s02-panel" />
        <TapeStrip position={{ x: 215, y: 375 }} delay={12} rotate={-36} />
        <TapeStrip position={{ x: 865, y: 380 }} delay={14} rotate={33} />
        {/* every chip is a documented claim from the complaint — each with
            its own evidence-sticker icon so the charge reads visually */}
        {[
          { icon: <KeyRound size={64} strokeWidth={1.8} />, x: 880, y: 560, d: 1.4, r: -4 },
          { icon: <Smartphone size={64} strokeWidth={1.8} />, x: 185, y: 740, d: 3.6, r: 5 },
          { icon: <ShieldOff size={64} strokeWidth={1.8} />, x: 880, y: 920, d: 5.2, r: -5 },
          { icon: <FileQuestion size={64} strokeWidth={1.8} />, x: 185, y: 1090, d: 6.2, r: 4 },
        ].map((c, i) => (
          <StickerCutout key={i} position={{ x: c.x, y: c.y }} width={124} height={124} delay={f(c.d)} rotate={c.r} seed={`s02-icon${i}`}>
            <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", color: T.primary }}>
              {c.icon}
            </div>
          </StickerCutout>
        ))}
        <TornLabel text="Used Apple's secret code names" position={{ x: 470, y: 560 }} delay={f(1.4)} color={T.primary} fontSize={32} rotate={-2.5} seed="s02-c1" />
        <TornLabel text='"Bring Apple hardware to the interview"' position={{ x: 530, y: 740 }} delay={f(3.6)} color={T.primary} fontSize={29} rotate={2} seed="s02-c2" />
        <TornLabel text="Coached staff to evade security" position={{ x: 480, y: 920 }} delay={f(5.2)} fontSize={29} rotate={-1.5} seed="s02-c3" />
        <TornLabel text="Solicited unannounced product details" position={{ x: 530, y: 1090 }} delay={f(6.2)} fontSize={27} rotate={1.5} seed="s02-c4" />
        <ScribbleCircle position={{ x: 470, y: 560 }} width={640} height={110} delay={f(2.2)} seed="s02-circ" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s02} startFrame={0} totalDuration={D.s02} wordTimings={seg02} {...captionProps} />
    </Sequence>

    {/* S03 — THE LAPTOP: Chang Liu name card + laptop icon evidence */}
    <Sequence from={START.s03} durationInFrames={D.s03}>
      <Audio src={vo("segment03")} volume={VO_VOLUME} />
      <KenBurnsDrift zoom={1.06} pan={{ x: -6, y: -8 }} seconds={7}>
        <PaperPanel position={{ x: 540, y: 680 }} width={880} height={900} color="#f4efe2" delay={0} rotate={-1} seed="s03-panel" />
        <TapeStrip position={{ x: 225, y: 250 }} delay={4} rotate={-38} />
        <div style={{ position: "absolute", left: 400, top: 380, color: T.text, transform: "rotate(-4deg)", filter: "drop-shadow(2px 4px 4px rgba(38,35,32,0.3))" }}>
          <Laptop size={280} strokeWidth={1.3} />
        </div>
        <TornLabel text="EVIDENCE" position={{ x: 330, y: 350 }} delay={f(0.8)} color={T.primary} fontSize={30} rotate={-6} seed="s03-ev" />
        <TornLabel text="Chang Liu — 8 years at Apple" position={{ x: 480, y: 880 }} delay={f(2.4)} fontSize={30} rotate={-1.5} seed="s03-liu" />
        {/* the verdict stamped onto the machine's corner, not over it */}
        <RubberStamp ringText="Property of Apple" centerText={"NOT\nRETURNED"} position={{ x: 350, y: 680 }} size={240} delay={f(3.4)} rotate={-8} seed="s03-seal" />
        <TornLabel text="Never returned the laptop" position={{ x: 540, y: 1010 }} delay={f(3.4)} color={T.primary} fontSize={34} rotate={2} seed="s03-kept" />
        {/* documents siphoning out of it as "downloaded" is spoken */}
        <div style={{ position: "absolute", left: 790, top: 420, color: T.primary, transform: "rotate(8deg)", filter: "drop-shadow(2px 4px 4px rgba(38,35,32,0.3))" }}>
          <Sequence from={f(4.4)} durationInFrames={D.s03 - f(4.4)} layout="none">
            <Download size={96} strokeWidth={1.8} />
          </Sequence>
        </div>
        {[
          { x: 760, y: 600, r: -8, d: 4.7 },
          { x: 880, y: 660, r: 10, d: 4.9 },
          { x: 800, y: 750, r: -4, d: 5.1 },
        ].map((doc, i) => (
          <div key={i} style={{ position: "absolute", left: doc.x, top: doc.y, color: T.text, transform: `rotate(${doc.r}deg)`, filter: "drop-shadow(1px 3px 3px rgba(38,35,32,0.25))" }}>
            <Sequence from={f(doc.d)} durationInFrames={D.s03 - f(doc.d)} layout="none">
              <FileText size={60} strokeWidth={1.6} />
            </Sequence>
          </div>
        ))}
        <TornLabel text="+ downloaded confidential docs" position={{ x: 520, y: 1140 }} delay={f(4.6)} color={T.primary} fontSize={30} rotate={-2} seed="s03-dl" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s03} startFrame={0} totalDuration={D.s03} wordTimings={seg03} {...captionProps} />
    </Sequence>

    {/* S04 — THE CONTEXT: Ive cutout, $6.5B, the rumored phone */}
    <Sequence from={START.s04} durationInFrames={D.s04}>
      <Audio src={vo("segment04")} volume={VO_VOLUME} />
      <TornDivider y={115} delay={0} seed="s04-div" color="#c9bda2" />
      <KenBurnsDrift zoom={1.05} pan={{ x: 6, y: -6 }} seconds={7.8}>
        <CutoutPhoto src={img("ive-cutout.png")} position={{ x: 320, y: 600 }} width={420} delay={f(0.9)} rotate={-2} seed="s04-ive" />
        <TornLabel text="Jony Ive" position={{ x: 300, y: 920 }} delay={f(1.5)} fontSize={30} seed="s04-ive-label" />
        <SerifStamp text="$6.5B" position={{ x: 760, y: 480 }} delay={f(2.1)} fontSize={120} color={T.accent} />
        <TornLabel text="io — acquired by OpenAI" position={{ x: 760, y: 630 }} delay={f(2.5)} fontSize={28} rotate={1.5} seed="s04-io" />
        {/* the rumored phone: honest generic mystery device, not a fake product render */}
        <div style={{ position: "absolute", left: 700, top: 780, color: T.muted, transform: "rotate(3deg)", filter: "drop-shadow(2px 4px 4px rgba(38,35,32,0.25))" }}>
          <Smartphone size={200} strokeWidth={1.2} />
        </div>
        <TornLabel text="?" position={{ x: 800, y: 880 }} delay={f(5.2)} color={T.primary} fontSize={64} rotate={-6} seed="s04-q" />
        <TornLabel text="Rumored iPhone competitor" position={{ x: 730, y: 1090 }} delay={f(5.8)} color={T.secondary} fontSize={28} rotate={-2} seed="s04-rumor" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s04} startFrame={0} totalDuration={D.s04} wordTimings={seg04} {...captionProps} />
    </Sequence>

    {/* S05 — THE QUOTE: article headline + iceberg line */}
    <Sequence from={START.s05} durationInFrames={D.s05}>
      <Audio src={vo("segment05")} volume={VO_VOLUME} />
      <KenBurnsDrift zoom={1.06} pan={{ x: -6, y: -6 }} seconds={3.6}>
        <StickerCutout position={{ x: 540, y: 560 }} width={950} height={500} delay={0} rotate={-1.4} seed="s05-article">
          <Img src={img("article-headline.png")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 42%", display: "block" }} />
        </StickerCutout>
        <TapeStrip position={{ x: 205, y: 335 }} delay={4} rotate={-33} />
        <TapeStrip position={{ x: 880, y: 330 }} delay={6} rotate={30} />
        <ScribbleCircle position={{ x: 705, y: 553 }} width={430} height={72} delay={f(0.5)} seed="s05-circ" />
        <SerifStamp text={'"the tip of\nthe iceberg"'} position={{ x: 540, y: 1090 }} delay={f(1.2)} fontSize={82} color={T.primary} />
        <TornLabel text="— Apple's complaint" position={{ x: 540, y: 1270 }} delay={f(1.9)} fontSize={26} seed="s05-attr" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s05} startFrame={0} totalDuration={D.s05} wordTimings={seg05} {...captionProps} />
    </Sequence>

    {/* S06 — KICKER: two phones, one courtroom */}
    <Sequence from={START.s06} durationInFrames={D.s06}>
      <Audio src={vo("segment06")} volume={VO_VOLUME} />
      <TornDivider y={115} delay={0} seed="s06-div" color="#c9bda2" />
      <KenBurnsDrift zoom={1.05} pan={{ x: 0, y: -10 }} seconds={3}>
        <div style={{ position: "absolute", left: 250, top: 330, color: T.text, transform: "rotate(-5deg)", filter: "drop-shadow(2px 4px 4px rgba(38,35,32,0.3))" }}>
          <Smartphone size={230} strokeWidth={1.4} />
        </div>
        <div style={{ position: "absolute", left: 620, top: 330, color: T.muted, transform: "rotate(5deg)", filter: "drop-shadow(2px 4px 4px rgba(38,35,32,0.3))" }}>
          <Smartphone size={230} strokeWidth={1.4} />
        </div>
        <TornLabel text="?" position={{ x: 735, y: 450 }} delay={f(0.4)} color={T.primary} fontSize={56} rotate={-6} seed="s06-q" />
        <ArrowDoodle from={{ x: 430, y: 450 }} to={{ x: 620, y: 450 }} curve={-46} delay={f(0.6)} seed="s06-vs" />
        <SerifStamp text={"The phone war\njust went to court"} position={{ x: 540, y: 950 }} delay={f(0.9)} fontSize={84} />
        <HighlightSwipe position={{ x: 540, y: 1013 }} width={640} height={64} delay={f(1.5)} seed="s06-hl" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s06} startFrame={0} totalDuration={D.s06} wordTimings={seg06} {...captionProps} />
    </Sequence>

    {/* S07 — OUTRO */}
    <Sequence from={START.s07} durationInFrames={D.s07}>
      <TornDivider y={130} delay={0} seed="s07-div" color="#d3c6ab" />
      <KenBurnsDrift zoom={1.055} pan={{ x: 0, y: -8 }} seconds={6.2}>
        <StickerCutout position={{ x: 540, y: 400 }} width={210} height={210} delay={3} rotate={-2} seed="s07-logo">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a0a0a", padding: 22 }}>
            <Img src={staticFile("brands/brand-asset-1/logo-mark.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        </StickerCutout>
        <TapeStrip position={{ x: 445, y: 305 }} delay={8} rotate={-38} />
        <SerifStamp text={"Stay ahead\nof the curve"} position={{ x: 540, y: 700 }} delay={f(0.7)} fontSize={92} />
        <HighlightSwipe position={{ x: 540, y: 762 }} width={480} height={62} delay={f(1.5)} seed="s07-hl" />
        <TornLabel text="The Missing Context" position={{ x: 540, y: 940 }} delay={f(1.9)} color={T.primary} fontSize={42} seed="s07-name" rotate={-1.5} />
        <StickerCutout position={{ x: 320, y: 1240 }} width={190} height={190} delay={f(2.6)} rotate={-4} seed="s07-like">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6" }}>
            <Heart size={110} color={T.primary} fill={T.primary} strokeWidth={1} />
          </div>
        </StickerCutout>
        <TornLabel text="Like" position={{ x: 320, y: 1390 }} delay={f(3.0)} fontSize={30} seed="s07-like-label" rotate={2} />
        <StickerCutout position={{ x: 760, y: 1240 }} width={190} height={190} delay={f(3.2)} rotate={3} seed="s07-follow">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6" }}>
            <UserPlus size={104} color={T.secondary} strokeWidth={1.8} />
          </div>
        </StickerCutout>
        <TornLabel text="Follow" position={{ x: 760, y: 1390 }} delay={f(3.6)} color={T.secondary} fontSize={30} seed="s07-follow-label" rotate={-2} />
        <ScribbleCircle position={{ x: 760, y: 1240 }} width={260} height={250} delay={f(4.2)} seed="s07-circ" />
        <ArrowDoodle from={{ x: 560, y: 1050 }} to={{ x: 660, y: 1160 }} curve={40} delay={f(4.6)} seed="s07-arrow" />
      </KenBurnsDrift>
    </Sequence>
  </AbsoluteFill>
);

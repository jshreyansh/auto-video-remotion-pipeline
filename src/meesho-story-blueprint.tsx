/**
 * Meesho mini-documentary — the flagship "100x quality" video.
 * PAPER_THEME story arc: mystery hook (reveal) → mistake → discovery →
 * PMF → crisis timeline → the bet → clones die → payoff → numbers → lesson.
 * Craft layers: SFX on visual hits (public/audio/sfx/, Mixkit license),
 * real footage inside a torn StickerCutout frame, one-take expressive VO
 * with directed <break> pauses (sonic-3.5), and a density pass (2026-07-14
 * review) sourcing a real photo/logo for every prop a beat is about, not
 * just named people/companies — see ASSET_SOURCING.md "Density directive."
 *
 * Sources (all facts from the founder's own telling or IPO filings):
 * - Y Combinator interview: "How Meesho Became India's Biggest Shopping
 *   App" (Vidit Aatrey), https://youtu.be/49L8lVe_PVo — story beats,
 *   quotes, #1-every-day claim, 10M→100M in 5 months, ₹0 marketing.
 * - IPO/scale: NSE/BSE listing 2025-12-10, ~$8B market cap Jan 2026,
 *   234.2M annual transacting users (RHP, twelve months to 2025-09-30).
 *
 * Image/video sources:
 * - vidit-cutout.png: Wikimedia "Meesho-CEO-Vidit-Aatrey.webp" (CC BY 4.0)
 * - sanjeev-cutout.png: user-supplied photo of Sanjeev Barnwal (co-founder, CTO)
 * - meesho-logo.png (PD) / whatsapp-logo.svg (PD) / jio-logo.svg (PD) /
 *   amazon-logo.svg (PD) / iit-delhi-logo.svg (PD) / playstore-logo.svg (PD) /
 *   appstore-badge.svg: Wikimedia Commons, reused/sourced
 * - fashnear-logo.jpg / fashnear-app.png: user-supplied FashNear (Meesho's
 *   2015 predecessor app) brand/screenshot images
 * - nse-ipo.jpg: user-supplied photo of the Meesho NSE listing ceremony
 * - pexels-woman-phone.jpg (4307689), pexels-vendor.jpg (37781616),
 *   pexels-delivery.jpg (6170398), pexels-customer-call.jpg (8101355),
 *   pexels-boardroom.jpg (6949476): Pexels, free license
 * - yc-discovery.mp4: muted 14s fair-use excerpt of the YC interview
 *   (on-stage two-shot), playing inside a torn collage frame with credit
 */

import "react";
import React from "react";
import { Audio, Sequence, staticFile, AbsoluteFill, Img, OffthreadVideo, useCurrentFrame, interpolate, random } from "remotion";
import {
  PAPER_THEME, PaperBackground, StickerCutout, TornLabel, SerifStamp, TapeStrip, TornDivider, PaperPanel,
  CutoutPhoto, ScribbleCircle, ArrowDoodle, HighlightSwipe, KenBurnsDrift, RubberStamp, RectStamp, Chapter,
} from "./components/paper";
import { KineticCaption } from "./components/kinetic-captions";
import { Heart, UserPlus, ThumbsDown, Smartphone, X, Store, Package, CreditCard, ShoppingBag, Home } from "lucide-react";
import seg00 from "../public/audio/meesho-story/segment00.json";
import seg01 from "../public/audio/meesho-story/segment01.json";
import seg02 from "../public/audio/meesho-story/segment02.json";
import seg03 from "../public/audio/meesho-story/segment03.json";
import seg04 from "../public/audio/meesho-story/segment04.json";
import seg05 from "../public/audio/meesho-story/segment05.json";
import seg06 from "../public/audio/meesho-story/segment06.json";
import seg07 from "../public/audio/meesho-story/segment07.json";
import seg08 from "../public/audio/meesho-story/segment08.json";
import seg09 from "../public/audio/meesho-story/segment09.json";
import seg10 from "../public/audio/meesho-story/segment10.json";
import seg11 from "../public/audio/meesho-story/segment11.json";

const T = PAPER_THEME;
export const FPS = 30;
const f = (s: number) => Math.round(s * FPS);
const VO_VOLUME = 10 ** (-6 / 20);
const MUSIC_VOLUME = 10 ** (-16 / 20); // tyler-thank-you-instrumental.mp3 mixes ~2dB quieter than upbeat-trap.mp3
const SFX_VOLUME = 10 ** (-12 / 20);
const vo = (s: string) => staticFile(`audio/meesho-story/${s}.wav`);
const img = (n: string) => staticFile(`images/meesho-story/${n}`);
const sfx = (n: string) => staticFile(`audio/sfx/${n}.mp3`);

/** One-shot sound effect at a beat-local time. */
const Sfx: React.FC<{ name: string; at: number; volume?: number }> = ({ name, at, volume = SFX_VOLUME }) => (
  <Sequence from={f(at)} durationInFrames={f(2.5)}>
    <Audio src={sfx(name)} volume={volume} />
  </Sequence>
);

/** Small logo badge helper - white card, contained image. */
const LogoBadge: React.FC<{ src: string; bg?: string; pad?: number }> = ({ src, bg = "#fdfbf6", pad = 20 }) => (
  <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: bg, padding: pad }}>
    <Img src={src} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
  </div>
);

const D = {
  s00: f(10.835) + 6, s01: f(6.732) + 20, s02: f(7.001) + 6, s03: f(6.362) + 6,
  s04: f(7.047) + 6, s05: f(5.283) + 8, s06: f(8.661) + 6, s07: f(11.297) + 6,
  s08: f(4.539) + 8, s09: f(9.444) + 6, s10: f(8.336) + 8, s11: f(4.830) + 20, s12: f(6.2),
} as const;
let cursor = 0;
const START: Record<keyof typeof D, number> = {} as never;
for (const [k, v] of Object.entries(D)) { START[k as keyof typeof D] = cursor; cursor += v; }
export const DURATION = cursor;

// fontSize raised 52 -> 58 (2026-07-14 review: bigger still, for TV +
// Reels/Shorts viewing alike). This file is the copy-paste template for
// new blueprints' captionProps (see PRODUCTION_WORKFLOW.md) - the value
// here IS the pipeline default going forward, not just this video's.
const captionProps = { position: { x: 540, y: 1560 }, fontSize: 58, maxWidth: 1000, theme: T };

const L = {
  s00: ["It grew out of WhatsApp groups,", "run by housewives, with zero", "rupees of marketing. Today, it's", "bigger than Amazon and Flipkart.", "Yes, that's Meesho."],
  s01: ["In 2015, two IIT Delhi grads", "built a local fashion app.", "Three months later, it was dead."],
  s02: ["Their mistake? They never spoke to", "a single customer. The verdict: worse", "than a mall, worse than e-commerce."],
  s03: ["But while shutting down, they noticed", "something strange. Housewives were running entire", "shops inside WhatsApp groups."],
  s04: ["No store. No stock. No money", "needed upfront. Just a phone. So", "Meesho became the software behind those", "sellers."],
  s05: ["For the next 10 months, they", "spent zero rupees on marketing, and", "doubled every single month."],
  s06: ["Then 2020 broke everything. Jio made", "data free. The pandemic taught India", "to shop online. Their reason to", "exist? Gone."],
  s07: ["The board said: run an experiment.", "The founders said no. Going direct", "to consumers meant betraying 10 million", "resellers. You commit, or you die."],
  s08: ["Every clone kept the old model.", "Every single one of them is", "dead today."],
  s09: ["Meesho relaunched on July 5th, 2021.", "Two days later? The number one", "shopping app in India. It has", "held that spot every single day", "since."],
  s10: ["10 million users became 100 million,", "in 5 months. Today? 234 million", "buyers, and an 8 billion dollar", "IPO."],
  s11: ["The lesson? Be rigid about the", "problem. Stay flexible about the solution."],
};

/** Grey "app" cards, crossed out, that tumble off-screen as "every single
 *  one is dead" - a small icon + name reads as a dead app, not bare text. */
const CloneFall: React.FC<{ delay: number; duration: number }> = ({ delay, duration }) => {
  const frame = useCurrentFrame();
  const names = ["GlowRoad", "Shop101", "eBrandz", "CityMall", "DealShare"];
  return (
    <>
      {names.map((n, i) => {
        const start = delay + i * 5;
        const rel = frame - start;
        if (rel < 0 || frame > delay + duration) return null;
        const x = 160 + i * 190 + (random(`cf-x${i}`) - 0.5) * 40;
        const y0 = 520 + (random(`cf-y${i}`) - 0.5) * 100;
        const fall = interpolate(rel, [12, 60], [0, 1100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        const rot = (random(`cf-r${i}`) - 0.5) * 14 + fall * 0.04 * (i % 2 ? 1 : -1);
        return (
          <div key={n} style={{ position: "absolute", left: x, top: y0 + fall, transform: `translate(-50%,-50%) rotate(${rot}deg)` }}>
            <div style={{ position: "relative", width: 104, height: 104, borderRadius: 18, background: "#b9b2a4", boxShadow: "2px 4px 8px rgba(38,35,32,0.35)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 4 }}>
              <ShoppingBag size={34} strokeWidth={1.8} color="#5d574c" />
              <div style={{ fontFamily: T.font, fontWeight: 800, fontSize: 14, color: "#5d574c", letterSpacing: 0.5 }}>{n.toUpperCase()}</div>
              <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <X size={78} strokeWidth={3.5} color={T.primary} opacity={0.88} />
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
};

/** Count-up serif number that lands as its word is spoken. */
const CountUp: React.FC<{ to: string; position: { x: number; y: number }; delay: number; fontSize: number }> = ({ to, position, delay, fontSize }) => {
  const frame = useCurrentFrame();
  const rel = frame - delay;
  if (rel < 0) return null;
  const p = interpolate(rel, [0, 16], [0, 1], { extrapolateRight: "clamp" });
  const scale = interpolate(p, [0, 0.8, 1], [0.7, 1.05, 1]);
  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: `translate(-50%,-50%) scale(${scale})`, opacity: Math.min(rel / 4, 1), fontFamily: T.mono, fontWeight: 800, fontSize, color: T.accent, textAlign: "center", lineHeight: 1 }}>
      {to}
    </div>
  );
};

export const MeeshoStoryBlueprint: React.FC = () => (
  <AbsoluteFill>
    <PaperBackground theme={T} />
    <Audio src={staticFile("audio/music/energetic/tyler-thank-you-instrumental.mp3")} volume={MUSIC_VOLUME} />

    {/* S00 — THE ORIGIN HOOK (reordered 2026-07-14 per review: origin story
        first, THEN the giants comparison, THEN the reveal — instead of
        leading with Amazon as a red herring): WhatsApp/housewife/₹0
        marketing builds first, then Amazon+Flipkart both get sized down as
        "smaller," then the Meesho logo bursts in on "Yes, that's Meesho." */}
    <Sequence from={START.s00} durationInFrames={D.s00}>
      <Audio src={vo("segment00")} volume={VO_VOLUME} />
      <Sfx name="whoosh-1" at={0.05} />
      <Sfx name="pop" at={0.65} />
      <Sfx name="camera-click" at={1.88} />
      <Sfx name="pop" at={3.32} />
      <Sfx name="tick" at={3.46} />
      <Sfx name="swish-whoosh" at={5.26} />
      <Sfx name="thud" at={7.29} />
      <Sfx name="thud" at={7.89} />
      <Sfx name="riser" at={8.60} />
      <Sfx name="fah-shock" at={9.38} />

      {/* Chapter 1 — the origin: WhatsApp, a housewife, delivery, ₹0 marketing */}
      <Chapter from={0} durationInFrames={f(5.259)}>
        <KenBurnsDrift zoom={1.07} pan={{ x: 0, y: -8 }} seconds={5.259}>
          <PaperPanel position={{ x: 540, y: 660 }} width={940} height={1080} color="#f4efe2" delay={0} rotate={-1} seed="s00-panel1" />
          <StickerCutout position={{ x: 300, y: 420 }} width={230} height={230} delay={f(0.65)} rotate={4} seed="s00-wa">
            <LogoBadge src={img("whatsapp-logo.svg")} />
          </StickerCutout>
          <CutoutPhoto src={img("woman-cutout.png")} position={{ x: 700, y: 560 }} width={440} delay={f(1.88)} rotate={2} seed="s00-woman" />
          <ArrowDoodle from={{ x: 420, y: 420 }} to={{ x: 560, y: 480 }} curve={-30} delay={f(2.13)} color={T.secondary} seed="s00-arrow" />
          <CutoutPhoto src={img("delivery-cutout.png")} position={{ x: 290, y: 950 }} width={260} delay={f(3.32)} rotate={-4} seed="s00-delivery" />
          <TornLabel text="₹0 MARKETING" position={{ x: 660, y: 1020 }} delay={f(3.46)} color={T.primary} fontSize={46} rotate={-2} seed="s00-zero" />
        </KenBurnsDrift>
      </Chapter>

      {/* Chapter 2 — the giants comparison, said as one breath ("bigger than
          Amazon and Flipkart" - not two separate statements): both logos
          land together, bigger cards + less padding so Flipkart doesn't
          read smaller/weaker than Amazon's fuller wordmark. */}
      <Chapter from={f(5.259)} durationInFrames={f(8.917) - f(5.259)}>
        <KenBurnsDrift zoom={1.06} pan={{ x: 0, y: -6 }} seconds={3.658}>
          <PaperPanel position={{ x: 540, y: 640 }} width={1000} height={820} color="#f4efe2" delay={0} rotate={-1} seed="s00-panel2" />
          <TornLabel text="bigger than" position={{ x: 540, y: 320 }} delay={f(1.31)} color={T.secondary} fontSize={42} rotate={-1.5} seed="s00-biggerthan" />
          <StickerCutout position={{ x: 310, y: 570 }} width={380} height={250} delay={f(2.03)} rotate={-3} seed="s00-amazon2">
            <LogoBadge src={img("amazon-logo.svg")} pad={28} />
          </StickerCutout>
          <StickerCutout position={{ x: 770, y: 570 }} width={380} height={250} delay={f(2.63)} rotate={3} seed="s00-flipkart">
            <LogoBadge src={img("flipkart-logo.svg")} pad={20} />
          </StickerCutout>
          <RectStamp text="BIGGER THAN BOTH" position={{ x: 540, y: 880 }} width={660} delay={f(3.19)} rotate={-6} seed="s00-biggerstamp" />
        </KenBurnsDrift>
      </Chapter>

      {/* Chapter 3 — THE REVEAL, lands on "Yes, that's Meesho," covers everything */}
      <Sequence from={f(8.917)} durationInFrames={D.s00 - f(8.917)} layout="none">
        <StickerCutout position={{ x: 540, y: 660 }} width={480} height={480} delay={0} rotate={-1.5} seed="s00-reveal">
          <LogoBadge src={img("meesho-logo.png")} pad={54} />
        </StickerCutout>
        <SerifStamp text="Yes, THAT'S Meesho." position={{ x: 540, y: 1130 }} delay={f(0.47)} fontSize={46} burst />
      </Sequence>
      <KineticCaption lines={L.s00} startFrame={0} totalDuration={D.s00} wordTimings={seg00} {...captionProps} />
    </Sequence>

    {/* S01 — THE FOUNDERS, as sequential chapters. Rebalanced 2026-07-14:
        both the IIT Delhi hero and the founders duo now hold noticeably
        longer (per review: "coming and going too quickly") — the segment
        got a deliberate <break> in the VO plus extra pad frames to make
        room, instead of just cramming the same three beats into less time. */}
    <Sequence from={START.s01} durationInFrames={D.s01}>
      <Audio src={vo("segment01")} volume={VO_VOLUME} />
      <Sfx name="camera-click" at={0.05} />
      <Sfx name="camera-click" at={2.950} />
      <Sfx name="whoosh-2" at={5.338} />
      <Sfx name="thud" at={6.230} />
      <TornDivider y={115} delay={0} seed="s01-div" />

      {/* Chapter 1 — IIT Delhi, very prominent, held longer (2.6s vs 1.6s) */}
      <Chapter from={0} durationInFrames={f(2.950)}>
        <KenBurnsDrift zoom={1.08} pan={{ x: 0, y: -6 }} seconds={2.894}>
          <StickerCutout position={{ x: 540, y: 620 }} width={860} height={580} delay={3} rotate={-1} seed="s01-iit-photo">
            <Img src={img("iit-delhi-photo.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </StickerCutout>
          <TapeStrip position={{ x: 210, y: 350 }} delay={6} rotate={-36} />
          <TapeStrip position={{ x: 870, y: 345 }} delay={9} rotate={34} />
          <TornLabel text="IIT Delhi, 2015" position={{ x: 540, y: 1010 }} color={T.primary} fontSize={44} delay={f(1.675)} rotate={-2} seed="s01-iit-label" />
        </KenBurnsDrift>
      </Chapter>

      {/* Chapter 2 — the founders, big duo, held longer (2.0s vs 1.8s) */}
      <Chapter from={f(2.950)} durationInFrames={f(5.338) - f(2.950)}>
        <KenBurnsDrift zoom={1.06} pan={{ x: -6, y: -6 }} seconds={2.226}>
          <CutoutPhoto src={img("vidit-cutout.png")} position={{ x: 300, y: 620 }} width={480} delay={3} rotate={-2} seed="s01-vidit" />
          <TornLabel text="Vidit Aatrey" position={{ x: 300, y: 920 }} delay={f(0.854)} fontSize={32} seed="s01-vidit-l" />
          <CutoutPhoto src={img("sanjeev-cutout.png")} position={{ x: 800, y: 620 }} width={480} delay={f(1.082)} rotate={2} seed="s01-sanjeev" />
          <TornLabel text="Sanjeev Barnwal" position={{ x: 800, y: 920 }} delay={f(1.809)} fontSize={32} seed="s01-sanjeev-l" />
        </KenBurnsDrift>
      </Chapter>

      {/* Chapter 3 — FashNear, big, then dead, with a real hold after the stamp */}
      <Chapter from={f(5.338)} durationInFrames={D.s01 - f(5.338)} exitFrames={4}>
        <KenBurnsDrift zoom={1.06} pan={{ x: 0, y: -6 }} seconds={2.226}>
          <StickerCutout position={{ x: 540, y: 640 }} width={760} height={460} delay={3} rotate={-1} seed="s01-fashnear-app">
            <Img src={img("fashnear-app.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </StickerCutout>
          <StickerCutout position={{ x: 210, y: 420 }} width={160} height={160} delay={f(0.626)} rotate={-4} seed="s01-fashnear-logo">
            <LogoBadge src={img("fashnear-logo.jpg")} bg="#fdfbf6" pad={8} />
          </StickerCutout>
          <TornLabel text="FashNear · 2015" position={{ x: 540, y: 940 }} color={T.secondary} fontSize={34} delay={f(0.854)} rotate={-2} seed="s01-fashnear-label" />
          <RubberStamp ringText="FashNear" centerText={"DEAD IN\n3 MONTHS"} position={{ x: 800, y: 500 }} size={260} delay={f(1.104)} rotate={-12} seed="s01-dead" />
        </KenBurnsDrift>
      </Chapter>

      <KineticCaption lines={L.s01} startFrame={0} totalDuration={D.s01} wordTimings={seg01} {...captionProps} />
    </Sequence>

    {/* S02 — THE MISTAKE: NEVER stamp, real customer cutout, verdict
        quote chips + thumbs-down rain */}
    <Sequence from={START.s02} durationInFrames={D.s02}>
      <Audio src={vo("segment02")} volume={VO_VOLUME} />
      <Sfx name="thud" at={0.877} />
      <Sfx name="pop" at={2.653} />
      <Sfx name="paper-rip" at={5.024} />
      <Sfx name="paper-rip" at={6.086} />
      <KenBurnsDrift zoom={1.05} pan={{ x: 6, y: -8 }} seconds={7.526}>
        <SerifStamp text="The mistake" position={{ x: 540, y: 220 }} delay={4} fontSize={60} color={T.primary} />
        <TornLabel text="spoke to a single customer" position={{ x: 560, y: 400 }} delay={f(1.382)} fontSize={30} rotate={-2} seed="s02-nospeak" />
        <RectStamp text="NEVER" position={{ x: 280, y: 340 }} width={210} delay={f(0.877)} rotate={-12} seed="s02-neverstamp" />
        <ScribbleCircle position={{ x: 560, y: 400 }} width={600} height={100} delay={f(2.065)} seed="s02-circ" />
        {[
          { x: 140, y: 600, s: 66, r: -16, d: 4.569 }, { x: 340, y: 560, s: 52, r: 8, d: 4.653 },
          { x: 540, y: 620, s: 58, r: -6, d: 4.780 }, { x: 730, y: 565, s: 54, r: 12, d: 4.911 },
          { x: 910, y: 620, s: 62, r: 16, d: 5.060 },
        ].map((t, i) => (
          <Sequence key={i} from={f(t.d)} durationInFrames={D.s02 - f(t.d)}>
            <div style={{ position: "absolute", left: t.x, top: t.y, color: T.primary, transform: `rotate(${t.r}deg)`, filter: "drop-shadow(1px 2px 2px rgba(38,35,32,0.3))" }}>
              <ThumbsDown size={t.s} strokeWidth={2} fill="rgba(194,64,42,0.25)" />
            </div>
          </Sequence>
        ))}
        <CutoutPhoto src={img("customer-cutout.png")} position={{ x: 850, y: 950 }} width={240} delay={f(2.750)} rotate={3} seed="s02-customer" />
        <TornLabel text={'"Worse than a mall"'} position={{ x: 330, y: 850 }} delay={f(4.867)} color={T.primary} fontSize={34} rotate={-2.5} seed="s02-q1" />
        <TornLabel text={'"Worse than e-commerce"'} position={{ x: 480, y: 1010 }} delay={f(5.934)} color={T.primary} fontSize={34} rotate={2} seed="s02-q2" />
        <TornLabel text="— actual customer feedback" position={{ x: 500, y: 1140 }} delay={f(6.368)} fontSize={22} seed="s02-attr" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s02} startFrame={0} totalDuration={D.s02} wordTimings={seg02} {...captionProps} />
    </Sequence>

    {/* S03 — THE DISCOVERY: real YC footage inside a torn frame, then a
        housewife-runs-a-shop cutout with the whole commerce stack shown
        visually (store, phone, delivery, POS, WhatsApp) */}
    <Sequence from={START.s03} durationInFrames={D.s03}>
      <Audio src={vo("segment03")} volume={VO_VOLUME} />
      <Sfx name="swish-whoosh" at={3.781} />
      <Sfx name="swish-whoosh" at={4.053} />
      <Sfx name="swish-whoosh" at={4.319} />
      <TornDivider y={115} delay={0} seed="s03-div" color="#c9bda2" />
      <KenBurnsDrift zoom={1.06} pan={{ x: 0, y: -8 }} seconds={6.938}>
        <StickerCutout position={{ x: 540, y: 480 }} width={860} height={490} delay={2} rotate={-1.5} seed="s03-footage">
          <OffthreadVideo muted src={staticFile("video/meesho-story/yc-discovery.mp4")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </StickerCutout>
        <TapeStrip position={{ x: 240, y: 265 }} delay={5} rotate={-36} />
        <TapeStrip position={{ x: 845, y: 260 }} delay={7} rotate={33} />
        <TornLabel text="Vidit telling it — Y Combinator" position={{ x: 540, y: 760 }} delay={f(0.886)} fontSize={22} seed="s03-credit" />

        <CutoutPhoto src={img("woman-cutout.png")} position={{ x: 300, y: 1150 }} width={260} delay={f(5.159)} rotate={-2} seed="s03-woman" />
        {[
          { Icon: Store, x: 540, y: 940, d: 3.836, label: "shop" },
          { Icon: Smartphone, x: 700, y: 1030, d: 4.053, label: "phone" },
          { Icon: Package, x: 780, y: 1170, d: 4.265, label: "delivery" },
          { Icon: CreditCard, x: 700, y: 1310, d: 4.476, label: "pos" },
        ].map(({ Icon, x, y, d }, i) => (
          <StickerCutout key={i} position={{ x, y }} width={140} height={140} delay={f(d)} rotate={(i % 2 ? 1 : -1) * 4} seed={`s03-icon${i}`}>
            <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", color: T.secondary }}>
              <Icon size={64} strokeWidth={1.7} />
            </div>
          </StickerCutout>
        ))}
        <StickerCutout position={{ x: 540, y: 1240 }} width={140} height={140} delay={f(3.781)} rotate={-3} seed="s03-wa">
          <LogoBadge src={img("whatsapp-logo.svg")} pad={18} />
        </StickerCutout>
        <TornLabel text="entire shops, inside WhatsApp groups" position={{ x: 540, y: 1420 }} delay={f(5.453)} color={T.secondary} fontSize={26} rotate={-1.5} seed="s03-shops" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s03} startFrame={0} totalDuration={D.s03} wordTimings={seg03} {...captionProps} />
    </Sequence>

    {/* S04 — THE MODEL: three chips punch in on the spoken words, then the
        seller crowd + Meesho logo */}
    <Sequence from={START.s04} durationInFrames={D.s04}>
      <Audio src={vo("segment04")} volume={VO_VOLUME} />
      <Sfx name="pop" at={0.307} />
      <Sfx name="pop" at={1.193} />
      <Sfx name="pop" at={2.058} />
      <Sfx name="whoosh-1" at={4.038} />
      <Sfx name="thud" at={4.218} />

      {/* Chapter 1 — sealed NO-stamps on store/stock/money, spread around a
          phone that's visible from the start (2026-07-14 review: the phone
          used to punch in with 0.4s left in the chapter and get cut off —
          now it's the anchor visual the whole chapter, "the whole shop
          lives in this phone," and each NO gets a real icon+stamp instead
          of bare text, same seal language as other beats). */}
      <Chapter from={0} durationInFrames={f(4.038)}>
        <KenBurnsDrift zoom={1.06} pan={{ x: 0, y: -8 }} seconds={3.931}>
          <div style={{ position: "absolute", left: 540, top: 820, transform: "translate(-50%,-50%)", color: T.text, filter: "drop-shadow(2px 4px 4px rgba(38,35,32,0.3))" }}>
            <Sequence from={f(0.141)} durationInFrames={f(4.038) - f(0.141)} layout="none">
              <Smartphone size={280} strokeWidth={1.2} />
            </Sequence>
          </div>
          <ScribbleCircle position={{ x: 540, y: 820 }} width={340} height={340} delay={f(0.40)} seed="s04-circ" />

          <StickerCutout position={{ x: 380, y: 560 }} width={130} height={130} delay={f(0.163)} rotate={-4} seed="s04-store-icon">
            <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", color: T.secondary }}>
              <Store size={58} strokeWidth={1.7} />
            </div>
          </StickerCutout>
          <RectStamp text="NO STORE" position={{ x: 380, y: 440 }} width={220} delay={f(0.163)} rotate={-10} seed="s04-store-stamp" />
          <TornLabel text="store" position={{ x: 380, y: 660 }} delay={f(0.348)} fontSize={26} seed="s04-store-label" />

          <StickerCutout position={{ x: 700, y: 560 }} width={130} height={130} delay={f(1.068)} rotate={4} seed="s04-stock-icon">
            <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", color: T.secondary }}>
              <Package size={58} strokeWidth={1.7} />
            </div>
          </StickerCutout>
          <RectStamp text="NO STOCK" position={{ x: 700, y: 440 }} width={220} delay={f(1.068)} rotate={8} seed="s04-stock-stamp" />
          <TornLabel text="stock" position={{ x: 700, y: 660 }} delay={f(1.254)} fontSize={26} seed="s04-stock-label" />

          <StickerCutout position={{ x: 540, y: 1175 }} width={130} height={130} delay={f(2.020)} rotate={-3} seed="s04-money-icon">
            <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", color: T.secondary }}>
              <CreditCard size={58} strokeWidth={1.7} />
            </div>
          </StickerCutout>
          <RectStamp text="NO UPFRONT COST" position={{ x: 540, y: 1055 }} width={300} delay={f(2.020)} rotate={-6} seed="s04-money-stamp" />
          <TornLabel text="upfront cost" position={{ x: 540, y: 1275 }} delay={f(2.438)} color={T.primary} fontSize={30} seed="s04-money-label" />
        </KenBurnsDrift>
      </Chapter>

      {/* Chapter 2 — the payoff: Meesho + the real zero-commission-model
          article (source legitimacy) + the seller crowd */}
      <Chapter from={f(4.038)} durationInFrames={D.s04 - f(4.038)}>
        <KenBurnsDrift zoom={1.06} pan={{ x: 0, y: -8 }} seconds={2.930}>
          <StickerCutout position={{ x: 540, y: 380 }} width={280} height={180} delay={2} rotate={-2} seed="s04-meesho">
            <LogoBadge src={img("meesho-logo.png")} pad={22} />
          </StickerCutout>
          <StickerCutout position={{ x: 540, y: 800 }} width={780} height={340} delay={f(0.257)} rotate={-1} seed="s04-article">
            <Img src={img("et-headline-crop.png")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 30%" }} />
          </StickerCutout>
          <TapeStrip position={{ x: 210, y: 650 }} delay={f(0.524)} rotate={-35} />
          <TapeStrip position={{ x: 870, y: 645 }} delay={f(0.690)} rotate={34} />
          <ScribbleCircle position={{ x: 510, y: 813 }} width={460} height={110} delay={f(0.967)} seed="s04-article-circ" />
          <TornLabel text="10 million sellers" position={{ x: 540, y: 1030 }} color={T.secondary} fontSize={40} delay={f(1.384)} rotate={-2} seed="s04-10m" />
        </KenBurnsDrift>
      </Chapter>

      <KineticCaption lines={L.s04} startFrame={0} totalDuration={D.s04} wordTimings={seg04} {...captionProps} />
    </Sequence>

    {/* S05 — PMF: the doubling staircase */}
    <Sequence from={START.s05} durationInFrames={D.s05}>
      <Audio src={vo("segment05")} volume={VO_VOLUME} />
      <Sfx name="pop" at={0.48} />
      <Sfx name="tick" at={2.269} />
      <Sfx name="tick" at={3.680} />
      <Sfx name="tick" at={4.137} />
      <KenBurnsDrift zoom={1.06} pan={{ x: 6, y: -8 }} seconds={4.560}>
        <TornLabel text="NEXT 10 MONTHS" position={{ x: 540, y: 260 }} delay={f(0.48)} color={T.secondary} fontSize={38} rotate={-1.5} seed="s05-tenmonths" />
        <SerifStamp text="₹0" position={{ x: 300, y: 400 }} delay={f(1.815)} fontSize={150} color={T.accent} burst />
        <TornLabel text="on marketing, ever" position={{ x: 300, y: 580 }} delay={f(2.350)} fontSize={28} seed="s05-ever" />
        {[0, 1, 2, 3, 4].map((i) => {
          const h = 90 * Math.pow(1.55, i);
          return (
            <PaperPanel key={i} position={{ x: 560 + i * 105, y: 1150 - h / 2 }} width={92} height={h} color={i % 2 ? "#c98a75" : "#cdb98f"} delay={f(3.680) + i * 4} rotate={(i % 2 ? 1 : -1) * 1.5} seed={`s05-bar${i}`} />
          );
        })}
        <TornLabel text="2× EVERY MONTH" position={{ x: 700, y: 640 }} delay={f(3.706)} color={T.primary} fontSize={40} rotate={-3} seed="s05-2x" />
        <ArrowDoodle from={{ x: 540, y: 1000 }} to={{ x: 940, y: 760 }} curve={-50} delay={f(4.248)} color={T.primary} seed="s05-up" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s05} startFrame={0} totalDuration={D.s05} wordTimings={seg05} {...captionProps} />
    </Sequence>

    {/* S06 — THE CRISIS TIMELINE: Jio → the pandemic → shops shut,
        left-to-right, GONE stamped onto the last stop's corner */}
    <Sequence from={START.s06} durationInFrames={D.s06}>
      <Audio src={vo("segment06")} volume={VO_VOLUME} />
      <Sfx name="pop" at={1.820} />
      <Sfx name="pop" at={3.996} />
      <Sfx name="pop" at={4.742} />
      <Sfx name="paper-rip" at={8.034} />
      <KenBurnsDrift zoom={1.07} pan={{ x: 0, y: -10 }} seconds={8.417}>
        <SerifStamp text="2020" position={{ x: 540, y: 220 }} delay={f(0.429)} fontSize={100} color={T.primary} />

        {/* the timeline */}
        <ArrowDoodle from={{ x: 320, y: 500 }} to={{ x: 480, y: 500 }} curve={-20} delay={f(2.263)} color={T.secondary} seed="s06-a1" />
        <ArrowDoodle from={{ x: 640, y: 500 }} to={{ x: 800, y: 500 }} curve={-20} delay={f(4.459)} color={T.secondary} seed="s06-a2" />

        <StickerCutout position={{ x: 220, y: 500 }} width={180} height={180} delay={f(1.820)} rotate={-3} seed="s06-jio">
          <LogoBadge src={img("jio-logo.svg")} bg="#0a2885" pad={34} />
        </StickerCutout>
        <TornLabel text="DATA → FREE" position={{ x: 220, y: 640 }} delay={f(2.532)} color={T.secondary} fontSize={26} rotate={-2} seed="s06-data" />

        <StickerCutout position={{ x: 560, y: 500 }} width={170} height={170} delay={f(3.996)} rotate={2} seed="s06-covid">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", color: T.primary }}>
            <Home size={80} strokeWidth={1.6} />
          </div>
        </StickerCutout>
        <TornLabel text="lockdown" position={{ x: 560, y: 640 }} delay={f(4.259)} fontSize={26} seed="s06-lockdown" />

        <CutoutPhoto src={img("pexels-vendor.jpg")} position={{ x: 900, y: 500 }} width={220} delay={f(4.742)} rotate={2} seed="s06-vendor" />
        <TornLabel text="shops shut" position={{ x: 900, y: 660 }} delay={f(5.147)} fontSize={26} seed="s06-shut" />

        <TornLabel text="India learned to shop online" position={{ x: 540, y: 880 }} delay={f(5.347)} fontSize={30} rotate={1.5} seed="s06-online" />
        <RubberStamp ringText="the original premise" centerText="GONE" position={{ x: 540, y: 1080 }} size={230} delay={f(8.034)} rotate={-8} seed="s06-gone" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s06} startFrame={0} totalDuration={D.s06} wordTimings={seg06} {...captionProps} />
    </Sequence>

    {/* S07 — THE BET: a real boardroom on one path, both founders on the
        other, the verdict lands after the directed VO pause */}
    <Sequence from={START.s07} durationInFrames={D.s07}>
      <Audio src={vo("segment07")} volume={VO_VOLUME} />
      <Sfx name="whoosh-2" at={1.095} />
      <Sfx name="swish-whoosh" at={3.493} />
      <Sfx name="thud" at={9.546} volume={SFX_VOLUME * 1.3} />
      <KenBurnsDrift zoom={1.05} pan={{ x: -6, y: -8 }} seconds={11.740}>
        <PaperPanel position={{ x: 290, y: 520 }} width={420} height={480} color="#e8e0cf" delay={f(0.803)} rotate={-2} seed="s07-path1" />
        <CutoutPhoto src={img("pexels-boardroom.jpg")} position={{ x: 290, y: 470 }} width={340} delay={f(1.095)} rotate={-1} seed="s07-board" />
        <TornLabel text={'"Run an experiment"'} position={{ x: 290, y: 690 }} delay={f(1.555)} fontSize={26} rotate={-2} seed="s07-exp" />
        <TornLabel text="— the board" position={{ x: 290, y: 760 }} delay={f(1.889)} fontSize={20} seed="s07-boardlabel" />

        <PaperPanel position={{ x: 800, y: 520 }} width={420} height={480} color="#ecdfd5" delay={f(3.278)} rotate={2} seed="s07-path2" />
        <CutoutPhoto src={img("vidit-cutout.png")} position={{ x: 720, y: 470 }} width={170} delay={f(3.601)} rotate={-3} seed="s07-vidit" />
        <CutoutPhoto src={img("sanjeev-cutout.png")} position={{ x: 870, y: 470 }} width={170} delay={f(3.784)} rotate={3} seed="s07-sanjeev" />
        <TornLabel text={'"No."'} position={{ x: 800, y: 690 }} delay={f(4.669)} color={T.primary} fontSize={50} rotate={-3} seed="s07-no" />
        <TornLabel text="— the founders" position={{ x: 800, y: 760 }} delay={f(5.044)} fontSize={20} seed="s07-founderslabel" />

        <TornLabel text="betraying 10 million resellers" position={{ x: 540, y: 850 }} delay={f(7.512)} fontSize={30} rotate={-1.5} seed="s07-betray" />
        <SerifStamp text={"Commit,\nor die."} position={{ x: 540, y: 1090 }} delay={f(9.581)} fontSize={100} color={T.primary} />
      </KenBurnsDrift>
      <KineticCaption lines={L.s07} startFrame={0} totalDuration={D.s07} wordTimings={seg07} {...captionProps} />
    </Sequence>

    {/* S08 — CLONES DIE: crossed-out app cards tumble off the page */}
    <Sequence from={START.s08} durationInFrames={D.s08}>
      <Audio src={vo("segment08")} volume={VO_VOLUME} />
      <Sfx name="thud" at={1.549} />
      <Sfx name="thud" at={1.969} />
      <Sfx name="thud" at={2.390} />
      <Sfx name="thud" at={2.748} />
      <KenBurnsDrift zoom={1.05} pan={{ x: 0, y: -8 }} seconds={4.324}>
        <SerifStamp text="The clones" position={{ x: 540, y: 250 }} delay={2} fontSize={64} />
        <CloneFall delay={f(1.310)} duration={D.s08} />
        <RubberStamp ringText="kept the old model" centerText={"ALL\nGONE"} position={{ x: 540, y: 1050 }} size={250} delay={f(3.021)} rotate={-8} seed="s08-gone" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s08} startFrame={0} totalDuration={D.s08} wordTimings={seg08} {...captionProps} />
    </Sequence>

    {/* S09 — THE PAYOFF: two-day rocket to #1, with the real store badges
        as proof, and the Meesho logo (previously text-only mention) */}
    <Sequence from={START.s09} durationInFrames={D.s09}>
      <Audio src={vo("segment09")} volume={VO_VOLUME} />
      <Sfx name="pop" at={1.137} />
      <Sfx name="whoosh-1" at={3.552} />
      <Sfx name="fah-shock" at={5.156} />
      <Sfx name="pop" at={5.520} />
      <TornDivider y={115} delay={0} seed="s09-div" color="#c9bda2" />
      <KenBurnsDrift zoom={1.06} pan={{ x: 6, y: -8 }} seconds={7.235}>
        <StickerCutout position={{ x: 300, y: 300 }} width={200} height={130} delay={f(1.070)} rotate={-3} seed="s09-meesho">
          <LogoBadge src={img("meesho-logo.png")} pad={16} />
        </StickerCutout>
        <TornLabel text="JUL 5, 2021 — relaunches" position={{ x: 540, y: 400 }} delay={f(1.137)} fontSize={32} rotate={-2} seed="s09-jul5" />
        <ArrowDoodle from={{ x: 400, y: 440 }} to={{ x: 660, y: 540 }} curve={40} delay={f(3.552)} color={T.secondary} seed="s09-arrow" />
        <TornLabel text="JUL 7, 2021" position={{ x: 780, y: 580 }} delay={f(3.953)} fontSize={32} rotate={2} seed="s09-jul7" />
        <SerifStamp text="#1" position={{ x: 540, y: 830 }} delay={f(5.156)} fontSize={200} color={T.accent} burst />
        <StickerCutout position={{ x: 260, y: 850 }} width={220} height={220} delay={f(5.337)} rotate={-4} seed="s09-playstore">
          <LogoBadge src={img("playstore-logo.svg")} pad={26} />
        </StickerCutout>
        <StickerCutout position={{ x: 820, y: 850 }} width={250} height={155} delay={f(5.555)} rotate={4} seed="s09-appstore">
          <LogoBadge src={img("appstore-badge.svg")} bg="#000" pad={16} />
        </StickerCutout>
        <TornLabel text="shopping app in India" position={{ x: 540, y: 1010 }} delay={f(5.960)} fontSize={38} seed="s09-label" />
        <TornLabel text="every single day since" position={{ x: 540, y: 1140 }} delay={f(8.066)} color={T.primary} fontSize={40} rotate={-1.5} seed="s09-every" />
        <ScribbleCircle position={{ x: 540, y: 1140 }} width={640} height={110} delay={f(8.536)} seed="s09-circ" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s09} startFrame={0} totalDuration={D.s09} wordTimings={seg09} {...captionProps} />
    </Sequence>

    {/* S10 — NUMBERS WALL: counts land as spoken, the Meesho logo grows
        into the frame, and the $8B IPO gets the real ceremony photo */}
    <Sequence from={START.s10} durationInFrames={D.s10}>
      <Audio src={vo("segment10")} volume={VO_VOLUME} />
      <Sfx name="tick" at={0.189} />
      <Sfx name="tick" at={1.408} />
      <Sfx name="tick" at={4.716} />
      <Sfx name="fah-shock" at={6.831} />
      <KenBurnsDrift zoom={1.05} pan={{ x: -6, y: -8 }} seconds={6.082}>
        <SerifStamp text="The numbers" position={{ x: 540, y: 220 }} delay={2} fontSize={58} />
        <StickerCutout position={{ x: 540, y: 350 }} width={200} height={125} delay={f(0.227)} rotate={-2} seed="s10-meesho">
          <LogoBadge src={img("meesho-logo.png")} pad={16} />
        </StickerCutout>
        <CountUp to="10M" position={{ x: 250, y: 560 }} delay={f(0.189)} fontSize={84} />
        <ArrowDoodle from={{ x: 360, y: 560 }} to={{ x: 550, y: 560 }} curve={-30} delay={f(0.774)} seed="s10-a1" />
        <CountUp to="100M" position={{ x: 730, y: 560 }} delay={f(1.408)} fontSize={100} />
        <TornLabel text="in 5 months" position={{ x: 730, y: 680 }} delay={f(2.131)} fontSize={24} seed="s10-5mo" />
        <CountUp to="234M" position={{ x: 300, y: 850 }} delay={f(4.716)} fontSize={110} />
        <TornLabel text="buyers today" position={{ x: 300, y: 970 }} delay={f(5.352)} fontSize={24} seed="s10-buyers" />

        <StickerCutout position={{ x: 700, y: 1180 }} width={420} height={280} delay={f(6.856)} rotate={-1.5} seed="s10-ipo">
          <Img src={img("nse-ipo.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </StickerCutout>
        <CountUp to="$8B" position={{ x: 700, y: 990 }} delay={f(6.856)} fontSize={90} />
        <TornLabel text="IPO — listed Dec 2025" position={{ x: 700, y: 1350 }} delay={f(7.227)} fontSize={24} seed="s10-ipo-label" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s10} startFrame={0} totalDuration={D.s10} wordTimings={seg10} {...captionProps} />
    </Sequence>

    {/* S11 — THE LESSON */}
    <Sequence from={START.s11} durationInFrames={D.s11}>
      <Audio src={vo("segment11")} volume={VO_VOLUME} />
      <Sfx name="whoosh-2" at={0.108} volume={SFX_VOLUME * 0.7} />
      <TornDivider y={115} delay={0} seed="s11-div" color="#c9bda2" />
      <KenBurnsDrift zoom={1.05} pan={{ x: 0, y: -10 }} seconds={5.193}>
        <SerifStamp text={"Rigid about\nthe problem."} position={{ x: 540, y: 560 }} delay={f(1.615)} fontSize={92} />
        <SerifStamp text={"Flexible about\nthe solution."} position={{ x: 540, y: 940 }} delay={f(3.316)} fontSize={92} color={T.primary} />
        <HighlightSwipe position={{ x: 540, y: 1010 }} width={680} height={64} delay={f(3.969)} seed="s11-hl" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s11} startFrame={0} totalDuration={D.s11} wordTimings={seg11} {...captionProps} />
    </Sequence>

    {/* S12 — OUTRO */}
    <Sequence from={START.s12} durationInFrames={D.s12}>
      <TornDivider y={130} delay={0} seed="s12-div" color="#d3c6ab" />
      <KenBurnsDrift zoom={1.055} pan={{ x: 0, y: -8 }} seconds={6.2}>
        <StickerCutout position={{ x: 540, y: 400 }} width={210} height={210} delay={3} rotate={-2} seed="s12-logo">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a0a0a", padding: 22 }}>
            <Img src={staticFile("brands/brand-asset-1/logo-mark.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        </StickerCutout>
        <TapeStrip position={{ x: 445, y: 305 }} delay={8} rotate={-38} />
        <SerifStamp text={"Stay ahead\nof the curve"} position={{ x: 540, y: 700 }} delay={f(0.7)} fontSize={92} />
        <HighlightSwipe position={{ x: 540, y: 762 }} width={480} height={62} delay={f(1.5)} seed="s12-hl" />
        <TornLabel text="The Missing Context" position={{ x: 540, y: 940 }} delay={f(1.9)} color={T.primary} fontSize={42} seed="s12-name" rotate={-1.5} />
        <StickerCutout position={{ x: 320, y: 1240 }} width={190} height={190} delay={f(2.6)} rotate={-4} seed="s12-like">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6" }}>
            <Heart size={110} color={T.primary} fill={T.primary} strokeWidth={1} />
          </div>
        </StickerCutout>
        <TornLabel text="Like" position={{ x: 320, y: 1390 }} delay={f(3.0)} fontSize={30} seed="s12-like-label" rotate={2} />
        <StickerCutout position={{ x: 760, y: 1240 }} width={190} height={190} delay={f(3.2)} rotate={3} seed="s12-follow">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6" }}>
            <UserPlus size={104} color={T.secondary} strokeWidth={1.8} />
          </div>
        </StickerCutout>
        <TornLabel text="Follow" position={{ x: 760, y: 1390 }} delay={f(3.6)} color={T.secondary} fontSize={30} seed="s12-follow-label" rotate={-2} />
        <ScribbleCircle position={{ x: 760, y: 1240 }} width={260} height={250} delay={f(4.2)} seed="s12-circ" />
        <ArrowDoodle from={{ x: 560, y: 1050 }} to={{ x: 660, y: 1160 }} curve={40} delay={f(4.6)} seed="s12-arrow" />
      </KenBurnsDrift>
    </Sequence>
  </AbsoluteFill>
);

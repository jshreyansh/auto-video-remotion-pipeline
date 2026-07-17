/**
 * Muse Backlash — Meta kills its Instagram AI feature in 3 days (2026-07-12).
 * Second PAPER_THEME video, built against the Director Pass paper bar
 * (asset-heavy, cutouts-always, designed frames).
 *
 * Source: TechCrunch, "Meta removes controversial AI feature on Instagram
 * after backlash", Lucas Ropek, July 10 2026,
 * https://techcrunch.com/2026/07/10/meta-removes-controversial-ai-feature-on-instagram-after-backlash/
 *
 * Image sources:
 * - zuckerberg.jpg: Wikimedia Commons (reused from meta-ai-story), cutout via scripts/cutout-sticker.py
 * - mosseri.jpg: Wikimedia Commons, "Head of Instagram Adam Mosseri META (52321290009) (cropped).jpg",
 *   CC BY 2.0, cutout via scripts/cutout-sticker.py
 * - caa-logo.png: Wikimedia Commons, "Creative Artists Agency logo.svg" (PD, rendered PNG)
 * - instagram-logo.png: Wikimedia Commons, "Instagram logo 2022.svg" (PD, rendered PNG)
 * - openai/google/meta/anthropic/xai logos: reused from earlier stories (Wikimedia/lobehub, see those headers)
 * Screenshot sources:
 * - article-headline.png: crop of the article page, captured 2026-07-12 (Getty hero stays in the
 *   screenshot context with its credit line — not extracted standalone, per ASSET_SOURCING.md)
 * Stock:
 * - pexels-ig-phone.jpg: Pexels photo 15226553 (hand holding phone showing a real public Instagram
 *   profile — the photographer's own account, published by him on Pexels; free license, no attribution
 *   required, credited anyway in provenance). Replaced the Imagen illustration after review: real
 *   photo > generated collage for this beat.
 * (generated/muse-backlash-00.png kept on disk but no longer used)
 */

import "react";
import React from "react";
import { Audio, Sequence, staticFile, AbsoluteFill, Img } from "remotion";
import {
  PAPER_THEME, PaperBackground, StickerCutout, TornLabel, SerifStamp, TapeStrip, TornDivider, PaperPanel,
  CutoutPhoto, ScribbleCircle, ArrowDoodle, HighlightSwipe, KenBurnsDrift,
} from "./components/paper";
import { KineticCaption } from "./components/kinetic-captions";
import { Heart, UserPlus, BellRing, ThumbsDown } from "lucide-react";
import seg00 from "../public/audio/muse-backlash/segment00.json";
import seg01 from "../public/audio/muse-backlash/segment01.json";
import seg02 from "../public/audio/muse-backlash/segment02.json";
import seg03 from "../public/audio/muse-backlash/segment03.json";
import seg04 from "../public/audio/muse-backlash/segment04.json";
import seg05 from "../public/audio/muse-backlash/segment05.json";
import seg06 from "../public/audio/muse-backlash/segment06.json";

const T = PAPER_THEME;
export const FPS = 30;
const f = (seconds: number) => Math.round(seconds * FPS);

const VO_VOLUME = 10 ** (-6 / 20);
const MUSIC_VOLUME = 10 ** (-22 / 20);
const vo = (segment: string) => staticFile(`audio/muse-backlash/${segment}.wav`);
const img = (name: string) => staticFile(`images/muse-backlash-story/${name}`);

const D = {
  s00: f(3.855) + 6, // HOOK — Zuck cutout + KILLED IN 3 DAYS
  s01: f(5.991) + 6, // FEATURE — muse illustration + Instagram logo + @-mention
  s02: f(3.019) + 6, // CATCH — no-notification callout on the duplicates
  s03: f(8.684) + 6, // BACKLASH — CAA + alarm bells + Mosseri
  s04: f(6.873) + 6, // TIMELINE — 3 torn date stamps
  s05: f(2.74) + 6, // QUOTE — article headline + "missed the mark"
  s06: f(3.947) + 24, // KICKER — AI lab logo row + playbook line
  s07: f(6.2), // OUTRO — collage like/follow card
} as const;

let cursor = 0;
const START: Record<keyof typeof D, number> = {} as never;
for (const [k, v] of Object.entries(D)) {
  START[k as keyof typeof D] = cursor;
  cursor += v;
}
export const DURATION = cursor;

const CAPTION_POS = { x: 540, y: 1560 };
const captionProps = { position: CAPTION_POS, fontSize: 42, maxWidth: 940, theme: T };

// generated from the real Cartesia word timings — counts must match
const L = {
  s00: ["Meta just killed one of its", "own AI features, 3 days after", "launching it."],
  s01: ["Muse Image let anyone generate AI", "images of you, just by @-mentioning", "your public Instagram account."],
  s02: ["The catch: it never told you", "when your photos were being used."],
  s03: ["Users pushed back. Talent agencies like", "CAA raised alarms. And critics pointed", "at the obvious risk: non-consensual imagery."],
  s04: ["The timeline is brutal: launched July", "7. Opt-out guides everywhere by July", "9. Dead by July 10."],
  s05: ["Meta's own words: this feature \"missed", "the mark.\""],
  s06: ["Ship it fast, kill it faster.", "Welcome to the new AI playbook."],
};

export const MuseBacklashBlueprint: React.FC = () => (
  <AbsoluteFill>
    <PaperBackground theme={T} />
    <Audio src={staticFile("audio/music/calm/meditation-impromptu-02.mp3")} volume={MUSIC_VOLUME} />

    {/* S00 — HOOK: Zuck at the center of his app empire — the whole Meta
        family (Meta, Instagram, WhatsApp, Threads, Meta AI) pops in as a
        sticker wall around his cutout, then the kill stamp */}
    <Sequence from={START.s00} durationInFrames={D.s00}>
      <Audio src={vo("segment00")} volume={VO_VOLUME} />
      <KenBurnsDrift zoom={1.06} pan={{ x: 6, y: -8 }} seconds={4}>
        <PaperPanel position={{ x: 540, y: 660 }} width={920} height={1080} color="#f4efe2" delay={0} rotate={-1} seed="s00-panel" />
        <TapeStrip position={{ x: 200, y: 165 }} delay={4} rotate={-38} />
        <TapeStrip position={{ x: 875, y: 170 }} delay={6} rotate={35} />
        <CutoutPhoto src={img("zuckerberg-cutout.png")} position={{ x: 540, y: 620 }} width={540} delay={3} rotate={-1.5} seed="s00-zuck" />
        {/* the family of apps orbits the founder — staggered pop-ins at
            hand-placed angles, Meta AI (the story's subject) circled */}
        {[
          { src: "meta-logo-icon.svg", x: 215, y: 310, w: 145, rot: -5, dark: false },
          { src: "instagram-logo.png", x: 865, y: 300, w: 140, rot: 4, dark: false },
          { src: "whatsapp-logo.svg", x: 175, y: 680, w: 125, rot: 3, dark: false },
          { src: "threads-logo.png", x: 890, y: 660, w: 120, rot: -4, dark: false },
          { src: "meta-ai-logo.png", x: 800, y: 950, w: 150, rot: -3, dark: false },
        ].map((l, i) => (
          <StickerCutout key={l.src} position={{ x: l.x, y: l.y }} width={l.w} height={l.w} delay={f(0.5) + i * 4} rotate={l.rot} seed={`s00-${l.src}`}>
            <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", padding: 14 }}>
              <Img src={img(l.src)} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
            </div>
          </StickerCutout>
        ))}
        {/* the story is about Meta AI specifically — scribble it */}
        <ScribbleCircle position={{ x: 800, y: 950 }} width={210} height={200} delay={f(1.5)} seed="s00-ai-circ" />
        <TornLabel text="Killed in 3 days" position={{ x: 480, y: 1180 }} delay={f(1.9)} color={T.primary} fontSize={46} rotate={-2.5} seed="s00-label" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s00} startFrame={0} totalDuration={D.s00} wordTimings={seg00} {...captionProps} />
    </Sequence>

    {/* S01 — THE FEATURE: real Pexels photo — a hand holding a real public
        Instagram profile — annotated like an exhibit */}
    <Sequence from={START.s01} durationInFrames={D.s01}>
      <Audio src={vo("segment01")} volume={VO_VOLUME} />
      <TornDivider y={115} delay={0} seed="s01-div" />
      <KenBurnsDrift zoom={1.05} pan={{ x: -8, y: -6 }} seconds={6}>
        <StickerCutout position={{ x: 540, y: 640 }} width={700} height={890} delay={2} rotate={1.4} seed="s01-photo">
          <Img src={img("pexels-ig-phone.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </StickerCutout>
        <TapeStrip position={{ x: 285, y: 215 }} delay={8} rotate={-32} />
        <StickerCutout position={{ x: 865, y: 280 }} width={140} height={140} delay={f(1.0)} rotate={4} seed="s01-ig">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", padding: 14 }}>
            <Img src={img("instagram-logo.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        </StickerCutout>
        {/* circle the profile header (the "public account") as it's named */}
        <ScribbleCircle position={{ x: 500, y: 400 }} width={480} height={180} delay={f(3.1)} seed="s01-circ" />
        <TornLabel text="@-mention anyone" position={{ x: 300, y: 1200 }} delay={f(3.5)} color={T.secondary} fontSize={34} rotate={-2} seed="s01-label" />
        <ArrowDoodle from={{ x: 400, y: 1150 }} to={{ x: 460, y: 520 }} curve={-70} delay={f(3.9)} color={T.secondary} seed="s01-arrow" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s01} startFrame={0} totalDuration={D.s01} wordTimings={seg01} {...captionProps} />
    </Sequence>

    {/* S02 — THE CATCH: push in on the same real profile, circle the photo
        grid — "your photos, used, no notification" */}
    <Sequence from={START.s02} durationInFrames={D.s02}>
      <Audio src={vo("segment02")} volume={VO_VOLUME} />
      <KenBurnsDrift zoom={1.07} pan={{ x: 0, y: -12 }} seconds={3.2}>
        <StickerCutout position={{ x: 540, y: 560 }} width={820} height={1040} delay={0} rotate={1.4} seed="s02-photo">
          <Img src={img("pexels-ig-phone.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 70%", display: "block" }} />
        </StickerCutout>
        {/* circle the photo grid — the photos being taken without notice */}
        <ScribbleCircle position={{ x: 430, y: 700 }} width={360} height={330} delay={f(1.2)} seed="s02-circ1" />
        <ScribbleCircle position={{ x: 760, y: 640 }} width={260} height={280} delay={f(1.6)} seed="s02-circ2" />
        <TornLabel text="No notification. Ever." position={{ x: 540, y: 1230 }} delay={f(0.7)} color={T.primary} fontSize={42} rotate={-2} seed="s02-label" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s02} startFrame={0} totalDuration={D.s02} wordTimings={seg02} {...captionProps} />
    </Sequence>

    {/* S03 — BACKLASH: CAA + alarm bells + Mosseri cutout */}
    <Sequence from={START.s03} durationInFrames={D.s03}>
      <Audio src={vo("segment03")} volume={VO_VOLUME} />
      <TornDivider y={115} delay={0} seed="s03-div" color="#c9bda2" />
      <KenBurnsDrift zoom={1.05} pan={{ x: 6, y: -8 }} seconds={9}>
        <SerifStamp text="The backlash" position={{ x: 540, y: 240 }} delay={4} fontSize={64} color={T.primary} />
        {/* a RAIN of thumbs-down reactions — criticism you can feel, not
            just a label saying it happened */}
        {[
          { x: 120, y: 380, s: 58, r: -18, d: 0.9 },
          { x: 250, y: 340, s: 44, r: 10, d: 1.05 },
          { x: 640, y: 350, s: 50, r: -8, d: 1.2 },
          { x: 800, y: 390, s: 62, r: 14, d: 1.35 },
          { x: 950, y: 340, s: 46, r: -12, d: 1.5 },
          { x: 440, y: 370, s: 40, r: 6, d: 1.65 },
        ].map((t, i) => (
          <Sequence key={i} from={f(t.d)} durationInFrames={D.s03 - f(t.d)}>
            <div style={{ position: "absolute", left: t.x, top: t.y, color: T.primary, transform: `rotate(${t.r}deg)`, filter: "drop-shadow(1px 2px 2px rgba(38,35,32,0.3))" }}>
              <ThumbsDown size={t.s} strokeWidth={2} fill="rgba(194,64,42,0.25)" />
            </div>
          </Sequence>
        ))}
        {/* CAA panel with ringing bells — the industry alarm */}
        <PaperPanel position={{ x: 300, y: 660 }} width={420} height={400} color="#e8d5cd" delay={f(1.2)} rotate={-2} seed="s03-caa-panel" />
        <StickerCutout position={{ x: 300, y: 620 }} width={290} height={165} delay={f(1.5)} rotate={-2} seed="s03-caa">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", padding: 18 }}>
            <Img src={img("caa-logo.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        </StickerCutout>
        <div style={{ position: "absolute", left: 130, top: 480, color: T.primary, transform: "rotate(-14deg)" }}>
          <BellRing size={62} strokeWidth={2} />
        </div>
        <div style={{ position: "absolute", left: 425, top: 470, color: T.primary, transform: "rotate(12deg)" }}>
          <BellRing size={52} strokeWidth={2} />
        </div>
        <TornLabel text="CAA warned its clients" position={{ x: 300, y: 790 }} delay={f(2.2)} color={T.primary} fontSize={27} rotate={-1.5} seed="s03-caa-label" />
        {/* the documented pushback, stacking like pinned complaints */}
        <TornLabel text="Users hunted for the off switch" position={{ x: 330, y: 940 }} delay={f(0.9)} fontSize={26} rotate={2} seed="s03-chip1" />
        <TornLabel text="Opt-out guides went viral" position={{ x: 290, y: 1060 }} delay={f(5.3)} fontSize={26} rotate={-2.5} seed="s03-chip2" />
        {/* Mosseri — Instagram's own boss — under the rain on the right */}
        <CutoutPhoto src={img("mosseri-cutout.png")} position={{ x: 790, y: 830 }} width={390} delay={f(3.6)} rotate={2} seed="s03-mosseri" />
        <TornLabel text="Adam Mosseri, Head of Instagram" position={{ x: 755, y: 1110 }} delay={f(4.2)} fontSize={23} seed="s03-mosseri-label" />
        {/* the risk, stamped red as it's named */}
        <TornLabel text="Non-consensual imagery risk" position={{ x: 480, y: 1260 }} delay={f(6.4)} color={T.primary} fontSize={36} rotate={-2} seed="s03-risk" />
        <HighlightSwipe position={{ x: 480, y: 1260 }} width={640} height={70} delay={f(6.8)} seed="s03-hl" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s03} startFrame={0} totalDuration={D.s03} wordTimings={seg03} {...captionProps} />
    </Sequence>

    {/* S04 — TIMELINE: 3 torn date stamps land in sequence, arrows chaining */}
    <Sequence from={START.s04} durationInFrames={D.s04}>
      <Audio src={vo("segment04")} volume={VO_VOLUME} />
      <KenBurnsDrift zoom={1.05} pan={{ x: 0, y: -8 }} seconds={7}>
        <SerifStamp text="3 days, start to finish" position={{ x: 540, y: 240 }} delay={4} fontSize={56} />
        <PaperPanel position={{ x: 540, y: 800 }} width={880} height={880} color="#f4efe2" delay={8} rotate={0.8} seed="s04-panel" />
        <TapeStrip position={{ x: 220, y: 380 }} delay={12} rotate={-36} />
        <TapeStrip position={{ x: 860, y: 385 }} delay={14} rotate={33} />
        {/* stamp 1: launch */}
        <TornLabel text="July 7 — launched" position={{ x: 400, y: 560 }} delay={f(1.6)} color={T.secondary} fontSize={38} rotate={-2} seed="s04-d1" />
        <ArrowDoodle from={{ x: 640, y: 610 }} to={{ x: 700, y: 740 }} curve={50} delay={f(2.6)} seed="s04-a1" />
        {/* stamp 2: opt-out guides */}
        <TornLabel text="July 9 — opt-out guides everywhere" position={{ x: 600, y: 800 }} delay={f(3.4)} fontSize={30} rotate={1.5} seed="s04-d2" />
        <ArrowDoodle from={{ x: 420, y: 860 }} to={{ x: 360, y: 990 }} curve={-50} delay={f(4.4)} seed="s04-a2" />
        {/* stamp 3: dead */}
        <TornLabel text="July 10 — REMOVED" position={{ x: 480, y: 1060 }} delay={f(5.2)} color={T.primary} fontSize={44} rotate={-3} seed="s04-d3" />
        <ScribbleCircle position={{ x: 480, y: 1060 }} width={540} height={130} delay={f(5.8)} seed="s04-circ" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s04} startFrame={0} totalDuration={D.s04} wordTimings={seg04} {...captionProps} />
    </Sequence>

    {/* S05 — THE QUOTE: article headline exhibit, "missed the mark" */}
    <Sequence from={START.s05} durationInFrames={D.s05}>
      <Audio src={vo("segment05")} volume={VO_VOLUME} />
      <KenBurnsDrift zoom={1.06} pan={{ x: -6, y: -6 }} seconds={3}>
        <StickerCutout position={{ x: 540, y: 560 }} width={950} height={500} delay={0} rotate={-1.4} seed="s05-article">
          <Img src={img("article-headline.png")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 42%", display: "block" }} />
        </StickerCutout>
        <TapeStrip position={{ x: 205, y: 335 }} delay={4} rotate={-33} />
        <TapeStrip position={{ x: 880, y: 330 }} delay={6} rotate={30} />
        {/* circle "removes controversial" in the real headline — position
            verified against a zoomed rendered frame (paper bar rule) */}
        <ScribbleCircle position={{ x: 705, y: 553 }} width={430} height={72} delay={f(0.5)} seed="s05-circ" />
        <SerifStamp text={'"missed the mark"'} position={{ x: 540, y: 1080 }} delay={f(1.2)} fontSize={78} color={T.primary} />
        <TornLabel text="— Meta, July 10" position={{ x: 540, y: 1220 }} delay={f(1.8)} fontSize={26} seed="s05-attr" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s05} startFrame={0} totalDuration={D.s05} wordTimings={seg05} {...captionProps} />
    </Sequence>

    {/* S06 — KICKER: the AI-lab tier, one playbook */}
    <Sequence from={START.s06} durationInFrames={D.s06}>
      <Audio src={vo("segment06")} volume={VO_VOLUME} />
      <TornDivider y={115} delay={0} seed="s06-div" color="#c9bda2" />
      <KenBurnsDrift zoom={1.05} pan={{ x: 0, y: -10 }} seconds={5}>
        {/* the tier: five lab logos as a sticker row, popping in sequence */}
        {[
          { src: "meta-logo-icon.svg", x: 190, dark: false },
          { src: "openai-logo.svg", x: 365, dark: false },
          { src: "google-logo.svg", x: 540, dark: false },
          { src: "anthropic-logo.svg", x: 715, dark: false },
          { src: "xai-logo.svg", x: 890, dark: true },
        ].map((l, i) => (
          <StickerCutout key={l.src} position={{ x: l.x, y: 400 }} width={150} height={150} delay={2 + i * 5} seed={`s06-${l.src}`}>
            <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: l.dark ? "#0a0a0a" : "#fdfbf6", padding: 16 }}>
              <Img src={img(l.src)} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
            </div>
          </StickerCutout>
        ))}
        <ArrowDoodle from={{ x: 130, y: 520 }} to={{ x: 950, y: 520 }} curve={45} delay={f(1.0)} seed="s06-arrow" />
        <TornLabel text="One playbook" position={{ x: 540, y: 640 }} delay={f(1.4)} fontSize={30} rotate={-1.5} seed="s06-label" />
        <SerifStamp text={"Ship it fast,\nkill it faster"} position={{ x: 540, y: 950 }} delay={f(2.0)} fontSize={92} />
        <HighlightSwipe position={{ x: 540, y: 1015 }} width={560} height={68} delay={f(2.9)} seed="s06-hl" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s06} startFrame={0} totalDuration={D.s06} wordTimings={seg06} {...captionProps} />
    </Sequence>

    {/* S07 — OUTRO: standard paper collage like/follow card */}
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

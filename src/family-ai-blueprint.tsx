/**
 * The Family AI — OpenAI bets on households (2026-07-12).
 * First real video through PAPER_THEME + the make-video skill flow.
 *
 * Source: TechCrunch, "OpenAI bets on families as ChatGPT goes deeper into
 * households", Jagmeet Singh, July 11 2026,
 * https://techcrunch.com/2026/07/11/openai-bets-on-families-as-chatgpt-goes-deeper-into-households/
 *
 * Image sources:
 * - altman.jpg: Wikimedia Commons, "Sam Altman speaking at TED.jpg", CC BY 2.0 (reused from spacex-story)
 * - openai-logo.svg / google-logo.svg / meta-logo-icon.svg: Wikimedia Commons (reused from earlier videos)
 * - apple-logo.svg: Wikimedia Commons, "Apple logo black.svg", public domain
 * - brockman.jpg: Wikimedia Commons, "Greg Brockman, 2019.jpg", CC BY 3.0 (sourced, ultimately not placed —
 *   no beat in this story is about Brockman specifically; kept in the folder for future OpenAI stories)
 * Screenshot sources:
 * - article-headline.png / article-chart.png: crops of the article page at the URL above, captured 2026-07-12
 *   (chart is TechCrunch's own graphic shown in situ with its credit line intact; the article's Getty hero
 *   photo is deliberately NOT used — ASSET_SOURCING.md bars wire-service editorial photos)
 * Generated:
 * - generated/family-ai3-00.png, generated/family-ai2-00.png: Imagen 3, paper-cutout style (prompts in
 *   /tmp/family-ai-prompt*.txt; Imagen ignored the cream-background instruction both times, so both sit
 *   inside StickerCutout frames where the navy reads as intentional contrast)
 */

import "react";
import React from "react";
import { Audio, Sequence, staticFile, AbsoluteFill, Img } from "remotion";
import {
  PAPER_THEME, PaperBackground, StickerCutout, TornLabel, SerifStamp, TapeStrip, TornDivider, IconGrid, OverlayRegion, PaperPanel,
  CutoutPhoto, ScribbleCircle, ArrowDoodle, HighlightSwipe, KenBurnsDrift,
} from "./components/paper";
import { KineticCaption } from "./components/kinetic-captions";
import { Smartphone, Users, Heart, UserPlus } from "lucide-react";
import seg00 from "../public/audio/family-ai/segment00.json";
import seg01 from "../public/audio/family-ai/segment01.json";
import seg02 from "../public/audio/family-ai/segment02.json";
import seg03 from "../public/audio/family-ai/segment03.json";
import seg04 from "../public/audio/family-ai/segment04.json";
import seg05 from "../public/audio/family-ai/segment05.json";
import seg06 from "../public/audio/family-ai/segment06.json";

const T = PAPER_THEME;
export const FPS = 30;
const f = (seconds: number) => Math.round(seconds * FPS);

const VO_VOLUME = 10 ** (-6 / 20);
const MUSIC_VOLUME = 10 ** (-22 / 20); // quieter than dark-theme default: paper reads calm/editorial
const vo = (segment: string) => staticFile(`audio/family-ai/${segment}.wav`);
const img = (name: string) => staticFile(`images/family-ai-story/${name}`);

// Real audio durations + ~6f buffer only (fable5 lesson: never pad beyond
// what the visual beats need).
const D = {
  s00: f(3.668) + 6, // HOOK — family illustration + THE FAMILY AI
  s01: f(5.433) + 6, // JOB POSTING — article headline + Altman + NOW HIRING label
  s02: f(10.867) + 6, // AGE SHIFT — TechCrunch's own chart with region callout
  s03: f(5.526) + 6, // PARENTS — icon crowd 16% -> 24%
  s04: f(7.755) + 6, // KIDS GAP — 38% vs 27% side-by-side grids
  s05: f(7.57) + 6, // SAFETY — robot-phone illustration + checklist labels
  s06: f(6.641) + 24, // KICKER — Google/Apple/Meta stickers + closing serif line
  s07: f(6.2), // OUTRO — Vox-style like/follow end card (no narration, music carries it)
} as const;

let cursor = 0;
const START: Record<keyof typeof D, number> = {} as never;
for (const [k, v] of Object.entries(D)) {
  START[k as keyof typeof D] = cursor;
  cursor += v;
}
export const DURATION = cursor;

const CAPTION_POS = { x: 540, y: 1560 };
const captionProps = { position: CAPTION_POS, fontSize: 42, maxWidth: 940, theme: { ...T, primary: T.primary } };

// Caption lines per segment (verbatim narration, chunked ~6 words)
const L = {
  s00: ["OpenAI is quietly preparing to move", "ChatGPT into your household."],
  s01: ["A new job posting reveals a", "dedicated product lead for families,", "caregivers, and older adults."],
  s02: ["The reason is in the numbers:", "users 35 and older jumped from", "26% to 31% in a year,", "while 18 to 24s fell", "from 34% to 29%."],
  s03: ["Among US parents, ChatGPT use jumped", "from 16% to 24% of smartphone users."],
  s04: ["And here's the gap: 38% of", "kids use generative AI weekly. Only", "27% of parents think their child does."],
  s05: ["So OpenAI is building parental controls,", "a trusted-contact alert system, and routing", "sensitive chats to safer models."],
  s06: ["One analyst calls it the same", "path Google, Apple, and Meta followed.", "The family computer is becoming the family AI."],
};

export const FamilyAiBlueprint: React.FC = () => (
  <AbsoluteFill>
    <PaperBackground theme={T} />
    <Audio src={staticFile("audio/music/calm/meditation-impromptu-02.mp3")} volume={MUSIC_VOLUME} />

    {/* S00 — HOOK */}
    <Sequence from={START.s00} durationInFrames={D.s00}>
      <Audio src={vo("segment00")} volume={VO_VOLUME} />
      <KenBurnsDrift zoom={1.06} pan={{ x: 6, y: -10 }} seconds={3.8}>
        <StickerCutout position={{ x: 540, y: 640 }} width={700} height={880} delay={0} rotate={-1.5} seed="hook-family">
          {/* logo nested INSIDE the sticker so it pops/drifts as one piece
              with the illustration — a sibling copy at canvas coords was
              visible alone at frame 0 before the sticker spring landed */}
          <div style={{ position: "relative", width: "100%", height: "100%" }}>
            <Img src={staticFile("generated/family-ai3-00.png")} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            {/* OpenAI mark inside the illustration's empty speech bubble —
                the bubble answers "who's at the table" */}
            <div style={{ position: "absolute", left: "50.5%", top: "14.8%", transform: "translate(-50%, -50%) rotate(-3deg)", width: "14%", opacity: 0.9 }}>
              <Img src={img("openai-logo.svg")} style={{ width: "100%", display: "block" }} />
            </div>
          </div>
        </StickerCutout>
        <TapeStrip position={{ x: 290, y: 220 }} delay={4} />
        <TapeStrip position={{ x: 800, y: 224 }} delay={6} rotate={30} />
        {/* circle the chat bubble — the AI at the table IS the hook */}
        <ScribbleCircle position={{ x: 540, y: 330 }} width={260} height={170} delay={f(1.6)} seed="hook-circ" />
        <TornLabel text="The family AI" position={{ x: 540, y: 1210 }} delay={12} color={T.primary} fontSize={46} seed="hook-label" rotate={-2} />
      </KenBurnsDrift>
      <KineticCaption lines={L.s00} startFrame={0} totalDuration={D.s00} wordTimings={seg00} {...captionProps} />
    </Sequence>

    {/* S01 — JOB POSTING: designed frame — big tilted article sheet, the
        key phrase circled as it's spoken, Altman scissor-cut overlapping
        the sheet, doodle arrow tying his cutout to the posting */}
    <Sequence from={START.s01} durationInFrames={D.s01}>
      <Audio src={vo("segment01")} volume={VO_VOLUME} />
      <KenBurnsDrift zoom={1.05} pan={{ x: -10, y: -6 }} seconds={5.6}>
        <TornDivider y={110} delay={0} seed="s01-div" />
        {/* article sheet fills the upper 2/3 — the exhibit, not a thumbnail */}
        <StickerCutout position={{ x: 540, y: 540 }} width={950} height={500} delay={2} rotate={-1.6} seed="s01-article">
          <Img src={img("article-headline.png")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 42%", display: "block" }} />
        </StickerCutout>
        <TapeStrip position={{ x: 205, y: 320 }} delay={8} rotate={-34} />
        <TapeStrip position={{ x: 880, y: 316 }} delay={10} rotate={31} />
        {/* circle "bets on families" in the actual headline as it's said */}
        <ScribbleCircle position={{ x: 705, y: 512 }} width={350} height={74} delay={f(1.1)} seed="s01-circ" />
        {/* Altman scissor-cut, overlapping the sheet's lower edge — collage
            subjects overlap papers, they don't get their own box */}
        <CutoutPhoto src={img("altman-cutout.png")} position={{ x: 760, y: 1070 }} width={430} delay={f(1.9)} rotate={2} seed="s01-altman" />
        <TornLabel text="Sam Altman, OpenAI" position={{ x: 745, y: 1345 }} delay={f(2.5)} fontSize={26} seed="s01-altman-label" />
        {/* hiring chip + hand-drawn arrow into the posting */}
        <TornLabel text="Now hiring: family PM" position={{ x: 285, y: 1000 }} delay={f(3.1)} color={T.primary} fontSize={34} rotate={-3} seed="s01-hiring" />
        <ArrowDoodle from={{ x: 330, y: 950 }} to={{ x: 450, y: 720 }} curve={-70} delay={f(3.5)} seed="s01-arrow" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s01} startFrame={0} totalDuration={D.s01} wordTimings={seg01} {...captionProps} />
    </Sequence>

    {/* S02 — AGE SHIFT: TechCrunch's own chart, highlighted region */}
    <Sequence from={START.s02} durationInFrames={D.s02}>
      <Audio src={vo("segment02")} volume={VO_VOLUME} />
      <TornDivider y={110} delay={0} seed="s02-div" color="#c9bda2" />
      <KenBurnsDrift zoom={1.045} pan={{ x: 0, y: -8 }} seconds={11}>
        <SerifStamp text="The audience is aging up" position={{ x: 540, y: 230 }} delay={4} fontSize={54} />
        <StickerCutout position={{ x: 540, y: 720 }} width={880} height={640} delay={10} rotate={0.8} seed="s02-chart">
          <div style={{ position: "relative", width: "100%", height: "100%" }}>
            <OverlayRegion region={[[66, 20], [98, 20], [98, 88], [66, 88]]} delay={f(4.5)} id="age35" theme={T}>
              <Img src={img("article-chart.png")} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            </OverlayRegion>
          </div>
        </StickerCutout>
        <TapeStrip position={{ x: 860, y: 420 }} delay={14} rotate={40} />
        {/* doodle arrows tie each stat chip to its actual bars */}
        <TornLabel text="26% → 31%" position={{ x: 800, y: 1140 }} delay={f(5.2)} color={T.primary} fontSize={40} seed="s02-up" rotate={2} />
        <ArrowDoodle from={{ x: 800, y: 1095 }} to={{ x: 830, y: 940 }} curve={40} delay={f(5.6)} seed="s02-up-arrow" />
        <TornLabel text="18-24s shrinking" position={{ x: 280, y: 1140 }} delay={f(7.5)} fontSize={28} seed="s02-down" rotate={-2} />
        <ArrowDoodle from={{ x: 285, y: 1100 }} to={{ x: 300, y: 950 }} curve={-40} delay={f(7.9)} color={T.muted} seed="s02-down-arrow" />
        <ScribbleCircle position={{ x: 830, y: 800 }} width={230} height={260} delay={f(4.9)} seed="s02-circ" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s02} startFrame={0} totalDuration={D.s02} wordTimings={seg02} {...captionProps} />
    </Sequence>

    {/* S03 — PARENTS: crowd of phones, 1 in 4 */}
    <Sequence from={START.s03} durationInFrames={D.s03}>
      <Audio src={vo("segment03")} volume={VO_VOLUME} />
      {/* 4 of 16 phones highlighted red = the "nearly 1 in 4 parents" stat
          shown, not just decorated — on its own paper sheet so the beat
          reads as a pinned exhibit, not floating icons */}
      <PaperPanel position={{ x: 540, y: 680 }} width={880} height={950} color="#f4efe2" delay={0} rotate={-1} seed="s03-panel" />
      <TapeStrip position={{ x: 250, y: 240 }} delay={6} rotate={-40} />
      <TapeStrip position={{ x: 830, y: 240 }} delay={8} rotate={38} />
      <IconGrid
        icon={<Smartphone size={110} strokeWidth={1.7} />}
        rows={4}
        cols={4}
        position={{ x: 540, y: 640 }}
        width={760}
        height={760}
        delay={4}
        stagger={2}
        highlightIndices={[1, 6, 11, 12]}
        theme={T}
      />
      <TornLabel text="US parents on ChatGPT" position={{ x: 540, y: 190 }} delay={4} fontSize={32} seed="s03-title" rotate={-1.5} />
      <SerifStamp text="1 in 4" position={{ x: 335, y: 1105 }} delay={f(2.0)} fontSize={84} color={T.primary} />
      <TornLabel text="16% → 24% in a year" position={{ x: 700, y: 1110 }} delay={f(2.8)} color={T.primary} fontSize={34} seed="s03-stat" />
      <KineticCaption lines={L.s03} startFrame={0} totalDuration={D.s03} wordTimings={seg03} {...captionProps} />
    </Sequence>

    {/* S04 — KIDS GAP: two stacked-paper report cards, gap called out */}
    <Sequence from={START.s04} durationInFrames={D.s04}>
      <Audio src={vo("segment04")} volume={VO_VOLUME} />
      <TornDivider y={130} delay={0} seed="s04-div" />
      <SerifStamp text="The gap parents don't see" position={{ x: 540, y: 260 }} delay={4} fontSize={56} color={T.primary} />

      {/* kids card — blue paper sheet, crowd + giant numeral ON the sheet */}
      <PaperPanel position={{ x: 305, y: 800 }} width={430} height={780} color="#cdd9e8" delay={f(0.7)} rotate={-2} seed="s04-kids-panel">
        <div style={{ position: "absolute", top: 26, width: "100%", textAlign: "center", fontFamily: T.font, fontSize: 30, color: T.secondary, textTransform: "uppercase" }}>Kids</div>
      </PaperPanel>
      <IconGrid icon={<Users size={62} strokeWidth={1.9} />} rows={3} cols={3} position={{ x: 305, y: 700 }} width={330} height={380} delay={f(1.0)} stagger={2} theme={T} />
      <SerifStamp text="38%" position={{ x: 305, y: 1010 }} delay={f(1.9)} fontSize={110} color={T.secondary} />
      <TornLabel text="use AI weekly" position={{ x: 305, y: 1135 }} delay={f(2.3)} color={T.secondary} fontSize={28} seed="s04-kids" />
      <TapeStrip position={{ x: 175, y: 430 }} delay={f(1.2)} rotate={-38} />

      {/* parents card — aged paper, fewer figures, muted numeral */}
      <PaperPanel position={{ x: 785, y: 800 }} width={430} height={780} color="#e3d9c4" delay={f(3.4)} rotate={1.8} seed="s04-parents-panel">
        <div style={{ position: "absolute", top: 26, width: "100%", textAlign: "center", fontFamily: T.font, fontSize: 30, color: T.muted, textTransform: "uppercase" }}>Parents</div>
      </PaperPanel>
      <IconGrid icon={<Users size={62} strokeWidth={1.9} />} rows={3} cols={3} position={{ x: 785, y: 700 }} width={330} height={380} delay={f(3.7)} stagger={2} highlightIndices={[0,1,2,3,4,5]} highlightColor={T.muted} theme={{ ...T, secondary: "rgba(38,35,32,0.22)" }} />
      <SerifStamp text="27%" position={{ x: 785, y: 1010 }} delay={f(4.6)} fontSize={110} color={T.muted} />
      <TornLabel text="think their kid does" position={{ x: 785, y: 1135 }} delay={f(5.0)} fontSize={26} seed="s04-parents" />
      <TapeStrip position={{ x: 915, y: 430 }} delay={f(3.9)} rotate={35} />

      {/* the gap itself, stamped across the seam between the two cards */}
      <TornLabel text="11 points blind" position={{ x: 540, y: 800 }} delay={f(6.0)} color={T.primary} fontSize={34} rotate={-6} seed="s04-gap" />
      <KineticCaption lines={L.s04} startFrame={0} totalDuration={D.s04} wordTimings={seg04} {...captionProps} />
    </Sequence>

    {/* S05 — SAFETY: robot phone + checklist */}
    <Sequence from={START.s05} durationInFrames={D.s05}>
      <Audio src={vo("segment05")} volume={VO_VOLUME} />
      <KenBurnsDrift zoom={1.05} pan={{ x: 8, y: -6 }} seconds={8}>
        <StickerCutout position={{ x: 330, y: 640 }} width={440} height={590} delay={2} rotate={-2} seed="s05-robot">
          <Img src={staticFile("generated/family-ai2-00.png")} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        </StickerCutout>
        <TapeStrip position={{ x: 175, y: 355 }} delay={8} />
        <TornLabel text="Parental controls" position={{ x: 770, y: 480 }} delay={f(1.6)} color={T.primary} fontSize={32} seed="s05-a" rotate={-2} />
        <TornLabel text="Trusted-contact alerts" position={{ x: 790, y: 640 }} delay={f(3.2)} color={T.secondary} fontSize={30} seed="s05-b" rotate={1.5} />
        <TornLabel text="Safer-model routing" position={{ x: 770, y: 800 }} delay={f(5.0)} fontSize={30} seed="s05-c" rotate={-1} />
        {/* each safety measure gets its doodle into the phone as it's named */}
        <ArrowDoodle from={{ x: 620, y: 480 }} to={{ x: 470, y: 560 }} curve={-34} delay={f(2.0)} seed="s05-arr-a" />
        <ArrowDoodle from={{ x: 640, y: 640 }} to={{ x: 480, y: 660 }} curve={0} delay={f(3.6)} color={T.secondary} seed="s05-arr-b" />
        <ArrowDoodle from={{ x: 620, y: 800 }} to={{ x: 470, y: 750 }} curve={34} delay={f(5.4)} color={T.muted} seed="s05-arr-c" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s05} startFrame={0} totalDuration={D.s05} wordTimings={seg05} {...captionProps} />
    </Sequence>

    {/* S06 — KICKER: the big-tech pattern */}
    <Sequence from={START.s06} durationInFrames={D.s06}>
      <Audio src={vo("segment06")} volume={VO_VOLUME} />
      <TornDivider y={120} delay={0} seed="s06-div" color="#c9bda2" />
      <KenBurnsDrift zoom={1.05} pan={{ x: 0, y: -10 }} seconds={7}>
        {[
          { src: "google-logo.svg", x: 300 },
          { src: "apple-logo.svg", x: 540 },
          { src: "meta-logo-icon.svg", x: 780 },
        ].map((l, i) => (
          <StickerCutout key={l.src} position={{ x: l.x, y: 430 }} width={170} height={170} delay={4 + i * 6} seed={`s06-${l.src}`}>
            <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", padding: 18 }}>
              <Img src={img(l.src)} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
            </div>
          </StickerCutout>
        ))}
        {/* one connective doodle through all three — "the same path", drawn */}
        <ArrowDoodle from={{ x: 220, y: 540 }} to={{ x: 860, y: 540 }} curve={50} delay={f(1.4)} seed="s06-path-arrow" />
        <TornLabel text="The same path" position={{ x: 540, y: 650 }} delay={f(1.8)} fontSize={30} seed="s06-path" rotate={-1.5} />
        {/* no burst: rays scribble through a 3-line stamp - bursts are for
            short 1-2 word stamps only */}
        <SerifStamp text={"The family computer\nis becoming\nthe family AI"} position={{ x: 540, y: 950 }} delay={f(3.4)} fontSize={72} color={T.text} />
        {/* marker swipe under the last three words as they land */}
        <HighlightSwipe position={{ x: 540, y: 1042 }} width={520} height={66} delay={f(5.2)} seed="s06-hl" />
      </KenBurnsDrift>
      <KineticCaption lines={L.s06} startFrame={0} totalDuration={D.s06} wordTimings={seg06} {...captionProps} />
    </Sequence>

    {/* S07 — OUTRO: Vox-style like/follow end card. No narration, no
        avatar — the collage itself is the CTA. Music continues underneath. */}
    <Sequence from={START.s07} durationInFrames={D.s07}>
      <TornDivider y={130} delay={0} seed="s07-div" color="#d3c6ab" />
      <KenBurnsDrift zoom={1.055} pan={{ x: 0, y: -8 }} seconds={6.2}>
        {/* brand mark as a taped-down sticker */}
        {/* logo-mark is white+orange line art built for dark grounds - the
            sticker interior goes black (same reason as fable5's
            DarkLogoChip), the white sticker border still frames it */}
        <StickerCutout position={{ x: 540, y: 400 }} width={210} height={210} delay={3} rotate={-2} seed="s07-logo">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a0a0a", padding: 22 }}>
            <Img src={staticFile("brands/brand-asset-1/logo-mark.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        </StickerCutout>
        <TapeStrip position={{ x: 445, y: 305 }} delay={8} rotate={-38} />

        {/* the promise, then the name */}
        <SerifStamp text={"Stay ahead\nof the curve"} position={{ x: 540, y: 700 }} delay={f(0.7)} fontSize={92} />
        <HighlightSwipe position={{ x: 540, y: 762 }} width={480} height={62} delay={f(1.5)} seed="s07-hl" />
        <TornLabel text="The Missing Context" position={{ x: 540, y: 940 }} delay={f(1.9)} color={T.primary} fontSize={42} seed="s07-name" rotate={-1.5} />

        {/* like + follow as collage stickers, follow gets the scribble */}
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

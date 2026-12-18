/**
 * ROBLOX "BUILD" AI GAME-CREATION FEATURE — mini-doc, PAPER_THEME.
 *
 * Source: https://techcrunch.com/2026/07/16/roblox-launches-an-ai-powered-game-creation-feature-in-its-mobile-app/
 * (Lauren Forristal, July 16 2026). Screenshots are the article's own
 * hero image (Roblox press assets) and a real capture of the article
 * itself (scripts/capture-screenshot.mjs). Gameplay B-roll is a
 * user-supplied YouTube clip (Roblox 2016 flashbacks, ~20s, re-encoded
 * to mp4, muted under narration). Founder photo (David Baszucki) is a
 * user-supplied press photo, background-removed via cutout-sticker.py.
 * Voice: Cartesia "carson" (see scripts/cartesia-voices.json).
 *
 * Extra research beyond the article (see ASSET_SOURCING.md "make it
 * insightful" precedent from Kimi K3): Roblox's 2025 open-source "Cube"
 * 3D foundation model (the AI Build builds on), founding history
 * (David Baszucki + Erik Cassel, 2004), FY2025 revenue (~$4.9B), and
 * the GDC 2026 State of the Game Industry survey's 52%-say-genAI-is-
 * harming-the-industry stat (up from 18% two years prior) — this is
 * the real tension/stakes beat, paired against Roblox's own "no AI
 * slop" quote from the article.
 */
import "react";
import React from "react";
import { Audio, Sequence, staticFile, AbsoluteFill, Img, OffthreadVideo, useCurrentFrame, interpolate } from "remotion";
import {
  PAPER_THEME, PaperBackground, StickerCutout, TornLabel, SerifStamp,
  ScribbleCircle, RectStamp, Chapter, DoodleSquiggle, LogoMark, CutoutPhoto,
  TapeStrip, TornDivider, HighlightSwipe, ArrowDoodle, KenBurnsDrift, PageCurl,
  DualBarChart, CountUp, Attribution,
} from "./components/paper";
import { KineticCaption } from "./components/kinetic-captions";
import { DeviceFrame, AppScreenScroll } from "./components/device";
import { Gamepad2, Users, DollarSign, AlertTriangle, Sparkles, Heart, UserPlus } from "lucide-react";
import seg00 from "../public/audio/roblox-ai/segment00.json";
import seg01 from "../public/audio/roblox-ai/segment01.json";
import seg02 from "../public/audio/roblox-ai/segment02.json";
import seg03 from "../public/audio/roblox-ai/segment03.json";
import seg04 from "../public/audio/roblox-ai/segment04.json";
import seg05 from "../public/audio/roblox-ai/segment05.json";
import seg06 from "../public/audio/roblox-ai/segment06.json";
import seg07 from "../public/audio/roblox-ai/segment07.json";
import seg08 from "../public/audio/roblox-ai/segment08.json";
import seg09 from "../public/audio/roblox-ai/segment09.json";

const T = PAPER_THEME;
export const FPS = 30;
const f = (s: number) => Math.round(s * FPS);
const VO_VOLUME = 10 ** (-2 / 20);
const MUSIC_VOLUME = 10 ** (-24 / 20);
const SFX_VOLUME = 10 ** (-12 / 20);
const SCRIBBLE_VOLUME = 10 ** (-16 / 20);
const vo = (s: string) => staticFile(`audio/roblox-ai/${s}.wav`);
const img = (n: string) => staticFile(`images/roblox-ai/${n}`);
const sfx = (n: string) => staticFile(`audio/sfx/${n}.mp3`);

const Sfx: React.FC<{ name: string; at: number; volume?: number }> = ({ name, at, volume = SFX_VOLUME }) => (
  <Sequence from={f(at)} durationInFrames={f(2.5)}>
    <Audio src={sfx(name)} volume={volume} />
  </Sequence>
);

const ScribbleSfx: React.FC<{ frame: number }> = ({ frame }) => (
  <Sequence from={Math.max(0, frame)} durationInFrames={f(1)}>
    <Audio src={sfx("pencil-scribble")} volume={SCRIBBLE_VOLUME} />
  </Sequence>
);

// Condensed bold sans headline (T.font — Anton/Archivo Black), not the
// Playfair serif SerifStamp uses — a plain, blunt display face for a hook
// line that needs to read instantly, not feel like a magazine pull-quote.
const BigHeadline: React.FC<{ text: string; position: { x: number; y: number }; fontSize?: number; delay?: number }> = ({ text, position, fontSize = 66, delay = 0 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) scale(${interpolate(p, [0, 1], [0.88, 1])})`,
        opacity: p,
        fontFamily: T.font,
        fontWeight: 800,
        fontSize,
        lineHeight: 1.15,
        color: T.text,
        textAlign: "center",
        whiteSpace: "pre-line",
      }}
    >
      {text}
    </div>
  );
};

const captionProps = { position: { x: 540, y: 1560 }, fontSize: 58, maxWidth: 1000, theme: T };

// Exact wav durations (ffprobe/Cartesia measurement) — see PRODUCTION_WORKFLOW.md.
// hook + reveal are ONE combined Sequence, not two, so the GTA6 video can
// visibly shrink into the reveal instead of a hard scene cut. HOOK_T1 is
// when the big-video/full-headline chapter ends; the reveal chapter starts
// HOOK_OVERLAP frames earlier than that for a true crossfade, not a fade-
// out-then-fade-in. See the JSX below for how these are used.
const HOOK_T1 = 140;
const HOOK_OVERLAP = 15;
const HOOK_CH2_START = HOOK_T1 - HOOK_OVERLAP;
const HOOK_CH2_DURATION = HOOK_OVERLAP + f(4.760083) + 16;
const D = {
  hook: HOOK_CH2_START + HOOK_CH2_DURATION,
  s01: f(6.861500) + 8,
  s02: f(8.730708) + 8,
  s03: f(9.822042) + 8,
  s04: f(6.815083) + 8,
  s05: f(5.642458) + 8,
  s06: f(6.397104) + 16,
  s07: f(5.967521) + 8,
  s08: f(6.548063) + 8,
  s09: f(4.818146) + 40,
  s10: f(6.2),
} as const;
let cursor = 0;
const START: Record<keyof typeof D, number> = {} as never;
for (const [k, v] of Object.entries(D)) { START[k as keyof typeof D] = cursor; cursor += v; }
export const DURATION = cursor;

const L = {
  hook: ["Why wait for GTA 6,", "when you can make the GTA 6?"],
  s00: ["Roblox just gave every user", "on its app an AI", "that can build an entire", "game from one sentence."],
  s01: ["Type a prompt, a cozy", "adventure game in a dense", "forest, and the AI handles", "the gameplay, the environment,", "the characters, even the sound."],
  s02: ["Minutes later, it's a real,", "playable 3D world. Roblox already", "has over 130 million people", "logging in to play something", "like it, every single day."],
  s03: ["This isn't Roblox's first AI", "move. In 2025, it open-sourced", "Cube, its own foundation model", "for generating 3D worlds, the", "engine this new feature builds on."],
  s04: ["Founded in 2004 by David", "Baszucki and Erik Cassel, Roblox", "now does close to 5", "billion dollars a year in revenue."],
  s05: ["But Google, Microsoft, and Tencent", "are all racing to build", "the same thing. And game", "developers are worried."],
  s06: ["In this year's industry survey,", "52 percent said generative AI", "is hurting the game industry,", "up from just 18 percent", "two years ago."],
  s07: ["Roblox's own answer: the goal", "is to accelerate creation, not", "to fill the platform with", "AI slop."],
  s08: ["Public testing starts July 28th,", "in New Zealand first. Free", "to build. 16 to publish", "worldwide."],
  s09: ["Anyone can build a game", "now. Whether anyone wants to", "play it is a different", "question."],
};

const MUSIC_SRC = staticFile("audio/music/energetic/tyler-thank-you-instrumental.mp3");

export const RobloxAiBlueprint: React.FC = () => (
  <AbsoluteFill>
    <Audio src={MUSIC_SRC} volume={MUSIC_VOLUME} />

    {/* HOOK + REVEAL — ONE combined Sequence, not two, so the GTA6 hook
        video can visibly shrink and dock into the reveal composition
        instead of a hard scene cut ("that's how we merge both shots" —
        direct feedback). Chapter 1: the GTA6 video plays big, full-frame,
        with the complete headline readable the whole time (not just
        revealed word-by-word via caption) — a scroller can read it, see
        it, and hear it simultaneously. Chapter 2 starts slightly before
        Chapter 1's fade-out completes (HOOK_OVERLAP) for a true crossfade:
        the video shrinks and docks center-frame while the Roblox logo,
        founder photo, and real gameplay clip all grow in around it. */}
    <Sequence from={START.hook} durationInFrames={D.hook}>
      <PaperBackground theme={T} />
      <Audio src={staticFile("audio/roblox-ai-hook/segment00.wav")} volume={VO_VOLUME} />
      <Sequence from={HOOK_T1}><Audio src={vo("segment00")} volume={VO_VOLUME} /></Sequence>
      <Sfx name="whoosh-1" at={HOOK_CH2_START / FPS - 0.05} />
      <Sfx name="camera-click" at={HOOK_CH2_START / FPS + 0.15} />
      <Sfx name="riser" at={HOOK_CH2_START / FPS + 0.45} />
      <Sfx name="whoosh-2" at={HOOK_CH2_START / FPS + 1.05} />
      <Sfx name="pop" at={HOOK_CH2_START / FPS + 2.05} />

      <Chapter from={0} durationInFrames={HOOK_T1} exitFrames={20}>
        <BigHeadline text={"WHY WAIT FOR GTA 6,\nWHEN YOU CAN MAKE\nTHE GTA 6?"} position={{ x: 540, y: 280 }} fontSize={64} delay={f(0.2)} />
        <StickerCutout position={{ x: 540, y: 1180 }} width={820} height={1458} delay={f(0.05)} rotate={-2} seed="hook-video">
          <OffthreadVideo src={staticFile("video/roblox-ai/hook-gta6.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </StickerCutout>
      </Chapter>

      <Chapter from={HOOK_CH2_START} durationInFrames={HOOK_CH2_DURATION}>
        <RectStamp text="JUST ANNOUNCED" position={{ x: 540, y: 210 }} width={340} delay={f(0.2)} rotate={-3} />
        <StickerCutout position={{ x: 800, y: 620 }} width={380} height={676} delay={0} rotate={-2} seed="hook-video-small">
          <OffthreadVideo src={staticFile("video/roblox-ai/hook-gta6.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} trimBefore={f(4)} />
        </StickerCutout>
        <CutoutPhoto src={img("baszucki-cutout.png")} position={{ x: 270, y: 600 }} width={360} delay={f(0.3)} rotate={-3} seed="s00-founder" drift={4} />
        <LogoMark src={img("roblox-logo.png")} position={{ x: 450, y: 400 }} width={150} height={150} delay={f(0.55)} rotate={6} />
        <StickerCutout position={{ x: 540, y: 1210 }} width={860} height={462} delay={f(0.7)} rotate={1} seed="s00-gameplay">
          <OffthreadVideo src={staticFile("video/roblox-ai/gameplay.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} trimBefore={f(8)} />
        </StickerCutout>
      </Chapter>

      <KineticCaption lines={L.s00} startFrame={HOOK_T1} totalDuration={D.hook - HOOK_T1} wordTimings={seg00} {...captionProps} />
    </Sequence>

    {/* S01 — how it works: the prompt + build steps, shown as two real
        app-screenshot crops side by side rather than the original
        landscape 4-panel image (which reads as illegible collage —
        the exact "write tags, split it up" lesson from prior feedback). */}
    <Sequence from={START.s01} durationInFrames={D.s01}>
      <PaperBackground theme={T} />
      <Audio src={vo("segment01")} volume={VO_VOLUME} />
      <Sfx name="whoosh-1" at={0.1} />
      <Sfx name="whoosh-2" at={3.6} />
      <Sfx name="camera-click" at={0.4} />

      <Chapter from={0} durationInFrames={D.s01}>
        <TornLabel text="TYPE WHAT YOU WANT" position={{ x: 280, y: 200 }} color={T.secondary} fontSize={33} delay={f(0.1)} rotate={-2} seed="s01-l1" />
        <DeviceFrame width={430} position={{ x: 280, y: 830 }} delay={f(0.15)}>
          <AppScreenScroll src={img("step1-prompt.png")} naturalWidth={244} naturalHeight={577} scroll={[{ atSeconds: 0, y: 0 }]} />
        </DeviceFrame>
        <ArrowDoodle from={{ x: 500, y: 830 }} to={{ x: 600, y: 830 }} curve={20} delay={f(3.2)} seed="s01-arrow" />
        <TornLabel text="AI BUILDS IT" position={{ x: 800, y: 200 }} color={T.secondary} fontSize={33} delay={f(3.6)} rotate={2} seed="s01-l2" />
        <DeviceFrame width={430} position={{ x: 800, y: 830 }} delay={f(3.7)}>
          <AppScreenScroll src={img("step2-build.png")} naturalWidth={244} naturalHeight={577} scroll={[{ atSeconds: 0, y: 0 }]} />
        </DeviceFrame>
      </Chapter>

      <KineticCaption lines={L.s01} startFrame={0} totalDuration={D.s01} wordTimings={seg01} {...captionProps} />
    </Sequence>

    {/* S02 — gameplay proof: the actual playtest screenshot, then cut to
        real Roblox gameplay B-roll to ground the scale claim. */}
    <Sequence from={START.s02} durationInFrames={D.s02}>
      <PaperBackground theme={T} />
      <Audio src={vo("segment02")} volume={VO_VOLUME} />
      <Sfx name="camera-click" at={0.1} />
      <Sfx name="whoosh-2" at={4.5} />
      <Sfx name="pop" at={4.6} />

      <Chapter from={0} durationInFrames={f(4.6)}>
        <TornLabel text="A REAL, PLAYABLE WORLD" position={{ x: 540, y: 200 }} color={T.secondary} fontSize={33} delay={f(0.1)} rotate={-1} seed="s02-label" />
        <StickerCutout position={{ x: 800, y: 720 }} width={400} height={711} delay={f(0.1)} rotate={2} seed="s02-forest">
          <OffthreadVideo src={staticFile("video/roblox-ai/forest-bg.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </StickerCutout>
        <StickerCutout position={{ x: 300, y: 950 }} width={400} height={948} delay={f(0.2)} rotate={-2} seed="s02-play">
          <Img src={img("step3-play.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </StickerCutout>
      </Chapter>

      <Chapter from={f(4.6)} durationInFrames={D.s02 - f(4.6)} exitFrames={4}>
        <TornLabel text="130M+ PEOPLE PLAY DAILY" position={{ x: 540, y: 220 }} color={T.primary} fontSize={33} delay={0} rotate={1} seed="s02-label2" />
        <StickerCutout position={{ x: 540, y: 900 }} width={960} height={541} delay={3} rotate={1} seed="s02-gameplay">
          <OffthreadVideo src={staticFile("video/roblox-ai/gameplay.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} trimBefore={f(3)} />
        </StickerCutout>
      </Chapter>

      <KineticCaption lines={L.s02} startFrame={0} totalDuration={D.s02} wordTimings={seg02} {...captionProps} />
    </Sequence>

    {/* S03 — foundation: the 2025 Cube model this feature builds on. */}
    <Sequence from={START.s03} durationInFrames={D.s03}>
      <PaperBackground theme={T} />
      <Audio src={vo("segment03")} volume={VO_VOLUME} />
      <Sfx name="whoosh-1" at={0.1} />
      <Sfx name="pop" at={1.9} />
      <Sfx name="camera-click" at={4.2} />

      <KenBurnsDrift zoom={1.05} pan={{ x: -6, y: 6 }} seconds={D.s03 / FPS}>
        <Chapter from={0} durationInFrames={D.s03}>
          <Sparkles size={130} color={T.primary} style={{ position: "absolute", left: 540 - 65, top: 260 }} />
          <RectStamp text="OPEN-SOURCED 2025" position={{ x: 540, y: 520 }} width={360} delay={f(1.2)} rotate={-3} />
          <SerifStamp text="Cube" position={{ x: 460, y: 760 }} fontSize={160} delay={f(1.9)} />
          <LogoMark src={img("roblox-logo.png")} position={{ x: 800, y: 760 }} width={150} height={150} delay={f(2.2)} rotate={5} />
          <TornLabel text="ROBLOX'S OWN 3D FOUNDATION MODEL" position={{ x: 540, y: 920 }} color={T.secondary} fontSize={30} delay={f(2.5)} rotate={-1} seed="s03-sub" />
          <ScribbleCircle position={{ x: 460, y: 760 }} width={420} height={190} delay={f(4.2)} color={T.primary} seed="s03-circ" />
          <ScribbleSfx frame={f(4.2)} />
          <CountUp to={1.5} decimals={1} suffix="M" position={{ x: 540, y: 1250 }} fontSize={110} delay={f(5.0)} label="3D ASSETS IT WAS TRAINED ON" />
        </Chapter>
      </KenBurnsDrift>

      <KineticCaption lines={L.s03} startFrame={0} totalDuration={D.s03} wordTimings={seg03} {...captionProps} />
    </Sequence>

    {/* S04 — founders + company scale. */}
    <Sequence from={START.s04} durationInFrames={D.s04}>
      <PaperBackground theme={T} />
      <Audio src={vo("segment04")} volume={VO_VOLUME} />
      <Sfx name="whoosh-1" at={0.1} />
      <Sfx name="pop" at={3.0} />
      <Sfx name="camera-click" at={5.0} />

      <Chapter from={0} durationInFrames={D.s04}>
        <CutoutPhoto src={img("baszucki-cutout.png")} position={{ x: 540, y: 540 }} width={430} delay={f(0.1)} rotate={-1} seed="s04-photo" />
        <SerifStamp text="David Baszucki" position={{ x: 540, y: 900 }} fontSize={64} delay={f(0.4)} />
        <TornLabel text="CO-FOUNDER & CEO, ROBLOX" position={{ x: 540, y: 990 }} color={T.secondary} fontSize={29} delay={f(0.9)} rotate={-1} seed="s04-role" />
        <TornLabel text="FOUNDED 2004 WITH ERIK CASSEL" position={{ x: 540, y: 1080 }} color={T.secondary} fontSize={27} delay={f(1.3)} rotate={1} seed="s04-founded" />
        <DollarSign size={80} color={T.primary} style={{ position: "absolute", left: 300 - 40, top: 1280 }} />
        <CountUp to={5} prefix="$" suffix="B" position={{ x: 620, y: 1350 }} fontSize={125} delay={f(3.0)} label="2025 REVENUE" />
      </Chapter>

      <KineticCaption lines={L.s04} startFrame={0} totalDuration={D.s04} wordTimings={seg04} {...captionProps} />
    </Sequence>

    {/* S05 — competitor landscape. */}
    <Sequence from={START.s05} durationInFrames={D.s05}>
      <PaperBackground theme={T} />
      <Audio src={vo("segment05")} volume={VO_VOLUME} />
      <Sfx name="whoosh-1" at={0.1} />
      <Sfx name="whoosh-2" at={1.2} />
      <Sfx name="pop" at={2.6} />

      <KenBurnsDrift zoom={1.05} pan={{ x: 0, y: -6 }} seconds={D.s05 / FPS}>
        <Chapter from={0} durationInFrames={D.s05}>
          <TornLabel text="THE SAME RACE, EVERYWHERE" position={{ x: 540, y: 340 }} color={T.secondary} fontSize={31} delay={f(0.1)} rotate={-1} seed="s05-label" />
          <LogoMark src={img("google-logo.svg")} position={{ x: 300, y: 680 }} width={250} height={250} delay={f(0.9)} rotate={-3} />
          <LogoMark src={img("microsoft-logo.svg")} position={{ x: 780, y: 680 }} width={250} height={250} delay={f(1.2)} rotate={3} />
          <LogoMark src={img("tencent-logo.svg")} position={{ x: 540, y: 1040 }} width={290} height={290} delay={f(1.5)} rotate={-2} />
          <RectStamp text="RACING TO SHIP THE SAME TOOL" position={{ x: 540, y: 1380 }} width={440} delay={f(2.6)} rotate={-2} />
        </Chapter>
      </KenBurnsDrift>

      <KineticCaption lines={L.s05} startFrame={0} totalDuration={D.s05} wordTimings={seg05} {...captionProps} />
    </Sequence>

    {/* S06 — stakes: the GDC 2026 survey stat, framed as concern growth. */}
    <Sequence from={START.s06} durationInFrames={D.s06}>
      <PaperBackground theme={T} />
      <Audio src={vo("segment06")} volume={VO_VOLUME} />
      <Sfx name="riser" at={0.1} />
      <Sfx name="fah-shock" at={4.8} />

      <Chapter from={0} durationInFrames={D.s06}>
        <AlertTriangle size={120} color={T.primary} style={{ position: "absolute", left: 540 - 60, top: 220 }} />
        <TornLabel text="GDC 2026 STATE OF THE GAME INDUSTRY" position={{ x: 540, y: 400 }} color={T.secondary} fontSize={30} delay={f(0.3)} rotate={-1} seed="s06-label" />
        <DualBarChart
          rows={[{ label: "\"Generative AI is hurting the industry\"", baseline: 18, ai: 52, unit: "%" }]}
          baselineLabel="2 YEARS AGO"
          aiLabel="TODAY"
          position={{ x: 540, y: 990 }}
          width={960}
          rowHeight={360}
          delay={f(1.4)}
          seed="s06-chart"
        />
        <TornLabel text="2,300+ DEVELOPERS SURVEYED" position={{ x: 540, y: 1500 }} color={T.secondary} fontSize={29} delay={f(5.2)} rotate={1} seed="s06-survey" />
      </Chapter>

      <KineticCaption lines={L.s06} startFrame={0} totalDuration={D.s06} wordTimings={seg06} {...captionProps} />
    </Sequence>

    {/* S07 — Roblox's own rebuttal quote. */}
    <Sequence from={START.s07} durationInFrames={D.s07}>
      <PaperBackground theme={T} />
      <Audio src={vo("segment07")} volume={VO_VOLUME} />
      <Sfx name="whoosh-1" at={0.1} />
      <Sfx name="pop" at={1.0} />

      <Chapter from={0} durationInFrames={D.s07}>
        <SerifStamp text={"“The goal is to\naccelerate creation —\nnot AI slop.”"} position={{ x: 540, y: 860 }} delay={f(0.3)} fontSize={64} color={T.secondary} />
        <HighlightSwipe position={{ x: 540, y: 1080 }} width={620} height={56} delay={f(0.3) + 18} seed="s07-hl" />
        <Attribution text="— Roblox" position={{ x: 540, y: 1170 }} delay={f(1.0)} />
      </Chapter>

      <KineticCaption lines={L.s07} startFrame={0} totalDuration={D.s07} wordTimings={seg07} {...captionProps} />
    </Sequence>

    {/* S08 — availability + share screenshot. */}
    <Sequence from={START.s08} durationInFrames={D.s08}>
      <PaperBackground theme={T} />
      <Audio src={vo("segment08")} volume={VO_VOLUME} />
      <Sfx name="whoosh-1" at={0.1} />
      <Sfx name="pop" at={1.0} />
      <Sfx name="camera-click" at={4.5} />

      <Chapter from={0} durationInFrames={D.s08}>
        <StickerCutout position={{ x: 540, y: 760 }} width={360} height={853} delay={f(0.15)} rotate={1} seed="s08-share">
          <Img src={img("step4-share.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </StickerCutout>
        <RectStamp text="ALPHA: JULY 28" position={{ x: 540, y: 1310 }} width={320} delay={f(0.4)} rotate={-3} />
        <TornLabel text="NEW ZEALAND FIRST · FREE TO BUILD · 16+ TO PUBLISH" position={{ x: 540, y: 1440 }} color={T.secondary} fontSize={26} delay={f(1.0)} rotate={-1} seed="s08-detail" />
      </Chapter>

      <KineticCaption lines={L.s08} startFrame={0} totalDuration={D.s08} wordTimings={seg08} {...captionProps} />
    </Sequence>

    {/* S09 — closing: the channel's own editorial thought. */}
    <Sequence from={START.s09} durationInFrames={D.s09}>
      <PaperBackground theme={T} />
      <Audio src={vo("segment09")} volume={VO_VOLUME} />

      <Chapter from={0} durationInFrames={D.s09}>
        <Gamepad2 size={100} color={T.primary} style={{ position: "absolute", left: 540 - 50, top: 640 }} />
        <SerifStamp text={"Anyone can build a game.\nWill anyone play it?"} position={{ x: 540, y: 920 }} fontSize={54} delay={f(0.1)} burst />
      </Chapter>

      <KineticCaption lines={L.s09} startFrame={0} totalDuration={D.s09} wordTimings={seg09} {...captionProps} />
    </Sequence>

    {/* S10 — OUTRO (shared brand outro — same pattern as every other video
        in this pipeline, not custom per-video copy). */}
    <Sequence from={START.s10} durationInFrames={D.s10}>
      <PaperBackground theme={T} />
      <PageCurl color={T.surfaceAlt} direction="right" />
      <TornDivider y={130} delay={0} seed="s10-div" color="#d3c6ab" />
      <KenBurnsDrift zoom={1.055} pan={{ x: 0, y: -8 }} seconds={6.2}>
        <StickerCutout position={{ x: 540, y: 400 }} width={210} height={210} delay={3} rotate={-2} seed="s10-logo">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a0a0a", padding: 22 }}>
            <Img src={staticFile("brands/brand-asset-1/logo-mark.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        </StickerCutout>
        <TapeStrip position={{ x: 445, y: 305 }} delay={8} rotate={-38} />
        <SerifStamp text={"Stay ahead\nof the curve"} position={{ x: 540, y: 700 }} delay={f(0.7)} fontSize={92} />
        <HighlightSwipe position={{ x: 540, y: 762 }} width={480} height={62} delay={f(1.5)} seed="s10-hl" />
        <TornLabel text="The Missing Context" position={{ x: 540, y: 940 }} delay={f(1.9)} color={T.primary} fontSize={42} seed="s10-name" rotate={-1.5} />
        <StickerCutout position={{ x: 320, y: 1240 }} width={190} height={190} delay={f(2.6)} rotate={-4} seed="s10-like">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6" }}>
            <Heart size={110} color={T.primary} fill={T.primary} strokeWidth={1} />
          </div>
        </StickerCutout>
        <TornLabel text="Like" position={{ x: 320, y: 1390 }} delay={f(3.0)} fontSize={30} seed="s10-like-label" rotate={2} />
        <StickerCutout position={{ x: 760, y: 1240 }} width={190} height={190} delay={f(3.2)} rotate={3} seed="s10-follow">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6" }}>
            <UserPlus size={104} color={T.secondary} strokeWidth={1.8} />
          </div>
        </StickerCutout>
        <TornLabel text="Follow" position={{ x: 760, y: 1390 }} delay={f(3.6)} color={T.secondary} fontSize={30} seed="s10-follow-label" rotate={-2} />
        <ScribbleCircle position={{ x: 760, y: 1240 }} width={260} height={250} delay={f(4.2)} seed="s10-circ" />
        <ScribbleSfx frame={f(4.2)} />
        <ArrowDoodle from={{ x: 560, y: 1050 }} to={{ x: 660, y: 1160 }} curve={40} delay={f(4.6)} seed="s10-arrow" />
      </KenBurnsDrift>
    </Sequence>
  </AbsoluteFill>
);

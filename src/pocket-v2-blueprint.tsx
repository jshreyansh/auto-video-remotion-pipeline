/**
 * Meta's Pocket v2 — "The Silent Launch". Full re-cut per Fable's creative
 * brief: the story IS the silence, so the edit uses redaction/stamp/tally
 * visual language instead of generic infographic diagrams. Fast-cut
 * grammar: hard cuts by default, 2-frame orange flash as section divider,
 * frame-shake reserved for impact moments, zero gradients (Cinematic
 * brand: flat #ff4000 / white / black).
 */

import "react";
import { Audio, OffthreadVideo, Sequence, staticFile, AbsoluteFill } from "remotion";
import { KineticCaption } from "./components/kinetic-captions";
import { Counter, Outro } from "./components/modcontv2";
import { CINEMATIC_THEME, CinematicPhotoCard } from "./components/cinematic";
import { ElevatedImage } from "./components/media";
import {
  StampFlash, RedactedReveal, TallyBoard, DateStamp, PromptToGame,
  PhoneFeedMock, AcquisitionSlam, NotificationPop,
} from "./components/editfx";
import seg00 from "../public/audio/pocket-v2/segment00.json";
import seg01 from "../public/audio/pocket-v2/segment01.json";
import seg02 from "../public/audio/pocket-v2/segment02.json";
import seg03 from "../public/audio/pocket-v2/segment03.json";
import seg04 from "../public/audio/pocket-v2/segment04.json";
import seg05 from "../public/audio/pocket-v2/segment05.json";
import seg06 from "../public/audio/pocket-v2/segment06.json";
import seg07 from "../public/audio/pocket-v2/segment07.json";

const T = CINEMATIC_THEME;
const VO_VOLUME = 10 ** (-6 / 20);
const MUSIC_VOLUME = 10 ** (-20 / 20);
const vo = (segment: string) => staticFile(`audio/pocket-v2/${segment}.wav`);
const img = (name: string) => staticFile(`images/pocket-story/${name}`);
const clip = (name: string) => staticFile(`video/pocket/${name}`);
const f = (seconds: number) => Math.round(seconds * 30);

// Uniform caption look — one size, one position, everywhere. Segment-by-
// segment overrides here were the source of the "small/inconsistent
// subtitle" feedback; this is now the single knob.
const CAP_SIZE = 36;
const CAP_MAXW = 920;
const CAP_POS = { x: 540, y: 1650 };

// wordTimings are absolute-to-segment seconds; re-baseline a slice when it's
// used inside a nested Sequence that itself starts partway through the segment.
const shiftTimings = (words: { word: string; start: number; end: number }[], offsetSeconds: number) =>
  words.map((w) => ({ ...w, start: w.start - offsetSeconds, end: w.end - offsetSeconds }));

// No dedicated "DarkBg" filler component — the root AbsoluteFill is already
// solid black, and a nested opaque background here would sit in front of
// (and blot out) any caption whose Sequence started earlier in the JSX tree.
// That silent-occlusion bug is exactly why captions used to vanish mid-line.
const Scrim = () => (
  <AbsoluteFill style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0) 55%, rgba(0,0,0,0.85) 100%)" }} />
);

const D = {
  s00: 130, s01: 210, s02: 195, s03: 360, s04: 400, s05: 300, s06: 125, s07: 125, outro: 160,
} as const;

let cursor = 0;
const START: Record<string, number> = {};
for (const [k, v] of Object.entries(D)) {
  START[k] = cursor;
  cursor += v;
}
export const DURATION = cursor;
export const FPS = 30;

export const PocketV2Blueprint: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <Audio src={staticFile("audio/music/tech/investigations.mp3")} volume={MUSIC_VOLUME} />

    {/* SEG 00 — HOOK: shipped / told no one. Real b-roll base layer (person
        on their phone) instead of flat black — grounds the opener in
        something real before the graphic language takes over. */}
    <Sequence from={START.s00} durationInFrames={D.s00}>
      <OffthreadVideo src={clip("hook.mp4")} style={{ filter: "brightness(0.55)" }} />
      <Scrim />
      <Audio src={vo("segment00")} volume={VO_VOLUME} />
      <ElevatedImage src={img("meta-logo.png")} width={72} height={72} position={{ x: 150, y: 180 }} delay={0} />
      <KineticCaption lines={["Meta just shipped a brand new app,", "and told absolutely no one."]} startFrame={0} totalDuration={D.s00} wordTimings={seg00} position={CAP_POS} fontSize={CAP_SIZE} maxWidth={CAP_MAXW} theme={T} flat />
    </Sequence>
    <Sequence from={START.s00 + f(0.46)} durationInFrames={f(1.97) - f(0.46)}>
      <StampFlash text="SHIPPED" mode="chip" delay={0} durationInFrames={f(1.97) - f(0.46)} theme={T} />
    </Sequence>
    <Sequence from={START.s00 + f(1.97)} durationInFrames={D.s00 - f(1.97)}>
      <AbsoluteFill style={{ backgroundColor: "rgba(0,0,0,0.35)" }} />
      <RedactedReveal text="TOLD ABSOLUTELY NO ONE" mode="censor" position={{ x: 540, y: 500 }} fontSize={40} delay={0} theme={T} />
    </Sequence>

    {/* SEG 01 — REVEAL: Pocket / date / stores / zero press */}
    <Sequence from={START.s01} durationInFrames={D.s01}>
      <Audio src={vo("segment01")} volume={VO_VOLUME} />
      <KineticCaption lines={["It's called Pocket. Live June 29th,", "App Store, Google Play.", "Zero announcement. Zero press."]} startFrame={0} totalDuration={D.s01} wordTimings={seg01} position={CAP_POS} fontSize={CAP_SIZE} maxWidth={CAP_MAXW} theme={T} flat />
    </Sequence>
    <Sequence from={START.s01 + f(0.63)} durationInFrames={f(1.53) - f(0.63)}>
      <StampFlash text="POCKET" mode="chip" delay={0} durationInFrames={f(1.53) - f(0.63)} theme={T} />
    </Sequence>
    <Sequence from={START.s01 + f(1.53)} durationInFrames={f(2.97) - f(1.53)}>
      <DateStamp text="JUN 29 2026 · LIVE" position={{ x: 540, y: 500 }} delay={0} theme={T} />
    </Sequence>
    {/* Both badges land in the same shot, staggered, instead of a hard swap
        — reads as "available on both" rather than two disconnected cuts. */}
    <Sequence from={START.s01 + f(2.97)} durationInFrames={f(4.53) - f(2.97)}>
      <ElevatedImage src={img("appstore-badge.svg")} width={200} height={64} background="#000" position={{ x: 410, y: 500 }} delay={0} />
      <ElevatedImage src={img("googleplay-badge.svg")} width={220} height={64} background="#000" position={{ x: 690, y: 500 }} delay={f(3.6) - f(2.97)} />
    </Sequence>
    <Sequence from={START.s01 + f(4.53)} durationInFrames={f(5.69) - f(4.53)}>
      <StampFlash text="0 ANNOUNCEMENTS" invert mode="chip" delay={0} durationInFrames={f(5.69) - f(4.53)} theme={T} />
    </Sequence>
    <Sequence from={START.s01 + f(5.69)} durationInFrames={D.s01 - f(5.69)}>
      <StampFlash text="0 PRESS" mode="chip" delay={0} durationInFrames={D.s01 - f(5.69)} theme={T} />
    </Sequence>

    {/* SEG 02 — DISCOVERY: 3 days / reverse engineer / found */}
    <Sequence from={START.s02} durationInFrames={D.s02}>
      <Audio src={vo("segment02")} volume={VO_VOLUME} />
      <Counter from={1} to={3} suffix=" DAYS" position={{ x: 540, y: 500 }} fontSize={56} color={T.primary} delay={f(0.28)} theme={T} />
      <KineticCaption lines={["It took three days for anyone", "to even notice.", "A reverse engineer, Alessandro Paluzzi, found it."]} startFrame={0} totalDuration={D.s02} wordTimings={seg02} position={CAP_POS} fontSize={CAP_SIZE} maxWidth={CAP_MAXW} theme={T} flat />
    </Sequence>
    <Sequence from={START.s02 + f(2.69)} durationInFrames={f(4.16) - f(2.69)}>
      <NotificationPop title="Unannounced Meta app detected" body="tap to investigate" position={{ x: 540, y: 420 }} delay={0} holdFrames={f(4.16) - f(2.69) - 12} theme={T} />
    </Sequence>
    <Sequence from={START.s02 + f(5.29)} durationInFrames={D.s02 - f(5.29)}>
      <StampFlash text="FOUND IT." mode="chip" delay={0} durationInFrames={D.s02 - f(5.29)} theme={T} />
    </Sequence>

    {/* SEG 03 — PRODUCT: prompt / gizmo / no code / feed */}
    <Sequence from={START.s03} durationInFrames={D.s03}>
      <Audio src={vo("segment03")} volume={VO_VOLUME} />
      <PromptToGame prompt="a puzzle where you sort colors..." position={{ x: 540, y: 470 }} typeDelay={f(1.53)} collapseDelay={f(4.11)} theme={T} />
      <KineticCaption
        lines={[
          "Here's what it does. Type a prompt,",
          "and Pocket builds you a playable mini game.",
          "They call them gizmos. No code.",
          "Then it drops into a scrollable feed for anyone to play.",
        ]}
        startFrame={0}
        totalDuration={D.s03}
        wordTimings={seg03}
        position={CAP_POS}
        fontSize={CAP_SIZE}
        maxWidth={CAP_MAXW}
        theme={T}
        flat
      />
    </Sequence>
    <Sequence from={START.s03 + f(6.18)} durationInFrames={f(7.01) - f(6.18)}>
      <StampFlash text="“GIZMOS”" mode="chip" delay={0} durationInFrames={f(7.01) - f(6.18)} theme={T} />
    </Sequence>
    <Sequence from={START.s03 + f(7.01)} durationInFrames={f(8.68) - f(7.01)}>
      <StampFlash text="NO CODE" invert mode="chip" delay={0} durationInFrames={f(8.68) - f(7.01)} theme={T} />
    </Sequence>
    <Sequence from={START.s03 + f(8.68)} durationInFrames={D.s03 - f(8.68)}>
      <PhoneFeedMock tiles={["GIZMO", "GIZMO", "GIZMO"]} position={{ x: 540, y: 500 }} delay={0} theme={T} />
    </Sequence>

    {/* SEG 04 — TWIST: acquisition / stats / rebuilt */}
    <Sequence from={START.s04} durationInFrames={D.s04}>
      <Audio src={vo("segment04")} volume={VO_VOLUME} />
      <KineticCaption
        lines={[
          "But Meta didn't build this from scratch.",
          "Earlier this year they quietly bought an app",
          "called Gizmo, made by ex Snapchat engineers.",
          "635,000 installs. 98% positive.",
          "Pocket is that app, rebuilt inside Meta.",
        ]}
        startFrame={0}
        totalDuration={D.s04}
        wordTimings={seg04}
        position={CAP_POS}
        fontSize={CAP_SIZE}
        maxWidth={CAP_MAXW}
        theme={T}
        flat
      />
    </Sequence>
    {/* Deliberate full-bleed divider — marks the pivot into the twist. One
        of only two true full-screen takeovers left in the edit. */}
    <Sequence from={START.s04} durationInFrames={16}>
      <StampFlash text="PLOT TWIST" mode="full" delay={0} durationInFrames={16} theme={T} />
    </Sequence>
    <Sequence from={START.s04 + f(2.9)} durationInFrames={f(6.39) - f(2.9)}>
      <AcquisitionSlam leftSrc={img("gizmo-mark.svg")} rightSrc={img("meta-logo.png")} caption="Gizmo -> Meta" position={{ x: 540, y: 480 }} delay={0} theme={T} />
    </Sequence>
    <Sequence from={START.s04 + f(6.39)} durationInFrames={f(8.52) - f(6.39)}>
      <Counter from={0} to={635000} label="LIFETIME INSTALLS" position={{ x: 540, y: 500 }} fontSize={54} color={T.primary} delay={0} theme={T} />
    </Sequence>
    <Sequence from={START.s04 + f(8.52)} durationInFrames={f(10.47) - f(8.52)}>
      <Counter from={0} to={98} suffix="%" label="POSITIVE SENTIMENT" position={{ x: 540, y: 500 }} fontSize={54} color={T.primary} delay={0} theme={T} />
    </Sequence>
    <Sequence from={START.s04 + f(10.47)} durationInFrames={D.s04 - f(10.47)}>
      <StampFlash text="REBUILT." invert mode="chip" delay={0} durationInFrames={D.s04 - f(10.47)} theme={T} />
    </Sequence>

    {/* SEG 05 — PATTERN: fourth app / tally */}
    <Sequence from={START.s05} durationInFrames={D.s05}>
      <Audio src={vo("segment05")} volume={VO_VOLUME} />
      <KineticCaption
        lines={["And here's the real story.", "This is the fourth AI app Meta has launched", "in total silence."]}
        startFrame={0}
        totalDuration={f(4.76)}
        wordTimings={seg05.slice(0, 17)}
        position={CAP_POS}
        fontSize={CAP_SIZE}
        maxWidth={CAP_MAXW}
        theme={T}
        flat
      />
    </Sequence>
    <Sequence from={START.s05 + f(1.9)} durationInFrames={26}>
      <StampFlash text="4TH" mode="chip" delay={0} durationInFrames={26} theme={T} />
    </Sequence>
    <Sequence from={START.s05 + f(4.76)} durationInFrames={D.s05 - f(4.76)}>
      <TallyBoard
        slots={[
          { label: "META AI", delay: 0 },
          { label: "VIBES", delay: f(6.32) - f(4.76) },
          { label: "EDITS", delay: f(7.34) - f(4.76) },
          { label: "POCKET", delay: f(8.27) - f(4.76), emphasize: true },
        ]}
        position={{ x: 540, y: 500 }}
        theme={T}
      />
      <KineticCaption lines={["Meta AI. Vibes. Edits.", "Now Pocket."]} startFrame={0} totalDuration={D.s05 - f(4.76)} wordTimings={shiftTimings(seg05.slice(17), 4.76)} position={CAP_POS} fontSize={CAP_SIZE} maxWidth={CAP_MAXW} theme={T} flat />
    </Sequence>

    {/* SEG 06 — BUTTON: launch quiet / grow quiet / say nothing. No caption
        track here, so full-bleed takeovers cost nothing — this is the
        thesis statement, the one place the edit should hit hardest. Second
        (and last) deliberate full-bleed use in the whole video. */}
    <Sequence from={START.s06} durationInFrames={D.s06}>
      <Audio src={vo("segment06")} volume={VO_VOLUME} />
    </Sequence>
    <Sequence from={START.s06 + f(0.02)} durationInFrames={f(1.6) - f(0.02)}>
      <StampFlash text="LAUNCH QUIET." mode="full" delay={0} durationInFrames={f(1.6) - f(0.02)} theme={T} />
    </Sequence>
    <Sequence from={START.s06 + f(1.6)} durationInFrames={f(2.88) - f(1.6)}>
      <StampFlash text="GROW QUIET." invert mode="full" delay={0} durationInFrames={f(2.88) - f(1.6)} theme={T} />
    </Sequence>
    <Sequence from={START.s06 + f(2.88)} durationInFrames={D.s06 - f(2.88)}>
      <StampFlash text="SAY NOTHING." mode="full" delay={0} durationInFrames={D.s06 - f(2.88)} theme={T} />
    </Sequence>

    {/* SEG 07 — OUTRO LINE: Zuckerberg photo, redaction wipe */}
    <Sequence from={START.s07} durationInFrames={D.s07}>
      <Audio src={vo("segment07")} volume={VO_VOLUME} />
      <CinematicPhotoCard src={img("zuckerberg.jpg")} name="Mark Zuckerberg" title="Founder & CEO, Meta" width={620} height={460} position={{ x: 540, y: 560 }} delay={0} theme={T} />
      <Scrim />
      <KineticCaption lines={["Meta isn't announcing its AI strategy.", "It's smuggling it."]} startFrame={0} totalDuration={D.s07} wordTimings={seg07} position={CAP_POS} fontSize={CAP_SIZE} maxWidth={CAP_MAXW} theme={T} flat />
    </Sequence>

    {/* OUTRO */}
    <Sequence from={START.outro} durationInFrames={D.outro}>
      <Outro takeaway="Ship silent. Scale loud." cta="Follow for the next one" duration={D.outro} theme={T} />
    </Sequence>
  </AbsoluteFill>
);

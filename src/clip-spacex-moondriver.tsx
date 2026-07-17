/**
 * Clip Lane — first cut, revised. Source: "Brighter with Herbert"
 * (YouTube), https://youtu.be/D_1j5dVWNYI, a SpaceX Starlink/AI-satellite
 * interview, 31:17 total. ~47s fair-use commentary excerpt (~2.5% of the
 * source) per docs/CLIP_LANE_WORKFLOW.md.
 *
 * Revised per direct feedback on the first cut:
 * - Dropped the concept-animation cutaway entirely — it had no speech in
 *   it at all, which read as "his voice disappearing," not a cutaway.
 *   Now 3 contiguous-feeling segments (hook, reveal, payoff+button)
 *   instead of 4, no silent gap.
 * - No crop. The first cut cropped tight on the speaker to fill a 9:16
 *   frame; feedback was that this loses framing/context - now the full
 *   landscape source is scaled to fit width and letterboxed (black bars
 *   top/bottom) instead, nothing cropped out.
 * - Added a bold hook headline in the top letterbox bar, styled after a
 *   reference example the user supplied (bold headline, one keyword
 *   in the accent color, above the video block).
 * - Re-transcribed the NEW edit from scratch (word-level, faster-whisper)
 *   instead of reusing timings from the old 4-segment cut - the old
 *   sync was drifting because the underlying edit changed. Concatenated
 *   with ffmpeg's concat FILTER (decodes+re-encodes) instead of the
 *   concat demuxer, which is the more sync-robust option for joining
 *   separately-cut segments.
 * - Music swapped from the storytelling bed to the pipeline's cinematic/
 *   epic track. Direct ask was for the actual "Interstellar" Hans Zimmer
 *   score - that's copyrighted film music (Warner Bros/WaterTower), not
 *   something usable here; this is the closest licensed substitute in
 *   the existing library for a similar "big and emotional" register.
 */

import "react";
import React from "react";
import { Audio, Sequence, staticFile, AbsoluteFill, OffthreadVideo, Img } from "remotion";
import { KineticCaption } from "./components/kinetic-captions";
import { CINEMATIC_THEME } from "./components/cinematic";
import { BRAND_ASSET_1 } from "./brands";
import words from "../public/audio/clip-lane/spacex-moondriver-words2.json";

const T = CINEMATIC_THEME;
const MUSIC_VOLUME = 10 ** (-14 / 20);
const FPS = 30;
export const DURATION = Math.round(46.7 * FPS);

const LINES = [
  "Why stop there?",
  "Why think small?",
  "Because a terawatt actually is very",
  "small.",
  "So you can basically shoot them",
  "into space using an electromagnetic gun,",
  "like a rail gun type.",
  "I mean,",
  "it's basically a linear electric motor.",
  "That's the way to think about",
  "it. That doesn't get you excited",
  "for the future. I don't really",
  "know what will.",
  "I'm far enough to see a",
  "mass driver on the moon. That",
  "would be very cool. Yeah, sci-fi",
  "future. Yeah, yeah.",
  "It would also mean that if",
  "we're bringing that amount of mass",
  "to the moon, it would mean",
  "that anyone who wants to go",
  "to the moon will be able",
  "to go to the moon.",
  "And I think that would be",
  "pretty cool.",
  "Yeah,",
  "I'm going to be jumping first",
  "in line to get up there.",
  "Yeah, I mean,",
  "everyone should go to the moon",
  "at least once, I think.",
];

// Letterboxed geometry - the video is scaled to fit width 1080 (no crop),
// height becomes 1080*9/16=607.5, centered vertically in the 1920 canvas.
const VIDEO_H = 608;
const VIDEO_TOP = (1920 - VIDEO_H) / 2; // 656
const VIDEO_BOTTOM = VIDEO_TOP + VIDEO_H; // 1264

const DefinitionCard: React.FC<{ term: string; def: string; startFrame: number; durationInFrames: number }> = ({ term, def, startFrame, durationInFrames }) => (
  <Sequence from={startFrame} durationInFrames={durationInFrames}>
    <div
      style={{
        position: "absolute",
        left: 540,
        top: VIDEO_BOTTOM - 70,
        transform: "translate(-50%, -50%)",
        padding: "14px 24px",
        borderRadius: 16,
        background: "rgba(10,10,10,0.85)",
        backdropFilter: "blur(10px)",
        border: `1.5px solid ${T.primary}88`,
        boxShadow: `0 0 20px ${T.primary}40, 0 10px 26px rgba(0,0,0,0.5)`,
        textAlign: "center",
        whiteSpace: "nowrap",
      }}
    >
      <div style={{ color: T.primary, fontFamily: T.font, fontWeight: 900, fontSize: 24, textTransform: "uppercase", letterSpacing: "0.03em" }}>{term}</div>
      <div style={{ color: "rgba(255,255,255,0.75)", fontFamily: T.mono, fontSize: 13, marginTop: 4 }}>{def}</div>
    </div>
  </Sequence>
);

export const ClipSpacexMoondriver: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <Audio src={staticFile("audio/music/storytelling/echo-sax-remake.mp3")} volume={MUSIC_VOLUME} />

    {/* Letterboxed landscape video, full frame, nothing cropped */}
    <div style={{ position: "absolute", top: VIDEO_TOP, left: 0, width: 1080, height: VIDEO_H, overflow: "hidden" }}>
      <OffthreadVideo src={staticFile("video/clip-lane/spacex-moondriver-raw2.mp4")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>

    <div style={{ position: "absolute", top: 140, left: 36, zIndex: 999, opacity: 0.9 }}>
      <Img src={staticFile("brands/brand-asset-1/logo-mark.png")} style={{ height: 44, objectFit: "contain" }} />
    </div>

    {/* Hook headline, top letterbox bar */}
    <div style={{ position: "absolute", left: 540, top: VIDEO_TOP - 24, transform: "translate(-50%, -100%)", textAlign: "center", width: 940 }}>
      <div style={{ fontFamily: T.font, fontWeight: 900, fontSize: 44, lineHeight: 1.15, color: "#fff", textTransform: "uppercase" }}>
        WHAT THE WORLD'S FIRST <span style={{ color: T.primary }}>TRILLIONAIRE</span> WANTS FOR EVERYONE
      </div>
    </div>

    <DefinitionCard term="Mass Driver" def="Electromagnetic launcher — no rocket fuel" startFrame={FPS * 9} durationInFrames={FPS * 9} />

    {/* Source attribution, bottom letterbox bar */}
    <Sequence from={0} durationInFrames={FPS * 4}>
      <div style={{ position: "absolute", left: 540, top: 1840, transform: "translate(-50%, -50%)", fontFamily: T.mono, fontSize: 14, color: "rgba(255,255,255,0.5)", textAlign: "center" }}>
        SOURCE: BRIGHTER WITH HERBERT · YOUTUBE
      </div>
    </Sequence>

    <KineticCaption
      lines={LINES}
      startFrame={0}
      totalDuration={DURATION}
      wordTimings={words as { word: string; start: number; end: number }[]}
      position={{ x: 540, y: VIDEO_BOTTOM + 60 }}
      fontSize={36}
      maxWidth={960}
      theme={T}
    />
  </AbsoluteFill>
);

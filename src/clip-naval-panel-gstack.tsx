/**
 * Naval Podcast panel clip-lane batch. Source: "Riding AGI, AI Anxiety,
 * Who Funded COVID, Defending Taiwan, and California Empire" (Naval
 * Podcast, panel w/ Garry Tan, Daniel Francis, Farbood Nivi),
 * https://youtu.be/6m-ZZBCiiEE. ~34.6s fair-use commentary excerpt.
 *
 * First clip-lane video to use the new `speaker` prop (see
 * src/components/speaker-tag.tsx) - a name/title/company tag shown once
 * at the start, per user request 2026-07-11. Speaker identity confirmed
 * by cross-referencing the video's own visual framing (solo cutaway shot
 * matches Garry Tan's glasses/goatee/tan-blazer appearance established at
 * his on-camera introduction earlier in the video), not just voice/content.
 *
 * Note: fixed whisper mis-hears at display-text level only (word
 * count/timing untouched): "Cloud Code" -> "Claude Code", "OpenCloud" ->
 * "OpenClaw" (both instances), "20 minutes" -> "24 hours".
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/naval-panel-gstack-words.json";

export const FPS = 30;
export const DURATION = Math.round(34.6 * FPS);

const LINES = [
  "I basically slept three hours a",
  "night for four months, and then",
  "somehow went from not coding at",
  "all to basically teaching people how",
  "to do it and making one",
  "of the top 100 open source",
  "packages for how people vibe code",
  "called GStack. That is very, very",
  "weird. Now at some point, I",
  "met Pedro from Brex, and then",
  "after that, I basically converted from",
  "Claude Code like Cult to OpenClaw",
  "Cult within like 24 hours.",
];

export const ClipNavalPanelGstack: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/naval-panel-gstack.mp4")}
    headline={
      <>
        HE SLEPT <span style={{ color: "#ff5a1f" }}>3 HOURS A NIGHT FOR 4 MONTHS</span> TO LEARN TO CODE
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[{ name: "Garry Tan", role: "CEO", company: "Y Combinator", showAtSeconds: 0.3 }]}
    sourceLabel="SOURCE: NAVAL PODCAST · YOUTUBE"
  />
);

/**
 * Clip-lane batch, 2026-07-21. Source: "Joe Rogan Experience #2527 -
 * MrBeast", https://youtu.be/rTKu9wxEFFo (excerpt ~147:11-147:26). ~15.1s
 * fair-use commentary excerpt with definition-card commentary layer.
 * Per user direction this batch skips the standard outro CTA narration/
 * chips (endCardOnly) — just the gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/mrbeast-850m-viewers-words.json";

export const FPS = 30;
export const DURATION = Math.round(15.1 * FPS);

const LINES = [
  "uh in the last 90 days on",
  "just just our main channel, it's like",
  "around 850 million unique people have watched",
  "a video in the last quarter. That's",
  "so crazy. Yeah. So, we're doing around",
  "four billion views a month. Uh 850",
  "million people is so crazy.",
];

export const ClipMrbeast850mViewers: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/mrbeast-850m-viewers.mp4")}
    headline={
      <>
        850 MILLION PEOPLE WATCHED MRBEAST <span style={{ color: "#ff5a1f" }}>IN 90 DAYS</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "MrBeast (Jimmy Donaldson)", role: "YouTuber & Entrepreneur", company: "Beast Industries", showAtSeconds: 0.3 },
    ]}
    definitionCard={{ term: "850,000,000", def: "Unique viewers on MrBeast's main channel in the last 90 days alone", startSeconds: 1, durationSeconds: 9 }}
    sourceLabel="SOURCE: THE JOE ROGAN EXPERIENCE #2527 · YOUTUBE"
    endCardOnly
  />
);

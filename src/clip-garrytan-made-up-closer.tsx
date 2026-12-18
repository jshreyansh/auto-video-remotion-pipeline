/**
 * Clip-lane batch, 2026-08-07. Source: Y Combinator "Startup School 2026",
 * Garry Tan keynote "Personal AGI Is How You Stay Under Your Own Power",
 * https://youtu.be/eRrc1pUY5oU (excerpt ~40:22-40:54). Fair-use commentary
 * excerpt. Per current batch convention this skips the standard outro CTA
 * narration/chips (endCardOnly) - just the gradient + end-card text, no
 * voiceover. No definitionCard on this batch (user direction).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/garrytan-made-up-closer-words.json";

export const FPS = 30;
export const DURATION = 939;

const LINES = [
  "It's all made up, but you get to make it",
  "up. Every institution in the world, including the one that",
  "read a curse over a 23-year-old in 1656, was made",
  "up by people no smarter than you. The difference between",
  "you and every generation of founders before you is that",
  "they had to recruit dozens of believers before they could",
  "build anything at all. You need a laptop and a",
  "few years of your own history you're already sitting on.",
];

export const ClipGarrytanMadeUpCloser: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/garrytan-made-up-closer.mp4")}
    headline={
      <>
        GARRY TAN:{" "}
        <span style={{ color: "#ff5a1f" }}>&quot;IT&apos;S ALL MADE UP, BUT YOU GET TO MAKE IT UP&quot;</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Garry Tan", role: "President & CEO", company: "Y Combinator", showAtSeconds: 0.4 },
    ]}
    sourceLabel='SOURCE: Y COMBINATOR "STARTUP SCHOOL 2026" · YOUTUBE'
    endCardOnly
  />
);

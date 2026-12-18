/**
 * Clip-lane batch, 2026-08-07. Source: Y Combinator "Startup School 2026",
 * Garry Tan keynote "Personal AGI Is How You Stay Under Your Own Power",
 * https://youtu.be/eRrc1pUY5oU (excerpt ~5:57-6:17). Fair-use commentary
 * excerpt. Per current batch convention this skips the standard outro CTA
 * narration/chips (endCardOnly) - just the gradient + end-card text, no
 * voiceover. No definitionCard on this batch (user direction).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/garrytan-personal-agi-thesis-words.json";

export const FPS = 30;
export const DURATION = 610;

const LINES = [
  "AGI isn't arriving as an event. It's arriving diffused as",
  "your agent running on your context doing your work.",
  "I call it personal AGI, not artificial general intelligence for",
  "everyone all at once. General intelligence for one person, you.",
];

export const ClipGarrytanPersonalAgiThesis: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/garrytan-personal-agi-thesis.mp4")}
    headline={
      <>
        GARRY TAN: PERSONAL AGI ISN&apos;T FOR EVERYONE. IT&apos;S FOR{" "}
        <span style={{ color: "#ff5a1f" }}>ONE PERSON: YOU</span>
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

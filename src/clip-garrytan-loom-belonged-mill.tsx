/**
 * Clip-lane batch, 2026-08-07. Source: Y Combinator "Startup School 2026",
 * Garry Tan keynote "Personal AGI Is How You Stay Under Your Own Power",
 * https://youtu.be/eRrc1pUY5oU (excerpt ~31:11-31:32). Fair-use commentary
 * excerpt. Per current batch convention this skips the standard outro CTA
 * narration/chips (endCardOnly) - just the gradient + end-card text, no
 * voiceover. No definitionCard on this batch (user direction).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/garrytan-loom-belonged-mill-words.json";

export const FPS = 30;
export const DURATION = 614;

const LINES = [
  "Craftsmen own their tools. That's what made them free.",
  "The factory broke that. The loom belonged to the mill.",
  "The knowledge workers assumed we were safe because our tools",
  "lived in our heads where nobody could confiscate them.",
  "Skill files end that. For the first time in history,",
  "your cognition can be extracted, stored, versioned, and owned.",
  "The only question is by whom?",
];

export const ClipGarrytanLoomBelongedMill: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/garrytan-loom-belonged-mill.mp4")}
    headline={
      <>
        GARRY TAN: THE LOOM BELONGED TO THE MILL.{" "}
        <span style={{ color: "#ff5a1f" }}>WHO OWNS YOUR SKILL FILES?</span>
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

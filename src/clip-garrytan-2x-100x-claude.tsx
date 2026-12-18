/**
 * Clip-lane batch, 2026-08-07. Source: Y Combinator "Startup School 2026",
 * Garry Tan keynote "Personal AGI Is How You Stay Under Your Own Power",
 * https://youtu.be/eRrc1pUY5oU (excerpt ~10:06-10:23). Fair-use commentary
 * excerpt. Per current batch convention this skips the standard outro CTA
 * narration/chips (endCardOnly) - just the gradient + end-card text, no
 * voiceover. No definitionCard on this batch (user direction).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/garrytan-2x-100x-claude-words.json";

export const FPS = 30;
export const DURATION = 525;

const LINES = [
  "There are 2x people and there are 100x people who",
  "are using the same claude. Same weights, same context window",
  "size, same API. But the leverage is not in the",
  "weights. It's in what context you give it, how relevant",
  "it is, and does it happen at the right step.",
];

export const ClipGarrytan2x100xClaude: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/garrytan-2x-100x-claude.mp4")}
    headline={
      <>
        GARRY TAN: SOME PEOPLE GET 2X FROM CLAUDE.{" "}
        <span style={{ color: "#ff5a1f" }}>OTHERS GET 100X</span>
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

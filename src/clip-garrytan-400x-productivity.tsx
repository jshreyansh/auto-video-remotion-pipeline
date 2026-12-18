/**
 * Clip-lane batch, 2026-08-07. Source: Y Combinator "Startup School 2026",
 * Garry Tan keynote "Personal AGI Is How You Stay Under Your Own Power",
 * https://youtu.be/eRrc1pUY5oU (excerpt ~8:07-9:05). Fair-use commentary
 * excerpt. Per current batch convention this skips the standard outro CTA
 * narration/chips (endCardOnly) - just the gradient + end-card text, no
 * voiceover. No definitionCard on this batch (user direction).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/garrytan-400x-productivity-words.json";

export const FPS = 30;
export const DURATION = 1736;

const LINES = [
  "In 2013, I was a YC partner building Bookface, our",
  "internal social network at night. I shipped maybe 14 useful",
  "lines of code a day, which if you know the",
  "literature on programmer productivity is dead on median.",
  "That was me at full effort. This year, I run",
  "YC full-time. Same brain, same hours, plus a 5:00 kid",
  "pickup. I did the math on my output, and I'm",
  "at about 400x what I did in 2013.",
  "Now, before the skeptic in row three uh deflates that",
  "number for me, let me deflate that for myself.",
  "You don't trust the raw lines of code.",
  "Fine. Apply the most pathological verbosity penalty you can stomach",
  "and assume the agent writes bloated code. Assume half of",
  "it is scaffolding. Assume I'm flattering myself, which is always",
  "a live possibility. It's still 8x at the absolute floor",
  "and 10 times that in the middle of the range.",
  "The number is large no matter how you torture it.",
];

export const ClipGarrytan400xProductivity: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/garrytan-400x-productivity.mp4")}
    headline={
      <>
        GARRY TAN: I&apos;M NOW SHIPPING AT{" "}
        <span style={{ color: "#ff5a1f" }}>400X</span> MY OUTPUT FROM 2013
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

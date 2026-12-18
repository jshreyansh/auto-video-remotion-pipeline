/**
 * Clip-lane batch, 2026-09-03 (queue pilot, video #8). Source: "How the
 * Claude Code team uses Claude Code" (official Claude channel),
 * https://youtu.be/S-sYlFiGFv8 (excerpt ~20:27-20:49-s). Fair-use
 * commentary excerpt with corrected word-level captions (YouTube auto-caps
 * mis-transcribed "Claude Code" as "Cloud Code"; verified against audio).
 * Claim-led headline per the 2026-07-29 convention (team members are not
 * household names). endCardOnly - no CTA narration on repurposed footage.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/cc-team-aqua-css-words.json";

export const FPS = 30;
export const DURATION = 673;

const LINES = [
 "I recreated the macOS 10.4 Aqua buttons in great",
 "detail using CSS, and it took me all day to stack",
 "radial gradient layers one by one for a perfect",
 "recreation. That is exactly the approach I pursue.",
 "Claude will be able to do all of that now. I have",
 "this thought. I will never have to do that kind of",
 "work with my own hands again."
];

export const ClipCcTeamAquaCss: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/cc-team-aqua-css.mp4")}
    headline={<> HE HAND-CODED AQUA BUTTONS FOR A DAY. <span style={{ color: "#ff5a1f" }}>CLAUDE DOES IT NOW</span> </>}
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel='SOURCE: HOW THE CLAUDE CODE TEAM USES CLAUDE CODE · ANTHROPIC / YOUTUBE'
    endCardOnly
  />
);

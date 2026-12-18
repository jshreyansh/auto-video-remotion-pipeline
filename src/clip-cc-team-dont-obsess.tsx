/**
 * Clip-lane batch, 2026-09-03 (queue pilot, video #8). Source: "How the
 * Claude Code team uses Claude Code" (official Claude channel),
 * https://youtu.be/S-sYlFiGFv8 (excerpt ~3:47-4:04-s). Fair-use
 * commentary excerpt with corrected word-level captions (YouTube auto-caps
 * mis-transcribed "Claude Code" as "Cloud Code"; verified against audio).
 * Claim-led headline per the 2026-07-29 convention (team members are not
 * household names). endCardOnly - no CTA narration on repurposed footage.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/cc-team-dont-obsess-words.json";

export const FPS = 30;
export const DURATION = 543;

const LINES = [
 "function disappeared after one year. I no longer",
 "need a to-do list. Because there are things like",
 "more complex memory states, and there are more",
 "reliable things now. And I think this is a perfect",
 "example showing that we shouldn't obsess too much",
 "over what we make. yes. Because those things will",
 "disappear quite"
];

export const ClipCcTeamDontObsess: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/cc-team-dont-obsess.mp4")}
    headline={<> DON'T OBSESS OVER WHAT YOU BUILD. <span style={{ color: "#ff5a1f" }}>IT DIES FAST</span> </>}
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel='SOURCE: HOW THE CLAUDE CODE TEAM USES CLAUDE CODE · ANTHROPIC / YOUTUBE'
    endCardOnly
  />
);

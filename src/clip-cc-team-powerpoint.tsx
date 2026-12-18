/**
 * Clip-lane batch, 2026-09-03 (queue pilot, video #8). Source: "How the
 * Claude Code team uses Claude Code" (official Claude channel),
 * https://youtu.be/S-sYlFiGFv8 (excerpt ~21:12-21:34-s). Fair-use
 * commentary excerpt with corrected word-level captions (YouTube auto-caps
 * mis-transcribed "Claude Code" as "Cloud Code"; verified against audio).
 * Claim-led headline per the 2026-07-29 convention (team members are not
 * household names). endCardOnly - no CTA narration on repurposed footage.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/cc-team-powerpoint-words.json";

export const FPS = 30;
export const DURATION = 688;

const LINES = [
 "It is truly amazing to think about it now that",
 "Claude made everything about software engineering",
 "accessible to me. No matter what idea comes to",
 "mind,\" Ah, I can't solve this problem because I lack",
 "the skills.\" You do n't need to think that way. This",
 "is what I want to achieve. Let's find a way to make",
 "it happen together with Claude."
];

export const ClipCcTeamPowerpoint: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/cc-team-powerpoint.mp4")}
    headline={<> COULDN'T CODE AT 7. CLAUDE MADE BUILDING <span style={{ color: "#ff5a1f" }}>ACCESSIBLE TO ME</span> </>}
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel='SOURCE: HOW THE CLAUDE CODE TEAM USES CLAUDE CODE · ANTHROPIC / YOUTUBE'
    endCardOnly
  />
);

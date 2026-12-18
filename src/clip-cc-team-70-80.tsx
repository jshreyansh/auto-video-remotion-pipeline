/**
 * Clip-lane batch, 2026-09-03 (queue pilot, video #8). Source: "How the
 * Claude Code team uses Claude Code" (official Claude channel),
 * https://youtu.be/S-sYlFiGFv8 (excerpt ~1:23-1:35-s). Fair-use
 * commentary excerpt with corrected word-level captions (YouTube auto-caps
 * mis-transcribed "Claude Code" as "Cloud Code"; verified against audio).
 * Claim-led headline per the 2026-07-29 convention (team members are not
 * household names). endCardOnly - no CTA narration on repurposed footage.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/cc-team-70-80-words.json";

export const FPS = 30;
export const DURATION = 375;

const LINES = [
 "70 to 80% of my work is done on Claude Tag, and the",
 "remaining 20% is done by opening the TUI version or",
 "the desktop app when I want to refine something or",
 "manage the cloud in detail."
];

export const ClipCcTeam7080: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/cc-team-70-80.mp4")}
    headline={<> 70-80% OF MY WORK IS NOW DONE <span style={{ color: "#ff5a1f" }}>THROUGH CLAUDE</span> </>}
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel='SOURCE: HOW THE CLAUDE CODE TEAM USES CLAUDE CODE · ANTHROPIC / YOUTUBE'
    endCardOnly
    definitionCard={{ term: "CLAUDE TAG", def: "the Claude Code team's Slack-native agent; one engineer says 70-80% of his work happens through it", startSeconds: 2, durationSeconds: 8 }}
  />
);

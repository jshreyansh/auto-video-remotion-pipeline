/**
 * Clip-lane batch, 2026-09-03 (queue pilot, video #8). Source: "How the
 * Claude Code team uses Claude Code" (official Claude channel),
 * https://youtu.be/S-sYlFiGFv8 (excerpt ~3:32-3:45-s). Fair-use
 * commentary excerpt with corrected word-level captions (YouTube auto-caps
 * mis-transcribed "Claude Code" as "Cloud Code"; verified against audio).
 * Claim-led headline per the 2026-07-29 convention (team members are not
 * household names). endCardOnly - no CTA narration on repurposed footage.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/cc-team-todo-list-words.json";

export const FPS = 30;
export const DURATION = 420;

const LINES = [
 "If I gave him five tasks, he would only do three and",
 "then give up. So at that time, we thought, 'Ah, if",
 "we give you a to-do list, it would really work",
 "well.' And it actually worked really well. \"Wow,",
 "this is it! This is exactly what I needed right",
 "now!\""
];

export const ClipCcTeamTodoList: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/cc-team-todo-list.mp4")}
    headline={<> THE HACK THAT MADE EARLY CLAUDE <span style={{ color: "#ff5a1f" }}>ACTUALLY FINISH</span> </>}
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel='SOURCE: HOW THE CLAUDE CODE TEAM USES CLAUDE CODE · ANTHROPIC / YOUTUBE'
    endCardOnly
  />
);

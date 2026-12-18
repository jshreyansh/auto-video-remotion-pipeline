/**
 * Clip-lane batch, 2026-07-29. Source: "The full-length interview with Elon
 * Musk" (The Economist), https://youtu.be/XuoqKYxDHVc (excerpt ~29:42-30:41).
 * ~59.2s fair-use commentary excerpt with definition-card commentary layer.
 * Headline leads with the speaker's name per the 2026-07-29 permanent
 * convention (docs/CLIP_LANE_WORKFLOW.md).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/musk-stockfish-words.json";

export const FPS = 30;
export const DURATION = 1776;

const LINES = [
  "I mean, for software engineering, we already have a",
  "situation where AI is better than at least 90%",
  "of humans um at writing software. 90% of professional",
  "software engineers at writing software. And I mean, really,",
  "it's getting to the point where it'll be better",
  "than 99%. And then it'll get to the point",
  "where there's just no way to compete. It'll it'll",
  "get to what I call Stockfish level. So Stockfish,",
  "so Stockfish is the chess program that um Stockfish",
  "is so good at chess that you know it",
  "it will easily beat Magnus Carlson or anyone uh",
  "at chess um on a even running on a",
  "small computer. I suspect that you could probably run",
  "Stockfish on your phone and beat Magnus Carlson. That's",
  "how good it is at chess and that's how",
  "good AI will be at writing software",
];

export const ClipMuskStockfish: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/musk-stockfish.mp4")}
    headline={
      <>
        ELON MUSK: AI IS ALREADY BETTER THAN <span style={{ color: "#ff5a1f" }}>90% OF SOFTWARE ENGINEERS</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Elon Musk", role: "CEO", company: "Tesla, SpaceX, xAI", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "STOCKFISH LEVEL", def: "So dominant no human can ever win again, even on a phone — Musk says AI coding is headed the same way", startSeconds: 24, durationSeconds: 13 }}
    sourceLabel="SOURCE: THE ECONOMIST · YOUTUBE"
    endCardOnly
  />
);

/**
 * Clip-lane batch, 2026-07-29. Source: "The full-length interview with Elon
 * Musk" (The Economist), https://youtu.be/XuoqKYxDHVc (excerpt ~64:06-64:40).
 * ~34.3s fair-use commentary excerpt. definitionCard here is a real
 * fact-check contradiction (fair-use bar item 1 — contextualizing, not just
 * captioning), not a neutral glossary term. Headline leads with the
 * speaker's name per the 2026-07-29 permanent convention
 * (docs/CLIP_LANE_WORKFLOW.md).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/musk-civil-war-words.json";

export const FPS = 30;
export const DURATION = 1030;

const LINES = [
  "You say civil war in Britain is inevitable. Yes,",
  "if current trends continue, it is why? Well, if",
  "if you have uh a large uh and growing",
  "rapidly growing uh group of of people whose beliefs",
  "are antithetical to western beliefs. Um at some point",
  "there will be a reckoning that that they they",
  "will they will try to implement their views and",
  "those who oppose it will oppose it and that's",
  "what you call civil war. And obviously this is",
  "the trend.",
];

export const ClipMuskCivilWar: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/musk-civil-war.mp4")}
    headline={
      <>
        ELON MUSK: <span style={{ color: "#ff5a1f" }}>CIVIL WAR IN BRITAIN IS INEVITABLE</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Elon Musk", role: "CEO", company: "Tesla, SpaceX, xAI", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "FACT CHECK", def: "UK violent crime has been falling in recent years, not rising — Musk cited no data for this claim in the interview", startSeconds: 2, durationSeconds: 12 }}
    sourceLabel="SOURCE: THE ECONOMIST · YOUTUBE"
    endCardOnly
  />
);

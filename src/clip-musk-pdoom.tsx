/**
 * Clip-lane batch, 2026-07-29. Source: "The full-length interview with Elon
 * Musk" (The Economist), https://youtu.be/XuoqKYxDHVc (excerpt ~8:09-9:03).
 * ~54.2s fair-use commentary excerpt with definition-card commentary layer.
 * Headline leads with the speaker's name per the 2026-07-29 permanent
 * convention (docs/CLIP_LANE_WORKFLOW.md).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/musk-pdoom-words.json";

export const FPS = 30;
export const DURATION = 1626;

const LINES = [
  "There was a 10 to 20% chance of killer",
  "robots wiping out humanity. Yeah. So you sounded worried",
  "then. Now you seem very relaxed about it. Have",
  "you changed your view? I still think there's I",
  "still think there's risk associated with AI and robots.",
  "It's not zero. Um I I guess I've come",
  "to my my sort of philosophical conclusion is to",
  "look on the bright side. Um I like I",
  "I can't see any way to really stop this",
  "incredible momentum of AI and robots. Um and and",
  "at times I sort of think well perhaps you",
  "know even if there was a stop button we",
  "probably shouldn't press it uh because it was the",
  "most likely outcome is incredible abundance for for all.",
];

export const ClipMuskPdoom: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/musk-pdoom.mp4")}
    headline={
      <>
        ELON MUSK: THERE'S A <span style={{ color: "#ff5a1f" }}>10-20% CHANCE AI WIPES OUT HUMANITY</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Elon Musk", role: "CEO", company: "Tesla, SpaceX, xAI", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "P(DOOM)", def: "Musk's own probability estimate that AI/robots end humanity — and he's made peace with not being able to stop it", startSeconds: 2, durationSeconds: 13 }}
    sourceLabel="SOURCE: THE ECONOMIST · YOUTUBE"
    endCardOnly
  />
);

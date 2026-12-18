/**
 * Clip-lane batch, 2026-07-26. Source: "Sam Altman - How to Start a
 * Startup" (Relentless), https://youtu.be/Vv3CEAS_w34 (excerpt
 * ~65:58-66:47). ~49s fair-use commentary excerpt with definition-card
 * commentary layer. Per user direction this batch skips the standard
 * outro CTA narration/chips (endCardOnly) — just the gradient + end-card
 * text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/altman-masa-words.json";

export const FPS = 30;
export const DURATION = 1471;

const LINES = [
  "Masa for example, what about like his brain and",
  "the way that he sees the world is so",
  "different? I think he will end up being like",
  "one of the wild successes of this decade.",
  "Um, incredible person. Dear friend, incredible person, massive conviction",
  "and belief and not afraid at all of big",
  "numbers and scale and it's great.",
  "Uh there are not many Masa like people in",
  "the world and we should be very grateful for",
  "them. What made him like what what I I",
  "don't know if you've like talked with him but",
  "uh I mean as far as I can tell",
  "he was like always like this.",
  "Do you also have the same sort of just",
  "like no con like no ceiling concept of scale?",
  "Not I I think Masa is like a N of one",
];

export const ClipAltmanMasa: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/altman-masa.mp4")}
    headline={
      <>
        SAM ALTMAN ON MASAYOSHI SON: <span style={{ color: "#ff5a1f" }}>"AN N OF ONE"</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Sam Altman", role: "Co-Founder & CEO", company: "OpenAI", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: '"AN N OF ONE"', def: "Altman's phrase for SoftBank's Masayoshi Son — a scale of ambition he says has no ceiling, and no peer", startSeconds: 18, durationSeconds: 12 }}
    sourceLabel='SOURCE: RELENTLESS · "HOW TO START A STARTUP" · YOUTUBE'
    endCardOnly
  />
);

/**
 * Clip-lane batch, 2026-07-25. Source: "Elon Musk on AI: humans will no
 * longer be in control in ten years | The Economist",
 * https://youtu.be/1X-rr1DKSbY (excerpt ~9:01-9:36). ~35.2s fair-use
 * commentary excerpt with definition-card commentary layer. Per user
 * direction this batch skips the standard outro CTA narration/chips
 * (endCardOnly) — just the gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/musk-altman_betrayal-words.json";

export const FPS = 30;
export const DURATION = 1056;

const LINES = [
  "people that you dislike that that where there seems",
  "to be such kind of personal vitrial between some",
  "of these leaders? Um, yes. Well, I'm I'm not",
  "a fan of Sam Altman. because if you started",
  "a nonprofit that was meant to be an open-source",
  "AI company and um you know owned by the",
  "world uh and it somehow got turned into an",
  "$800 billion for-profit company with closed source.",
  "I think you'd be like well wait a second",
  "that's uh the exact opposite of what I donated",
  "the money for. That that's my issue.",
  "I think it's a legitimate one.",
];

export const ClipMuskAltmanBetrayal: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/musk-altman_betrayal.mp4")}
    headline={
      <>
        MUSK: SAM ALTMAN TURNED MY CHARITY INTO AN <span style={{ color: "#ff5a1f" }}>$800B COMPANY</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Elon Musk", role: "CEO", company: "Tesla, SpaceX, xAI", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "$800 BILLION", def: "What Musk says OpenAI became after he helped fund it as an open-source nonprofit", startSeconds: 12, durationSeconds: 12 }}
    sourceLabel="SOURCE: THE ECONOMIST · YOUTUBE"
    endCardOnly
  />
);

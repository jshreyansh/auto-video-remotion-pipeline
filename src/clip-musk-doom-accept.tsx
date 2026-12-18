/**
 * Clip-lane batch, 2026-07-25. Source: "Elon Musk on AI: humans will no
 * longer be in control in ten years | The Economist",
 * https://youtu.be/1X-rr1DKSbY (excerpt ~1:57-2:45). ~47.8s fair-use
 * commentary excerpt with definition-card commentary layer. Per user
 * direction this batch skips the standard outro CTA narration/chips
 * (endCardOnly) — just the gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/musk-doom_accept-words.json";

export const FPS = 30;
export const DURATION = 1433;

const LINES = [
  "So you sounded worried then. Now you seem very",
  "relaxed about it. Have you changed your view?",
  "I still think there's risk associated with AI and",
  "robots. It's not zero. Um, I' I guess I've",
  "come to my my sort of philosophical conclusion is",
  "to look on the bright side.",
  "Um, I like I I can't see any way",
  "to really stop this incredible momentum of AI and",
  "robots. Um, and and at times I sort of",
  "think, well, perhaps, you know, even if there was",
  "a stop button, we probably shouldn't press it.",
  "uh because because the most likely outcome is incredible",
  "abundance for for all.",
];

export const ClipMuskDoomAccept: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/musk-doom_accept.mp4")}
    headline={
      <>
        MUSK: EVEN IF THERE WAS AN AI <span style={{ color: "#ff5a1f" }}>STOP BUTTON</span>, DON'T PRESS IT
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Elon Musk", role: "CEO", company: "Tesla, SpaceX, xAI", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "THE STOP BUTTON", def: "Musk's own hypothetical kill-switch for AI — his answer is to not use it", startSeconds: 20, durationSeconds: 12 }}
    sourceLabel="SOURCE: THE ECONOMIST · YOUTUBE"
    endCardOnly
  />
);

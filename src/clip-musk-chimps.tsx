/**
 * Clip-lane batch, 2026-07-25. Source: "Elon Musk on AI: humans will no
 * longer be in control in ten years | The Economist",
 * https://youtu.be/1X-rr1DKSbY (excerpt ~1:07-1:53). ~45.8s fair-use
 * commentary excerpt with definition-card commentary layer. Per user
 * direction this batch skips the standard outro CTA narration/chips
 * (endCardOnly) — just the gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/musk-chimps-words.json";

export const FPS = 30;
export const DURATION = 1375;

const LINES = [
  "You're sure that humans will no longer be in",
  "control in 10 years time? I think it is",
  "unlikely. Um, in the same way that if you",
  "had a vastly more like, you know, the like",
  "like if if if the difference in intelligence between",
  "AI and humans is vastly greater than the difference",
  "in intelligence between AI and chimpanzees, it's hard to",
  "imagine that the chimpanzees would be in charge.",
  "I'm really sorry. We are essentially um an evolved",
  "form of chimpanzee. So it wasn't that long ago",
  "that we're swinging through the trees eating bananas um",
  "in the jungle and we still eat bananas.",
];

export const ClipMuskChimps: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/musk-chimps.mp4")}
    headline={
      <>
        ELON MUSK: WE'RE JUST <span style={{ color: "#ff5a1f" }}>CHIMPS THAT LEARNED TO CODE</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Elon Musk", role: "CEO", company: "Tesla, SpaceX, xAI", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "10 YEARS", def: "Musk's timeline for the AI-human intelligence gap to exceed the human-chimp gap", startSeconds: 6, durationSeconds: 12 }}
    sourceLabel="SOURCE: THE ECONOMIST · YOUTUBE"
    endCardOnly
  />
);

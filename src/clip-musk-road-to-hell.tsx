/**
 * Clip-lane batch, 2026-07-25. Source: "Elon Musk on AI: humans will no
 * longer be in control in ten years | The Economist",
 * https://youtu.be/1X-rr1DKSbY (excerpt ~9:37-10:29). ~51.4s fair-use
 * commentary excerpt with definition-card commentary layer. Per user
 * direction this batch skips the standard outro CTA narration/chips
 * (endCardOnly) — just the gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/musk-road_to_hell-words.json";

export const FPS = 30;
export const DURATION = 1543;

const LINES = [
  "then Dario I think also is not a fan",
  "of Sam Altman because he felt uh, in fact",
  "the reason the anthropic team left OpenAI is because",
  "they they didn't trust Sam Altman.",
  "otherwise anthropic wouldn't exist. They would still be at",
  "OpenAI. Um, I I think Dario is a very",
  "principled person. He cares about things a lot.",
  "uh cares about the future of the world.",
  "And I I think everyone I've met at Anthropic",
  "so far has been I'm like no one set",
  "off my evil detector. You know, they always seem",
  "seem like they're well-intentioned. Um and uh the road",
  "to hell is I think mostly paved with bad",
  "intentions. There are a few well-intentioned paving stones in",
  "there, so we we don't want to be complacent.",
  "Um but uh you at the end of the",
  "day, if we have to talk, we'll talk.",
  "I mean, set aside our personal differences for the",
  "good of the world",
];

export const ClipMuskRoadToHell: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/musk-road_to_hell.mp4")}
    headline={
      <>
        MUSK ON RIVAL AI LABS: "THE ROAD TO HELL IS PAVED WITH <span style={{ color: "#ff5a1f" }}>BAD INTENTIONS</span>"
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Elon Musk", role: "CEO", company: "Tesla, SpaceX, xAI", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: '"EVIL DETECTOR"', def: "Musk's own term for reading Anthropic's team as well-intentioned — with a caveat", startSeconds: 22, durationSeconds: 12 }}
    sourceLabel="SOURCE: THE ECONOMIST · YOUTUBE"
    endCardOnly
  />
);

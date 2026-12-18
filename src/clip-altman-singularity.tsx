/**
 * Clip-lane batch, 2026-07-26. Source: "Sam Altman - How to Start a
 * Startup" (Relentless), https://youtu.be/Vv3CEAS_w34 (excerpt
 * ~17:04-18:08). ~64.2s fair-use commentary excerpt with definition-card
 * commentary layer. Per user direction this batch skips the standard
 * outro CTA narration/chips (endCardOnly) — just the gradient + end-card
 * text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/altman-singularity-words.json";

export const FPS = 30;
export const DURATION = 1927;

const LINES = [
  "and we are now like in the singularity like",
  "this is the moment for the la 10 years",
  "ago this was like a kind of far off",
  "dream at best. Um seemed very improbable and now",
  "we're like actually in the moment that we used",
  "to like talk about at the lunch table in",
  "a very not serious way. Uh, and so the",
  "thing that drives me is I've been waiting for",
  "this my whole life and I think it's going",
  "to be incredible, hugely positive, awesome for the world.",
  "Um, I'm excited to get to work on that.",
  "I also think some of the alternative visions painted",
  "by other companies are like quite terrifying.",
  "I'm going to make sure that gets pushed against",
  "and is not what happens. Um, but the main",
  "thing of what's different than 10 years ago is",
  "like we're actually in it. like this is the",
  "real I think it is both true that it",
  "is all one crazy exponential and any one moment",
  "is not like the tipping point and also that",
  "we are somehow in another one of those decisive",
  "periods where the curve can go one way or another like",
];

export const ClipAltmanSingularity: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/altman-singularity.mp4")}
    headline={
      <>
        SAM ALTMAN: "WE ARE NOW IN THE <span style={{ color: "#ff5a1f" }}>SINGULARITY</span>"
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Sam Altman", role: "Co-Founder & CEO", company: "OpenAI", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "THE SINGULARITY", def: "The far-off sci-fi idea Altman says he used to joke about at lunch — that he now says we're actually living in", startSeconds: 26, durationSeconds: 12 }}
    sourceLabel='SOURCE: RELENTLESS · "HOW TO START A STARTUP" · YOUTUBE'
    endCardOnly
  />
);

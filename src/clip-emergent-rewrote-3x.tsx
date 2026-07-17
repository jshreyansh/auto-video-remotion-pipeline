/**
 * Y Combinator clip-lane batch #3 (Emergent). Source: "Emergent: How Six
 * Months of Tinkering Led To A $100M ARR Company" (Y Combinator, Mukund Jha),
 * https://youtu.be/yyXCQHX55N4. ~27.6s fair-use commentary excerpt.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/emergent-rewrote-3x-words.json";

export const FPS = 30;
export const DURATION = Math.round(27.6 * FPS);

const LINES = [
  "we are observing is that every",
  "time a new model comes out,",
  "like for example, a new class",
  "of model, for example, Opus is",
  "a new class of model, like",
  "you have to actually delete whatever",
  "you have learned so far and",
  "sort of reimagine the world from",
  "the lens of this new model.",
  "So, so far, like, you know,",
  "in nine months, we have already",
  "rewritten our system three times. And,",
  "and just, just when a new",
  "model comes out, we have to",
  "sort of start rethinking that, okay,",
  "what are the new possibilities that's",
  "going to open up and what,",
  "what, where this model is going",
  "to be in six months. And,",
  "and I'm not going to,",
];

export const ClipEmergentRewrote3x: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/emergent-rewrote-3x.mp4")}
    headline={
      <>
        THEY'VE REWRITTEN THEIR ENTIRE SYSTEM <span style={{ color: "#ff5a1f" }}>3 TIMES</span> IN 9 MONTHS
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);

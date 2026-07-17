/**
 * Y Combinator clip-lane batch #5 (Zepto). Source: "Zepto: How Two
 * 17-Year-Olds Built India's Largest Seller Of Fruits and Vegetables"
 * (Y Combinator, Aadit Palicha), https://youtu.be/YKZCU0ynEbs. ~20s
 * fair-use commentary excerpt.
 *
 * Note: fixed whisper mis-hears at display-text level only (word
 * count/timing untouched): "Zupto" -> "Zepto", "convinced" -> "convince".
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/zepto-stanford-dropout-words.json";

export const FPS = 30;
export const DURATION = Math.round(20.0 * FPS);

const LINES = [
  "How did you think about it?",
  "How did you end up deciding",
  "to start Zepto rather than going",
  "to Stanford? Yeah, that's true, Jared,",
  "I think. And by the way,",
  "for everyone here, Jared has been",
  "pretty instrumental in getting us off",
  "the ground. He was a group",
  "partner on YC and he's been...",
  "Really, the only thing I did",
  "was convince him to not go",
  "to Stanford. Everything else he's done.",
  "No, no, he did a lot",
  "more than that.",
];

export const ClipZeptoStanfordDropout: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/zepto-stanford-dropout.mp4")}
    headline={
      <>
        HE GOT INTO <span style={{ color: "#ff5a1f" }}>STANFORD</span> AND DROPPED OUT TO BUILD ZEPTO INSTEAD
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);

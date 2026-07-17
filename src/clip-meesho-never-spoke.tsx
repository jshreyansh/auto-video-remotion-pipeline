/**
 * Y Combinator clip-lane batch #2 (Meesho). Source: "How Meesho Became
 * India's Biggest Shopping App" (Y Combinator, Vidit Aatrey),
 * https://youtu.be/49L8lVe_PVo. ~42s fair-use commentary excerpt.
 *
 * Note: fixed one whisper mis-hear at display-text level only (word
 * count/timing untouched): "the most newest mistake" -> "the most obvious
 * mistake". "e -commerce" kept as two separate word tokens (matching the
 * source word-timing split) rather than "e-commerce" as one, to preserve
 * the word count alignment with wordTimings.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/meesho-never-spoke-words.json";

export const FPS = 30;
export const DURATION = Math.round(42.9 * FPS);

const LINES = [
  "months. And we had a very,",
  "very stupid learning. Our learning was",
  "we started this product and we",
  "never ever spoke to consumers. Right?",
  "Like we just spoke to sellers.",
  "We thought like the problem to",
  "solve is what the small businesses",
  "tell us, but we never spoke",
  "to consumers. So you only understood",
  "one side of the market really?",
  "Yes. It's like the most obvious",
  "mistake you can make. Because when",
  "you started to basically push our",
  "app and asking consumers to buy,",
  "they will say this is the",
  "worst of both worlds. When I",
  "go to a mall, I can",
  "touch and feel the product, try",
  "the product. When I go online,",
  "I get all the selection. You",
  "are giving me a limited selection",
  "of people in my locality and",
  "I can't even touch and feel",
  "the product. Right? So it's worse",
  "than a mall, worse than e",
  "-commerce.",
];

export const ClipMeeshoNeverSpoke: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/meesho-never-spoke.mp4")}
    headline={
      <>
        MEESHO'S FOUNDERS MADE <span style={{ color: "#ff5a1f" }}>THIS ONE MISTAKE</span> AND ALMOST FAILED
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);

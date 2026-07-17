/**
 * Y Combinator clip-lane batch #5 (Zepto). Source: "Zepto: How Two
 * 17-Year-Olds Built India's Largest Seller Of Fruits and Vegetables"
 * (Y Combinator, Aadit Palicha), https://youtu.be/YKZCU0ynEbs. ~29.9s
 * fair-use commentary excerpt - this is the video's own title claim.
 *
 * Note: fixed whisper mis-hears at display-text level only (word
 * count/timing untouched): "Khoskote" -> "Kolar", "are" -> "or" (both
 * part of the same garbled "Kolar Gold Fields or beyond" in the original
 * source captions - whisper only captured 3 tokens for it here, so the
 * fix is a partial, closest-available correction, not a full restoration),
 * "Adit" -> "Aadit", "operating Zaptowat?" -> "operating at? ".
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/zepto-largest-fv-seller-words.json";

export const FPS = 30;
export const DURATION = Math.round(29.9 * FPS);

const LINES = [
  "you know, millions of units per",
  "week from farmers across the country.",
  "Everybody from Mahabaleshwar for strawberries, or",
  "let's say outskirts of Karnataka if",
  "you, outskirts of Bangalore and Kolar",
  "or beyond. Can you give people",
  "a sense of the scale that",
  "you're operating at? I mean, the",
  "numbers are just jaw -dropping. I",
  "just learned today that Aadit, at",
  "23 years old, is the largest",
  "seller of fruits and vegetables in",
  "all of India. Yeah, on the",
  "platform, on the platform, yeah.",
];

export const ClipZeptoLargestFvSeller: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/zepto-largest-fv-seller.mp4")}
    headline={
      <>
        AT <span style={{ color: "#ff5a1f" }}>23 YEARS OLD</span>, HE'S INDIA'S LARGEST SELLER OF FRUITS & VEGETABLES
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);

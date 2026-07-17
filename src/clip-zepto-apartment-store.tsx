/**
 * Y Combinator clip-lane batch #5 (Zepto). Source: "Zepto: How Two
 * 17-Year-Olds Built India's Largest Seller Of Fruits and Vegetables"
 * (Y Combinator, Aadit Palicha), https://youtu.be/YKZCU0ynEbs. ~25.1s
 * fair-use commentary excerpt.
 *
 * Note: fixed one whisper mis-hear at display-text level only (word
 * count/timing untouched): "Gaby" -> "KB" (co-founder Kaivalya's nickname).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/zepto-apartment-store-words.json";

export const FPS = 30;
export const DURATION = Math.round(25.1 * FPS);

const LINES = [
  "So that's when KB and I",
  "basically picked up a bunch of",
  "stock, and we put it into",
  "his apartment, and then that was",
  "the first mini warehouse. Oh, your",
  "co -founder's apartment was the first",
  "dark store. Yeah, yeah, it was.",
  "So we started from there, and",
  "what we noticed is that, okay,",
  "in this small area where we",
  "could control the customer experience, the",
  "response was phenomenal.",
];

export const ClipZeptoApartmentStore: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/zepto-apartment-store.mp4")}
    headline={
      <>
        ZEPTO'S <span style={{ color: "#ff5a1f" }}>FIRST DARK STORE</span> WAS THEIR CO-FOUNDER'S APARTMENT
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);

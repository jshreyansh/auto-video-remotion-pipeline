/**
 * Y Combinator clip-lane batch #5 (Zepto). Source: "Zepto: How Two
 * 17-Year-Olds Built India's Largest Seller Of Fruits and Vegetables"
 * (Y Combinator, Aadit Palicha), https://youtu.be/YKZCU0ynEbs. ~23s
 * fair-use commentary excerpt.
 *
 * Note: fixed one whisper mis-hear at display-text level only (word
 * count/timing untouched): "paid on search keywords" -> "bid on search
 * keywords".
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/zepto-hidden-ad-biz-words.json";

export const FPS = 30;
export const DURATION = Math.round(23.0 * FPS);

const LINES = [
  "chain, squeezing out more efficiency on",
  "the consumer part of the business,",
  "I think we discussed today as",
  "well, but we also have a",
  "meaningful advertising business on the app",
  "itself where the top brands in",
  "the country like Coca -Cola or",
  "Pepsi or Nestle, bid on search",
  "keywords, so we're doing hundreds of",
  "millions of ARR in ad revenue",
  "today. So there's so many big...",
];

export const ClipZeptoHiddenAdBiz: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/zepto-hidden-ad-biz.mp4")}
    headline={
      <>
        ZEPTO'S HIDDEN <span style={{ color: "#ff5a1f" }}>$100M+ AD BUSINESS</span> NOBODY TALKS ABOUT
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);

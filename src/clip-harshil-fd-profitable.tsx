/**
 * Y Combinator clip-lane batch #6 (Razorpay). Source: "Harshil Mathur: AI
 * Is Compressing Every Moat" (Y Combinator, Harshil Mathur),
 * https://youtu.be/X5bABLCuIHA. ~42.1s fair-use commentary excerpt.
 *
 * Note: fixed one whisper mis-hear at display-text level only (word
 * count/timing untouched): "bank of these fixed deposits" -> "bank FDs
 * these fixed deposits" (closest available fix given the token count -
 * original meaning was "bank FD's, fixed deposits in India"). The
 * repeated "$11,000,000, $11,000,000" reflects the founder's actual
 * stumble over the exact figure in the source audio, kept as-is.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/harshil-fd-profitable-words.json";

export const FPS = 30;
export const DURATION = Math.round(42.1 * FPS);

const LINES = [
  "So when we raised our series",
  "of funding, we raised about $11",
  ",000 ,000, $11 ,000 ,000. We",
  "didn't really have that much burn.",
  "Our burn was less than $200",
  ",000 a month. So we took",
  "that money, and we put it",
  "in a bank FDs these fixed",
  "deposits in India. The interesting part",
  "was the interest on the deposits",
  "was more than our burn, so",
  "we became profitable. And our investor",
  "was very unhappy with that, because",
  "he was like, we have given",
  "you this money to burn and",
  "grow. Why are you making profits",
  "out of it? And we had",
  "to explain that because they were",
  "investing in a lot of other",
  "consumer companies, which were burning massive",
  "amount of money. And here we",
  "were, we had $11 ,000 ,000,",
  "we are growing their money just",
  "because of interest rate. And that",
  "made them very unhappy. So it",
  "was a very -",
];

export const ClipHarshilFdProfitable: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/harshil-fd-profitable.mp4")}
    headline={
      <>
        HE MADE HIS INVESTOR <span style={{ color: "#ff5a1f" }}>FURIOUS</span> BY MAKING TOO MUCH PROFIT
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);

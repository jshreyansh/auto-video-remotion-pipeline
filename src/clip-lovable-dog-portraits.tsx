/**
 * Clip-lane batch, 2026-08-26. Source: "He Built Lovable, the $6B AI Company
 * Letting Anyone Create Software | Anton Osika" - The AI Download w/ Shira
 * Lazar, https://youtu.be/jr9ESVOtyMo (excerpt ~25:51-26:31). Fair-use
 * commentary excerpt. Per current batch convention this skips the standard
 * outro CTA narration/chips (endCardOnly) - just the gradient + end-card
 * text, no voiceover. No definitionCard on this batch.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/lovable-dog-portraits-words.json";

export const FPS = 30;
export const DURATION = 1199;

const LINES = [
  "There is a person called Damian who lives in an",
  "island outside of in Sweden. Yeah. And and he had",
  "like he wanted to um create a a not a",
  "photo but a framed portrait of his dog.",
  "He like as a Renaissance painting. He saw Yeah.",
  "He saw it. Yes. And then he uses creating and",
  "then he connected to like a print so they can",
  "be printed and sent home to him. And then he",
  "he launches this as a business. And I couldn't believe",
  "it at first, but he has so many people who",
  "want portraits on their wall of their dogs as a",
  "painting that is making $300,000 per month on this business.",
];

export const ClipLovableDogPortraits: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/lovable-dog-portraits.mp4")}
    headline={
      <>
        ANTON OSIKA (FOUNDER OF LOVABLE): HE&apos;S MAKING{" "}
        <span style={{ color: "#ff5a1f" }}>$300,000 A MONTH</span> SELLING AI DOG PORTRAITS
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Anton Osika", role: "Founder & CEO", company: "Lovable", showAtSeconds: 0.4 },
    ]}
    sourceLabel='SOURCE: THE AI DOWNLOAD W/ SHIRA LAZAR · YOUTUBE'
    endCardOnly
  />
);

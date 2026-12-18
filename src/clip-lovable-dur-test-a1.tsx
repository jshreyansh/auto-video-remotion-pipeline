/**
 * Clip-duration A/B test — Cycle 4, Variant A1 (moment A, FULL 39.97s cut).
 * See experiments/hook-test-log.json.
 *
 * Source: "He Built Lovable, the $6B AI Company Letting Anyone Create Software
 * | Anton Osika" - The AI Download w/ Shira Lazar, https://youtu.be/jr9ESVOtyMo
 * (excerpt ~25:51-26:31). Fair-use commentary excerpt, same cut as
 * clip-lovable-dog-portraits.tsx.
 *
 * Cycle 4 tests clip DURATION with a 2x2 design - two different moments, each
 * cut both full-length and short, so the duration effect can be read twice
 * independently instead of once:
 *   A1 - moment A (dog portraits), full   39.97s  (this file)
 *   A2 - moment A (dog portraits), short  10.30s
 *   B1 - moment B (X Reality replatform), full  34.13s
 *   B2 - moment B (X Reality replatform), short 16.13s
 * The short arm is a contiguous TAIL trim of the same footage (no splice), cut
 * at the nearest clean sentence boundary that still lands the payoff, so the
 * only thing that changes within a pair is how much setup precedes it.
 *
 * Prior findings APPLIED here rather than re-tested:
 *  - Cycle 1: headline held at the contrarian-claim / stated-verdict archetype,
 *    led by the recognition anchor (2026-07-29 convention). Identical within
 *    each pair, so duration is the only in-video variable.
 *  - Cycle 2: no definition card in any arm - the early card measurably hurt.
 *  - Cycle 3: caption presentation held at the per-word + active-word-tint
 *    default (the control). Cycle 3 was inconclusive on distribution, so its
 *    control is kept rather than switched on an unproven result.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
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

export const ClipLovableDurTestA1: React.FC = () => (
  <ClipLaneVideo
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
  />
);

/**
 * Clip-duration A/B test — Cycle 4, Variant B1 (moment B, FULL 34.13s cut).
 * See experiments/hook-test-log.json and clip-lovable-dur-test-a1.tsx for the
 * full cycle design.
 *
 * Source: "He Built Lovable, the $6B AI Company Letting Anyone Create Software
 * | Anton Osika" - The AI Download w/ Shira Lazar, https://youtu.be/jr9ESVOtyMo.
 * Fair-use commentary excerpt, same cut as clip-lovable-xreality-2m-saved.tsx.
 *
 * Moment B is the second, independent replicate of the duration test - the
 * whole point of the 2x2 design is that a single arm losing distribution (which
 * killed cycle 2's variant C and two of cycle 3's three arms) can no longer
 * take the cycle's result with it.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/lovable-xreality-2m-saved-words.json";

export const FPS = 30;
export const DURATION = 1024;

const LINES = [
  "I know one company that's has 80,000 real estate",
  "agents globally. Uh, and they're called X Reality and",
  "they're operating in dozens of markets, I think hundreds",
  "of websites and they were planning to recreate their",
  "entire platform for the websites and they would the",
  "provider said it could would take a year to",
  "do that full replatform. The the marketing leader there,",
  "the VP of marketing, they they found Lovable and",
  "then they they were like, \"But wait, this this",
  "shouldn't take one year.\" and they built out a",
  "full replatforming where they could save two million dollars.",
];

export const ClipLovableDurTestB1: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/lovable-xreality-2m-saved.mp4")}
    headline={
      <>
        ANTON OSIKA (LOVABLE): THEIR VENDOR QUOTED A YEAR — THEY SAVED{" "}
        <span style={{ color: "#ff5a1f" }}>$2 MILLION</span> INSTEAD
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

/**
 * Clip-lane batch, 2026-08-26. Source: "He Built Lovable, the $6B AI Company
 * Letting Anyone Create Software | Anton Osika" - The AI Download w/ Shira
 * Lazar, https://youtu.be/jr9ESVOtyMo (excerpt ~17:04-17:38). Fair-use
 * commentary excerpt. Per current batch convention this skips the standard
 * outro CTA narration/chips (endCardOnly) - just the gradient + end-card
 * text, no voiceover. No definitionCard on this batch.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/lovable-xreality-2m-saved-words.json";

export const FPS = 30;
export const DURATION = 1024;

const LINES = [
  "I know one company that's has 80,000 real estate agents",
  "globally. Uh, and they're called X Reality and they're operating",
  "in dozens of markets, I think hundreds of websites and",
  "they were planning to recreate their entire platform for the",
  "websites and they would the provider said it could would",
  "take a year to do that full replatform.",
  "The the marketing leader there, the VP of marketing, they",
  "they found Lovable and then they they were like, \"But",
  "wait, this this shouldn't take one year.\" and they built",
  "out a full replatforming where they could save two million dollars.",
];

export const ClipLovableXrealitySaved: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/lovable-xreality-2m-saved.mp4")}
    headline={
      <>
        ANTON OSIKA (FOUNDER OF LOVABLE): THIS COMPANY SAVED{" "}
        <span style={{ color: "#ff5a1f" }}>$2 MILLION</span> SKIPPING A YEAR-LONG REBUILD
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

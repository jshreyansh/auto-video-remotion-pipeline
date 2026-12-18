/**
 * Clip-lane batch, 2026-08-26. Source: "He Built Lovable, the $6B AI Company
 * Letting Anyone Create Software | Anton Osika" - The AI Download w/ Shira
 * Lazar, https://youtu.be/jr9ESVOtyMo (excerpt ~35:01-35:11). Fair-use
 * commentary excerpt. Per current batch convention this skips the standard
 * outro CTA narration/chips (endCardOnly) - just the gradient + end-card
 * text, no voiceover. No definitionCard on this batch.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/lovable-qroup-3m-48h-words.json";

export const FPS = 30;
export const DURATION = 304;

const LINES = [
  "There's a company doing education called Qroup. The founder he",
  "sat down and built out a premium version with Lovable",
  "of their product and then they made $3 million in 48 hours.",
];

export const ClipLovableQroup48h: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/lovable-qroup-3m-48h.mp4")}
    headline={
      <>
        ANTON OSIKA (FOUNDER OF LOVABLE): ONE FOUNDER MADE{" "}
        <span style={{ color: "#ff5a1f" }}>$3 MILLION IN 48 HOURS</span>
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

/**
 * Clip-lane batch, 2026-08-26. Source: "He Built Lovable, the $6B AI Company
 * Letting Anyone Create Software | Anton Osika" - The AI Download w/ Shira
 * Lazar, https://youtu.be/jr9ESVOtyMo (excerpt ~2:00-2:17). Fair-use
 * commentary excerpt. Per current batch convention this skips the standard
 * outro CTA narration/chips (endCardOnly) - just the gradient + end-card
 * text, no voiceover. No definitionCard on this batch.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/lovable-arr-growth-words.json";

export const FPS = 30;
export const DURATION = 518;

const LINES = [
  "so so we were apparently the first to the fastest",
  "to hit $100 million in revenue and then since then",
  "I don't know what the data says exactly but we",
  "we hit 200 at around our anniversary since launch and",
  "now two months later we're at 300 that is incredible 300 million ARR",
];

export const ClipLovableArrGrowth: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/lovable-arr-growth.mp4")}
    headline={
      <>
        ANTON OSIKA (FOUNDER OF LOVABLE):{" "}
        <span style={{ color: "#ff5a1f" }}>$100M TO $300M ARR IN 2 MONTHS</span>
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

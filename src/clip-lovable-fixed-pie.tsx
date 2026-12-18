/**
 * Clip-lane batch, 2026-08-26. Source: "He Built Lovable, the $6B AI Company
 * Letting Anyone Create Software | Anton Osika" - The AI Download w/ Shira
 * Lazar, https://youtu.be/jr9ESVOtyMo (excerpt ~25:27-25:45). Fair-use
 * commentary excerpt. Per current batch convention this skips the standard
 * outro CTA narration/chips (endCardOnly) - just the gradient + end-card
 * text, no voiceover. No definitionCard on this batch.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/lovable-fixed-pie-words.json";

export const FPS = 30;
export const DURATION = 534;

const LINES = [
  "I think AI is going to change a lot of",
  "things. Yeah. And there's this uh ohi is going to",
  "take jobs mindset for some people. I think it's the",
  "wrong perspective of a fixed a fixed pie mindset.",
  "And we're now like baking entirely new pies that you",
  "can take a slice of.",
];

export const ClipLovableFixedPie: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/lovable-fixed-pie.mp4")}
    headline={
      <>
        ANTON OSIKA (FOUNDER OF LOVABLE): AI ISN&apos;T TAKING YOUR JOB.{" "}
        <span style={{ color: "#ff5a1f" }}>IT&apos;S BAKING A NEW PIE</span>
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

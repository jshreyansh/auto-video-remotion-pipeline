/**
 * Clip-lane batch, 2026-08-26. Source: "He Built Lovable, the $6B AI Company
 * Letting Anyone Create Software | Anton Osika" - The AI Download w/ Shira
 * Lazar, https://youtu.be/jr9ESVOtyMo (excerpt ~27:48-28:09). Fair-use
 * commentary excerpt. Per current batch convention this skips the standard
 * outro CTA narration/chips (endCardOnly) - just the gradient + end-card
 * text, no voiceover. No definitionCard on this batch.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/lovable-99-percent-thesis-words.json";

export const FPS = 30;
export const DURATION = 634;

const LINES = [
  "it's a new tool to create economic opportunities.",
  "It's it's like a new economy of the 99% were",
  "never able to create software and it's still over the",
  "last few decades software has been the the major driver",
  "of enterprise value and but now now anyone can create",
  "software they just need an idea and they need to",
  "set their minds to taking it all the way to",
  "make it quality software.",
];

export const ClipLovable99PercentThesis: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/lovable-99-percent-thesis.mp4")}
    headline={
      <>
        ANTON OSIKA (FOUNDER OF LOVABLE): THE 99% COULD NEVER CREATE SOFTWARE.{" "}
        <span style={{ color: "#ff5a1f" }}>NOW THEY CAN</span>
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

/**
 * Clip-lane batch, 2026-07-27. Source: "Jensen Huang: The Mindset That
 * Built NVIDIA" (Y Combinator), https://youtu.be/I4B37S1dyQQ (excerpt
 * ~41:37-42:23). ~46.2s fair-use commentary excerpt with definition-card
 * commentary layer. Per user direction this batch skips the standard
 * outro CTA narration/chips (endCardOnly) — just the gradient + end-card
 * text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/jensen-long_division-words.json";

export const FPS = 30;
export const DURATION = 1386;

const LINES = [
  "in my generation, when I was when I was",
  "growing up, we had to do long division.",
  "I mean, for God's sakes, who has to learn",
  "long division, you know? And so, that got coded",
  "away, that got automated away. And so, I think",
  "the simple stuff is going to get automated away,",
  "but the hard problems, the hard sciences, um physics,",
  "chemistry, biology, uh you know, computer science, uh computer",
  "engineering, systems thinking, uh you know, all and and",
  "particularly the domains that are intersecting, uh those hard",
  "problems will never go away. And so, AI is",
  "just an incredible tool that helps us become even",
  "more ambitious. Even more um impatient about solving these",
  "extraordinarily large and incredibly hard problems uh than before.",
];

export const ClipJensenLongDivision: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/jensen-long_division.mp4")}
    headline={
      <>
        JENSEN HUANG: CODING IS THE NEW <span style={{ color: "#ff5a1f" }}>LONG DIVISION</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Jensen Huang", role: "Founder & CEO", company: "NVIDIA", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "THE SIMPLE STUFF", def: "Huang's bet: coding gets automated away just like long division did — the hard sciences never will", startSeconds: 20, durationSeconds: 13 }}
    sourceLabel='SOURCE: Y COMBINATOR · "STARTUP SCHOOL" · YOUTUBE'
    endCardOnly
  />
);

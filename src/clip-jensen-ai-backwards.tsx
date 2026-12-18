/**
 * Clip-lane batch, 2026-07-27. Source: "Jensen Huang: The Mindset That
 * Built NVIDIA" (Y Combinator), https://youtu.be/I4B37S1dyQQ (excerpt
 * ~31:55-32:54). ~59.5s fair-use commentary excerpt with definition-card
 * commentary layer. Per user direction this batch skips the standard
 * outro CTA narration/chips (endCardOnly) — just the gradient + end-card
 * text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/jensen-ai_backwards-words.json";

export const FPS = 30;
export const DURATION = 1786;

const LINES = [
  "The narrative about AI destroying jobs is exactly backwards.",
  "AI eliminate tasks. AI automates tasks away.",
  "But it doesn't necessary doesn't necessarily eliminate jobs.",
  "And the reason for that is because the the",
  "job of a person has a purpose and that",
  "purpose has many tasks. Some of those tasks could",
  "be automated away. Many of those tasks cannot be.",
  "And so, the evidence suggests that here we are,",
  "we've automated coding, which is a task, but the",
  "job of a software engineer appears to be growing,",
  "right? The number of software engineer jobs year over",
  "year has increased 10%. The task of reading radiology",
  "scans has been automated, but the number of radiology",
  "jobs has increased some 20% in the last several",
  "years, even though AI's taken over the whole field.",
  "And the reason for that is because the backlog",
];

export const ClipJensenAiBackwards: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/jensen-ai_backwards.mp4")}
    headline={
      <>
        JENSEN HUANG: THE "AI IS KILLING JOBS" STORY IS <span style={{ color: "#ff5a1f" }}>EXACTLY BACKWARDS</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Jensen Huang", role: "Founder & CEO", company: "NVIDIA", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "+10% / +20%", def: "Software engineer and radiology jobs both grew even after AI automated their core tasks, per Huang", startSeconds: 30, durationSeconds: 13 }}
    sourceLabel='SOURCE: Y COMBINATOR · "STARTUP SCHOOL" · YOUTUBE'
    endCardOnly
  />
);

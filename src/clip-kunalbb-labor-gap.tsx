/**
 * Kunal Shah on BeerBiceps Clip Lane #1. Source: "UNICORN CRED Founder
 * Kunal Shah's Powerful Tips For Wealth & Success | The Ranveer Show 72"
 * (BeerBiceps), https://youtube.com/watch?v=nH6WUTFmgg8, 70:30 total,
 * 1.23M views. ~48s fair-use commentary excerpt (~1.1% of source) per
 * docs/CLIP_LANE_WORKFLOW.md.
 *
 * Challenge-format headline per the number+challenge formula validated
 * this session (see [[project_cliplane_viral_formula]] memory): India's
 * female urban labor-force participation rate (a real, specific stat
 * Kunal cites - 8%, below Pakistan and Bangladesh) framed as a guess-it
 * challenge rather than a flat fact statement.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/kunalbb-clip1-words.json";

export const FPS = 30;
export const DURATION = Math.round(48.02 * FPS);

const LINES = [
  "Okay. Less than 10% of urban",
  "Indian women work and have financial",
  "independence. This is lower than Pakistan.",
  "Oh, wow. This is lower than",
  "Bangladesh. Bangladesh has 68%. We are",
  "at 8%. China is at 90%.",
  "Right. And we just don't notice",
  "it because we don't notice it",
  "because we don't pay attention to",
  "it. But look at the airport.",
  "How many cues for women and",
  "how many for men? How many",
  "compartments in metro for women versus",
  "men? When you stand in Russia,",
  "how many women do you see",
  "and how many men do you",
  "see? 94% or 92% of all",
  "credit cards are owned by men.",
  "95% of all personal loans are",
  "taken by men.",
];

export const ClipKunalbbLaborGap: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/kunalbb-clip1.mp4")}
    headline={
      <>
        ONLY <span style={{ color: "#ff5a1f" }}>8%</span> OF INDIAN WOMEN WORK — CAN YOU GUESS WHY?
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "Female Labor Force Participation",
      def: "Share of working-age women who are employed or seeking work",
      startSeconds: 2,
      durationSeconds: 8,
    }}
    sourceLabel="SOURCE: THE RANVEER SHOW · YOUTUBE"
  />
);

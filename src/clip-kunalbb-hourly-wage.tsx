/**
 * Kunal Shah on BeerBiceps Clip Lane #4. Source: "UNICORN CRED Founder
 * Kunal Shah's Powerful Tips For Wealth & Success | The Ranveer Show 72"
 * (BeerBiceps), https://youtube.com/watch?v=nH6WUTFmgg8, 70:30 total,
 * 1.23M views. ~47s fair-use commentary excerpt (~1.1% of source) per
 * docs/CLIP_LANE_WORKFLOW.md.
 *
 * Challenge-format headline per the number+challenge formula validated
 * this session (see [[project_cliplane_viral_formula]] memory): rather
 * than inventing a percentage Kunal never stated, this uses the real
 * concrete numbers from his own example (30 minutes / ₹200) as a direct
 * yes/no challenge to the viewer's own time-value math.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/kunalbb-clip4-words.json";

export const FPS = 30;
export const DURATION = Math.round(47.02 * FPS);

const LINES = [
  "So for example, if you go",
  "to any western country, you ask",
  "them what is your salary per",
  "hour, everybody knows. Because their first",
  "job was an hourly salary job.",
  "And even if their income grew,",
  "their math in their head is",
  "1 hour's salary. In India, if",
  "you ask anybody what is your",
  "income per hour, they have no",
  "clue. Because our first job was",
  "a monthly job and continues to",
  "be a monthly income. And therefore,",
  "we do not take good decisions",
  "with our time on an hourly",
  "basis. For example, if you find",
  "out that your salary per hour",
  "is 5000 rupees, does it make",
  "sense to spend 30 minutes to",
  "look for a 200 rupees discount",
  "for a flight ticket? And these",
  "questions are not asked because we",
  "don't have time.",
];

export const ClipKunalbbHourlyWage: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/kunalbb-clip4.mp4")}
    headline={
      <>
        WOULD YOU SPEND <span style={{ color: "#ff5a1f" }}>30 MINUTES</span> TO SAVE ₹200?
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "Hourly Wage Mindset",
      def: "Pricing your own time so you know what a decision actually costs you",
      startSeconds: 2,
      durationSeconds: 8,
    }}
    sourceLabel="SOURCE: THE RANVEER SHOW · YOUTUBE"
  />
);

/**
 * Kunal Shah on BeerBiceps Clip Lane #2. Source: "UNICORN CRED Founder
 * Kunal Shah's Powerful Tips For Wealth & Success | The Ranveer Show 72"
 * (BeerBiceps), https://youtube.com/watch?v=nH6WUTFmgg8, 70:30 total,
 * 1.23M views. ~52s fair-use commentary excerpt (~1.2% of source) per
 * docs/CLIP_LANE_WORKFLOW.md.
 *
 * Challenge-format headline per the number+challenge formula validated
 * this session (see [[project_cliplane_viral_formula]] memory): Kunal's
 * own line "99% of Indians have no clue what is capitalism or
 * socialism" is almost a direct restatement of the winning "only X% can
 * answer" pattern - reframed here as "only 1% can answer" to mirror it
 * exactly.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/kunalbb-clip2-words.json";

export const FPS = 30;
export const DURATION = Math.round(52.02 * FPS);

const LINES = [
  "Hmm. Oh shit. Okay, hold up.",
  "Can you explain capitalism and socialism",
  "really easily for the listener like",
  "in very basic terms? Capitalism is",
  "very simple. You use capital to",
  "produce more kids employ more people.",
  "The whole society focuses on wealth",
  "Innovation is rewarded disproportionately to one",
  "inventor and one manufacturer one businessman",
  "one industrialist if they do good",
  "stuff and therefore the overall wealth",
  "of society increases, right? But socialism",
  "unfortunately is just failed everywhere in",
  "the world and India is still",
  "not adopted to this is that",
  "where We say that everything is",
  "governed by the state. It's shared",
  "equally So if like if a",
  "patent is made in India, you",
  "don't get the benefit of it",
  "It is assumed to be a",
  "public code, right? And it's a",
  "complex topic, but the thing is",
  "99% of Indians have no clue",
  "what is capitalism or socialism",
];

export const ClipKunalbbCapitalismQuiz: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/kunalbb-clip2.mp4")}
    headline={
      <>
        ONLY <span style={{ color: "#ff5a1f" }}>1%</span> OF INDIANS CAN ANSWER THIS ECONOMICS QUESTION
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "Capitalism vs. Socialism",
      def: "Who owns the reward: the individual who creates it, or the state that shares it",
      startSeconds: 3,
      durationSeconds: 8,
    }}
    sourceLabel="SOURCE: THE RANVEER SHOW · YOUTUBE"
  />
);

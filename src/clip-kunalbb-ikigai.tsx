/**
 * Kunal Shah on BeerBiceps Clip Lane #5. Source: "UNICORN CRED Founder
 * Kunal Shah's Powerful Tips For Wealth & Success | The Ranveer Show 72"
 * (BeerBiceps), https://youtube.com/watch?v=nH6WUTFmgg8, 70:30 total,
 * 1.23M views. ~41s fair-use commentary excerpt (~1.0% of source) per
 * docs/CLIP_LANE_WORKFLOW.md.
 *
 * Challenge-format headline per the number+challenge formula validated
 * this session (see [[project_cliplane_viral_formula]] memory): a
 * "name this concept" challenge in the same mold as the
 * second-order-thinking clip that outperformed everything else -
 * closes on a self-aware joke about beating BeerBiceps at his own game,
 * a lighter tonal beat versus the four stat-heavy clips earlier in this
 * batch.
 *
 * Note: two whisper mis-hears fixed at the display-text level only
 * (word count/timing untouched): "Mani"/index-57-style artifact not
 * present here, but "their biceps" corrected to "Beer biceps" (the
 * host's own brand name) at word index 83 of the merged word list.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/kunalbb-clip5-words.json";

export const FPS = 30;
export const DURATION = Math.round(41.02 * FPS);

const LINES = [
  "There's a concept in Japan called",
  "as ikigai. It says that you",
  "have to do three things One",
  "stuff that you like One that",
  "you're likely to be good at",
  "and the third I'm assuming it's",
  "about what the world will pay",
  "you money for If everybody decides",
  "to be a youtuber YouTube, they",
  "hear a call And at the",
  "point is that we do not",
  "understand that some professions are fundamentally",
  "Limited for a few people to",
  "win How will you beat Beer",
  "biceps on podcast? He's been at",
  "it for five years Just because",
  "you said that I can make",
  "a career",
];

export const ClipKunalbbIkigai: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/kunalbb-clip5.mp4")}
    headline={
      <>
        CAN YOU NAME THE <span style={{ color: "#ff5a1f" }}>JAPANESE</span> CONCEPT FOR FINDING YOUR PURPOSE?
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "Ikigai",
      def: "The overlap of what you love, what you're good at, and what pays",
      startSeconds: 1,
      durationSeconds: 8,
    }}
    sourceLabel="SOURCE: THE RANVEER SHOW · YOUTUBE"
  />
);

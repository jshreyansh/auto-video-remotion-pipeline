/**
 * Kunal Shah on BeerBiceps Clip Lane #3. Source: "UNICORN CRED Founder
 * Kunal Shah's Powerful Tips For Wealth & Success | The Ranveer Show 72"
 * (BeerBiceps), https://youtube.com/watch?v=nH6WUTFmgg8, 70:30 total,
 * 1.23M views. ~51s fair-use commentary excerpt (~1.2% of source) per
 * docs/CLIP_LANE_WORKFLOW.md.
 *
 * Challenge-format headline per the number+challenge formula validated
 * this session (see [[project_cliplane_viral_formula]] memory): Kunal
 * poses the question directly to the listener ("think about it, the
 * answer is almost instant") before revealing the real 70-80% margin
 * figure on status goods like Gucci/Audi/iPhone - a built-in guess-it
 * moment, reframed as the headline challenge.
 *
 * Note: "Mani" and "Yawar" (whisper mis-hearing of Hindi slang, likely
 * "maal, yaar") corrected to "Maal, Yaar," at the display-text level
 * only - word count and timing unchanged, so caption sync is unaffected.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/kunalbb-clip3-words.json";

export const FPS = 30;
export const DURATION = Math.round(51.02 * FPS);

const LINES = [
  "And therefore, the motivation and margins",
  "exist in about status. Like, think",
  "about all your relatives. Am I",
  "likely to make money from them",
  "if I offer them status or",
  "convenience? Think about it. The answer",
  "is almost instant. What would be",
  "examples of status-driven businesses that have",
  "this status game at their core?",
  "Like, think about Maal Yaar, Shadi's",
  "clothes, right? iPhone, Audi, Cheshma. You'll",
  "be surprised, these have 70-80% gross",
  "margin because they make you look",
  "cool, right? The material cost is",
  "nothing. It'll probably be 30-40 rupees.",
  "But if you put a Gucci",
  "next to it, it'll probably sell",
  "for 5000, 25,000, 60,000.",
];

export const ClipKunalbbGucciMargin: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/kunalbb-clip3.mp4")}
    headline={
      <>
        CAN YOU GUESS WHY GUCCI HAS AN <span style={{ color: "#ff5a1f" }}>80%</span> PROFIT MARGIN?
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "Status Pricing",
      def: "Products priced for what they signal, not what they cost to make",
      startSeconds: 3,
      durationSeconds: 7,
    }}
    sourceLabel="SOURCE: THE RANVEER SHOW · YOUTUBE"
  />
);

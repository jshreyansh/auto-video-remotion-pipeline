/**
 * Perplexity Clip Lane #2. Source: "Perplexity CEO: Micron Will Be More
 * Valuable Than Meta & How Export Controls Helped Not Hurt China" (20VC
 * with Harry Stebbings), https://youtu.be/OxFyVcO1Yow. ~21s fair-use
 * commentary excerpt.
 *
 * The wildest single number in the interview: one engineer's misconfigured
 * agent loop reportedly cost Amazon half a billion dollars in a month.
 * Matches the number+challenge headline pattern from
 * [[project_cliplane_viral_formula]].
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/perplexity-amazon-mistake-words.json";

export const FPS = 30;
export const DURATION = Math.round(20.8 * FPS);

const LINES = [
  "If you look at like",
  "all these crazy stories of",
  "how there's this one engineer",
  "who got Amazon spend like",
  "half a billion dollars a",
  "month because of some stupid",
  "way they set up like",
  "agent loop inside Claude Code.",
  "Okay maybe that's a mistake",
  "but there are real engineers",
  "in Meta in other companies",
  "spending like 10 million a",
  "year per engineer on these.",
];

export const ClipPerplexityAmazonMistake: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/perplexity-amazon-mistake.mp4")}
    headline={
      <>
        ONE ENGINEER'S MISTAKE COST AMAZON <span style={{ color: "#ff5a1f" }}>$500 MILLION IN A MONTH</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "Agent Loop",
      def: "An AI agent repeatedly calling tools/models on its own, unattended",
      startSeconds: 8,
      durationSeconds: 8,
    }}
    sourceLabel="SOURCE: 20VC WITH HARRY STEBBINGS · YOUTUBE"
  />
);

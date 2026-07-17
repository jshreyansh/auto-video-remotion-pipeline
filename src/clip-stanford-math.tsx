/**
 * Stanford CS153 Clip Lane #4. Source: "Stanford CS153 Frontier Systems |
 * Scale, AGI, and the Future of Everything" (Stanford Online),
 * https://www.youtube.com/watch?v=F_7M4Hc-usM, 41:10 total. ~56s fair-use
 * commentary excerpt (~2.3% of source) per docs/CLIP_LANE_WORKFLOW.md -
 * Sam Altman on an OpenAI model disproving a long-standing Erdős problem
 * the day before this talk, and mathematicians asking "is math over?".
 * Picked as the wow-fact entry in the batch, next to the comedic,
 * origin-story, historical-analogy, and futurist-prediction clips.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/stanford-clip4-words.json";

export const FPS = 30;
export const DURATION = Math.round(56.01 * FPS);

const LINES = [
  "There are questions about your views on Yann",
  "LeCun's view that LLMs are dead-end.",
  "Um, first of all, in terms of achieving",
  "human level intelligence, these models have already far",
  "surpassed human intelligence in some ways, and then",
  "they're wildly worse than others. Like, for example,",
  "they seem much worse than people are at",
  "very long horizon kind of high judgment signal",
  "and tasks. On the other hand, yesterday, we",
  "had one of our models discover, disprove a",
  "conjecture, one of the Erdős problems that smart",
  "people had worked on for a long time.",
  "And a lot of people, a lot of",
  "smart scientists, I don't know if LeCun was",
  "one of them or not, had even quite",
  "recently said something like that was not going",
  "to happen. And then, like, the model just",
  "did it. And, you know, now you have",
  "all these mathematicians saying, like, is math over",
  "what does this mean for our field?",
  "So...",
];

const definitionCard = {
  term: "Erdős Problems",
  def: "Open math challenges from Paul Erdős, some unsolved for decades",
  startSeconds: 22,
  durationSeconds: 8,
};

export const ClipStanfordMath: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/stanford-clip4.mp4")}
    headline={
      <>
        THE AI BREAKTHROUGH THAT MADE MATHEMATICIANS ASK <span style={{ color: "#ff5a1f" }}>"IS MATH OVER?"</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={definitionCard}
    sourceLabel="SOURCE: STANFORD ONLINE · YOUTUBE"
  />
);

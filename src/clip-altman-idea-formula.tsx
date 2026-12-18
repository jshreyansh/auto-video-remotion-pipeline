/**
 * Clip-lane batch, 2026-08-01. Source: "Lecture 1 - How to Start a
 * Startup (Sam Altman, Dustin Moskovitz)" (YC Root Access),
 * https://www.youtube.com/watch?v=CBYhVcO4WgI (excerpt ~2:11-3:30).
 * ~79.1s fair-use commentary excerpt with definition-card
 * commentary layer. Combined-speaker lecture — headline/speaker tag
 * credits whichever of the two is actually talking in this excerpt, not
 * defaulted to one name (user direction, 2026-08-01). Per current batch
 * convention this skips the standard outro CTA narration/chips
 * (endCardOnly) — just the gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/altman-idea-formula-words.json";

export const FPS = 30;
export const DURATION = 2373;

const LINES = [
  "so the four areas you need a great",
  "idea a great product a great team and",
  "great execution these overlap somewhat but I'm going",
  "to have to talk about them somewhat individually",
  "to make it make sense you may still",
  "fail uh the outcome is something like idea",
  "times product time execution time team times luck",
  "where luck is a random number between 0",
  "and 10,000 uh literally that much but if",
  "you do really well on the fours you",
  "can control you have a good chance at",
  "at least some amount of success one of",
  "the exciting things about startups is that they",
  "are surprisingly even playing field young and inexperience",
  "you can do this old and very experienced",
  "you can do this too and one of",
  "the things that I particularly like about startups",
  "is that some of the things that are",
  "bad in other work situations like being poor",
  "and unknown are actually huge assets when when",
  "it comes to starting a startup before we",
  "jump in on the how I want to",
  "talk about why you should start a startup",
  "I'm somewhat hesitant to be doing this class",
  "at all because you should never start a",
  "startup just for the sake of doing so",
  "there are much easier ways to get rich",
  "and everyone who starts a startup always says",
  "always that they couldn't have imagined how hard",
  "and painful it was going to be you",
  "should only start a startup if you comp",
  "feel compelled by a particular problem and that",
  "you think starting a company is the best",
  "way to solve it the specific passion should",
  "come first and the startup second in fact",
];

export const ClipAltmanIdeaFormula: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/altman-idea-formula.mp4")}
    headline={
      <>
        SAM ALTMAN: <span style={{ color: "#ff5a1f" }}>"LUCK IS A RANDOM NUMBER BETWEEN 0 AND 10,000"</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Sam Altman", role: "President", company: "Y Combinator", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "THE STARTUP EQUATION", def: "Idea x Product x Execution x Team x Luck — Altman's real formula for startup outcomes, taught in Stanford's first-ever How to Start a Startup class", startSeconds: 2, durationSeconds: 12 }}
    sourceLabel='SOURCE: STANFORD UNIVERSITY · "HOW TO START A STARTUP" (2014) · YOUTUBE'
    endCardOnly
  />
);

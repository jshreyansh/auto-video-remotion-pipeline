/**
 * Weekend content-strategy experiment, 2026-08-02. Lane: ai-tech.
 * Hook style: shockstat. Source: "Lecture 1 - How to Start a Startup (Sam Altman, Dustin Moskovitz)" (YC Root Access), https://www.youtube.com/watch?v=CBYhVcO4WgI
 * (excerpt ~12:05-13:20). Same video/audio/captions/definitionCard as
 * the other 2 hook-style variants of this moment -- ONLY the headline
 * text differs, per this lane's controlled-variable methodology (see
 * experiments/weekend-strategy-log.json).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/altman-why-now-words.json";

export const FPS = 30;
export const DURATION = 2242;

const LINES = [
  "successful the exciting thing is there are probably",
  "more of these Tailwinds now than ever before",
  "as Mark andrion says software is eating the",
  "world um it's just everywhere they're like so",
  "many great ideas out there um and you",
  "just have to pick one and find one",
  "that you really care about another version of",
  "this that gets down to the same idea",
  "is PG's famous question why now why is",
  "this the perfect time for this particular idea",
  "and to start this particular company why couldn't",
  "it have been done two years ago and",
  "why will two years in the future be",
  "too late for the most successful startups we've",
  "been involved with they've all had a great",
  "idea great answer to this question and if",
  "you don't you should be at least somewhat",
  "suspicious about it in general it's best if",
  "you're building something that you yourself need you'll",
  "understand it much better than if you have",
  "to understand it by talking to a customer",
  "to build the very first version if you",
  "don't need it yourself and you're building something",
  "that someone else needs realize that you're at",
  "a big disadvantage and get very very close",
  "to your customers try to work in their",
  "office if you can and if not talk",
  "to them multiple times a day another somewhat",
  "counterintuitive thing about good startup ideas is that",
  "they're almost always very easy to explain and",
  "very easy to understand if it takes more",
  "than a sentence to explain what you're doing",
  "um it's almost always a sign that it's",
  "too complicated",
];

export const ClipAltmanWhyNowShockstat: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/altman-why-now.mp4")}
    headline={
      <>
        SAM ALTMAN: <span style={{ color: "#ff5a1f" }}>THE 2-YEAR WINDOW</span> FOR YOUR STARTUP IDEA
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[{ name: "Sam Altman", role: "President", company: "Y Combinator", showAtSeconds: 0.4 }]}
    definitionCard={{ term: "WHY NOW?", def: "Paul Graham's founder-timing test — the question every great YC startup can answer", startSeconds: 2, durationSeconds: 13 }}
    sourceLabel='SOURCE: STANFORD UNIVERSITY · "HOW TO START A STARTUP" (2014) · YOUTUBE'
    endCardOnly
  />
);

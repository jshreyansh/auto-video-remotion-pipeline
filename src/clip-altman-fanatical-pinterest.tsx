/**
 * Clip-lane batch, 2026-08-01. Source: "Lecture 1 - How to Start a
 * Startup (Sam Altman, Dustin Moskovitz)" (YC Root Access),
 * https://www.youtube.com/watch?v=CBYhVcO4WgI (excerpt ~21:22-22:52).
 * ~88.9s fair-use commentary excerpt with definition-card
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
import words from "../public/audio/clip-lane/altman-fanatical-pinterest-words.json";

export const FPS = 30;
export const DURATION = 2667;

const LINES = [
  "love the word fanatical comes up again and",
  "again when you listen to successful Founders talk",
  "about how they think about their product Founders",
  "talk about being fanatical in the way they",
  "care about the quality of the small details",
  "fanatical in getting the copy that they use",
  "to explain the product just right and fanatical",
  "in the way they think about customer support",
  "in fact one thing that correlates with success",
  "among the YC companies is the founders that",
  "hook up pagro duty to their ticketing system",
  "so that even if a user emails in",
  "the middle of the night when the founders",
  "are asleep they still get a response within",
  "an hour um companies actually do this in",
  "the early days these Founders feel physical pain",
  "when the product sucks and they want to",
  "wake up and fix it they don't ship",
  "crap and if they do they fix it",
  "very very quickly and it definitely takes some",
  "level of fanaticism to build a great product",
  "you need some users to help with the",
  "feedback cycle um but the way to get",
  "those users is manually you should go recruit",
  "them by hand um don't do things like",
  "buy Google ads in the early days to",
  "get initial users you don't need very many",
  "you just need ones that will give you",
  "feedback every day and eventually love your product",
  "so instead of trying to get them on",
  "Google AdWords just find a few people in",
  "the world that will be good users recruit",
  "them by hand Ben Silverman uh when everyone",
  "thought Pinterest was a joke recruited the initial",
  "Pinterest users by chatting up strangers in coffee",
  "shops he really did he just walked around",
  "Palo Alto and said will you please use",
  "my product um he also used to run",
  "around the Apple Store in Palo Alto and",
  "he would like set all the browsers to",
  "the Pinterest home page real quick before they",
  "caught him and kicked him out um so",
  "then when people walked in there they're like",
  "oh what is this um",
];

export const ClipAltmanFanaticalPinterest: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/altman-fanatical-pinterest.mp4")}
    headline={
      <>
        SAM ALTMAN: PINTEREST'S FOUNDER GOT HIS FIRST USERS BY <span style={{ color: "#ff5a1f" }}>CHATTING UP STRANGERS IN COFFEE SHOPS</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Sam Altman", role: "President", company: "Y Combinator", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "\"DOING THINGS THAT DON'T SCALE\"", def: "Ben Silverman personally recruited Pinterest's earliest users in Palo Alto cafes and set store computers to the Pinterest homepage — a Paul Graham essay concept", startSeconds: 2, durationSeconds: 14 }}
    sourceLabel='SOURCE: STANFORD UNIVERSITY · "HOW TO START A STARTUP" (2014) · YOUTUBE'
    endCardOnly
  />
);

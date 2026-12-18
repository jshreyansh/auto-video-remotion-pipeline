/**
 * Clip-lane batch, 2026-08-01. Source: "Lecture 1 - How to Start a
 * Startup (Sam Altman, Dustin Moskovitz)" (YC Root Access),
 * https://www.youtube.com/watch?v=CBYhVcO4WgI (excerpt ~8:17-10:02).
 * ~104.1s fair-use commentary excerpt with definition-card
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
import words from "../public/audio/clip-lane/altman-bad-ideas-words.json";

export const FPS = 30;
export const DURATION = 3123;

const LINES = [
  "at the hardest part about coming up with",
  "great ideas is that the best ideas often",
  "look terrible at the beginning the 13th search",
  "engine and without all the features of a",
  "web portal most people thought that was pointless",
  "search was done and anyway didn't matter that",
  "much portals were where the value was at",
  "the 10th social network and limited only to",
  "college students with no money also terrible Myspace",
  "had won and who wants college students as",
  "customers or a way to stay on Strangers",
  "couches that just sounds terrible all around these",
  "all sounded really bad but they turned out",
  "to be good if they had sounded really",
  "good there would have been too many people",
  "working on them as Peter te is going",
  "to discuss in the fifth class you want",
  "an idea that turns into a monopoly but",
  "you can't get a monopoly in a big",
  "big market right away too much competition for",
  "that you have to find a small Market",
  "in which you can get a monopoly and",
  "then quickly expand this is why some great",
  "startup ideas look really bad at the beginning",
  "it's good if you can say something like",
  "today only the small subset of users are",
  "going to use my product but I'm going",
  "to get all of them and in the",
  "future almost everyone will use my product here's",
  "a theme that's going to come up a",
  "lot you need conviction in your own beliefs",
  "and a willingness to ignore others naysaying the",
  "hard part is that this is a very",
  "fine line there's right on one side of",
  "it and crazy on the other but keep",
  "in mind that if you do come up",
  "with a great idea most people are going",
  "to think it's bad you should be happy",
  "about that means they won't compete with you",
  "this is also a reason why it's not",
  "usually dangerous to tell people about your idea",
  "the truly good ideas don't sound like they're",
  "worth stealing you want an idea about which",
  "you can say I know it sounds like",
  "a bad idea but here's specifically why it's",
  "actually a great one you want to sound",
  "crazy but you want to actually be right",
  "and you want an idea that not many",
  "other people",
];

export const ClipAltmanBadIdeas: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/altman-bad-ideas.mp4")}
    headline={
      <>
        SAM ALTMAN: THE BEST STARTUP IDEAS ALL <span style={{ color: "#ff5a1f" }}>SOUNDED TERRIBLE AT FIRST</span> — GOOGLE, FACEBOOK, AIRBNB
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Sam Altman", role: "President", company: "Y Combinator", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "UNPOPULAR BUT RIGHT", def: "Altman's rule for spotting a great idea: if it sounds obviously good, too many people are already working on it", startSeconds: 2, durationSeconds: 13 }}
    sourceLabel='SOURCE: STANFORD UNIVERSITY · "HOW TO START A STARTUP" (2014) · YOUTUBE'
    endCardOnly
  />
);

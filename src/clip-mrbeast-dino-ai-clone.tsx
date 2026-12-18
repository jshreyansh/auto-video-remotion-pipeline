/**
 * Clip-lane batch, 2026-07-21. Source: "Joe Rogan Experience #2527 -
 * MrBeast", https://youtu.be/rTKu9wxEFFo (excerpt ~88:39-89:28). ~49.7s
 * fair-use commentary excerpt with definition-card commentary layer.
 * Per user direction this batch skips the standard outro CTA narration/
 * chips (endCardOnly) — just the gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/mrbeast-dino-ai-clone-words.json";

export const FPS = 30;
export const DURATION = Math.round(49.7 * FPS);

const LINES = [
  "So, I just took all the transcripts",
  "of like a hundred of his YouTube",
  "videos and I just put it into",
  "Gemini and uh and I was just",
  "like, \"Hey, you know, uh respond to",
  "me based how this person would and",
  "talk to me like this person would",
  "and like what would this person say",
  "in this scenario and then when I",
  "was like playing a game, I would",
  "just ask a question like the the",
  "player's name is Dino, whatever.\" But, uh",
  "and so I called it dino.io. And",
  "I'd be like, \"What would dino.io do",
  "here?\" And it was pretty funny because",
  "it would respond just like him because",
  "it had so many like uh words",
  "from all his videos, like dozens of",
  "hours. And it it was uh and",
  "like uh I know one of Dino's",
  "friends, his name is Chay. And I",
  "was like, \"Would you take a bullet",
  "for Chay?\" And Dino's like a very",
  "analytical guy. And like the AI was",
  "like, \"Well, it depends. Is it in",
  "the foot? Is it in the chest?\"",
  "And it responded exactly how like my",
  "my friend would like to a tea",
  "like with his same mannerisms and everything.",
  "I was like, \"This is crazy.\" Like",
  "this is absolutely insane.",
];

export const ClipMrbeastDinoAiClone: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/mrbeast-dino-ai-clone.mp4")}
    headline={
      <>
        MRBEAST BUILT AN AI CLONE OF HIS FRIEND — <span style={{ color: "#ff5a1f" }}>THEN TESTED IT</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "MrBeast (Jimmy Donaldson)", role: "YouTuber & Entrepreneur", company: "Beast Industries", showAtSeconds: 0.3 },
    ]}
    definitionCard={{ term: "DINO.IO", def: "An AI trained on 100 YouTube videos to mimic a friend's voice and personality", startSeconds: 3, durationSeconds: 11 }}
    sourceLabel="SOURCE: THE JOE ROGAN EXPERIENCE #2527 · YOUTUBE"
    endCardOnly
  />
);

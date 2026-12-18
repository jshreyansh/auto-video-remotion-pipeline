/**
 * Clip-lane batch, 2026-07-29. Source: "Sam Altman: Never a Better Time to
 * Do a Startup" (Y Combinator), https://youtu.be/ZIaOBAjvc38 (excerpt
 * ~21:17-21:46). ~28.5s fair-use commentary excerpt with
 * definition-card commentary layer. Per current batch convention this
 * skips the standard outro CTA narration/chips (endCardOnly) — just the
 * gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/altman-twitter_haters-words.json";

export const FPS = 30;
export const DURATION = 856;

const LINES = [
  "it is very hard to run YC or",
  "run a startup or, you know, create like",
  "an actual thing of value in the world.",
  "It is very easy to go take shots",
  "on Twitter and make a sarcastic comment and",
  "get a lot of likes and feel like",
  "you're doing something really important and sticking it",
  "to the man and being like, \"Gary, haha,",
  "I got you, you idiot.\" Um, and and",
  "it will poison your soul. It is a",
  "morally bankrupt thing to do. Um,",
];

export const ClipAltmanTwitterHaters: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/altman-twitter_haters.mp4")}
    headline={
      <>
        SAM ALTMAN'S BRUTAL TAKE ON TWITTER TROLLS: <span style={{ color: "#ff5a1f" }}>"IT WILL POISON YOUR SOUL"</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Sam Altman", role: "Co-Founder & CEO", company: "OpenAI", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "\"GARY\"", def: "Garry Tan, YC's current President — the target of the Twitter jokes Altman is defending him from here", startSeconds: 2, durationSeconds: 9 }}
    sourceLabel='SOURCE: Y COMBINATOR · "STARTUP SCHOOL 2026" · YOUTUBE'
    endCardOnly
  />
);

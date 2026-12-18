/**
 * Clip-lane batch, 2026-07-29. Source: "Sam Altman: Never a Better Time to
 * Do a Startup" (Y Combinator), https://youtu.be/ZIaOBAjvc38 (excerpt
 * ~38:06-38:51). ~44.2s fair-use commentary excerpt with
 * definition-card commentary layer. Per current batch convention this
 * skips the standard outro CTA narration/chips (endCardOnly) — just the
 * gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/altman-message_bottle-words.json";

export const FPS = 30;
export const DURATION = 1327;

const LINES = [
  "it's all going to work out. like I",
  "it was you know it feels like such",
  "a crazy it is a crazy and a",
  "very stressful thing to do a startup and",
  "you know my first startup like didn't work",
  "out great and it was like a sort",
  "of difficult time in my life but it",
  "one of the thing I think this many",
  "people say this as they like look back",
  "on the early part of their career you",
  "can make a lot of mistakes you can",
  "fail at stuff like the tech industry in",
  "particular is very forgiving of this and I",
  "would have just Like I wish I could",
  "have like told myself to like have all",
  "the drive and the ambition, but just like",
  "be a little happier along the way and",
  "trust that like eventually it was going to",
  "be okay because it feels so difficult and",
  "scary and painful in the moment.",
];

export const ClipAltmanMessageBottle: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/altman-message_bottle.mp4")}
    headline={
      <>
        SAM ALTMAN'S ADVICE TO HIS <span style={{ color: "#ff5a1f" }}>20-YEAR-OLD SELF</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Sam Altman", role: "Co-Founder & CEO", company: "OpenAI", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "MESSAGE IN A BOTTLE", def: "Asked what he'd tell himself right before joining Y Combinator and starting OpenAI", startSeconds: 1, durationSeconds: 9 }}
    sourceLabel='SOURCE: Y COMBINATOR · "STARTUP SCHOOL 2026" · YOUTUBE'
    endCardOnly
  />
);

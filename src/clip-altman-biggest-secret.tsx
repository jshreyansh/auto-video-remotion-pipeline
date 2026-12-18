/**
 * Clip-lane batch, 2026-07-29. Source: "Sam Altman: Never a Better Time to
 * Do a Startup" (Y Combinator), https://youtu.be/ZIaOBAjvc38 (excerpt
 * ~13:09-14:44). ~94.1s fair-use commentary excerpt with
 * definition-card commentary layer. Per current batch convention this
 * skips the standard outro CTA narration/chips (endCardOnly) — just the
 * gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/altman-biggest_secret-words.json";

export const FPS = 30;
export const DURATION = 2824;

const LINES = [
  "For years at OpenAI, it felt like we",
  "knew the biggest secret in the world. Everybody",
  "was calling us an idiot. Uh, and we",
  "had increasing data points to convince ourselves we",
  "weren't delusional. And it was very frustrating. It",
  "was extremely frustrating. Um, but it looking back",
  "it was like an incredible gift because it",
  "meant we didn't have this like massive competitors",
  "and we had time to do our research",
  "and build our stuff and build our company.",
  "Um, and I've since noticed that this is",
  "the case for like a a lot of",
  "companies in different ways. They they end up",
  "doing something that other people that like experts",
  "in the field or the industry are convinced",
  "is a very bad idea. Um, and on",
  "the other side of this, if you're starting",
  "the same startup as everybody else, it's like",
  "you get a lot of hype and you",
  "can raise a lot of money, but it's",
  "it's sort of like those are much less",
  "frequently the big option, the big outcomes. So,",
  "if I were you all, I would figure",
  "out what the really big brand new thing",
  "is that is possible now that wasn't possible",
  "a few years ago. In our case, it",
  "was no AI had really been working and",
  "then the deep learning magic moment happened and",
  "the world didn't update enough. the world. This",
  "is another great PGism. The world does not",
  "understand how to intuitit exponentials and so they",
  "missed this one. There's got to be new",
  "exponentials forming right now. I don't know what",
  "they are. But if you can figure those",
  "out and if you can develop continuing conviction",
  "based on more data, be grateful that the",
  "world doesn't understand. They will eventually. This is",
  "like a huge superpower.",
];

export const ClipAltmanBiggestSecret: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/altman-biggest_secret.mp4")}
    headline={
      <>
        SAM ALTMAN ON OPENAI'S EARLY YEARS: <span style={{ color: "#ff5a1f" }}>"EVERYBODY WAS CALLING US AN IDIOT"</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Sam Altman", role: "Co-Founder & CEO", company: "OpenAI", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "CONTRARIAN CONVICTION", def: "Betting years of work on something the whole field says is wrong — Altman's advice for finding the next big thing", startSeconds: 3, durationSeconds: 12 }}
    sourceLabel='SOURCE: Y COMBINATOR · "STARTUP SCHOOL 2026" · YOUTUBE'
    endCardOnly
  />
);

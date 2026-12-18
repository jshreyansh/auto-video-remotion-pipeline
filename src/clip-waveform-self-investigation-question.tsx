/**
 * Weekend content-strategy experiment, 2026-08-02. Lane: tech-news.
 * Hook style: question. Source: "Apple is Suing OpenAI!" (Waveform Clips), https://www.youtube.com/watch?v=y-gqIq__29E
 * (excerpt ~7:15-7:58). Same video/audio/captions/definitionCard as
 * the other 2 hook-style variants of this moment -- ONLY the headline
 * text differs, per this lane's controlled-variable methodology (see
 * experiments/weekend-strategy-log.json).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/waveform-self-investigation-words.json";

export const FPS = 30;
export const DURATION = 1427;

const LINES = [
  "I would like to remind everybody that currently",
  "on the iPhone there is an open AI",
  "ask chat GPT integration. [laughter] They were supposed",
  "to be friends. Yeah. Buddy buddy. Really awkward.",
  "Yeah. Oh, but then this morning, don't worry",
  "everyone, we have a resolution to this already.",
  "Really? Uh yes, hold on. Where did I",
  "post this? Um open AI says it has",
  "seen no evidence supporting Apple's trade secret theft",
  "claims. Oh. They've they've investigated themselves. I've conducted",
  "an investigation [laughter] an investigation and found nothing",
  "wrong. Oh, that's crazy. Okay, well. This is",
  "ridiculous. I guess they can just They can",
  "just This is a company that stole everything",
  "but they're like, \"Wait, we [laughter] We didn't",
  "take that out. Yeah, we literally told took",
  "everything but we didn't But guys, we already",
  "built so many things on the things we",
  "stole. Do you think we could just use",
  "it",
];

export const ClipWaveformSelfInvestigationQuestion: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/waveform-self-investigation.mp4")}
    headline={
      <>
        IF A COMPANY INVESTIGATES ITSELF <span style={{ color: "#ff5a1f" }}>AND FINDS NOTHING WRONG,</span> DO YOU BELIEVE IT?
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{ term: "SELF-INVESTIGATED", def: "OpenAI's public response to Apple's trade-secret lawsuit: an internal investigation that cleared itself of wrongdoing", startSeconds: 1, durationSeconds: 12 }}
    sourceLabel='SOURCE: WAVEFORM: THE MKBHD PODCAST · YOUTUBE'
    endCardOnly
  />
);

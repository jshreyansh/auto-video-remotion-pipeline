/**
 * Weekend content-strategy experiment, 2026-08-02. Lane: ai-tech.
 * Hook style: shockstat. Source: "Competition is for Losers with Peter Thiel (How to Start a Startup 2014: 5)" (Y Combinator), https://www.youtube.com/watch?v=3Fx5Q8xGU8k
 * (excerpt ~23:45-24:51). Same video/audio/captions/definitionCard as
 * the other 2 hook-style variants of this moment -- ONLY the headline
 * text differs, per this lane's controlled-variable methodology (see
 * experiments/weekend-strategy-log.json).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/thiel-paypal-dcf-words.json";

export const FPS = 30;
export const DURATION = 1952;

const LINES = [
  "I did this exercise at PayPal in March",
  "of 2001 we had been in business for",
  "about 27 months and um and we sort",
  "of had you know the growth rate was",
  "100% a year we were discounting future cash",
  "flows by about 30% and it turned out",
  "that about 3/4 of the value of the",
  "business as of 2001 came from cash flows",
  "in years 2011 and Beyond and um and",
  "whenever you do the math on any of",
  "these tech companies you get to an answer",
  "that's something like that so if you are",
  "trying to analyze any of the tech companies",
  "in Silicon Valley Airbnb Twitter uh Facebook um",
  "any emerging internet companies all the ones in",
  "y combinator um the math tells you that",
  "three qus 80 85% of the value is",
  "coming from cash flows in years 2024 and",
  "Beyond it's very very far in the future",
  "and uh and so one of the things",
  "that uh we always overvalue in Silicon Valley",
  "is growth rates and we undervalue durability because",
  "uh growth is something you can measure in",
  "the here and now and you can always",
  "track that very precisely",
];

export const ClipThielPaypalDcfShockstat: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/thiel-paypal-dcf.mp4")}
    headline={
      <>
        PETER THIEL: <span style={{ color: "#ff5a1f" }}>75% OF PAYPAL'S VALUE</span> CAME FROM A DECADE IN THE FUTURE
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[{ name: "Peter Thiel", role: "Co-Founder", company: "PayPal & Palantir", showAtSeconds: 0.4 }]}
    definitionCard={{ term: "THE DCF TEST", def: "A discounted cash flow analysis Thiel ran on PayPal in 2001 -- most of a great company's value sits a decade or more in the future, not in its current growth rate", startSeconds: 2, durationSeconds: 14 }}
    sourceLabel='SOURCE: STANFORD UNIVERSITY · "HOW TO START A STARTUP" (2014) · YOUTUBE'
    endCardOnly
  />
);

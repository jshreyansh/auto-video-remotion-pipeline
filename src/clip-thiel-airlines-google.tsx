/**
 * Clip-lane batch, 2026-07-31. Source: "Competition is for Losers with
 * Peter Thiel (How to Start a Startup 2014: 5)" (Y Combinator),
 * https://www.youtube.com/watch?v=3Fx5Q8xGU8k (excerpt ~2:21-3:35). ~74.4s
 * fair-use commentary excerpt with definition-card commentary layer. Per
 * current batch convention this skips the standard outro CTA
 * narration/chips (endCardOnly) — just the gradient + end-card text, no
 * voiceover.
 *
 * Music volume lowered further than the shared -20dB default (user
 * direction, 2026-07-31): this excerpt is a lecture-hall stage recording
 * (a static presentation slide, not a close-mic'd interview), so the
 * music bed needed to sit further back than usual.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/thiel-airlines_google-words.json";

export const FPS = 30;
export const DURATION = 2233;

const LINES = [
  "there's 195 billion in uh domestic revenues in",
  "201 uh 2012 Google had uh just north",
  "of 50 billion um and and so and",
  "certainly sort of on some intuitive level if",
  "you said uh if you were given a",
  "choice and said well do you want to",
  "get rid of a all air travel or",
  "do you want to get rid of your",
  "ability to use search engines the intuition would",
  "be that air travel is something that's more",
  "important than search and this is of course",
  "just the domestic numbers if you looked at",
  "this globally um airlines are much much bigger",
  "than um than uh than than than than",
  "search or than Google is but uh but",
  "the profit margins are quite a bit less",
  "uh you know they were marginally profitable in",
  "2012 12 uh I think the entire 100-year",
  "history of the airline industry the cumulative profits",
  "in the US have been approximately zero know",
  "companies make money they episodically go bankrupt they",
  "get recapitalized and you sort of cycle and",
  "and repeat and this is reflected in you",
  "know the the combined market capitalization of the",
  "of the airline Industries maybe uh something um",
  "of the US airline industry something like a",
  "quarter that of Google so so uh you",
  "have you have a search engine much much",
  "smaller than than air travel but much more",
  "valuable and I think this this reflects these",
  "very different uh valuations",
];

export const ClipThielAirlinesGoogle: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/thiel-airlines_google.mp4")}
    musicVolumeDb={-26}
    headline={
      <>
        PETER THIEL: <span style={{ color: "#ff5a1f" }}>"A SEARCH ENGINE MUCH SMALLER THAN AIR TRAVEL — BUT MUCH MORE VALUABLE"</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Peter Thiel", role: "Co-Founder", company: "PayPal & Palantir", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "COMPETITION IS FOR LOSERS", def: "Thiel's 2014 Stanford lecture (CS183B) — arguing monopolies, not competition, are where real value gets created", startSeconds: 2, durationSeconds: 12 }}
    sourceLabel='SOURCE: Y COMBINATOR · "HOW TO START A STARTUP" (2014) · YOUTUBE'
    endCardOnly
  />
);

/**
 * Weekend content-strategy experiment, 2026-08-02. Lane: ai-tech.
 * Hook style: reframe. Source: "Competition is for Losers with Peter Thiel (How to Start a Startup 2014: 5)" (Y Combinator), https://www.youtube.com/watch?v=3Fx5Q8xGU8k
 * (excerpt ~16:16-18:39). Same video/audio/captions/definitionCard as
 * the other 2 hook-style variants of this moment -- ONLY the headline
 * text differs, per this lane's controlled-variable methodology (see
 * experiments/weekend-strategy-log.json).
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/thiel-small-markets-words.json";

export const FPS = 30;
export const DURATION = 4302;

const LINES = [
  "the Facebook version of this I always give",
  "is that uh you know the initial Market",
  "at Facebook was 10,000 people at Harvard it",
  "went from 0 to 60% market share in",
  "10 days that was a very auspicious start",
  "um the way this gets analyzed in Business",
  "Schools is always um that's ridiculous it's such",
  "a small Market it can't have any value",
  "at all and so I think the business",
  "school analysis of Facebook early on or of",
  "PayPal early on or of eBay early on",
  "is that the markets were perhaps so small",
  "as to have uh almost no value uh",
  "and they they would have had little value",
  "had they stayed small but it turned out",
  "there were ways to then grow them concentrically",
  "and that's what made them uh that's what",
  "made them so valuable um now I think",
  "the opposite version of this is always where",
  "you have super big markets and um and",
  "I there's so much so many different things",
  "that went wrong with all the clean tech",
  "companies in the last decade but uh but",
  "one one theme that ran through almost all",
  "of them was they all started with massive",
  "markets and every clean tech PowerPoint presentation that",
  "one saw in the Years 2005 to 2008",
  "which was sort of the clean tech bubble",
  "in in Silicon Valley started with we're in",
  "the energy Market we're in a market that's",
  "measured in hundreds of billions or trillions of",
  "dollars and um and then you know once",
  "you're sort of a a minnow in a",
  "vast ocean um that's not a good place",
  "to be that means that you have tons",
  "of competitors and you don't even know who",
  "all the competitors are and so you want",
  "to be you know you want to be",
  "a one-of-a-kind company where it's the only one",
  "in a small ecosystem you don't want to",
  "be the fourth online pet food company you",
  "don't want to be the 10th thin film",
  "solar panel company you don't want to be",
  "the 100th restaurant in paloalto um you know",
  "restaurant industry is a trillion dollar industry so",
  "if you do a market size analysis youd",
  "include restaurants are a fantastic business to go",
  "into and it's often large markets large existing",
  "markets typically mean that you have uh tons",
  "of competition very very hard to uh to",
  "differentiate so the first very counterintuitive int uh",
  "idea is is to go after small markets",
  "often markets that are so small people don't",
  "even notice them they don't think they make",
  "sense that's where you get a foothold and",
  "then um and then if those markets are",
  "able to expand you can scale into a",
  "big monopo business",
];

export const ClipThielSmallMarketsReframe: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/thiel-small-markets.mp4")}
    headline={
      <>
        PETER THIEL: <span style={{ color: "#ff5a1f" }}>THE MARKET "TOO SMALL TO MATTER"</span> IS WHERE MONOPOLIES ARE BORN
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[{ name: "Peter Thiel", role: "Co-Founder", company: "PayPal & Palantir", showAtSeconds: 0.4 }]}
    definitionCard={{ term: "START SMALL, WIN BIG", def: "Thiel's monopoly playbook: Facebook, PayPal and eBay all began in markets so small that Wall Street and business schools dismissed them as worthless", startSeconds: 2, durationSeconds: 14 }}
    sourceLabel='SOURCE: STANFORD UNIVERSITY · "HOW TO START A STARTUP" (2014) · YOUTUBE'
    endCardOnly
  />
);

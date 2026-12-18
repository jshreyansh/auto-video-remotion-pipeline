/**
 * Clip-lane batch, 2026-07-21. Source: "Joe Rogan Experience #2527 -
 * MrBeast", https://youtu.be/rTKu9wxEFFo (excerpt ~156:08-157:01). ~53s
 * fair-use commentary excerpt with definition-card commentary layer.
 * Per user direction this batch skips the standard outro CTA narration/
 * chips (endCardOnly) — just the gradient + end-card text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/mrbeast-child-labor-reveal-words.json";

export const FPS = 30;
export const DURATION = Math.round(53.0 * FPS);

const LINES = [
  "Yeah. Do you know that there's over",
  "a million kids that work in illegal",
  "child labor on cacao farms? Wow. Yeah.",
  "Where? Uh in West Africa. So, Ivory-Coast",
  "in Ghana, which is where like majority",
  "of the world's cacao comes from, that's",
  "uh there's rampant child labor. You can",
  "ask perplexity. I'd love for you to",
  "pull up data so we can see",
  "it that I'm not just making it",
  "up. And when um I think when",
  "I last came on here, it was",
  "right after I started a chocolate company.",
  "And I had no idea like how",
  "bad it was. And the last few",
  "years I've been trying to figure out",
  "how we can build our own supply",
  "chain where we can actually get kids",
  "out of illegal child labor. And there's",
  "it's like really I don't know if you're",
  "interested in it, but there's like a",
  "lot of stuff I'd love to share",
  "on that. No, that's very cool. Yeah.",
  "So um basically if if just ask",
  "perplexity how many kids work in child",
  "labor in West Africa on cacao farms",
  "uh and uh right here uh 1.5",
  "to 1.8 million people or children. Wow.",
  "Yeah. It's uh it's pretty wild and",
  "I had no idea. And like it",
  "it's like been like this for decades.",
];

export const ClipMrbeastChildLaborReveal: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/mrbeast-child-labor-reveal.mp4")}
    headline={
      <>
        OVER A MILLION KIDS ARE IN <span style={{ color: "#ff5a1f" }}>ILLEGAL CHILD LABOR</span> FOR YOUR CHOCOLATE
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "MrBeast (Jimmy Donaldson)", role: "YouTuber & Entrepreneur", company: "Beast Industries", showAtSeconds: 0.3 },
    ]}
    definitionCard={{ term: "CACAO CHILD LABOR", def: "~1.5-1.8M children work in illegal labor on West African cacao farms", startSeconds: 6, durationSeconds: 12 }}
    sourceLabel="SOURCE: THE JOE ROGAN EXPERIENCE #2527 · YOUTUBE"
    endCardOnly
  />
);

/**
 * Clip-lane batch, 2026-08-01. Source: "Lecture 1 - How to Start a
 * Startup (Sam Altman, Dustin Moskovitz)" (YC Root Access),
 * https://www.youtube.com/watch?v=CBYhVcO4WgI (excerpt ~35:57-38:14).
 * ~135.8s fair-use commentary excerpt with definition-card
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
import words from "../public/audio/clip-lane/moskovitz-equity-math-words.json";

export const FPS = 30;
export const DURATION = 4075;

const LINES = [
  "well so let's examine when this might be",
  "true um so I'll explain these tables uh",
  "they're a little complex but let's focus on",
  "the left first um so these this is",
  "just explaining Dropbox and Facebook these are their",
  "current valuations um and this is how much",
  "money you might make as uh employee number",
  "100 coming into these companies um especially if",
  "you're uh like an exper a relatively experienced",
  "engineer like you have like 5 years of",
  "of Industry experience you're pretty likely to have",
  "an offer that's around 10 basis points um",
  "so if you joined Dropbox a couple years",
  "ago the upside you'd have already locked in",
  "is about 10 million there's plenty more growth",
  "from there if you leave in the company",
  "um if you joined Facebook a couple years",
  "into its existence you made $200 million this",
  "is a huge number uh and if you",
  "um even if you joined Facebook as employee",
  "number 1,000 so you joined it in like",
  "2009 uh you still made $20 million that's",
  "a giant number uh and that's how you",
  "should be benchmarking when you're thinking about what",
  "might I make as an entrepreneur so moving",
  "over to the table on the right uh",
  "these are two theoretical companies you might start",
  "um so Uber for pet sitting pretty good",
  "idea um if you're if you're really well",
  "suited to this you might have a really",
  "good shot at building a $100 million company",
  "uh and then your share of that company",
  "is pretty likely to be about 10% um",
  "this certainly fluctuates some Founders have a lot",
  "more than this some have a lot less",
  "but after multiple rounds of dilution uh multiple",
  "rounds of option table uh uh option pool",
  "creation you're pretty likely to end up about",
  "here um if you have more than this",
  "I'd recommend Sam's post on like the equity",
  "uh split between Founders and employees you probably",
  "should be giving out more um and then",
  "uh but uh so basically if you're extremely",
  "confident about building this $100 million business which",
  "is a big ask um it should go",
  "without saying that you should have a lot",
  "more confidence in Facebook in 2009 or Dropbox",
  "in 2014 then you might um for a",
  "startup that doesn't even exist yet um then",
  "this is worth doing so if you have",
  "a $100 million idea and you're pretty confident",
  "you can execute it I would consider that",
  "uh if you think you're the right entrepreneur",
  "to build Uber Uber for space travel that's",
  "a really huge idea2 billion idea uh you're",
  "actually going to have a pretty good return",
  "for that you should definitely do that um",
  "this is",
];

export const ClipMoskovitzEquityMath: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/moskovitz-equity-math.mp4")}
    headline={
      <>
        DUSTIN MOSKOVITZ: JOINING FACEBOOK IN 2009 AS EMPLOYEE #1,000 <span style={{ color: "#ff5a1f" }}>STILL MADE YOU $20 MILLION</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Dustin Moskovitz", role: "Co-Founder", company: "Facebook & Asana", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "THE REAL EQUITY MATH", def: "Early Dropbox/Facebook employees made $10M-$200M without founding anything — Moskovitz's benchmark for what a startup actually needs to be worth to beat joining a winner", startSeconds: 2, durationSeconds: 14 }}
    sourceLabel='SOURCE: STANFORD UNIVERSITY · "HOW TO START A STARTUP" (2014) · YOUTUBE'
    endCardOnly
  />
);

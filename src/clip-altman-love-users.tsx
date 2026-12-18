/**
 * Clip-lane batch, 2026-08-01. Source: "Lecture 1 - How to Start a
 * Startup (Sam Altman, Dustin Moskovitz)" (YC Root Access),
 * https://www.youtube.com/watch?v=CBYhVcO4WgI (excerpt ~17:04-19:07).
 * ~125.2s fair-use commentary excerpt with definition-card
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
import words from "../public/audio/clip-lane/altman-love-users-words.json";

export const FPS = 30;
export const DURATION = 3757;

const LINES = [
  "jobs something that we say at YC a",
  "lot is that it's better to build a",
  "small number it's better to build something that",
  "a small number of users love than a",
  "large number of users like of course it'd",
  "be best to build something that a small",
  "number of users love but opportunities to do",
  "that for V1 are rare and they're usually",
  "not available to startups so in practice you",
  "end up choosing either the gray or the",
  "orange you make something that a lot of",
  "users like a little bit or something that",
  "a small number of users like love a",
  "lot and this is a very important piece",
  "of advice build something that a small number",
  "of users love it's much easier to expand",
  "from something that a small number of people",
  "love to something that a lot of people",
  "love then from something that a lot of",
  "people like to a lot of people love",
  "if you get this right you can get",
  "a lot of other things wrong if you",
  "don't get this right you can get everything",
  "else right and you'll probably still fail so",
  "when you start on a startup this is",
  "the only thing you need to care about",
  "until it's working okay sure so you have",
  "a choice in a startup the best thing",
  "of all worlds would be to build a",
  "product that a lot of people really love",
  "um in practice you can't usually do that",
  "because a big company if there's an opportunity",
  "like that Google or Facebook will do it",
  "so there's like a limit to the area",
  "under the curve of what you can build",
  "and you can either build something that a",
  "lot of users like a little bit uh",
  "or you can build something that a small",
  "number of users love a lot and like",
  "the total amount of Love is the same",
  "it's just a question of How It's distributed",
  "um and there's like this law of conservation",
  "of how much happiness you can put into",
  "the world with the first product of a",
  "startup um and so startups always struggle with",
  "which of those two they should go and",
  "they seem equal right because the area under",
  "the curve is the same um but we've",
  "seen this time in again that they're not",
  "and that it's so much easier to expand",
  "once you've got something that some people love",
  "you can expand that something that a lot",
  "of other people love but if you only",
  "get ambivalence or sort of like weak enthusiasm",
  "and then try to expand that you'll never",
  "get up to a lot of people loving",
  "it so the advice is uh find a",
  "small group of users and make them really",
  "love what you're doing does that make sense",
  "all",
];

export const ClipAltmanLoveUsers: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/altman-love-users.mp4")}
    headline={
      <>
        SAM ALTMAN: WHY IT'S BETTER TO HAVE 100 USERS WHO <span style={{ color: "#ff5a1f" }}>LOVE YOU</span> THAN 10,000 WHO JUST "LIKE" YOU
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Sam Altman", role: "President", company: "Y Combinator", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: "THE LOVE VS. LIKE TRADEOFF", def: "Altman's core YC advice: it's far easier to expand from a small group who love your product than from a large group who merely like it", startSeconds: 2, durationSeconds: 14 }}
    sourceLabel='SOURCE: STANFORD UNIVERSITY · "HOW TO START A STARTUP" (2014) · YOUTUBE'
    endCardOnly
  />
);

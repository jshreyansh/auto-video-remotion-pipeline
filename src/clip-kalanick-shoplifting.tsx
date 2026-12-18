/**
 * Clip-lane batch, 2026-07-23. Source: "Building a Company in Stealth |
 * Travis Kalanick with a16z", https://youtu.be/z6gH_v0buUc (excerpt
 * ~19:21-20:45). ~84.6s fair-use commentary excerpt with definition-card
 * commentary layer. Per user direction this batch skips the standard
 * outro CTA narration/chips (endCardOnly) — just the gradient + end-card
 * text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/kalanick-shoplifting-words.json";

export const FPS = 30;
export const DURATION = 2539;

const LINES = [
  "We had this thing where um we would against",
  "Lyft we would uh we would recruit the drivers",
  "on Lyft um to bring them over to Uber",
  "so that uh it was hard for Lyft.",
  "to build supply um and we would aggressively do",
  "it and we had a program for it internally",
  "which we called shoplifting. Okay. ju just that that",
  "name by the way like forget about all the",
  "I I know some of the techniques they used",
  "very aggressively but that name you can't use that",
  "name it's just not a thing and I remember",
  "um you know David Drummond from Google was on",
  "our board and he's like you know Travis that's",
  "not a thing dude you got to change it",
  "and then I had of course like antitrust training",
  "which are like at the time again I'm like",
  "this small startup kid. I'm like, \"Any trust?",
  "What the hell is that?\" Legal people telling me",
  "whatever. They're like, \"Look,\" I'm like, \"I can't wait",
  "to have that problem,\" you know?",
  "And uh they're like they're like, \"Look, here's the",
  "thing. The way you call projects, it has to",
  "be appropriate for like a a a 10-year-old basketball",
  "team.\" So, it went from Shoplift to the National,",
  "sorry, the North American Championship Series.",
  "We call it the NACS. And we",
];

export const ClipKalanickShoplifting: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/kalanick-shoplifting.mp4")}
    headline={
      <>
        UBER HAD A SECRET PROGRAM CALLED <span style={{ color: "#ff5a1f" }}>"SHOPLIFTING"</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Travis Kalanick", role: "Co-Founder & Former CEO", company: "Uber", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: '"SHOPLIFTING"', def: "Uber's internal codename for poaching Lyft's drivers — renamed after a board warning", startSeconds: 19, durationSeconds: 13 }}
    sourceLabel='SOURCE: A16Z · "BUILDING A COMPANY IN STEALTH" · YOUTUBE'
    endCardOnly
  />
);

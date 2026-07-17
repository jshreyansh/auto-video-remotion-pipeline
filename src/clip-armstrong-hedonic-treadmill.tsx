/**
 * Clip-lane batch, 2026-07-16. Source: "The Crypto Skeptic vs The Coinbase
 * CEO | Brian Armstrong x Nikhil Kamath | People by WTF",
 * https://youtu.be/p8O6SFwXqok (excerpt 00:08:39-00:09:34). ~54.7s
 * fair-use commentary excerpt with definition-card commentary layer.
 * Speaker IDs confirmed via extracted frames: Brian Armstrong answers
 * first (listening-pose frame on Nikhil at clip open confirms Brian is
 * off-screen speaking), Nikhil Kamath names the "hedonistic treadmill"
 * concept partway through, Brian gives the camping/hot-shower analogy.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/armstrong-hedonic-treadmill-words.json";

export const FPS = 30;
export const DURATION = Math.round(54.7 * FPS);
const f = (s: number) => Math.round(s * FPS);

const LINES = [
  "I don't know if I can extrapolate",
  "that far, but I would still presume",
  "people would be unhappy because the very",
  "notion of wealth is relative. We all",
  "have a lot more today than we",
  "had 100 years ago. Mhm. Or 300",
  "years ago. Yeah. But people are not",
  "happier because of the relative change in",
  "individual wealth. Yeah. Yeah. The are you",
  "familiar with the concept of the the",
  "hedonistic treadmill? Yeah. Yeah. So I think",
  "both are true. Yeah. If um you",
  "know some there's some things which today",
  "you know like even just having like",
  "a great uh a great shower with",
  "like hot water or something you know",
  "I take it for granted uh but",
  "if I go camping for a week",
  "and I'm sleeping on the hard ground",
  "and I have to shower in cold",
  "water I come back like a hot",
  "shower is like the most amazing luxury",
  "you know in the whole world.",
];

export const ClipArmstrongHedonicTreadmill: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/armstrong-hedonic-treadmill.mp4")}
    headline={
      <>
        WHY GETTING RICHER <span style={{ color: "#ff5a1f" }}>WON'T MAKE YOU HAPPIER</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Brian Armstrong", role: "Co-founder & CEO", company: "Coinbase", showAtSeconds: 0.3 },
    ]}
    definitionCard={{ term: "HEDONIC TREADMILL", def: "Happiness resets no matter how much better life gets", startSeconds: 24.2, durationSeconds: 12.0 }}
    sourceLabel="SOURCE: PEOPLE BY WTF · YOUTUBE"
  />
);

/**
 * Clip-lane batch, 2026-07-16. Source: "The Crypto Skeptic vs The Coinbase
 * CEO | Brian Armstrong x Nikhil Kamath | People by WTF",
 * https://youtu.be/p8O6SFwXqok (excerpt 02:14:53-02:16:01). ~68.1s
 * fair-use commentary excerpt. Speaker IDs confirmed via extracted
 * frames: Nikhil Kamath poses his recurring guest challenge, Brian
 * Armstrong answers with SpaceX/Google.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import { TornLabel, PAPER_THEME } from "./components/paper";
import words from "../public/audio/clip-lane/armstrong-dollar-stock-pick-words.json";

export const FPS = 30;
export const DURATION = Math.round(68.1 * FPS);
const f = (s: number) => Math.round(s * FPS);

const LINES = [
  "I force every guest I ever have",
  "to pick a stock that is not",
  "their own? Oh, yeah. To buy if",
  "they only had $1 to allocate to",
  "something, what would you buy? Oh, well,",
  "I mean, so these you're not going",
  "to hear something like totally novel here.",
  "I think like, you know, obviously SpaceX",
  "getting a lot of attention right now",
  "that just has a natural moat. like",
  "the best mode of all time would",
  "be like how do you get from",
  "Earth to space, you know, and like",
  "if they're doing 90% of that, that's",
  "that's powerful. Um, but you can't buy",
  "sta SpaceX cuz it's still not listed.",
  "Uh, right. But you can you can",
  "buy SpaceX pers. So pre preipo preo",
  "pers. Um, it's a new emerging category.",
  "Um, yeah. I mean, I think Google",
  "is just got a lot of it's",
  "incredible like the breadth of the they've",
  "got chips like leading AI models, massive",
  "user base, you know, um like any",
  "company probably lots they could be doing",
  "better, but they're just in such such",
  "a good position. It's funny how many",
  "people say Google.",
];

export const ClipArmstrongDollarStockPick: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/armstrong-dollar-stock-pick.mp4")}
    headline={
      <>
        IF YOU HAD $1 TO INVEST, HERE'S <span style={{ color: "#ff5a1f" }}>WHAT COINBASE'S CEO WOULD BUY</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Brian Armstrong", role: "Co-founder & CEO", company: "Coinbase", showAtSeconds: 11.9 },
    ]}
    sourceLabel="SOURCE: PEOPLE BY WTF · YOUTUBE"
    overlays={
      <>
        <TornLabel text={"SPACEX · GOOGLE"} position={{ x: 540, y: 1555 }} delay={f(20.0)} color={PAPER_THEME.primary} fontSize={38} rotate={-2} seed="stock-pick-chip" />
      </>
    }
  />
);

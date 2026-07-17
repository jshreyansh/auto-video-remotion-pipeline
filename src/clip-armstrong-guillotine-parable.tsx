/**
 * Clip-lane batch, 2026-07-16. Source: "The Crypto Skeptic vs The Coinbase
 * CEO | Brian Armstrong x Nikhil Kamath | People by WTF",
 * https://youtu.be/p8O6SFwXqok (excerpt 00:12:12-00:12:46). ~34.0s
 * fair-use commentary excerpt. Speaker IDs confirmed via extracted
 * frames: Nikhil Kamath tells the kingdom parable, Brian Armstrong
 * adds the "guillotines" historical callback.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import { TornLabel, PAPER_THEME } from "./components/paper";
import words from "../public/audio/clip-lane/armstrong-guillotine-parable-words.json";

export const FPS = 30;
export const DURATION = Math.round(34.0 * FPS);
const f = (s: number) => Math.round(s * FPS);

const LINES = [
  "Like when I remember the books of",
  "childhood like I I can't remember where",
  "I read the story but in a",
  "kingdom if the net produce is 100",
  "and the king has 10 and the",
  "rest of the city has 90 it's",
  "okay. Mh. But when the king has",
  "a vast majority of the resources, at",
  "some point the people come to his",
  "door with I don't know axes and",
  "try to take it away. Yep. Guillotines",
  "in some cases. Yeah. Is the world",
  "getting there?",
];

export const ClipArmstrongGuillotineParable: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/armstrong-guillotine-parable.mp4")}
    headline={
      <>
        THE PARABLE THAT EXPLAINS <span style={{ color: "#ff5a1f" }}>EVERY REVOLUTION IN HISTORY</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Nikhil Kamath", role: "Co-founder, Zerodha", company: "Host, People by WTF", showAtSeconds: 0.3 },
    ]}
    sourceLabel="SOURCE: PEOPLE BY WTF · YOUTUBE"
    overlays={
      <>
        <TornLabel text={"KING: 10 · CITY: 90"} position={{ x: 540, y: 1555 }} delay={f(9.0)} color={PAPER_THEME.primary} fontSize={38} rotate={-2} seed="guillotine-chip" />
      </>
    }
  />
);

/**
 * Y Combinator clip-lane batch #3 (Emergent). Source: "Emergent: How Six
 * Months of Tinkering Led To A $100M ARR Company" (Y Combinator, Mukund Jha),
 * https://youtu.be/yyXCQHX55N4. ~20.6s fair-use commentary excerpt.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/emergent-plane-delivery-words.json";

export const FPS = 30;
export const DURATION = Math.round(20.6 * FPS);

const LINES = [
  "Very early on, we had this",
  "culture where we really deeply cared",
  "about the customer. There was a",
  "customer who wanted to ship something",
  "to a different city, and we",
  "actually put one of the riders",
  "on a plane to send that",
  "packet. So we would go that",
  "extra mile for every single customer,",
  "and that's how we created this",
  "genuine love from all the customers.",
  "Second thing, I think one of",
  "the things",
];

export const ClipEmergentPlaneDelivery: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/emergent-plane-delivery.mp4")}
    headline={
      <>
        HE PUT A DELIVERY RIDER <span style={{ color: "#ff5a1f" }}>ON A PLANE</span> FOR ONE CUSTOMER
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    sourceLabel="SOURCE: Y COMBINATOR · YOUTUBE"
  />
);

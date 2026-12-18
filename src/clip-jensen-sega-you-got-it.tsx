/**
 * Clip-lane batch, 2026-07-27. Source: "Jensen Huang: The Mindset That
 * Built NVIDIA" (Y Combinator), https://youtu.be/I4B37S1dyQQ (excerpt
 * ~7:38-8:54). ~75.8s fair-use commentary excerpt with definition-card
 * commentary layer. Per user direction this batch skips the standard
 * outro CTA narration/chips (endCardOnly) — just the gradient + end-card
 * text, no voiceover.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideoWithOutro } from "./components/clip-lane-outro";
import words from "../public/audio/clip-lane/jensen-sega_you_got_it-words.json";

export const FPS = 30;
export const DURATION = 2274;

const LINES = [
  "The project that led us to realize the algorithm",
  "we chose was wrong was a partnership with Sega.",
  "Sega uh had contracted us to build the uh",
  "game console after Saturn that turned out to have",
  "been Dreamcast. I don't know if Does anybody know",
  "what Dreamcast is? Okay. So, we did not build",
  "Dreamcast. We were originally supposed to build Dreamcast.",
  "But because our algorithm and our technology was fundamentally",
  "flawed, I went to Japan and I told Irimajiri-san,",
  "the CEO at the time, that that the contract",
  "that they gave us was a like $12 million",
  "contract, um we will not be able to to",
  "fulfill because the technology doesn't work.",
  "And I told him the reasons why.",
  "And then I advised that that uh they choose",
  "somebody else to do it. Uh but then I",
  "asked them uh I told him that I unfortunately",
  "still need the money. And he he asked me,",
  "\"Hey, you know, the conver- You could just imagine",
  "the conversation. So, what you're telling me is what",
  "I contracted you to to do, uh you can't",
  "do, uh but you would like all the money",
  "on the contract.\" And I said, \"You got it.",
  "That's exactly right.\"",
];

export const ClipJensenSegaYouGotIt: React.FC = () => (
  <ClipLaneVideoWithOutro
    videoSrc={staticFile("video/clip-lane/jensen-sega_you_got_it.mp4")}
    headline={
      <>
        NVIDIA COULDN'T DELIVER A $12M CONTRACT. THEY ASKED TO <span style={{ color: "#ff5a1f" }}>KEEP THE MONEY ANYWAY</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    speakers={[
      { name: "Jensen Huang", role: "Founder & CEO", company: "NVIDIA", showAtSeconds: 0.4 },
    ]}
    definitionCard={{ term: '"YOU GOT IT"', def: "Sega's CEO's reply after Jensen Huang admitted NVIDIA couldn't finish their contracted console chip — and asked to keep the money anyway", startSeconds: 40, durationSeconds: 14 }}
    sourceLabel='SOURCE: Y COMBINATOR · "STARTUP SCHOOL" · YOUTUBE'
    endCardOnly
  />
);

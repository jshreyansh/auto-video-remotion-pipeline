/**
 * Perplexity Clip Lane #4. Source: "Perplexity CEO: Micron Will Be More
 * Valuable Than Meta & How Export Controls Helped Not Hurt China" (20VC
 * with Harry Stebbings), https://youtu.be/OxFyVcO1Yow. ~57s fair-use
 * commentary excerpt (two-part answer kept together for context, near
 * the top of the 20-60s window in docs/CLIP_LANE_WORKFLOW.md).
 *
 * The other title-headline claim: US chip export controls may have
 * backfired by forcing China into a leaner, faster, more vertically
 * integrated stack. A genuine contrarian "everyone assumes X but
 * actually Y" take — matches [[project_cliplane_viral_formula]].
 *
 * Note: fixed one whisper mis-hear at display-text level only (word
 * count/timing untouched): "Entropic" -> "Anthropic". First ~1s of the
 * raw cut (tail of the prior answer, "because making.") is intentionally
 * left uncaptioned as brief lead-in, same pattern as other clips whose
 * cut boundary lands mid-breath.
 */
import "react";
import React from "react";
import { staticFile } from "remotion";
import { ClipLaneVideo } from "./components/clip-lane-template";
import words from "../public/audio/clip-lane/perplexity-export-controls-words.json";

export const FPS = 30;
export const DURATION = Math.round(57.2 * FPS);

const LINES = [
  "Do you think the export",
  "controls have helped or hurt",
  "us? Jury's still out.",
  "Short term is helping because",
  "the only reason, my belief,",
  "the only reason why there's",
  "even like a development gap",
  "between open source and frontier",
  "is export controls. It's definitely",
  "helped and definitely companies like",
  "Anthropic lobbied very hard for",
  "it. But there is a",
  "chance that because of that,",
  "they now get really good",
  "at the physical layer. And",
  "one advantage they have is",
  "they can actually build data",
  "centers a lot, a lot",
  "faster. Power is not a",
  "problem. Permits are not a",
  "problem. People are not a",
  "problem. Labor is not a",
  "problem. Expertise is not a",
  "problem. And so by forcing",
  "them to go out there",
  "and build all this, you're",
  "converting them into a far",
  "more like potent competitor.",
];

export const ClipPerplexityExportControls: React.FC = () => (
  <ClipLaneVideo
    videoSrc={staticFile("video/clip-lane/perplexity-export-controls.mp4")}
    headline={
      <>
        DID US EXPORT CONTROLS <span style={{ color: "#ff5a1f" }}>ACCIDENTALLY MAKE CHINA STRONGER?</span>
      </>
    }
    lines={LINES}
    wordTimings={words}
    durationInFrames={DURATION}
    fps={FPS}
    definitionCard={{
      term: "Export Controls",
      def: "US rules blocking China from buying advanced Nvidia chips & memory",
      startSeconds: 4,
      durationSeconds: 9,
    }}
    sourceLabel="SOURCE: 20VC WITH HARRY STEBBINGS · YOUTUBE"
  />
);

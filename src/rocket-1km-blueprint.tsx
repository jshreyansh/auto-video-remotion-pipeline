/**
 * Rocket 1km Blueprint — real archival rocket-launch footage + workshop
 * B-roll cut to narration, captions, and a real (not synthesized) music bed.
 * Same mechanism as BRollBlueprint, second real-topic script written and
 * curated shot-by-shot rather than generic keyword-matched stock.
 */

import "react";
import { Audio, OffthreadVideo, Sequence, staticFile, AbsoluteFill } from "remotion";
import { ArrowUp, Building2 } from "lucide-react";
import { KineticCaption } from "./components/kinetic-captions";
import { GlassStat, GlassBullets, GLASS_THEME } from "./components/modcontv2";

const BRAND = { ...GLASS_THEME };

// Motor impulse classes double each letter; H/I is the range that gets a
// well-built minimum-diameter rocket to ~1km. Local to this file — not
// a shared component, just a labeled row of divs.
const MOTOR_CLASSES = ["D", "E", "F", "G", "H", "I", "J"];
const TARGET_CLASSES = ["H", "I"];

const MotorClassLadder: React.FC<{ delay?: number }> = ({ delay = 0 }) => (
  <div
    style={{
      position: "absolute",
      left: 540,
      top: 360,
      transform: "translate(-50%, -50%)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 10,
    }}
  >
    <div style={{ color: BRAND.muted, fontSize: 16, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>
      Motor class (impulse doubles per letter)
    </div>
    <div style={{ display: "flex", gap: 10 }}>
      {MOTOR_CLASSES.map((letter) => {
        const isTarget = TARGET_CLASSES.includes(letter);
        return (
          <div
            key={letter}
            style={{
              width: 52,
              height: 52,
              borderRadius: 12,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              fontWeight: 800,
              fontFamily: BRAND.mono,
              color: isTarget ? "#0a0a0f" : "#fff",
              background: isTarget ? BRAND.primary : "rgba(255,255,255,0.06)",
              border: isTarget ? "none" : "1px solid rgba(255,255,255,0.12)",
              boxShadow: isTarget ? `0 0 20px ${BRAND.primary}80` : "none",
            }}
          >
            {letter}
          </div>
        );
      })}
    </div>
  </div>
);

const VO_VOLUME = 10 ** (-6 / 20);
const MUSIC_VOLUME = 10 ** (-12 / 20);

const vo = (segment: string) => staticFile(`audio/rocket-1km/${segment}.wav`);
const clip = (name: string) => staticFile(`video/rocket/${name}.mp4`);

const Scrim = () => (
  <AbsoluteFill
    style={{
      background:
        "linear-gradient(to bottom, rgba(0,0,0,0) 55%, rgba(0,0,0,0.8) 100%)",
    }}
  />
);

const Cut: React.FC<{ name: string; durationInFrames: number; from: number }> = ({
  name,
  durationInFrames,
  from,
}) => (
  <Sequence from={from} durationInFrames={durationInFrames}>
    <OffthreadVideo src={clip(name)} />
  </Sequence>
);

// ─── Duration map (frames @30fps) ───────────────────────────
// Narration: hook 8.14s, problem 12.64s, explain 20.39s, impact 17.57s,
// outro 10.06s (scripts/rocket-1km-narration.txt via generate-audio.sh).
// Video segments are real clip lengths (public/video/rocket/*.mp4), each
// trimmed slightly longer than its narration sub-segment.

const D = {
  hook1: 111, // hook1.mp4: 3.7s (night pad, establishing)
  hook2: 156, // hook2.mp4: 5.2s (ignition, dramatic payoff)
  problem1: 195, // problem1.mp4: 6.5s
  problem2: 201, // problem2.mp4: 6.7s
  explain1: 315, // explain1.mp4: 10.5s (precision machining)
  explain2: 315, // explain2.mp4: 10.5s (engine ignition closeup)
  impact1: 270, // impact1.mp4: 9.0s
  impact2: 276, // impact2.mp4: 9.2s
  outro: 315, // outro.mp4: 10.5s
} as const;

const hook = D.hook1 + D.hook2;
const problem = D.problem1 + D.problem2;
const explain = D.explain1 + D.explain2;
const impact = D.impact1 + D.impact2;

const hookStart = 0;
const problemStart = hookStart + hook;
const explainStart = problemStart + problem;
const impactStart = explainStart + explain;
const outroStart = impactStart + impact;

export const DURATION = outroStart + D.outro;
export const FPS = 30;

export const Rocket1kmBlueprint: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <Audio
      src={staticFile("audio/music/cinematic/impact-moderato.mp3")}
      volume={MUSIC_VOLUME}
    />

    {/* Hook */}
    <Cut name="hook1" from={hookStart} durationInFrames={D.hook1} />
    <Cut name="hook2" from={hookStart + D.hook1} durationInFrames={D.hook2} />
    <Sequence from={hookStart} durationInFrames={hook}>
      <Audio src={vo("segment00")} volume={VO_VOLUME} />
      <Scrim />
      <GlassStat icon={ArrowUp} value="1 km" label="This build's target" position={{ x: 300, y: 380 }} color={BRAND.primary} delay={20} theme={BRAND} />
      <GlassStat icon={Building2} value="828 m" label="Burj Khalifa" position={{ x: 780, y: 380 }} color={BRAND.secondary} delay={35} theme={BRAND} />
      <KineticCaption
        lines={[
          "One kilometer straight up.",
          "Taller than the Burj Khalifa.",
          "Built in a backyard.",
        ]}
        startFrame={0}
        totalDuration={hook}
        position={{ x: 540, y: 1650 }}
        fontSize={38}
      />
    </Sequence>

    {/* Problem */}
    <Cut name="problem1" from={problemStart} durationInFrames={D.problem1} />
    <Cut name="problem2" from={problemStart + D.problem1} durationInFrames={D.problem2} />
    <Sequence from={problemStart} durationInFrames={problem}>
      <Audio src={vo("segment01")} volume={VO_VOLUME} />
      <Scrim />
      <KineticCaption
        lines={[
          "A beginner rocket kit",
          "tops out at a few hundred feet.",
          "This needs a different category:",
          "High Power Rocketry.",
        ]}
        startFrame={0}
        totalDuration={problem}
        position={{ x: 540, y: 1650 }}
        fontSize={34}
      />
    </Sequence>

    {/* Explain */}
    <Cut name="explain1" from={explainStart} durationInFrames={D.explain1} />
    <Cut name="explain2" from={explainStart + D.explain1} durationInFrames={D.explain2} />
    <Sequence from={explainStart} durationInFrames={explain}>
      <Audio src={vo("segment02")} volume={VO_VOLUME} />
      <Scrim />
      <MotorClassLadder delay={D.explain1 + 15} />
      <KineticCaption
        lines={[
          "Three things decide your ceiling.",
          "Motor class — you need an H or I.",
          "Weight — lighter airframe, less drag.",
          "Stability — or it tumbles.",
        ]}
        startFrame={0}
        totalDuration={explain}
        position={{ x: 540, y: 1650 }}
        fontSize={34}
      />
    </Sequence>

    {/* Impact */}
    <Cut name="impact1" from={impactStart} durationInFrames={D.impact1} />
    <Cut name="impact2" from={impactStart + D.impact1} durationInFrames={D.impact2} />
    <Sequence from={impactStart} durationInFrames={impact}>
      <Audio src={vo("segment03")} volume={VO_VOLUME} />
      <Scrim />
      <GlassBullets
        items={["Level 1 certification", "H-to-I class motor", "FAA waiver"]}
        position={{ x: 540, y: 320 }}
        color={BRAND.secondary}
        delay={15}
        stagger={10}
        theme={BRAND}
      />
      <KineticCaption
        lines={[
          "Level 1 certification.",
          "An H-to-I class motor.",
          "And an FAA waiver.",
          "Same physics as an orbital launch.",
        ]}
        startFrame={0}
        totalDuration={impact}
        position={{ x: 540, y: 1650 }}
        fontSize={34}
      />
    </Sequence>

    {/* Outro */}
    <Cut name="outro" from={outroStart} durationInFrames={D.outro} />
    <Sequence from={outroStart} durationInFrames={D.outro}>
      <Audio src={vo("segment04")} volume={VO_VOLUME} />
      <Scrim />
      <KineticCaption
        lines={[
          "It's not about a bigger engine.",
          "That's real rocket science.",
          "Follow for the next build breakdown.",
        ]}
        startFrame={0}
        totalDuration={D.outro}
        position={{ x: 540, y: 1650 }}
        fontSize={36}
      />
    </Sequence>
  </AbsoluteFill>
);

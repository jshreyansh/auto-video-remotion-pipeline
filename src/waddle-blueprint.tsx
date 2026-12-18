/**
 * WADDLE LABS — "Claude Code for robots" launch mini-doc, PAPER_THEME.
 *
 * Source: https://www.youtube.com/watch?v=fGRYBtmzwoI (official launch
 * demo, "Introducing Waddle Labs: Agents that control robots"),
 * https://www.waddlelabs.ai/research/introducing-waddle (research blog),
 * and a viral tweet from YC partner Ankit Gupta quoting founder Hanming
 * Ye's launch tweet. Voice: Cartesia "official"/"carson" (see
 * scripts/cartesia-voices.json).
 *
 * REVISION 2 (2026-07-28, user feedback — direct quotes driving each
 * change):
 * - "so bog and corpped... use the clip from 0:08 to 0:16 where it shows
 *   person prompting" -> hook now uses the real "typing a prompt on a
 *   laptop" close-up (public/video/waddle/hook-typing.mp4), shown as a
 *   full-width, UN-cropped 16:9 video band (letterboxed into the vertical
 *   canvas, same convention as the clip-lane video band) instead of
 *   force-cropping a landscape clip into a portrait frame.
 * - "headline should be big... not so short" -> hook headline is now
 *   larger and holds for the whole hook beat instead of fading early.
 * - "dont crop the video of landscape" (also flagged on S03's Figure/PI
 *   comparison, already cut off mid-word) -> EVERY video card in this
 *   file now uses the source's real 16:9 ratio (or the demo's own
 *   letterboxed AR for the split-screen comparison clips) instead of an
 *   arbitrary box that force-crops the source's own on-screen text.
 * - "add the y combinator logo and their logo... founders image... harvard
 *   logo too" -> real YC, Waddle, Figure, Harvard and MIT logos sourced
 *   (Wikimedia/official, matching docs/ASSET_SOURCING.md), placed in the
 *   hook, the Figure/PI comparison beat, and the founders beat.
 * - "make the tweet come over everything for 2-3 secs... not covering
 *   everything but still good enough to show for validation" -> a real
 *   tweet screenshot (captured live from the actual public post, cropped
 *   to remove X's logged-out paywall chrome — see
 *   public/images/waddle/tweet-screenshot.jpg) now pops up as a timed
 *   overlay during the hook's "Y Combinator partner" line, and again
 *   larger in the close beat (replacing the earlier native-recreated
 *   quote card, which is kept as a fallback style reference only).
 * - "no text smaller than 10px" -> every secondary label/sub-text bumped
 *   up (DiagramBox sub 16->22, DiagramArrow label 15->20, etc).
 * - "clips stopping after playing for some seconds" -> every VideoCard/
 *   BrowserChrome video is now wrapped in Remotion's <Loop> so a short
 *   source clip repeats seamlessly instead of freezing on its last frame
 *   once the scene's on-screen duration outlasts the clip.
 * - "our basic outro is missing" -> appended the same shared brand outro
 *   used by every other explainer video in this pipeline (astryx-
 *   blueprint.tsx / buzz-blueprint.tsx: logo, tagline, Like/Follow).
 */
import "react";
import React from "react";
import { Audio, Sequence, staticFile, AbsoluteFill, Img, useCurrentFrame, useVideoConfig, interpolate, OffthreadVideo, Loop } from "remotion";
import {
  PAPER_THEME, PaperBackground, TornLabel, RectStamp, Chapter,
  KenBurnsDrift, LowerThird, BrowserChrome, StickerCutout, PageCurl,
  TornDivider, HighlightSwipe, ScribbleCircle,
} from "./components/paper";
import { KineticCaption } from "./components/kinetic-captions";
import { Users, Heart, UserPlus } from "lucide-react";
import hookSeg from "../public/audio/waddle-hook/segment00.json";
import seg00 from "../public/audio/waddle/segment00.json";
import seg01 from "../public/audio/waddle/segment01.json";
import seg02 from "../public/audio/waddle/segment02.json";
import seg03 from "../public/audio/waddle/segment03.json";
import seg04 from "../public/audio/waddle/segment04.json";
import seg05 from "../public/audio/waddle/segment05.json";

const T = PAPER_THEME;
export const FPS = 30;
const f = (s: number) => Math.round(s * FPS);
const VO_VOLUME = 10 ** (-2 / 20);
const MUSIC_VOLUME = 10 ** (-24 / 20);
const SFX_VOLUME = 10 ** (-12 / 20);
const SCRIBBLE_VOLUME = 10 ** (-16 / 20);
const vo = (s: string) => staticFile(`audio/waddle/${s}.wav`);
const voHook = (s: string) => staticFile(`audio/waddle-hook/${s}.wav`);
const vid = (n: string) => staticFile(`video/waddle/${n}.mp4`);
const sfx = (n: string) => staticFile(`audio/sfx/${n}.mp3`);
const logo = (n: string) => staticFile(`logos/waddle/${n}`);
const img = (n: string) => staticFile(`images/waddle/${n}`);

// Native source clips are all scaled to 1080px width, 16:9 -> 608px tall.
const SRC_AR = 1080 / 608;

const Sfx: React.FC<{ name: string; at: number; volume?: number }> = ({ name, at, volume = SFX_VOLUME }) => (
  <Sequence from={f(at)} durationInFrames={f(2.5)}>
    <Audio src={sfx(name)} volume={volume} />
  </Sequence>
);

const ScribbleSfx: React.FC<{ frame: number }> = ({ frame }) => (
  <Sequence from={Math.max(0, frame)} durationInFrames={f(1)}>
    <Audio src={sfx("pencil-scribble")} volume={SCRIBBLE_VOLUME} />
  </Sequence>
);

const BigHeadline: React.FC<{ text: string; position: { x: number; y: number }; fontSize?: number; delay?: number; color?: string }> = ({ text, position, fontSize = 60, delay = 0, color }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute", left: position.x, top: position.y,
        transform: `translate(-50%, -50%) scale(${interpolate(p, [0, 1], [0.88, 1])})`,
        opacity: p, fontFamily: T.font, fontWeight: 800, fontSize, lineHeight: 1.15,
        color: color ?? T.text, textAlign: "center", whiteSpace: "pre-line",
      }}
    >
      {text}
    </div>
  );
};

// Full-bleed demo-clip card — ALWAYS sized to the source's real 16:9
// ratio so nothing gets force-cropped (the source already carries its
// own baked-in UI: prompt bubbles, "Autonomous" labels, comparison
// captions, which must stay fully in frame). Wrapped in <Loop> so a
// clip shorter than its on-screen duration repeats instead of freezing.
const VideoCard: React.FC<{
  src: string; position: { x: number; y: number }; width: number;
  delay: number; rotate?: number; radius?: number; loopSeconds?: number;
}> = ({ src, position, width, delay, rotate = 0, radius = 20, loopSeconds = 12 }) => {
  const frame = useCurrentFrame();
  const height = width / SRC_AR;
  const p = interpolate(frame - delay, [0, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute", left: position.x, top: position.y, width, height,
        borderRadius: radius, overflow: "hidden",
        transform: `translate(-50%, -50%) rotate(${interpolate(p, [0, 1], [rotate + 6, rotate])}deg) scale(${interpolate(p, [0, 1], [0.7, 1])})`,
        opacity: Math.min(p * 2, 1),
        boxShadow: "0 18px 36px rgba(38,35,32,0.42), 0 4px 14px rgba(38,35,32,0.28)",
      }}
    >
      <Loop durationInFrames={f(loopSeconds)}>
        <OffthreadVideo src={src} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </Loop>
    </div>
  );
};

// Native architecture diagram — recreates the real "Agent writes code as
// actions" concept from Waddle's own diagram (Action Model direct vs.
// Agent -> subtask -> Action Model, "code as actions"), in PAPER_THEME
// boxes/arrows instead of pasting the (visually mismatched, dark-UI)
// source screenshot.
const DiagramBox: React.FC<{ label: string; sub?: string; position: { x: number; y: number }; width: number; delay: number; accent?: boolean }> = ({ label, sub, position, width, delay, accent }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute", left: position.x, top: position.y, width,
        transform: `translate(-50%, -50%) scale(${interpolate(p, [0, 1], [0.85, 1])})`,
        opacity: p, padding: "18px 14px", borderRadius: 14,
        border: `3px solid ${accent ? T.primary : T.text}`,
        background: accent ? `${T.primary}14` : "rgba(255,255,255,0.5)",
        textAlign: "center",
      }}
    >
      <div style={{ fontFamily: T.font, fontWeight: 800, fontSize: 27, color: accent ? T.primary : T.text, textTransform: "uppercase" }}>{label}</div>
      {sub && <div style={{ fontFamily: T.mono, fontStyle: "italic", fontSize: 22, color: T.muted, marginTop: 4 }}>{sub}</div>}
    </div>
  );
};

const DiagramArrow: React.FC<{ position: { x: number; y: number }; height: number; label?: string; delay: number }> = ({ position, height, label, delay }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: "translate(-50%,-50%)", opacity: p, textAlign: "center" }}>
      <svg width={40} height={height} viewBox={`0 0 40 ${height}`}>
        <line x1={20} y1={0} x2={20} y2={height - 12} stroke={T.text} strokeWidth={3} />
        <polygon points={`20,${height} 12,${height - 14} 28,${height - 14}`} fill={T.text} />
      </svg>
      {label && <div style={{ fontFamily: T.mono, fontStyle: "italic", fontSize: 20, color: T.muted, marginTop: 2 }}>{label}</div>}
    </div>
  );
};

// Small logo badge — real company/university mark on a plain paper chip.
// RULE (2026-07-28, user direction — "always logos should be bigger and
// visible, set a rule to not keep logos this short ever"): 130px is the
// floor for any LogoBadge width in this file. Never go smaller.
const LOGO_MIN_WIDTH = 130;
const LogoBadge: React.FC<{ src: string; position: { x: number; y: number }; width: number; delay: number; rotate?: number; pad?: number; bg?: string }> = ({ src, position, width, delay, rotate = 0, pad = 16, bg = "#fdfbf6" }) => {
  width = Math.max(width, LOGO_MIN_WIDTH);
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute", left: position.x, top: position.y, width,
        transform: `translate(-50%, -50%) rotate(${interpolate(p, [0, 1], [rotate + 8, rotate])}deg) scale(${interpolate(p, [0, 1], [0.6, 1])})`,
        opacity: Math.min(p * 2, 1), background: bg, borderRadius: 14, padding: pad,
        boxShadow: "0 10px 22px rgba(38,35,32,0.3), 0 2px 8px rgba(38,35,32,0.2)",
      }}
    >
      <Img src={src} style={{ width: "100%", height: "auto", display: "block" }} />
    </div>
  );
};

// Real tweet screenshot — captured live from the actual public post
// (avatar, verified badges, embedded launch-video thumbnail, quoted
// headline, timestamp/view-count all genuine; X's own logged-out
// paywall blur over the reply text was cropped out). Pops up as a timed
// overlay, not a permanent full-screen takeover.
const TweetPopup: React.FC<{ position: { x: number; y: number }; width: number; showFrom: number; showFor: number }> = ({ position, width, showFrom, showFor }) => {
  const frame = useCurrentFrame();
  const rel = frame - showFrom;
  const inP = interpolate(rel, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const outP = interpolate(rel, [showFor - 10, showFor], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const p = Math.min(inP, outP);
  if (rel < 0 || rel > showFor) return null;
  const height = width * (1022 / 886);
  return (
    <div
      style={{
        position: "absolute", left: position.x, top: position.y, width, height,
        transform: `translate(-50%, -50%) scale(${interpolate(p, [0, 1], [0.75, 1])})`,
        opacity: p, borderRadius: 16, overflow: "hidden",
        boxShadow: "0 22px 48px rgba(38,35,32,0.5), 0 6px 16px rgba(38,35,32,0.32)",
        border: "3px solid #fdfbf6",
      }}
    >
      <Img src={img("tweet-full.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
  );
};

const captionProps = { position: { x: 540, y: 1560 }, fontSize: 44, maxWidth: 940, theme: T };

const D = {
  hook: f(0.3) + f(8.709167) + f(1.8),
  s00: f(0.3) + f(9.589833) + f(1.2),
  s01: f(0.3) + f(11.366208) + f(1.2),
  s02: f(0.3) + f(6.373875) + f(1.2),
  s03: f(0.3) + f(5.816604) + f(1.2),
  s04: f(0.3) + f(6.490000) + f(1.2),
  s05: f(0.3) + f(6.989208) + f(1.6),
  close: f(5.0),
  outro: f(6.2),
  thumb: f(0.5),
} as const;
let cursor = 0;
const START: Record<keyof typeof D, number> = {} as never;
for (const [k, v] of Object.entries(D)) { START[k as keyof typeof D] = cursor; cursor += v; }
export const DURATION = cursor;

const L = {
  hook: ["Claude Code, but for robots, just", "went live. And a Y Combinator", "partner says it's the single most", "impressive demo he's seen all year."],
  s00: ["Robots today are stuck picking between", "two broken options: massive models that", "need mountains of data, or classical", "code that's reliable but brittle the", "moment anything changes."],
  s01: ["Waddle's fix: let an AI agent", "write the robot's code itself.", "Give it a camera feed and", "a goal, and it plans, writes,", "and checks its own program to", "get the job done."],
  s02: ["No new training data.", "No new arm-specific model.", "The same agent just adapts to", "whatever robot it's plugged into."],
  s03: ["Up against teams like Figure and", "Physical Intelligence, Waddle matched their results", "in twenty minutes, not months."],
  s04: ["It's built by two college roommates,", "Yiding Song and Hanming Ye, who", "spent their nights breaking robots instead", "of sleeping."],
  s05: ["And the bigger the model gets,", "the better the robot performs.", "As AI keeps improving, these robots", "improve for free."],
};

const MUSIC_SRC = staticFile("audio/music/energetic/tyler-thank-you-instrumental.mp3");

export const WaddleBlueprint: React.FC = () => (
  <AbsoluteFill>
    <Audio src={MUSIC_SRC} volume={MUSIC_VOLUME} />

    {/* HOOK — real "typing a prompt" close-up (0:08-0:16 of the source),
        shown as a full, UN-cropped 16:9 video band. Big headline holds
        for the whole beat; YC + Waddle logos sit just above the video;
        the real tweet screenshot pops up briefly partway through as
        validation, then clears so the video is unobstructed again. */}
    <Sequence from={START.hook} durationInFrames={D.hook}>
      <PaperBackground theme={T} />
      <Sequence from={f(0.3)}><Audio src={voHook("segment00")} volume={VO_VOLUME} /></Sequence>
      <Sfx name="whoosh-1" at={0.05} />
      <Sfx name="riser" at={4.2} />
      <Sfx name="camera-click" at={4.4} />
      <Sfx name="whoosh-2" at={7.4} />

      <BigHeadline text={"CLAUDE CODE\nFOR ROBOTS\nIS HERE"} position={{ x: 540, y: 250 }} fontSize={84} delay={f(0.2)} />

      <LogoBadge src={logo("yc-logo.png")} position={{ x: 420, y: 555 }} width={72} delay={f(0.6)} rotate={-6} />
      <LogoBadge src={logo("waddlelabs_logo.jpeg")} position={{ x: 660, y: 555 }} width={72} delay={f(0.8)} rotate={6} pad={14} bg="#0b1230" />

      <VideoCard src={vid("hook-typing")} position={{ x: 540, y: 990 }} width={1040} delay={f(0.1)} rotate={0} radius={26} loopSeconds={8} />

      <RectStamp text={"WADDLE LABS"} position={{ x: 540, y: 1350 }} width={340} delay={f(1.3)} rotate={-2} color={T.accent} />
      <TornLabel text="AGENTS THAT WRITE CODE TO CONTROL ROBOTS" position={{ x: 540, y: 1440 }} color={T.secondary} fontSize={23} delay={f(1.6)} rotate={1} seed="hook-sub" />

      <TweetPopup position={{ x: 540, y: 1010 }} width={840} showFrom={f(4.2)} showFor={f(3.0)} />

      <KineticCaption lines={L.hook} startFrame={f(0.3)} totalDuration={D.hook - f(0.3)} wordTimings={hookSeg} {...captionProps} />
    </Sequence>

    {/* S00 — THE PROBLEM: two broken options. */}
    <Sequence from={START.s00} durationInFrames={D.s00}>
      <PaperBackground theme={T} />
      <Audio src={vo("segment00")} volume={VO_VOLUME} />
      <Sfx name="whoosh-2" at={0.05} />

      <Chapter from={0} durationInFrames={D.s00}>
        <BigHeadline text={"TWO BROKEN\nOPTIONS"} position={{ x: 540, y: 260 }} fontSize={66} delay={f(0.2)} />
        <DiagramBox label="Big VLA Models" sub="need mountains of data" position={{ x: 540, y: 580 }} width={660} delay={f(0.7)} />
        <TornLabel text="HARD TO STEER · DON'T GENERALIZE" position={{ x: 540, y: 745 }} color={T.secondary} fontSize={28} delay={f(1.0)} rotate={-1} seed="s00-a" />
        <DiagramBox label="Classical Code" sub="reliable, but brittle" position={{ x: 540, y: 920 }} width={660} delay={f(1.4)} />
        <TornLabel text="BREAKS THE MOMENT ANYTHING CHANGES" position={{ x: 540, y: 1085 }} color={T.secondary} fontSize={28} delay={f(1.7)} rotate={1} seed="s00-b" />
        <VideoCard src={vid("bottle-unscrew")} position={{ x: 540, y: 1420 }} width={800} delay={f(2.1)} rotate={-1} loopSeconds={6} />
      </Chapter>

      <KineticCaption lines={L.s00} startFrame={f(0.3)} totalDuration={D.s00 - f(0.3)} wordTimings={seg00} {...captionProps} />
    </Sequence>

    {/* S01 — THE SOLUTION: native architecture diagram + real laptop
        terminal moment inside a BrowserChrome window (the one genuine
        "device frame" beat, since this shot is an actual laptop screen). */}
    <Sequence from={START.s01} durationInFrames={D.s01}>
      <PaperBackground theme={T} />
      <Audio src={vo("segment01")} volume={VO_VOLUME} />
      <Sfx name="whoosh-1" at={0.05} />
      <Sfx name="camera-click" at={4.2} />

      <Chapter from={0} durationInFrames={D.s01}>
        <BigHeadline text={"LET THE AGENT\nWRITE THE CODE"} position={{ x: 540, y: 200 }} fontSize={60} delay={f(0.2)} />

        <DiagramBox label="Agent" position={{ x: 540, y: 470 }} width={420} delay={f(0.6)} accent />
        <DiagramArrow position={{ x: 540, y: 540 }} height={56} label="subtask" delay={f(0.9)} />
        <DiagramBox label="Action Model" position={{ x: 540, y: 630 }} width={420} delay={f(1.1)} />
        <DiagramArrow position={{ x: 540, y: 700 }} height={56} label="actions" delay={f(1.3)} />
        <DiagramBox label="Robot" position={{ x: 540, y: 790 }} width={420} delay={f(1.5)} />
        <TornLabel text="THE AGENT ALSO WRITES CODE AS ACTIONS DIRECTLY" position={{ x: 540, y: 880 }} color={T.secondary} fontSize={21} delay={f(1.9)} rotate={-1} seed="s01-code" />

        <BrowserChrome position={{ x: 540, y: 1210 }} width={900} height={506} url="waddle agent — terminal" delay={f(2.3)}>
          <Loop durationInFrames={f(8)}>
            <OffthreadVideo src={vid("tshirt-fold")} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </Loop>
        </BrowserChrome>
      </Chapter>

      <KineticCaption lines={L.s01} startFrame={f(0.3)} totalDuration={D.s01 - f(0.3)} wordTimings={seg01} {...captionProps} />
    </Sequence>

    {/* S02 — GENERALIZATION: same agent, any robot. */}
    <Sequence from={START.s02} durationInFrames={D.s02}>
      <PaperBackground theme={T} />
      <Audio src={vo("segment02")} volume={VO_VOLUME} />
      <Sfx name="whoosh-2" at={0.05} />

      <Chapter from={0} durationInFrames={D.s02}>
        <BigHeadline text={"SAME AGENT.\nANY ROBOT."} position={{ x: 540, y: 250 }} fontSize={66} delay={f(0.2)} />
        <TornLabel text="NEW ARMS · NEW GRIPPERS · NO NEW DATA" position={{ x: 540, y: 365 }} color={T.secondary} fontSize={22} delay={f(0.5)} rotate={-1} seed="s02-label" />
        <KenBurnsDrift zoom={1.06} pan={{ x: -2, y: 2 }} seconds={D.s02 / FPS}>
          <VideoCard src={vid("give-bottle")} position={{ x: 540, y: 800 }} width={1000} delay={f(0.6)} rotate={-1} loopSeconds={4} />
        </KenBurnsDrift>
        <VideoCard src={vid("lego-grid")} position={{ x: 800, y: 1420 }} width={440} delay={f(1.4)} rotate={3} loopSeconds={4} />
      </Chapter>

      <KineticCaption lines={L.s02} startFrame={f(0.3)} totalDuration={D.s02 - f(0.3)} wordTimings={seg02} {...captionProps} />
    </Sequence>

    {/* S03 — PROOF: side-by-side comparisons the demo already baked in,
        shown at their real ratio (un-cropped) with the actual competitor
        logos alongside. */}
    <Sequence from={START.s03} durationInFrames={D.s03}>
      <PaperBackground theme={T} />
      <Audio src={vo("segment03")} volume={VO_VOLUME} />
      <Sfx name="whoosh-1" at={0.05} />
      <Sfx name="riser" at={2.6} />

      <Chapter from={0} durationInFrames={f(3.0)}>
        <BigHeadline text={"VS. FIGURE"} position={{ x: 540, y: 240 }} fontSize={64} delay={f(0.1)} />
        <LogoBadge src={logo("figure-logo.png")} position={{ x: 540, y: 420 }} width={90} delay={f(0.2)} bg="#0b0b0b" />
        <VideoCard src={vid("figure-compare")} position={{ x: 540, y: 900 }} width={1020} delay={f(0.3)} radius={22} loopSeconds={6} />
      </Chapter>
      <Chapter from={f(3.0)} durationInFrames={D.s03 - f(3.0)}>
        <BigHeadline text={"VS. PHYSICAL\nINTELLIGENCE"} position={{ x: 540, y: 220 }} fontSize={58} delay={f(0.1)} />
        <RectStamp text={"π"} position={{ x: 540, y: 440 }} width={170} delay={f(0.2)} rotate={0} color={T.text} fontSize={92} />
        <VideoCard src={vid("pi-compare")} position={{ x: 540, y: 900 }} width={1020} delay={f(0.3)} radius={22} loopSeconds={4} />
      </Chapter>
      <RectStamp text={"20 MINUTES"} position={{ x: 540, y: 1570 }} width={380} delay={f(3.4)} rotate={-3} color={T.accent} />

      <KineticCaption lines={L.s03} startFrame={f(0.3)} totalDuration={D.s03 - f(0.3)} wordTimings={seg03} {...captionProps} />
    </Sequence>

    {/* S04 — TEAM: the founders, with real MIT + Harvard marks. */}
    <Sequence from={START.s04} durationInFrames={D.s04}>
      <PaperBackground theme={T} />
      <Audio src={vo("segment04")} volume={VO_VOLUME} />
      <Sfx name="whoosh-2" at={0.05} />

      <Chapter from={0} durationInFrames={D.s04}>
        <BigHeadline text={"TWO ROOMMATES.\nONE ROBOTICS LAB."} position={{ x: 540, y: 210 }} fontSize={54} delay={f(0.2)} />
        <VideoCard src={vid("founders-outro")} position={{ x: 540, y: 770 }} width={1020} delay={f(0.5)} radius={22} loopSeconds={8} />
        {/* LowerThird has no fontSize prop -- scaled up via wrapper since
            "founders name tags... not even visible" (user direction). */}
        <div style={{ position: "absolute", left: 540, top: 1370, transform: "translate(-50%, -50%) scale(1.35)" }}>
          <LowerThird position={{ x: 0, y: 0 }} name="Yiding Song & Hanming Ye" role="Founders, Waddle Labs" icon={<Users size={26} />} delay={f(1.2)} />
        </div>
        <LogoBadge src={logo("mit-logo.png")} position={{ x: 400, y: 1560 }} width={140} delay={f(1.5)} rotate={-5} />
        <LogoBadge src={logo("harvard-logo.png")} position={{ x: 680, y: 1560 }} width={130} delay={f(1.7)} rotate={5} />
        <TornLabel text="MET AT MIT · NOW AT HARVARD" position={{ x: 540, y: 1720 }} color={T.secondary} fontSize={26} delay={f(1.9)} rotate={-1} seed="s04-mit" />
      </Chapter>

      <KineticCaption lines={L.s04} startFrame={f(0.3)} totalDuration={D.s04 - f(0.3)} wordTimings={seg04} {...captionProps} />
    </Sequence>

    {/* S05 — SCALING: bigger models, better robots — the real chart from
        the demo, already showing the exact stat. */}
    <Sequence from={START.s05} durationInFrames={D.s05}>
      <PaperBackground theme={T} />
      <Audio src={vo("segment05")} volume={VO_VOLUME} />
      <Sfx name="whoosh-1" at={0.05} />

      <Chapter from={0} durationInFrames={D.s05}>
        <BigHeadline text={"BIGGER MODELS.\nBETTER ROBOTS."} position={{ x: 540, y: 250 }} fontSize={64} delay={f(0.2)} />
        <VideoCard src={vid("scaling-graph")} position={{ x: 540, y: 850 }} width={1040} delay={f(0.6)} radius={18} loopSeconds={6} />
        <TornLabel text="AS FOUNDATION MODELS IMPROVE, SO DO THE ROBOTS" position={{ x: 540, y: 1330 }} color={T.secondary} fontSize={24} delay={f(1.4)} rotate={-1} seed="s05-scale" />
      </Chapter>

      <KineticCaption lines={L.s05} startFrame={f(0.3)} totalDuration={D.s05 - f(0.3)} wordTimings={seg05} {...captionProps} />
    </Sequence>

    {/* CLOSE — the validation stinger: the REAL tweet screenshot, large,
        plus the headline restated. */}
    <Sequence from={START.close} durationInFrames={D.close}>
      <PaperBackground theme={T} />
      <Sfx name="riser" at={0.05} />
      <Sfx name="camera-click" at={1.6} />

      <div
        style={{
          position: "absolute", left: 540, top: 720, width: 880, height: 880 * (1022 / 886),
          transform: "translate(-50%, -50%)", borderRadius: 20, overflow: "hidden",
          boxShadow: "0 22px 48px rgba(38,35,32,0.5), 0 6px 16px rgba(38,35,32,0.32)",
          border: "3px solid #fdfbf6",
        }}
      >
        <Img src={img("tweet-full.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </div>
      <BigHeadline text={"CLAUDE CODE\nFOR ROBOTS\nIS HERE"} position={{ x: 540, y: 1590 }} fontSize={70} delay={f(1.6)} />
    </Sequence>

    {/* OUTRO — shared brand outro, IDENTICAL to every other explainer
        video in this pipeline (astryx-blueprint.tsx / buzz-blueprint.tsx):
        this is our own channel's outro, not Waddle Labs' branding — we
        made a video ABOUT Waddle Labs, this beat is still "us." Per user
        direction (2026-07-28): use our own logo mark and "The Missing
        Context" name here, not the video subject's logo. */}
    <Sequence from={START.outro} durationInFrames={D.outro}>
      <PaperBackground theme={T} />
      <PageCurl color={T.surfaceAlt} direction="right" />
      <TornDivider y={130} delay={0} seed="outro-div" color="#d3c6ab" />
      <KenBurnsDrift zoom={1.055} pan={{ x: 0, y: -8 }} seconds={D.outro / FPS}>
        <StickerCutout position={{ x: 540, y: 400 }} width={210} height={210} delay={3} rotate={-2} seed="outro-logo">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a0a0a", padding: 22 }}>
            <Img src={staticFile("brands/brand-asset-1/logo-mark.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        </StickerCutout>
        <TornLabel text={"Stay ahead of the curve"} position={{ x: 540, y: 700 }} delay={f(0.7)} fontSize={44} color={T.text} seed="outro-tag" rotate={0} />
        <HighlightSwipe position={{ x: 540, y: 762 }} width={480} height={62} delay={f(1.5)} seed="outro-hl" />
        <TornLabel text="The Missing Context" position={{ x: 540, y: 940 }} delay={f(1.9)} color={T.primary} fontSize={42} seed="outro-name" rotate={-1.5} />
        <StickerCutout position={{ x: 320, y: 1240 }} width={190} height={190} delay={f(2.6)} rotate={-4} seed="outro-like">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6" }}>
            <Heart size={110} color={T.primary} fill={T.primary} strokeWidth={1} />
          </div>
        </StickerCutout>
        <TornLabel text="Like" position={{ x: 320, y: 1390 }} delay={f(3.0)} fontSize={30} seed="outro-like-label" rotate={2} />
        <StickerCutout position={{ x: 760, y: 1240 }} width={190} height={190} delay={f(3.2)} rotate={3} seed="outro-follow">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6" }}>
            <UserPlus size={104} color={T.secondary} strokeWidth={1.8} />
          </div>
        </StickerCutout>
        <TornLabel text="Follow" position={{ x: 760, y: 1390 }} delay={f(3.6)} color={T.secondary} fontSize={30} seed="outro-follow-label" rotate={-2} />
        <ScribbleCircle position={{ x: 760, y: 1240 }} width={260} height={250} delay={f(4.2)} seed="outro-circ" />
        <ScribbleSfx frame={f(4.2)} />
      </KenBurnsDrift>
    </Sequence>

    {/* THUMBNAIL — static card held briefly at the very end so it's easy
        to screenshot/set as the platform thumbnail. Not part of the
        narrative, just a pinned frame. */}
    <Sequence from={START.thumb} durationInFrames={D.thumb}>
      <AbsoluteFill style={{ background: "#000" }}>
        <Img src={img("thumbnail-card.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
      </AbsoluteFill>
    </Sequence>
  </AbsoluteFill>
);

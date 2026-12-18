/**
 * BUZZ — Block's open-sourced "hive mind" team workspace, mini-doc,
 * PAPER_THEME. Same production bar as astryx-blueprint.tsx (2026-07-21/22
 * revisions): real screenshots shown big, vertical layouts that fill the
 * frame, real founder/company assets, no fabricated logos.
 *
 * Source: https://github.com/block/buzz (README, live GitHub repo page,
 * docs/assets/screenshots/*, desktop/public/* brand assets). Voice:
 * Cartesia "oldman" (see scripts/cartesia-voices.json).
 *
 * Narrative (user direction, 2026-07-22): "Founder of Twitter just killed
 * Slack" hyperbolic hook, same pattern as every hook in this pipeline
 * (roblox's "why wait for GTA 6", astryx's "build an app in a weekend") —
 * an editorializing tease immediately grounded in real facts in the body,
 * not a literal claim. Real facts used: Jack Dorsey co-founded Twitter
 * (2006, CEO twice), founded Square (2009, renamed Block, Inc. 2021,
 * which also owns Cash App and TIDAL); Buzz is Block's real open-source
 * project (github.com/block/buzz, Apache 2.0, created 2026-03-06).
 *
 * REVISION 4 (2026-07-22, user feedback: hook was "basic and plain,
 * nothing intuitive," screenshots weren't "intuitive" without a
 * highlighted detail): hook Chapter A rebuilt as a real collage —
 * Slack + Teams logos shown crossed out (tilted, asymmetric, Ban-icon
 * overlay) with Jack Dorsey looming large underneath and a "BREAKING"
 * badge stuck on him like a tabloid sticker, instead of a plain
 * centered text+logo stack. Every screenshot beat (S01/S02/S03) now
 * pairs the full screenshot with a small zoomed inset card calling out
 * the ONE detail that matters (an agent's name+message, a timestamped
 * comment) — same "zoom into it" treatment already used for GitHub's
 * star count.
 *
 * REVISION 5 (2026-07-22): fixed the Ban ("crossed out") ring rendering
 * from frame 0 with no entrance animation, so it appeared as an empty
 * red circle before the Slack/Teams LogoMark underneath had finished
 * its own spring-in — added AnimatedBan so the ring now stamps on only
 * after each logo is fully visible. Also swapped in a user-supplied
 * Dorsey photo (see dorsey-beanie-cutout.png note below) in place of
 * the earlier Wikimedia one, used for both hook chapters.
 *
 * Accuracy notes:
 * - Buzz explicitly says in its own README "Not blockchain" — this video
 *   repeats that distinction rather than blurring it, since Nostr
 *   (the decentralized protocol Buzz is built on) is a common point of
 *   confusion with blockchain/crypto.
 * - Repo stats (1,000+ stars, ~4 months old) verified live via
 *   `gh repo view block/buzz` and a live GitHub screenshot on
 *   2026-07-22, not estimated.
 * - No Nostr protocol logo could be cleanly sourced (no official mark on
 *   Wikimedia Commons or in the nostr-protocol/nostr repo) — per
 *   ASSET_SOURCING.md, it gets a text/wordmark treatment instead of a
 *   fabricated logo, same fallback used for StyleX in astryx-blueprint.
 *
 * Image sources (public/images/buzz/):
 * - dorsey-beanie-cutout.png: Jack Dorsey, user-supplied photo (already
 *   background-removed), torn-border sticker treatment applied via
 *   scripts/torn-border-from-alpha.py (real alpha channel present, so
 *   rembg is skipped per ASSET_SOURCING.md's guidance for already-cut
 *   images — replaces an earlier Wikimedia Commons photo, swapped
 *   2026-07-22 per user request to use this specific photo)
 * - twitter-logo.svg: Wikimedia Commons ("Logo of Twitter.svg"), Apache 2.0
 * - slack-logo.svg: Wikimedia Commons ("Slack icon 2019.svg"), public domain
 * - teams-logo.svg: Wikimedia Commons ("Microsoft Office Teams
 *   (2025-present).svg"), public domain — the current Teams mark
 * - block-logo.svg: Wikimedia Commons ("Block-lockup black.svg"), public
 *   domain — the current (post-2021-rebrand) Block, Inc. logo, sourced
 *   from Wikipedia's own infobox for the Block, Inc. article (NOT the
 *   old "Square" wordmark, which was checked and rejected as stale)
 * - cashapp-logo.svg, tidal-logo.svg: simple-icons (MIT-licensed icon set)
 * - github-repo.png, github-stars-zoom.png: screenshot + zoomed crop,
 *   https://github.com/block/buzz, captured 2026-07-22
 * - channel-agents.png, channel-thread.png, create-channel.png,
 *   media-comments.png: real product screenshots, copied directly from
 *   the repo's own docs/assets/screenshots/ — not fabricated UI
 * - agents-zoom-bumble.png, thread-zoom-fizz.png, media-comment-zoom.png:
 *   zoomed crops of the real screenshots above, same "zoom into the
 *   actual detail" treatment as github-stars-zoom.png (user feedback,
 *   2026-07-22: "where you're showing screenshots... zoom into that
 *   screenshot... because right now it's not that intuitive")
 * - buzz-wordmark.png, buzz-app-icon.png: real brand assets, copied
 *   directly from the repo's desktop/public/ directory
 */
import "react";
import React from "react";
import { Audio, Sequence, staticFile, AbsoluteFill, Img, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import {
  PAPER_THEME, PaperBackground, StickerCutout, TornLabel, SerifStamp,
  RectStamp, RubberStamp, Chapter, LogoMark, KenBurnsDrift, ScribbleCircle,
  CountUp, BrowserChrome, HighlightSwipe, TapeStrip, TornDivider, PageCurl,
  CutoutPhoto, DoodleStar, CircleFrame,
} from "./components/paper";
import { KineticCaption } from "./components/kinetic-captions";
import {
  GitBranch, KeyRound, Bot, MessagesSquare, Ban,
  Coins, Rss, Heart, UserPlus, Gift,
} from "lucide-react";
import seg00 from "../public/audio/buzz/segment00.json";
import seg01 from "../public/audio/buzz/segment01.json";
import seg02 from "../public/audio/buzz/segment02.json";
import seg03 from "../public/audio/buzz/segment03.json";
import seg04 from "../public/audio/buzz/segment04.json";
import seg05 from "../public/audio/buzz/segment05.json";
import seg06 from "../public/audio/buzz/segment06.json";

const T = PAPER_THEME;
export const FPS = 30;
const f = (s: number) => Math.round(s * FPS);
const VO_VOLUME = 10 ** (-2 / 20);
const MUSIC_VOLUME = 10 ** (-24 / 20);
const SFX_VOLUME = 10 ** (-12 / 20);
const SCRIBBLE_VOLUME = 10 ** (-16 / 20);
const vo = (s: string) => staticFile(`audio/buzz/${s}.wav`);
const img = (n: string) => staticFile(`images/buzz/${n}`);
const sfx = (n: string) => staticFile(`audio/sfx/${n}.mp3`);

// SFX pool restricted to the confirmed user-provided set (same list as
// astryx-blueprint's revision note) — no pop/success/chime/click/tick/
// thud/boom.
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

const BigHeadline: React.FC<{ text: string; position: { x: number; y: number }; fontSize?: number; delay?: number }> = ({ text, position, fontSize = 58, delay = 0 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) scale(${interpolate(p, [0, 1], [0.88, 1])})`,
        opacity: p,
        fontFamily: T.font,
        fontWeight: 800,
        fontSize,
        lineHeight: 1.15,
        color: T.text,
        textAlign: "center",
        whiteSpace: "pre-line",
      }}
    >
      {text}
    </div>
  );
};

// Real product screenshot shown as a big proof card — drop shadow, no
// torn-paper treatment (matches astryx-blueprint's ScreenCard/BrowserChrome
// pattern: real UI reads as "an actual screen," not a scrapbook sticker).
const ScreenCard: React.FC<{
  src: string;
  position: { x: number; y: number };
  width: number;
  height: number;
  delay: number;
  rotate?: number;
  objectPosition?: string;
}> = ({ src, position, width, height, delay, rotate = 0, objectPosition = "center" }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        width,
        height,
        borderRadius: 18,
        overflow: "hidden",
        transform: `translate(-50%, -50%) rotate(${interpolate(p, [0, 1], [rotate + 6, rotate])}deg) scale(${interpolate(p, [0, 1], [0.7, 1])})`,
        opacity: Math.min(p * 2, 1),
        boxShadow: "0 16px 34px rgba(38,35,32,0.4), 0 4px 12px rgba(38,35,32,0.25)",
        border: "4px solid #fff",
      }}
    >
      <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition }} />
    </div>
  );
};

// A "zoomed detail" callout — a small bordered card pinned near a
// ScreenCard's corner showing a tight, legible crop of the ONE detail
// that matters in that screenshot (an agent's name+message, a
// timestamped comment). Same "zoom into it" fix already applied to
// github-stars-zoom.png; user feedback (2026-07-22): full screenshots
// alone aren't intuitive at this scale, the specific detail needs its
// own enlarged, labelled callout.
const ZoomInset: React.FC<{
  src: string;
  caption: string;
  position: { x: number; y: number };
  width: number;
  delay: number;
  rotate?: number;
}> = ({ src, caption, position, width, delay, rotate = 3 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        width,
        transform: `translate(-50%, -50%) rotate(${interpolate(p, [0, 1], [rotate + 8, rotate])}deg) scale(${interpolate(p, [0, 1], [0.6, 1])})`,
        opacity: Math.min(p * 2, 1),
        background: "#fdfbf6",
        borderRadius: 16,
        padding: "14px 14px 18px",
        boxShadow: "0 16px 32px rgba(38,35,32,0.42), 0 4px 12px rgba(38,35,32,0.26)",
        border: `4px solid ${PAPER_THEME.primary}`,
      }}
    >
      <Img src={src} style={{ width: "100%", height: "auto", display: "block", borderRadius: 8 }} />
      <div style={{ marginTop: 12, fontFamily: PAPER_THEME.font, fontWeight: 800, fontSize: 32, color: PAPER_THEME.text, textAlign: "center", textTransform: "uppercase" }}>
        {caption}
      </div>
    </div>
  );
};

// A pill-shaped "event" card (icon + label) used by S01's signed-log
// chain — pops in with the same spring-scale rhythm as every other paper
// component in this file, just a plain div instead of an SVG/img child.
const EventCard: React.FC<{ icon: React.ReactNode; label: string; position: { x: number; y: number }; delay: number; accent?: string }> = ({ icon, label, position, delay, accent }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%,-50%) scale(${interpolate(p, [0, 1], [0.6, 1])})`,
        opacity: Math.min(p * 2, 1),
        display: "flex",
        alignItems: "center",
        gap: 22,
        background: "#fdfbf6",
        borderRadius: 20,
        padding: "20px 36px",
        boxShadow: "0 10px 24px rgba(38,35,32,0.3), 0 2px 8px rgba(38,35,32,0.2)",
      }}
    >
      <div style={{ color: accent ?? T.secondary }}>{icon}</div>
      <span style={{ fontFamily: T.font, fontWeight: 800, fontSize: 34, color: T.text, textTransform: "uppercase" }}>{label}</span>
    </div>
  );
};

const IconBadge: React.FC<{ src: string; position: { x: number; y: number }; size: number; delay: number; rotate?: number }> = ({ src, position, size, delay, rotate = 0 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        width: size,
        height: size,
        transform: `translate(-50%, -50%) rotate(${rotate}deg) scale(${interpolate(p, [0, 1], [0.5, 1])})`,
        opacity: Math.min(p * 2, 1),
        filter: "drop-shadow(2px 5px 8px rgba(38,35,32,0.35))",
      }}
    >
      <Img src={src} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
    </div>
  );
};

// The "crossed out" prohibition ring, animated to "stamp on" AFTER the
// logo underneath has already popped in — fixed 2026-07-22 (user
// feedback: the plain un-animated Ban icon rendered from frame 0, so it
// showed as an empty red circle before the LogoMark's own spring-in
// finished). A quick overshoot-scale sells it as a stamp landing, not a
// fade.
const AnimatedBan: React.FC<{ size: number; position: { x: number; y: number }; delay: number }> = ({ size, position, delay }) => {
  const frame = useCurrentFrame();
  const rel = frame - delay;
  if (rel < 0) return null;
  const p = interpolate(rel, [0, 6, 10], [0, 1.15, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const opacity = interpolate(rel, [0, 5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div style={{ position: "absolute", left: position.x, top: position.y, transform: `translate(-50%,-50%) scale(${p})`, opacity }}>
      <Ban size={size} color={PAPER_THEME.primary} style={{ opacity: 0.75 }} />
    </div>
  );
};

// The real Buzz wordmark on its own card — same pattern as astryx's
// WordmarkCard (a real sourced brand asset, not a fabricated block-letter
// spelling).
const WordmarkCard: React.FC<{ position: { x: number; y: number }; width: number; delay: number }> = ({ position, width, delay }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const height = width * (326 / 777) + 60;
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        width,
        height,
        borderRadius: 22,
        background: "#fdfbf6",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "0 30px",
        transform: `translate(-50%, -50%) scale(${interpolate(p, [0, 1], [0.7, 1])})`,
        opacity: Math.min(p * 2, 1),
        boxShadow: "0 14px 30px rgba(38,35,32,0.32), 0 3px 10px rgba(38,35,32,0.2)",
      }}
    >
      <Img src={img("buzz-wordmark.png")} style={{ width: "100%", height: "auto", objectFit: "contain" }} />
    </div>
  );
};

// Two-item "what it looks like vs. what it actually is" flip — same
// vertical-stack CompareCard pattern astryx-blueprint's S01 uses (user
// feedback there: vertical, not horizontal, fills the frame).
const CompareCard: React.FC<{
  label: string;
  icons: React.ReactNode[];
  position: { x: number; y: number };
  accent: string;
  delay: number;
  seed: string;
  width?: number;
}> = ({ label, icons, position, accent, delay, seed, width = 620 }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      key={seed}
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        width,
        transform: `translate(-50%, -50%) scale(${interpolate(p, [0, 1], [0.8, 1])})`,
        opacity: Math.min(p * 2, 1),
        background: "#fdfbf6",
        borderRadius: 24,
        padding: "36px 24px",
        boxShadow: "0 12px 30px rgba(38,35,32,0.32), 0 3px 10px rgba(38,35,32,0.2)",
        border: `3px solid ${accent}33`,
      }}
    >
      <div style={{ display: "flex", justifyContent: "center", gap: 26, marginBottom: 20 }}>
        {icons.map((ic, i) => (
          <div key={i} style={{ color: accent }}>{ic}</div>
        ))}
      </div>
      <div style={{ fontFamily: T.font, fontWeight: 800, fontSize: 32, color: T.text, textAlign: "center", textTransform: "uppercase", lineHeight: 1.25 }}>
        {label}
      </div>
    </div>
  );
};

const captionProps = { position: { x: 540, y: 1560 }, fontSize: 54, maxWidth: 1000, theme: T };

// Real, exact wav durations (Cartesia measurement).
const HOOK_A_DURATION = f(3.6);
const HOOK_T1 = f(5.737021) + 8;
const HOOK_OVERLAP = 15;
const HOOK_CH2_START = HOOK_T1 - HOOK_OVERLAP;
const HOOK_CH2_DURATION = HOOK_OVERLAP + f(6.815042) + 12;

const D = {
  hook: HOOK_CH2_START + HOOK_CH2_DURATION,
  s01: f(8.707500) + 10,
  s02: f(7.500063) + 10,
  s03: f(8.463688) + 10,
  s04: f(5.863042) + 10,
  s05: f(5.143250) + 16,
  s06: f(5.201271) + 20,
  s07: f(6.2),
} as const;
let cursor = 0;
const START: Record<keyof typeof D, number> = {} as never;
for (const [k, v] of Object.entries(D)) { START[k as keyof typeof D] = cursor; cursor += v; }
export const DURATION = cursor;

const L = {
  s00: ["This is Buzz, out of", "Block, the company Jack Dorsey", "runs after Twitter and Square,", "and it just went open", "source."],
  s01: ["It looks like a team", "chat. It's actually one signed", "log: every message, reaction, and", "git event, whether a human", "sent it or an AI", "did."],
  s02: ["In Buzz, agents aren't bots", "bolted on the side. They", "get their own keys, their", "own channel memberships, the same", "audit trail as any teammate."],
  s03: ["A feature branch becomes its", "own room. Patches land, CI", "posts results, an agent runs", "the first review, and the", "merge decision lives right there", "with the evidence."],
  s04: ["It's built on Nostr, a", "decentralized protocol, not a blockchain.", "No commemorative coin required."],
  s05: ["It's barely 4 months old,", "and it's already crossed 1,000", "stars on GitHub."],
  s06: ["Slack was built for humans", "typing to humans. Buzz is", "betting the next teammate types", "back."],
};

const MUSIC_SRC = staticFile("audio/music/energetic/tyler-thank-you-instrumental.mp3");

export const BuzzBlueprint: React.FC = () => (
  <AbsoluteFill>
    <Audio src={MUSIC_SRC} volume={MUSIC_VOLUME} />

    {/* HOOK — three chapters, one combined Sequence.
        A: the crazy-headline tease, with Jack Dorsey's real photo and
           the real Twitter logo.
        B: the "gave it away free" turn, Twitter fading, Block's real
           logo taking over.
        2 (reveal): the real Buzz wordmark, Twitter + Block logos
           bookending it (same "this is what it builds" tie-back as
           astryx-blueprint's hook reveal). */}
    <Sequence from={START.hook} durationInFrames={D.hook}>
      <PaperBackground theme={T} />
      <Audio src={staticFile("audio/buzz-hook/segment00.wav")} volume={VO_VOLUME} />
      <Sequence from={HOOK_T1}><Audio src={vo("segment00")} volume={VO_VOLUME} /></Sequence>
      <Sfx name="whoosh-1" at={0.05} />
      <Sfx name="riser" at={1.0} />
      <Sfx name="whoosh-2" at={HOOK_CH2_START / FPS - 0.05} />
      <Sfx name="camera-click" at={HOOK_CH2_START / FPS + 0.2} />

      <Chapter from={0} durationInFrames={HOOK_A_DURATION + 8}>
        {/* The competition, crossed out — tilted oppositely for a real
            collage feel instead of a symmetric grid. */}
        <LogoMark src={img("slack-logo.svg")} position={{ x: 270, y: 320 }} width={150} delay={f(0.1)} rotate={-14} />
        <LogoMark src={img("teams-logo.svg")} position={{ x: 810, y: 320 }} width={150} delay={f(0.25)} rotate={12} />
        {/* Ban rings stamp on AFTER each logo has fully popped in (logo
            delay + ~16-frame spring + a beat to actually register the
            logo before it gets crossed out) — staggered so Slack gets
            crossed first, then Teams right after. */}
        <AnimatedBan size={210} position={{ x: 270, y: 320 }} delay={f(1.0)} />
        <AnimatedBan size={210} position={{ x: 810, y: 320 }} delay={f(1.3)} />

        <BigHeadline text={"THE CO-FOUNDER\nOF TWITTER JUST\nBUILT SOMETHING\nTHAT COULD KILL\nSLACK."} position={{ x: 540, y: 680 }} fontSize={66} delay={f(0.4)} />

        {/* Jack Dorsey looming large at the bottom, dominant — with the
            "BREAKING" stamp stuck on his shoulder like a tabloid sticker,
            not floating separately in empty space below. */}
        <CutoutPhoto src={img("dorsey-beanie-cutout.png")} position={{ x: 500, y: 1420 }} width={760} delay={f(0.9)} rotate={-1} seed="hook-a-dorsey" />
        <RubberStamp ringText="BREAKING" centerText={"KILL\nSLACK?"} position={{ x: 900, y: 1180 }} size={260} delay={f(1.5)} rotate={14} seed="hook-stamp" />
      </Chapter>

      <Chapter from={Math.max(0, HOOK_A_DURATION - 8)} durationInFrames={HOOK_T1 - Math.max(0, HOOK_A_DURATION - 8)} exitFrames={16}>
        {/* The turn — deliberately NOT a repeat of Chapter A's big Dorsey
            photo (he was just the hero shot 3 seconds ago); a small
            circular identification tag plus a "free" visual carries this
            beat instead, so back-to-back chapters don't feel redundant. */}
        <Gift size={190} color={T.primary} style={{ position: "absolute", left: 540 - 95, top: 340 }} />
        <BigHeadline text={"AND HE GAVE IT\nAWAY, FOR FREE."} position={{ x: 540, y: 780 }} fontSize={66} delay={4} />
        {/* Raw (non-torn-border) photo here, not the sticker-cutout PNG —
            the torn-paper edge is shaped for an organic silhouette crop
            (CutoutPhoto) and bled into the frame as a white zigzag when
            forced into a perfect circle. CircleFrame's own round mask is
            the only edge treatment this needs. */}
        <CircleFrame src={img("dorsey-beanie-raw.png")} position={{ x: 540, y: 1220 }} size={280} delay={16} />
        <TornLabel text="JACK DORSEY · BLOCK, INC." position={{ x: 540, y: 1440 }} color={T.secondary} fontSize={29} delay={26} rotate={-1} seed="hook-dorsey-label" />
      </Chapter>

      <Chapter from={HOOK_CH2_START} durationInFrames={HOOK_CH2_DURATION}>
        <IconBadge src={img("twitter-logo.svg")} position={{ x: 200, y: 340 }} size={150} delay={f(0.3)} rotate={-8} />
        <IconBadge src={img("buzz-app-icon.png")} position={{ x: 880, y: 340 }} size={160} delay={f(0.5)} rotate={8} />
        <KenBurnsDrift zoom={1.05} pan={{ x: 0, y: -4 }} seconds={HOOK_CH2_DURATION / FPS}>
          <WordmarkCard position={{ x: 540, y: 730 }} width={860} delay={0} />
        </KenBurnsDrift>
        <RectStamp text="OPEN SOURCED" position={{ x: 540, y: 1060 }} width={420} delay={f(0.9)} rotate={-2} />
        <TornLabel text="BUILT INSIDE BLOCK" color={T.secondary} position={{ x: 540, y: 1200 }} fontSize={31} delay={f(1.4)} rotate={1} seed="hook-reveal-label" />
        <LogoMark src={img("block-logo.svg")} position={{ x: 540, y: 1340 }} width={210} delay={f(1.8)} />
      </Chapter>

      <KineticCaption lines={L.s00} startFrame={HOOK_T1} totalDuration={D.hook - HOOK_T1} wordTimings={seg00} {...captionProps} />
    </Sequence>

    {/* S01 — "looks like a team chat, actually one signed log." Real
        screenshot big, then flip to the signed-log metaphor. */}
    <Sequence from={START.s01} durationInFrames={D.s01}>
      <PaperBackground theme={T} />
      <Audio src={vo("segment01")} volume={VO_VOLUME} />
      <Sfx name="whoosh-1" at={0.1} />
      <Sfx name="camera-click" at={1.6} />
      <Sfx name="riser" at={5.4} />

      <Chapter from={0} durationInFrames={f(4.2)}>
        <TornLabel text="LOOKS LIKE A TEAM CHAT" position={{ x: 540, y: 170 }} color={T.secondary} fontSize={38} delay={f(0.1)} rotate={-1} seed="s01-label" />
        <ScreenCard src={img("channel-thread.png")} position={{ x: 540, y: 690 }} width={980} height={800} delay={f(0.4)} objectPosition="top" />
        <ZoomInset src={img("thread-zoom-fizz.png")} caption="AN AGENT REPLIES" position={{ x: 790, y: 1110 }} width={520} delay={f(1.8)} rotate={4} />
        <RectStamp text="FEELS FAMILIAR" position={{ x: 300, y: 1280 }} width={340} delay={f(3.0)} rotate={-2} />
      </Chapter>

      <Chapter from={f(4.2)} durationInFrames={D.s01 - f(4.2)} exitFrames={4}>
        <TornLabel text="ACTUALLY ONE SIGNED LOG" position={{ x: 540, y: 170 }} color={T.primary} fontSize={38} delay={0} rotate={1} seed="s01-label2" />
        <div style={{ position: "absolute", left: 540 - 3, top: 330, width: 6, height: 460, background: T.secondary, opacity: 0.35, borderRadius: 3 }} />
        <EventCard icon={<MessagesSquare size={54} />} label="MESSAGE" position={{ x: 540, y: 380 }} delay={f(0.1)} />
        <EventCard icon={<Heart size={54} />} label="REACTION" position={{ x: 540, y: 570 }} delay={f(0.3)} accent={T.primary} />
        <EventCard icon={<GitBranch size={54} />} label="GIT EVENT" position={{ x: 540, y: 760 }} delay={f(0.5)} />
        <KeyRound size={110} color={T.primary} style={{ position: "absolute", left: 540 - 55, top: 940 }} />
        <RectStamp text="HUMAN OR AI, SAME LOG" position={{ x: 540, y: 1160 }} width={560} delay={f(1.6)} rotate={-2} />
      </Chapter>

      <KineticCaption lines={L.s01} startFrame={0} totalDuration={D.s01} wordTimings={seg01} {...captionProps} />
    </Sequence>

    {/* S02 — agents as real members, not bots. Strongest proof asset:
        the real screenshot literally shows named AI agents (Bumble,
        Fizz, Honey) doing engineering work alongside humans. */}
    <Sequence from={START.s02} durationInFrames={D.s02}>
      <PaperBackground theme={T} />
      <Audio src={vo("segment02")} volume={VO_VOLUME} />
      <Sfx name="whoosh-1" at={0.1} />
      <Sfx name="camera-click" at={2.0} />

      <Chapter from={0} durationInFrames={D.s02}>
        <TornLabel text="AGENTS ARE MEMBERS, NOT BOTS" position={{ x: 540, y: 170 }} color={T.secondary} fontSize={36} delay={f(0.1)} rotate={-1} seed="s02-label" />
        <ScreenCard src={img("channel-agents.png")} position={{ x: 540, y: 730 }} width={1020} height={790} delay={f(0.4)} objectPosition="top" />
        <ZoomInset src={img("agents-zoom-bumble.png")} caption="REAL AI AGENT, REAL PR" position={{ x: 540, y: 1160 }} width={860} delay={f(2.0)} rotate={-3} />
        <RectStamp text="OWN KEYS · OWN AUDIT TRAIL" position={{ x: 540, y: 1400 }} width={520} delay={f(3.4)} rotate={-2} />
      </Chapter>

      <KineticCaption lines={L.s02} startFrame={0} totalDuration={D.s02} wordTimings={seg02} {...captionProps} />
    </Sequence>

    {/* S03 — a feature branch becomes its own room. */}
    <Sequence from={START.s03} durationInFrames={D.s03}>
      <PaperBackground theme={T} />
      <Audio src={vo("segment03")} volume={VO_VOLUME} />
      <Sfx name="whoosh-1" at={0.1} />
      <Sfx name="camera-click" at={2.4} />
      <Sfx name="riser" at={5.8} />

      <Chapter from={0} durationInFrames={D.s03}>
        <TornLabel text="A BRANCH BECOMES A ROOM" position={{ x: 540, y: 170 }} color={T.secondary} fontSize={36} delay={f(0.1)} rotate={-1} seed="s03-label" />
        <ScreenCard src={img("media-comments.png")} position={{ x: 540, y: 700 }} width={1020} height={740} delay={f(0.4)} objectPosition="top" />
        <ZoomInset src={img("media-comment-zoom.png")} caption="COMMENT, PINNED TO THE FRAME" position={{ x: 540, y: 1170 }} width={640} delay={f(2.4)} rotate={-3} />
        <RectStamp text="MERGE DECISION, RIGHT THERE" position={{ x: 540, y: 1370 }} width={520} delay={f(5.9)} rotate={-2} />
      </Chapter>

      <KineticCaption lines={L.s03} startFrame={0} totalDuration={D.s03} wordTimings={seg03} {...captionProps} />
    </Sequence>

    {/* S04 — Nostr, not blockchain. Editorial beat; no fabricated Nostr
        logo (none cleanly sourceable), text/wordmark treatment instead. */}
    <Sequence from={START.s04} durationInFrames={D.s04}>
      <PaperBackground theme={T} />
      <Audio src={vo("segment04")} volume={VO_VOLUME} />
      <Sfx name="whoosh-2" at={0.1} />
      <Sfx name="camera-click" at={2.6} />

      <Chapter from={0} durationInFrames={D.s04}>
        <Rss size={170} color={T.secondary} style={{ position: "absolute", left: 540 - 85, top: 280 }} />
        <SerifStamp text="Nostr" position={{ x: 540, y: 560 }} fontSize={100} delay={f(0.1)} />
        <TornLabel text="DECENTRALIZED PROTOCOL" position={{ x: 540, y: 700 }} color={T.secondary} fontSize={36} delay={f(0.4)} rotate={-1} seed="s04-label" />
        <div style={{ position: "absolute", left: 540, top: 990, transform: "translate(-50%,-50%)" }}>
          <Coins size={170} color={T.muted} />
          <Ban size={230} color={T.primary} style={{ position: "absolute", left: -30, top: -30 }} />
        </div>
        <TornLabel text="NOT BLOCKCHAIN · NO COMMEMORATIVE COIN" position={{ x: 540, y: 1300 }} color={T.secondary} fontSize={30} delay={f(1.9)} rotate={1} seed="s04-label2" />
      </Chapter>

      <KineticCaption lines={L.s04} startFrame={0} totalDuration={D.s04} wordTimings={seg04} {...captionProps} />
    </Sequence>

    {/* S05 — traction: real GitHub screenshot + zoomed star/fork badge
        (desktop screenshot text is unreadably small on its own — same
        fix astryx-blueprint applied). */}
    <Sequence from={START.s05} durationInFrames={D.s05}>
      <PaperBackground theme={T} />
      <Audio src={vo("segment05")} volume={VO_VOLUME} />
      <Sfx name="whoosh-1" at={0.1} />
      <Sfx name="camera-click" at={2.0} />

      <Chapter from={0} durationInFrames={D.s05}>
        <BrowserChrome position={{ x: 540, y: 540 }} width={920} height={540} url="github.com/block/buzz" delay={0} rotate={-1} seed="s05-browser">
          <Img src={img("github-repo.png")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
        </BrowserChrome>
        <div
          style={{
            position: "absolute", left: 540, top: 1030, transform: "translate(-50%, -50%)",
            background: "#fdfbf6", borderRadius: 16, padding: "20px 30px",
            boxShadow: "0 10px 24px rgba(38,35,32,0.3), 0 2px 8px rgba(38,35,32,0.2)",
          }}
        >
          <Img src={img("github-stars-zoom.png")} style={{ height: 64, width: "auto", display: "block" }} />
        </div>
        <CountUp to={1000} suffix="+" position={{ x: 540, y: 1290 }} fontSize={100} delay={f(0.6)} durationInFrames={f(1.6)} label="STARS · ~4 MONTHS OLD" />
      </Chapter>

      <KineticCaption lines={L.s05} startFrame={0} totalDuration={D.s05} wordTimings={seg05} {...captionProps} />
    </Sequence>

    {/* S06 — closer: ties back to the hook's Slack comparison. */}
    <Sequence from={START.s06} durationInFrames={D.s06}>
      <PaperBackground theme={T} />
      <Audio src={vo("segment06")} volume={VO_VOLUME} />

      <Chapter from={0} durationInFrames={D.s06}>
        <DoodleStar position={{ x: 220, y: 420 }} size={54} delay={f(1.4)} seed="s06-star1" />
        <DoodleStar position={{ x: 860, y: 420 }} size={46} delay={f(1.6)} seed="s06-star2" />
        <div style={{ position: "absolute", left: 540 - 160, top: 560, display: "flex", gap: 40 }}>
          <MessagesSquare size={130} color={T.secondary} />
          <Bot size={130} color={T.primary} />
        </div>
        <SerifStamp text={"Slack was built\nfor humans."} position={{ x: 540, y: 890 }} fontSize={64} delay={f(0.1)} />
        <SerifStamp text={"Buzz is betting\non what's next."} position={{ x: 540, y: 1130 }} fontSize={64} delay={f(1.0)} color={T.primary} burst />
      </Chapter>

      <KineticCaption lines={L.s06} startFrame={0} totalDuration={D.s06} wordTimings={seg06} {...captionProps} />
    </Sequence>

    {/* S07 — OUTRO (shared brand outro — same pattern as every other
        explainer video in this pipeline, not custom per-video copy). */}
    <Sequence from={START.s07} durationInFrames={D.s07}>
      <PaperBackground theme={T} />
      <PageCurl color={T.surfaceAlt} direction="right" />
      <TornDivider y={130} delay={0} seed="s07-div" color="#d3c6ab" />
      <KenBurnsDrift zoom={1.055} pan={{ x: 0, y: -8 }} seconds={6.2}>
        <StickerCutout position={{ x: 540, y: 400 }} width={210} height={210} delay={3} rotate={-2} seed="s07-logo">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a0a0a", padding: 22 }}>
            <Img src={staticFile("brands/brand-asset-1/logo-mark.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        </StickerCutout>
        <TapeStrip position={{ x: 445, y: 305 }} delay={8} rotate={-38} />
        <SerifStamp text={"Stay ahead\nof the curve"} position={{ x: 540, y: 700 }} delay={f(0.7)} fontSize={92} />
        <HighlightSwipe position={{ x: 540, y: 762 }} width={480} height={62} delay={f(1.5)} seed="s07-hl" />
        <TornLabel text="The Missing Context" position={{ x: 540, y: 940 }} delay={f(1.9)} color={T.primary} fontSize={42} seed="s07-name" rotate={-1.5} />
        <StickerCutout position={{ x: 320, y: 1240 }} width={190} height={190} delay={f(2.6)} rotate={-4} seed="s07-like">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6" }}>
            <Heart size={110} color={T.primary} fill={T.primary} strokeWidth={1} />
          </div>
        </StickerCutout>
        <TornLabel text="Like" position={{ x: 320, y: 1390 }} delay={f(3.0)} fontSize={30} seed="s07-like-label" rotate={2} />
        <StickerCutout position={{ x: 760, y: 1240 }} width={190} height={190} delay={f(3.2)} rotate={3} seed="s07-follow">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6" }}>
            <UserPlus size={104} color={T.secondary} strokeWidth={1.8} />
          </div>
        </StickerCutout>
        <TornLabel text="Follow" position={{ x: 760, y: 1390 }} delay={f(3.6)} color={T.secondary} fontSize={30} seed="s07-follow-label" rotate={-2} />
        <ScribbleCircle position={{ x: 760, y: 1240 }} width={260} height={250} delay={f(4.2)} seed="s07-circ" />
        <ScribbleSfx frame={f(4.2)} />
      </KenBurnsDrift>
    </Sequence>
  </AbsoluteFill>
);

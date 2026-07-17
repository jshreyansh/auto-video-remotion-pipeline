/**
 * Kimi K3 mini-doc — 2026-07-17, revised after first review pass. Source:
 * Moonshot AI's official blog post ("Kimi K3: Open Frontier Intelligence",
 * https://www.kimi.com/blog/kimi-k3), the official launch trailer ("Meet
 * Kimi K3", https://www.youtube.com/watch?v=bn0atstgavo, Kimi AI channel,
 * 2026-07-16), and founder/funding research (Yahoo Finance, TechCrunch,
 * Wikipedia, corroborated 2026-07-17). No HeyGen avatar — real
 * screenshots/charts sourced directly from the live blog page (via
 * scripts/capture-screenshot.mjs) plus the user's own Arena leaderboard
 * screenshot and a Financial Times headline screenshot, same
 * "screenshot the actual article" discipline as hassabis-story-blueprint.tsx.
 *
 * Review-round fixes (2026-07-17):
 * - S00: "NOW #1" stamp was clipping off the right edge of the canvas;
 *   moved above the picture. ScribbleCircle was a messy 900-wide oval
 *   sweeping across the title AND the row below; now tightly underlines
 *   just the "Kimi-K3: Ranked #1" subheading.
 * - S01 (now further down after the new founder/funding scenes):
 *   ScribbleCircle was floating in blank space nowhere near real content;
 *   now lands on the actual "Kimi K3 -> Moonshot AI * 2.8T" marker. Added
 *   an explanatory tag above the chart since its own text is too small to
 *   read on a phone.
 * - S05 (race chart): replaced the small hard-to-read line chart with a
 *   real logo-based podium visualization (Kimi/Anthropic/OpenAI marks,
 *   sized by rank, each with its real benchmark percentage) per direct
 *   feedback that logos needed to be "properly upscaled," not small.
 * - Closing line changed from "K3 is the future" (a callback to the
 *   trailer's own tagline) to "The open source ecosystem is the future"
 *   (the channel's own editorial closing thought) — dropped the
 *   "— Moonshot AI" attribution since that line is no longer their words,
 *   attributing it to them would be a fabricated quote.
 * - Voice switched to "carson" (same Cartesia voice ID as the previous
 *   "official" alias — now saved under both names in cartesia-voices.json)
 *   per explicit direction not to use the "shreyansh" voice for this one.
 * - Added two new scenes: who's behind this (founder Yang Zhilin — no
 *   cleanly-licensed photo exists per ASSET_SOURCING.md research, so a
 *   name/title card is used instead of a scraped/fabricated photo) and
 *   funding (Moonshot's raise history), for context/insight per direct
 *   request. FT headline screenshot used as supporting real-press evidence.
 *
 * Image sources (docs/ASSET_SOURCING.md):
 * - arena-leaderboard.jpg: user-supplied screenshot, Arena.ai Frontend Code
 *   Arena leaderboard, captured 2026-07-17.
 * - chart-frontier-size.png: cropped from a full-page screenshot of
 *   kimi.com/blog/kimi-k3 (scripts/capture-screenshot.mjs, captured
 *   2026-07-17), the post's own "Open frontier model size over time" chart.
 * - ft-headline.png: user-supplied screenshot, Financial Times coverage of
 *   the Kimi K3 launch, captured 2026-07-17 — corroborated independently
 *   via TechCrunch/Fortune/PYMNTS coverage of the same launch.
 * - anthropic-logo.svg / openai-logo.svg: @lobehub/icons-static-svg (MIT
 *   licensed icon set), fetched 2026-07-17, verified real SVG content.
 * - kimi-logo.png: statics.moonshot.cn (Kimi's own official site asset).
 * - No photo of founder Yang Zhilin is used — none exists under a clean
 *   license on Wikimedia Commons or Moonshot's official site (checked
 *   2026-07-17); a name/title card is used instead per ASSET_SOURCING.md's
 *   explicit fallback rule rather than an uncredited/editorial photo.
 *
 * Video source: launch-trailer.mp4 is the official YouTube video above,
 * re-encoded as-is (yt-dlp + ffmpeg re-encode only, no cuts) — played with
 * its OWN native audio, no music layered under it, per explicit user
 * direction ("use it raw, dont add any background music since it already
 * has one"). Our own narration and music are silent for its whole
 * duration; a real cut (not a hard mid-word cut) bookends it on both sides.
 */
import "react";
import React from "react";
import { Audio, Sequence, staticFile, AbsoluteFill, Img, OffthreadVideo } from "remotion";
import {
  PAPER_THEME, PaperBackground, StickerCutout, TornLabel, SerifStamp,
  ScribbleCircle, RectStamp, Chapter, DoodleSquiggle, LogoMark, CutoutPhoto,
  TapeStrip, TornDivider, HighlightSwipe, ArrowDoodle, KenBurnsDrift, PageCurl,
} from "./components/paper";
import { KineticCaption } from "./components/kinetic-captions";
import { Cpu, Microscope, Trophy, TrendingUp, Heart, UserPlus } from "lucide-react";
import introSeg00 from "../public/audio/kimi-k3/intro/segment00.json";
import introSeg01 from "../public/audio/kimi-k3/intro/segment01.json";
import introSeg02 from "../public/audio/kimi-k3/intro/segment02.json";
import introSeg03 from "../public/audio/kimi-k3/intro/segment03.json";
import introSeg04 from "../public/audio/kimi-k3/intro/segment04.json";
import outroSeg00 from "../public/audio/kimi-k3/outro/segment00.json";
import outroSeg01 from "../public/audio/kimi-k3/outro/segment01.json";
import outroSeg02 from "../public/audio/kimi-k3/outro/segment02.json";
import outroSeg03 from "../public/audio/kimi-k3/outro/segment03.json";
import outroSeg04 from "../public/audio/kimi-k3/outro/segment04.json";

const T = PAPER_THEME;
export const FPS = 30;
const f = (s: number) => Math.round(s * FPS);
const VO_VOLUME = 10 ** (-2 / 20);
const MUSIC_VOLUME = 10 ** (-24 / 20);
const SFX_VOLUME = 10 ** (-12 / 20);
const SCRIBBLE_VOLUME = 10 ** (-16 / 20);
const introVo = (s: string) => staticFile(`audio/kimi-k3/intro/${s}.wav`);
const outroVo = (s: string) => staticFile(`audio/kimi-k3/outro/${s}.wav`);
const img = (n: string) => staticFile(`images/kimi-k3/${n}`);
const sfx = (n: string) => staticFile(`audio/sfx/${n}.mp3`);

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

// Exact wav durations (ffprobe) — do not guess, see PRODUCTION_WORKFLOW.md's
// "check runtime after every VO regen" rule.
const D = {
  s00: f(6.199729) + 8,
  s00b: f(8.858396) + 8,
  s00c: f(7.778708) + 8,
  s01: f(7.395542) + 24,
  s02: f(4.2725) + 8,
  trailer: f(56.71),
  s03: f(9.531771) + 8,
  s04: f(9.241583) + 8,
  s05: f(4.678813) + 40,
  s06: f(6.524333) + 8,
  s07: f(2.090167) + 40,
  s08: f(6.2),
} as const;
let cursor = 0;
const START: Record<keyof typeof D, number> = {} as never;
for (const [k, v] of Object.entries(D)) { START[k as keyof typeof D] = cursor; cursor += v; }
export const DURATION = cursor;

const captionProps = { position: { x: 540, y: 1560 }, fontSize: 58, maxWidth: 1000, theme: T };

const L = {
  s00: ["Moonshot AI just dropped Kimi K3, and", "it's already the number one coding model", "in the world, ahead of Claude and", "GPT."],
  s00b: ["Its founder, Yang Zhilin, is a Tsinghua", "and Carnegie Mellon PhD who helped invent", "the long-context Transformer years before it became", "mainstream."],
  s00c: ["Moonshot has now raised over 4.4 billion", "dollars, backed by Alibaba and Tencent, and", "is valued at 20 billion dollars."],
  s01: ["It's a 2.8 trillion parameter model, the", "first ever open-weight model at this scale,", "bigger than every other open model on", "Earth."],
  s02: ["So what can it actually do? Moonshot", "let it build its own launch video."],
  s03: ["That's not even the wildest part. In", "a single 48 hour run, it designed", "its own computer chip, one fast enough", "to run 8,700 tokens a second."],
  s04: ["It reproduced a real physics research paper,", "cross-checking 20 papers and 300 equations, in", "about two hours. That's a one to", "two week job for a human researcher."],
  s05: ["And on raw coding benchmarks, it out-raced", "Claude and GPT to the finish line."],
  s06: ["It's open. Full weights land July 27th.", "Try it today on the app, or", "build on the API."],
  s07: ["The open source ecosystem is the future."],
};

const MUSIC_SRC = staticFile("audio/music/energetic/tyler-thank-you-instrumental.mp3");
const TRAILER_END = START.trailer + D.trailer;

export const KimiK3Blueprint: React.FC = () => (
  <AbsoluteFill>
    {/* Music was a single unscoped Audio spanning the whole timeline, which
        both bled under the trailer's own native audio (the trailer was
        supposed to play raw, silent on our side per the original "don't add
        background music, it already has one" direction) AND ran out of
        track partway through S03 (the 99s file was consumed by intro +
        most of the trailer, leaving nothing for the back half — the
        "bg music missing after the video part" bug). Fixed by scoping it to
        two Sequences that bracket the trailer, with the second resuming
        the same file from the exact frame the first left off (trimBefore),
        so it reads as one continuous track that was simply paused for the
        raw-video insert rather than a restart or a dropout. */}
    <Sequence from={0} durationInFrames={START.trailer}>
      <Audio src={MUSIC_SRC} volume={MUSIC_VOLUME} />
    </Sequence>
    <Sequence from={TRAILER_END} durationInFrames={DURATION - TRAILER_END}>
      <Audio src={MUSIC_SRC} volume={MUSIC_VOLUME} trimBefore={START.trailer} />
    </Sequence>

    {/* S00 — COLD OPEN: the leaderboard win. */}
    <Sequence from={START.s00} durationInFrames={D.s00}>
      <PaperBackground theme={T} />
      <Audio src={introVo("segment00")} volume={VO_VOLUME} />
      <Sfx name="camera-click" at={0.1} />
      <Sfx name="riser" at={1.2} />
      <Sfx name="fah-shock" at={2.0} />

      <Chapter from={0} durationInFrames={D.s00}>
        <RectStamp text="NOW #1" position={{ x: 540, y: 245 }} width={240} delay={f(2.3)} rotate={-6} seed="s00-stamp" />
        <StickerCutout position={{ x: 540, y: 850 }} width={980} height={980} delay={f(0.15)} rotate={-1} seed="s00-leaderboard">
          <Img src={img("arena-leaderboard.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
        </StickerCutout>
        <ScribbleCircle position={{ x: 476, y: 468 }} width={400} height={62} delay={f(1.9)} color={T.primary} seed="s00-circle" />
      </Chapter>

      <KineticCaption lines={L.s00} startFrame={0} totalDuration={D.s00} wordTimings={introSeg00} {...captionProps} />
    </Sequence>

    {/* S00b — NEW: who's behind this. Real photo (user-supplied, already
        background-removed — processed via torn-border-from-alpha.py per
        ASSET_SOURCING.md's rule for pre-cutout images, not re-run through
        rembg), real Tsinghua + Carnegie Mellon university marks, FT
        headline as real supporting press coverage of the same launch. */}
    <Sequence from={START.s00b} durationInFrames={D.s00b}>
      <PaperBackground theme={T} />
      <Audio src={introVo("segment01")} volume={VO_VOLUME} />
      <Sfx name="whoosh-1" at={0.1} />
      <Sfx name="camera-click" at={6.5} />

      <Chapter from={0} durationInFrames={D.s00b}>
        <CutoutPhoto src={img("yang-zhilin-cutout.png")} position={{ x: 540, y: 460 }} width={340} delay={f(0.1)} rotate={-1} seed="s00b-photo" />
        {/* University marks moved to flank the photo (were squeezed into a
            110px gap between the role tag and the co-author tag and read
            as tiny/illegible per direct feedback) and enlarged substantially. */}
        <LogoMark src={img("tsinghua-logo.png")} position={{ x: 150, y: 480 }} width={260} height={173} delay={f(2.6)} rotate={-3} />
        <LogoMark src={img("cmu-logo.png")} position={{ x: 930, y: 480 }} width={210} height={227} delay={f(2.9)} rotate={3} />
        <SerifStamp text="Yang Zhilin" position={{ x: 540, y: 740 }} fontSize={62} delay={f(0.3)} />
        <TornLabel text="FOUNDER & CEO, MOONSHOT AI" position={{ x: 540, y: 830 }} color={T.secondary} fontSize={28} delay={f(0.9)} rotate={-1} seed="s00b-role" />
        <TornLabel text="CO-AUTHOR, TRANSFORMER-XL (2019)" position={{ x: 540, y: 940 }} color={T.secondary} fontSize={26} delay={f(4.5)} rotate={-1} seed="s00b-paper" />
        <StickerCutout position={{ x: 540, y: 1260 }} width={700} height={241} delay={f(6.3)} rotate={1} seed="s00b-ft">
          <Img src={img("ft-headline.png")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </StickerCutout>
      </Chapter>

      <KineticCaption lines={L.s00b} startFrame={0} totalDuration={D.s00b} wordTimings={introSeg01} {...captionProps} />
    </Sequence>

    {/* S00c — NEW: funding. Real, sourced figures (TechCrunch, most recent
        as of 2026-07-17): $4.4B+ raised total, Series D ~May 2026 at a
        $20B valuation, backed by Alibaba/Tencent among others. */}
    <Sequence from={START.s00c} durationInFrames={D.s00c}>
      <PaperBackground theme={T} />
      <Audio src={introVo("segment02")} volume={VO_VOLUME} />
      <Sfx name="riser" at={0.1} />
      <Sfx name="whoosh-2" at={4.4} />

      <Chapter from={0} durationInFrames={D.s00c}>
        <StickerCutout position={{ x: 540, y: 480 }} width={240} height={240} delay={f(0.2)} rotate={-3} seed="s00c-trend">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", color: T.primary }}>
            <TrendingUp size={118} strokeWidth={1.6} />
          </div>
        </StickerCutout>
        <SerifStamp text="$4.4B+" position={{ x: 540, y: 750 }} fontSize={100} delay={f(0.5)} burst />
        <TornLabel text="RAISED TO DATE" position={{ x: 540, y: 900 }} color={T.secondary} fontSize={30} delay={f(1.1)} rotate={-1} seed="s00c-label1" />
        <RectStamp text="$20B VALUATION" position={{ x: 540, y: 1080 }} width={480} delay={f(4.4)} rotate={3} seed="s00c-stamp" />
        {/* Real investor logos instead of a plain text tag, per direct
            feedback — "download and add the logos of these investors too." */}
        {/* Alibaba/Tencent's actual glyphs are sparse within their own SVG
            viewBox (unlike Meituan's solid badge+wordmark lockup) — sized
            up further than a plain pixel-for-pixel match so all three read
            with similar visual weight side by side. */}
        <LogoMark src={img("alibaba-logo.svg")} position={{ x: 330, y: 1250 }} width={140} height={140} delay={f(5.4)} rotate={-3} />
        <LogoMark src={img("tencent-logo.svg")} position={{ x: 540, y: 1250 }} width={130} height={130} delay={f(5.7)} rotate={2} />
        <LogoMark src={img("meituan-logo.png")} position={{ x: 800, y: 1260 }} width={210} height={52} delay={f(6.0)} rotate={-2} />
      </Chapter>

      <KineticCaption lines={L.s00c} startFrame={0} totalDuration={D.s00c} wordTimings={introSeg02} {...captionProps} />
    </Sequence>

    {/* S01 — the 3T-class claim, real timeline chart showing Kimi K3 towering
        over every other open model. */}
    <Sequence from={START.s01} durationInFrames={D.s01}>
      <PaperBackground theme={T} />
      <Audio src={introVo("segment03")} volume={VO_VOLUME} />
      <Sfx name="whoosh-1" at={0.1} />
      <Sfx name="pop" at={4.6} />

      <Chapter from={0} durationInFrames={D.s01}>
        <TornLabel text="EVERY OPEN MODEL, PLOTTED BY SIZE" position={{ x: 540, y: 330 }} color={T.secondary} fontSize={30} delay={f(0.1)} rotate={-1} seed="s01-label-top" />
        <StickerCutout position={{ x: 540, y: 720 }} width={1000} height={620} delay={f(0.15)} rotate={1} seed="s01-chart">
          <Img src={img("chart-frontier-size.png")} style={{ width: "100%", height: "100%", objectFit: "contain", background: "#fff" }} />
        </StickerCutout>
        <ScribbleCircle position={{ x: 790, y: 600 }} width={180} height={90} delay={f(4.4)} color={T.primary} seed="s01-circle" />
        {/* Zoomed follow-up crop of the exact same marker+label, magnified —
            per direct feedback ("not much visible... zoom in this photo,
            like how we highlight github stars"): the wide chart's own text
            is too small to hold on for long, so once the circle has drawn
            attention to the right spot, cut to a tight, legible crop of it. */}
        <StickerCutout position={{ x: 620, y: 560 }} width={560} height={345} delay={f(5.6)} rotate={-2} seed="s01-zoom">
          <Img src={img("chart-frontier-zoom.png")} style={{ width: "100%", height: "100%", objectFit: "cover", background: "#fff" }} />
        </StickerCutout>
        <TornLabel text="FIRST OPEN 3T-CLASS MODEL" position={{ x: 540, y: 1160 }} color={T.secondary} fontSize={34} delay={f(4.8)} rotate={-1.5} seed="s01-label" />
      </Chapter>

      <KineticCaption lines={L.s01} startFrame={0} totalDuration={D.s01} wordTimings={introSeg03} {...captionProps} />
    </Sequence>

    {/* S02 — transition into the trailer. */}
    <Sequence from={START.s02} durationInFrames={D.s02}>
      <PaperBackground theme={T} />
      <Audio src={introVo("segment04")} volume={VO_VOLUME} />
      <Sfx name="whoosh-2" at={2.4} />

      <Chapter from={0} durationInFrames={D.s02}>
        <LogoMark src={img("kimi-logo.png")} position={{ x: 540, y: 760 }} width={340} delay={f(0.1)} rotate={-2} />
        <DoodleSquiggle position={{ x: 540, y: 960 }} width={420} delay={f(0.4)} color={T.secondary} seed="s02-sq" />
        <SerifStamp text="watch:" position={{ x: 540, y: 1120 }} fontSize={64} delay={f(2.3)} />
      </Chapter>

      <KineticCaption lines={L.s02} startFrame={0} totalDuration={D.s02} wordTimings={introSeg04} {...captionProps} />
    </Sequence>

    {/* TRAILER — the official launch video, played RAW: own native audio,
        no music, no captions, no overlays. */}
    <Sequence from={START.trailer} durationInFrames={D.trailer}>
      <AbsoluteFill style={{ backgroundColor: "#000" }}>
        <OffthreadVideo src={staticFile("video/kimi-k3/launch-trailer.mp4")} volume={1} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
      </AbsoluteFill>
    </Sequence>

    {/* S03 — chip design stat card. */}
    <Sequence from={START.s03} durationInFrames={D.s03}>
      <PaperBackground theme={T} />
      <Audio src={outroVo("segment00")} volume={VO_VOLUME} />
      <Sfx name="riser" at={0.1} />
      <Sfx name="fah-shock" at={4.9} />

      <Chapter from={0} durationInFrames={D.s03}>
        <StickerCutout position={{ x: 540, y: 560 }} width={260} height={260} delay={f(0.2)} rotate={-3} seed="s03-cpu">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", color: T.primary }}>
            <Cpu size={125} strokeWidth={1.6} />
          </div>
        </StickerCutout>
        <TornLabel text="48-HOUR AUTONOMOUS RUN" position={{ x: 540, y: 760 }} color={T.secondary} fontSize={32} delay={f(0.5)} rotate={-1} seed="s03-label1" />
        <SerifStamp text="8,700 tok/s" position={{ x: 540, y: 990 }} fontSize={92} delay={f(4.7)} burst />
        <TornLabel text="ITS OWN CHIP, ITS OWN SPEED" position={{ x: 540, y: 1200 }} color={T.primary} fontSize={30} delay={f(5.2)} rotate={1.5} seed="s03-label2" />
      </Chapter>

      <KineticCaption lines={L.s03} startFrame={0} totalDuration={D.s03} wordTimings={outroSeg00} {...captionProps} />
    </Sequence>

    {/* S04 — physics research stat card: 2 hours vs. 1-2 weeks. */}
    <Sequence from={START.s04} durationInFrames={D.s04}>
      <PaperBackground theme={T} />
      <Audio src={outroVo("segment01")} volume={VO_VOLUME} />
      <Sfx name="whoosh-1" at={0.1} />
      <Sfx name="pop" at={5.0} />

      <Chapter from={0} durationInFrames={D.s04}>
        <StickerCutout position={{ x: 540, y: 540 }} width={260} height={260} delay={f(0.2)} rotate={3} seed="s04-microscope">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6", color: T.primary }}>
            <Microscope size={125} strokeWidth={1.6} />
          </div>
        </StickerCutout>
        <TornLabel text="20+ PAPERS · 300+ EQUATIONS" position={{ x: 540, y: 740 }} color={T.secondary} fontSize={30} delay={f(0.5)} rotate={-1} seed="s04-label1" />
        <SerifStamp text="2 hours" position={{ x: 540, y: 970 }} fontSize={92} delay={f(4.9)} burst />
        <TornLabel text="VS. 1-2 WEEKS FOR A HUMAN" position={{ x: 540, y: 1180 }} color={T.primary} fontSize={30} delay={f(5.6)} rotate={1.5} seed="s04-label2" />
      </Chapter>

      <KineticCaption lines={L.s04} startFrame={0} totalDuration={D.s04} wordTimings={outroSeg01} {...captionProps} />
    </Sequence>

    {/* S05 — REDESIGNED: a real logo-based podium instead of a small,
        hard-to-read line chart. Kimi (biggest, tallest platform) ahead of
        Claude/Anthropic (medium) ahead of GPT/OpenAI (smallest) — each
        logo paired with its real AttnRes-benchmark speedup percentage
        from the blog's own chart, so the "outpaced" claim is instantly
        legible instead of requiring the viewer to read tiny axis text. */}
    <Sequence from={START.s05} durationInFrames={D.s05}>
      <PaperBackground theme={T} />
      <Audio src={outroVo("segment02")} volume={VO_VOLUME} />
      <Sfx name="whoosh-2" at={0.1} />
      <Sfx name="whoosh-1" at={1.1} />
      <Sfx name="camera-click" at={2.0} />

      <Chapter from={0} durationInFrames={D.s05}>
        <Trophy size={80} color={T.primary} style={{ position: "absolute", left: 250 - 40, top: 420 }} />
        {/* Kimi — 1st, biggest, highest platform */}
        <LogoMark src={img("kimi-logo.png")} position={{ x: 250, y: 640 }} width={210} height={210} delay={f(0.15)} rotate={-3} />
        <RectStamp text="+59.7%" position={{ x: 250, y: 810 }} width={190} delay={f(0.5)} rotate={-4} seed="s05-kimi-pct" />
        {/* Claude / Anthropic — 2nd, medium. Uses claude-color.svg (the
            actual sunburst mark) rather than anthropic.svg — the latter is
            Anthropic's corporate wordmark-derived icon and rendered as an
            unrecognizable angular "A" shape; Claude's own asterisk mark is
            what viewers actually recognize (same mark shown next to
            "Claude Fable 5" in the Arena leaderboard screenshot itself). */}
        <LogoMark src={img("claude-logo.svg")} position={{ x: 540, y: 700 }} width={170} height={170} delay={f(1.1)} rotate={2} />
        <RectStamp text="+57.1%" position={{ x: 540, y: 850 }} width={170} delay={f(1.5)} rotate={3} seed="s05-claude-pct" />
        {/* GPT / OpenAI — 3rd, smallest */}
        <LogoMark src={img("openai-logo.svg")} position={{ x: 830, y: 760 }} width={160} height={160} delay={f(2.0)} rotate={-2} />
        <RectStamp text="+17.3%" position={{ x: 830, y: 900 }} width={150} delay={f(2.4)} rotate={-3} seed="s05-openai-pct" />
        <TornLabel text="KIMI K3 · CLAUDE · GPT — KERNEL-SPEEDUP RACE" position={{ x: 540, y: 1200 }} color={T.secondary} fontSize={26} delay={f(3.0)} rotate={-1} seed="s05-label" />
      </Chapter>

      <KineticCaption lines={L.s05} startFrame={0} totalDuration={D.s05} wordTimings={outroSeg02} {...captionProps} />
    </Sequence>

    {/* S06 — availability. */}
    <Sequence from={START.s06} durationInFrames={D.s06}>
      <PaperBackground theme={T} />
      <Audio src={outroVo("segment03")} volume={VO_VOLUME} />
      <Sfx name="pop" at={0.1} />
      <Sfx name="camera-click" at={3.7} />

      <Chapter from={0} durationInFrames={D.s06}>
        <LogoMark src={img("kimi-logo.png")} position={{ x: 540, y: 620 }} width={300} delay={f(0.15)} rotate={-2} />
        <RectStamp text="OPEN WEIGHTS · JULY 27" position={{ x: 540, y: 900 }} width={620} delay={f(0.6)} rotate={-2} seed="s06-stamp" />
        <TornLabel text="APP · WORK · CODE · API" position={{ x: 540, y: 1120 }} color={T.secondary} fontSize={32} delay={f(3.6)} rotate={1.5} seed="s06-label" />
      </Chapter>

      <KineticCaption lines={L.s06} startFrame={0} totalDuration={D.s06} wordTimings={outroSeg03} {...captionProps} />
    </Sequence>

    {/* S07 — closing: the channel's own editorial thought (not a Moonshot
        quote, so no attribution — see file header). */}
    <Sequence from={START.s07} durationInFrames={D.s07}>
      <PaperBackground theme={T} />
      <Audio src={outroVo("segment04")} volume={VO_VOLUME} />

      <Chapter from={0} durationInFrames={D.s07}>
        <TrendingUp size={100} color={T.primary} style={{ position: "absolute", left: 540 - 50, top: 640 }} />
        <SerifStamp text="Open source is the future" position={{ x: 540, y: 920 }} fontSize={58} delay={f(0.1)} burst />
      </Chapter>

      <KineticCaption lines={L.s07} startFrame={0} totalDuration={D.s07} wordTimings={outroSeg04} {...captionProps} />
    </Sequence>

    {/* S08 — OUTRO (shared brand outro — same pattern as every other video
        in this pipeline, not custom per-video copy; was missing here
        entirely per direct feedback — "the end outro we have in other
        such videos, to like and follow, add that as that's missing"). */}
    <Sequence from={START.s08} durationInFrames={D.s08}>
      <PaperBackground theme={T} />
      <PageCurl color={T.surfaceAlt} direction="right" />
      <TornDivider y={130} delay={0} seed="s08-div" color="#d3c6ab" />
      <KenBurnsDrift zoom={1.055} pan={{ x: 0, y: -8 }} seconds={6.2}>
        <StickerCutout position={{ x: 540, y: 400 }} width={210} height={210} delay={3} rotate={-2} seed="s08-logo">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a0a0a", padding: 22 }}>
            <Img src={staticFile("brands/brand-asset-1/logo-mark.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        </StickerCutout>
        <TapeStrip position={{ x: 445, y: 305 }} delay={8} rotate={-38} />
        <SerifStamp text={"Stay ahead\nof the curve"} position={{ x: 540, y: 700 }} delay={f(0.7)} fontSize={92} />
        <HighlightSwipe position={{ x: 540, y: 762 }} width={480} height={62} delay={f(1.5)} seed="s08-hl" />
        <TornLabel text="The Missing Context" position={{ x: 540, y: 940 }} delay={f(1.9)} color={T.primary} fontSize={42} seed="s08-name" rotate={-1.5} />
        <StickerCutout position={{ x: 320, y: 1240 }} width={190} height={190} delay={f(2.6)} rotate={-4} seed="s08-like">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6" }}>
            <Heart size={110} color={T.primary} fill={T.primary} strokeWidth={1} />
          </div>
        </StickerCutout>
        <TornLabel text="Like" position={{ x: 320, y: 1390 }} delay={f(3.0)} fontSize={30} seed="s08-like-label" rotate={2} />
        <StickerCutout position={{ x: 760, y: 1240 }} width={190} height={190} delay={f(3.2)} rotate={3} seed="s08-follow">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6" }}>
            <UserPlus size={104} color={T.secondary} strokeWidth={1.8} />
          </div>
        </StickerCutout>
        <TornLabel text="Follow" position={{ x: 760, y: 1390 }} delay={f(3.6)} color={T.secondary} fontSize={30} seed="s08-follow-label" rotate={-2} />
        <ScribbleCircle position={{ x: 760, y: 1240 }} width={260} height={250} delay={f(4.2)} seed="s08-circ" />
        <ScribbleSfx frame={f(4.2)} />
        <ArrowDoodle from={{ x: 560, y: 1050 }} to={{ x: 660, y: 1160 }} curve={40} delay={f(4.6)} seed="s08-arrow" />
      </KenBurnsDrift>
    </Sequence>
  </AbsoluteFill>
);

/**
 * ASTRYX — Meta's open-sourced design system, mini-doc, PAPER_THEME.
 *
 * Source: https://github.com/facebook/astryx (README, CLAUDE.md, theme
 * package source files, live docs/Storybook/repo/templates/App Store
 * pages). Voice: Cartesia "oldman" (see scripts/cartesia-voices.json).
 *
 * REVISION 3 (2026-07-21, second round of user feedback — direct quotes
 * driving each change):
 * - "bring Mark Zuckerberg's photo along with Meta's logo, the WhatsApp
 *   interface... Instagram also, along with their logos" -> hook now
 *   carries real Zuckerberg cutout (Wikimedia, CC BY 2.0), Meta logo,
 *   and REAL Instagram/WhatsApp App Store screenshots + app icons.
 * - "this background music is not right... use what we used in the
 *   previous vox video... thank you instrumental" -> swapped to
 *   audio/music/energetic/tyler-thank-you-instrumental.mp3 (this is now
 *   the pipeline default for this video style, not tech/investigations).
 * - "use maybe a screenshot of the actual astryx [wordmark]" -> the
 *   LetterTiles fake-block "ASTRYX" spelling is gone; astryx-wordmark.png
 *   (real crop from the live docs homepage) is used instead.
 * - "the screenshots... are not even visible... only keep the relevant
 *   ones and make it big... so much space is empty" -> the 3-screenshot
 *   fan is gone. Every shot in this revision was redesigned around one
 *   rule: fill the 1080x1920 frame, few elements shown BIG, not many
 *   shown small.
 * - "the number doesn't even complete and the next shot starts" -> every
 *   CountUp now starts earlier in its chapter and holds >=1s after
 *   finishing before any cut (verified frame-by-frame this revision).
 * - "sound game boy effects are not good, use the ones I gave" -> traced
 *   the actual user-provided source files in ~/Downloads to their
 *   library counterparts: whoosh-1/whoosh-2/swish-whoosh/camera-click/
 *   camera-flash/riser/pencil-scribble/fah-shock/vine-boom ARE the
 *   user-provided set. pop/success/chime/click/tick/thud/boom are NOT
 *   user-provided and are no longer used anywhere in this file.
 * - "the agent can build Instagram/WhatsApp-level apps... should be in
 *   the starting part" -> this is now the hook's opening line, not a
 *   late beat.
 * - GitHub screenshot stars unreadable at desktop scale -> added a
 *   zoomed, upscaled crop of just the Fork/Star badges as its own
 *   legible callout card alongside the CountUp.
 *
 * Image sources (public/images/astryx/):
 * - astryx-wordmark.png: cropped from a live screenshot of
 *   astryx.atmeta.com (real logo as rendered on the actual site)
 * - zuckerberg-cutout.png: Wikimedia Commons, "Mark Zuckerberg F8 2019
 *   Keynote" by Anthony Quintano, CC BY 2.0, cutout via
 *   scripts/cutout-sticker.py
 * - meta.svg: public/logos/, already in the library
 * - instagram-app-screen.png, instagram-icon.png: cropped from Apple App
 *   Store's official Instagram listing (apps.apple.com), captured
 *   2026-07-21 — real app screenshots, not fabricated UI
 * - whatsapp-app-screen.png, whatsapp-icon.png: cropped from Apple App
 *   Store's official WhatsApp Messenger listing, captured 2026-07-21
 * - github-repo.png, github-stars-zoom.png: screenshot + zoomed crop,
 *   https://github.com/facebook/astryx, captured 2026-07-21
 * - claude-md.png: screenshot, https://github.com/facebook/astryx/blob/main/CLAUDE.md
 * - Theme palettes (S03) are REAL hex values copied directly from each
 *   theme package's own source comment (packages/themes/{chocolate,y2k}
 *   /src/*Theme.ts) — not invented colors.
 */
import "react";
import React from "react";
import { Audio, Sequence, staticFile, AbsoluteFill, Img, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import {
  PAPER_THEME, PaperBackground, StickerCutout, TornLabel, SerifStamp,
  RectStamp, Chapter, LogoMark, KenBurnsDrift, ScribbleCircle,
  CountUp, IconGrid, BrowserChrome, HighlightSwipe,
  TapeStrip, TornDivider, PageCurl, CutoutPhoto, DoodleStar,
} from "./components/paper";
import { KineticCaption } from "./components/kinetic-captions";
import { Smartphone, Bell, MessageCircle, Camera, Layers, Palette, Accessibility, Component, Cpu, Heart, UserPlus } from "lucide-react";
import seg00 from "../public/audio/astryx/segment00.json";
import seg01 from "../public/audio/astryx/segment01.json";
import seg02 from "../public/audio/astryx/segment02.json";
import seg03 from "../public/audio/astryx/segment03.json";
import seg04 from "../public/audio/astryx/segment04.json";
import seg05 from "../public/audio/astryx/segment05.json";

const T = PAPER_THEME;
export const FPS = 30;
const f = (s: number) => Math.round(s * FPS);
const VO_VOLUME = 10 ** (-2 / 20);
const MUSIC_VOLUME = 10 ** (-24 / 20);
const SFX_VOLUME = 10 ** (-12 / 20);
const SCRIBBLE_VOLUME = 10 ** (-16 / 20);
const vo = (s: string) => staticFile(`audio/astryx/${s}.wav`);
const img = (n: string) => staticFile(`images/astryx/${n}`);
const sfx = (n: string) => staticFile(`audio/sfx/${n}.mp3`);

// SFX pool restricted to confirmed user-provided files only (traced to
// ~/Downloads source files this revision) — no pop/success/chime/click/
// tick/thud/boom, which read as "game boy" per direct feedback.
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

const BigHeadline: React.FC<{ text: string; position: { x: number; y: number }; fontSize?: number; delay?: number }> = ({ text, position, fontSize = 62, delay = 0 }) => {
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

// A real app-screen crop shown as a proof card - drop shadow, no torn-
// paper treatment (these already have real phone chrome baked in from
// the App Store screenshots, so they read as "an actual screen").
const ScreenCard: React.FC<{
  src: string;
  position: { x: number; y: number };
  width: number;
  height: number;
  delay: number;
  rotate?: number;
}> = ({ src, position, width, height, delay, rotate = 0 }) => {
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
        borderRadius: 22,
        overflow: "hidden",
        transform: `translate(-50%, -50%) rotate(${interpolate(p, [0, 1], [rotate + 8, rotate])}deg) scale(${interpolate(p, [0, 1], [0.6, 1])})`,
        opacity: Math.min(p * 2, 1),
        boxShadow: "0 16px 34px rgba(38,35,32,0.42), 0 4px 12px rgba(38,35,32,0.28)",
      }}
    >
      <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
  );
};

// A small circular app-icon badge (real official icon), for pairing next
// to a ScreenCard — reads as "here's the actual app," not a generic mark.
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
        borderRadius: size * 0.24,
        overflow: "hidden",
        transform: `translate(-50%, -50%) rotate(${rotate}deg) scale(${interpolate(p, [0, 1], [0.5, 1])})`,
        opacity: Math.min(p * 2, 1),
        boxShadow: "0 8px 18px rgba(38,35,32,0.35)",
      }}
    >
      <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
    </div>
  );
};

// The real Astryx wordmark, on its own card - replaces the fake
// LetterTiles block-spelling from the previous revision.
const WordmarkCard: React.FC<{ position: { x: number; y: number }; width: number; delay: number }> = ({ position, width, delay }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame - delay, [0, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const height = width * (115 / 535) + 70;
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
      <Img src={img("astryx-wordmark.png")} style={{ width: "100%", height: "auto", objectFit: "contain" }} />
    </div>
  );
};

// Replaces the old color-swatch-only ThemeSwatch (user feedback: "you are
// saying 7 palettes but only showing 2... show all 7... maybe 7 unique
// kinds of designs, sort of"). Each card is either a REAL theme preview
// photo sourced directly from the repo's own docsite
// (apps/docsite/public/theme-*-preview.png — genuine mood photography
// used on astryx.atmeta.com to showcase each theme, not a fabricated
// mockup) or, for Chocolate (no preview photo exists in the repo), a
// palette-chip fallback using the real hex values from that theme's
// own source file.
const ThemeGridCard: React.FC<{
  name: string;
  position: { x: number; y: number };
  width: number;
  height: number;
  delay: number;
  rotate?: number;
  seed: string;
  src?: string;
  hexes?: string[];
}> = ({ name, position, width, height, delay, rotate = 0, seed, src, hexes }) => {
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
        height,
        borderRadius: 20,
        overflow: "hidden",
        transform: `translate(-50%, -50%) rotate(${rotate}deg) scale(${interpolate(p, [0, 1], [0.75, 1])})`,
        opacity: Math.min(p * 2, 1),
        boxShadow: "0 12px 28px rgba(38,35,32,0.34), 0 3px 8px rgba(38,35,32,0.2)",
        border: "4px solid #fff",
        background: "#fdfbf6",
      }}
    >
      {src ? (
        <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
      ) : (
        <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, padding: "0 16px" }}>
          {hexes!.map((hx, i) => (
            <div key={i} style={{ flex: 1, height: "72%", borderRadius: 10, background: hx, border: "1px solid rgba(38,35,32,0.12)" }} />
          ))}
        </div>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, background: "rgba(10,10,10,0.74)", padding: "10px 0", textAlign: "center" }}>
        <span style={{ fontFamily: T.font, fontWeight: 800, fontSize: 24, color: "#fff", textTransform: "uppercase", letterSpacing: "0.02em" }}>{name}</span>
      </div>
    </div>
  );
};

const CompareCard: React.FC<{
  label: string;
  icons: React.ReactNode[];
  position: { x: number; y: number };
  accent: string;
  delay: number;
  seed: string;
  width?: number;
}> = ({ label, icons, position, accent, delay, seed, width = 460 }) => {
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
      <div style={{ display: "flex", justifyContent: "center", gap: 26, marginBottom: 22 }}>
        {icons.map((ic, i) => (
          <div key={i} style={{ color: accent }}>{ic}</div>
        ))}
      </div>
      <div style={{ fontFamily: T.font, fontWeight: 800, fontSize: 34, color: T.text, textAlign: "center", textTransform: "uppercase", lineHeight: 1.25 }}>
        {label}
      </div>
    </div>
  );
};

const captionProps = { position: { x: 540, y: 1560 }, fontSize: 54, maxWidth: 1000, theme: T };

// Real, exact wav durations (Cartesia measurement). Hook now carries the
// primary "agent builds IG/WhatsApp-caliber apps" promise (moved from a
// late beat per direct user direction), so it runs three chapters: A
// (tease + real IG/WhatsApp screens), B (Zuckerberg/Meta reveal-of-
// source), then the combined-sequence reveal chapter (real wordmark).
const HOOK_A_DURATION = f(4.3);
const HOOK_T1 = f(8.662729) + 8;
const HOOK_OVERLAP = 15;
const HOOK_CH2_START = HOOK_T1 - HOOK_OVERLAP;
const HOOK_CH2_DURATION = HOOK_OVERLAP + f(6.815063) + 12;

const D = {
  hook: HOOK_CH2_START + HOOK_CH2_DURATION,
  s01: f(8.359188) + 10,
  s02: f(8.846792) + 10,
  s03: f(5.479938) + 10,
  s04: f(7.999292) + 10,
  s05: f(5.085188) + 20,
  s06: f(6.2),
  // Thumbnail frame (user request, 2026-07-22): YouTube's "pick a frame
  // from your video" thumbnail selector only offers frames that actually
  // exist in the upload, so the chosen thumbnail design is appended here
  // as a silent 0.5s still frame - same file serves both YouTube and
  // Instagram, no separate per-platform export.
  thumb: f(0.5),
} as const;
let cursor = 0;
const START: Record<keyof typeof D, number> = {} as never;
for (const [k, v] of Object.entries(D)) { START[k as keyof typeof D] = cursor; cursor += v; }
export const DURATION = cursor;

const L = {
  s00: ["This is Astryx: 8 years", "built inside Meta, and it's", "fully agent ready, open source,", "right now."],
  s01: ["Every great app is 2", "things: the features, and the", "design system underneath. That part", "alone can take a team", "months to build from scratch."],
  s02: ["Astryx already runs inside 13,000", "of Meta's own apps, and", "in its first stretch public,", "it's crossed 9,900 stars on", "GitHub."],
  s03: ["It even ships 7 real", "themes, from a chocolate palette", "to a bubbly 2000s throwback."],
  s04: ["Here's how they made sure", "agents could actually use it:", "a built-in test called vibe-test,", "that scores how well an", "AI writes real code with", "it."],
  s05: ["Great apps were never about", "the features. Now your agent", "can build the rest too."],
};

const MUSIC_SRC = staticFile("audio/music/energetic/tyler-thank-you-instrumental.mp3");

export const AstryxBlueprint: React.FC = () => (
  <AbsoluteFill>
    <Audio src={MUSIC_SRC} volume={MUSIC_VOLUME} />

    {/* HOOK — three chapters, one combined Sequence.
        A: the promise, with REAL Instagram + WhatsApp screens (App
           Store screenshots) shown big, side by side.
        B: who made this possible — real Zuckerberg cutout + Meta logo.
        2 (reveal): the real Astryx wordmark, on its own card. */}
    <Sequence from={START.hook} durationInFrames={D.hook}>
      <PaperBackground theme={T} />
      <Audio src={staticFile("audio/astryx-hook/segment00.wav")} volume={VO_VOLUME} />
      <Sequence from={HOOK_T1}><Audio src={vo("segment00")} volume={VO_VOLUME} /></Sequence>
      <Sfx name="whoosh-1" at={0.05} />
      <Sfx name="camera-click" at={1.4} />
      <Sfx name="riser" at={HOOK_A_DURATION / FPS - 0.4} />
      <Sfx name="whoosh-2" at={HOOK_CH2_START / FPS - 0.05} />
      <Sfx name="camera-click" at={HOOK_CH2_START / FPS + 0.2} />

      <Chapter from={0} durationInFrames={HOOK_A_DURATION + 8}>
        <BigHeadline text={"YOUR AI AGENT CAN\nBUILD APPS THAT\nFEEL LIKE THIS."} position={{ x: 540, y: 330 }} fontSize={62} delay={f(0.15)} />
        <ScreenCard src={img("instagram-app-screen.png")} position={{ x: 300, y: 1080 }} width={330} height={748} delay={f(0.6)} rotate={-6} />
        <IconBadge src={img("instagram-icon.png")} position={{ x: 300, y: 690 }} size={90} delay={f(1.0)} rotate={-6} />
        <ScreenCard src={img("whatsapp-app-screen.png")} position={{ x: 780, y: 1080 }} width={330} height={715} delay={f(1.3)} rotate={6} />
        <IconBadge src={img("whatsapp-icon.png")} position={{ x: 780, y: 700 }} size={90} delay={f(1.7)} rotate={6} />
      </Chapter>

      <Chapter from={Math.max(0, HOOK_A_DURATION - 8)} durationInFrames={HOOK_T1 - Math.max(0, HOOK_A_DURATION - 8)} exitFrames={16}>
        <BigHeadline text={"META JUST MADE\nTHAT POSSIBLE —\nAND GAVE IT AWAY FREE."} position={{ x: 540, y: 320 }} fontSize={58} delay={4} />
        <CutoutPhoto src={img("zuckerberg-cutout.png")} position={{ x: 540, y: 950 }} width={430} delay={f(0.3)} rotate={-1} seed="hook-zuck" />
        <LogoMark src={staticFile("logos/meta.svg")} position={{ x: 540, y: 1300 }} width={120} delay={f(0.7)} />
        <TornLabel text="MARK ZUCKERBERG · META CEO" position={{ x: 540, y: 1400 }} color={T.secondary} fontSize={27} delay={f(0.9)} rotate={-1} seed="hook-zuck-label" />
      </Chapter>

      <Chapter from={HOOK_CH2_START} durationInFrames={HOOK_CH2_DURATION}>
        <IconBadge src={img("instagram-icon.png")} position={{ x: 230, y: 400 }} size={100} delay={f(0.3)} rotate={-10} />
        <IconBadge src={img("whatsapp-icon.png")} position={{ x: 850, y: 400 }} size={100} delay={f(0.5)} rotate={10} />
        <KenBurnsDrift zoom={1.05} pan={{ x: 0, y: -4 }} seconds={HOOK_CH2_DURATION / FPS}>
          <WordmarkCard position={{ x: 540, y: 760 }} width={720} delay={0} />
        </KenBurnsDrift>
        <RectStamp text="OPEN SOURCED" position={{ x: 540, y: 1100 }} width={360} delay={f(0.9)} rotate={-2} />
        <TornLabel text="8 YEARS INSIDE META · AGENT READY" position={{ x: 540, y: 1260 }} color={T.secondary} fontSize={29} delay={f(1.4)} rotate={1} seed="hook-reveal-label" />
        <TornLabel text="THIS IS WHAT IT BUILDS" position={{ x: 540, y: 1420 }} color={T.muted} fontSize={26} delay={f(1.8)} rotate={-1} seed="hook-reveal-tie" />
      </Chapter>

      <KineticCaption lines={L.s00} startFrame={HOOK_T1} totalDuration={D.hook - HOOK_T1} wordTimings={seg00} {...captionProps} />
    </Sequence>

    {/* S01 — THE PAYOFF BEAT: why this matters, made concrete. REVISED
        (user feedback: "horizontal x vs y should be vertical... takes
        more space properly"): cards now stack vertically instead of
        side-by-side, filling the frame's full height instead of leaving
        the top/bottom empty around a horizontal pair. IG/WhatsApp icons
        are now bigger and centered under the features card (they're
        real examples of "the features you see"), not left-aligned with
        empty space beside them. */}
    <Sequence from={START.s01} durationInFrames={D.s01}>
      <PaperBackground theme={T} />
      <Audio src={vo("segment01")} volume={VO_VOLUME} />
      <Sfx name="whoosh-1" at={0.1} />
      <Sfx name="camera-click" at={2.0} />
      <Sfx name="riser" at={5.6} />

      <Chapter from={0} durationInFrames={D.s01}>
        <TornLabel text="EVERY GREAT APP IS 2 THINGS" position={{ x: 540, y: 200 }} color={T.secondary} fontSize={36} delay={f(0.1)} rotate={-1} seed="s01-label" />
        <CompareCard
          label={"The features you see"}
          icons={[<Bell key="b" size={50} />, <MessageCircle key="m" size={50} />, <Camera key="c" size={50} />]}
          position={{ x: 540, y: 480 }}
          width={700}
          accent={T.secondary}
          delay={f(0.4)}
          seed="s01-features"
        />
        <IconBadge src={img("instagram-icon.png")} position={{ x: 460, y: 730 }} size={110} delay={f(2.1)} rotate={-8} />
        <IconBadge src={img("whatsapp-icon.png")} position={{ x: 630, y: 730 }} size={110} delay={f(2.3)} rotate={8} />
        <SerifStamp text="vs." position={{ x: 540, y: 900 }} fontSize={70} delay={f(1.0)} color={T.muted} />
        <CompareCard
          label={"The design system underneath"}
          icons={[<Layers key="l" size={50} />, <Palette key="p" size={50} />, <Accessibility key="a" size={50} />]}
          position={{ x: 540, y: 1100 }}
          width={700}
          accent={T.primary}
          delay={f(0.7)}
          seed="s01-underneath"
        />
        <RectStamp text="MONTHS OF WORK, GONE" position={{ x: 540, y: 1420 }} width={600} delay={f(5.6)} rotate={-2} />
      </Chapter>

      <KineticCaption lines={L.s01} startFrame={0} totalDuration={D.s01} wordTimings={seg01} {...captionProps} />
    </Sequence>

    {/* S02 — scale inside Meta (13,000+ apps) AND GitHub proof. Fixed
        this revision: CountUp starts earlier and holds well before the
        chapter cut instead of getting cut off mid-count; added a
        zoomed/upscaled crop of the real Fork/Star badges since the full
        desktop screenshot text was unreadably small. */}
    <Sequence from={START.s02} durationInFrames={D.s02}>
      <PaperBackground theme={T} />
      <Audio src={vo("segment02")} volume={VO_VOLUME} />
      <Sfx name="whoosh-1" at={0.1} />
      <Sfx name="camera-click" at={4.6} />

      <Chapter from={0} durationInFrames={f(4.6)}>
        <KenBurnsDrift zoom={1.05} pan={{ x: 4, y: -4 }} seconds={4.6}>
          <IconGrid icon={<Smartphone size={32} color={T.secondary} />} rows={4} cols={7} position={{ x: 540, y: 520 }} width={760} height={440} delay={f(0.1)} stagger={1} />
          <LogoMark src={staticFile("logos/meta.svg")} position={{ x: 540, y: 850 }} width={120} delay={f(0.3)} />
          <CountUp to={13000} position={{ x: 540, y: 1120 }} fontSize={110} delay={f(0.9)} durationInFrames={f(1.8)} label="OF META'S OWN APPS" />
        </KenBurnsDrift>
      </Chapter>

      <Chapter from={f(4.6)} durationInFrames={D.s02 - f(4.6)} exitFrames={4}>
        <BrowserChrome position={{ x: 540, y: 560 }} width={820} height={470} url="github.com/facebook/astryx" delay={0} rotate={-1} seed="s02-browser">
          <Img src={img("github-repo.png")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
        </BrowserChrome>
        <div
          style={{
            position: "absolute", left: 540, top: 1000, transform: "translate(-50%, -50%)",
            background: "#fdfbf6", borderRadius: 16, padding: "18px 26px",
            boxShadow: "0 10px 24px rgba(38,35,32,0.3), 0 2px 8px rgba(38,35,32,0.2)",
          }}
        >
          <Img src={img("github-stars-zoom.png")} style={{ height: 56, width: "auto", display: "block" }} />
        </div>
        <CountUp to={9900} position={{ x: 540, y: 1280 }} fontSize={92} delay={f(0.5)} durationInFrames={f(1.6)} label="GITHUB STARS · FIRST STRETCH PUBLIC" />
      </Chapter>

      <KineticCaption lines={L.s02} startFrame={0} totalDuration={D.s02} wordTimings={seg02} {...captionProps} />
    </Sequence>

    {/* S03 — ALL 7 real themes (user feedback: "you say 7 but only show
        2... show all 7 palettes... 7 unique kinds of designs"). 6 of the
        7 cards are genuine mood-photography preview images sourced
        directly from the repo itself (apps/docsite/public/theme-*-
        preview.png); Chocolate has no preview photo in the repo, so it
        falls back to its real hex palette per ASSET_SOURCING.md's
        honest-fallback rule. */}
    <Sequence from={START.s03} durationInFrames={D.s03}>
      <PaperBackground theme={T} />
      <Audio src={vo("segment03")} volume={VO_VOLUME} />
      <Sfx name="whoosh-1" at={0.1} />
      <Sfx name="camera-click" at={1.4} />
      <Sfx name="camera-click" at={2.7} />

      <Chapter from={0} durationInFrames={D.s03}>
        <TornLabel text="7 REAL THEMES · JUST CSS VARIABLES" position={{ x: 540, y: 190 }} color={T.secondary} fontSize={38} delay={f(0.1)} rotate={-1} seed="s03-label" />
        <ThemeGridCard name="Chocolate" hexes={["#8C5927", "#B88859", "#C4AC95", "#EDE4D4", "#FFFCF7"]} position={{ x: 290, y: 430 }} width={420} height={210} delay={f(0.4)} rotate={-2} seed="s03-choc" />
        <ThemeGridCard name="Butter" src={img("theme-butter-preview.png")} position={{ x: 790, y: 430 }} width={420} height={210} delay={f(0.6)} rotate={2} seed="s03-butter" />
        <ThemeGridCard name="Matcha" src={img("theme-matcha-preview.png")} position={{ x: 290, y: 680 }} width={420} height={210} delay={f(0.8)} rotate={2} seed="s03-matcha" />
        <ThemeGridCard name="Y2K" src={img("theme-y2k-preview.png")} position={{ x: 790, y: 680 }} width={420} height={210} delay={f(1.0)} rotate={-2} seed="s03-y2k" />
        <ThemeGridCard name="Stone" src={img("theme-stone-preview.png")} position={{ x: 290, y: 930 }} width={420} height={210} delay={f(1.2)} rotate={-1} seed="s03-stone" />
        <ThemeGridCard name="Gothic" src={img("theme-gothic-preview.png")} position={{ x: 790, y: 930 }} width={420} height={210} delay={f(1.4)} rotate={1} seed="s03-gothic" />
        <ThemeGridCard name="Neutral" src={img("theme-neutral-preview.png")} position={{ x: 540, y: 1210 }} width={480} height={230} delay={f(1.6)} rotate={0} seed="s03-neutral" />
      </Chapter>

      <KineticCaption lines={L.s03} startFrame={0} totalDuration={D.s03} wordTimings={seg03} {...captionProps} />
    </Sequence>

    {/* S04 — built for agents: real CLAUDE.md + vibe-test proof, the
        concrete mechanism behind the hook's opening promise. */}
    <Sequence from={START.s04} durationInFrames={D.s04}>
      <PaperBackground theme={T} />
      <Audio src={vo("segment04")} volume={VO_VOLUME} />
      <Sfx name="riser" at={0.1} />
      <Sfx name="whoosh-2" at={2.6} />

      <Chapter from={0} durationInFrames={f(2.6)}>
        <Cpu size={120} color={T.primary} style={{ position: "absolute", left: 540 - 60, top: 560 }} />
        <SerifStamp text={"How agents\nactually use it."} position={{ x: 540, y: 850 }} fontSize={58} delay={f(0.2)} color={T.secondary} />
      </Chapter>

      <Chapter from={f(2.6)} durationInFrames={D.s04 - f(2.6)} exitFrames={4}>
        <TornLabel text="THE REPO'S OWN CLAUDE.MD" position={{ x: 540, y: 210 }} color={T.secondary} fontSize={28} delay={0} rotate={-1} seed="s04-label" />
        <BrowserChrome position={{ x: 540, y: 730 }} width={880} height={560} url="github.com/facebook/astryx/blob/main/CLAUDE.md" delay={f(0.2)} rotate={-1} seed="s04-browser">
          <Img src={img("claude-md.png")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }} />
        </BrowserChrome>
        <RectStamp text="/ VIBE-TEST" position={{ x: 540, y: 1340 }} width={320} delay={f(3.2)} rotate={-2} />
        <TornLabel text="SCORES HOW WELL AN AI CODES WITH IT" position={{ x: 540, y: 1480 }} color={T.secondary} fontSize={27} delay={f(3.6)} rotate={1} seed="s04-caption" />
      </Chapter>

      <KineticCaption lines={L.s04} startFrame={0} totalDuration={D.s04} wordTimings={seg04} {...captionProps} />
    </Sequence>

    {/* S05 — closing: ties back to the hook's opening promise. */}
    <Sequence from={START.s05} durationInFrames={D.s05}>
      <PaperBackground theme={T} />
      <Audio src={vo("segment05")} volume={VO_VOLUME} />

      <Chapter from={0} durationInFrames={D.s05}>
        <Component size={110} color={T.primary} style={{ position: "absolute", left: 540 - 55, top: 600 }} />
        <SerifStamp text={"Great apps were never\nabout the features.\nNow your agent can\nbuild the rest too."} position={{ x: 540, y: 980 }} fontSize={50} delay={f(0.1)} burst />
        <DoodleStar position={{ x: 250, y: 480 }} size={48} delay={f(1.4)} seed="s05-star1" />
        <DoodleStar position={{ x: 830, y: 480 }} size={40} delay={f(1.6)} seed="s05-star2" />
      </Chapter>

      <KineticCaption lines={L.s05} startFrame={0} totalDuration={D.s05} wordTimings={seg05} {...captionProps} />
    </Sequence>

    {/* S06 — OUTRO (shared brand outro — same pattern as every other
        explainer video in this pipeline, not custom per-video copy). */}
    <Sequence from={START.s06} durationInFrames={D.s06}>
      <PaperBackground theme={T} />
      <PageCurl color={T.surfaceAlt} direction="right" />
      <TornDivider y={130} delay={0} seed="s06-div" color="#d3c6ab" />
      <KenBurnsDrift zoom={1.055} pan={{ x: 0, y: -8 }} seconds={6.2}>
        <StickerCutout position={{ x: 540, y: 400 }} width={210} height={210} delay={3} rotate={-2} seed="s06-logo">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a0a0a", padding: 22 }}>
            <Img src={staticFile("brands/brand-asset-1/logo-mark.png")} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
          </div>
        </StickerCutout>
        <TapeStrip position={{ x: 445, y: 305 }} delay={8} rotate={-38} />
        <SerifStamp text={"Stay ahead\nof the curve"} position={{ x: 540, y: 700 }} delay={f(0.7)} fontSize={92} />
        <HighlightSwipe position={{ x: 540, y: 762 }} width={480} height={62} delay={f(1.5)} seed="s06-hl" />
        <TornLabel text="The Missing Context" position={{ x: 540, y: 940 }} delay={f(1.9)} color={T.primary} fontSize={42} seed="s06-name" rotate={-1.5} />
        <StickerCutout position={{ x: 320, y: 1240 }} width={190} height={190} delay={f(2.6)} rotate={-4} seed="s06-like">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6" }}>
            <Heart size={110} color={T.primary} fill={T.primary} strokeWidth={1} />
          </div>
        </StickerCutout>
        <TornLabel text="Like" position={{ x: 320, y: 1390 }} delay={f(3.0)} fontSize={30} seed="s06-like-label" rotate={2} />
        <StickerCutout position={{ x: 760, y: 1240 }} width={190} height={190} delay={f(3.2)} rotate={3} seed="s06-follow">
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#fdfbf6" }}>
            <UserPlus size={104} color={T.secondary} strokeWidth={1.8} />
          </div>
        </StickerCutout>
        <TornLabel text="Follow" position={{ x: 760, y: 1390 }} delay={f(3.6)} color={T.secondary} fontSize={30} seed="s06-follow-label" rotate={-2} />
        <ScribbleCircle position={{ x: 760, y: 1240 }} width={260} height={250} delay={f(4.2)} seed="s06-circ" />
        <ScribbleSfx frame={f(4.2)} />
      </KenBurnsDrift>
    </Sequence>

    {/* THUMBNAIL FRAME — silent 0.5s still of the user-supplied thumbnail
        design, appended so it's a real frame in the upload (needed for
        YouTube's frame-picker thumbnail selector); same file is used for
        both YouTube and Instagram, no separate per-platform export. */}
    <Sequence from={START.thumb} durationInFrames={D.thumb}>
      <AbsoluteFill style={{ backgroundColor: "#000" }}>
        <Img src={img("youtube-thumbnail.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </AbsoluteFill>
    </Sequence>
  </AbsoluteFill>
);

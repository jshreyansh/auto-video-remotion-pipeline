/**
 * "Strix — AI agents for penetration testing." Explainer for a technical
 * audience, built per docs/PRODUCTION_WORKFLOW.md's stages: Brief -> Script
 * -> Shot Plan -> Generate -> Build.
 *
 * Shot Plan discipline: avatar only where it earns its cost (segments 01,
 * 04, 07 - intro, the trust-building multi-agent explanation, and the
 * closing thesis). Everything else is graphics/real-screenshot only,
 * cutting avatar-seconds roughly in half versus defaulting every beat to
 * the avatar.
 *
 * Image/screenshot sources (docs/ASSET_SOURCING.md):
 * - cover.png: https://github.com/usestrix/.github/raw/main/imgs/cover.png (official repo banner)
 * - screenshot.png / screenshot-small.png: https://github.com/usestrix/strix .github/screenshot.png
 *   (real tool output — an actual vulnerability Strix found and validated, negative-pricing cart
 *   exploit). screenshot-small.png is a downsized copy (see ScreenZoomPan's comment in chrome.tsx
 *   for why — a large source image at a tight zoom rendered inconsistently in headless Chromium).
 * - repo-page.png / repo-page-small.png: https://github.com/usestrix/strix, captured via
 *   scripts/capture-screenshot.mjs, 2026-07-04. repo-page-small.png is a cropped-and-downsized copy
 *   of the region actually used, same reason as screenshot-small.png.
 * - claude-symbol.svg: Wikimedia Commons, "Claude AI symbol.svg", CC0
 * - gemini-icon.svg: Wikimedia Commons, "Google Gemini icon 2025.svg", public domain (PD-textlogo)
 * - openai-logo.svg: reused from spacex-story/ (same real logo, already sourced)
 */

import "react";
import { Audio, Sequence, staticFile, AbsoluteFill, Img, OffthreadVideo, useCurrentFrame, interpolate } from "remotion";
import { Waypoints, Globe, Terminal as TerminalIcon, Radar, UserPlus } from "lucide-react";
import { AvatarSplitLayout, AvatarFullBleed, avatarSplitCaptionPos } from "./components/avatar-layout";
import { CAPTION_POS } from "./components/layout";
import { KineticCaption } from "./components/kinetic-captions";
import { StampFlash, TallyBoard } from "./components/editfx";
import { ElevatedImage } from "./components/media";
import { Pool } from "./components/structures";
import { DEFAULT_MUSIC_TRACK } from "./components/music";
import { BrowserWindow, TerminalWindow, ScreenZoomPan, CodeBlock } from "./components/chrome";
import { ComparisonChart } from "./components/charts";
import { CommunityOutro } from "./components/community-outro";
import { GalleryGrid, FollowReminder, SplitScreen } from "./components/gallery-media";
import { BRAND_ASSET_1 } from "./brands";
import seg00 from "../public/audio/strix/segment00.json";
import seg01 from "../public/audio/strix/segment01.json";
import seg02 from "../public/audio/strix/segment02.json";
import seg03 from "../public/audio/strix/segment03.json";
import seg04 from "../public/audio/strix/segment04.json";
import seg05 from "../public/audio/strix/segment05.json";
import seg06 from "../public/audio/strix/segment06.json";
import seg07 from "../public/audio/strix/segment07.json";
import seg08 from "../public/audio/strix/segment08.json";

// Rebrand: "The Missing Context" (LIBRARY/brands/brand-asset-1) — every
// component below already accepts theme={T} and merges it over its own
// default, so swapping the theme constant re-skins the whole video with
// no per-component changes. Avatar footage is untouched (it's just a
// person talking on camera, not themed UI), so this needed zero new
// HeyGen generations.
const T = BRAND_ASSET_1.theme;
const VO_VOLUME = 10 ** (-6 / 20);
const MUSIC_VOLUME = 10 ** (-20 / 20);
const vo = (segment: string) => staticFile(`audio/strix/${segment}.wav`);
const avatarClip = (segment: string) => staticFile(`video/strix-avatar/${segment}.mp4`);
const img = (name: string) => staticFile(`images/strix-story/${name}`);
const f = (seconds: number) => Math.round(seconds * 30);

const Scrim = () => (
  <AbsoluteFill style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0) 55%, rgba(0,0,0,0.85) 100%)" }} />
);

const D = {
  hook: 212, s00: 249, s01: 208, s02: 226, s03: 336, s04: 312, s05: 304, s06: 319, s07: 224, s08: 390,
} as const;

let cursor = 0;
const START: Record<string, number> = {};
for (const [k, v] of Object.entries(D)) {
  START[k] = cursor;
  cursor += v;
}
export const DURATION = cursor;
export const FPS = 30;

const HOOK_TRANSITION_FRAMES = 10;

// Real transition between the hook and the main content - a bare hard cut
// reads as broken, not intentional (see docs/PRODUCTION_WORKFLOW.md).
const CrossfadeOut: React.FC<{ durationInFrames: number; transitionFrames: number; children: React.ReactNode }> = ({ durationInFrames, transitionFrames, children }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [durationInFrames - transitionFrames, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <div style={{ width: "100%", height: "100%", opacity }}>{children}</div>;
};

const CrossfadeIn: React.FC<{ transitionFrames: number; children: React.ReactNode }> = ({ transitionFrames, children }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, transitionFrames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <div style={{ width: "100%", height: "100%", opacity }}>{children}</div>;
};

export const StrixBlueprint: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: T.bg }}>
    {/* Music starts once the hook is over, not underneath it - the hook
        plays with its OWN native audio (see below), not our music bed.
        See docs/PRODUCTION_WORKFLOW.md's "Opening hook" note. */}
    <Sequence from={START.s00} durationInFrames={DURATION - START.s00}>
      <Audio src={DEFAULT_MUSIC_TRACK} volume={MUSIC_VOLUME} />
    </Sequence>

    {/* Persistent brand watermark, top-left, whole video. Dark-theme mark
        (white T/M + orange C) - the "light theme" file has dark-charcoal
        T/M meant for light backgrounds, which tested near-invisible on
        our black canvas (see summary), so this uses the dark-theme asset
        instead even though the light-theme file was named explicitly. */}
    <div style={{ position: "absolute", top: 36, left: 36, zIndex: 999, opacity: 0.9 }}>
      <Img src={staticFile("brands/brand-asset-1/logo-mark.png")} style={{ height: 56, objectFit: "contain" }} />
    </div>

    {/* PATTERN-INTERRUPT HOOK: a brief, deliberately unrelated attention-
        grabber before the real content - see LIBRARY/hooks-catalog.json
        for the reusable clip library (expand it, swap this file per video).
        Plays its OWN native audio (not muted, no overlap with our music -
        see the Audio Sequence above). Crossfades into SEG 00 rather than
        a bare hard cut - see docs/PRODUCTION_WORKFLOW.md. */}
    <Sequence from={START.hook} durationInFrames={D.hook}>
      <CrossfadeOut durationInFrames={D.hook} transitionFrames={HOOK_TRANSITION_FRAMES}>
        <OffthreadVideo src={staticFile("video/hooks/treasure-chest-cave.mov")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      </CrossfadeOut>
    </Sequence>

    {/* SEG 00 — EXPLOIT REVEAL: real screenshot, no avatar, let it speak */}
    <Sequence from={START.s00} durationInFrames={D.s00}>
      <Audio src={vo("segment00")} volume={VO_VOLUME} />
      <CrossfadeIn transitionFrames={HOOK_TRANSITION_FRAMES}>
        <TerminalWindow title="strix" width={960} height={1400} position={{ x: 540, y: 780 }} delay={0} theme={T}>
          <ScreenZoomPan
            src={img("screenshot-small.png")}
            naturalWidth={1000}
            naturalHeight={750}
            containerWidth={924}
            containerHeight={1328}
            keyframes={[
              { atSeconds: 0, rect: { x: 122.5, y: 0, width: 522, height: 750 } },
              { atSeconds: 3.4, rect: { x: 120, y: 56, width: 261, height: 375 }, highlightRect: { x: 127.5, y: 222.5, width: 245, height: 42.5 } },
            ]}
            theme={T}
          />
        </TerminalWindow>
        <Scrim />
        <KineticCaption
          lines={["An AI agent just found a bug that let anyone", "create orders with negative prices.", "It found it, proved it, and fixed it, all on its own."]}
          startFrame={0}
          totalDuration={D.s00}
          wordTimings={seg00}
          position={CAPTION_POS}
          fontSize={32}
          maxWidth={940}
          theme={T}
        />
      </CrossfadeIn>
    </Sequence>

    {/* SEG 01 — REVEAL: avatar, real cover banner */}
    <Sequence from={START.s01} durationInFrames={D.s01}>
      <Audio src={vo("segment01")} volume={VO_VOLUME} />
      <AvatarSplitLayout avatarSrc={avatarClip("segment01")} theme={T}>
        <AbsoluteFill style={{ backgroundColor: T.bg }}>
          <ElevatedImage src={img("cover.png")} width={880} height={230} borderRadius={12} background="#0a0a0a" position={{ x: 540, y: 230 }} delay={5} />
        </AbsoluteFill>
      </AvatarSplitLayout>
      <KineticCaption
        lines={["This is Strix, an open source AI penetration testing tool.", "Instead of scanning code for patterns,", "it runs your app like a real hacker would."]}
        startFrame={0}
        totalDuration={D.s01}
        wordTimings={seg01}
        position={avatarSplitCaptionPos()}
        fontSize={30}
        maxWidth={940}
        theme={T}
      />
    </Sequence>

    {/* SEG 02 — STATIC VS DYNAMIC: ComparisonChart, no avatar */}
    <Sequence from={START.s02} durationInFrames={D.s02}>
      <Audio src={vo("segment02")} volume={VO_VOLUME} />
      <AbsoluteFill style={{ backgroundColor: T.bg }} />
      <KineticCaption
        lines={["Most scanners just guess.", "Strix actually exploits the vulnerability and shows you proof.", "Real requests, real responses, zero false positives."]}
        startFrame={0}
        totalDuration={D.s02}
        wordTimings={seg02}
        position={CAPTION_POS}
        fontSize={30}
        maxWidth={940}
        theme={T}
      />
    </Sequence>
    <Sequence from={START.s02 + f(1.14)} durationInFrames={D.s02 - f(1.14)}>
      <ComparisonChart
        before={{ label: "Static Scanners", value: "GUESS", subtext: "Pattern matching only — no real request ever sent" }}
        after={{ label: "Strix", value: "PROOF", subtext: "Live exploit executed against your running app" }}
        width={900}
        position={{ x: 540, y: 380 }}
        delay={0}
        theme={T}
      />
      {/* Real evidence, not just labeled claims - left is a generic code
          screen (what a static scanner actually "sees"), right is our own
          real Strix report crop (public/images/strix-story/screenshot.png),
          the same one used in SEG 00. */}
      <SplitScreen
        leftSrc={staticFile("images/strix-story/generic-code-guess.png")}
        rightSrc={staticFile("images/strix-story/proof-evidence-crop.jpg")}
        leftLabel="GUESS"
        rightLabel="PROOF"
        width={940}
        height={560}
        position={{ x: 540, y: 900 }}
        delay={f(1.0)}
        theme={T}
      />
    </Sequence>

    {/* SEG 03 — TOOLKIT: TallyBoard, no avatar */}
    <Sequence from={START.s03} durationInFrames={D.s03}>
      <Audio src={vo("segment03")} volume={VO_VOLUME} />
      <AbsoluteFill style={{ backgroundColor: T.bg }} />
      {/* Real dev-desk/coding footage, heavily dimmed, grounds the toolkit
          tiles in something tangible instead of flat black - same pattern
          as SEG 04's circuit-board background. */}
      <OffthreadVideo src={staticFile("video/strix-story/dev-desk-broll.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.3 }} />
      <AbsoluteFill style={{ background: "rgba(10,10,10,0.5)" }} />
      <TallyBoard
        slots={[
          { label: "PROXY", delay: f(2.79), icon: <Waypoints size={36} />, definition: "Intercepts and rewrites every request" },
          { label: "BROWSER", delay: f(4.11), icon: <Globe size={36} />, definition: "Tests XSS, CSRF, and auth bypass live" },
          { label: "SHELL", delay: f(7.96), icon: <TerminalIcon size={36} />, definition: "Runs and validates real exploit code" },
          { label: "RECON", delay: f(9.87), emphasize: true, icon: <Radar size={36} />, definition: "Maps the attack surface automatically" },
        ]}
        position={{ x: 540, y: 820 }}
        cellWidth={310}
        cellHeight={190}
        theme={T}
      />
      <KineticCaption
        lines={[
          "It ships with a full offensive toolkit.",
          "An interception proxy, a browser for testing cross site scripting and auth bypass,",
          "a shell for exploit development, and reconnaissance tools.",
        ]}
        startFrame={0}
        totalDuration={D.s03}
        wordTimings={seg03}
        position={CAPTION_POS}
        fontSize={28}
        maxWidth={960}
        theme={T}
      />
    </Sequence>

    {/* SEG 04 — MULTI-AGENT: avatar, Pool represents "graph of agents" */}
    <Sequence from={START.s04} durationInFrames={D.s04}>
      <Audio src={vo("segment04")} volume={VO_VOLUME} />
      <AvatarSplitLayout avatarSrc={avatarClip("segment04")} theme={T}>
        <AbsoluteFill style={{ backgroundColor: T.bg }}>
          {/* Real circuit-board macro footage, heavily dimmed, grounds the
              abstract "graph of agents" in actual hardware rather than a
              flat color field - the graph itself stays the primary read. */}
          <OffthreadVideo src={staticFile("video/strix-story/circuit-board-broll.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.35 }} />
          <AbsoluteFill style={{ background: "rgba(10,10,10,0.45)" }} />
          <Pool poolSize={6} activeCount={4} label="Graph of Agents" position={{ x: 540, y: 230 }} color={T.primary} activeColor={T.primary} startDelay={f(0.5)} slotWidth={70} slotHeight={130} />
        </AbsoluteFill>
      </AvatarSplitLayout>
      <KineticCaption
        lines={["Under the hood, it's not one model.", "It's a graph of agents.", "Some recon, some exploit, some validate, and they share what they find."]}
        startFrame={0}
        totalDuration={D.s04}
        wordTimings={seg04}
        position={avatarSplitCaptionPos()}
        fontSize={28}
        maxWidth={960}
        theme={T}
      />
    </Sequence>

    {/* SEG 05 — USAGE/CI: real commands, no avatar. Audio lives in its own
        full-D.s05-duration Sequence below, sibling to these two visual
        sub-Sequences - NEVER nest <Audio> inside a shorter sub-Sequence
        than the segment's real narration length, it silently truncates
        (see docs/PRODUCTION_WORKFLOW.md's "Audio duration" note). */}
    <Sequence from={START.s05} durationInFrames={D.s05}>
      <Audio src={vo("segment05")} volume={VO_VOLUME} />
    </Sequence>
    <Sequence from={START.s05} durationInFrames={f(5.0)}>
      <AbsoluteFill style={{ backgroundColor: T.bg }} />
      <TerminalWindow title="~/app-directory" width={920} height={280} position={{ x: 540, y: 460 }} delay={5} theme={T}>
        <CodeBlock code={`$ strix --target ./app-directory`} language="bash" fontSize={24} delay={10} theme={T} />
      </TerminalWindow>
    </Sequence>
    <Sequence from={START.s05 + f(5.0)} durationInFrames={D.s05 - f(5.0)}>
      <AbsoluteFill style={{ backgroundColor: T.bg }} />
      <TerminalWindow title=".github/workflows/strix.yml" width={980} height={420} position={{ x: 540, y: 460 }} delay={0} theme={T}>
        <CodeBlock
          code={`on:\n  pull_request:\njobs:\n  security-scan:\n    steps:\n      - run: strix -n -t ./ \\\n          --scan-mode quick`}
          language="yaml"
          fontSize={19}
          delay={0}
          lineStagger={3}
          theme={T}
        />
      </TerminalWindow>
    </Sequence>
    <Sequence from={START.s05} durationInFrames={D.s05}>
      <KineticCaption
        lines={["Point it at a local codebase, a GitHub repo, or a live URL.", "Wire it into GitHub Actions,", "and it blocks vulnerable pull requests before they ship."]}
        startFrame={0}
        totalDuration={D.s05}
        wordTimings={seg05}
        position={CAPTION_POS}
        fontSize={28}
        maxWidth={960}
        theme={T}
      />
    </Sequence>

    {/* SEG 06 — SCALE: real repo page zoom, then model logos, no avatar.
        Audio in its own full-D.s06-duration Sequence - see SEG 05 note. */}
    <Sequence from={START.s06} durationInFrames={D.s06}>
      <Audio src={vo("segment06")} volume={VO_VOLUME} />
    </Sequence>
    <Sequence from={START.s06} durationInFrames={f(5.6)}>
      <BrowserWindow url="github.com/usestrix/strix" width={960} height={640} position={{ x: 540, y: 500 }} delay={0} theme={T}>
        <ScreenZoomPan
          src={img("repo-page-small.png")}
          naturalWidth={735}
          naturalHeight={550}
          containerWidth={960}
          containerHeight={600}
          keyframes={[
            { atSeconds: 0, rect: { x: 0, y: 0, width: 735, height: 459.5 } },
            { atSeconds: 3.16, rect: { x: 445, y: 333.5, width: 250, height: 156.5 }, highlightRect: { x: 537.5, y: 405, width: 65, height: 13 } },
          ]}
          theme={T}
        />
      </BrowserWindow>
    </Sequence>
    <Sequence from={START.s06 + f(5.6)} durationInFrames={D.s06 - f(5.6)}>
      <AbsoluteFill style={{ backgroundColor: T.bg }} />
      <GalleryGrid
        header="Supported Models"
        items={[
          { src: staticFile("images/spacex-story/openai-logo.svg") },
          { src: img("claude-symbol.svg") },
          { src: img("gemini-icon.svg") },
        ]}
        cellSize={130}
        position={{ x: 540, y: 500 }}
        delay={0}
        theme={T}
      />
    </Sequence>
    <Sequence from={START.s06} durationInFrames={D.s06}>
      <KineticCaption
        lines={[
          "It's Apache two point oh, completely free,",
          "and already past thirty five thousand stars on GitHub.",
          "It works with GPT five point four, Claude Sonnet four point six, or Gemini three pro.",
        ]}
        startFrame={0}
        totalDuration={D.s06}
        wordTimings={seg06}
        position={CAPTION_POS}
        fontSize={27}
        maxWidth={960}
        theme={T}
      />
    </Sequence>

    {/* SEG 07 — THESIS: avatar full-bleed */}
    <Sequence from={START.s07} durationInFrames={D.s07}>
      <Audio src={vo("segment07")} volume={VO_VOLUME} />
      <AvatarFullBleed avatarSrc={avatarClip("segment07")} />
      <KineticCaption lines={["Penetration testing used to take weeks and a team.", "Now it's a CLI command that finds the bug,", "proves it, and hands you the fix."]} startFrame={0} totalDuration={D.s07} wordTimings={seg07} position={CAPTION_POS} fontSize={30} maxWidth={940} theme={T} />
    </Sequence>
    <Sequence from={START.s07 + f(3.5)} durationInFrames={D.s07 - f(3.5)}>
      <StampFlash text="FINDS. PROVES. FIXES." mode="chip" delay={0} durationInFrames={D.s07 - f(3.5)} theme={T} />
    </Sequence>

    {/* SEG 08 — CTA: Follow reminder fills the early empty screen, then
        the WhatsApp/Discord/Telegram card builds in for the close. No
        avatar - reads as a real end-card, not a talking-head plug. */}
    <Sequence from={START.s08} durationInFrames={D.s08}>
      <Audio src={vo("segment08")} volume={VO_VOLUME} />
      <AbsoluteFill style={{ backgroundColor: T.bg }} />
    </Sequence>
    {/* Real Pexels footage (hand scrolling a phone) under "you're not the
        average scroller" specifically - literal, not generic filler. */}
    <Sequence from={START.s08} durationInFrames={f(3.1)}>
      <OffthreadVideo src={staticFile("video/strix-story/scrolling-broll.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      <Scrim />
    </Sequence>
    <Sequence from={START.s08} durationInFrames={D.s08}>
      <FollowReminder text="Follow for more stories" icon={<UserPlus size={18} />} position={{ x: 540, y: 720 }} delay={f(3.0)} holdFrames={70} theme={T} />
      <CommunityOutro
        brandName={BRAND_ASSET_1.name}
        brandLogoSrc={staticFile("brands/brand-asset-1/logo-mark.png")}
        profilePhotoSrc={staticFile("brands/brand-asset-1/profile-photo.jpg")}
        headline="Staying ahead of the headlines"
        handle="@themissingcontext"
        communities={[
          { label: "WhatsApp", iconSrc: staticFile("images/social-icons/whatsapp-real.png"), background: "#25D366", textColor: "#04160c" },
          { label: "Discord", iconSrc: staticFile("images/social-icons/discord-real.png"), background: "#5865F2" },
          { label: "Telegram", iconSrc: staticFile("images/social-icons/telegram-real.png"), background: "#29A9EB" },
        ]}
        width={940}
        position={{ x: 540, y: 920 }}
        delay={f(6.5)}
        theme={T}
      />
      <KineticCaption
        lines={[
          "If you made it this far, you're not the average scroller.",
          "Follow for more stories like this.",
          "Want the full insight reports?",
          "Join the top zero point zero zero one percent",
          "on WhatsApp, Discord, and Telegram.",
        ]}
        startFrame={0}
        totalDuration={D.s08}
        wordTimings={seg08}
        position={{ x: 540, y: 1700 }}
        fontSize={25}
        maxWidth={980}
        theme={T}
      />
    </Sequence>
  </AbsoluteFill>
);

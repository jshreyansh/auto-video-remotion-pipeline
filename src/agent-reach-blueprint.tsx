/**
 * "Agent-Reach — China's solo builders strike again." Reality-check/story
 * angle on github.com/Panniantong/Agent-Reach (51,139 stars in ~4.5
 * months): while US frontier labs sell access, one solo Chinese builder
 * shipped free internet-access for every AI agent. Built per
 * docs/PRODUCTION_WORKFLOW.md: Brief -> Script -> Shot Plan -> Generate ->
 * Build, avatar in exactly 3 places (hook, builder/ecosystem beat, button).
 *
 * Facts verified against the real repo (gh api, 2026-07-05: 51,139 stars,
 * 4,103 forks, created 2026-02-24, MIT), trendshift.io/repositories/24387
 * (#1 Python repo of the day 2026-06-14, #1 GitHub Trending 2026-06-15),
 * and andrew.ooo's 2026-06-07 review ("the lowest-friction way I've found
 * to give a coding agent free internet eyes", 22,815 stars then - i.e.
 * stars more than doubled in under a month). Twitter/X API Basic tier is
 * $200/month (X's published pricing). "Bilibili blocked yt-dlp in June"
 * is from the repo's own README/selection table (412 risk-control, moved
 * to bili-cli, 2026-06).
 *
 * Evidence-to-beat mapping (per PRODUCTION_WORKFLOW Shot Plan):
 * - repo-page.png            -> SEG02 "51,000 stars" (zoom onto star button)
 * - star-history.svg         -> SEG02 growth claim
 * - builder-profile.png      -> SEG03 "one indie builder" (whoami: "Solo
 *                               founder. All employees are AI.")
 * - deepseek/moonshot/zhipu  -> SEG03 "DeepSeek, Kimi, GLM" line
 * - flag-china/flag-usa      -> SEG03 "China ships free / US labs sell"
 * - platform logos           -> SEG01 blocked-platforms beats (word-synced)
 * - install one-liner        -> SEG04 "one command" claim
 * - tweet-vaibhav/tweet-marcus -> SEG06 "viral threads" (real posts,
 *                               supplied by the user as screenshots)
 * - hooks: gorilla-butt.mp4  -> opening pattern-interrupt (vetted, catalog)
 *
 * Asset sources (docs/ASSET_SOURCING.md):
 * - repo-page.png / builder-profile.png / trendshift-page.png /
 *   review-andrew.png: captured via scripts/capture-screenshot.mjs 2026-07-05
 * - builder-avatar.png: avatars.githubusercontent.com/u/73925474 (public
 *   GitHub profile avatar)
 * - star-history.svg: api.star-history.com for Panniantong/Agent-Reach
 * - x-logo.svg: Wikimedia "X logo 2023.svg", public domain (trademark applies)
 * - reddit-logo.svg: Wikimedia "Reddit logo.svg", public domain
 * - youtube-logo.svg: Wikimedia "YouTube full-color icon (2017).svg"
 * - bilibili-logo.svg: Wikimedia "Bilibili 2023.svg", public domain
 * - deepseek-logo.svg: Wikimedia "Deepseek-logo-icon.svg", CC0
 * - moonshot/zhipu/qwen/minimax-logo.svg: @lobehub/icons-static-svg (MIT
 *   icon set; marks belong to their owners)
 * - flag-china.svg / flag-usa.svg: Wikimedia national flags (PD)
 * - tweet-vaibhav.png / tweet-marcus.png: real X posts, screenshots
 *   supplied directly by the user 2026-07-05
 */

import "react";
import React from "react";
import { Audio, Sequence, staticFile, AbsoluteFill, Img, OffthreadVideo, useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { Search, MonitorPlay, Radar } from "lucide-react";
import { AvatarSplitLayout, AvatarFullBleed, avatarSplitCaptionPos } from "./components/avatar-layout";
import { CAPTION_POS } from "./components/layout";
import { KineticCaption } from "./components/kinetic-captions";
import { StampFlash, TallyBoard } from "./components/editfx";
import { BrowserWindow, TerminalWindow, ScreenZoomPan, CodeBlock } from "./components/chrome";
import { BarChart } from "./components/charts";
import { CommunityOutro } from "./components/community-outro";
import { GalleryGrid, SplitScreen, PolaroidFrame } from "./components/gallery-media";
import { DEFAULT_MUSIC_TRACK } from "./components/music";
import { BRAND_ASSET_1 } from "./brands";
import seg00 from "../public/audio/agent-reach/segment00.json";
import seg01 from "../public/audio/agent-reach/segment01.json";
import seg02 from "../public/audio/agent-reach/segment02.json";
import seg03 from "../public/audio/agent-reach/segment03.json";
import seg04 from "../public/audio/agent-reach/segment04.json";
import seg05 from "../public/audio/agent-reach/segment05.json";
import seg06 from "../public/audio/agent-reach/segment06.json";
import seg07 from "../public/audio/agent-reach/segment07.json";
import seg08 from "../public/audio/agent-reach/segment08.json";

const T = BRAND_ASSET_1.theme;
const VO_VOLUME = 10 ** (-6 / 20);
const MUSIC_VOLUME = 10 ** (-20 / 20);
const vo = (segment: string) => staticFile(`audio/agent-reach/${segment}.wav`);
const avatarClip = (segment: string) => staticFile(`video/agent-reach-avatar/${segment}.mp4`);
const img = (name: string) => staticFile(`images/agent-reach-story/${name}`);
const f = (seconds: number) => Math.round(seconds * 30);

const D = {
  s00: 275, // HOOK LINE - avatar split; US labs collage then builder zoom
  s01: 360, // THE PROBLEM - coding-agent logos, then blocked platforms
  s02: 345, // THE REPO - real repo zoom + star history
  s03: 385, // THE BUILDER/ECOSYSTEM - avatar split, profile then pattern
  s04: 325, // HOW IT WORKS - install one-liner + backend-swap story
  s05: 575, // TOP 3 USE CASES - word-synced tiles
  s06: 325, // RECEIPTS - real tweets + trending chip
  s07: 235, // THE BUTTON - avatar full-bleed
  s08: 310, // CTA - CommunityOutro
} as const;

let cursor = 0;
const START: Record<string, number> = {};
for (const [k, v] of Object.entries(D)) {
  START[k] = cursor;
  cursor += v;
}
export const DURATION = cursor;
export const FPS = 30;

// Platform logos on TallyBoard's dark tiles need a white chip behind them
// (the X logo is black-on-transparent - invisible on dark glass otherwise).
const LogoChip: React.FC<{ src: string }> = ({ src }) => (
  <div style={{ width: 60, height: 60, borderRadius: 14, background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center", padding: 10 }}>
    <Img src={src} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
  </div>
);

// Full-width, uncropped tweet screenshot in a rounded card - deliberately
// NOT SplitScreen/PolaroidFrame: those crop to a fixed aspect, and a
// cropped tweet loses its text. Shown one at a time, full size.
const TweetCard: React.FC<{ src: string; width: number; position: { x: number; y: number }; delay?: number }> = ({ src, width, position, delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 15, stiffness: 130 } });
  const opacity = interpolate(p, [0, 1], [0, 1], { extrapolateLeft: "clamp" });
  const scale = interpolate(p, [0, 1], [0.92, 1], { extrapolateLeft: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity,
        width,
        borderRadius: 20,
        overflow: "hidden",
        border: "1px solid rgba(255,255,255,0.14)",
        boxShadow: "0 24px 60px rgba(0,0,0,0.55)",
      }}
    >
      <Img src={src} style={{ width: "100%", display: "block" }} />
    </div>
  );
};

export const AgentReachBlueprint: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: T.bg }}>
    <Audio src={DEFAULT_MUSIC_TRACK} volume={MUSIC_VOLUME} />

    {/* Persistent brand watermark. */}
    <div style={{ position: "absolute", top: 36, left: 36, zIndex: 999, opacity: 0.9 }}>
      <Img src={staticFile("brands/brand-asset-1/logo-mark.png")} style={{ height: 56, objectFit: "contain" }} />
    </div>

    {/* SEG 00 — HOOK LINE: 50/50 split. Top zone tells the line visually:
        the US labs + their faces (with a dim US flag behind) while "$700B"
        is said, then a hard cut to the real GitHub profile zooming into
        the builder's face (dim China flag behind) on "a solo dev from
        China". focusY 22 keeps the avatar's head fully in the bottom
        half (default 51 crops the scalp in a 50/50 split). */}
    <Sequence from={START.s00} durationInFrames={D.s00}>
      <Audio src={vo("segment00")} volume={VO_VOLUME} />
      <AvatarSplitLayout avatarSrc={avatarClip("segment00")} splitRatio={0.5} focusY={22} theme={T}>
        <AbsoluteFill style={{ backgroundColor: T.bg }}>
          <Sequence from={0} durationInFrames={f(4.9)}>
            <Img src={img("flag-usa.svg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.14 }} />
            <GalleryGrid
              header="$700B / YEAR · US AI SPEND"
              items={[
                { src: img("openai-logo.svg") },
                { src: img("claude-logo.svg") },
                { src: img("xai-logo.svg") },
              ]}
              cols={3}
              cellSize={130}
              position={{ x: 540, y: 240 }}
              delay={0}
              staggerFrames={4}
              theme={T}
            />
            <PolaroidFrame src={img("sam-altman.jpg")} caption="Sam Altman" captionFontSize={17} rotation={-4} width={215} position={{ x: 220, y: 640 }} delay={8} theme={T} />
            <PolaroidFrame src={img("dario-amodei.jpg")} caption="Dario Amodei" captionFontSize={17} rotation={2} width={215} position={{ x: 540, y: 610 }} delay={13} theme={T} />
            <PolaroidFrame src={img("elon-musk.jpg")} caption="Elon Musk" captionFontSize={17} rotation={5} width={215} position={{ x: 860, y: 640 }} delay={18} theme={T} />
          </Sequence>
          <Sequence from={f(4.9)} durationInFrames={D.s00 - f(4.9)}>
            {/* Real profile page zooming into his face - the literal
                "who is this guy" beat. Rects keep the 1080x960 zone's
                1.125 aspect so nothing crops unevenly. */}
            <Img src={img("flag-china.svg")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.14 }} />
            <div style={{ position: "absolute", left: 90, top: 60, width: 900, height: 800, borderRadius: 20, overflow: "hidden", border: "1px solid rgba(255,255,255,0.16)", boxShadow: "0 24px 60px rgba(0,0,0,0.55)" }}>
              <ScreenZoomPan
                src={img("builder-profile.png")}
                naturalWidth={1400}
                naturalHeight={1080}
                containerWidth={900}
                containerHeight={800}
                keyframes={[
                  { atSeconds: 0, rect: { x: 92, y: 0, width: 1215, height: 1080 } },
                  { atSeconds: 2.2, rect: { x: 25, y: 69, width: 430, height: 382 } },
                ]}
                theme={T}
              />
            </div>
          </Sequence>
        </AbsoluteFill>
      </AvatarSplitLayout>
      <KineticCaption
        lines={["American AI labs are burning $700 billion this year.", "But the thing your AI agent was actually missing?", "A solo dev from China just shipped it, for free."]}
        startFrame={0}
        totalDuration={D.s00}
        wordTimings={seg00}
        position={CAPTION_POS}
        fontSize={36}
        maxWidth={940}
        theme={T}
      />
    </Sequence>

    {/* SEG 01 — THE PROBLEM: blocked platforms, tiles land word-synced */}
    <Sequence from={START.s01} durationInFrames={D.s01}>
      <Audio src={vo("segment01")} volume={VO_VOLUME} />
      <AbsoluteFill style={{ backgroundColor: T.bg }} />
      <OffthreadVideo src={staticFile("video/strix-story/dev-desk-broll.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.25 }} />
      <AbsoluteFill style={{ background: "rgba(10,10,10,0.55)" }} />
      {/* "Your agent can write code" gets its own visual: the coding
          agents everyone recognizes, on screen only while that line is
          said - then the blocked-platform tiles take over. */}
      <Sequence from={0} durationInFrames={f(4.4)}>
        <GalleryGrid
          header="Your agent, today"
          items={[
            { src: img("claude-logo.svg") },
            { src: img("cursor-logo.svg") },
            { src: img("windsurf-logo.svg") },
            { src: img("opencode-logo.svg") },
          ]}
          cols={4}
          cellSize={150}
          position={{ x: 540, y: 800 }}
          delay={4}
          staggerFrames={5}
          theme={T}
        />
      </Sequence>
      {/* In its own Sequence so its (faintly pre-rendered) tile frames
          can't ghost behind the coding-agent grid above - slot delays are
          re-based to this Sequence's start. */}
      <Sequence from={f(4.4)} durationInFrames={D.s01 - f(4.4)}>
        <TallyBoard
          slots={[
            { label: "TWITTER / X", delay: f(0.08), icon: <LogoChip src={img("x-logo.svg")} />, definition: "$200/month just for the API" },
            { label: "REDDIT", delay: f(2.98), icon: <LogoChip src={img("reddit-logo.svg")} />, definition: "403 — blocks server IPs" },
            { label: "YOUTUBE", delay: f(4.84), emphasize: true, icon: <LogoChip src={img("youtube-logo.svg")} />, definition: "Won't hand over transcripts" },
          ]}
          cols={1}
          cellWidth={640}
          cellHeight={185}
          position={{ x: 540, y: 800 }}
          theme={T}
        />
      </Sequence>
      <KineticCaption
        lines={["Your agent can write code, but ask it to read", "the internet and it goes blind. Twitter's API wants", "$200 a month. Reddit blocks server IPs.", "YouTube won't even hand over transcripts."]}
        startFrame={0}
        totalDuration={D.s01}
        wordTimings={seg01}
        position={CAPTION_POS}
        fontSize={34}
        maxWidth={960}
        theme={T}
      />
    </Sequence>

    {/* SEG 02 — THE REPO: real page zoom onto the star count + growth curve */}
    <Sequence from={START.s02} durationInFrames={D.s02}>
      <Audio src={vo("segment02")} volume={VO_VOLUME} />
      <AbsoluteFill style={{ backgroundColor: T.bg }} />
      <BrowserWindow url="github.com/Panniantong/Agent-Reach" width={960} height={640} position={{ x: 540, y: 470 }} delay={0} theme={T}>
        <ScreenZoomPan
          src={img("repo-page.png")}
          naturalWidth={1400}
          naturalHeight={1080}
          containerWidth={960}
          containerHeight={600}
          keyframes={[
            { atSeconds: 0, rect: { x: 0, y: 0, width: 1400, height: 875 } },
            { atSeconds: 3.2, rect: { x: 560, y: 0, width: 840, height: 525 }, highlightRect: { x: 1240, y: 82, width: 140, height: 42 } },
          ]}
          theme={T}
        />
      </BrowserWindow>
      {/* Star growth from three VERIFIED dated points (star-history.com's
          SVG came back empty and GitHub 404s this repo's stargazers
          listing, so no full curve is honestly available): repo created
          2026-02-24 (0), andrew.ooo's dated review 2026-06-07 (22,815),
          gh api 2026-07-05 (51,139). The doubling IS the story. */}
      <BarChart
        data={[
          { label: "Feb 24 · launch", value: 1, valueLabel: "0" },
          { label: "Jun 7", value: 22815, valueLabel: "22.8K" },
          { label: "Jul 5", value: 51139, valueLabel: "51.1K" },
        ]}
        width={820}
        height={480}
        maxValue={51139}
        position={{ x: 540, y: 1180 }}
        delay={f(6.0)}
        theme={T}
      />
      <StampFlash text="51,000 STARS · 4 MONTHS" mode="chip" delay={f(8.6)} durationInFrames={55} theme={T} />
      <KineticCaption
        lines={["Agent Reach. One command, and your agent reads and", "searches Twitter, Reddit, YouTube, GitHub, Bilibili —", "16 platforms, zero API fees. 51,000 stars in 4 months."]}
        startFrame={0}
        totalDuration={D.s02}
        wordTimings={seg02}
        position={{ x: 540, y: 1760 }}
        fontSize={34}
        maxWidth={980}
        theme={T}
      />
    </Sequence>

    {/* SEG 03 — THE BUILDER + ECOSYSTEM: avatar split 50/50. Top area:
        first the real profile ("Solo founder. All employees are AI."),
        then at "DeepSeek, Kimi, GLM" the pattern evidence. */}
    <Sequence from={START.s03} durationInFrames={D.s03}>
      <Audio src={vo("segment03")} volume={VO_VOLUME} />
      <AvatarSplitLayout avatarSrc={avatarClip("segment03")} splitRatio={0.5} focusY={22} theme={T}>
        <AbsoluteFill style={{ backgroundColor: T.bg }}>
          <Sequence from={0} durationInFrames={f(4.6)}>
            <BrowserWindow url="github.com/Panniantong" width={940} height={620} position={{ x: 540, y: 460 }} delay={0} theme={T}>
              <ScreenZoomPan
                src={img("builder-profile.png")}
                naturalWidth={1400}
                naturalHeight={1080}
                containerWidth={940}
                containerHeight={580}
                keyframes={[
                  { atSeconds: 0, rect: { x: 0, y: 0, width: 1400, height: 864 } },
                  { atSeconds: 1.6, rect: { x: 420, y: 175, width: 880, height: 543 }, highlightRect: { x: 445, y: 370, width: 830, height: 140 } },
                ]}
                theme={T}
              />
            </BrowserWindow>
          </Sequence>
          <Sequence from={f(4.6)} durationInFrames={D.s03 - f(4.6)}>
            <GalleryGrid
              header="The Pattern"
              items={[
                { src: img("deepseek-logo.svg") },
                { src: img("moonshot-logo.svg") },
                { src: img("zhipu-logo.svg") },
              ]}
              cols={3}
              cellSize={160}
              position={{ x: 540, y: 300 }}
              delay={0}
              theme={T}
            />
            <SplitScreen
              leftSrc={img("flag-china.svg")}
              rightSrc={img("flag-usa.svg")}
              leftLabel="CHINA: SHIPS IT FREE"
              rightLabel="US LABS: SELL ACCESS"
              direction="row"
              width={800}
              height={200}
              position={{ x: 540, y: 660 }}
              delay={f(2.1)}
              theme={T}
            />
          </Sequence>
        </AbsoluteFill>
      </AvatarSplitLayout>
      <KineticCaption
        lines={["And it's not from a lab. It's one indie builder from China.", "Sound familiar? DeepSeek, Kimi, GLM — China keeps shipping", "free what American labs sell.", "This is that story again, one solo dev at a time."]}
        startFrame={0}
        totalDuration={D.s03}
        wordTimings={seg03}
        position={CAPTION_POS}
        fontSize={34}
        maxWidth={960}
        theme={T}
      />
    </Sequence>

    {/* SEG 04 — HOW IT WORKS: the real one-line install + the backend-swap
        story (yt-dlp -> bili-cli, June 2026, from the repo's own docs). */}
    <Sequence from={START.s04} durationInFrames={D.s04}>
      <Audio src={vo("segment04")} volume={VO_VOLUME} />
      <AbsoluteFill style={{ backgroundColor: T.bg }} />
      <OffthreadVideo src={staticFile("video/meta-ai-story/circuit-board-broll.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.25 }} />
      <AbsoluteFill style={{ background: "rgba(10,10,10,0.55)" }} />
      <TerminalWindow title="your-agent" width={960} height={340} position={{ x: 540, y: 560 }} delay={5} theme={T}>
        <CodeBlock
          code={`> Help me install Agent Reach:\n  https://raw.githubusercontent.com/Panniantong/\n  agent-reach/main/docs/install.md\n\n✓ That's the whole setup.`}
          language="bash"
          fontSize={24}
          delay={12}
          theme={T}
        />
      </TerminalWindow>
      <StampFlash text="BILIBILI BLOCKED yt-dlp" kicker="JUNE 2026" mode="chip" invert delay={f(5.87)} durationInFrames={50} theme={T} />
      <StampFlash text="USERS DID NOTHING." kicker="BACKEND AUTO-SWAPPED" mode="chip" delay={f(7.87)} durationInFrames={62} theme={T} />
      <KineticCaption
        lines={["It's not another wrapper. It picks, installs, and", "health-checks the best free backend for every platform.", "When Bilibili blocked yt-dlp in June, they swapped", "backends. Users did nothing."]}
        startFrame={0}
        totalDuration={D.s04}
        wordTimings={seg04}
        position={CAPTION_POS}
        fontSize={34}
        maxWidth={960}
        theme={T}
      />
    </Sequence>

    {/* SEG 05 — TOP 3 USE CASES (standard beat for GitHub-repo videos):
        tiles land exactly on the narration's 1 / 2 / 3. */}
    <Sequence from={START.s05} durationInFrames={D.s05}>
      <Audio src={vo("segment05")} volume={VO_VOLUME} />
      <AbsoluteFill style={{ backgroundColor: T.bg }} />
      <OffthreadVideo src={staticFile("video/strix-story/scrolling-broll.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.22 }} />
      <AbsoluteFill style={{ background: "rgba(10,10,10,0.6)" }} />
      <StampFlash text="TOP 3 USE CASES" mode="chip" delay={f(0.1)} durationInFrames={55} theme={T} />
      <TallyBoard
        slots={[
          { label: "1 · MARKET RESEARCH", delay: f(2.16), icon: <Search size={40} />, definition: "What do Twitter & Reddit actually think?" },
          { label: "2 · VIDEO DIGESTION", delay: f(9.29), icon: <MonitorPlay size={40} />, definition: "Any YouTube link → full summary" },
          { label: "3 · COMPETITOR WATCH", delay: f(13.75), emphasize: true, icon: <Radar size={40} />, definition: "Every platform, monitored daily" },
        ]}
        cols={1}
        cellWidth={680}
        cellHeight={190}
        position={{ x: 540, y: 800 }}
        theme={T}
      />
      <KineticCaption
        lines={["Top 3 ways people use it.", "1: market research, ask your agent what Twitter", "and Reddit actually think. 2: paste any YouTube link,", "get the full summary. 3: your agent monitors", "competitors across every platform, daily."]}
        startFrame={0}
        totalDuration={D.s05}
        wordTimings={seg05}
        position={CAPTION_POS}
        fontSize={34}
        maxWidth={960}
        theme={T}
      />
    </Sequence>

    {/* SEG 06 — RECEIPTS: the real viral tweets (user-supplied screenshots),
        shown full-width uncropped, one at a time. */}
    <Sequence from={START.s06} durationInFrames={D.s06}>
      <Audio src={vo("segment06")} volume={VO_VOLUME} />
      <AbsoluteFill style={{ backgroundColor: T.bg }} />
      <Sequence from={0} durationInFrames={f(5.2)}>
        <TweetCard src={img("tweet-vaibhav.png")} width={920} position={{ x: 540, y: 880 }} delay={4} />
      </Sequence>
      <Sequence from={f(5.2)} durationInFrames={D.s06 - f(5.2)}>
        <TweetCard src={img("tweet-marcus.png")} width={920} position={{ x: 540, y: 880 }} delay={0} />
      </Sequence>
      <StampFlash text="#1 GITHUB TRENDING" kicker="STARS 2X IN A MONTH" mode="chip" delay={f(6.52)} durationInFrames={60} theme={T} />
      <KineticCaption
        lines={["The internet noticed. Viral threads, reviewers calling it", "the lowest-friction way to give an agent internet eyes,", "#1 on GitHub trending, and stars doubled in the last month."]}
        startFrame={0}
        totalDuration={D.s06}
        wordTimings={seg06}
        position={{ x: 540, y: 1720 }}
        fontSize={34}
        maxWidth={980}
        theme={T}
      />
    </Sequence>

    {/* SEG 07 — THE BUTTON: avatar full-bleed */}
    <Sequence from={START.s07} durationInFrames={D.s07}>
      <Audio src={vo("segment07")} volume={VO_VOLUME} />
      <AvatarFullBleed avatarSrc={avatarClip("segment07")} />
      <KineticCaption
        lines={["The labs are selling you smarter models.", "Builders like this are handing agents the internet.", "Guess which one your agent needed more."]}
        startFrame={0}
        totalDuration={D.s07}
        wordTimings={seg07}
        position={CAPTION_POS}
        fontSize={36}
        maxWidth={940}
        theme={T}
      />
    </Sequence>

    {/* SEG 08 — CTA */}
    <Sequence from={START.s08} durationInFrames={D.s08}>
      <Audio src={vo("segment08")} volume={VO_VOLUME} />
      <AbsoluteFill style={{ backgroundColor: T.bg }} />
      <CommunityOutro
        brandName={BRAND_ASSET_1.name}
        brandLogoSrc={staticFile("brands/brand-asset-1/logo-mark.png")}
        profilePhotoSrc={staticFile("brands/brand-asset-1/profile-photo.jpg")}
        headline="Beyond the headlines. Behind the impact."
        handle="@themissingcontext"
        communities={[
          { label: "WhatsApp", iconSrc: staticFile("images/social-icons/whatsapp-real.png"), background: "#25D366", textColor: "#04160c" },
          { label: "Discord", iconSrc: staticFile("images/social-icons/discord-real.png"), background: "#5865F2" },
          { label: "Telegram", iconSrc: staticFile("images/social-icons/telegram-real.png"), background: "#29A9EB" },
        ]}
        width={1020}
        position={{ x: 540, y: 980 }}
        delay={f(0.2)}
        theme={T}
      />
      <KineticCaption
        lines={["Want tools like this before they trend?", "Follow The Missing Context, and join our", "WhatsApp, Discord, and Telegram."]}
        startFrame={0}
        totalDuration={D.s08}
        wordTimings={seg08}
        position={{ x: 540, y: 1780 }}
        fontSize={32}
        maxWidth={980}
        theme={T}
      />
    </Sequence>
  </AbsoluteFill>
);

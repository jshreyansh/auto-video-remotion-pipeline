/**
 * "Page Agent — The GUI Agent Living in Your Webpage." Explainer for a technical
 * audience about Alibaba's open-source (MIT) in-page AI agent library. Built per
 * docs/PRODUCTION_WORKFLOW.md: Brief -> Script -> Shot Plan -> Generate -> Build.
 *
 * Angle: China tech provocation — "Chinese AI labs shocked America again" — Alibaba
 * shipping what the West builds as complex infrastructure as one script tag.
 *
 * Shot Plan discipline: avatar only where it earns its cost (SEG 01 — Alibaba
 * identity + paradigm flip explainer; SEG 04 — integration punchline; SEG 07 —
 * closing thesis). Everything else is graphics/screenshot-only.
 *
 * Evidence-to-beat mapping:
 * - repo-page.png            -> SEG 00 "one line of HTML" reveal
 * - demo-page.png            -> SEG 00 demo page zoom (script tag)
 * - jack-ma.jpg              -> SEG 01 "Jack Ma's company" beat
 * - alibaba-logo.png         -> SEG 01 "Alibaba" stamp
 * - flag-china.svg           -> SEG 00 "Chinese AI labs" watermark opener
 * - flag-usa.svg             -> SEG 00 "shocked America" dissolve
 * - enterprise-crm.png       -> SEG 05 "before" SaaS dashboard split
 * - model logos (openai/claude/gemini/qwen) -> SEG 03 "bring your own LLM" grid
 *
 * Image sources (docs/ASSET_SOURCING.md):
 * - jack-ma.jpg: Wikimedia Commons, CC-BY-2.0
 * - flag-china.svg / flag-usa.svg: Wikimedia Commons, public domain
 * - repo-page.png / demo-page.png / enterprise-crm.png: captured via
 *   scripts/capture-screenshot.mjs 2026-07-06
 * - alibaba-logo.png: GitHub organization avatar
 * - model icons: @lobehub/icons-static-svg (MIT)
 */

import "react";
import React from "react";
import {
  Audio,
  Sequence,
  staticFile,
  AbsoluteFill,
  Img,
  OffthreadVideo,
  useCurrentFrame,
  interpolate,
} from "remotion";
import {
  Bot,
  Code,
  FileInput,
  Headphones,
  Puzzle,
  Server,
  ShoppingCart,
  Waypoints,
} from "lucide-react";
import { AvatarSplitLayout, AvatarFullBleed, avatarSplitCaptionPos } from "./components/avatar-layout";
import { CAPTION_POS } from "./components/layout";
import { KineticCaption } from "./components/kinetic-captions";
import { StampFlash, TallyBoard, DateStamp } from "./components/editfx";
import { TerminalWindow, CodeBlock } from "./components/chrome";
import { ComparisonChart } from "./components/charts";
import { CommunityOutro } from "./components/community-outro";
import { GalleryGrid, SplitScreen, FollowReminder } from "./components/gallery-media";
import { CinematicPhotoCard } from "./components/cinematic";
import { DEFAULT_MUSIC_TRACK } from "./components/music";
import { BRAND_ASSET_1 } from "./brands";

const T = BRAND_ASSET_1.theme;
const VO_VOLUME = 10 ** (-6 / 20);
const MUSIC_VOLUME = 10 ** (-20 / 20);
const vo = (segment: string) => staticFile(`audio/page-agent/${segment}.wav`);
const avatarClip = (segment: string) => staticFile(`video/page-agent-avatar/${segment}.mp4`);
const img = (name: string) => staticFile(`images/page-agent-story/${name}`);
const f = (seconds: number) => Math.round(seconds * 30);

// ---- SEGMENT DURATIONS (from ffprobe of actual TTS audio) ----
const D = {
  s00: 301,  // 10.03s — SHOCK
  s01: 488,  // 16.25s — ALIBABA IDENTITY + PARADIGM FLIP
  s02: 506,  // 16.86s — OUTSIDE vs INSIDE
  s03: 511,  // 17.04s — HOW IT WORKS (DOM → LLM → Action)
  s04: 157,  // 5.25s  — ONE SCRIPT INTEGRATION
  s05: 607,  // 20.25s — TOP 3 USE CASES
  s06: 305,  // 10.17s — CHROME EXTENSION
  s07: 394,  // 13.14s — THESIS
  s08: 244,  // 8.13s  — CTA
} as const;

let cursor = 0;
const START: Record<string, number> = {};
for (const [k, v] of Object.entries(D)) {
  START[k] = cursor;
  cursor += v;
}
export const DURATION = cursor; // 3513 frames ≈ 117 seconds
export const FPS = 30;

const C_COLS = Math.ceil(Math.sqrt(6));

// ---- INLINE COMPONENTS ----

/** Chinese flag watermark: slow opacity pulse behind content */
const ChinaWatermark: React.FC<{ delay?: number; hold?: number }> = ({ delay = 0, hold = 60 }) => {
  const frame = useCurrentFrame();
  const adjusted = Math.max(0, frame - delay);
  const fadeIn = Math.min(1, adjusted / 30);
  const fadeOut = Math.max(0, 1 - Math.max(0, adjusted - hold) / 30);
  const opacity = fadeIn * fadeOut * 0.2;
  return (
    <div style={{ position: "absolute", width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none", zIndex: 1 }}>
      <Img src={img("flag-china.svg")} style={{ width: "80%", opacity, objectFit: "contain" }} />
    </div>
  );
};

/** Outside-side icon grid — 3 icons with labels + X-overlay animation */
const OutsideIcons: React.FC<{ delay?: number; crossAfter?: number }> = ({ delay = 0, crossAfter = 999 }) => {
  const frame = useCurrentFrame();
  const adjusted = Math.max(0, frame - delay);
  const items = [
    { Icon: Puzzle, label: "Browser Extension", d: 0 },
    { Icon: Bot, label: "Headless Browser", d: 20 },
    { Icon: Server, label: "MCP Server", d: 40 },
  ];
  return (
    <div style={{ position: "absolute", top: 250, left: 0, width: "100%", zIndex: 5, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      {items.map(({ Icon, label, d }, i) => {
        const entry = Math.min(1, Math.max(0, (adjusted - d) / 12));
        const crossed = crossAfter <= adjusted - d;
        const cx = crossed ? Math.min(1, (adjusted - d - crossAfter) / 8) : 0;
        return (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, opacity: entry, transform: `translateY(${(1 - entry) * 30}px)` }}>
            <div style={{ position: "relative", width: 40, height: 40, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon size={32} color={crossed ? "#FF444480" : T.muted} />
              {cx > 0 && (
                <svg width={52} height={52} style={{ position: "absolute", opacity: cx }}>
                  <line x1="4" y1="4" x2="48" y2="48" stroke="#FF3333" strokeWidth={5} strokeLinecap="round" />
                  <line x1="48" y1="4" x2="4" y2="48" stroke="#FF3333" strokeWidth={5} strokeLinecap="round" />
                </svg>
              )}
            </div>
            <span style={{ color: crossed ? T.muted : T.text, fontSize: 15, fontFamily: T.mono, textDecoration: crossed ? "line-through #FF3333" : "none", opacity: crossed ? 0.5 : 1 }}>{label}</span>
          </div>
        );
      })}
    </div>
  );
};

/** Split-screen wipe: left side collapses to nothing */
const CollapseLeft: React.FC = () => {
  const frame = useCurrentFrame();
  const p = Math.min(1, frame / 30);
  const clip = interpolate(p, [0, 1], [50, 0]);
  return (
    <div style={{ position: "absolute", left: 0, top: 0, width: "100%", height: "100%", zIndex: 20, clipPath: `inset(0 ${100 - clip}% 0 0)`, backgroundColor: T.bg }} />
  );
};

/** Expanding DOM tree — branching SVG nodes */
const ExpandingDOMTree: React.FC<{ delay?: number }> = ({ delay = 0 }) => {
  const frame = useCurrentFrame();
  const adjusted = Math.max(0, frame - delay);
  const p = Math.min(1, adjusted / 90);
  const nodes = [
    { id: 0, x: 540, y: 600, label: "<html>" },
    { id: 1, x: 340, y: 450, label: "<head>" },
    { id: 2, x: 740, y: 450, label: "<body>" },
    { id: 3, x: 260, y: 320, label: "<title>" },
    { id: 4, x: 420, y: 320, label: "<script>" },
    { id: 5, x: 660, y: 320, label: "<div>" },
    { id: 6, x: 820, y: 320, label: "<form>" },
    { id: 7, x: 660, y: 210, label: "<input>" },
    { id: 8, x: 820, y: 210, label: "<button>" },
    { id: 9, x: 420, y: 210, label: "<!-- AI -->", glow: true },
  ];
  const edges = [[0,1],[0,2],[1,3],[1,4],[2,5],[2,6],[5,7],[5,8],[4,9]];
  const vis = (n: number) => Math.min(1, Math.max(0, (p - n * 0.01) * 2));
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", top: 0, left: 0, zIndex: 2, pointerEvents: "none" }}>
      {edges.map(([a,b]) => {
        const v = Math.min(vis(a), vis(b));
        return <line key={`e${a}-${b}`} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} stroke={T.primary} strokeWidth={2} opacity={v * 0.5} />;
      })}
      {nodes.map((n) => {
        const v = vis(n.id);
        const s = 0.6 + v * 0.4;
        return (
          <g key={n.id} transform={`translate(${n.x},${n.y}) scale(${s})`}>
            {n.glow ? <circle r={50} fill="none" stroke={T.primary} strokeWidth={4} opacity={v * 0.5} /> : null}
            <rect x={-45} y={-16} width={90} height={32} rx={6} fill={n.glow ? T.primary : T.surface} stroke={n.glow ? T.primary : T.glassBorder} strokeWidth={1.5} opacity={v} />
            <text x={0} y={5} textAnchor="middle" fill={n.glow ? "#000" : T.text} fontSize={11} fontFamily="'JetBrains Mono', monospace" opacity={v * 0.9}>{n.label}</text>
          </g>
        );
      })}
    </svg>
  );
};

const Scrim = () => (
  <AbsoluteFill style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0) 55%, rgba(0,0,0,0.85) 100%)", zIndex: 10, pointerEvents: "none" }} />
);

// ====================================================================
// MAIN COMPOSITION
// ====================================================================
export const PageAgentBlueprint: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: T.bg }}>
    {/* Brand watermark */}
    <div style={{ position: "absolute", top: 36, left: 36, zIndex: 999, opacity: 0.9 }}>
      <Img src={staticFile("brands/brand-asset-1/logo-mark.png")} style={{ height: 56, objectFit: "contain" }} />
    </div>

    {/* Music bed */}
    <Sequence from={START.s00} durationInFrames={DURATION - START.s00}>
      <Audio src={DEFAULT_MUSIC_TRACK} volume={MUSIC_VOLUME} />
    </Sequence>

    {/* ============================================================ */}
    /* SEG 00 — THE SHOCK (10s) */
    /* Arc: OUTSIDE vs INSIDE split → X-cross → DOM expands → code → Jack Ma + Alibaba */
    {/* ============================================================ */}
    <Sequence from={START.s00} durationInFrames={D.s00}>
      <Audio src={vo("segment00")} volume={VO_VOLUME} />

      {/* [0-2.5s] TWO WORLDS */}
      <Sequence from={0} durationInFrames={f(2.5)}>
        <AbsoluteFill style={{ backgroundColor: T.bg }} />
        <div style={{ position: "absolute", left: 0, width: "50%", height: "100%", borderRight: `1px solid ${T.glassBorder}`, zIndex: 2 }}>
          <div style={{ textAlign: "center", marginTop: 80, marginBottom: 30 }}><span style={{ color: T.muted, fontSize: 14, letterSpacing: 4, textTransform: "uppercase" }}>THE OUTSIDE</span></div>
          <OutsideIcons delay={0} />
        </div>
        <div style={{ position: "absolute", left: "50%", width: "50%", height: "100%", zIndex: 2 }}>
          <div style={{ textAlign: "center", marginTop: 80 }}><span style={{ color: T.primary, fontSize: 14, letterSpacing: 4, textTransform: "uppercase" }}>THE INSIDE</span></div>
          <div style={{ marginTop: 200, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ width: 50, height: 50, borderRadius: "50%", backgroundColor: T.primary, boxShadow: `0 0 100px ${T.primary}80` }} />
            <span style={{ color: T.text, fontSize: 12, fontFamily: T.mono, marginTop: 20, opacity: 0.5 }}>ONE &lt;script&gt; TAG</span>
          </div>
        </div>
      </Sequence>

      {/* [2.5-4.5s] CROSS-OUT */}
      <Sequence from={f(2.5)} durationInFrames={f(2.0)}>
        <AbsoluteFill style={{ backgroundColor: T.bg }} />
        <div style={{ position: "absolute", left: 0, width: "50%", height: "100%", borderRight: `1px solid ${T.glassBorder}`, zIndex: 2 }}>
          <div style={{ textAlign: "center", marginTop: 80, marginBottom: 30 }}><span style={{ color: T.muted, fontSize: 14, letterSpacing: 4, textTransform: "uppercase" }}>THE OUTSIDE</span></div>
          <OutsideIcons delay={0} crossAfter={5} />
        </div>
        <div style={{ position: "absolute", left: "50%", width: "50%", height: "100%", zIndex: 2 }}>
          <div style={{ textAlign: "center", marginTop: 80 }}><span style={{ color: T.primary, fontSize: 14, letterSpacing: 4, textTransform: "uppercase" }}>THE INSIDE</span></div>
          <div style={{ marginTop: 200, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ width: 50, height: 50, borderRadius: "50%", backgroundColor: T.primary, boxShadow: `0 0 100px ${T.primary}80` }} />
          </div>
        </div>
        <CollapseLeft />
      </Sequence>

      {/* [4.5-6s] DOM EXPANDS + USA/CHINA FLAGS */}
      <Sequence from={f(4.5)} durationInFrames={f(1.5)}>
        <AbsoluteFill style={{ backgroundColor: T.bg }} />
        <div style={{ position: "absolute", width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none", zIndex: 1, opacity: 0.15 }}>
          <Img src={img("flag-usa.svg")} style={{ width: "60%", objectFit: "contain" }} />
        </div>
        <ChinaWatermark delay={15} />
        <ExpandingDOMTree delay={0} />
        <div style={{ position: "absolute", bottom: 520, left: 0, width: "100%", textAlign: "center", zIndex: 10 }}>
          <span style={{ color: T.text, fontSize: 18, letterSpacing: 3, opacity: 0.6 }}>YOUR WEBPAGE. WITH AI.</span>
        </div>
      </Sequence>

      {/* [6-8.5s] CODE REVEAL */}
      <Sequence from={f(6.0)} durationInFrames={f(2.5)}>
        <AbsoluteFill style={{ backgroundColor: T.bg }} />
        <TerminalWindow title="page-agent" width={800} height={140} position={{ x: 540, y: 700 }} delay={0} theme={T}>
          <CodeBlock code={`<script src="https://cdn.jsdelivr.net/npm/page-agent">`} language="html" fontSize={21} delay={5} theme={T} />
        </TerminalWindow>
        <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", boxShadow: `inset 0 0 150px ${T.primary}40`, pointerEvents: "none", zIndex: 2 }} />
      </Sequence>

      {/* [8.5-10s] JACK MA + ALIBABA REVEAL */}
      <Sequence from={f(8.5)} durationInFrames={D.s00 - f(8.5)}>
        <AbsoluteFill style={{ backgroundColor: T.bg }} />
        <ChinaWatermark delay={0} hold={120} />
        <div style={{ position: "absolute", left: 80, top: 400, zIndex: 5 }}>
          <CinematicPhotoCard src={img("jack-ma.jpg")} name="Jack Ma" title="Alibaba Group Founder" width={380} position={{ x: 540, y: 540 }} theme={T} />
        </div>
        <div style={{ position: "absolute", left: 540, top: 520, zIndex: 5 }}>
          <Img src={img("alibaba-logo.png")} style={{ width: 180, objectFit: "contain" }} />
        </div>
        <div style={{ position: "absolute", right: 100, bottom: 600, zIndex: 5 }}>
          <DateStamp text="SHIPPED." position={{ x: 700, y: 620 }} delay={10} theme={T} />
        </div>
      </Sequence>
      <Sequence from={START.s00 + f(9.0)} durationInFrames={f(1.0)}>
        <StampFlash text="ALIBABA" mode="full" delay={0} durationInFrames={f(1.0)} theme={T} />
      </Sequence>

      <KineticCaption lines={["Chinese AI labs just shocked America — again.", "But this time it's not a model.", "It's one line of HTML. And it gives any web page its own AI brain."]} startFrame={0} totalDuration={D.s00} position={{ x: 540, y: 1700 }} fontSize={28} maxWidth={960} theme={T} />
    </Sequence>

    {/* ============================================================ */}
    {/* SEG 01 — ALIBABA IDENTITY + PARADIGM FLIP (16s) — AVATAR */}
    {/* ============================================================ */}
    <Sequence from={START.s01} durationInFrames={D.s01}>
      <Audio src={vo("segment01")} volume={VO_VOLUME} />
      <AvatarSplitLayout avatarSrc={avatarClip("segment01")} theme={T} splitRatio={0.45}>
        <AbsoluteFill style={{ backgroundColor: T.bg }}>
          <OffthreadVideo src={staticFile("video/strix-story/dev-desk-broll.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.25 }} />
          <AbsoluteFill style={{ background: "rgba(10,10,10,0.5)" }} />
          <Sequence from={0} durationInFrames={f(5.0)}>
            <div style={{ position: "absolute", left: 60, top: 40, zIndex: 5 }}>
              <CinematicPhotoCard src={img("jack-ma.jpg")} name="Jack Ma" title="Alibaba Group Founder" width={260} position={{ x: 540, y: 540 }} theme={T} />
            </div>
          </Sequence>
          <Sequence from={f(5.0)} durationInFrames={D.s01 - f(5.0)}>
            <TallyBoard slots={[
              { label: "CLOUD", delay: f(0.5), icon: <ShoppingCart size={24} />, definition: "China's largest cloud provider" },
              { label: "COMMERCE", delay: f(2.0), icon: <ShoppingCart size={24} />, definition: "Taobao, Tmall, the backbone" },
              { label: "PAGE AGENT", delay: f(3.5), emphasize: true, icon: <Code size={24} />, definition: "Now: in-page AI agents" },
            ]} position={{ x: 270, y: 180 }} cellWidth={230} cellHeight={110} theme={T} />
            <div style={{ position: "absolute", left: 180, top: 500, zIndex: 10 }}>
              <DateStamp text="INSIDE. NOT OUTSIDE." position={{ x: 230, y: 500 }} delay={f(6.0)} theme={T} />
            </div>
          </Sequence>
        </AbsoluteFill>
      </AvatarSplitLayout>
      <KineticCaption lines={["This isn't a startup in Silicon Valley.", "This is Alibaba — Jack Ma's company — shipping AI agents into your frontend.", "The same company that built China's cloud, its e-commerce backbone,", "and now: an AI that lives inside your web page, not outside it."]} startFrame={0} totalDuration={D.s01} position={avatarSplitCaptionPos()} fontSize={24} maxWidth={960} theme={T} />
    </Sequence>

    {/* ============================================================ */}
    {/* SEG 02 — OUTSIDE vs INSIDE PARADIGM FLIP (17s) — no avatar  */}
    {/* ============================================================ */}
    <Sequence from={START.s02} durationInFrames={D.s02}>
      <Audio src={vo("segment02")} volume={VO_VOLUME} />
    </Sequence>
    <Sequence from={START.s02} durationInFrames={f(5.0)}>
      <AbsoluteFill style={{ backgroundColor: T.bg }} />
      <div style={{ position: "absolute", left: 0, width: "50%", height: "100%", zIndex: 2 }}>
        <OutsideIcons delay={0} crossAfter={8} />
      </div>
      <div style={{ position: "absolute", left: "50%", width: "50%", height: "100%", borderLeft: `1px solid ${T.primary}40`, zIndex: 2 }}>
        <div style={{ marginTop: 250, display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ width: 40, height: 40, borderRadius: "50%", backgroundColor: T.primary, opacity: 0.8 }} />
          <span style={{ color: T.text, fontSize: 11, fontFamily: T.mono, marginTop: 12, opacity: 0.4 }}>IN-PAGE</span>
        </div>
      </div>
    </Sequence>
    <Sequence from={START.s02 + f(5.0)} durationInFrames={D.s02 - f(5.0)}>
      <AbsoluteFill style={{ backgroundColor: T.bg }} />
      <OffthreadVideo src={staticFile("video/strix-story/circuit-board-broll.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.2 }} />
      <AbsoluteFill style={{ background: "rgba(10,10,10,0.6)" }} />
      <div style={{ position: "absolute", top: 500, left: 0, width: "100%", display: "flex", justifyContent: "center", zIndex: 5 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          {[
            { icon: <Code size={28} />, label: "Live DOM", sub: "Your page's structure" },
            { icon: <Waypoints size={28} />, label: "LLM", sub: "GPT, Claude, Qwen..." },
            { icon: <Bot size={28} />, label: "Actions", sub: "Click. Fill. Navigate." },
          ].map((n, i) => (
            <React.Fragment key={i}>
              {i > 0 && <div style={{ width: 40, height: 2, backgroundColor: T.primary, opacity: 0.3 }} />}
              <div style={{ width: 240, padding: "14px 16px", backgroundColor: T.surface, border: `1px solid ${T.glassBorder}`, borderRadius: 12, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                {n.icon}
                <span style={{ color: T.text, fontSize: 14, fontFamily: T.mono }}>{n.label}</span>
                <span style={{ color: T.muted, fontSize: 11 }}>{n.sub}</span>
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>
    </Sequence>
    <Sequence from={START.s02} durationInFrames={D.s02}>
      <KineticCaption lines={["Every AI web agent you've seen works from the outside.", "Browser extensions. Headless browsers. MCP servers.", "Page Agent flips it — it lives inside your web app.", "Same DOM. Same session. Same login.", "Your frontend just became an AI agent without asking for a single permission."]} startFrame={0} totalDuration={D.s02} position={CAPTION_POS} fontSize={24} maxWidth={960} theme={T} />
    </Sequence>

    {/* ============================================================ */}
    {/* SEG 03 — HOW IT WORKS (17s) — no avatar */}
    {/* ============================================================ */}
    <Sequence from={START.s03} durationInFrames={D.s03}>
      <Audio src={vo("segment03")} volume={VO_VOLUME} />
    </Sequence>
    <Sequence from={START.s03} durationInFrames={f(7.0)}>
      <AbsoluteFill style={{ backgroundColor: T.bg }} />
      <TerminalWindow title="page-agent" width={880} height={200} position={{ x: 540, y: 500 }} delay={0} theme={T}>
        <CodeBlock code={`import { PageAgent } from 'page-agent'\nconst agent = new PageAgent({ model: 'qwen3.5-plus' })\nawait agent.execute('Click the login button')`} language="typescript" fontSize={18} delay={5} theme={T} />
      </TerminalWindow>
    </Sequence>
    <Sequence from={START.s03 + f(7.0)} durationInFrames={D.s03 - f(7.0)}>
      <AbsoluteFill style={{ backgroundColor: T.bg }} />
      <GalleryGrid header="Bring Your Own LLM" items={[
        { src: img("openai-logo.svg") },
        { src: img("claude-logo.svg") },
        { src: img("gemini-logo.svg") },
        { src: img("qwen-logo.svg") },
        { src: img("ollama-logo.svg") },
      ]} cellSize={100} position={{ x: 540, y: 600 }} delay={0} theme={T} />
    </Sequence>
    <Sequence from={START.s03} durationInFrames={D.s03}>
      <KineticCaption lines={["No screenshots. No multi-modal models.", "It reads your live DOM as pure text, feeds it to any LLM you choose —", "GPT, Claude, Qwen, even Ollama local —", "and executes actions directly. Clicks. Fills. Navigates.", "All from a script tag."]} startFrame={0} totalDuration={D.s03} position={CAPTION_POS} fontSize={24} maxWidth={960} theme={T} />
    </Sequence>

    {/* ============================================================ */}
    {/* SEG 04 — ONE SCRIPT INTEGRATION (5s) — AVATAR */}
    {/* ============================================================ */}
    <Sequence from={START.s04} durationInFrames={D.s04}>
      <Audio src={vo("segment04")} volume={VO_VOLUME} />
      <AvatarSplitLayout avatarSrc={avatarClip("segment04")} theme={T}>
        <AbsoluteFill style={{ backgroundColor: T.bg }}>
          <TerminalWindow title="" width={700} height={80} position={{ x: 270, y: 220 }} delay={0} theme={T}>
            <div style={{ padding: "10px 16px" }}>
              <span style={{ color: "#50FA7B", fontFamily: "'JetBrains Mono', monospace", fontSize: 16 }}>{'<script src="page-agent">'}</span>
            </div>
          </TerminalWindow>
          <div style={{ position: "absolute", left: 230, top: 260, zIndex: 5 }}>
            <DateStamp text="SHIPPED." position={{ x: 230, y: 260 }} delay={20} theme={T} />
          </div>
        </AbsoluteFill>
      </AvatarSplitLayout>
      <KineticCaption lines={["One script. Zero backend rewrite.", "Your product just shipped an AI copilot."]} startFrame={0} totalDuration={D.s04} position={avatarSplitCaptionPos()} fontSize={28} maxWidth={940} theme={T} />
    </Sequence>

    {/* ============================================================ */}
    {/* SEG 05 — TOP 3 USE CASES (20s) — no avatar */}
    {/* ============================================================ */}
    <Sequence from={START.s05} durationInFrames={D.s05}>
      <Audio src={vo("segment05")} volume={VO_VOLUME} />
    </Sequence>
    <Sequence from={START.s05} durationInFrames={D.s05}>
      <AbsoluteFill style={{ backgroundColor: T.bg }} />
      <OffthreadVideo src={staticFile("video/strix-story/dev-desk-broll.mp4")} muted style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.12 }} />
      <AbsoluteFill style={{ background: "rgba(10,10,10,0.6)" }} />
      <TallyBoard slots={[
        { label: "SaaS AI COPILOT", delay: f(0.5), icon: <Bot size={28} />, definition: "Natural language into any product. Zero backend changes." },
        { label: "SMART FORM FILLING", delay: f(4.0), icon: <FileInput size={28} />, definition: "20-click ERP workflows become one sentence." },
        { label: "ACCESSIBILITY", delay: f(7.5), icon: <Headphones size={28} />, definition: "Voice control. Screen readers. Zero barrier." },
      ]} position={{ x: 540, y: 260 }} cellWidth={300} cellHeight={140} theme={T} />

      {/* Supporting visual: before/after */}
      <Sequence from={f(1.5)} durationInFrames={f(5.0)}>
        <SplitScreen leftSrc={img("enterprise-crm.png")} rightSrc={img("enterprise-crm.png")} leftLabel="BEFORE" rightLabel='AFTER: "show invoices"' width={780} height={260} position={{ x: 540, y: 760 }} delay={0} direction="row" theme={T} />
        <div style={{ position: "absolute", right: 100, top: 700, width: 160, padding: "6px 12px", backgroundColor: T.primary, borderRadius: 10, zIndex: 10, opacity: 0.85 }}>
          <span style={{ color: "#000", fontSize: 12, fontFamily: T.font, fontWeight: 600 }}>"Show me last month's invoices"</span>
        </div>
      </Sequence>

      <Sequence from={f(6.0)} durationInFrames={f(5.0)}>
        <ComparisonChart before={{ label: "OLD WAY", value: "20 CLICKS", subtext: "5 menus, 4 dropdowns, 3 form screens" }} after={{ label: "PAGE AGENT", value: "1 SENTENCE", subtext: '"Enter new vendor invoice #4512"' }} width={660} position={{ x: 540, y: 780 }} delay={0} theme={T} />
      </Sequence>

      <Sequence from={f(11.0)} durationInFrames={f(9.0)}>
        <div style={{ position: "absolute", top: 760, left: 0, width: "100%", display: "flex", justifyContent: "center", zIndex: 5 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            <div style={{ width: 140, padding: "12px 14px", backgroundColor: T.surface, border: `1px solid ${T.glassBorder}`, borderRadius: 10, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <Headphones size={28} color={T.primary} />
              <span style={{ color: T.text, fontSize: 12, fontFamily: T.mono }}>Voice</span>
            </div>
            <div style={{ width: 50, height: 2, backgroundColor: T.primary, opacity: 0.3 }} />
            <div style={{ width: 140, padding: "12px 14px", backgroundColor: T.primary, borderRadius: 10, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <Code size={28} color="#000" />
              <span style={{ color: "#000", fontSize: 12, fontFamily: T.mono, fontWeight: 600 }}>Agent</span>
            </div>
            <div style={{ width: 50, height: 2, backgroundColor: T.primary, opacity: 0.3 }} />
            <div style={{ width: 140, padding: "12px 14px", backgroundColor: T.surface, border: `1px solid ${T.glassBorder}`, borderRadius: 10, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
              <Waypoints size={28} color={T.primary} />
              <span style={{ color: T.text, fontSize: 12, fontFamily: T.mono }}>Action</span>
            </div>
          </div>
        </div>
      </Sequence>
    </Sequence>
    <Sequence from={START.s05} durationInFrames={D.s05}>
      <KineticCaption lines={["Three ways people actually use it.", "One: SaaS AI Copilot — natural language into any product, no backend changes.", "Two: Smart Form Filling — 20-click ERP workflows become one sentence.", "Three: Accessibility — voice control for any web app, screen readers, zero barrier."]} startFrame={0} totalDuration={D.s05} position={CAPTION_POS} fontSize={22} maxWidth={960} theme={T} />
    </Sequence>

    {/* ============================================================ */}
    {/* SEG 06 — CHROME EXTENSION (10s) — AVATAR */}
    {/* ============================================================ */}
    <Sequence from={START.s06} durationInFrames={D.s06}>
      <Audio src={vo("segment06")} volume={VO_VOLUME} />
      <AvatarSplitLayout avatarSrc={avatarClip("segment06")} theme={T}>
        <AbsoluteFill style={{ backgroundColor: T.bg }}>
          <div style={{ position: "absolute", top: 180, left: 60, right: 60, zIndex: 5, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16 }}>
              <div style={{ width: 60, height: 60, borderRadius: 12, backgroundColor: T.surface, border: `1px solid ${T.glassBorder}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: 28 }}>🌐</span>
              </div>
              <div style={{ width: 30, height: 2, backgroundColor: T.primary, opacity: 0.3 }} />
              <div style={{ width: 60, height: 60, borderRadius: 12, backgroundColor: T.surface, border: `1px solid ${T.glassBorder}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: 28 }}>🔗</span>
              </div>
              <div style={{ width: 30, height: 2, backgroundColor: T.primary, opacity: 0.3 }} />
              <div style={{ width: 60, height: 60, borderRadius: 12, backgroundColor: T.surface, border: `1px solid ${T.glassBorder}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ fontSize: 28 }}>🔑</span>
              </div>
            </div>
            <span style={{ color: T.muted, fontSize: 12, fontFamily: T.mono }}>Cross-tab · Cross-site · Authorized</span>
          </div>
        </AbsoluteFill>
      </AvatarSplitLayout>
      <KineticCaption lines={["Need to go beyond one page?", "Optional Chrome extension turns it into a full browser agent —", "cross-tab, cross-site, with user authorization built in."]} startFrame={0} totalDuration={D.s06} position={avatarSplitCaptionPos()} fontSize={24} maxWidth={940} theme={T} />
    </Sequence>

    {/* ============================================================ */}
    {/* SEG 07 — THESIS (13s) — AVATAR FULL BLEED */}
    {/* ============================================================ */}
    <Sequence from={START.s07} durationInFrames={D.s07}>
      <Audio src={vo("segment07")} volume={VO_VOLUME} />
      <AvatarFullBleed avatarSrc={avatarClip("segment07")} />
      <ChinaWatermark delay={f(4.0)} hold={f(4.0)} />
      <KineticCaption lines={["The West is building infrastructure to control the web.", "Alibaba built something that lives in it.", "Same capability. Zero infrastructure.", "Your web app doesn't need an extension — it just needs a voice."]} startFrame={0} totalDuration={D.s07} position={CAPTION_POS} fontSize={24} maxWidth={940} theme={T} />
    </Sequence>
    <Sequence from={START.s07 + f(5.0)} durationInFrames={D.s07 - f(5.0)}>
      <StampFlash text="INSIDE-OUT" mode="chip" delay={0} durationInFrames={D.s07 - f(5.0)} theme={T} />
    </Sequence>

    {/* ============================================================ */}
    {/* SEG 08 — CTA (8s) */}
    {/* ============================================================ */}
    <Sequence from={START.s08} durationInFrames={D.s08}>
      <Audio src={vo("segment08")} volume={VO_VOLUME} />
      <AbsoluteFill style={{ backgroundColor: T.bg }} />
    </Sequence>
    <Sequence from={START.s08} durationInFrames={D.s08}>
      <FollowReminder text="Follow for more stories" icon={<Code size={18} />} position={{ x: 540, y: 700 }} delay={f(1.0)} holdFrames={60} theme={T} />
      <CommunityOutro brandName={BRAND_ASSET_1.name} brandLogoSrc={staticFile("brands/brand-asset-1/logo-mark.png")} profilePhotoSrc={staticFile("brands/brand-asset-1/profile-photo.jpg")} headline="Staying ahead of the headlines" handle="@themissingcontext" communities={[
        { label: "WhatsApp", iconSrc: staticFile("images/social-icons/whatsapp-real.png"), background: "#25D366", textColor: "#04160c" },
        { label: "Discord", iconSrc: staticFile("images/social-icons/discord-real.png"), background: "#5865F2" },
        { label: "Telegram", iconSrc: staticFile("images/social-icons/telegram-real.png"), background: "#29A9EB" },
      ]} width={940} position={{ x: 540, y: 920 }} delay={f(2.5)} theme={T} />
      <KineticCaption lines={["If you made it this far, follow for more stories like this.", "Join the top 0.001%", "on WhatsApp, Discord, and Telegram."]} startFrame={0} totalDuration={D.s08} position={{ x: 540, y: 1700 }} fontSize={24} maxWidth={980} theme={T} />
    </Sequence>
  </AbsoluteFill>
);

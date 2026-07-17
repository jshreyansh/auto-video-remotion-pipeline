/**
 * Component Gallery — real rendered instances of the active component set,
 * one small looping clip per component, for design/component-gallery.html.
 * This exists so the "component library reference" is guaranteed accurate:
 * it's the literal rendered output of the real code in src/components/*,
 * not a hand-drawn approximation of what a component looks like.
 *
 * Each demo is a self-contained composition registered in src/index.tsx as
 * Gallery_<ComponentName>, rendered individually via
 * scripts/render-component-gallery.sh.
 */

import "react";
import { AbsoluteFill, staticFile } from "remotion";
import { Sparkles, Palette, Scissors, Package, UserPlus } from "lucide-react";
import { HeartPulse, Dumbbell, Footprints, Map as MapIcon } from "lucide-react";
import { PAPER_THEME, PaperBackground, StickerCutout, TornLabel, SerifStamp, TapeStrip, TornDivider, IconGrid, OverlayRegion, RubberStamp } from "./components/paper";
import { CINEMATIC_THEME, CinematicPhotoCard, CinematicBox, CinematicPath, QuoteCard } from "./components/cinematic";
import { Counter, Outro } from "./components/modcontv2";
import { KineticCaption } from "./components/kinetic-captions";
import { ElevatedImage } from "./components/media";
import { LoadBalancer, Database, Cache, SystemBox, Pool, Queue } from "./components/structures";
import {
  StampFlash, RedactedReveal, TallyBoard, DateStamp, PromptToGame,
  PhoneFeedMock, AcquisitionSlam, NotificationPop, TypeWriter, SealStamp,
} from "./components/editfx";
import { EvidencePhoto, EvidenceLink } from "./components/evidence-board";
import { AvatarSplitLayout, AvatarPipLayout, AvatarFullBleed, avatarSplitCaptionPos } from "./components/avatar-layout";
import { BrowserWindow, TerminalWindow, ScreenZoomPan, CodeBlock, CursorPoint } from "./components/chrome";
import { BarChart, LineChart, PieChart, DonutChart, AreaChart, ProgressBars, ComparisonChart, CircularProgress } from "./components/charts";
import { ImageComparisonSlider } from "./components/media";
import { Scalable } from "./components/scalable";
import { CommunityOutro } from "./components/community-outro";
import { PhotoStack, PolaroidFrame, ImageCarousel, GalleryGrid, MasonryGrid, SplitScreen, LowerThird, FollowReminder, Timeline } from "./components/gallery-media";
import { FlowScene, LiveCounter, TokenMeter, StagePill } from "./components/flowscene";
import { DeviceFrame, PhoneFeed, AppScreenScroll } from "./components/device";
import { Monitor, Shield, CreditCard, Search as SearchIcon, MessageSquare, Database as DatabaseIcon, Cpu, PlusSquare } from "lucide-react";

const T = CINEMATIC_THEME;
const Bg: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>{children}</AbsoluteFill>
);

export const GalleryPhotoCard: React.FC = () => (
  <Bg>
    <CinematicPhotoCard
      src={staticFile("images/pocket-story/zuckerberg.jpg")}
      name="Mark Zuckerberg"
      title="Founder & CEO, Meta"
      position={{ x: 540, y: 500 }}
      width={640}
      height={480}
      delay={5}
      theme={T}
    />
  </Bg>
);

export const GalleryBox: React.FC = () => (
  <Bg>
    <CinematicBox label="Pocket" highlight position={{ x: 300, y: 500 }} delay={5} theme={T} />
    <CinematicBox label="Meta AI" position={{ x: 500, y: 500 }} delay={20} theme={T} />
    <CinematicBox label="Vibes" position={{ x: 680, y: 500 }} delay={35} theme={T} />
    <CinematicBox label="Edits" position={{ x: 830, y: 500 }} delay={50} theme={T} />
  </Bg>
);

export const GalleryPath: React.FC = () => (
  <Bg>
    <CinematicPath
      nodes={[{ label: "Gizmo" }, { label: "Acquired" }, { label: "Meta" }, { label: "Pocket" }]}
      position={{ x: 540, y: 500 }}
      width={800}
      delay={5}
      cycleFrames={110}
      theme={T}
    />
  </Bg>
);

export const GalleryCounter: React.FC = () => (
  <Bg>
    <Counter from={0} to={635000} label="Gizmo lifetime installs" position={{ x: 540, y: 500 }} fontSize={64} color={T.primary} delay={5} theme={T} />
  </Bg>
);

export const GalleryCaption: React.FC = () => (
  <Bg>
    <KineticCaption
      lines={["Most people won't notice", "until it's already everywhere."]}
      startFrame={0}
      totalDuration={90}
      position={{ x: 540, y: 500 }}
      fontSize={36}
      theme={T}
    />
  </Bg>
);

export const GalleryElevatedImage: React.FC = () => (
  <Bg>
    <ElevatedImage src={staticFile("images/pocket-story/meta-logo.png")} width={140} height={140} position={{ x: 540, y: 500 }} delay={5} />
  </Bg>
);

export const GalleryLoadBalancer: React.FC = () => (
  <Bg>
    <LoadBalancer label="Load Balancer" position={{ x: 540, y: 500 }} color={T.primary} startDelay={5} />
  </Bg>
);

export const GalleryDatabase: React.FC = () => (
  <Bg>
    <Database label="Database" position={{ x: 540, y: 500 }} color={T.primary} startDelay={5} />
  </Bg>
);

export const GalleryCache: React.FC = () => (
  <Bg>
    <Cache label="Cache" position={{ x: 540, y: 500 }} color={T.primary} startDelay={5} />
  </Bg>
);

export const GallerySystemBox: React.FC = () => (
  <Bg>
    <SystemBox title="System" subtitle="generic container" position={{ x: 540, y: 500 }} width={480} height={320} color={T.primary} startDelay={5} />
  </Bg>
);

export const GalleryOutro: React.FC = () => (
  <Outro takeaway="Most people won't notice until it's already everywhere." cta="Follow for the next one" duration={90} theme={T} />
);

export const GalleryPool: React.FC = () => (
  <Bg>
    <Pool poolSize={6} activeCount={4} label="Connection Pool" position={{ x: 540, y: 500 }} color={T.primary} activeColor={T.primary} startDelay={5} />
  </Bg>
);

export const GalleryQueue: React.FC = () => (
  <Bg>
    <Queue
      items={[
        { id: "1", label: "Job 1", status: "done" },
        { id: "2", label: "Job 2", status: "processing" },
        { id: "3", label: "Job 3", status: "waiting" },
        { id: "4", label: "Job 4", status: "waiting" },
      ]}
      label="Task Queue"
      position={{ x: 540, y: 500 }}
      color={T.primary}
      startDelay={5}
    />
  </Bg>
);

export const GalleryStampFlashChip: React.FC = () => (
  <Bg>
    <ElevatedImage src={staticFile("images/pocket-story/meta-logo.png")} width={140} height={140} position={{ x: 540, y: 500 }} delay={0} />
    <StampFlash text="AI PHONE?" mode="chip" delay={10} durationInFrames={80} theme={T} />
  </Bg>
);

export const GalleryStampFlashFull: React.FC = () => (
  <Bg>
    <StampFlash text="PLOT TWIST" mode="full" delay={5} durationInFrames={85} theme={T} />
  </Bg>
);

export const GalleryRedactedReveal: React.FC = () => (
  <Bg>
    <RedactedReveal text="TOLD ABSOLUTELY NO ONE" mode="censor" position={{ x: 540, y: 500 }} fontSize={40} delay={5} theme={T} />
  </Bg>
);

export const GalleryTallyBoard: React.FC = () => (
  <Bg>
    <TallyBoard
      slots={[
        { label: "META AI", delay: 10, icon: <Sparkles size={36} />, definition: "The model generating each clip" },
        { label: "VIBES", delay: 30, icon: <Palette size={36} />, definition: "Color grade and tone pass" },
        { label: "EDITS", delay: 50, icon: <Scissors size={36} />, definition: "Cut timing and pacing" },
        { label: "POCKET", delay: 70, emphasize: true, icon: <Package size={36} />, definition: "The final packaged export" },
      ]}
      position={{ x: 540, y: 500 }}
      cellWidth={310}
      cellHeight={190}
      theme={T}
    />
  </Bg>
);

export const GalleryDateStamp: React.FC = () => (
  <Bg>
    <DateStamp text="JUN 29 2026 · LIVE" position={{ x: 540, y: 500 }} delay={5} theme={T} />
  </Bg>
);

export const GallerySealStamp: React.FC = () => (
  <Bg>
    <SealStamp text="Banned" subtext="Export Control" flagSrc={staticFile("images/agent-reach-story/flag-usa.svg")} position={{ x: 540, y: 500 }} delay={5} theme={T} />
  </Bg>
);

export const GalleryEvidenceLink: React.FC = () => (
  <Bg>
    <EvidenceLink from={{ x: 458, y: 500 }} to={{ x: 604, y: 500 }} delay={15} drawFrames={20} theme={T} />
    <EvidencePhoto src={staticFile("images/agent-reach-story/flag-usa.svg")} caption="Source" position={{ x: 340, y: 500 }} width={220} rotation={-4} delay={0} theme={T} />
    <EvidencePhoto src={staticFile("images/agent-reach-story/flag-china.svg")} caption="Named" position={{ x: 740, y: 500 }} width={220} rotation={3} delay={6} theme={T} />
  </Bg>
);

export const GalleryPromptToGame: React.FC = () => (
  <Bg>
    <PromptToGame prompt="a puzzle where you sort colors..." position={{ x: 540, y: 500 }} typeDelay={5} collapseDelay={50} theme={T} />
  </Bg>
);

export const GalleryPhoneFeedMock: React.FC = () => (
  <Bg>
    <PhoneFeedMock tiles={["GIZMO", "GIZMO", "GIZMO"]} position={{ x: 540, y: 500 }} delay={5} theme={T} />
  </Bg>
);

export const GalleryAcquisitionSlam: React.FC = () => (
  <Bg>
    <AcquisitionSlam
      leftSrc={staticFile("images/pocket-story/gizmo-mark.svg")}
      rightSrc={staticFile("images/pocket-story/meta-logo.png")}
      caption="Gizmo -> Meta"
      position={{ x: 540, y: 460 }}
      delay={10}
      theme={T}
    />
  </Bg>
);

export const GalleryNotificationPop: React.FC = () => (
  <Bg>
    <NotificationPop title="Unannounced Meta app detected" body="tap to investigate" position={{ x: 540, y: 500 }} delay={5} holdFrames={60} theme={T} />
  </Bg>
);

const avatarDemoClip = staticFile("video/spacex-avatar/segment00.mp4");

export const GalleryAvatarSplit: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <AvatarSplitLayout avatarSrc={avatarDemoClip} theme={T}>
      <AbsoluteFill style={{ backgroundColor: "#000", alignItems: "center", justifyContent: "center", display: "flex" }}>
        <ElevatedImage src={staticFile("images/pocket-story/meta-logo.png")} width={110} height={110} position={{ x: 540, y: 230 }} delay={5} />
      </AbsoluteFill>
    </AvatarSplitLayout>
    <KineticCaption
      lines={["This is the split layout template."]}
      startFrame={0}
      totalDuration={150}
      position={avatarSplitCaptionPos()}
      fontSize={34}
      maxWidth={920}
      theme={T}
      flat
    />
  </AbsoluteFill>
);

export const GalleryAvatarPip: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#000" }}>
    <AvatarPipLayout avatarSrc={avatarDemoClip} theme={T}>
      <AbsoluteFill style={{ backgroundColor: "#000", alignItems: "center", justifyContent: "center", display: "flex" }}>
        <Counter from={0} to={635000} label="LIFETIME INSTALLS" position={{ x: 540, y: 700 }} fontSize={54} color={T.primary} delay={5} theme={T} />
      </AbsoluteFill>
    </AvatarPipLayout>
  </AbsoluteFill>
);

export const GalleryAvatarFullBleed: React.FC = () => (
  <AvatarFullBleed avatarSrc={avatarDemoClip}>
    <StampFlash text="ESCAPE THE PHONE." mode="chip" delay={10} durationInFrames={130} theme={T} />
  </AvatarFullBleed>
);

// Real captured screenshot (see docs/ASSET_SOURCING.md) — github.com/addyosmani/agent-skills,
// captured via scripts/capture-screenshot.mjs, 1470x9702.
const repoScreenshot = staticFile("images/repo-story/agent-skills-repo.png");

export const GalleryBrowserWindow: React.FC = () => (
  <Bg>
    <BrowserWindow url="github.com/addyosmani/agent-skills" width={900} height={620} position={{ x: 540, y: 500 }} delay={5} theme={T}>
      <ScreenZoomPan
        src={repoScreenshot}
        naturalWidth={1470}
        naturalHeight={9702}
        containerWidth={900}
        containerHeight={580}
        keyframes={[
          { atSeconds: 0, rect: { x: 0, y: 0, width: 1470, height: 947.4 } },
          { atSeconds: 1.6, rect: { x: 1010, y: 477, width: 320, height: 206.2 }, highlightRect: { x: 1050, y: 524, width: 120, height: 26 } },
        ]}
        theme={T}
      />
    </BrowserWindow>
  </Bg>
);

export const GalleryScreenZoomPan: React.FC = () => (
  <Bg>
    <div style={{ position: "absolute", left: 90, top: 90, width: 900, height: 820, overflow: "hidden", borderRadius: 14, border: `1px solid ${T.glassBorder}` }}>
      <ScreenZoomPan
        src={repoScreenshot}
        naturalWidth={1470}
        naturalHeight={9702}
        containerWidth={900}
        containerHeight={820}
        keyframes={[
          { atSeconds: 0, rect: { x: 0, y: 0, width: 1470, height: 1340 } },
          { atSeconds: 1.6, rect: { x: 1010, y: 470, width: 320, height: 291 }, highlightRect: { x: 1050, y: 524, width: 120, height: 26 } },
        ]}
        theme={T}
      />
    </div>
  </Bg>
);

export const GalleryTerminalWindow: React.FC = () => (
  <Bg>
    <TerminalWindow title="~/agent-skills" width={820} height={420} position={{ x: 540, y: 500 }} delay={5} theme={T}>
      <div style={{ fontFamily: T.mono, fontSize: 20, color: T.text, lineHeight: 1.8 }}>
        <div><span style={{ color: T.primary }}>$</span> npx remotion render src/index.tsx</div>
        <div style={{ color: T.muted }}>Bundling 100%</div>
        <div style={{ color: T.muted }}>Rendered 1717/1717</div>
        <div><span style={{ color: T.primary }}>$</span> _</div>
      </div>
    </TerminalWindow>
  </Bg>
);

const CHART_DATA = [
  { label: "Claude", value: 82 },
  { label: "GPT", value: 68 },
  { label: "Gemini", value: 55 },
  { label: "Llama", value: 40 },
];

export const GalleryBarChart: React.FC = () => (
  <Bg>
    <BarChart
      data={CHART_DATA.map((d) => ({ ...d, valueLabel: `${d.value}%` }))}
      width={820}
      height={480}
      position={{ x: 540, y: 500 }}
      delay={5}
      theme={T}
    />
  </Bg>
);

export const GalleryLineChart: React.FC = () => (
  <Bg><LineChart data={CHART_DATA} width={820} height={420} position={{ x: 540, y: 480 }} delay={5} theme={T} /></Bg>
);

export const GalleryPieChart: React.FC = () => (
  <Bg><PieChart data={CHART_DATA} size={480} position={{ x: 540, y: 500 }} delay={5} theme={T} /></Bg>
);

export const GalleryDonutChart: React.FC = () => (
  <Bg><DonutChart data={CHART_DATA} size={480} centerLabel="68%" position={{ x: 540, y: 500 }} delay={5} theme={T} /></Bg>
);

export const GalleryAreaChart: React.FC = () => (
  <Bg><AreaChart data={CHART_DATA} width={820} height={420} position={{ x: 540, y: 480 }} delay={5} theme={T} /></Bg>
);

export const GalleryProgressBars: React.FC = () => (
  <Bg><ProgressBars data={CHART_DATA} width={720} position={{ x: 540, y: 500 }} delay={5} theme={T} /></Bg>
);

export const GalleryComparisonChart: React.FC = () => (
  <Bg><ComparisonChart before={{ label: "Before", value: "3.5L", subtext: "A rented server rack in a garage" }} after={{ label: "After", value: "27L", subtext: "Same rack, one year of compounding" }} width={780} position={{ x: 540, y: 500 }} delay={5} theme={T} /></Bg>
);

export const GalleryCircularProgress: React.FC = () => (
  <Bg><CircularProgress value={68} size={320} label="COMPLETION" position={{ x: 540, y: 500 }} delay={5} theme={T} /></Bg>
);

export const GalleryQuoteCard: React.FC = () => (
  <Bg>
    <QuoteCard
      quote="Meta isn't announcing its AI strategy. It's smuggling it."
      attribution="Pocket v2"
      role="Video thesis line"
      position={{ x: 540, y: 500 }}
      delay={5}
      theme={T}
    />
  </Bg>
);

export const GalleryImageComparisonSlider: React.FC = () => (
  <Bg>
    <ImageComparisonSlider
      beforeSrc={staticFile("images/pocket-story/gizmo-mark.svg")}
      afterSrc={staticFile("images/pocket-story/meta-logo.png")}
      beforeLabel="GIZMO"
      afterLabel="META"
      width={820}
      height={520}
      position={{ x: 540, y: 500 }}
      revealDelay={15}
      theme={T}
    />
  </Bg>
);

export const GalleryScalable: React.FC = () => (
  <Bg>
    <Scalable scale={0.6} position={{ x: 300, y: 500 }}>
      <CircularProgress value={68} size={320} label="SMALL" theme={T} position={{ x: 0, y: 0 }} />
    </Scalable>
    <Scalable scale={1.2} position={{ x: 760, y: 500 }}>
      <CircularProgress value={92} size={320} label="BIG" theme={T} position={{ x: 0, y: 0 }} />
    </Scalable>
  </Bg>
);

export const GalleryCodeBlock: React.FC = () => (
  <Bg>
    <div style={{ position: "absolute", left: 90, top: 250 }}>
      <CodeBlock
        code={`function shipSilently() {\n  const app = build();\n  deploy(app);\n  return "no press release";\n}`}
        language="tsx"
        highlightLine={4}
        delay={5}
        theme={T}
      />
    </div>
  </Bg>
);

export const GalleryTypeWriter: React.FC = () => (
  <Bg>
    <TypeWriter
      text={["npx remotion render", "npm run deploy"]}
      errorRate={0.15}
      seed="gallery-demo"
      position={{ x: 540, y: 500 }}
      fontSize={32}
      theme={T}
    />
  </Bg>
);

export const GalleryCursorPoint: React.FC = () => (
  <Bg>
    <BrowserWindow url="github.com/addyosmani/agent-skills" width={900} height={620} position={{ x: 540, y: 500 }} delay={5} theme={T}>
      <ScreenZoomPan
        src={repoScreenshot}
        naturalWidth={1470}
        naturalHeight={9702}
        containerWidth={900}
        containerHeight={580}
        keyframes={[{ atSeconds: 0, rect: { x: 0, y: 0, width: 1470, height: 947.4 } }]}
        theme={T}
      />
      <CursorPoint
        keyframes={[
          { atSeconds: 0, position: { x: 450, y: 300 } },
          { atSeconds: 1.2, position: { x: 700, y: 250 }, click: true },
          { atSeconds: 2.4, position: { x: 500, y: 400 } },
        ]}
        theme={T}
      />
    </BrowserWindow>
  </Bg>
);

export const GalleryCommunityOutro: React.FC = () => (
  <Bg>
    <CommunityOutro
      brandName="The Missing Context"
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
      position={{ x: 540, y: 540 }}
      delay={5}
      theme={T}
    />
  </Bg>
);

const strixCover = staticFile("images/strix-story/cover.png");
const strixScreenshot = staticFile("images/strix-story/screenshot-small.png");
const strixRepoPage = staticFile("images/strix-story/repo-page-small.png");
const strixProfilePhoto = staticFile("brands/brand-asset-1/profile-photo.jpg");

export const GalleryPhotoStack: React.FC = () => (
  <Bg>
    <PhotoStack images={[strixCover, strixScreenshot, strixRepoPage]} width={280} height={350} position={{ x: 540, y: 500 }} delay={5} theme={T} />
  </Bg>
);

export const GalleryPolaroidFrame: React.FC = () => (
  <Bg>
    <PolaroidFrame src={strixProfilePhoto} caption="The Missing Context" width={340} position={{ x: 540, y: 500 }} delay={5} theme={T} />
  </Bg>
);

export const GalleryImageCarousel: React.FC = () => (
  <Bg>
    <ImageCarousel
      items={[
        { src: strixCover, label: "Cover" },
        { src: strixScreenshot, label: "Real Exploit" },
        { src: strixRepoPage, label: "Repo" },
      ]}
      holdFrames={30}
      position={{ x: 540, y: 500 }}
      delay={0}
      theme={T}
    />
  </Bg>
);

export const GalleryGalleryGrid: React.FC = () => (
  <Bg>
    <GalleryGrid
      header="Supported Models"
      items={[
        { src: staticFile("images/spacex-story/openai-logo.svg") },
        { src: staticFile("images/strix-story/claude-symbol.svg") },
        { src: staticFile("images/strix-story/gemini-icon.svg") },
      ]}
      cellSize={130}
      position={{ x: 540, y: 500 }}
      delay={5}
      theme={T}
    />
  </Bg>
);

export const GalleryMasonryGrid: React.FC = () => (
  <Bg>
    <MasonryGrid
      items={[
        { src: strixProfilePhoto, height: 220 },
        { src: strixCover, height: 140 },
        { src: strixScreenshot, height: 260 },
        { src: strixRepoPage, height: 180 },
        { src: strixProfilePhoto, height: 160 },
        { src: strixCover, height: 220 },
      ]}
      cols={3}
      colWidth={200}
      position={{ x: 540, y: 520 }}
      delay={5}
      theme={T}
    />
  </Bg>
);

export const GallerySplitScreen: React.FC = () => (
  <Bg>
    <SplitScreen leftSrc={strixCover} rightSrc={strixRepoPage} leftLabel="Brand" rightLabel="Repo" width={900} height={480} position={{ x: 540, y: 500 }} delay={5} theme={T} />
  </Bg>
);

export const GalleryLowerThird: React.FC = () => (
  <Bg>
    <LowerThird title="35,500+ GitHub stars" subtitle="usestrix/strix" position={{ x: 80, y: 500 }} delay={5} theme={T} />
  </Bg>
);

export const GalleryFollowReminder: React.FC = () => (
  <Bg>
    <FollowReminder text="Follow for part 2" icon={<UserPlus size={18} />} position={{ x: 540, y: 500 }} delay={5} holdFrames={50} theme={T} />
  </Bg>
);

export const GalleryTimeline: React.FC = () => (
  <Bg>
    <Timeline
      header="The Pattern"
      milestones={[
        { date: "May 2025", label: "8,000 jobs cut" },
        { date: "Jul 2026", label: "Zuckerberg admits AI agents lag", emphasize: true },
        { date: "+3-6 mo", label: "Promised payoff" },
      ]}
      width={780}
      position={{ x: 540, y: 500 }}
      delay={5}
      theme={T}
    />
  </Bg>
);

// ─── FlowScene family — systems in motion (see flowscene.tsx header) ────

export const GalleryFlowGateway: React.FC = () => (
  <Bg>
    <FlowScene
      width={1000}
      height={860}
      position={{ x: 540, y: 470 }}
      theme={T}
      nodes={[
        { id: "c1", x: 260, y: 760, icon: <Monitor size={34} />, label: "client", color: "#9aa7ff", size: 72 },
        { id: "c2", x: 500, y: 790, icon: <Monitor size={34} />, label: "client", color: "#9aa7ff", size: 72 },
        { id: "c3", x: 740, y: 760, icon: <Monitor size={34} />, label: "client", color: "#9aa7ff", size: 72 },
        { id: "gw", x: 500, y: 470, icon: <Shield size={40} />, label: "API Gateway", sublabel: "auth · rate limit · route", color: "#2ee6a8", size: 96, appearAt: 0.2 },
        { id: "pay", x: 220, y: 150, icon: <CreditCard size={32} />, label: "pay", color: "#f5b942", size: 70, appearAt: 0.35 },
        { id: "search", x: 500, y: 110, icon: <SearchIcon size={32} />, label: "search", color: "#6ec6ff", size: 70, appearAt: 0.45 },
        { id: "orders", x: 780, y: 150, icon: <DatabaseIcon size={32} />, label: "orders", color: "#2ee6a8", size: 70, appearAt: 0.55 },
      ]}
      edges={[
        { from: "c1", to: "gw", curvature: -24, drawAt: 0.3 },
        { from: "c2", to: "gw", drawAt: 0.35 },
        { from: "c3", to: "gw", curvature: 24, drawAt: 0.4 },
        { from: "gw", to: "pay", curvature: -28, drawAt: 0.5 },
        { from: "gw", to: "search", drawAt: 0.55 },
        { from: "gw", to: "orders", curvature: 28, drawAt: 0.6 },
      ]}
      packets={[
        { from: "c1", to: "gw", departAt: 0.7, color: "#9aa7ff" },
        { from: "gw", to: "search", departAt: 1.85, color: "#6ec6ff" },
        { from: "c2", to: "gw", departAt: 1.0, color: "#9aa7ff" },
        { from: "gw", to: "pay", departAt: 2.15, color: "#f5b942" },
        { from: "c3", to: "gw", departAt: 1.3, blocked: true, blockT: 0.8, color: "#ff3355" },
        { from: "c1", to: "gw", departAt: 1.7, color: "#9aa7ff" },
        { from: "gw", to: "orders", departAt: 2.5, duration: 0.45, color: "#2ee6a8" },
      ]}
    />
    <LiveCounter label="routed" variant="ok" events={[1.85, 2.15, 2.5]} position={{ x: 250, y: 470 }} appearAt={0.6} theme={T} />
    <LiveCounter label="blocked" variant="blocked" events={[2.18]} position={{ x: 810, y: 470 }} appearAt={0.6} theme={T} />
  </Bg>
);

export const GalleryFlowRAG: React.FC = () => (
  <Bg>
    <FlowScene
      width={1000}
      height={800}
      position={{ x: 540, y: 430 }}
      theme={T}
      nodes={[
        { id: "query", x: 210, y: 130, icon: <MessageSquare size={34} />, label: "query", color: "#6ec6ff", size: 76 },
        { id: "retriever", x: 790, y: 240, icon: <SearchIcon size={34} />, label: "retriever", sublabel: "semantic search", color: "#2ee6a8", size: 76, appearAt: 0.25 },
        { id: "kb", x: 790, y: 580, icon: <DatabaseIcon size={34} />, label: "knowledge base", sublabel: "your docs", color: "#2ee6a8", size: 76, appearAt: 0.35 },
        { id: "augment", x: 350, y: 420, icon: <PlusSquare size={34} />, label: "augment", sublabel: "query + context", color: "#b58cff", size: 76, appearAt: 0.45 },
        { id: "llm", x: 350, y: 700, icon: <Cpu size={34} />, label: "LLM", sublabel: "grounded", color: T.primary, size: 76, appearAt: 0.55 },
      ]}
      edges={[
        { from: "query", to: "retriever", curvature: -40, drawAt: 0.4 },
        { from: "retriever", to: "kb", curvature: -30, drawAt: 0.5 },
        { from: "kb", to: "augment", curvature: -26, drawAt: 0.6 },
        { from: "query", to: "augment", drawAt: 0.65 },
        { from: "augment", to: "llm", drawAt: 0.7 },
      ]}
      packets={[
        { from: "query", to: "retriever", departAt: 0.8, color: "#6ec6ff" },
        { from: "retriever", to: "kb", departAt: 1.35, duration: 0.5, color: "#2ee6a8" },
        { from: "kb", to: "augment", departAt: 1.85, duration: 0.55, color: "#2ee6a8" },
        { from: "query", to: "augment", departAt: 1.9, duration: 0.5, color: "#6ec6ff" },
        { from: "augment", to: "llm", departAt: 2.45, duration: 0.4, color: "#b58cff" },
      ]}
    />
    <StagePill
      stages={[
        { text: "retrieve — search your real docs", atSeconds: 0.3 },
        { text: "augment — add context to the prompt", atSeconds: 1.6 },
        { text: "generate — grounded, cited answer", atSeconds: 2.4 },
      ]}
      position={{ x: 540, y: 915 }}
      theme={T}
    />
  </Bg>
);

export const GalleryLiveCounter: React.FC = () => (
  <Bg>
    <LiveCounter label="routed" variant="ok" events={[0.4, 0.9, 1.3, 1.8, 2.3, 2.9]} position={{ x: 540, y: 400 }} appearAt={0.1} theme={T} />
    <LiveCounter label="blocked" variant="blocked" events={[1.55, 2.6]} position={{ x: 540, y: 560 }} appearAt={0.25} theme={T} />
  </Bg>
);

export const GalleryTokenMeter: React.FC = () => (
  <Bg>
    <TokenMeter
      capacity={8}
      spendAt={[0.5, 0.9, 1.3, 1.7, 2.1, 2.5]}
      refillAt={[2.9, 3.2]}
      label="RATE LIMIT"
      sublabel="1 token = 1 request · refills over time"
      position={{ x: 540, y: 480 }}
      theme={T}
    />
  </Bg>
);

export const GalleryStagePill: React.FC = () => (
  <Bg>
    <StagePill
      stages={[
        { text: "authenticate the request", atSeconds: 0.2 },
        { text: "check the rate limit", atSeconds: 1.2 },
        { text: "route to the right service", atSeconds: 2.2 },
      ]}
      position={{ x: 540, y: 480 }}
      theme={T}
    />
  </Bg>
);

// ─── Device kit — real iPhone 16 Pro frame (see device.tsx header) ──────

export const GalleryDeviceFrame: React.FC = () => (
  <Bg>
    <DeviceFrame width={430} position={{ x: 540, y: 500 }} delay={4}>
      <AppScreenScroll
        src={staticFile("images/agent-reach-story/builder-profile.png")}
        naturalWidth={1400}
        naturalHeight={1080}
        scroll={[{ atSeconds: 0, y: 0 }]}
      />
    </DeviceFrame>
  </Bg>
);

export const GalleryPhoneFeed: React.FC = () => (
  <Bg>
    <DeviceFrame width={430} position={{ x: 540, y: 500 }} delay={4}>
      <PhoneFeed
        appName="For You"
        posts={[
          { author: "The Missing Context", handle: "@themissingcontext", avatarSrc: staticFile("brands/brand-asset-1/profile-photo.jpg"), mediaSrc: staticFile("images/agent-reach-story/tweet-marcus.png"), mediaAspect: 1.21, likes: 4211, likeAt: 1.0 },
          { author: "Pnant", handle: "@Neo_Reidlab", avatarSrc: staticFile("images/agent-reach-story/builder-avatar.png"), mediaSrc: staticFile("images/agent-reach-story/tweet-vaibhav.png"), mediaAspect: 1.1, likes: 12930, likeAt: 2.6 },
        ]}
        scrollAt={[{ atSeconds: 1.8, post: 1 }]}
        theme={T}
      />
    </DeviceFrame>
  </Bg>
);

export const GalleryAppScreenScroll: React.FC = () => (
  <Bg>
    <DeviceFrame width={430} position={{ x: 540, y: 500 }} delay={4}>
      <AppScreenScroll
        src={staticFile("images/agent-reach-story/repo-page-tall.png")}
        naturalWidth={900}
        naturalHeight={6000}
        scroll={[
          { atSeconds: 0.6, y: 0 },
          { atSeconds: 1.8, y: 1600 },
          { atSeconds: 3.0, y: 3400 },
        ]}
      />
    </DeviceFrame>
  </Bg>
);

// ─── PAPER_THEME (Vox-style collage) demos ──────────────────────────────

export const GalleryPaperTornLabel: React.FC = () => (
  <PaperBackground>
    <StickerCutout position={{ x: 540, y: 560 }} width={360} height={360} delay={4} seed="pl-heart">
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#f7f2e7" }}>
        <HeartPulse size={190} color={PAPER_THEME.primary} strokeWidth={1.6} />
      </div>
    </StickerCutout>
    <TornLabel text="Resting heart rate" position={{ x: 320, y: 260 }} delay={14} pointTo={{ x: 470, y: 470 }} fontSize={30} />
    <TornLabel text="-12 BPM" position={{ x: 800, y: 780 }} delay={26} color={PAPER_THEME.primary} fontSize={40} />
  </PaperBackground>
);

export const GalleryPaperSerifStamp: React.FC = () => (
  <PaperBackground>
    <SerifStamp text={"STAY\nSTRONG"} position={{ x: 540, y: 480 }} delay={6} fontSize={110} burst />
  </PaperBackground>
);

export const GalleryPaperRubberStamp: React.FC = () => (
  <PaperBackground>
    <StickerCutout position={{ x: 540, y: 480 }} width={620} height={440} delay={4} rotate={-1.5} seed="rs-doc">
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#f7f2e7", gap: 18 }}>
        <div style={{ fontFamily: PAPER_THEME.font, fontSize: 44, color: PAPER_THEME.text, letterSpacing: 1 }}>PROJECT PHOENIX</div>
        <div style={{ width: 380, height: 10, background: "#d8cfba" }} />
        <div style={{ width: 420, height: 10, background: "#d8cfba" }} />
        <div style={{ width: 340, height: 10, background: "#d8cfba" }} />
      </div>
    </StickerCutout>
    <RubberStamp ringText="Confidential" centerText={"TOP\nSECRET"} position={{ x: 760, y: 640 }} size={250} delay={40} seed="rs-seal" />
  </PaperBackground>
);

export const GalleryPaperIconGrid: React.FC = () => (
  <PaperBackground>
    <IconGrid icon={<Dumbbell size={64} strokeWidth={1.8} />} rows={4} cols={5} position={{ x: 540, y: 520 }} delay={4} />
    <TornLabel text="14M+ athletes" position={{ x: 540, y: 180 }} delay={44} color={PAPER_THEME.secondary} fontSize={38} />
  </PaperBackground>
);

export const GalleryPaperCollageScene: React.FC = () => (
  <PaperBackground>
    <TornDivider y={160} delay={2} seed="scene-top" />
    <StickerCutout position={{ x: 420, y: 520 }} width={420} height={300} delay={8} rotate={-2.5} seed="ps-photo">
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#e5dcc9" }}>
        <Footprints size={150} color={PAPER_THEME.text} strokeWidth={1.4} />
      </div>
    </StickerCutout>
    <TapeStrip position={{ x: 300, y: 395 }} delay={16} />
    <TornLabel text="Zone 2 walk" position={{ x: 760, y: 400 }} delay={22} pointTo={{ x: 560, y: 500 }} fontSize={30} />
    <SerifStamp text="every single day" position={{ x: 540, y: 800 }} delay={34} fontSize={54} color={PAPER_THEME.primary} />
  </PaperBackground>
);

export const GalleryPaperOverlayRegion: React.FC = () => (
  <PaperBackground>
    <div style={{ position: "absolute", left: 140, top: 260, width: 800, height: 520 }}>
      <OverlayRegion region={[[52, 18], [88, 30], [82, 78], [48, 66]]} delay={16} id="demo">
        <div style={{ width: "100%", height: "100%", background: "#dcd3bf", boxShadow: "0 6px 18px rgba(38,35,32,0.25)", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <MapIcon size={200} color={PAPER_THEME.muted} strokeWidth={1.2} />
        </div>
      </OverlayRegion>
    </div>
    <TornLabel text="The affected region" position={{ x: 380, y: 200 }} delay={30} pointTo={{ x: 660, y: 450 }} fontSize={30} />
  </PaperBackground>
);

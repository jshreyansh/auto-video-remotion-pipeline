import React from "react";
import { PaperPanel, TapeStrip, Pin, ProgressTimeline, PAPER_THEME } from "../components/paper";
import { CarouselFrame, WIDTH, estimateLines } from "./CarouselFrame";

/**
 * ProgressSlide — visualizes a concrete duration/cadence claim as a
 * filling bar instead of just stating "30 DAYS" as flat text (the ask
 * behind paper.tsx's ProgressTimeline, a component-library extension from
 * 2026-07-25 never wired into carousel until now, 2026-08-07). Distinct
 * from TimelineSlide (a SEQUENCE of discrete dated events) — this is ONE
 * quantity filling toward ONE total.
 *
 * Note on what actually renders: ProgressTimeline always animates its
 * fill to 100% of `totalUnits` by design (see its own file — it's built
 * for a video context where the bar fills DURING playback, narrating a
 * count-up). In a still capture it settles at "totalUnits / totalUnits"
 * — i.e. this reads as "here is the full duration, visualized," not as a
 * mid-progress status stuck below 100%. Use it for beats like "a 30-day
 * review window" or "a 6-month cadence," not for "we're 14 of 30 days
 * into this and it's still ongoing" (there's no prop for a partial
 * target distinct from the total).
 */
export interface ProgressSlideProps {
  headline: string;
  totalUnits: number;
  unitLabel: string;
  caption?: string;
  eyebrow?: string;
  slideIndex: number;
  totalSlides: number;
  accent?: "primary" | "secondary";
}

const headlineFontSize = (headline: string) => (headline.length > 65 ? 42 : headline.length > 40 ? 54 : 66);
const CAPTION_FONT_SIZE = 34;
const PANEL_CENTER_Y = 695;
// ProgressTimeline's own div height (see paper.tsx: content spans
// position.y-height/2 to +height/2, plus its number label pokes up
// height*0.32 above the bar) — a real constant since it doesn't vary
// with props other than the height we pass in below.
const BAR_HEIGHT = 64;
const PROGRESS_BLOCK_HEIGHT = BAR_HEIGHT + BAR_HEIGHT * 0.32 + 20;

export const ProgressSlide: React.FC<ProgressSlideProps> = ({ headline, totalUnits, unitLabel, caption, eyebrow, slideIndex, totalSlides, accent = "primary" }) => {
  const color = accent === "primary" ? PAPER_THEME.primary : PAPER_THEME.secondary;
  const fontSize = headlineFontSize(headline);
  const headlineLines = estimateLines(headline, fontSize, 760, 0.5);
  const headlineBlockHeight = headlineLines * fontSize * 1.15;
  const captionLines = caption ? estimateLines(caption, CAPTION_FONT_SIZE, 760, 0.52) : 0;
  const captionBlockHeight = caption ? captionLines * CAPTION_FONT_SIZE * 1.35 : 0;
  const stackHeight = headlineBlockHeight + 60 + PROGRESS_BLOCK_HEIGHT + (caption ? 50 + captionBlockHeight : 0);
  const panelHeight = Math.max(480, stackHeight + 180);
  const panelTop = PANEL_CENTER_Y - panelHeight / 2;
  const stackTop = PANEL_CENTER_Y - stackHeight / 2;
  const headlineCenterY = stackTop + headlineBlockHeight / 2;
  const progressCenterY = stackTop + headlineBlockHeight + 60 + PROGRESS_BLOCK_HEIGHT / 2;
  const captionCenterY = stackTop + headlineBlockHeight + 60 + PROGRESS_BLOCK_HEIGHT + 50 + captionBlockHeight / 2;
  const watermarkTop = 172;
  const watermarkRoom = panelTop - watermarkTop - 24;
  const watermarkFontSize = eyebrow ? Math.max(0, Math.min(96, watermarkRoom, 940 / (eyebrow.length * 0.56))) : 0;
  return (
    <CarouselFrame eyebrow={eyebrow} slideIndex={slideIndex} totalSlides={totalSlides} accentColor={color}>
      {watermarkFontSize >= 40 && (
        <div
          style={{
            position: "absolute",
            left: WIDTH / 2,
            top: watermarkTop + watermarkRoom / 2 + 24,
            transform: "translate(-50%, -50%)",
            width: 980,
            textAlign: "center",
            fontFamily: PAPER_THEME.mono,
            fontWeight: 800,
            letterSpacing: 2,
            fontSize: watermarkFontSize,
            lineHeight: 1,
            color,
            opacity: 0.14,
            whiteSpace: "nowrap",
          }}
        >
          {eyebrow}
        </div>
      )}
      <PaperPanel position={{ x: WIDTH / 2, y: PANEL_CENTER_Y }} width={940} height={panelHeight} delay={12} seed="progress-panel" />
      <TapeStrip position={{ x: WIDTH / 2 + 260, y: panelTop + 8 }} width={120} rotate={10} delay={16} />
      <Pin position={{ x: WIDTH / 2 - 260, y: panelTop + 4 }} size={26} delay={22} />
      <div
        style={{
          position: "absolute",
          left: WIDTH / 2,
          top: headlineCenterY,
          transform: "translate(-50%, -50%)",
          width: 800,
          textAlign: "center",
          fontFamily: PAPER_THEME.mono,
          fontWeight: 800,
          fontSize,
          lineHeight: 1.15,
          color: PAPER_THEME.text,
        }}
      >
        {headline}
      </div>
      <ProgressTimeline
        totalUnits={totalUnits}
        unitLabel={unitLabel}
        position={{ x: WIDTH / 2, y: progressCenterY }}
        width={780}
        height={BAR_HEIGHT}
        delay={20}
        durationInFrames={40}
        fillColor={color}
      />
      {caption && (
        <div
          style={{
            position: "absolute",
            left: WIDTH / 2,
            top: captionCenterY,
            transform: "translate(-50%, -50%)",
            width: 760,
            textAlign: "center",
            fontFamily: PAPER_THEME.mono,
            fontSize: CAPTION_FONT_SIZE,
            lineHeight: 1.35,
            color: PAPER_THEME.text,
          }}
        >
          {caption}
        </div>
      )}
    </CarouselFrame>
  );
};

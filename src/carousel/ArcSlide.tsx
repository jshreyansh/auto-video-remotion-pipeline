import React from "react";
import { PaperPanel, TapeStrip, Pin, ArcChart, PAPER_THEME } from "../components/paper";
import { CarouselFrame, WIDTH, estimateLines } from "./CarouselFrame";

/**
 * ArcSlide — "X% vs Y% vs Z% of a whole" beats, where the SHAPE of a
 * share matters more than a magnitude comparison (that's ComparisonSlide's
 * job) and there's no single standalone number (that's BigStatSlide's).
 * Wraps paper.tsx's ArcChart (component-library extension, 2026-07-25),
 * added as a real carousel archetype 2026-08-07 — see docs/
 * CAROUSEL_PIPELINE.md's "Component registry reuse" entry for why.
 */
export interface ArcSlideProps {
  headline: string;
  segments: { value: number; color: string; label?: string }[];
  caption?: string;
  eyebrow?: string;
  slideIndex: number;
  totalSlides: number;
  accent?: "primary" | "secondary";
}

const headlineFontSize = (headline: string) => (headline.length > 65 ? 42 : headline.length > 40 ? 54 : 66);
const CAPTION_FONT_SIZE = 34;
const PANEL_CENTER_Y = 695;
const ARC_RADIUS = 150;
const ARC_STROKE = 30;

export const ArcSlide: React.FC<ArcSlideProps> = ({ headline, segments, caption, eyebrow, slideIndex, totalSlides, accent = "primary" }) => {
  const color = accent === "primary" ? PAPER_THEME.primary : PAPER_THEME.secondary;
  const fontSize = headlineFontSize(headline);
  const headlineLines = estimateLines(headline, fontSize, 760, 0.5);
  const headlineBlockHeight = headlineLines * fontSize * 1.15;
  // ArcChart's `position` is NOT its visual center — it's the flat
  // baseline the half-circle bulges UPWARD from (see paper.tsx: the div's
  // own top is `position.y - radius - strokeWidth`, i.e. almost the
  // WHOLE arc sits above `position`, with only strokeWidth + the legend
  // row below it). Treating it as a symmetric block centered on that
  // point (the first version of this file did) placed the arc's true top
  // edge much higher than budgeted, overlapping a 2-line headline above
  // it — caught 2026-08-07 on the first real render of this archetype.
  // Track the space needed ABOVE vs BELOW the position point separately
  // instead.
  const hasLegend = segments.some((s) => s.label);
  const arcTopMargin = ARC_RADIUS + ARC_STROKE;
  const arcBottomMargin = ARC_STROKE + (hasLegend ? 28 : 0);
  const captionLines = caption ? estimateLines(caption, CAPTION_FONT_SIZE, 760, 0.52) : 0;
  const captionBlockHeight = caption ? captionLines * CAPTION_FONT_SIZE * 1.35 : 0;
  // Same content-aware floor/buffer shape as every other archetype since
  // the 2026-08-07 padding fix — see docs/CAROUSEL_PIPELINE.md's "Panel
  // sizing" entry for why this isn't a bigger flat constant.
  const stackHeight = headlineBlockHeight + 30 + arcTopMargin + arcBottomMargin + (caption ? 30 + captionBlockHeight : 0);
  const panelHeight = Math.max(480, stackHeight + 180);
  const panelTop = PANEL_CENTER_Y - panelHeight / 2;
  const stackTop = PANEL_CENTER_Y - stackHeight / 2;
  const headlineCenterY = stackTop + headlineBlockHeight / 2;
  // Where the arc's flat baseline sits — clears the headline block, then
  // leaves room for the arc's own upward bulge (arcTopMargin) before this
  // point, so the curve's top never climbs into the headline above it.
  const arcBaselineY = stackTop + headlineBlockHeight + 30 + arcTopMargin;
  const captionCenterY = arcBaselineY + arcBottomMargin + 30 + captionBlockHeight / 2;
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
      <PaperPanel position={{ x: WIDTH / 2, y: PANEL_CENTER_Y }} width={940} height={panelHeight} delay={12} seed="arc-panel" />
      <TapeStrip position={{ x: WIDTH / 2 - 220, y: panelTop + 8 }} width={130} rotate={-9} delay={16} />
      <Pin position={{ x: WIDTH / 2 + 250, y: panelTop + 4 }} size={26} delay={22} />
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
      <ArcChart segments={segments} position={{ x: WIDTH / 2, y: arcBaselineY }} radius={ARC_RADIUS} strokeWidth={ARC_STROKE} delay={20} stagger={12} />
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

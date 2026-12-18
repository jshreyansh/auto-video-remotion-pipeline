import React from "react";
import { PaperPanel, TapeStrip, Pin, EventTimeline, PAPER_THEME } from "../components/paper";
import { CarouselFrame, WIDTH, estimateLines } from "./CarouselFrame";

/**
 * TimelineSlide — a SEQUENCE of discrete dated milestones (distinct from
 * ProgressSlide, which visualizes one quantity filling toward a total).
 * Nothing in the carousel archetype set covered "here's how this played
 * out over time" before this — every beat had to be flattened into
 * HeadlineSlide prose or a ListSlide's unordered bullets, losing the
 * actual chronology. Wraps paper.tsx's EventTimeline (component-library
 * extension, 2026-07-25), added as a real carousel archetype 2026-08-07.
 */
export interface TimelineSlideProps {
  headline: string;
  events: { date: string; label: string }[];
  caption?: string;
  eyebrow?: string;
  slideIndex: number;
  totalSlides: number;
  accent?: "primary" | "secondary";
}

const headlineFontSize = (headline: string) => (headline.length > 65 ? 42 : headline.length > 40 ? 54 : 66);
const CAPTION_FONT_SIZE = 34;
const PANEL_CENTER_Y = 695;
// EventTimeline's own div is a fixed 140px tall (see paper.tsx — content
// spans position.y-70 to position.y+70 regardless of event count; only
// the horizontal spread changes), so this is a real constant, not a
// per-post estimate.
const TIMELINE_BLOCK_HEIGHT = 140;

export const TimelineSlide: React.FC<TimelineSlideProps> = ({ headline, events, caption, eyebrow, slideIndex, totalSlides, accent = "primary" }) => {
  const color = accent === "primary" ? PAPER_THEME.primary : PAPER_THEME.secondary;
  const fontSize = headlineFontSize(headline);
  const headlineLines = estimateLines(headline, fontSize, 760, 0.5);
  const headlineBlockHeight = headlineLines * fontSize * 1.15;
  const captionLines = caption ? estimateLines(caption, CAPTION_FONT_SIZE, 760, 0.52) : 0;
  const captionBlockHeight = caption ? captionLines * CAPTION_FONT_SIZE * 1.35 : 0;
  const stackHeight = headlineBlockHeight + 50 + TIMELINE_BLOCK_HEIGHT + (caption ? 50 + captionBlockHeight : 0);
  const panelHeight = Math.max(480, stackHeight + 180);
  const panelTop = PANEL_CENTER_Y - panelHeight / 2;
  const stackTop = PANEL_CENTER_Y - stackHeight / 2;
  const headlineCenterY = stackTop + headlineBlockHeight / 2;
  const timelineCenterY = stackTop + headlineBlockHeight + 50 + TIMELINE_BLOCK_HEIGHT / 2;
  const captionCenterY = stackTop + headlineBlockHeight + 50 + TIMELINE_BLOCK_HEIGHT + 50 + captionBlockHeight / 2;
  const watermarkTop = 172;
  const watermarkRoom = panelTop - watermarkTop - 24;
  const watermarkFontSize = eyebrow ? Math.max(0, Math.min(96, watermarkRoom, 940 / (eyebrow.length * 0.56))) : 0;
  // events.length capped by the render script (see carousel-render-deck.js)
  // — a horizontal timeline stops being legible past ~5 nodes on a
  // 1080-wide canvas.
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
      <PaperPanel position={{ x: WIDTH / 2, y: PANEL_CENTER_Y }} width={940} height={panelHeight} delay={12} seed="timeline-panel" />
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
      <EventTimeline events={events} position={{ x: WIDTH / 2, y: timelineCenterY }} width={820} delay={20} stagger={10} accent={color} />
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

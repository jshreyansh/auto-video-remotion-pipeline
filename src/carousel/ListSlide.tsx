import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { PaperPanel, TapeStrip, Pin, PAPER_THEME } from "../components/paper";
import { FolderIcon } from "../components/paper-icons";
import { CarouselFrame, WIDTH, estimateLines } from "./CarouselFrame";

export interface BulletItem {
  text: string;
  number?: number;
}

export interface FactItem {
  label: string;
  value: string;
}

export interface ListSlideProps {
  headline: string;
  /** each item's marker: a number (numbered list) or omitted (plain bullet) — ignored when style="facts" */
  items: BulletItem[] | FactItem[];
  /** "bullets" (default, marker + text) or "facts" (thin-rule label:value rows, e.g. "Built / Then / Now" bio-style content) */
  style?: "bullets" | "facts";
  eyebrow?: string;
  slideIndex: number;
  totalSlides: number;
  accent?: "primary" | "secondary";
  /** Optional colored folder-icon accent above the headline — for a
   * category/section-shaped list (e.g. "Build" / "Design" / "Research"
   * sections of a curated-repo carousel), a real per-category color mark
   * reads far stronger than plain centered text alone. Omit for a plain
   * list slide with no category identity. */
  folderColor?: string;
}

// grew 96->104->128 (2026-07-25, second pass) — the first bump only
// accounted for the taller canvas; a real 3-item list still left a
// visibly small panel with a lot of bare canvas around it ("so much
// empty space"), same root cause as HeadlineSlide's undersized floor —
// this raise plus the bigger row/headline fonts below is the actual
// fix, not just more canvas to fill.
// ROW_HEIGHT is now a FLOOR, not every row's actual height — it was a
// fixed per-row stride regardless of how many lines a bullet's text
// actually wrapped to, so a bullet longer than the placeholder/example
// text used to tune this constant would overflow into the next row
// (caught 2026-07-27 on a real live post: a 2-line first bullet
// collided with the second bullet's marker+text, both landing on the
// same visual line). Real per-row height is now estimated from content
// (see rowHeights below) and rows stack cumulatively.
const ROW_HEIGHT = 128;
const ROW_WIDTH = 760;
const MARKER_SIZE = 60;
const ITEM_FONT_SIZE = 38;
const ITEM_LINE_HEIGHT = 1.3;
const ROW_GAP = 36;
const HEADLINE_FONT_SIZE = 62;
// Was top-anchored at a fixed 240 regardless of canvas height — correctly
// content-proportional (panel height already scales with item count) but
// for a short list (2-3 items) on the taller 1350 canvas that left a large
// blank band of pure canvas below the panel, unlike every other archetype
// which centers around PANEL_CENTER_Y (caught 2026-07-25, same "so much
// empty space" feedback). Centering distributes the leftover room above
// and below instead of dumping it all at the bottom.
const PANEL_CENTER_Y = 695;

const ListRow: React.FC<{ text: string; number?: number; y: number; delay: number; color: string }> = ({
  text,
  number,
  y,
  delay,
  color,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 14, stiffness: 160, mass: 0.8 } });
  const left = WIDTH / 2 - ROW_WIDTH / 2;
  return (
    <div
      style={{
        position: "absolute",
        left,
        top: y,
        width: ROW_WIDTH,
        display: "flex",
        alignItems: "flex-start",
        gap: 22,
        opacity: Math.min(p * 2, 1),
        transform: `translateX(${interpolate(p, [0, 1], [-24, 0])}px)`,
      }}
    >
      <div
        style={{
          flexShrink: 0,
          width: MARKER_SIZE,
          height: MARKER_SIZE,
          borderRadius: number ? 10 : MARKER_SIZE / 2,
          background: color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 3px 8px rgba(38,35,32,0.25)",
        }}
      >
        {number !== undefined && (
          <span style={{ fontFamily: PAPER_THEME.font, fontSize: 26, color: "#f7f2e7" }}>{number}</span>
        )}
      </div>
      <div
        style={{
          fontFamily: PAPER_THEME.mono,
          fontSize: ITEM_FONT_SIZE,
          lineHeight: 1.3,
          color: PAPER_THEME.text,
          paddingTop: 6,
        }}
      >
        {text}
      </div>
    </div>
  );
};

// Thin-rule label:value row — the Vox-native version of a reference
// deck's "Built / Then / Now" fact table (2026-07-25): aligned label:value
// pairs read faster than prose for bio/timeline-shaped content, executed
// in our own warm-paper materials (hairline ink rule, not a white-on-dark
// table border) rather than copying that reference's dark surface.
const FactRow: React.FC<{ label: string; value: string; y: number; delay: number; color: string; isLast: boolean }> = ({
  label,
  value,
  y,
  delay,
  color,
  isLast,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 14, stiffness: 160, mass: 0.8 } });
  const left = WIDTH / 2 - ROW_WIDTH / 2;
  return (
    <div
      style={{
        position: "absolute",
        left,
        top: y,
        width: ROW_WIDTH,
        opacity: Math.min(p * 2, 1),
        transform: `translateY(${interpolate(p, [0, 1], [12, 0])}px)`,
      }}
    >
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 24 }}>
        <div style={{ fontFamily: PAPER_THEME.font, fontSize: 26, letterSpacing: "0.04em", color: PAPER_THEME.muted, flexShrink: 0 }}>
          {label.toUpperCase()}
        </div>
        <div
          style={{
            fontFamily: PAPER_THEME.mono,
            fontWeight: 700,
            fontSize: ITEM_FONT_SIZE,
            color,
            textAlign: "right",
          }}
        >
          {value}
        </div>
      </div>
      {!isLast && (
        // NOT PAPER_THEME.surfaceAlt — that's PaperPanel's own default fill
        // color, so a divider in that color is invisible against its own
        // background (caught 2026-07-25). A translucent ink line reads as
        // a hairline rule regardless of the panel's fill.
        <div style={{ marginTop: 18, height: 2, width: "100%", background: "rgba(38,35,32,0.18)" }} />
      )}
    </div>
  );
};

export const ListSlide: React.FC<ListSlideProps> = ({ headline, items, style = "bullets", eyebrow, slideIndex, totalSlides, accent = "primary", folderColor }) => {
  const color = accent === "primary" ? PAPER_THEME.primary : PAPER_THEME.secondary;
  // Extra headroom above the headline when a folder icon is present —
  // without this the icon and headline collide (the headline's own
  // y-offset was tuned assuming no icon above it).
  const FOLDER_EXTRA_HEIGHT = folderColor ? 70 : 0;
  // Real per-row height from estimated line count, not a flat stride —
  // see ROW_HEIGHT's comment above. "facts" rows use item.value's width
  // budget differently (right-aligned, sharing the row with a label) but
  // in practice run short, so ROW_HEIGHT alone is a safe floor there;
  // only "bullets" text (which can be a full sentence) needs the real
  // estimate.
  const textAreaWidth = ROW_WIDTH - MARKER_SIZE - 22;
  const rowHeights = items.map((item) => {
    if (style === "facts") return ROW_HEIGHT;
    const lines = estimateLines((item as BulletItem).text, ITEM_FONT_SIZE, textAreaWidth, 0.52);
    return Math.max(ROW_HEIGHT, lines * ITEM_FONT_SIZE * ITEM_LINE_HEIGHT + ROW_GAP);
  });
  const rowOffsets = rowHeights.reduce<number[]>((acc, h, i) => {
    acc.push(i === 0 ? 0 : acc[i - 1] + rowHeights[i - 1]);
    return acc;
  }, []);
  const totalRowsHeight = rowHeights.reduce((a, b) => a + b, 0);
  // Base padding raised 260->340 alongside the bigger headline/row fonts
  // above — same "content-fitted panel was still too small" fix as
  // HeadlineSlide, not a re-tuned constant in isolation.
  const panelHeight = 340 + totalRowsHeight + FOLDER_EXTRA_HEIGHT;
  const panelTop = PANEL_CENTER_Y - panelHeight / 2;
  const rowTop = panelTop + 280 + FOLDER_EXTRA_HEIGHT;
  // Same watermark treatment as HeadlineSlide — a big muted echo of the
  // eyebrow filling the headroom above the panel, so a bullet-list beat
  // doesn't read as a small card floating in a mostly-bare canvas.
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
      <PaperPanel
        position={{ x: WIDTH / 2, y: PANEL_CENTER_Y }}
        width={940}
        height={panelHeight}
        delay={12}
        seed="list-panel"
      />
      <TapeStrip position={{ x: WIDTH / 2 + 250, y: panelTop + 8 }} width={120} rotate={12} delay={16} />
      <Pin position={{ x: WIDTH / 2 - 250, y: panelTop + 4 }} size={26} delay={22} />
      {folderColor && (
        <div style={{ position: "absolute", left: WIDTH / 2, top: panelTop + 84, transform: "translate(-50%, -50%)" }}>
          <FolderIcon color={folderColor} size={56} />
        </div>
      )}
      <div
        style={{
          position: "absolute",
          left: WIDTH / 2,
          top: panelTop + 110 + FOLDER_EXTRA_HEIGHT,
          transform: "translate(-50%, -50%)",
          width: 800,
          textAlign: "center",
          fontFamily: PAPER_THEME.mono,
          fontWeight: 800,
          fontSize: HEADLINE_FONT_SIZE,
          lineHeight: 1.15,
          color: PAPER_THEME.text,
        }}
      >
        {headline}
      </div>
      {style === "facts"
        ? (items as FactItem[]).map((item, i) => (
            <FactRow
              key={i}
              label={item.label}
              value={item.value}
              y={rowTop + rowOffsets[i]}
              delay={20 + i * 6}
              color={color}
              isLast={i === items.length - 1}
            />
          ))
        : (items as BulletItem[]).map((item, i) => (
            <ListRow key={i} text={item.text} number={item.number} y={rowTop + rowOffsets[i]} delay={20 + i * 6} color={color} />
          ))}
    </CarouselFrame>
  );
};

import React from "react";
import { interpolate } from "remotion";
import { SOCIAL_SHARE_THEME } from "./theme";
import { useSocialSpring } from "./SocialShareFrame";
import { estimateLines } from "../CarouselFrame";

const t = SOCIAL_SHARE_THEME;

export interface RepoCardItem {
  name: string;
  /** Bold lead-in of the description (e.g. "Build full videos in code" before the regular-weight rest) — matches the reference deck's bold-then-regular sentence pattern. Optional; omit for a plain regular-weight description. */
  descBold?: string;
  descRest: string;
  /** Badge text, e.g. "260k★" or "mine" — a plain string so non-star badges (the reference's "mine" tag) work without a separate prop. */
  badge?: string;
  /** Small byline under the description, e.g. "remotion-dev/remotion". */
  byline?: string;
}

const CARD_WIDTH = 968;
const NAME_FONT_SIZE = 30;
const DESC_FONT_SIZE = 25;

// Real per-card height from estimated description line count — a fixed
// stride would either clip a long description or leave a short one
// floating in an oversized card (same lesson already learned by the Vox
// ListSlide's own row-height fix).
export const estimateCardHeight = (item: RepoCardItem): number => {
  const fullDesc = (item.descBold ? item.descBold + " " : "") + item.descRest;
  const lines = estimateLines(fullDesc, DESC_FONT_SIZE, CARD_WIDTH - 240, 0.52);
  const base = 36 + NAME_FONT_SIZE + 8 + lines * DESC_FONT_SIZE * 1.3;
  return Math.max(108, base + (item.byline ? 28 : 0) + 24);
};

export const RepoCard: React.FC<{
  item: RepoCardItem;
  x: number;
  y: number;
  width?: number;
  height: number;
  color: string;
  delay: number;
}> = ({ item, x, y, width = CARD_WIDTH, height, color, delay }) => {
  const p = useSocialSpring(delay);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width,
        height,
        opacity: Math.min(p * 2, 1),
        transform: `translateY(${interpolate(p, [0, 1], [16, 0])}px)`,
        background: t.cardBg,
        border: `1px solid ${t.cardBorder}`,
        borderLeft: `4px solid ${color}`,
        borderRadius: 14,
        padding: "18px 28px",
        boxSizing: "border-box",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 18 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontFamily: t.mono, fontWeight: 700, fontSize: NAME_FONT_SIZE, color, marginBottom: 8 }}>{item.name}</div>
          <div style={{ fontFamily: t.font, fontSize: DESC_FONT_SIZE, lineHeight: 1.35, color: t.text }}>
            {item.descBold && <span style={{ fontWeight: 800 }}>{item.descBold} </span>}
            <span style={{ fontWeight: 400, color: t.muted }}>{item.descRest}</span>
          </div>
          {item.byline && (
            <div style={{ fontFamily: t.mono, fontSize: 18, color: t.muted, marginTop: 12 }}>· {item.byline}</div>
          )}
        </div>
        {item.badge && (
          <div
            style={{
              flexShrink: 0,
              background: "rgba(255,255,255,0.06)",
              border: `1px solid ${t.pillBorder}`,
              borderRadius: 8,
              padding: "6px 14px",
              fontFamily: t.mono,
              fontWeight: 700,
              fontSize: 20,
              color: t.text,
            }}
          >
            {item.badge}
          </div>
        )}
      </div>
    </div>
  );
};

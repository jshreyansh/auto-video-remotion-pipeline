/**
 * ContentForge v4 — Brand Components
 *
 * IntroCard, OutroCard, HookSlide, SectionDivider, AttributionBar
 * Consistent brand identity across all videos.
 */

import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring, AbsoluteFill } from "remotion";
import { ensureFontsLoaded } from "./fonts";

ensureFontsLoaded();

// ============================================
// BRAND THEME — Central palette
// ============================================

export interface BrandTheme {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
  muted: string;
  font: string;
  fontMono: string;
  logoText: string;
  logoFont: string;
}

// Figtree pipeline-wide default (2026-08-06) — was Geist Sans/Geist Mono.
// font/fontMono/logoFont all resolve to the same family now; weight (see
// each callsite's fontWeight, typically 700-900 for the logo/section-number
// roles) carries the distinction Geist Sans vs Geist Mono used to.
export const DEFAULT_BRAND: BrandTheme = {
  primary: "#00ff88",
  secondary: "#06b6d4",
  accent: "#f59e0b",
  background: "#000000",
  text: "#ffffff",
  muted: "rgba(255,255,255,0.5)",
  font: "'Figtree', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  fontMono: "'Figtree', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  logoText: "StudioOS",
  logoFont: "'Figtree', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
};

// ============================================
// 1. INTRO CARD — Animated logo + title
// ============================================

interface IntroCardProps {
  title: string;
  subtitle?: string;
  duration?: number;
  brand?: Partial<BrandTheme>;
  logoSize?: number;
  animationStyle?: "fade" | "zoom" | "reveal";
}

export const IntroCard: React.FC<IntroCardProps> = ({
  title,
  subtitle,
  duration = 90,
  brand: brandPartial,
  logoSize = 80,
  animationStyle = "reveal",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const brand = { ...DEFAULT_BRAND, ...brandPartial };

  // Phase timing (out of total duration)
  const logoPhase = Math.max(0, Math.min(1, frame / (duration * 0.33)));
  const titlePhase = Math.max(0, Math.min(1, (frame - duration * 0.25) / (duration * 0.35)));
  const subtitlePhase = Math.max(0, Math.min(1, (frame - duration * 0.55) / (duration * 0.25)));
  const exitPhase = Math.max(0, Math.min(1, (frame - duration * 0.8) / (duration * 0.2)));

  // Exit = fade out near end
  const exitOpacity = 1 - exitPhase;

  // Logo animation
  let logoTransform = "";
  let logoOpacity = 1;

  if (animationStyle === "reveal") {
    // Glow expands, logo appears
    const glowScale = interpolate(logoPhase, [0, 1], [0.5, 1]);
    logoTransform = `scale(${glowScale})`;
    logoOpacity = logoPhase;
  } else if (animationStyle === "zoom") {
    const zoomVal = interpolate(logoPhase, [0, 1], [3, 1]);
    logoTransform = `scale(${zoomVal})`;
    logoOpacity = Math.min(1, logoPhase * 2);
  } else {
    logoOpacity = logoPhase;
  }

  // Title slide-in
  const titleSlide = interpolate(titlePhase, [0, 1], [40, 0]);
  const titleOpacity = titlePhase;

  // Subtitle fade-in
  const subOpacity = subtitlePhase;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: brand.background,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity: exitOpacity,
      }}
    >
      {/* Decorative gradient glow */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${brand.primary}15, transparent)`,
          filter: "blur(60px)",
          opacity: logoPhase * 0.8,
        }}
      />

      {/* Logo */}
      <div
        style={{
          fontSize: logoSize,
          fontWeight: 900,
          fontFamily: brand.logoFont,
          color: brand.primary,
          textShadow: `0 0 40px ${brand.primary}50, 0 0 80px ${brand.primary}30`,
          letterSpacing: "-0.04em",
          transform: logoTransform,
          opacity: logoOpacity,
          marginBottom: 20,
        }}
      >
        {brand.logoText}
      </div>

      {/* Decorative line */}
      <div
        style={{
          width: 60,
          height: 3,
          background: brand.primary,
          borderRadius: 2,
          marginBottom: 24,
          opacity: titleOpacity * 0.7,
          transform: `scaleX(${titlePhase})`,
        }}
      />

      {/* Title */}
      <div
        style={{
          fontSize: 60,
          fontWeight: 900,
          color: brand.text,
          fontFamily: brand.font,
          letterSpacing: "-0.03em",
          textAlign: "center",
          transform: `translateY(${titleSlide}px)`,
          opacity: titleOpacity,
          maxWidth: 800,
          padding: "0 40px",
        }}
      >
        {title}
      </div>

      {/* Subtitle */}
      {subtitle && (
        <div
          style={{
            fontSize: 22,
            fontWeight: 500,
            color: brand.muted,
            fontFamily: brand.font,
            marginTop: 12,
            opacity: subOpacity,
            textAlign: "center",
            maxWidth: 600,
          }}
        >
          {subtitle}
        </div>
      )}

      {/* Progress bar at bottom */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          height: 3,
          background: brand.primary,
          opacity: 0.5,
          width: `${(frame / duration) * 100}%`,
          transition: "width 0.1s",
        }}
      />
    </AbsoluteFill>
  );
};

// ============================================
// 2. OUTRO CARD — Key takeaway + CTA
// ============================================

interface OutroCardProps {
  takeaway: string;
  cta?: string;
  subtitle?: string;
  duration?: number;
  brand?: Partial<BrandTheme>;
}

export const OutroCard: React.FC<OutroCardProps> = ({
  takeaway,
  cta = "Follow for more system deep-dives",
  subtitle,
  duration = 120,
  brand: brandPartial,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const brand = { ...DEFAULT_BRAND, ...brandPartial };

  const fadeIn = Math.max(0, Math.min(1, frame / 30));
  const takeawaySlide = Math.max(0, Math.min(1, (frame - 15) / 35));
  const ctaFade = Math.max(0, Math.min(1, (frame - 50) / 25));

  return (
    <AbsoluteFill
      style={{
        backgroundColor: brand.background,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity: fadeIn,
        padding: 60,
      }}
    >
      {/* Decorative elements */}
      <div
        style={{
          position: "absolute",
          top: 60,
          left: 60,
          width: 100,
          height: 2,
          background: brand.primary,
          opacity: 0.3,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 60,
          right: 60,
          width: 100,
          height: 2,
          background: brand.secondary,
          opacity: 0.3,
        }}
      />

      {/* Key takeaway label */}
      <div
        style={{
          fontSize: 16,
          fontWeight: 600,
          color: brand.primary,
          fontFamily: brand.font,
          letterSpacing: "0.15em",
          textTransform: "uppercase",
          marginBottom: 16,
          opacity: fadeIn,
        }}
      >
        Key Takeaway
      </div>

      {/* Takeaway text */}
      <div
        style={{
          fontSize: 52,
          fontWeight: 900,
          color: brand.text,
          fontFamily: brand.font,
          textAlign: "center",
          letterSpacing: "-0.02em",
          maxWidth: 700,
          transform: `translateY(${interpolate(takeawaySlide, [0, 1], [30, 0])}px)`,
          opacity: takeawaySlide,
          lineHeight: 1.3,
        }}
      >
        {takeaway}
      </div>

      {/* Subtitle */}
      {subtitle && (
        <div
          style={{
            fontSize: 20,
            fontWeight: 500,
            color: brand.muted,
            fontFamily: brand.font,
            marginTop: 16,
            textAlign: "center",
            opacity: fadeIn * 0.7,
            maxWidth: 500,
          }}
        >
          {subtitle}
        </div>
      )}

      {/* Divider */}
      <div
        style={{
          width: 40,
          height: 2,
          background: brand.accent,
          marginTop: 24,
          marginBottom: 24,
          opacity: ctaFade * 0.6,
        }}
      />

      {/* CTA */}
      <div
        style={{
          fontSize: 18,
          fontWeight: 600,
          color: "rgba(255,255,255,0.6)",
          fontFamily: brand.font,
          opacity: ctaFade,
          textAlign: "center",
        }}
      >
        {cta}
      </div>

      {/* Logo */}
      <div
        style={{
          fontSize: 28,
          fontWeight: 900,
          fontFamily: brand.logoFont,
          color: brand.primary,
          marginTop: 20,
          opacity: ctaFade * 0.8,
          letterSpacing: "-0.03em",
        }}
      >
        {brand.logoText}
      </div>
    </AbsoluteFill>
  );
};

// ============================================
// 3. HOOK SLIDE — Opening question / bold statement
// ============================================

interface HookSlideProps {
  hook: string;
  context?: string;
  duration?: number;
  brand?: Partial<BrandTheme>;
  animationStyle?: "typing" | "reveal" | "pop";
}

export const HookSlide: React.FC<HookSlideProps> = ({
  hook,
  context,
  duration = 90,
  brand: brandPartial,
  animationStyle = "reveal",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const brand = { ...DEFAULT_BRAND, ...brandPartial };

  // Hook animation
  let hookOpacity = 0;
  let hookTransform = "scale(0.8)";

  if (animationStyle === "reveal") {
    const progress = Math.max(0, Math.min(1, frame / 40));
    hookOpacity = progress;
    hookTransform = `translateY(${interpolate(progress, [0, 1], [40, 0])}px)`;
  } else if (animationStyle === "pop") {
    const progress = Math.max(0, Math.min(1, frame / 25));
    hookOpacity = progress;
    hookTransform = `scale(${interpolate(progress, [0, 1], [0.5, 1])})`;
  } else {
    hookOpacity = Math.min(1, frame / 20);
    hookTransform = "none";
  }

  // Context fade-in
  const contextOpacity = Math.max(0, Math.min(1, (frame - duration * 0.3) / 25));

  // Exit
  const exitOpacity = Math.max(0, 1 - Math.max(0, Math.min(1, (frame - duration * 0.8) / (duration * 0.2))));

  // Question mark pulse
  const pulse = 1 + Math.sin(frame * 0.05) * 0.04;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: brand.background,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity: exitOpacity,
        padding: 60,
      }}
    >
      {/* Dots pattern background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.03) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Hook text */}
      <div
        style={{
          fontSize: 64,
          fontWeight: 900,
          color: brand.text,
          fontFamily: brand.font,
          textAlign: "center",
          letterSpacing: "-0.03em",
          lineHeight: 1.2,
          maxWidth: 800,
          transform: hookTransform,
          opacity: hookOpacity,
          textShadow: `0 0 40px ${brand.primary}15`,
        }}
      >
        {hook}
      </div>

      {/* Question mark accent */}
      <div
        style={{
          fontSize: 80,
          color: brand.primary,
          opacity: hookOpacity * 0.4,
          marginTop: 8,
          transform: `scale(${pulse})`,
          fontWeight: 100,
        }}
      >
        ?
      </div>

      {/* Context */}
      {context && (
        <div
          style={{
            fontSize: 20,
            fontWeight: 500,
            color: brand.muted,
            fontFamily: brand.font,
            textAlign: "center",
            marginTop: 20,
            maxWidth: 600,
            opacity: contextOpacity,
            letterSpacing: "0.02em",
          }}
        >
          {context}
        </div>
      )}

      {/* Bottom line */}
      <div
        style={{
          position: "absolute",
          bottom: 40,
          left: "50%",
          transform: "translateX(-50%)",
          height: 2,
          width: 40,
          background: brand.primary,
          opacity: hookOpacity * 0.4,
        }}
      />
    </AbsoluteFill>
  );
};

// ============================================
// 4. SECTION DIVIDER — Transition between segments
// ============================================

interface SectionDividerProps {
  title: string;
  sectionNumber?: number;
  duration?: number;
  brand?: Partial<BrandTheme>;
}

export const SectionDivider: React.FC<SectionDividerProps> = ({
  title,
  sectionNumber,
  duration = 40,
  brand: brandPartial,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const brand = { ...DEFAULT_BRAND, ...brandPartial };

  const progress = Math.max(0, Math.min(1, frame / (duration * 0.6)));
  const exitOpacity = Math.max(0, 1 - Math.max(0, Math.min(1, (frame - duration * 0.7) / (duration * 0.3))));

  // Line expansion
  const lineWidth = interpolate(progress, [0, 1], [0, 80]);

  // Title slide
  const titleY = interpolate(progress, [0, 1], [30, 0]);
  const titleOpacity = progress;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: brand.background,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity: exitOpacity,
      }}
    >
      {/* Section number */}
      {sectionNumber !== undefined && (
        <div
          style={{
            fontSize: 20,
            fontWeight: 700,
            color: brand.primary,
            fontFamily: brand.fontMono,
            opacity: progress * 0.6,
            marginBottom: 8,
          }}
        >
          {String(sectionNumber).padStart(2, "0")}
        </div>
      )}

      {/* Decorative line */}
      <div
        style={{
          height: 3,
          background: brand.primary,
          borderRadius: 2,
          width: lineWidth,
          marginBottom: 16,
          opacity: progress * 0.5,
        }}
      />

      {/* Title */}
      <div
        style={{
          fontSize: 42,
          fontWeight: 900,
          color: brand.text,
          fontFamily: brand.font,
          letterSpacing: "-0.02em",
          transform: `translateY(${titleY}px)`,
          opacity: titleOpacity,
          textAlign: "center",
          padding: "0 40px",
        }}
      >
        {title}
      </div>
    </AbsoluteFill>
  );
};

// ============================================
// 5. ATTRIBUTION BAR — Footer with source info
// ============================================

interface AttributionBarProps {
  text: string;
  icon?: string;
  position?: "bottom" | "top";
  brand?: Partial<BrandTheme>;
  startDelay?: number;
}

export const AttributionBar: React.FC<AttributionBarProps> = ({
  text,
  icon,
  position = "bottom",
  brand: brandPartial,
  startDelay = 0,
}) => {
  const frame = useCurrentFrame();
  const brand = { ...DEFAULT_BRAND, ...brandPartial };
  const progress = Math.max(0, Math.min(1, (frame - startDelay) / 20));

  const yPos = position === "bottom" ? 1860 : 30;

  return (
    <div
      style={{
        position: "absolute",
        left: 40,
        top: yPos,
        right: 40,
        display: "flex",
        alignItems: "center",
        gap: 8,
        opacity: progress,
        transform: `translateY(${interpolate(progress, [0, 1], [10, 0])}px)`,
      }}
    >
      {icon && <span style={{ fontSize: 14 }}>{icon}</span>}
      <span
        style={{
          color: brand.muted,
          fontSize: 13,
          fontWeight: 500,
          fontFamily: brand.font,
        }}
      >
        {text}
      </span>

      {/* Right-side logo */}
      <span
        style={{
          marginLeft: "auto",
          color: `${brand.primary}60`,
          fontSize: 12,
          fontWeight: 700,
          fontFamily: brand.logoFont,
          letterSpacing: "-0.02em",
        }}
      >
        {brand.logoText}
      </span>
    </div>
  );
};

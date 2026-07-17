import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring, Easing } from "remotion";

export type FadeDirection = "in" | "out" | "in-out";

interface FadeProps {
  children: React.ReactNode;
  duration?: number;
  delay?: number;
  direction?: FadeDirection;
  easing?: (t: number) => number;
}

/**
 * Fade animation component
 * Usage: <Fade delay={30} duration={60} direction="in-out">{children}</Fade>
 */
export const Fade: React.FC<FadeProps> = ({
  children,
  duration = 60,
  delay = 0,
  direction = "in",
  easing = (x) => x,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const animatedValue = spring({ frame: frame - delay, fps, config: { damping: 20 } });
  
  let opacity: number;
  if (direction === "in") {
    opacity = interpolate(animatedValue, [0, 1], [0, 1], { extrapolateRight: "clamp" });
  } else if (direction === "out") {
    opacity = interpolate(animatedValue, [0, 1], [1, 0], { extrapolateRight: "clamp" });
  } else {
    // in-out
    const halfDuration = duration / 2;
    const progress = Math.min((frame - delay) / halfDuration, 2);
    if (progress < 1) {
      opacity = interpolate(progress, [0, 1], [0, 1], { extrapolateRight: "clamp" });
    } else {
      opacity = interpolate(progress, [1, 2], [1, 0], { extrapolateRight: "clamp" });
    }
  }

  return (
    <div style={{ opacity }}>
      {children}
    </div>
  );
};

interface SlideProps {
  children: React.ReactNode;
  direction?: "left" | "right" | "up" | "down";
  distance?: number;
  duration?: number;
  delay?: number;
  fade?: boolean;
}

/**
 * Slide-in animation from any direction
 * Usage: <Slide direction="up" distance={100}>{children}</Slide>
 */
export const Slide: React.FC<SlideProps> = ({
  children,
  direction = "up",
  distance = 100,
  duration = 60,
  delay = 0,
  fade = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({ frame: frame - delay, fps, config: { damping: 15 } });

  let transform = "";
  switch (direction) {
    case "left":
      transform = `translateX(${-distance * (1 - progress)}px)`;
      break;
    case "right":
      transform = `translateX(${distance * (1 - progress)}px)`;
      break;
    case "up":
      transform = `translateY(${-distance * (1 - progress)}px)`;
      break;
    case "down":
      transform = `translateY(${distance * (1 - progress)}px)`;
      break;
  }

  const opacity = fade ? interpolate(progress, [0, 1], [0, 1], { extrapolateRight: "clamp" }) : 1;

  return (
    <div style={{ transform, opacity }}>
      {children}
    </div>
  );
};

interface ScaleProps {
  children: React.ReactNode;
  from?: number;
  to?: number;
  duration?: number;
  delay?: number;
  bounce?: boolean;
}

/**
 * Scale animation with optional spring bounce
 * Usage: <Scale from={0} to={1} bounce>{children}</Scale>
 */
export const Scale: React.FC<ScaleProps> = ({
  children,
  from = 0,
  to = 1,
  duration = 60,
  delay = 0,
  bounce = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const animatedValue = bounce
    ? spring({ frame: frame - delay, fps })
    : interpolate(frame - delay, [0, duration], [0, 1], { extrapolateRight: "clamp" });

  const scale = interpolate(animatedValue, [0, 1], [from, to], { extrapolateRight: "clamp" });

  return (
    <div style={{ transform: `scale(${scale})` }}>
      {children}
    </div>
  );
};

interface RotateProps {
  children: React.ReactNode;
  from?: number;
  to?: number;
  duration?: number;
  delay?: number;
}

/**
 * Rotate animation
 * Usage: <Rotate from={0} to={360}>{children}</Rotate>
 */
export const Rotate: React.FC<RotateProps> = ({
  children,
  from = 0,
  to = 360,
  duration = 60,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const rotation = interpolate(frame - delay, [0, duration], [from, to], { extrapolateRight: "clamp" });

  return (
    <div style={{ transform: `rotate(${rotation}deg)` }}>
      {children}
    </div>
  );
};

interface BlurProps {
  children: React.ReactNode;
  from?: number;
  to?: number;
  duration?: number;
  delay?: number;
}

/**
 * Blur animation (requires supported renderer)
 * Usage: <Blur from={10} to={0}>{children}</Blur>
 */
export const Blur: React.FC<BlurProps> = ({
  children,
  from = 10,
  to = 0,
  duration = 60,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const blur = interpolate(frame - delay, [0, duration], [from, to], { extrapolateRight: "clamp" });

  return (
    <div style={{ filter: `blur(${blur}px)` }}>
      {children}
    </div>
  );
};

interface ShakeProps {
  children: React.ReactNode;
  intensity?: number;
  duration?: number;
  delay?: number;
}

/**
 * Shake animation for attention/emphasis
 * Usage: <Shake intensity={10}>{children}</Shake>
 */
export const Shake: React.FC<ShakeProps> = ({
  children,
  intensity = 10,
  duration = 30,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const progress = (frame - delay) / duration;
  
  const shake = Math.sin(progress * Math.PI * 8) * intensity * Math.max(0, 1 - progress);

  return (
    <div style={{ transform: `translateX(${shake}px)` }}>
      {children}
    </div>
  );
};

interface PulseProps {
  children: React.ReactNode;
  scale?: number;
  duration?: number;
  delay?: number;
}

/**
 * Continuous pulse animation
 * Usage: <Pulse scale={1.1}>{children}</Pulse>
 */
export const Pulse: React.FC<PulseProps> = ({
  children,
  scale = 1.1,
  duration = 60,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const progress = (frame - delay) / duration;
  
  // Creates a smooth pulse using sine
  const pulseScale = 1 + (Math.sin(progress * Math.PI * 2) + 1) / 2 * (scale - 1);

  return (
    <div style={{ transform: `scale(${pulseScale})` }}>
      {children}
    </div>
  );
};

interface TypingProps {
  text: string;
  speed?: number;
  delay?: number;
  style?: React.CSSProperties;
}

/**
 * Character-by-character text reveal (typing effect)
 * Usage: <Typing text="Hello World" speed={2} />
 */
export const Typing: React.FC<TypingProps> = ({
  text,
  speed = 1,
  delay = 0,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const visibleChars = Math.max(0, Math.floor((frame - delay) / speed));
  const visibleText = text.slice(0, visibleChars);

  return (
    <span style={style}>
      {visibleText}
    </span>
  );
};

interface WordRevealProps {
  text: string;
  wordDelay?: number;
  delay?: number;
  style?: React.CSSProperties;
  onComplete?: () => void;
}

/**
 * Word-by-word text reveal
 * Usage: <WordReveal text="Hello world from AI" wordDelay={15} />
 */
export const WordReveal: React.FC<WordRevealProps> = ({
  text,
  wordDelay = 15,
  delay = 0,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const words = text.split(" ");
  
  return (
    <span style={style}>
      {words.map((word, index) => {
        const wordStart = delay + index * wordDelay;
        const wordProgress = Math.max(0, Math.min(1, (frame - wordStart) / wordDelay));
        
        return (
          <span
            key={index}
            style={{
              display: "inline-block",
              opacity: wordProgress,
              marginRight: "0.25em",
            }}
          >
            {word}
          </span>
        );
      })}
    </span>
  );
};

interface StaggerProps {
  children: React.ReactNode[];
  stagger?: number;
  direction?: "forward" | "reverse";
  animation?: "fade" | "slide" | "scale";
  slideDirection?: "left" | "right" | "up" | "down";
}

/**
 * Staggered animation for multiple children
 * Usage: <Stagger animation="slide" stagger={10}>{[item1, item2, item3]}</Stagger>
 */
export const Stagger: React.FC<StaggerProps> = ({
  children,
  stagger = 10,
  direction = "forward",
  animation = "fade",
  slideDirection = "up",
}) => {
  const frame = useCurrentFrame();
  const childArray = React.Children.toArray(children);
  
  const getOffset = (index: number) => {
    if (direction === "reverse") {
      return (childArray.length - 1 - index) * stagger;
    }
    return index * stagger;
  };

  const getStyle = (index: number): React.CSSProperties => {
    const delay = getOffset(index);
    const progress = Math.max(0, Math.min(1, (frame - delay) / stagger));

    switch (animation) {
      case "slide":
        const distances: Record<string, number> = { left: -50, right: 50, up: -50, down: 50 };
        const distance = distances[slideDirection] || -50;
        const transform = `translate${slideDirection.charAt(0).toUpperCase() + slideDirection.slice(1)}(${distance * (1 - progress)}px)`;
        return { opacity: progress, transform };
      case "scale":
        return { opacity: progress, transform: `scale(${progress})` };
      default:
        return { opacity: progress };
    }
  };

  return (
    <>
      {childArray.map((child, index) => (
        <div key={index} style={getStyle(index)}>
          {child}
        </div>
      ))}
    </>
  );
};

interface WiggleProps {
  children: React.ReactNode;
  intensity?: number;
  speed?: number;
  duration?: number;
}

/**
 * Subtle wiggle/bob animation
 * Usage: <Wiggle>{children}</Wiggle>
 */
export const Wiggle: React.FC<WiggleProps> = ({
  children,
  intensity = 5,
  speed = 0.1,
  duration = 120,
}) => {
  const frame = useCurrentFrame();
  const progress = frame / duration;
  
  const x = Math.sin(progress * Math.PI * 4) * intensity;
  const y = Math.cos(progress * Math.PI * 4) * intensity * 0.5;

  return (
    <div style={{ transform: `translate(${x}px, ${y}px)` }}>
      {children}
    </div>
  );
};

// ============================================
// v4 — NEW ANIMATION PRIMITIVES
// ============================================

// ============================================
// FLOW LINE — Animated dots moving along a path
// ============================================

interface FlowLineProps {
  length?: number;
  direction?: "left-to-right" | "right-to-left" | "top-to-bottom" | "bottom-to-top";
  color?: string;
  dotCount?: number;
  dotSize?: number;
  thickness?: number;
  speed?: number;
  delay?: number;
  style?: React.CSSProperties;
}

/**
 * Animated flow of dots along a line — data flowing through a pipe
 * Usage: <FlowLine direction="left-to-right" color="#00ff88" />
 */
export const FlowLine: React.FC<FlowLineProps> = ({
  length = 300,
  direction = "left-to-right",
  color = "#00ff88",
  dotCount = 5,
  dotSize = 8,
  thickness = 3,
  speed = 1,
  delay = 0,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const adjustedFrame = Math.max(0, frame - delay);

  const isHorizontal = direction === "left-to-right" || direction === "right-to-left";
  const isReversed = direction === "right-to-left" || direction === "bottom-to-top";

  const lineStyle: React.CSSProperties = {
    position: "relative",
    width: isHorizontal ? length : thickness,
    height: isHorizontal ? thickness : length,
    background: `${color}30`,
    borderRadius: thickness / 2,
    overflow: "visible",
    ...style,
  };

  return (
    <div style={lineStyle}>
      {Array.from({ length: dotCount }, (_, i) => {
        const cycleDuration = 60 / speed;
        const offset = (i / dotCount) * cycleDuration;
        const rawPos = ((adjustedFrame + offset) % cycleDuration) / cycleDuration;
        const pos = isReversed ? 1 - rawPos : rawPos;

        // Dot opacity — brighter at center
        const opacity = 1 - Math.abs(pos - 0.5) * 1.2;

        // Trail effect
        const trailOpacity = Math.max(0, opacity);

        return (
          <div
            key={i}
            style={{
              position: "absolute",
              [isHorizontal ? "left" : "top"]: `${pos * 100}%`,
              [isHorizontal ? "top" : "left"]: "50%",
              transform: "translate(-50%, -50%)",
              width: dotSize,
              height: dotSize,
              borderRadius: "50%",
              backgroundColor: color,
              boxShadow: `0 0 ${dotSize * 2}px ${color}80`,
              opacity: Math.max(0, trailOpacity),
            }}
          />
        );
      })}

      {/* Arrow head at end */}
      <div
        style={{
          position: "absolute",
          [isHorizontal ? "left" : "top"]: isReversed ? 0 : "100%",
          [isHorizontal ? "top" : "left"]: "50%",
          transform: `translate(-50%, -50%) rotate(${isHorizontal ? (isReversed ? 180 : 0) : (isReversed ? -90 : 90)}deg)`,
          color,
          fontSize: 20,
          opacity: 0.5,
        }}
      >
        ▶
      </div>
    </div>
  );
};

// ============================================
// COUNTER UP — Animated number counting
// ============================================

interface CounterUpProps {
  to: number;
  from?: number;
  duration?: number;
  delay?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  style?: React.CSSProperties;
  easing?: "linear" | "spring";
}

/**
 * Animates a number from `from` to `to` over `duration` frames
 * Usage: <CounterUp to={100} suffix="%" duration={60} />
 */
export const CounterUp: React.FC<CounterUpProps> = ({
  to,
  from = 0,
  duration = 60,
  delay = 0,
  prefix = "",
  suffix = "",
  decimals = 0,
  style = {},
  easing = "spring",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  let progress: number;
  if (easing === "spring") {
    progress = spring({ frame: frame - delay, fps, config: { damping: 18 } });
  } else {
    progress = Math.max(0, Math.min(1, (frame - delay) / duration));
  }

  const value = interpolate(progress, [0, 1], [from, to], { extrapolateRight: "clamp" });
  const display = value.toFixed(decimals);

  return (
    <span
      style={{
        fontVariantNumeric: "tabular-nums",
        ...style,
      }}
    >
      {prefix}{display}{suffix}
    </span>
  );
};

// ============================================
// FILL UP — Animated container/bar fill
// ============================================

interface FillUpProps {
  children?: React.ReactNode;
  progress: number;
  direction?: "up" | "down" | "left" | "right";
  color?: string;
  backgroundColor?: string;
  duration?: number;
  delay?: number;
  width?: number;
  height?: number;
  borderRadius?: number;
  style?: React.CSSProperties;
}

/**
 * Fills a container from 0 to progress over time
 * Usage: <FillUp progress={0.75} direction="up" color="#00ff88" height={200} width={80} />
 */
export const FillUp: React.FC<FillUpProps> = ({
  children,
  progress,
  direction = "up",
  color = "#00ff88",
  backgroundColor = "rgba(255,255,255,0.08)",
  duration = 60,
  delay = 0,
  width = 80,
  height = 200,
  borderRadius = 12,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const animProgress = Math.max(0, Math.min(1, (frame - delay) / duration));
  const fillLevel = progress * animProgress;

  const isVertical = direction === "up" || direction === "down";
  const isReversed = direction === "down" || direction === "left";

  const fillSize = isVertical ? height * fillLevel : width * fillLevel;
  const fillPosition = isReversed ? 0 : isVertical ? height - fillSize : width - fillSize;

  return (
    <div
      style={{
        width,
        height,
        background: backgroundColor,
        borderRadius,
        overflow: "hidden",
        position: "relative",
        ...style,
      }}
    >
      {/* Fill layer */}
      <div
        style={{
          position: "absolute",
          [isVertical ? "height" : "width"]: fillSize,
          [isVertical ? "top" : "left"]: fillPosition,
          ...(isVertical ? { left: 0, right: 0 } : { top: 0, bottom: 0 }),
          background: `linear-gradient(${
            direction === "up"
              ? "to top"
              : direction === "down"
              ? "to bottom"
              : direction === "left"
              ? "to left"
              : "to right"
          }, ${color}, ${color}60)`,
          boxShadow: `0 0 20px ${color}40`,
          borderRadius,
          transition: "width 0.1s, height 0.1s",
        }}
      />

      {/* Children on top */}
      {children && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
};

// ============================================
// CYCLE COLORS — State cycling animation
// ============================================

interface CycleColorsProps {
  children: React.ReactNode;
  colors?: string[];
  cycleDuration?: number;
  delay?: number;
}

/**
 * Cycles through colors over time — useful for state indicators
 * Usage: <CycleColors colors={["#f39c12", "#2ecc71", "#e74c3c"]}>{children}</CycleColors>
 */
export const CycleColors: React.FC<CycleColorsProps> = ({
  children,
  colors = ["#2ecc71", "#f39c12", "#e74c3c", "#f39c12"],
  cycleDuration = 120,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const adjustedFrame = Math.max(0, frame - delay);

  const cycleIndex = Math.floor((adjustedFrame % cycleDuration) / (cycleDuration / colors.length));
  const currentColor = colors[Math.min(cycleIndex, colors.length - 1)];

  // Smooth transition between colors
  const phaseInCycle = (adjustedFrame % (cycleDuration / colors.length)) / (cycleDuration / colors.length);

  return (
    <div
      style={{
        color: currentColor,
        transition: "color 0.3s ease",
      }}
    >
      {children}
    </div>
  );
};

// ============================================
// STAGGER IN — Items appear one by one
// ============================================

interface StaggerInProps {
  children: React.ReactNode[] | React.ReactNode;
  stagger?: number;
  animation?: "fade" | "slide" | "scale" | "blur";
  direction?: "left" | "right" | "up" | "down";
  delay?: number;
  duration?: number;
}

/**
 * Items appear one by one with staggered delay
 * Usage: <StaggerIn stagger={10} animation="slide">{items}</StaggerIn>
 */
export const StaggerIn: React.FC<StaggerInProps> = ({
  children,
  stagger = 10,
  animation = "fade",
  direction = "up",
  delay = 0,
  duration = 20,
}) => {
  const frame = useCurrentFrame();
  const childArray = React.Children.toArray(children);

  const getStyle = (index: number): React.CSSProperties => {
    const itemDelay = delay + index * stagger;
    const progress = Math.max(0, Math.min(1, (frame - itemDelay) / duration));

    let opacity = progress;
    let transform = "";

    switch (animation) {
      case "slide":
        const dist = 30;
        if (direction === "up") transform = `translateY(${dist * (1 - progress)}px)`;
        else if (direction === "down") transform = `translateY(${-dist * (1 - progress)}px)`;
        else if (direction === "left") transform = `translateX(${dist * (1 - progress)}px)`;
        else transform = `translateX(${-dist * (1 - progress)}px)`;
        break;
      case "scale":
        transform = `scale(${0.3 + 0.7 * progress})`;
        break;
      case "blur":
        const blur = interpolate(progress, [0, 1], [8, 0]);
        return { opacity, filter: `blur(${blur}px)` };
      default:
        // fade only
        break;
    }

    return { opacity, transform };
  };

  return (
    <>
      {childArray.map((child, index) => (
        <div key={index} style={getStyle(index)}>
          {child}
        </div>
      ))}
    </>
  );
};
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
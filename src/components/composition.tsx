import React, { useRef, useEffect } from "react";
import { useCurrentFrame, useVideoConfig, AbsoluteFill } from "remotion";

/**
 * Sequential composition - plays children one after another
 * Usage: <Series><Fade>In1</Fade><Fade>In2</Fade></Series>
 */
export const Series: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const childArray = React.Children.toArray(children);
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  let cumulativeDelay = 0;
  
  return (
    <AbsoluteFill>
      {childArray.map((child, index) => {
        // Try to get duration from child props or default to 60 frames
        const childProps = (child as React.ReactElement)?.props;
        const duration = childProps?.duration || childProps?.durationInFrames || 60;
        
        const startFrame = cumulativeDelay;
        const endFrame = cumulativeDelay + duration;
        cumulativeDelay += duration;

        if (frame < startFrame || frame >= endFrame) {
          return null;
        }

        return (
          <div key={index} style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}>
            {React.cloneElement(child as React.ReactElement, { 
              ...childProps,
              frameOffset: startFrame 
            })}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/**
 * Parallel composition - plays all children simultaneously
 * Useful for layered animations
 */
export const Parallel: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <AbsoluteFill>
      {React.Children.map(children, (child, index) => (
        <div key={index} style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}>
          {child}
        </div>
      ))}
    </AbsoluteFill>
  );
};

/**
 * Loop a sequence for the entire video duration
 */
export const Loop: React.FC<{ children: React.ReactNode; duration?: number }> = ({ 
  children, 
  duration = 60 
}) => {
  const frame = useCurrentFrame();
  const loopedFrame = frame % duration;
  
  const childArray = React.Children.toArray(children);
  const childProps = (childArray[0] as React.ReactElement)?.props;
  
  // Clone child with modified frame behavior via a wrapper
  if (childArray.length === 0) return null;
  
  return (
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}>
      {React.cloneElement(childArray[0] as React.ReactElement, {
        // Pass looped frame somehow - this is a simplified version
        // Real implementation would need to track frame differently
      })}
    </div>
  );
};

/**
 * Delay wrapper - adds delay before rendering child
 */
export const Delay: React.FC<{ children: React.ReactNode; frames: number }> = ({ 
  children, 
  frames 
}) => {
  const frame = useCurrentFrame();
  
  if (frame < frames) {
    return null;
  }
  
  return <>{children}</>;
};

/**
 * Repeat wrapper - repeats child animation N times
 */
export const Repeat: React.FC<{ children: React.ReactNode; times: number; gap?: number }> = ({ 
  children, 
  times = 2,
  gap = 0
}) => {
  const frame = useCurrentFrame();
  const childArray = React.Children.toArray(children);
  
  if (childArray.length === 0) return null;
  
  const childProps = (childArray[0] as React.ReactElement)?.props;
  const childDuration = childProps?.duration || 60;
  const totalDuration = times * (childDuration + gap);
  
  const currentIteration = Math.floor(frame / childDuration);
  const currentFrameInIteration = frame % childDuration;
  
  if (currentIteration >= times) return null;
  
  return (
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}>
      {React.cloneElement(childArray[0] as React.ReactElement, {
        ...childProps,
        frame: currentFrameInIteration
      })}
    </div>
  );
};

/**
 * Condition wrapper - conditionally render based on frame
 */
export const When: React.FC<{ 
  children: React.ReactNode; 
  condition: (frame: number) => boolean 
}> = ({ children, condition }) => {
  const frame = useCurrentFrame();
  
  if (!condition(frame)) {
    return null;
  }
  
  return <>{children}</>;
};

/**
 * Time range - only show during specific frame range
 */
export const TimeRange: React.FC<{ 
  children: React.ReactNode; 
  start: number; 
  end: number 
}> = ({ children, start, end }) => {
  const frame = useCurrentFrame();
  
  if (frame < start || frame >= end) {
    return null;
  }
  
  return <>{children}</>;
};

/**
 * Exit animation wrapper - animate out when condition met
 */
export const Exit: React.FC<{ 
  children: React.ReactNode; 
  triggerFrame: number;
  duration?: number;
}> = ({ 
  children, 
  triggerFrame,
  duration = 30
}) => {
  const frame = useCurrentFrame();
  
  if (frame < triggerFrame) {
    return <>{children}</>;
  }
  
  const exitProgress = Math.min((frame - triggerFrame) / duration, 1);
  const opacity = 1 - exitProgress;
  const scale = 1 + exitProgress * 0.3;
  
  return (
    <div style={{ opacity, transform: `scale(${scale})` }}>
      {children}
    </div>
  );
};

/**
 * Enter animation wrapper - animate in when condition met
 */
export const Enter: React.FC<{ 
  children: React.ReactNode; 
  triggerFrame: number;
  duration?: number;
  type?: "fade" | "scale" | "slide" | "blur";
}> = ({ 
  children, 
  triggerFrame,
  duration = 30,
  type = "fade"
}) => {
  const frame = useCurrentFrame();
  
  if (frame < triggerFrame) {
    return null;
  }
  
  const enterProgress = Math.min((frame - triggerFrame) / duration, 1);
  const eased = easeOutCubic(enterProgress);
  
  let style: React.CSSProperties = {};
  
  switch (type) {
    case "fade":
      style = { opacity: eased };
      break;
    case "scale":
      style = { opacity: eased, transform: `scale(${eased})` };
      break;
    case "slide":
      style = { opacity: eased, transform: `translateY(${50 * (1 - eased)}px)` };
      break;
    case "blur":
      style = { opacity: eased, filter: `blur(${10 * (1 - eased)}px)` };
      break;
  }
  
  return <div style={style}>{children}</div>;
};

// Easing function
function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}
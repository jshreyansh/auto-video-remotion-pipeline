import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { Fade } from "./animations";

// ============================================
// THEME SYSTEM
// ============================================

export interface Theme {
  background: string;
  text: string;
  primary: string;
  accent: string;
  secondary: string;
  font: string;
  fontCode: string;
}

export const THEMES = {
  educational: {
    background: "#0a0a0a",
    text: "#ffffff",
    primary: "#00ff88",
    accent: "#ff00ff",
    secondary: "#3498db",
    font: "Inter",
    fontCode: "JetBrains Mono",
  },
  startup: {
    background: "#ffffff",
    text: "#1a1a1a",
    primary: "#0066ff",
    accent: "#ff6600",
    secondary: "#2ecc71",
    font: "Poppins",
    fontCode: "Source Code Pro",
  },
  dark: {
    background: "#000000",
    text: "#ffffff",
    primary: "#ffffff",
    accent: "#ffff00",
    secondary: "#ff4444",
    font: "Arial",
    fontCode: "monospace",
  },
};

// ============================================
// POSITIONING SYSTEM
// ============================================

interface Position {
  x: number | string;
  y: number | string;
}

interface Size {
  width?: number | string;
  height?: number | string;
}

const resolvePosition = (pos: Position, containerWidth = 1920, containerHeight = 1080): { left: string; top: string } => {
  const resolve = (val: number | string): string => {
    if (typeof val === "number") return `${val}px`;
    if (val === "center") return "50%";
    if (val === "left") return "0%";
    if (val === "right") return "100%";
    if (val === "top") return "0%";
    if (val === "bottom") return "100%";
    if (val.endsWith("%")) return val;
    return `${val}px`;
  };

  return {
    left: resolve(pos.x),
    top: resolve(pos.y),
  };
};

// ============================================
// TEXT PRIMITIVES
// ============================================

export interface TextProps {
  content: string;
  style?: "headline" | "body" | "subtitle" | "label" | "caption" | "code";
  position?: Position;
  color?: string;
  fontSize?: number;
  fontWeight?: string | number;
  align?: "left" | "center" | "right";
  delay?: number;
  animation?: "none" | "fade" | "word_reveal" | "typing";
  theme?: Theme;
}

const getFontSize = (style: string): number => {
  const sizes: Record<string, number> = {
    headline: 72,
    body: 36,
    subtitle: 28,
    label: 24,
    caption: 18,
    code: 24,
  };
  return sizes[style] || 36;
};

export const VideoText: React.FC<TextProps> = ({
  content,
  style = "body",
  position = { x: "center", y: "center" },
  color,
  fontSize,
  fontWeight = "bold",
  align = "center",
  delay = 0,
  animation = "none",
  theme = THEMES.educational,
}) => {
  const resolved = resolvePosition(position);
  const size = fontSize || getFontSize(style);

  const textColor = color || theme.text;
  const fontFamily = style === "code" ? theme.fontCode : theme.font;

  if (animation === "word_reveal") {
    const words = content.split(" ");
    return (
      <div
        style={{
          position: "absolute",
          ...resolved,
          transform: "translate(-50%, -50%)",
          fontFamily,
          fontSize: size,
          fontWeight,
          color: textColor,
          textAlign: align,
        }}
      >
        {words.map((word, i) => (
          <WordRevealText key={i} word={word} delay={delay + i * 10} />
        ))}
      </div>
    );
  }

  if (animation === "typing") {
    return (
      <Fade delay={delay} duration={60}>
        <div
          style={{
            position: "absolute",
            ...resolved,
            transform: "translate(-50%, -50%)",
            fontFamily,
            fontSize: size,
            fontWeight,
            color: textColor,
            textAlign: align,
          }}
        >
          <TypingText text={content} speed={2} />
        </div>
      </Fade>
    );
  }

  if (animation === "fade") {
    return (
      <Fade delay={delay} duration={30}>
        <div
          style={{
            position: "absolute",
            ...resolved,
            transform: "translate(-50%, -50%)",
            fontFamily,
            fontSize: size,
            fontWeight,
            color: textColor,
            textAlign: align,
          }}
        >
          {content}
        </div>
      </Fade>
    );
  }

  return (
    <div
      style={{
        position: "absolute",
        ...resolved,
        transform: "translate(-50%, -50%)",
        fontFamily,
        fontSize: size,
        fontWeight,
        color: textColor,
        textAlign: align,
      }}
    >
      {content}
    </div>
  );
};

const WordRevealText: React.FC<{ word: string; delay: number }> = ({ word, delay }) => {
  const frame = useCurrentFrame();
  const progress = Math.max(0, Math.min(1, (frame - delay) / 10));
  return (
    <span style={{ opacity: progress, marginRight: "0.25em", display: "inline-block" }}>
      {word}
    </span>
  );
};

const TypingText: React.FC<{ text: string; speed: number }> = ({ text, speed }) => {
  const frame = useCurrentFrame();
  const visibleChars = Math.floor(frame / speed);
  return <span>{text.slice(0, visibleChars)}</span>;
};

// ============================================
// SHAPE PRIMITIVES
// ============================================

// RECTANGLE
export interface RectProps {
  size?: Size;
  position?: Position;
  background?: string;
  border?: { color?: string; width?: number; radius?: number };
  padding?: number;
  delay?: number;
  animation?: "none" | "fade" | "draw" | "scale";
  children?: React.ReactNode;
}

export const VideoRect: React.FC<RectProps> = ({
  size = { width: 300, height: 200 },
  position = { x: "center", y: "center" },
  background = "#1a1a2e",
  border = {},
  padding = 20,
  delay = 0,
  animation = "none",
  children,
}) => {
  const resolved = resolvePosition(position);
  const { color = "#00ff88", width = 2, radius = 8 } = border;

  if (animation === "draw") {
    return (
      <AnimatedBorderRect
        width={size.width as number || 300}
        height={size.height as number || 200}
        borderColor={color}
        borderWidth={width}
        borderRadius={radius}
        background={background}
        padding={padding}
        delay={delay}
        position={resolved}
      >
        {children}
      </AnimatedBorderRect>
    );
  }

  return (
    <Fade delay={delay} duration={20}>
      <div
        style={{
          position: "absolute",
          ...resolved,
          transform: "translate(-50%, -50%)",
          width: size.width || 300,
          height: size.height || 200,
          background,
          border: `${width}px solid ${color}`,
          borderRadius: radius,
          padding,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {children}
      </div>
    </Fade>
  );
};

const AnimatedBorderRect: React.FC<{
  width: number;
  height: number;
  borderColor: string;
  borderWidth: number;
  borderRadius: number;
  background: string;
  padding: number;
  delay: number;
  position: { left: string; top: string };
  children?: React.ReactNode;
}> = ({ width, height, borderColor, borderWidth, borderRadius, background, padding, delay, position, children }) => {
  const frame = useCurrentFrame();
  const progress = Math.max(0, Math.min(1, (frame - delay) / 30));

  // Draw effect: animate stroke-dashoffset
  const perimeter = 2 * (width + height);
  const dashOffset = perimeter * (1 - progress);

  return (
    <div
      style={{
        position: "absolute",
        ...position,
        transform: "translate(-50%, -50%)",
      }}
    >
      <svg width={width} height={height} style={{ position: "absolute", top: 0, left: 0 }}>
        <rect
          x={borderWidth / 2}
          y={borderWidth / 2}
          width={width - borderWidth}
          height={height - borderWidth}
          fill="none"
          stroke={borderColor}
          strokeWidth={borderWidth}
          strokeDasharray={perimeter}
          strokeDashoffset={dashOffset}
          rx={borderRadius}
        />
      </svg>
      <div
        style={{
          width,
          height,
          background,
          borderRadius: borderRadius,
          padding,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: progress,
        }}
      >
        {children}
      </div>
    </div>
  );
};

// CIRCLE
export interface CircleProps {
  radius?: number;
  position?: Position;
  background?: string;
  border?: { color?: string; width?: number };
  delay?: number;
  animation?: "none" | "fade" | "scale" | "pulse";
}

export const VideoCircle: React.FC<CircleProps> = ({
  radius = 50,
  position = { x: "center", y: "center" },
  background = "#3498db",
  border = {},
  delay = 0,
  animation = "none",
}) => {
  const resolved = resolvePosition(position);
  const { color = "#ffffff", width = 2 } = border;

  if (animation === "pulse") {
    return (
      <div style={{ position: "absolute", ...resolved, transform: "translate(-50%, -50%)" }}>
        <PulseCircle radius={radius} color={background} borderColor={color} borderWidth={width} delay={delay} />
      </div>
    );
  }

  return (
    <Fade delay={delay} duration={20}>
      <div
        style={{
          position: "absolute",
          ...resolved,
          transform: "translate(-50%, -50%)",
          width: radius * 2,
          height: radius * 2,
          background,
          border: `${width}px solid ${color}`,
          borderRadius: "50%",
        }}
      />
    </Fade>
  );
};

const PulseCircle: React.FC<{ radius: number; color: string; borderColor: string; borderWidth: number; delay: number }> = ({
  radius, color, borderColor, borderWidth, delay
}) => {
  const frame = useCurrentFrame();
  const progress = Math.max(0, (frame - delay) / 60);
  const scale = 1 + Math.sin(progress * Math.PI * 2) * 0.1;
  const opacity = 1 - progress * 0.3;

  return (
    <div style={{ transform: `scale(${scale})`, opacity }}>
      <div
        style={{
          width: radius * 2,
          height: radius * 2,
          background: color,
          border: `${borderWidth}px solid ${borderColor}`,
          borderRadius: "50%",
        }}
      />
    </div>
  );
};

// ============================================
// ARROW / CONNECTOR PRIMITIVE
// ============================================

export interface ArrowProps {
  from: Position;
  to: Position;
  color?: string;
  strokeWidth?: number;
  headSize?: number;
  delay?: number;
  animation?: "none" | "draw" | "grow";
  label?: string;
  labelPosition?: "start" | "middle" | "end";
}

export const VideoArrow: React.FC<ArrowProps> = ({
  from,
  to,
  color = "#00ff88",
  strokeWidth = 3,
  headSize = 15,
  delay = 0,
  animation = "none",
  label,
  labelPosition = "middle",
}) => {
  if (animation === "draw") {
    return <AnimatedArrow from={from} to={to} color={color} strokeWidth={strokeWidth} headSize={headSize} delay={delay} label={label} labelPosition={labelPosition} />;
  }

  return <StaticArrow from={from} to={to} color={color} strokeWidth={strokeWidth} headSize={headSize} label={label} labelPosition={labelPosition} />;
};

const StaticArrow: React.FC<ArrowProps> = ({ from, to, color, strokeWidth, headSize, label, labelPosition }) => {
  const fromPos = resolvePosition(from);
  const toPos = resolvePosition(to);

  // Convert to numeric for calculation
  const x1 = fromPos.left.includes("%") ? 0 : parseFloat(fromPos.left);
  const y1 = fromPos.top.includes("%") ? 0 : parseFloat(fromPos.top);
  const x2 = toPos.left.includes("%") ? 0 : parseFloat(toPos.left);
  const y2 = toPos.top.includes("%") ? 0 : parseFloat(toPos.top);

  const length = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
  const angle = Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI);

  // Arrow head points
  const headAngle = 30;
  const arrowHead1X = x2 - headSize * Math.cos((angle - headAngle) * Math.PI / 180);
  const arrowHead1Y = y2 - headSize * Math.sin((angle - headAngle) * Math.PI / 180);
  const arrowHead2X = x2 - headSize * Math.cos((angle + headAngle) * Math.PI / 180);
  const arrowHead2Y = y2 - headSize * Math.sin((angle + headAngle) * Math.PI / 180);

  return (
    <svg
      style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none" }}
    >
      {/* Line */}
      <line
        x1={fromPos.left === "50%" ? "50%" : `${x1}px`}
        y1={fromPos.top === "50%" ? "50%" : `${y1}px`}
        x2={toPos.left === "50%" ? "50%" : `${x2 - headSize * Math.cos(angle * Math.PI / 180)}px`}
        y2={toPos.top === "50%" ? "50%" : `${y2 - headSize * Math.sin(angle * Math.PI / 180)}px`}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      {/* Arrow head */}
      <polygon
        points={`${toPos.left === "50%" ? "50%" : `${x2}px`},${toPos.top === "50%" ? "50%" : `${y2}px`} ${arrowHead1X}px,${arrowHead1Y}px ${arrowHead2X}px,${arrowHead2Y}px`}
        fill={color}
      />
      {label && (
        <text
          x={labelPosition === "start" ? x1 + (x2 - x1) * 0.25 : labelPosition === "end" ? x1 + (x2 - x1) * 0.75 : x1 + (x2 - x1) * 0.5}
          y={labelPosition === "start" ? y1 + (y2 - y1) * 0.25 : labelPosition === "end" ? y1 + (y2 - y1) * 0.75 : y1 + (y2 - y1) * 0.5 - 10}
          fill={color}
          fontSize={18}
          textAnchor="middle"
        >
          {label}
        </text>
      )}
    </svg>
  );
};

const AnimatedArrow: React.FC<ArrowProps> = ({ from, to, color, strokeWidth, headSize, delay, label, labelPosition }) => {
  const frame = useCurrentFrame();
  const progress = Math.max(0, Math.min(1, (frame - delay) / 40));

  const fromPos = resolvePosition(from);
  const toPos = resolvePosition(to);

  const x1 = fromPos.left.includes("%") ? 0 : parseFloat(fromPos.left);
  const y1 = fromPos.top.includes("%") ? 0 : parseFloat(fromPos.top);
  const x2 = fromPos.left.includes("%") ? 1920 * parseFloat(fromPos.left) / 100 : parseFloat(toPos.left);
  const y2 = fromPos.top.includes("%") ? 1080 * parseFloat(fromPos.top) / 100 : parseFloat(toPos.top);

  const currentX = x1 + (x2 - x1) * progress;
  const currentY = y1 + (y2 - y1) * progress;

  const angle = Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI);

  // Arrow head points
  const headAngle = 30;
  const arrowHead1X = currentX - headSize * Math.cos((angle - headAngle) * Math.PI / 180);
  const arrowHead1Y = currentY - headSize * Math.sin((angle - headAngle) * Math.PI / 180);
  const arrowHead2X = currentX - headSize * Math.cos((angle + headAngle) * Math.PI / 180);
  const arrowHead2Y = currentY - headSize * Math.sin((angle + headAngle) * Math.PI / 180);

  return (
    <svg style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
      <line
        x1={`${x1}px`}
        y1={`${y1}px`}
        x2={`${currentX}px`}
        y2={`${currentY}px`}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      {progress > 0.8 && (
        <polygon
          points={`${currentX}px,${currentY}px ${arrowHead1X}px,${arrowHead1Y}px ${arrowHead2X}px,${arrowHead2Y}px`}
          fill={color}
        />
      )}
      {label && progress === 1 && (
        <text
          x={x1 + (x2 - x1) * (labelPosition === "start" ? 0.25 : labelPosition === "end" ? 0.75 : 0.5)}
          y={y1 + (y2 - y1) * (labelPosition === "start" ? 0.25 : labelPosition === "end" ? 0.75 : 0.5) - 10}
          fill={color}
          fontSize={18}
          textAnchor="middle"
        >
          {label}
        </text>
      )}
    </svg>
  );
};

// ============================================
// CODE BLOCK PRIMITIVE
// ============================================

export interface CodeBlockProps {
  code: string;
  language?: string;
  position?: Position;
  background?: string;
  color?: string;
  fontSize?: number;
  delay?: number;
  animation?: "none" | "fade" | "typing";
}

export const VideoCode: React.FC<CodeBlockProps> = ({
  code,
  language = "javascript",
  position = { x: "center", y: "center" },
  background = "#1e1e1e",
  color = "#d4d4d4",
  fontSize = 20,
  delay = 0,
  animation = "none",
}) => {
  const resolved = resolvePosition(position);

  if (animation === "typing") {
    return (
      <Fade delay={delay} duration={20}>
        <div
          style={{
            position: "absolute",
            ...resolved,
            transform: "translate(-50%, -50%)",
            background,
            padding: "20px",
            borderRadius: "8px",
            fontFamily: "monospace",
            fontSize,
            color,
            whiteSpace: "pre",
            borderLeft: "4px solid #00ff88",
          }}
        >
          <TypingText text={code} speed={1} />
        </div>
      </Fade>
    );
  }

  return (
    <Fade delay={delay} duration={20}>
      <div
        style={{
          position: "absolute",
          ...resolved,
          transform: "translate(-50%, -50%)",
          background,
          padding: "20px",
          borderRadius: "8px",
          fontFamily: "monospace",
          fontSize,
          color,
          whiteSpace: "pre",
          borderLeft: "4px solid #00ff88",
        }}
      >
        {code}
      </div>
    </Fade>
  );
};

// ============================================
// CHART PRIMITIVES (Basic Bar Chart)
// ============================================

export interface ChartData {
  label: string;
  value: number;
  color?: string;
}

export interface BarChartProps {
  data: ChartData[];
  position?: Position;
  width?: number;
  height?: number;
  barWidth?: number;
  maxValue?: number;
  delay?: number;
  animation?: "none" | "grow" | "stagger";
  theme?: Theme;
}

export const VideoBarChart: React.FC<BarChartProps> = ({
  data,
  position = { x: "center", y: "center" },
  width = 600,
  height = 300,
  barWidth = 60,
  maxValue,
  delay = 0,
  animation = "none",
  theme = THEMES.educational,
}) => {
  const resolved = resolvePosition(position);
  const max = maxValue || Math.max(...data.map(d => d.value));

  return (
    <Fade delay={delay} duration={20}>
      <div
        style={{
          position: "absolute",
          ...resolved,
          transform: "translate(-50%, -50%)",
          width,
          height,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-around",
        }}
      >
        {data.map((item, i) => (
          <BarChartBar
            key={i}
            label={item.label}
            value={item.value}
            max={max}
            color={item.color || theme.primary}
            width={barWidth}
            height={height - 40}
            delay={delay + i * 15}
            animation={animation}
          />
        ))}
      </div>
    </Fade>
  );
};

const BarChartBar: React.FC<{
  label: string;
  value: number;
  max: number;
  color: string;
  width: number;
  height: number;
  delay: number;
  animation: string;
}> = ({ label, value, max, color, width, height, delay, animation }) => {
  const frame = useCurrentFrame();
  const progress = animation === "none" ? 1 : Math.max(0, Math.min(1, (frame - delay) / 30));
  const barHeight = (value / max) * height * progress;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div
        style={{
          width,
          height: barHeight,
          background: color,
          borderRadius: "4px 4px 0 0",
          opacity: progress,
        }}
      />
      <div style={{ color: "#ffffff", fontSize: 14, marginTop: 8 }}>{label}</div>
    </div>
  );
};

// ============================================
// HIGHLIGHT / SPOTLIGHT PRIMITIVE
// ============================================

export interface HighlightProps {
  target?: Position;
  radius?: number;
  color?: string;
  blur?: number;
  delay?: number;
  animation?: "none" | "fade" | "pulse";
}

export const VideoHighlight: React.FC<HighlightProps> = ({
  target = { x: "center", y: "center" },
  radius = 100,
  color = "#00ff88",
  blur = 20,
  delay = 0,
  animation = "none",
}) => {
  const resolved = resolvePosition(target);

  return (
    <div
      style={{
        position: "absolute",
        ...resolved,
        transform: "translate(-50%, -50%)",
        width: radius * 2,
        height: radius * 2,
        borderRadius: "50%",
        background: `radial-gradient(circle, ${color}40 0%, transparent 70%)`,
        filter: `blur(${blur}px)`,
      }}
    />
  );
};

// ============================================
// GROUP PRIMITIVE (Container for multiple elements)
// ============================================

export interface GroupProps {
  position?: Position;
  children?: React.ReactNode;
  animation?: "none" | "fade" | "slide" | "scale";
  slideDirection?: "left" | "right" | "up" | "down";
  delay?: number;
}

export const VideoGroup: React.FC<GroupProps> = ({
  position = { x: "center", y: "center" },
  children,
  animation = "none",
  slideDirection = "up",
  delay = 0,
}) => {
  const resolved = resolvePosition(position);

  if (animation === "fade") {
    return (
      <Fade delay={delay} duration={30}>
        <div style={{ position: "absolute", ...resolved, transform: "translate(-50%, -50%)" }}>
          {children}
        </div>
      </Fade>
    );
  }

  return (
    <div style={{ position: "absolute", ...resolved, transform: "translate(-50%, -50%)" }}>
      {children}
    </div>
  );
};

// ============================================
// EXPORTS
// ============================================

export const Primitives = {
  Text: VideoText,
  Rect: VideoRect,
  Circle: VideoCircle,
  Arrow: VideoArrow,
  Code: VideoCode,
  BarChart: VideoBarChart,
  Highlight: VideoHighlight,
  Group: VideoGroup,
};
import React from "react";
import { Primitives, Theme, THEMES } from "./primitives";

// ============================================
// SCENE TEMPLATES
// Each template is a function that returns a React component
// ============================================

// ============================================
// 1. INTRO SCENE
// ============================================

export interface IntroSceneProps {
  title: string;
  subtitle?: string;
  theme?: Theme;
  delay?: number;
  duration?: number;
}

export const createIntroScene: React.FC<IntroSceneProps> = ({
  title,
  subtitle,
  theme = THEMES.educational,
  delay = 0,
}) => {
  return (
    <div style={{ position: "absolute", width: "100%", height: "100%", background: theme.background }}>
      {/* Main Title */}
      <Primitives.Text
        content={title}
        style="headline"
        position={{ x: "center", y: "45%" }}
        color={theme.primary}
        animation="word_reveal"
        delay={delay}
        theme={theme}
      />
      
      {/* Subtitle */}
      {subtitle && (
        <Primitives.Text
          content={subtitle}
          style="subtitle"
          position={{ x: "center", y: "60%" }}
          color={theme.text}
          animation="fade"
          delay={delay + 60}
          theme={theme}
        />
      )}
    </div>
  );
};

// ============================================
// 2. CONCEPT EXPLAIN SCENE
// ============================================

export interface ConceptExplainSceneProps {
  title: string;
  body: string;
  visual?: React.ReactNode;
  layout?: "center" | "left_text_right_visual" | "top_bottom";
  theme?: Theme;
  delay?: number;
}

export const createConceptExplainScene: React.FC<ConceptExplainSceneProps> = ({
  title,
  body,
  visual,
  layout = "center",
  theme = THEMES.educational,
  delay = 0,
}) => {
  if (layout === "left_text_right_visual") {
    return (
      <div style={{ position: "absolute", width: "100%", height: "100%", background: theme.background, padding: 80 }}>
        {/* Text on left */}
        <div style={{ position: "absolute", left: "10%", top: "50%", transform: "translateY(-50%)", width: "35%" }}>
          <Primitives.Text
            content={title}
            style="headline"
            position={{ x: "left", y: "top" }}
            color={theme.primary}
            animation="fade"
            delay={delay}
            theme={theme}
          />
          <Primitives.Text
            content={body}
            style="body"
            position={{ x: "left", y: "top+100" }}
            color={theme.text}
            animation="fade"
            delay={delay + 30}
            theme={theme}
          />
        </div>
        
        {/* Visual on right */}
        <div style={{ position: "absolute", right: "10%", top: "50%", transform: "translateY(-50%)", width: "40%" }}>
          {visual}
        </div>
      </div>
    );
  }

  // Default: center layout
  return (
    <div style={{ position: "absolute", width: "100%", height: "100%", background: theme.background }}>
      <Primitives.Text
        content={title}
        style="headline"
        position={{ x: "center", y: "35%" }}
        color={theme.primary}
        animation="fade"
        delay={delay}
        theme={theme}
      />
      <Primitives.Text
        content={body}
        style="body"
        position={{ x: "center", y: "55%" }}
        color={theme.text}
        animation="fade"
        delay={delay + 30}
        theme={theme}
      />
      {visual && (
        <div style={{ position: "absolute", left: "50%", top: "70%", transform: "translateX(-50%)" }}>
          {visual}
        </div>
      )}
    </div>
  );
};

// ============================================
// 3. STEP BY STEP SCENE
// ============================================

export interface Step {
  number: number;
  title: string;
  description?: string;
  visual?: React.ReactNode;
}

export interface StepByStepSceneProps {
  steps: Step[];
  title?: string;
  animation?: "progressive" | "simultaneous";
  theme?: Theme;
  delay?: number;
}

export const createStepByStepScene: React.FC<StepByStepSceneProps> = ({
  steps,
  title,
  animation = "progressive",
  theme = THEMES.educational,
  delay = 0,
}) => {
  const stepDelay = animation === "progressive" ? 40 : 10;

  return (
    <div style={{ position: "absolute", width: "100%", height: "100%", background: theme.background, padding: 60 }}>
      {/* Title */}
      {title && (
        <Primitives.Text
          content={title}
          style="headline"
          position={{ x: "center", y: "8%" }}
          color={theme.primary}
          animation="fade"
          delay={delay}
          theme={theme}
        />
      )}

      {/* Steps */}
      {steps.map((step, index) => {
        const stepStart = delay + 30 + index * stepDelay;
        
        return (
          <div
            key={index}
            style={{
              position: "absolute",
              left: "10%",
              top: `${20 + index * 25}%`,
              width: "80%",
              display: "flex",
              alignItems: "flex-start",
            }}
          >
            {/* Step Number Circle */}
            <Primitives.Circle
              radius={25}
              position={{ x: 50, y: 25 }}
              background={theme.primary}
              border={{ color: theme.primary, width: 2 }}
              delay={stepStart}
              animation="scale"
            />
            <Primitives.Text
              content={String(step.number)}
              style="label"
              position={{ x: 50, y: 25 }}
              color={theme.background}
              fontSize={20}
              delay={stepStart}
              animation="none"
              theme={theme}
            />

            {/* Step Content */}
            <div style={{ marginLeft: 30 }}>
              <Primitives.Text
                content={step.title}
                style="body"
                position={{ x: "left", y: "top" }}
                color={theme.text}
                animation="fade"
                delay={stepStart + 10}
                theme={theme}
              />
              {step.description && (
                <Primitives.Text
                  content={step.description}
                  style="caption"
                  position={{ x: "left", y: "top+40" }}
                  color={theme.secondary}
                  animation="fade"
                  delay={stepStart + 20}
                  theme={theme}
                />
              )}
            </div>

            {/* Visual if present */}
            {step.visual && (
              <div style={{ position: "absolute", right: "5%", top: 0 }}>
                {step.visual}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

// ============================================
// 4. COMPARISON SCENE
// ============================================

export interface ComparisonPanel {
  title: string;
  items: string[];
  visual?: React.ReactNode;
}

export interface ComparisonSceneProps {
  left: ComparisonPanel;
  right: ComparisonPanel;
  title?: string;
  direction?: "horizontal" | "vertical";
  theme?: Theme;
  delay?: number;
}

export const createComparisonScene: React.FC<ComparisonSceneProps> = ({
  left,
  right,
  title,
  direction = "horizontal",
  theme = THEMES.educational,
  delay = 0,
}) => {
  return (
    <div style={{ position: "absolute", width: "100%", height: "100%", background: theme.background }}>
      {/* Title */}
      {title && (
        <Primitives.Text
          content={title}
          style="headline"
          position={{ x: "center", y: "10%" }}
          color={theme.primary}
          animation="fade"
          delay={delay}
          theme={theme}
        />
      )}

      {/* Left Panel */}
      <div style={{ position: "absolute", left: "5%", top: "25%", width: "42%" }}>
        <Primitives.Text
          content={left.title}
          style="label"
          position={{ x: "center", y: "top" }}
          color="#ff4444"
          animation="fade"
          delay={delay + 20}
          theme={theme}
        />
        
        {left.items.map((item, i) => (
          <Primitives.Text
            key={i}
            content={`❌ ${item}`}
            style="body"
            position={{ x: "center", y: `${15 + i * 12}%` }}
            color={theme.text}
            animation="slide"
            delay={delay + 40 + i * 15}
            theme={theme}
          />
        ))}
        
        {left.visual && <div style={{ marginTop: 20 }}>{left.visual}</div>}
      </div>

      {/* Right Panel */}
      <div style={{ position: "absolute", right: "5%", top: "25%", width: "42%" }}>
        <Primitives.Text
          content={right.title}
          style="label"
          position={{ x: "center", y: "top" }}
          color="#00ff88"
          animation="fade"
          delay={delay + 20}
          theme={theme}
        />
        
        {right.items.map((item, i) => (
          <Primitives.Text
            key={i}
            content={`✅ ${item}`}
            style="body"
            position={{ x: "center", y: `${15 + i * 12}%` }}
            color={theme.text}
            animation="slide"
            delay={delay + 40 + i * 15}
            theme={theme}
          />
        ))}
        
        {right.visual && <div style={{ marginTop: 20 }}>{right.visual}</div>}
      </div>
    </div>
  );
};

// ============================================
// 5. STORY SCENE
// ============================================

export interface StoryExchange {
  from: "left" | "right" | "center";
  message: string;
  label?: string;
  type?: "speech" | "action" | "system";
}

export interface StorySceneProps {
  exchanges: StoryExchange[];
  background?: React.ReactNode;
  theme?: Theme;
  delay?: number;
}

export const createStoryScene: React.FC<StorySceneProps> = ({
  exchanges,
  background,
  theme = THEMES.educational,
  delay = 0,
}) => {
  return (
    <div style={{ position: "absolute", width: "100%", height: "100%", background: theme.background }}>
      {/* Background if present */}
      {background && <div style={{ position: "absolute", width: "100%", height: "100%" }}>{background}</div>}

      {/* Exchanges */}
      {exchanges.map((exchange, index) => {
        const xPos = exchange.from === "left" ? "20%" : exchange.from === "right" ? "80%" : "50%";
        const color = exchange.type === "system" ? theme.accent : theme.text;
        
        return (
          <Primitives.Text
            key={index}
            content={exchange.message}
            style={exchange.type === "system" ? "label" : "body"}
            position={{ x: xPos, y: `${20 + index * 15}%` }}
            color={color}
            animation="fade"
            delay={delay + index * 30}
            theme={theme}
          />
        );
      })}
    </div>
  );
};

// ============================================
// 6. DATA VIS SCENE
// ============================================

export interface DataVisSceneProps {
  title: string;
  chartType: "bar" | "line" | "comparison";
  data: { label: string; value: number; color?: string }[];
  theme?: Theme;
  delay?: number;
}

export const createDataVisScene: React.FC<DataVisSceneProps> = ({
  title,
  chartType,
  data,
  theme = THEMES.educational,
  delay = 0,
}) => {
  return (
    <div style={{ position: "absolute", width: "100%", height: "100%", background: theme.background, padding: 60 }}>
      <Primitives.Text
        content={title}
        style="headline"
        position={{ x: "center", y: "10%" }}
        color={theme.primary}
        animation="fade"
        delay={delay}
        theme={theme}
      />

      {chartType === "bar" && (
        <Primitives.BarChart
          data={data}
          position={{ x: "center", y: "55%" }}
          width={800}
          height={300}
          animation="grow"
          delay={delay + 30}
          theme={theme}
        />
      )}

      {chartType === "comparison" && (
        <Primitives.BarChart
          data={data}
          position={{ x: "center", y: "55%" }}
          width={800}
          height={300}
          animation="stagger"
          delay={delay + 30}
          theme={theme}
        />
      )}
    </div>
  );
};

// ============================================
// 7. SUMMARY SCENE
// ============================================

export interface SummarySceneProps {
  title: string;
  items: string[];
  animation?: "stagger" | "slide";
  theme?: Theme;
  delay?: number;
  cta?: string;
}

export const createSummaryScene: React.FC<SummarySceneProps> = ({
  title,
  items,
  animation = "stagger",
  theme = THEMES.educational,
  delay = 0,
  cta,
}) => {
  return (
    <div style={{ position: "absolute", width: "100%", height: "100%", background: theme.background }}>
      {/* Title */}
      <Primitives.Text
        content={title}
        style="headline"
        position={{ x: "center", y: "15%" }}
        color={theme.primary}
        animation="fade"
        delay={delay}
        theme={theme}
      />

      {/* Items */}
      {animation === "stagger" ? (
        <div style={{ position: "absolute", left: "50%", top: "35%", transform: "translateX(-50%)", width: "60%" }}>
          {items.map((item, i) => (
            <Primitives.Text
              key={i}
              content={`• ${item}`}
              style="body"
              position={{ x: "center", y: `${i * 20}%` }}
              color={theme.text}
              animation="fade"
              delay={delay + 30 + i * 20}
              theme={theme}
            />
          ))}
        </div>
      ) : (
        <div style={{ position: "absolute", left: "50%", top: "35%", transform: "translateX(-50%)", width: "60%" }}>
          {items.map((item, i) => (
            <Primitives.Text
              key={i}
              content={`• ${item}`}
              style="body"
              position={{ x: "center", y: `${i * 20}%` }}
              color={theme.text}
              animation="slide"
              delay={delay + 30 + i * 20}
              theme={theme}
            />
          ))}
        </div>
      )}

      {/* CTA if present */}
      {cta && (
        <Primitives.Text
          content={cta}
          style="subtitle"
          position={{ x: "center", y: "85%" }}
          color={theme.accent}
          animation="fade"
          delay={delay + 60 + items.length * 20}
          theme={theme}
        />
      )}
    </div>
  );
};

// ============================================
// EXPORTS
// ============================================

export const SceneTemplates = {
  intro: createIntroScene,
  concept_explain: createConceptExplainScene,
  step_by_step: createStepByStepScene,
  comparison: createComparisonScene,
  story: createStoryScene,
  data_vis: createDataVisScene,
  summary: createSummaryScene,
};

export type SceneType = keyof typeof SceneTemplates;
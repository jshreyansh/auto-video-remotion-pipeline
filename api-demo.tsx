import React from "react";
import { registerRoot, Composition, AbsoluteFill, useVideoConfig, useCurrentFrame } from "remotion";
import { Primitives, THEMES, Theme } from "./src/components/primitives";
import { SceneTemplates } from "./src/components/templates";

// Demo: "What is an API?" video using the new system
const APIVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const fps = 30;
  const theme = THEMES.educational;

  // Extended scene timing (more time for animations to complete)
  const scene1End = 150;   // 0-150: Intro (was 120)
  const scene2End = 360;   // 150-360: Concept Explain (was 300)
  const scene3End = 600;   // 360-600: Story (was 480)
  const scene4End = 780;   // 600-780: Code Example (was 600)
  const scene5End = 960;   // 780-960: Comparison (was 720)
  const scene6End = 1080;  // 960-1080: Summary (was 840)

  // SCENE 1: INTRO
  if (frame < scene1End) {
    return (
      <AbsoluteFill style={{ background: theme.background }}>
        <Primitives.Text
          content="What is an API?"
          style="headline"
          position={{ x: "center", y: "45%" }}
          color={theme.primary}
          animation="word_reveal"
          delay={0}
          theme={theme}
        />
        <Primitives.Text
          content="A simple explanation"
          style="subtitle"
          position={{ x: "center", y: "60%" }}
          color={theme.text}
          animation="fade"
          delay={100}
          theme={theme}
        />
      </AbsoluteFill>
    );
  }

  // SCENE 2: CONCEPT EXPLAIN (Definition)
  if (frame < scene2End) {
    const localFrame = frame - scene1End;
    
    return (
      <AbsoluteFill style={{ background: theme.background }}>
        {/* "API" title */}
        <Primitives.Text
          content="API"
          style="headline"
          position={{ x: "center", y: "30%" }}
          color={theme.primary}
          animation="fade"
          delay={10}
          theme={theme}
        />
        
        {/* Box with full form - wider and properly centered */}
        <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)" }}>
          <Fade delay={30} duration={40}>
            <div
              style={{
                background: "#1a1a2e",
                border: `3px solid ${theme.primary}`,
                borderRadius: 12,
                padding: "25px 40px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Primitives.Text
                content="Application Programming Interface"
                style="body"
                position={{ x: "center", y: "center" }}
                color={theme.text}
                animation="fade"
                delay={0}
                theme={theme}
              />
            </div>
          </Fade>
        </div>
      </AbsoluteFill>
    );
  }

  // SCENE 3: STORY (Waiter metaphor) - FIXED ARROWS
  if (frame < scene3End) {
    const localFrame = frame - scene2End;
    // Progress for sequential reveals
    const showCircles = localFrame >= 0;
    const showLabels = localFrame >= 20;
    const showArrows = localFrame >= 60;
    
    return (
      <AbsoluteFill style={{ background: theme.background }}>
        <Primitives.Text
          content="Think of it like a restaurant"
          style="headline"
          position={{ x: "center", y: "12%" }}
          color={theme.accent}
          animation="fade"
          delay={0}
          theme={theme}
        />

        {/* Customer (You) */}
        {showCircles && (
          <>
            <Primitives.Circle
              radius={50}
              position={{ x: "20%", y: "65%" }}
              background="#3498db"
              border={{ color: "#fff", width: 3 }}
              delay={10}
              animation="scale"
            />
            {showLabels && (
              <Primitives.Text
                content="You"
                style="body"
                position={{ x: "20%", y: "78%" }}
                color={theme.text}
                animation="fade"
                delay={20}
                theme={theme}
              />
            )}
          </>
        )}

        {/* Waiter (API) */}
        {showCircles && (
          <>
            <Primitives.Circle
              radius={50}
              position={{ x: "50%", y: "65%" }}
              background="#f39c12"
              border={{ color: "#fff", width: 3 }}
              delay={30}
              animation="scale"
            />
            {showLabels && (
              <Primitives.Text
                content="API"
                style="body"
                position={{ x: "50%", y: "78%" }}
                color={theme.text}
                animation="fade"
                delay={40}
                theme={theme}
              />
            )}
          </>
        )}

        {/* Kitchen (Server) */}
        {showCircles && (
          <>
            <Primitives.Circle
              radius={50}
              position={{ x: "80%", y: "65%" }}
              background="#95a5a6"
              border={{ color: "#fff", width: 3 }}
              delay={50}
              animation="scale"
            />
            {showLabels && (
              <Primitives.Text
                content="Server"
                style="body"
                position={{ x: "80%", y: "78%" }}
                color={theme.text}
                animation="fade"
                delay={60}
                theme={theme}
              />
            )}
          </>
        )}

        {/* Arrows - FIXED positions to connect properly */}
        {showArrows && (
          <>
            {/* Order arrow: You -> Waiter */}
            <svg style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
              <defs>
                <marker id="arrowhead1" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill={theme.primary} />
                </marker>
              </defs>
              <line
                x1="24%"
                y1="65%"
                x2="38%"
                y2="65%"
                stroke={theme.primary}
                strokeWidth={4}
                strokeDasharray={localFrame > 60 ? "none" : "300"}
                strokeDashoffset={localFrame > 60 ? 0 : 300 - (localFrame - 60) * 8}
                markerEnd="url(#arrowhead1)"
              />
              {localFrame > 80 && (
                <text x="31%" y="58%" fill={theme.primary} fontSize={20} textAnchor="middle">Order</text>
              )}
            </svg>

            {/* Request arrow: Waiter -> Kitchen */}
            <svg style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
              <line
                x1="54%"
                y1="65%"
                x2="68%"
                y2="65%"
                stroke={theme.primary}
                strokeWidth={4}
                strokeDasharray={localFrame > 100 ? "none" : "300"}
                strokeDashoffset={localFrame > 100 ? 0 : 300 - (localFrame - 100) * 8}
                markerEnd="url(#arrowhead1)"
              />
              {localFrame > 120 && (
                <text x="61%" y="58%" fill={theme.primary} fontSize={20} textAnchor="middle">Request</text>
              )}
            </svg>

            {/* Response arrow: Kitchen -> Waiter */}
            <svg style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
              <line
                x1="68%"
                y1="65%"
                x2="54%"
                y2="65%"
                stroke={theme.accent}
                strokeWidth={4}
                strokeDasharray={localFrame > 140 ? "none" : "300"}
                strokeDashoffset={localFrame > 140 ? 0 : 300 - (localFrame - 140) * 8}
                markerEnd="url(#arrowhead1)"
              />
              {localFrame > 160 && (
                <text x="61%" y="76%" fill={theme.accent} fontSize={20} textAnchor="middle">Response</text>
              )}
            </svg>

            {/* Delivery arrow: Waiter -> You */}
            <svg style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", pointerEvents: "none" }}>
              <line
                x1="38%"
                y1="65%"
                x2="24%"
                y2="65%"
                stroke={theme.accent}
                strokeWidth={4}
                strokeDasharray={localFrame > 180 ? "none" : "300"}
                strokeDashoffset={localFrame > 180 ? 0 : 300 - (localFrame - 180) * 8}
                markerEnd="url(#arrowhead1)"
              />
              {localFrame > 200 && (
                <text x="31%" y="76%" fill={theme.accent} fontSize={20} textAnchor="middle">Delivery</text>
              )}
            </svg>
          </>
        )}
      </AbsoluteFill>
    );
  }

  // SCENE 4: CODE EXAMPLE
  if (frame < scene4End) {
    const localFrame = frame - scene3End;
    
    return (
      <AbsoluteFill style={{ background: theme.background }}>
        <Primitives.Text
          content="Real Example: Weather API"
          style="headline"
          position={{ x: "center", y: "12%" }}
          color={theme.primary}
          animation="fade"
          delay={0}
          theme={theme}
        />

        {/* Request box */}
        <Primitives.Code
          code="GET /weather?city=London"
          position={{ x: "30%", y: "45%" }}
          background="#1e1e1e"
          color="#00ff88"
          animation="typing"
          delay={20}
        />

        {/* Arrow down */}
        <svg style={{ position: "absolute", left: "38%", top: "50%", width: 50, height: 80 }}>
          <defs>
            <marker id="arrowhead-down" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill={theme.primary} />
            </marker>
          </defs>
          <line
            x1="25"
            y1="0"
            x2="25"
            y2="60"
            stroke={theme.primary}
            strokeWidth={3}
            strokeDasharray={localFrame > 40 ? "none" : "100"}
            strokeDashoffset={localFrame > 40 ? 0 : 100 - (localFrame - 40) * 5}
            markerEnd="url(#arrowhead-down)"
          />
        </svg>

        {/* Response box */}
        <Primitives.Code
          code='{ "temp": 22, "condition": "sunny" }'
          position={{ x: "70%", y: "55%" }}
          background="#1e1e1e"
          color="#ff00ff"
          animation="fade"
          delay={60}
        />
        
        {/* Labels */}
        {localFrame > 30 && (
          <Primitives.Text
            content="Request"
            style="caption"
            position={{ x: "30%", y: "32%" }}
            color={theme.primary}
            animation="fade"
            delay={0}
            theme={theme}
          />
        )}
        {localFrame > 70 && (
          <Primitives.Text
            content="Response"
            style="caption"
            position={{ x: "70%", y: "42%" }}
            color={theme.accent}
            animation="fade"
            delay={0}
            theme={theme}
          />
        )}
      </AbsoluteFill>
    );
  }

  // SCENE 5: COMPARISON
  if (frame < scene5End) {
    const localFrame = frame - scene4End;
    
    return (
      <AbsoluteFill style={{ background: theme.background }}>
        <Primitives.Text
          content="Without API vs With API"
          style="headline"
          position={{ x: "center", y: "10%" }}
          color={theme.primary}
          animation="fade"
          delay={0}
          theme={theme}
        />

        {/* Left side - Without */}
        <div style={{ position: "absolute", left: "5%", top: "25%", width: "40%" }}>
          <Primitives.Text
            content="❌ WITHOUT API"
            style="label"
            position={{ x: "center", y: "0%" }}
            color="#ff4444"
            animation="fade"
            delay={20}
            theme={theme}
          />
          <Primitives.Text
            content="Manual integration"
            style="body"
            position={{ x: "center", y: "15%" }}
            color={theme.text}
            animation="slide"
            delay={40}
            theme={theme}
          />
          <Primitives.Text
            content="Hard to maintain"
            style="body"
            position={{ x: "center", y: "27%" }}
            color={theme.text}
            animation="slide"
            delay={55}
            theme={theme}
          />
          <Primitives.Text
            content="Brittle & slow"
            style="body"
            position={{ x: "center", y: "39%" }}
            color={theme.text}
            animation="slide"
            delay={70}
            theme={theme}
          />
        </div>

        {/* Right side - With */}
        <div style={{ position: "absolute", right: "5%", top: "25%", width: "40%" }}>
          <Primitives.Text
            content="✅ WITH API"
            style="label"
            position={{ x: "center", y: "0%" }}
            color="#00ff88"
            animation="fade"
            delay={20}
            theme={theme}
          />
          <Primitives.Text
            content="Standard interface"
            style="body"
            position={{ x: "center", y: "15%" }}
            color={theme.text}
            animation="slide"
            slideDirection="right"
            delay={40}
            theme={theme}
          />
          <Primitives.Text
            content="Easy to scale"
            style="body"
            position={{ x: "center", y: "27%" }}
            color={theme.text}
            animation="slide"
            slideDirection="right"
            delay={55}
            theme={theme}
          />
          <Primitives.Text
            content="Flexible & robust"
            style="body"
            position={{ x: "center", y: "39%" }}
            color={theme.text}
            animation="slide"
            slideDirection="right"
            delay={70}
            theme={theme}
          />
        </div>
      </AbsoluteFill>
    );
  }

  // SCENE 6: SUMMARY
  const localFrame = frame - scene5End;
  
  return (
    <AbsoluteFill style={{ background: theme.background }}>
      <Primitives.Text
        content="What We Learned"
        style="headline"
        position={{ x: "center", y: "15%" }}
        color={theme.primary}
        animation="fade"
        delay={0}
        theme={theme}
      />

      <div style={{ position: "absolute", left: "50%", top: "35%", transform: "translateX(-50%)", width: "70%", textAlign: "center" }}>
        <Primitives.Text
          content="• APIs enable software to talk to each other"
          style="body"
          position={{ x: "center", y: "0%" }}
          color={theme.text}
          animation="fade"
          delay={30}
          theme={theme}
        />
        <Primitives.Text
          content="• They act like intermediaries (like a waiter)"
          style="body"
          position={{ x: "center", y: "12%" }}
          color={theme.text}
          animation="fade"
          delay={50}
          theme={theme}
        />
        <Primitives.Text
          content="• APIs power the modern internet"
          style="body"
          position={{ x: "center", y: "24%" }}
          color={theme.text}
          animation="fade"
          delay={70}
          theme={theme}
        />
      </div>

      <Primitives.Text
        content="That's it! 🎉"
        style="subtitle"
        position={{ x: "center", y: "85%" }}
        color={theme.accent}
        animation="fade"
        delay={100}
        theme={theme}
      />
    </AbsoluteFill>
  );
};

// Need Fade component
const Fade: React.FC<{ children: React.ReactNode; delay: number; duration: number }> = ({ children, delay, duration }) => {
  const frame = useCurrentFrame();
  const progress = Math.max(0, Math.min(1, (frame - delay) / duration));
  return <div style={{ opacity: progress }}>{children}</div>;
};

// Register the composition
registerRoot(() => (
  <Composition
    id="APIDemo"
    component={APIVideo}
    durationInFrames={1080}
    fps={30}
    width={1920}
    height={1080}
  />
));
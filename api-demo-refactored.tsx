import React from "react";
import { registerRoot, Composition, AbsoluteFill, useCurrentFrame } from "remotion";
import { Engine, Point, DEFAULT_GRID } from "./src/components/engine";

const THEME = {
  background: "#0a0a0a",
  text: "#ffffff",
  primary: "#00ff88",
  accent: "#ff00ff",
  secondary: "#3498db",
};

// ============================================
// REFACTORED API DEMO (Phase 1.1)
// ============================================

const APIVideoRefactored: React.FC = () => {
  const frame = useCurrentFrame();
  
  // Scene timing
  const scene1End = 150;   // Intro
  const scene2End = 360;   // Definition
  const scene3End = 600;   // Restaurant
  const scene4End = 780;   // Code Example
  const scene5End = 960;   // Comparison
  const scene6End = 1080;  // Summary
  
  // SCENE 1: INTRO with ElasticText
  if (frame < scene1End) {
    return (
      <AbsoluteFill style={{ background: THEME.background }}>
        <Engine.ElasticText
          text="What is an API?"
          position={{ x: 960, y: 450 }}
          fontSize={80}
          color={THEME.primary}
          delay={0}
        />
        <Engine.ElasticText
          text="A simple explanation"
          position={{ x: 960, y: 580 }}
          fontSize={32}
          color={THEME.text}
          delay={60}
          springConfig={Engine.SPRING_CONFIG.gentle}
        />
      </AbsoluteFill>
    );
  }
  
  // SCENE 2: DEFINITION with SpringBox
  if (frame < scene2End) {
    const localFrame = frame - scene1End;
    
    return (
      <AbsoluteFill style={{ background: THEME.background }}>
        <Engine.ElasticText
          text="API"
          position={{ x: 960, y: 300 }}
          fontSize={72}
          color={THEME.primary}
          delay={10}
        />
        
        <Engine.SpringBox
          position={{ x: 960, y: 500 }}
          width={700}
          height={100}
          background="#1a1a2e"
          borderColor={THEME.primary}
          borderWidth={3}
          borderRadius={12}
          delay={40}
        >
          <Engine.ElasticText
            text="Application Programming Interface"
            position={{ x: 350, y: 50 }} // Relative to box
            fontSize={28}
            color={THEME.text}
            delay={0}
          />
        </Engine.SpringBox>
      </AbsoluteFill>
    );
  }
  
  // SCENE 3: RESTAURANT with coordinate system + SmartConnector
  if (frame < scene3End) {
    const localFrame = frame - scene2End;
    
    // Define node positions explicitly
    const customerPos: Point = { x: 384, y: 700 };  // 20%
    const waiterPos: Point = { x: 960, y: 700 };     // 50%
    const kitchenPos: Point = { x: 1536, y: 700 };    // 80%
    
    const showNodes = localFrame >= 0;
    const showLabels = localFrame >= 25;
    const showArrows = localFrame >= 60;
    
    return (
      <AbsoluteFill style={{ background: THEME.background }}>
        <Engine.ElasticText
          text="Think of it like a restaurant"
          position={{ x: 960, y: 150 }}
          fontSize={48}
          color={THEME.accent}
          delay={0}
        />
        
        {/* Nodes with SpringCircle */}
        {showNodes && (
          <>
            <Engine.SpringCircle
              position={customerPos}
              radius={45}
              color="#3498db"
              borderColor="#ffffff"
              delay={15}
            />
            <Engine.SpringCircle
              position={waiterPos}
              radius={45}
              color="#f39c12"
              borderColor="#ffffff"
              delay={30}
            />
            <Engine.SpringCircle
              position={kitchenPos}
              radius={45}
              color="#95a5a6"
              borderColor="#ffffff"
              delay={45}
            />
          </>
        )}
        
        {/* Labels */}
        {showLabels && (
          <>
            <Engine.ElasticText
              text="You"
              position={{ x: customerPos.x, y: customerPos.y + 80 }}
              fontSize={24}
              color={THEME.text}
              delay={20}
            />
            <Engine.ElasticText
              text="API"
              position={{ x: waiterPos.x, y: waiterPos.y + 80 }}
              fontSize={24}
              color={THEME.text}
              delay={35}
            />
            <Engine.ElasticText
              text="Server"
              position={{ x: kitchenPos.x, y: kitchenPos.y + 80 }}
              fontSize={24}
              color={THEME.text}
              delay={50}
            />
          </>
        )}
        
        {/* Smart Connectors with spring animation */}
        {showArrows && (
          <>
            {/* Order: Customer -> Waiter */}
            <Engine.SmartConnector
              from={customerPos}
              to={{ x: waiterPos.x - 55, y: waiterPos.y }}
              color={THEME.primary}
              startDelay={65}
              label="Order"
              labelPosition={0.4}
            />
            
            {/* Request: Waiter -> Kitchen */}
            <Engine.SmartConnector
              from={{ x: waiterPos.x + 55, y: waiterPos.y }}
              to={{ x: kitchenPos.x - 55, y: kitchenPos.y }}
              color={THEME.primary}
              startDelay={85}
              label="Request"
              labelPosition={0.4}
            />
            
            {/* Response: Kitchen -> Waiter */}
            <Engine.SmartConnector
              from={{ x: kitchenPos.x - 55, y: kitchenPos.y }}
              to={{ x: waiterPos.x + 55, y: waiterPos.y }}
              color={THEME.accent}
              startDelay={105}
              label="Response"
              labelPosition={0.4}
            />
            
            {/* Delivery: Waiter -> Customer */}
            <Engine.SmartConnector
              from={{ x: waiterPos.x - 55, y: waiterPos.y }}
              to={customerPos}
              color={THEME.accent}
              startDelay={125}
              label="Delivery"
              labelPosition={0.4}
            />
          </>
        )}
      </AbsoluteFill>
    );
  }
  
  // SCENE 4: CODE EXAMPLE
  if (frame < scene4End) {
    const localFrame = frame - scene3End;
    
    return (
      <AbsoluteFill style={{ background: THEME.background }}>
        <Engine.ElasticText
          text="Real Example: Weather API"
          position={{ x: 960, y: 150 }}
          fontSize={48}
          color={THEME.primary}
          delay={0}
        />
        
        {/* Request Box */}
        <Engine.SpringBox
          position={{ x: 576, y: 450 }}
          width={400}
          height={60}
          background="#1e1e1e"
          borderColor="#00ff88"
          borderWidth={2}
          borderRadius={6}
          delay={20}
        >
          <div style={{ 
            fontFamily: "monospace", 
            fontSize: 22, 
            color: "#00ff88" 
          }}>
            GET /weather?city=London
          </div>
        </Engine.SpringBox>
        
        {/* Arrow down */}
        <Engine.SmartConnector
          from={{ x: 576, y: 490 }}
          to={{ x: 576, y: 560 }}
          color={THEME.primary}
          startDelay={50}
          strokeWidth={2}
        />
        
        {/* Response Box */}
        <Engine.SpringBox
          position={{ x: 1344, y: 520 }}
          width={350}
          height={60}
          background="#1e1e1e"
          borderColor="#ff00ff"
          borderWidth={2}
          borderRadius={6}
          delay={70}
        >
          <div style={{ 
            fontFamily: "monospace", 
            fontSize: 20, 
            color: "#ff00ff" 
          }}>
            {'{ "temp": 22, "sunny" }'}
          </div>
        </Engine.SpringBox>
        
        {/* Labels */}
        {localFrame > 30 && (
          <Engine.ElasticText
            text="Request"
            position={{ x: 576, y: 320 }}
            fontSize={20}
            color={THEME.primary}
            delay={0}
          />
        )}
        {localFrame > 80 && (
          <Engine.ElasticText
            text="Response"
            position={{ x: 1344, y: 440 }}
            fontSize={20}
            color={THEME.accent}
            delay={0}
          />
        )}
      </AbsoluteFill>
    );
  }
  
  // SCENE 5: COMPARISON
  if (frame < scene5End) {
    const localFrame = frame - scene4End;
    
    return (
      <AbsoluteFill style={{ background: THEME.background }}>
        <Engine.ElasticText
          text="Without API vs With API"
          position={{ x: 960, y: 120 }}
          fontSize={48}
          color={THEME.primary}
          delay={0}
        />
        
        {/* Left Panel - FIXED: proper absolute positioning */}
        <Engine.ElasticText
          text="❌ WITHOUT API"
          position={{ x: 450, y: 250 }}
          fontSize={28}
          color="#ff4444"
          delay={20}
        />
        <Engine.StaggeredList
          items={["Manual integration", "Hard to maintain", "Brittle & slow"]}
          baseDelay={40}
          staggerFrames={25}
          position={{ x: 450, y: 320 }}
          spacing={55}
          textStyle={{ fontSize: 24 }}
        />
        
        {/* Right Panel - FIXED: proper absolute positioning */}
        <Engine.ElasticText
          text="✅ WITH API"
          position={{ x: 1470, y: 250 }}
          fontSize={28}
          color="#00ff88"
          delay={20}
        />
        <Engine.StaggeredList
          items={["Standard interface", "Easy to scale", "Flexible & robust"]}
          baseDelay={40}
          staggerFrames={25}
          position={{ x: 1470, y: 320 }}
          spacing={55}
          textStyle={{ fontSize: 24 }}
        />
      </AbsoluteFill>
    );
  }
  
  // SCENE 6: SUMMARY with StaggeredList
  const localFrame = frame - scene5End;
  
  return (
    <AbsoluteFill style={{ background: THEME.background }}>
      <Engine.ElasticText
        text="What We Learned"
        position={{ x: 960, y: 180 }}
        fontSize={56}
        color={THEME.primary}
        delay={0}
      />
      
      {/* FIXED: StaggeredList with proper Sequence timing */}
      <Engine.StaggeredList
        items={[
          "APIs enable software to talk to each other",
          "They act like intermediaries (like a waiter)",
          "APIs power the modern internet"
        ]}
        baseDelay={30}
        staggerFrames={30}
        position={{ x: 960, y: 400 }}
        textStyle={{ fontSize: 28 }}
      />
      
      <Engine.ElasticText
        text="That's it! 🎉"
        position={{ x: 960, y: 850 }}
        fontSize={36}
        color={THEME.accent}
        delay={120}
        springConfig={Engine.SPRING_CONFIG.gentle}
      />
    </AbsoluteFill>
  );
};

// Register
registerRoot(() => (
  <Composition
    id="APIDemoRefactored"
    component={APIVideoRefactored}
    durationInFrames={1080}
    fps={30}
    width={1920}
    height={1080}
  />
));
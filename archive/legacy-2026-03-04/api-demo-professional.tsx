import React from "react";
import { registerRoot, Composition, AbsoluteFill, useCurrentFrame } from "remotion";
import { Engine, Point, TYPOGRAPHY } from "./src/components/engine";

const THEME = {
  background: "#0a0a0a",
  text: "#ffffff",
  primary: "#00ff88",
  accent: "#ff00ff",
  secondary: "#3498db",
};

// ============================================
// PORTRAIT API DEMO - PROFESSIONAL GRADE (1080x1920)
// ============================================

const APIVideoProfessional: React.FC = () => {
  const frame = useCurrentFrame();
  
  // Scene timing
  const scene1End = 150;
  const scene2End = 360;
  const scene3End = 600;
  const scene4End = 780;
  const scene5End = 960;
  const scene6End = 1080;
  
  // SCENE 1: INTRO with GlowText
  if (frame < scene1End) {
    return (
      <Engine.PremiumBackground style="full">
        <Engine.GlowText
          text="What is an API?"
          position={{ x: 540, y: 800 }}
          fontSize={64}
          color={THEME.primary}
          delay={0}
          glowIntensity="medium"
          letterSpacing={TYPOGRAPHY.letterSpacing.tight}
        />
        <Engine.ElasticText
          text="A simple explanation"
          position={{ x: 540, y: 950 }}
          fontSize={28}
          color={THEME.text}
          delay={60}
          letterSpacing={TYPOGRAPHY.letterSpacing.normal}
          springConfig={Engine.SPRING_CONFIG.gentle}
        />
      </Engine.PremiumBackground>
    );
  }
  
  // SCENE 2: DEFINITION
  if (frame < scene2End) {
    return (
      <Engine.PremiumBackground style="full">
        <Engine.GlowText
          text="API"
          position={{ x: 540, y: 600 }}
          fontSize={56}
          color={THEME.primary}
          delay={10}
          letterSpacing={TYPOGRAPHY.letterSpacing.tight}
        />
        
        <Engine.SpringBox
          position={{ x: 540, y: 800 }}
          width={450}
          height={80}
          background="#1a1a2e"
          borderColor={THEME.primary}
          borderWidth={3}
          borderRadius={12}
          delay={40}
          autoScale={true}
        >
          <Engine.ElasticText
            text="Application Programming Interface"
            position={{ x: 225, y: 40 }}
            fontSize={22}
            color={THEME.text}
            delay={0}
            letterSpacing={TYPOGRAPHY.letterSpacing.normal}
          />
        </Engine.SpringBox>
      </Engine.PremiumBackground>
    );
  }
  
  // SCENE 3: RESTAURANT (VERTICAL LAYOUT)
  if (frame < scene3End) {
    const localFrame = frame - scene2End;
    
    const customerPos: Point = { x: 540, y: 500 };
    const waiterPos: Point = { x: 540, y: 900 };
    const kitchenPos: Point = { x: 540, y: 1300 };
    
    const showNodes = localFrame >= 0;
    const showLabels = localFrame >= 25;
    const showArrows = localFrame >= 60;
    
    return (
      <Engine.PremiumBackground style="full">
        <Engine.GlowText
          text="Think of it like a restaurant"
          position={{ x: 540, y: 200 }}
          fontSize={40}
          color={THEME.accent}
          delay={0}
          letterSpacing={TYPOGRAPHY.letterSpacing.tight}
        />
        
        {showNodes && (
          <>
            <Engine.SpringCircle
              position={customerPos}
              radius={40}
              color="#3498db"
              borderColor="#ffffff"
              delay={15}
            />
            <Engine.SpringCircle
              position={waiterPos}
              radius={40}
              color="#f39c12"
              borderColor="#ffffff"
              delay={30}
            />
            <Engine.SpringCircle
              position={kitchenPos}
              radius={40}
              color="#95a5a6"
              borderColor="#ffffff"
              delay={45}
            />
          </>
        )}
        
        {showLabels && (
          <>
            <Engine.ElasticText
              text="You"
              position={{ x: 540, y: 580 }}
              fontSize={22}
              color={THEME.text}
              delay={20}
              letterSpacing={TYPOGRAPHY.letterSpacing.normal}
            />
            <Engine.ElasticText
              text="API (Waiter)"
              position={{ x: 540, y: 980 }}
              fontSize={22}
              color={THEME.text}
              delay={35}
              letterSpacing={TYPOGRAPHY.letterSpacing.normal}
            />
            <Engine.ElasticText
              text="Server (Kitchen)"
              position={{ x: 540, y: 1380 }}
              fontSize={22}
              color={THEME.text}
              delay={50}
              letterSpacing={TYPOGRAPHY.letterSpacing.normal}
            />
          </>
        )}
        
        {showArrows && (
          <>
            <Engine.SmartConnector
              from={{ x: customerPos.x, y: customerPos.y + 50 }}
              to={{ x: waiterPos.x, y: waiterPos.y - 50 }}
              color={THEME.primary}
              startDelay={65}
              label="Order"
              labelPosition={0.4}
            />
            <Engine.SmartConnector
              from={{ x: waiterPos.x, y: waiterPos.y + 50 }}
              to={{ x: kitchenPos.x, y: kitchenPos.y - 50 }}
              color={THEME.primary}
              startDelay={90}
              label="Request"
              labelPosition={0.4}
            />
            <Engine.SmartConnector
              from={{ x: kitchenPos.x, y: kitchenPos.y - 50 }}
              to={{ x: waiterPos.x, y: waiterPos.y + 50 }}
              color={THEME.accent}
              startDelay={115}
              label="Response"
              labelPosition={0.4}
            />
            <Engine.SmartConnector
              from={{ x: waiterPos.x, y: waiterPos.y - 50 }}
              to={{ x: customerPos.x, y: customerPos.y + 50 }}
              color={THEME.accent}
              startDelay={140}
              label="Delivery"
              labelPosition={0.4}
            />
          </>
        )}
      </Engine.PremiumBackground>
    );
  }
  
  // SCENE 4: CODE EXAMPLE
  if (frame < scene4End) {
    const localFrame = frame - scene3End;
    
    return (
      <Engine.PremiumBackground style="full">
        <Engine.GlowText
          text="Real Example: Weather API"
          position={{ x: 540, y: 250 }}
          fontSize={36}
          color={THEME.primary}
          delay={0}
          letterSpacing={TYPOGRAPHY.letterSpacing.tight}
        />
        
        <Engine.SpringBox
          position={{ x: 540, y: 500 }}
          width={400}
          height={50}
          background="#1e1e1e"
          borderColor="#00ff88"
          borderWidth={2}
          borderRadius={6}
          delay={20}
          autoScale={true}
        >
          <div style={{ 
            fontFamily: TYPOGRAPHY.fontFamily, 
            fontSize: 18, 
            color: "#00ff88",
            letterSpacing: "-0.01em"
          }}>
            GET /weather?city=London
          </div>
        </Engine.SpringBox>
        
        <Engine.SmartConnector
          from={{ x: 540, y: 540 }}
          to={{ x: 540, y: 600 }}
          color={THEME.primary}
          startDelay={50}
          strokeWidth={2}
        />
        
        <Engine.SpringBox
          position={{ x: 540, y: 680 }}
          width={380}
          height={50}
          background="#1e1e1e"
          borderColor="#ff00ff"
          borderWidth={2}
          borderRadius={6}
          delay={70}
          autoScale={true}
        >
          <div style={{ 
            fontFamily: TYPOGRAPHY.fontFamily, 
            fontSize: 16, 
            color: "#ff00ff",
            letterSpacing: "-0.01em"
          }}>
            {'{ "temp": 22, "sunny" }'}
          </div>
        </Engine.SpringBox>
        
        {localFrame > 30 && (
          <Engine.ElasticText
            text="Request"
            position={{ x: 540, y: 420 }}
            fontSize={18}
            color={THEME.primary}
            delay={0}
          />
        )}
        {localFrame > 80 && (
          <Engine.ElasticText
            text="Response"
            position={{ x: 540, y: 760 }}
            fontSize={18}
            color={THEME.accent}
            delay={0}
          />
        )}
      </Engine.PremiumBackground>
    );
  }
  
  // SCENE 5: COMPARISON (Stacked vertically in portrait)
  if (frame < scene5End) {
    const localFrame = frame - scene4End;
    
    return (
      <Engine.PremiumBackground style="full">
        <Engine.GlowText
          text="Without API vs With API"
          position={{ x: 540, y: 200 }}
          fontSize={36}
          color={THEME.primary}
          delay={0}
          letterSpacing={TYPOGRAPHY.letterSpacing.tight}
        />
        
        <Engine.ElasticText
          text="❌ WITHOUT API"
          position={{ x: 540, y: 350 }}
          fontSize={24}
          color="#ff4444"
          delay={20}
          letterSpacing={TYPOGRAPHY.letterSpacing.tight}
        />
        <Engine.StaggeredList
          items={["Manual integration", "Hard to maintain", "Brittle & slow"]}
          baseDelay={40}
          staggerFrames={25}
          position={{ x: 540, y: 420 }}
          spacing={55}
          textStyle={{ fontSize: 20 }}
        />
        
        {localFrame > 80 && (
          <>
            <Engine.ElasticText
              text="✅ WITH API"
              position={{ x: 540, y: 850 }}
              fontSize={24}
              color="#00ff88"
              delay={0}
              letterSpacing={TYPOGRAPHY.letterSpacing.tight}
            />
            <Engine.StaggeredList
              items={["Standard interface", "Easy to scale", "Flexible & robust"]}
              baseDelay={10}
              staggerFrames={25}
              position={{ x: 540, y: 920 }}
              spacing={55}
              textStyle={{ fontSize: 20 }}
            />
          </>
        )}
      </Engine.PremiumBackground>
    );
  }
  
  // SCENE 6: SUMMARY with micro-animations
  return (
    <Engine.PremiumBackground style="full">
      <Engine.GlowText
        text="What We Learned"
        position={{ x: 540, y: 400 }}
        fontSize={44}
        color={THEME.primary}
        delay={0}
        letterSpacing={TYPOGRAPHY.letterSpacing.tight}
      />
      
      {/* StaggeredList now has impact micro-animation built-in */}
      <Engine.StaggeredList
        items={[
          "APIs enable software to talk to each other",
          "They act like intermediaries (like a waiter)",
          "APIs power the modern internet"
        ]}
        baseDelay={30}
        staggerFrames={35}
        position={{ x: 540, y: 600 }}
        spacing={80}
        textStyle={{ fontSize: 24 }}
      />
      
      <Engine.ElasticText
        text="That's it! 🎉"
        position={{ x: 540, y: 1400 }}
        fontSize={32}
        color={THEME.accent}
        delay={130}
        letterSpacing={TYPOGRAPHY.letterSpacing.normal}
        springConfig={Engine.SPRING_CONFIG.gentle}
      />
    </Engine.PremiumBackground>
  );
};

// Register with PORTRAIT dimensions - Professional Grade
registerRoot(() => (
  <Composition
    id="APIDemoProfessional"
    component={APIVideoProfessional}
    durationInFrames={1080}
    fps={30}
    width={1080}
    height={1920}
  />
));
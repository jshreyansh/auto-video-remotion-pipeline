/**
 * LinkedIn Style Profile Card - Single Scene Video
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, AbsoluteFill } from "remotion";

const ProfileCard = () => {
  const frame = useCurrentFrame();
  
  // Fade in animation
  const progress = Math.min(1, frame / 30);
  const opacity = progress;
  const scale = 0.8 + progress * 0.2;
  
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      {/* Background gradient */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: 400,
        background: "linear-gradient(180deg, #1a1a2e 0%, #0a0a0a 100%)",
      }} />
      
      {/* Content container */}
      <div style={{
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity,
        width: 600,
        background: "#fff",
        borderRadius: 16,
        overflow: "hidden",
        boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
      }}>
        {/* Profile banner */}
        <div style={{
          height: 120,
          background: "linear-gradient(90deg, #0077b5 0%, #00a0dc 100%)",
        }} />
        
        {/* Profile image */}
        <div style={{
          position: "absolute",
          top: 70,
          left: "50%",
          transform: "translateX(-50%)",
          width: 160,
          height: 160,
          borderRadius: "50%",
          border: "6px solid #fff",
          boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
          backgroundImage: "url(https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }} />
        
        {/* Content */}
        <div style={{ paddingTop: 100, paddingBottom: 40, paddingHorizontal: 30, textAlign: "center" }}>
          {/* Name */}
          <h1 style={{
            fontSize: 36,
            fontWeight: 700,
            color: "#1a1a1a",
            margin: 0,
            fontFamily: "-apple-system, system-ui, sans-serif",
          }}>
            Shreyansh Jaiswal
          </h1>
          
          {/* Title/Headline */}
          <p style={{
            fontSize: 20,
            color: "#666",
            margin: "12px 0 0 0",
            fontFamily: "-apple-system, system-ui, sans-serif",
          }}>
            Founder & Builder
          </p>
          
          {/* Location */}
          <p style={{
            fontSize: 16,
            color: "#999",
            margin: "8px 0 0 0",
            fontFamily: "-apple-system, system-ui, sans-serif",
          }}>
            India
          </p>
          
          {/* CTA Button */}
          <div style={{
            marginTop: 24,
            paddingVertical: 12,
            paddingHorizontal: 24,
            background: "#0077b5",
            borderRadius: 30,
            display: "inline-block",
          }}>
            <span style={{
              color: "#fff",
              fontSize: 18,
              fontWeight: 600,
              fontFamily: "-apple-system, system-ui, sans-serif",
            }}>
              Connect
            </span>
          </div>
          
          {/* Social proof */}
          <div style={{
            marginTop: 24,
            display: "flex",
            justifyContent: "center",
            gap: 40,
          }}>
            <div style={{ textAlign: "center" }}>
              <span style={{ fontSize: 24, fontWeight: 700, color: "#1a1a1a" }}>312</span>
              <span style={{ fontSize: 14, color: "#666", display: "block" }}>Connections</span>
            </div>
            <div style={{ textAlign: "center" }}>
              <span style={{ fontSize: 24, fontWeight: 700, color: "#1a1a1a" }}>1.2K</span>
              <span style={{ fontSize: 14, color: "#666", display: "block" }}>Followers</span>
            </div>
          </div>
        </div>
      </div>
      
      {/* LinkedIn-style bottom bar */}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: 60,
        background: "rgba(0,0,0,0.8)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}>
        <span style={{ color: "#fff", fontSize: 16, fontWeight: 500 }}>
          Open to work
        </span>
      </div>
    </AbsoluteFill>
  );
};

export const ProfileCardComposition = () => (
  <Composition
    id="ProfileCard"
    durationInFrames={120}
    fps={30}
    width={1080}
    height={1920}
    component={ProfileCard}
  />
);

registerRoot(ProfileCardComposition);
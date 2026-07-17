/**
 * ContentForge — How the DB Pool Queue Works in Production
 * - 1080x1920 Portrait
 * - Synced voiceover + burned-in subtitles
 * - Pexels images (no AI gen needed)
 * - macOS say TTS (no Cartesia)
 *
 * v3.7 — Enhanced explainer template
 */

import React from "react";
import { registerRoot, Composition, useCurrentFrame, interpolate, AbsoluteFill } from "remotion";

// ============================================
// SLIDE DATA — Patched by make_db_pool.sh
// ============================================

const SLIDE_FRAMES = [276, 279, 254, 256, 207, 248, 222];
const TOTAL_FRAMES = SLIDE_FRAMES.reduce((a, b) => a + b, 0);

const VOICEOVER = [
  "Every database call in a production system needs a connection. Opening one from scratch takes time, memory, and tears down the TCP handshake each time.",
  "Without a connection pool, every single request opens a fresh connection and closes it after. At just a few hundred requests per second, your database chokes.",
  "A connection pool keeps a set of persistent connections alive, ready to be borrowed. Your app grabs one, runs the query, and returns it to the pool.",
  "When all connections are in use, new requests enter a queue. Tools like PgBouncer, HikariCP, and Prisma handle this wait internally.",
  "A queue without limits becomes a slow poison. Connection timeout settings ensure a stuck request doesn't hold the line forever.",
  "Pool size is a tuning game. Too small creates long queues. Too large overloads the database. The golden rule is to measure, not guess.",
  "In production, monitor pool wait times, connection churn, and queue depth. That's how you keep your system fast under load.",
];

const SLIDE_IMAGES = [
  "https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940",
  "https://images.pexels.com/photos/373543/pexels-photo-373543.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940",
  "https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940",
  "https://images.pexels.com/photos/238118/pexels-photo-238118.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940",
  "https://images.pexels.com/photos/4508751/pexels-photo-4508751.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940",
  "https://images.pexels.com/photos/2764978/pexels-photo-2764978.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940",
  "https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=1300&w=940",
];

// Colors — one per slide
const SLIDE_COLORS = [
  "#00BFFF",   // Deep Sky Blue — connection
  "#FF6B35",   // Orange Red — problem
  "#00E676",   // Green — pool healthy
  "#FFD700",   // Gold — queue
  "#FF3D00",   // Red — timeout
  "#7C4DFF",   // Purple — tuning
  "#00BCD4",   // Cyan — monitor
];

const SLIDE_TITLES = [
  "DATABASE CONNECTION POOL",
  "THE CONNECTION PROBLEM",
  "THE POOL IN ACTION",
  "THE QUEUE",
  "TIMEOUT & BACKPRESSURE",
  "TUNING FOR PRODUCTION",
  "MONITOR & REPEAT",
];

// Combined for TTS
const FULL_SCRIPT = VOICEOVER.join(" ");

// ============================================
// BACKGROUND COMPONENT
// ============================================

const BackgroundImage = ({ imageUrl, brightness = 0.35 }) => {
  const frame = useCurrentFrame();
  const scale = 1 + (frame / TOTAL_FRAMES) * 0.04;

  return (
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, overflow: "hidden" }}>
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: `url(${imageUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center center",
        transform: `scale(${scale})`,
        filter: `brightness(${brightness})`,
      }} />
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
        background: "linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.2) 35%, rgba(0,0,0,0.2) 65%, rgba(0,0,0,0.7) 100%)",
      }} />
    </div>
  );
};

// ============================================
// MAIN COMPONENT
// ============================================

const DbPoolQueueVideo = () => {
  const frame = useCurrentFrame();

  // Calculate current slide
  let frameOffset = 0;
  let currentSlideIndex = 0;
  for (let i = 0; i < SLIDE_FRAMES.length; i++) {
    if (frame < frameOffset + SLIDE_FRAMES[i]) {
      currentSlideIndex = i;
      break;
    }
    frameOffset += SLIDE_FRAMES[i];
  }

  const currentSlideIdx = currentSlideIndex;
  const slideLocalFrame = frame - frameOffset;
  const slideDuration = SLIDE_FRAMES[currentSlideIdx];
  const color = SLIDE_COLORS[currentSlideIdx];

  // Animations
  const titleOpacity = Math.min(1, slideLocalFrame / 15);
  const subOpacity = Math.min(1, (slideLocalFrame - 5) / 15);
  const subOut = Math.max(0, 1 - (slideLocalFrame - (slideDuration - 12)) / 12);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
      {/* Slide counter */}
      <div style={{
        position: "absolute", top: 30, right: 60,
        fontSize: 24, color: "rgba(255,255,255,0.6)",
        zIndex: 50, fontFamily: "Arial",
      }}>
        {currentSlideIdx + 1}/{SLIDE_TITLES.length}
      </div>

      {/* Background */}
      <BackgroundImage imageUrl={SLIDE_IMAGES[currentSlideIdx]} brightness={0.35} />

      {/* Title */}
      <div style={{
        position: "absolute", top: 180,
        left: "50%", transform: "translateX(-50%)",
        width: 920, textAlign: "center", zIndex: 10,
      }}>
        <h1 style={{
          color,
          fontSize: 54,
          fontWeight: "bold",
          fontFamily: "Arial, sans-serif",
          margin: 0,
          lineHeight: 1.15,
          opacity: titleOpacity,
          textShadow: `0 0 30px ${color}40, 0 3px 15px rgba(0,0,0,0.9)`,
        }}>
          {SLIDE_TITLES[currentSlideIdx]}
        </h1>
      </div>

      {/* Subtitle — burns in with voice */}
      <div style={{
        position: "absolute", bottom: 130,
        left: "50%", transform: "translateX(-50%)",
        width: 860, textAlign: "center", zIndex: 10,
      }}>
        <p style={{
          color: "#fff",
          fontSize: 28,
          lineHeight: 1.35,
          opacity: subOpacity * subOut,
          textShadow: "0 2px 12px rgba(0,0,0,0.9)",
          background: "rgba(0,0,0,0.55)",
          padding: "18px 35px",
          borderRadius: 18,
          fontFamily: "Arial, sans-serif",
        }}>
          {VOICEOVER[currentSlideIdx]}
        </p>
      </div>

      {/* Progress bar */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 30 }}>
        <div style={{
          height: 10,
          background: "rgba(255,255,255,0.15)",
          borderRadius: 5,
          overflow: "hidden",
        }}>
          <div style={{
            width: `${(frame / TOTAL_FRAMES) * 100}%`,
            height: "100%",
            background: `linear-gradient(90deg, ${color}, ${color}CC)`,
            boxShadow: `0 0 15px ${color}`,
            borderRadius: 5,
          }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ============================================
// EXPORT
// ============================================

export const DbPoolQueueComposition = () => (
  <Composition
    id="DbPoolQueue"
    durationInFrames={TOTAL_FRAMES}
    fps={30}
    width={1080}
    height={1920}
    component={DbPoolQueueVideo}
  />
);

registerRoot(DbPoolQueueComposition);

console.log("VOICEOVER_SCRIPT:", FULL_SCRIPT);

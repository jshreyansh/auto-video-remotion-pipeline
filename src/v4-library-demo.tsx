/**
 * ContentForge v4 — Component Library Demo
 *
 * Showcases every component from the new v4 library.
 * 1080×1920 PORTRAIT — all positions calibrated accordingly.
 */

import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { Engine } from "./components/engine";

const SLIDE_DURATION = 150; // 5 seconds per slide @ 30fps

// Portrait constants
const CX = 540; // center X
const CY = 960; // center Y

// ============================================
// SLIDE 0: IntroCard
// ============================================
const SlideIntro: React.FC = () => (
  <Engine.IntroCard
    title="ContentForge v4"
    subtitle="Component Library Demo"
    duration={SLIDE_DURATION}
  />
);

// ============================================
// SLIDE 1: HookSlide
// ============================================
const SlideHook: React.FC = () => (
  <Engine.HookSlide
    hook="What if every video was built from reusable visual primitives?"
    context="First-principles thinking for video creation"
    duration={SLIDE_DURATION}
  />
);

// ============================================
// SLIDE 2: Pool — 8 connection slots (4×2 grid)
// ============================================
const SlidePool: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Engine.Pool
      poolSize={8}
      activeCount={5}
      label="Connection Pool"
      position={{ x: CX, y: CY }}
      color="#00ff88"
      startDelay={10}
    />
  </AbsoluteFill>
);

// ============================================
// SLIDE 3: Queue — async task queue
// ============================================
const SlideQueue: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
      <Engine.Queue
        items={[
          { id: "r1", label: "Fetch User Profile", status: "done" },
          { id: "r2", label: "Process Payment", status: "done" },
          { id: "r3", label: "Send Email", status: "processing" },
          { id: "r4", label: "Generate Report" },
          { id: "r5", label: "Backup Database" },
          { id: "r6", label: "Cache Invalidation" },
          { id: "r7", label: "Webhook Delivery" },
        ]}
        maxVisible={6}
        label="Async Task Queue"
        position={{ x: CX, y: CY - 100 }}
        color="#3498db"
        startDelay={10}
      />
    </AbsoluteFill>
);

// ============================================
// SLIDE 4: LoadBalancer
// ============================================
const SlideLoadBalancer: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <Engine.LoadBalancer
      backendCount={4}
      algorithm="Round Robin"
      label="Traffic Distributor"
      position={{ x: CX, y: CY - 80 }}
      color="#9b59b6"
      startDelay={10}
    />
  </AbsoluteFill>
);

// ============================================
// SLIDE 5: Database + Cache side by side
// ============================================
const SlideDatabase: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    {/* Wrapper to centre items vertically */}
    <div style={{
      position: "absolute", left: 0, right: 0, top: 0, bottom: 0,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
    }}>
      <div style={{ display: "flex", gap: 100 }}>
        <Engine.Database
          label="PostgreSQL"
          status="active"
          readOps={142}
          writeOps={37}
          position={{ x: 330, y: 820 }}
          color="#3498db"
        />
        <Engine.Cache
          label="Redis Cache"
          hitRate={94}
          capacity="1 GB"
          position={{ x: 750, y: 820 }}
          color="#e74c3c"
        />
      </div>
      <div style={{ marginTop: 100, width: "100%" }}>
        <Engine.AttributionBar
          text="Database with cache layer — 94% hit rate"
          icon="📊"
          position="bottom"
        />
      </div>
    </div>
  </AbsoluteFill>
);

// ============================================
// SLIDE 6: Gauge + ProgressBars
// ============================================
const SlideGauge: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <div style={{
      position: "absolute", left: 0, right: 0, top: 0, bottom: 0,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
    }}>
      <div style={{ display: "flex", gap: 40, alignItems: "flex-start" }}>
        <Engine.Gauge
          value={72}
          label="CPU Utilisation"
          position={{ x: 320, y: 720 }}
          size={240}
        />
        <div style={{ marginTop: 60 }}>
          <Engine.ProgressBar
            progress={87}
            label="Memory Usage"
            width={360}
            color="#f39c12"
            position={{ x: 380, y: 680 }}
          />
          <Engine.ProgressBar
            progress={34}
            label="Disk I/O"
            width={360}
            color="#00ff88"
            position={{ x: 380, y: 780 }}
          />
          <Engine.ProgressBar
            progress={92}
            label="Connection Util."
            width={360}
            color="#e74c3c"
            position={{ x: 380, y: 880 }}
          />
        </div>
      </div>
    </div>
  </AbsoluteFill>
);

// ============================================
// SLIDE 7: Counter + StackChart
// ============================================
const SlideCounter: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <div style={{
      position: "absolute", left: 0, right: 0, top: 0, bottom: 0,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
    }}>
      <div style={{ display: "flex", gap: 60 }}>
        <Engine.Counter
          to={1428}
          suffix=" req/s"
          prefix="~"
          label="Peak Throughput"
          position={{ x: 370, y: 520 }}
          fontSize={64}
          color="#00ff88"
        />
        <Engine.Counter
          to={99.97}
          suffix="%"
          decimals={2}
          label="Uptime"
          position={{ x: 710, y: 520 }}
          fontSize={64}
          color="#3498db"
        />
      </div>
      <div style={{ marginTop: 100 }}>
        <Engine.StackChart
          layers={[
            { label: "Application", value: 45, color: "#00ff88" },
            { label: "Database", value: 30, color: "#3498db" },
            { label: "Cache", value: 15, color: "#e74c3c" },
            { label: "Queue", value: 10, color: "#f39c12" },
          ]}
          title="Resource Distribution"
          position={{ x: CX, y: 1100 }}
          width={600}
          height={50}
        />
      </div>
    </div>
  </AbsoluteFill>
);

// ============================================
// SLIDE 8: SystemBox with internals
// ============================================
const SlideSystemBox: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = Math.max(0, Math.min(1, (frame - 20) / 30));
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Engine.SystemBox
        title="Web Application Stack"
        subtitle="Horizontal scaling architecture"
        position={{ x: CX, y: CY }}
        width={700}
        height={400}
        color="#00ff88"
        borderStyle="solid"
      >
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          padding: 20,
          opacity: progress,
        }}>
          <div style={{ fontSize: 32, color: "#00ff88" }}>🌐 → 🔄 → 🖥️</div>
          <div style={{ fontSize: 16, color: "rgba(255,255,255,0.6)" }}>
            Client → API Gateway → Servers
          </div>
        </div>
      </Engine.SystemBox>
    </AbsoluteFill>
  );
};

// ============================================
// SLIDE 9: SectionDivider
// ============================================
const SlideSection: React.FC = () => (
  <Engine.SectionDivider
    title="Summary & Key Takeaways"
    sectionNumber={3}
    duration={SLIDE_DURATION}
  />
);

// ============================================
// SLIDE 10: OutroCard
// ============================================
const SlideOutro: React.FC = () => (
  <Engine.OutroCard
    takeaway="Visual primitives make video creation scalable."
    subtitle="Build once, compose infinitely"
    cta="Star the repo · Share your creations"
    duration={SLIDE_DURATION}
  />
);

// ============================================
// SLIDE REGISTRY
// ============================================

const SLIDE_COMPONENTS = [
  SlideIntro,       // 0
  SlideHook,        // 1
  SlidePool,        // 2
  SlideQueue,       // 3
  SlideLoadBalancer, // 4
  SlideDatabase,    // 5
  SlideGauge,       // 6
  SlideCounter,     // 7
  SlideSystemBox,   // 8
  SlideSection,     // 9
  SlideOutro,       // 10
];

const TOTAL_DURATION = SLIDE_COMPONENTS.length * SLIDE_DURATION;

export const V4LibraryDemo: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      {SLIDE_COMPONENTS.map((Slide, index) => {
        const startFrame = index * SLIDE_DURATION;
        if (frame < startFrame || frame >= startFrame + SLIDE_DURATION) return null;
        return (
          <Sequence key={index} from={startFrame} durationInFrames={SLIDE_DURATION}>
            <Slide />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};

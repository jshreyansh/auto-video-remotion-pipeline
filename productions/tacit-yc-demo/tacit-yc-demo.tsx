/**
 * Tacit — YC W27 demo video (~2:00, 1920x1080, 30fps).
 *
 * Picture: real screen captures of the Tacit dev app (public/yc/*.mp4),
 * recorded over CDP with the cursor drawn from the driver's log. Every
 * agent action in them is a real run (Claude Code + Codex on the Brewline
 * demo page). Sped-up shots carry a visible speed label.
 * Voice: Cartesia sonic-2, voiced on a Tacit workdesk by a Claude agent
 * running voice.sh; rendered there too (render.sh). No music.
 */
import React from "react";
import {
  AbsoluteFill,
  Audio,
  Composition,
  Easing,
  Img,
  Video,
  Sequence,
  interpolate,
  registerRoot,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { VOT } from "./vo-timing";

const FPS = 30;
const W = 1920;
const H = 1080;
const SRC_W = 2560; // capture size in device px
const SRC_H = 1606;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.45, 0, 0.2, 1);
const s = (sec: number) => Math.round(sec * FPS);

const FONT = '"Inter", "SF Pro Display", -apple-system, "Helvetica Neue", sans-serif';
const MONO = '"Geist Mono", "SF Mono", ui-monospace, Menlo, monospace';
const BG = "#0d0d10";
const ACCENT = "#e07a4a";

// ---- Shots ------------------------------------------------------------------
// Framing is static (a === b): no slow push-ins. Regions are wide enough to
// show the whole component and its surroundings.
type Region = [number, number, number]; // x, y, width in source px (16:9)
type Shot = {
  at: number; // output start (s)
  dur: number; // output duration (s)
  src: string;
  from: number; // source start (s)
  speed?: number;
  a: Region;
  b?: Region; // defaults to a (static)
  label?: string;
  /** Crossfade frames into this shot (default XF); 0 = hard cut. */
  xf?: number;
  /** Source size in px when not the 2560×1606 captures (the new takes are 1920×1204). */
  sw?: number;
  sh?: number;
  /** Soften an unrelated area (source px x, y, w, h): earlier chat history. */
  soften?: [number, number, number, number];
};

const M1 = { src: "m1.mp4", sw: 1920, sh: 1204 } as const;
const B1 = { src: "b1.mp4", sw: 1920, sh: 1204 } as const;
const W2 = { src: "w2.mp4", sw: 1920, sh: 1204 } as const;
const G1 = { src: "g1.mp4", sw: 1920, sh: 1204 } as const;
const G2 = { src: "g2.mp4", sw: 1920, sh: 1204 } as const;
// The made-on-Tacit shot: the workdesk where agents voiced and rendered this video.
const MK = { src: "mk.mp4", sw: 1920, sh: 1204 } as const;
const WIRE: Region = [300, 120, 1500];
const GRID: Region = [40, 60, 1840];

// v6: every beat hangs off the narration. Each voice line's word timestamps
// (Cartesia, pauses tightened) place its cuts, so a shot changes on the word
// that names it.
const norm = (w: string) => w.toLowerCase().replace(/[^a-z0-9'-]/g, "");
/** Start (s, within its line) of the nth word in a voice line that equals `word`. */
function wt(line: string, word: string, nth = 1): number {
  let n = 0;
  for (const [w, st] of VOT[line].words) if (norm(w) === norm(word) && ++n === nth) return st;
  throw new Error(`no word "${word}" #${nth} in line ${line}`);
}
const dur = (line: string) => VOT[line].dur;

type Seg = Omit<Shot, "at" | "dur">;
const SHOTS: Shot[] = [];
/** Lays shots end to end between the given boundaries (boundaries.length === segs.length + 1). */
function lay(bounds: number[], segs: Seg[]) {
  segs.forEach((sg, i) => SHOTS.push({ ...sg, at: bounds[i], dur: bounds[i + 1] - bounds[i] }));
}
const VO_AT: Record<string, number> = {};
const CUE: Record<string, number> = {};
const MARK: Record<string, number> = {};

// Hook
VO_AT["01c"] = 0.3;
const HOOK_END = VO_AT["01c"] + dur("01c") + 0.35;
const at = (line: string, word: string, nth = 1) => VO_AT[line] + wt(line, word, nth);

// Board
let S = HOOK_END - 0.3;
MARK.board = S;
VO_AT["02b"] = S + 0.3;
let E = VO_AT["02b"] + dur("02b") + 0.35;
lay([S, S + 2.2, S + 4.4, E], [
  { ...B1, from: 3.0, a: [0, 0, 1920] },
  { ...B1, from: 11.0, speed: 2, a: [0, 0, 1920], label: "2× speed" },
  { ...B1, from: 29.2, speed: 1.6, a: [60, 150, 1800], xf: 4, label: "1.6× speed" },
]);

// Wiring: drag, the panel ("the wire tells you"), a purpose ("Give it"), read only ("make it")
S = E; MARK.wire = S;
VO_AT["10"] = S + 0.3;
E = VO_AT["10"] + dur("10") + 0.4;
lay([S, at("10", "and") - 0.1, at("10", "Give") - 0.1, at("10", "make") - 0.25, E], [
  { ...W2, from: 50.4, a: WIRE },
  { ...W2, from: 65.2, a: WIRE, xf: 4 },
  { ...W2, from: 70.6, speed: 2, a: WIRE, xf: 4, label: "2× speed" },
  { ...W2, from: 75.6, a: WIRE, xf: 4 },
]);

// Grid: the switch, every section, then a card opens on each of "an agent's report", "the live page", "a task's steps"
S = E; MARK.grid = S;
VO_AT["11"] = S + 0.3;
{
  const b1 = at("11", "every") - 0.15;
  const b2 = at("11", "Open") - 0.1; // agent card: opens 0.5s into its clip
  const b3 = at("11", "live") - 0.55; // page: opens 0.5s in
  const b4 = Math.max(b3 + 1.6, at("11", "task's") - 0.45); // task: opens 0.4s in
  E = Math.max(b4 + 1.9, VO_AT["11"] + dur("11") + 0.35);
  const g2From = 3.8 + 2 * (b1 - S);
  lay([S, b1, b2, b3, b4, E], [
    { ...G1, from: 3.8, speed: 2, a: GRID, label: "2× speed" },
    { ...G1, from: g2From, speed: 6, a: GRID, label: "6× speed" },
    { ...G1, from: 25.9, a: GRID, xf: 4 },
    { ...G2, from: 5.0, a: GRID, xf: 4 },
    { ...G1, from: 49.6, a: GRID, xf: 4 },
  ]);
}

// Manager: the goal typed in, then it starts the workers ("and it starts")
S = E; MARK.mgr = S;
VO_AT["03"] = S + 0.3;
E = VO_AT["03"] + dur("03") + 0.3;
lay([S, at("03", "starts") - 0.35, E], [
  { src: "final1.mp4", from: 82.6, speed: 1.75, a: [0, 600, 1700], soften: [150, 200, 720, 1050], label: "1.75× speed" },
  { src: "final1.mp4", from: 128.6, a: [0, 100, 2000] },
]);

// Needs you: the click lands on "One click"; the answer goes into the worker on "your answer"
S = E; MARK.needs = S;
VO_AT["04"] = S + 0.3;
CUE.click1 = at("04", "One") + 0.15;
E = Math.max(VO_AT["04"] + dur("04") + 0.3, at("04", "answer") - 0.2 + 2.0);
lay([S, at("04", "answer") - 0.25, E], [
  { src: "final1.mp4", from: 152.1 - (CUE.click1 - S), a: [0, 420, 2000], label: "Needs you" },
  { src: "c4.mp4", from: 3.4, a: [0, 200, 2000] },
]);

// Workers run; the page updates beside them ("the page"), FAQ opens
S = E; MARK.workers = S;
VO_AT["05"] = S + 0.2;
{
  const b1 = at("05", "page") - 0.25;
  E = Math.max(b1 + 3.6 + 1.4, VO_AT["05"] + dur("05") + 0.4);
  lay([S, b1, b1 + 3.6, E], [
    { src: "final1.mp4", from: 171.5, speed: 6, a: [100, 120, 2360], label: "6× speed" },
    { src: "c2.mp4", from: 61.2, speed: 2, a: [585, 190, 1660], label: "2× speed", xf: 0 },
    { src: "c2.mp4", from: 83.8, a: [585, 190, 1660] },
  ]);
}

// Memory: the run as one record ("Every run is recorded"), then the notes it learned ("curates")
S = E; MARK.memory = S;
VO_AT["07"] = S + 0.3;
E = VO_AT["07"] + dur("07") + 0.1;
lay([S, at("07", "and", 2) - 0.2, E], [
  { src: "c2.mp4", from: 113.0, a: [0, 60, 2200] },
  { src: "c2.mp4", from: 109.0, a: [0, 100, 2200] },
]);

// Later: swap to Codex (the pick lands on "Codex"), it reads the journal, the ask, "Regular", the banner
S = E; MARK.swap = S;
VO_AT["09"] = Math.max(S + 0.3, S + 2.65 - wt("09", "Codex"));
CUE.click2 = S + 2.65;
{
  const bReg = at("09", "already") - 0.35;
  E = Math.max(at("09", "Regular") + 1.1, bReg + 2.4) + 2.8;
  lay([S, at("09", "reads") - 0.2, at("09", "when") - 0.2, bReg, E - 2.8, E], [
    { ...M1, from: 25.6, speed: 2, a: [0, 0, 1700], label: "2× speed" },
    { ...M1, from: 34.0, speed: 6, a: [0, 0, 1500], label: "6× speed" },
    { ...M1, from: 81.0, speed: 3, a: [0, 480, 1280], label: "3× speed" },
    { ...M1, from: 89.5, a: [0, 0, 1500] },
    { ...M1, from: 432.0, a: [400, 150, 1300], label: "6 min later" },
  ]);
}

// Vision (every tool a node) and the workdesk idea, one motion graphic
S = E; MARK.vision = S;
VO_AT["12"] = S + 0.3;
VO_AT["14"] = VO_AT["12"] + dur("12") + 0.5;
E = VO_AT["14"] + dur("14") + 0.6;
const V = (line: string, word: string, nth = 1) => at(line, word, nth) - MARK.vision; // cue within the beat
const VC = {
  today: V("12", "agents") - 0.2, agents: V("12", "agents"), terminals: V("12", "terminals"), browsers: V("12", "browsers"),
  next: V("12", "Next"), computers: V("12", "computers"), llms: V("12", "LLMs"), gpus: V("12", "GPUs"),
  db: V("12", "databases"), phones: V("12", "phones"), design: V("12", "design"), any: V("12", "Any"), wires: V("12", "becomes"),
  idea: V("14", "That's"), team: V("14", "they"), desk: V("14", "everything"), lost: V("14", "nothing"),
};

// Made on Tacit: the workdesk that voiced and rendered this video
S = E; MARK.made = S;
VO_AT["13"] = S + 0.3;
E = VO_AT["13"] + dur("13") + 0.45;
lay([S, E], [{ ...MK, from: 164.0, a: [20, 50, 1880], label: "Made on Tacit" }]);

// End card
MARK.end = E;
VO_AT["08c"] = E + 0.4;
const END_AT = MARK.end;
export const TOTAL = s(VO_AT["08c"] + dur("08c") + 0.9);
const EC = { tagline: at("08c", "The") - END_AT, tagline2: at("08c", "who") - END_AT, url: at("08c", "Free") - END_AT };

// ---- Voiceover: Cartesia "Daniel", voiced on a Tacit workdesk by a Claude agent (voice.sh) ----
const VO = [
  { file: "01c.wav", lines: ["You work across agents like Claude Code, Codex, Hermes and OpenClaw,", "across browsers, and a dozen other tools.", "But none of them can talk to each other.", "None knows what the others are doing, and none can work together."] },
  { file: "02b.wav", lines: ["Tacit puts all of them on one workdesk:", "every agent, terminal and browser, side by side."] },
  { file: "10.wav", lines: ["Wire any agent to any node.", "Drag a connection, and the wire tells you what it allows.", "Give it a purpose, or make it read only."] },
  { file: "11.wav", lines: ["Switch to grid, and the whole workdesk lines up:", "every agent, browser, task and note.", "Open any card for the full view:", "an agent's report, the live page, a task's steps."] },
  { file: "03.wav", lines: ["You don't drive each one. You tell the Manager what you want,", "and it starts the workers: Claude on the pricing section,", "and Codex on the FAQ, in its own git worktree."] },
  { file: "04.wav", lines: ["When a decision is yours, it asks.", "One click, and your answer goes straight into that worker's terminal."] },
  { file: "05.wav", lines: ["The agents write the code, the Manager merges both branches,", "and the page updates in the browser right beside them."] },
  { file: "07.wav", lines: ["And Tacit remembers. Every run is recorded on your machine,", "and Tacit curates how you worked into skills and workflows,", "so the next run starts from how you did it last time."] },
  { file: "09.wav", lines: ["Later, swap the Manager for Codex.", "It reads what the last one learned, so when you ask for a banner", "for your most popular plan, it already knows: Regular."] },
  { file: "12.wav", lines: ["We started with agents, terminals and browsers.", "Next come computers, LLMs, GPUs, databases, phones,", "and design tools like Figma and Blender.", "Any app you use on a computer becomes a node on the workdesk."] },
  { file: "14.wav", lines: [] },
  { file: "13.wav", lines: ["Every shot you just saw is a live Tacit workdesk.", "Even this video was voiced and rendered by agents on one."] },
  { file: "08c.wav", lines: [] },
].map((v) => {
  const id = v.file.replace(".wav", "");
  return { ...v, id, at: VO_AT[id], dur: dur(id) };
});

// ---- Pieces ------------------------------------------------------------------
const Backdrop: React.FC = () => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(1200px 700px at 15% 0%, rgba(190,105,60,0.16), transparent 60%), radial-gradient(1100px 700px at 100% 100%, rgba(70,95,160,0.16), transparent 60%), ${BG}`,
    }}
  />
);

const Chip: React.FC<{ text: string; opacity: number }> = ({ text, opacity }) => (
  <div
    style={{
      position: "absolute",
      top: 36,
      right: 40,
      padding: "8px 16px",
      borderRadius: 999,
      background: "rgba(13,13,16,0.72)",
      border: "1px solid rgba(255,255,255,0.14)",
      color: "rgba(255,255,255,0.9)",
      fontFamily: MONO,
      fontSize: 22,
      letterSpacing: 0.3,
      opacity,
      backdropFilter: "blur(8px)",
    }}
  >
    {text}
  </div>
);

const XF = 8; // crossfade frames: each shot starts XF frames early, over the previous one

const ShotView: React.FC<{ shot: Shot }> = ({ shot }) => {
  const frame = useCurrentFrame();
  const xf = shot.xf ?? XF;
  const sw = shot.sw ?? SRC_W;
  const sh = shot.sh ?? SRC_H;
  const n = s(shot.dur) + xf;
  const t = ease(Math.min(1, Math.max(0, frame / Math.max(1, n - 1))));
  const [ax, ay, aw] = shot.a;
  const [bx, by, bw] = shot.b ?? shot.a;
  const x = ax + (bx - ax) * t;
  const y = ay + (by - ay) * t;
  const w = aw + (bw - aw) * t;
  const k = W / w;
  const fade = xf ? interpolate(frame, [0, xf], [0, 1], clamp) : 1;
  const chip = shot.label ? interpolate(frame, [4, 12, n - 10, n - 2], [0, 1, 1, 0], clamp) : 0;
  return (
    <AbsoluteFill style={{ opacity: fade, overflow: "hidden", background: BG }}>
      <div
        style={{
          position: "absolute",
          width: sw,
          height: sh,
          transformOrigin: "0 0",
          transform: `scale(${k}) translate(${-x}px, ${-y}px)`,
        }}
      >
        <Video
          src={staticFile(`yc/${shot.src}`)}
          startFrom={Math.max(0, s(shot.from) - Math.round(xf * (shot.speed ?? 1)))}
          playbackRate={shot.speed ?? 1}
          muted
          style={{ width: sw, height: sh }}
        />
        {shot.soften ? (
          <div
            style={{
              position: "absolute",
              left: shot.soften[0],
              top: shot.soften[1],
              width: shot.soften[2],
              height: shot.soften[3],
              backdropFilter: "blur(18px)",
              background: "rgba(24,22,21,0.55)",
              borderRadius: 12,
            }}
          />
        ) : null}
      </div>
      {shot.label ? <Chip text={shot.label} opacity={chip} /> : null}
    </AbsoluteFill>
  );
};

const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  for (const v of VO) {
    if (!v.lines.length || t < v.at - 0.05 || t > v.at + v.dur + 0.25) continue;
    // Each caption line spans its own words: from its first word to the next line's first word.
    const words = VOT[v.id].words;
    let wi = 0;
    for (let li = 0; li < v.lines.length; li++) {
      const line = v.lines[li];
      const count = line.split(/\s+/).filter(Boolean).length;
      const start = v.at + words[wi][1] - 0.05;
      const end = li === v.lines.length - 1 ? v.at + v.dur + 0.25 : v.at + words[wi + count][1] - 0.05;
      wi += count;
      if (t >= start && t < end) {
        const local = (t - start) * FPS;
        const o = interpolate(local, [0, 5], [0, 1], clamp);
        return (
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 54, display: "flex", justifyContent: "center", opacity: o }}>
            <div
              style={{
                maxWidth: 1500,
                padding: "12px 26px",
                borderRadius: 14,
                background: "rgba(10,10,12,0.78)",
                color: "#fff",
                fontFamily: FONT,
                fontSize: 36,
                lineHeight: 1.3,
                fontWeight: 500,
                textAlign: "center",
                letterSpacing: -0.2,
                boxShadow: "0 8px 30px rgba(0,0,0,0.35)",
              }}
            >
              {line}
            </div>
          </div>
        );
      }
    }
  }
  return null;
};

// ---- Hook: three separate windows that don't know each other ---------------
const Win: React.FC<{ src: string; title: string; x: number; y: number; w: number; rot: number; delay: number; collapse: number }> = ({ src, title, x, y, w, rot, delay, collapse }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const inn = spring({ frame: frame - delay, fps, config: { damping: 18, stiffness: 120 } });
  const drift = Math.sin((frame + delay * 3) / 40) * 6;
  // collapse 0..1: fly toward center and shrink
  const cx = W / 2 - w / 2;
  const cy = H / 2 - (w * 0.62) / 2;
  const px = x + (cx - x) * collapse;
  const py = y + drift + (cy - y) * collapse;
  const sc = (0.92 + 0.08 * inn) * (1 - 0.55 * collapse);
  return (
    <div
      style={{
        position: "absolute",
        left: px,
        top: py,
        width: w,
        transform: `rotate(${rot * (1 - collapse)}deg) scale(${sc})`,
        opacity: inn * (1 - collapse * 0.9),
        borderRadius: 14,
        overflow: "hidden",
        boxShadow: "0 30px 80px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.08)",
        background: "#1c1c1f",
      }}
    >
      <div style={{ height: 40, display: "flex", alignItems: "center", padding: "0 14px", gap: 8, background: "#2a2a2e" }}>
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
          <div key={c} style={{ width: 13, height: 13, borderRadius: 7, background: c }} />
        ))}
        <div style={{ flex: 1, textAlign: "center", color: "rgba(255,255,255,0.7)", fontFamily: FONT, fontSize: 17, marginRight: 50 }}>{title}</div>
      </div>
      <Img src={staticFile(`yc/${src}`)} style={{ width: "100%", display: "block" }} />
    </div>
  );
};

type Tool = { id: string; name: string; logo: string; row: 0 | 1; at: number };
// Appear on the line: agents through "…Hermes and OpenClaw" (0.3–3.9s),
// browsers and other software on "across browsers, and a dozen other tools" (4.2–6.1s).
const TOOLS: Tool[] = [
  { id: "claude", name: "Claude Code", logo: "logos/claude-color.svg", row: 0, at: at("01c", "Claude") },
  { id: "codex", name: "Codex", logo: "logos/codex-color.svg", row: 0, at: at("01c", "Codex") },
  { id: "hermes", name: "Hermes", logo: "logos/hermesagent.svg", row: 0, at: at("01c", "Hermes") },
  { id: "openclaw", name: "OpenClaw", logo: "logos/openclaw-color.svg", row: 0, at: at("01c", "OpenClaw") },
  { id: "opencode", name: "OpenCode", logo: "logos/opencode.png", row: 0, at: at("01c", "OpenClaw") + 0.3 },
  { id: "antigravity", name: "Antigravity", logo: "logos/antigravity.png", row: 0, at: at("01c", "OpenClaw") + 0.5 },
  { id: "gemini", name: "Gemini CLI", logo: "logos/gemini.png", row: 0, at: at("01c", "OpenClaw") + 0.7 },
  { id: "chrome", name: "Chrome", logo: "logos/chrome.png", row: 1, at: at("01c", "browsers") },
  { id: "safari", name: "Safari", logo: "logos/safari.png", row: 1, at: at("01c", "browsers") + 0.3 },
  { id: "docs", name: "Docs", logo: "logos/docs.png", row: 1, at: at("01c", "dozen") },
  { id: "sheets", name: "Sheets", logo: "logos/sheets.png", row: 1, at: at("01c", "dozen") + 0.18 },
  { id: "slides", name: "Slides", logo: "logos/slides.png", row: 1, at: at("01c", "dozen") + 0.36 },
  { id: "xcode", name: "Xcode", logo: "logos/xcode.png", row: 1, at: at("01c", "dozen") + 0.54 },
  { id: "postman", name: "Postman", logo: "logos/postman.png", row: 1, at: at("01c", "dozen") + 0.72 },
];
const TILE = 132;
const GAP = 40;
const ROW_Y = [300, 590];
function tilePos(t: Tool): { x: number; y: number } {
  const row = TOOLS.filter((o) => o.row === t.row);
  const i = row.indexOf(t);
  const total = row.length * TILE + (row.length - 1) * GAP;
  return { x: (W - total) / 2 + i * (TILE + GAP) + TILE / 2, y: ROW_Y[t.row] };
}
// Pairs that try to connect, and fail, on "none of them can talk to each other" (6.2–7.7s).
const LINKS: [string, string][] = [
  ["claude", "codex"], ["codex", "hermes"], ["hermes", "openclaw"], ["claude", "chrome"],
  ["openclaw", "docs"], ["codex", "safari"], ["gemini", "postman"], ["opencode", "xcode"],
];

const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / FPS;
  const collapse = interpolate(frame, [s(HOOK_END - 0.85), s(HOOK_END - 0.05)], [0, 1], { ...clamp, easing: ease });
  // 8.2s on, "none knows… none can work together": they drift apart and go grey
  const apart = interpolate(frame, [s(at("01c", "none", 2) - 0.1), s(at("01c", "together") + 0.3)], [0, 1], { ...clamp, easing: ease });
  const winsDim = interpolate(frame, [0, s(0.8)], [0.55, 0.22], clamp);
  const pos = (o: Tool) => {
    const p = tilePos(o);
    const dx = (p.x - W / 2) * 0.12 * apart;
    const dy = (p.y - H / 2) * 0.25 * apart;
    return { x: p.x + dx + (W / 2 - p.x - dx) * collapse, y: p.y + dy + (H / 2 - p.y - dy) * collapse };
  };
  const byId = Object.fromEntries(TOOLS.map((o) => [o.id, o]));
  return (
    <AbsoluteFill>
      <Backdrop />
      <AbsoluteFill style={{ opacity: winsDim * (1 - collapse), filter: "blur(3px)" }}>
        <Win src="win-chrome.png" title="Google Chrome — localhost:4173" x={1000} y={120} w={860} rot={2.2} delay={0} collapse={0} />
        <Win src="win-codex.png" title="Codex — brewline" x={520} y={330} w={840} rot={-1.4} delay={0} collapse={0} />
        <Win src="win-claude.png" title="Claude Code — brewline" x={80} y={90} w={840} rot={-2.6} delay={0} collapse={0} />
      </AbsoluteFill>
      {/* group labels */}
      {[{ text: "AGENTS", y: ROW_Y[0] - 128, at: at("01c", "agents") - 0.1 }, { text: "BROWSERS & EVERYTHING ELSE", y: ROW_Y[1] - 128, at: at("01c", "across", 2) - 0.1 }].map((g) => (
        <div
          key={g.text}
          style={{
            position: "absolute", left: 0, right: 0, top: g.y, textAlign: "center", fontFamily: MONO, fontSize: 22,
            letterSpacing: 3, color: "rgba(255,255,255,0.55)",
            opacity: interpolate(frame, [s(g.at), s(g.at + 0.4)], [0, 1], clamp) * (1 - Math.min(1, apart * 3)),
          }}
        >
          {g.text}
        </div>
      ))}
      {/* failed connections */}
      <svg width={W} height={H} style={{ position: "absolute", inset: 0, opacity: 1 - collapse }}>
        {LINKS.map(([a, b], i) => {
          const pa = pos(byId[a]);
          const pb = pos(byId[b]);
          const start = at("01c", "But") + i * 0.08;
          const draw = interpolate(t, [start, start + 0.45], [0, 1], { ...clamp, easing: ease });
          const broken = interpolate(t, [at("01c", "talk") + i * 0.05, at("01c", "talk") + 0.3 + i * 0.05], [0, 1], clamp);
          const fadeOut = interpolate(t, [at("01c", "none", 2), at("01c", "none", 2) + 1.0], [1, 0], clamp);
          if (draw <= 0) return null;
          const ex = pa.x + (pb.x - pa.x) * draw;
          const ey = pa.y + (pb.y - pa.y) * draw;
          const mx = (pa.x + pb.x) / 2;
          const my = (pa.y + pb.y) / 2;
          return (
            <g key={a + b} opacity={fadeOut}>
              <line x1={pa.x} y1={pa.y} x2={ex} y2={ey} stroke="rgba(255,255,255,0.5)" strokeWidth={2} strokeDasharray="8 8" opacity={1 - 0.6 * broken} />
              {broken > 0 ? (
                <g transform={`translate(${mx} ${my}) scale(${0.6 + 0.4 * broken})`} opacity={broken}>
                  <circle r={17} fill="#2a1414" stroke="#e5534b" strokeWidth={2} />
                  <path d="M-6 -6 L6 6 M6 -6 L-6 6" stroke="#ff6b61" strokeWidth={3} strokeLinecap="round" />
                </g>
              ) : null}
            </g>
          );
        })}
      </svg>
      {TOOLS.map((o) => {
        const inn = spring({ frame: frame - s(o.at), fps, config: { damping: 16, stiffness: 140 } });
        const p = pos(o);
        const grey = apart * 0.85;
        return (
          <div
            key={o.id}
            style={{
              position: "absolute", left: p.x - TILE / 2, top: p.y - TILE / 2, width: TILE,
              opacity: Math.min(1, inn) * (1 - collapse), transform: `scale(${(0.7 + 0.3 * inn) * (1 - 0.6 * collapse)})`,
              display: "flex", flexDirection: "column", alignItems: "center",
            }}
          >
            <div
              style={{
                width: TILE, height: TILE, borderRadius: 30, background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)", boxShadow: "0 18px 50px rgba(0,0,0,0.45)",
                display: "flex", alignItems: "center", justifyContent: "center", filter: `grayscale(${grey})`,
              }}
            >
              <Img src={staticFile(`yc/${o.logo}`)} style={{ width: 76, height: 76, objectFit: "contain" }} />
            </div>
            <div style={{ marginTop: 14, fontFamily: FONT, fontSize: 22, fontWeight: 500, color: "rgba(255,255,255,0.85)", whiteSpace: "nowrap" }}>{o.name}</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// ---- Vision: today's nodes, and what becomes a node next ------------------------
// Local time t (s) from the beat's start; VO 12 starts at 0.3.
const G = { stroke: "rgba(255,255,255,0.85)", strokeWidth: 2.2, fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;
const Glyph: React.FC<{ kind: string }> = ({ kind }) => {
  const box = { width: 46, height: 46, viewBox: "0 0 24 24" };
  switch (kind) {
    case "terminal":
      return (<svg {...box}><rect x="2.5" y="4" width="19" height="16" rx="2.5" {...G} /><path d="M6.5 9.5 L9.5 12 L6.5 14.5 M11.5 15 H16" {...G} /></svg>);
    case "computer":
      return (<svg {...box}><rect x="2.5" y="4" width="19" height="12.5" rx="1.8" {...G} /><path d="M8.5 20.5 H15.5 M12 16.5 V20.5" {...G} /></svg>);
    case "llm":
      return (<svg {...box}><path d="M12 2.8 L13.9 9.1 L20.2 11 L13.9 12.9 L12 19.2 L10.1 12.9 L3.8 11 L10.1 9.1 Z" {...G} /><path d="M19 17.5 L19.6 19.4 L21.5 20 L19.6 20.6 L19 22.5 L18.4 20.6 L16.5 20 L18.4 19.4 Z" {...G} strokeWidth={1.6} /></svg>);
    case "gpu":
      return (<svg {...box}><rect x="6" y="6" width="12" height="12" rx="1.6" {...G} /><rect x="9.5" y="9.5" width="5" height="5" rx="0.8" {...G} /><path d="M9 2.5 V6 M15 2.5 V6 M9 18 V21.5 M15 18 V21.5 M2.5 9 H6 M2.5 15 H6 M18 9 H21.5 M18 15 H21.5" {...G} /></svg>);
    case "db":
      return (<svg {...box}><ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" {...G} /><path d="M4.5 5.5 V18.5 C4.5 20 7.9 21.3 12 21.3 C16.1 21.3 19.5 20 19.5 18.5 V5.5 M4.5 12 C4.5 13.5 7.9 14.8 12 14.8 C16.1 14.8 19.5 13.5 19.5 12" {...G} /></svg>);
    case "phone":
      return (<svg {...box}><rect x="6.5" y="2.5" width="11" height="19" rx="2.6" {...G} /><path d="M10.5 18.5 H13.5" {...G} /></svg>);
    case "figma":
      return (
        <svg width={34} height={46} viewBox="0 0 38 57">
          <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" fill="#1ABCFE" />
          <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" fill="#0ACF83" />
          <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" fill="#FF7262" />
          <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" fill="#F24E1E" />
          <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" fill="#A259FF" />
        </svg>
      );
    default: // any app
      return (<svg {...box}><rect x="3" y="3" width="7.5" height="7.5" rx="1.8" {...G} /><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.8" {...G} /><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.8" {...G} /><path d="M17.25 13.8 V20.7 M13.8 17.25 H20.7" {...G} /></svg>);
  }
};

type VNode = { id: string; name: string; icon: React.ReactNode; x: number; y: number; at: number; next: boolean; w?: number };
const NW = 330;
const NH = 104;
const img = (f: string, size = 46) => <Img src={staticFile(`yc/logos/${f}`)} style={{ width: size, height: size, objectFit: "contain" }} />;
const TODAY_X = 330;
const NEXT_X = [960, 1340];
const VNODES: VNode[] = [
  { id: "agents", name: "Agents", icon: <div style={{ display: "flex", gap: 6 }}>{img("claude-color.svg", 38)}{img("codex-color.svg", 38)}</div>, x: TODAY_X, y: 330, at: VC.agents, next: false },
  { id: "terminals", name: "Terminals", icon: <Glyph kind="terminal" />, x: TODAY_X, y: 490, at: VC.terminals, next: false },
  { id: "browsers", name: "Browsers", icon: img("chrome.png"), x: TODAY_X, y: 650, at: VC.browsers, next: false },
  { id: "computers", name: "Computers", icon: <Glyph kind="computer" />, x: NEXT_X[0], y: 230, at: VC.computers, next: true },
  { id: "llms", name: "LLMs", icon: <Glyph kind="llm" />, x: NEXT_X[1], y: 230, at: VC.llms, next: true },
  { id: "gpus", name: "GPUs", icon: <Glyph kind="gpu" />, x: NEXT_X[0], y: 370, at: VC.gpus, next: true },
  { id: "db", name: "Databases", icon: <Glyph kind="db" />, x: NEXT_X[1], y: 370, at: VC.db, next: true },
  { id: "phones", name: "Phones & simulators", icon: <Glyph kind="phone" />, x: NEXT_X[0], y: 510, at: VC.phones, next: true },
  { id: "design", name: "Design tools", icon: <div style={{ display: "flex", alignItems: "center", gap: 8 }}><Glyph kind="figma" />{img("blender.png", 40)}</div>, x: NEXT_X[1], y: 510, at: VC.design, next: true },
  { id: "any", name: "Any app on your computer", icon: <Glyph kind="any" />, x: NEXT_X[0], y: 650, at: VC.any, next: true, w: NEXT_X[1] - NEXT_X[0] + NW },
];
const IDEAS: { text: string; at: number }[] = [
  { text: "Run a team of agents, not one tool", at: VC.team },
  { text: "Everything on one desk, wired together", at: VC.desk },
  { text: "Nothing you learn is lost", at: VC.lost },
];

const Vision: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = (frame - XF) / FPS;
  const fadeIn = interpolate(frame, [0, XF], [0, 1], clamp);
  const tag = (at: number) => interpolate(t, [at, at + 0.4], [0, 1], clamp);
  const wires = interpolate(t, [VC.wires, VC.wires + 1.2], [0, 1], { ...clamp, easing: ease });
  const head = interpolate(t, [VC.wires - 0.2, VC.wires + 0.4], [0, 1], clamp);
  // The workdesk idea: the graph steps back, the idea comes forward
  const idea = interpolate(t, [VC.idea - 0.1, VC.idea + 0.6], [0, 1], { ...clamp, easing: ease });
  const today = VNODES.filter((n) => !n.next);
  return (
    <AbsoluteFill style={{ opacity: fadeIn }}>
      <Backdrop />
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.09) 1.2px, transparent 1.3px)", backgroundSize: "30px 30px" }} />
      <AbsoluteFill style={{ opacity: 1 - 0.86 * idea, transform: `scale(${1 - 0.06 * idea})`, filter: `blur(${idea * 3}px)` }}>
        <div style={{ position: "absolute", left: TODAY_X, top: 262, fontFamily: MONO, fontSize: 22, letterSpacing: 3, color: ACCENT, opacity: tag(VC.today) }}>TODAY</div>
        <div style={{ position: "absolute", left: NEXT_X[0], top: 162, fontFamily: MONO, fontSize: 22, letterSpacing: 3, color: "rgba(255,255,255,0.55)", opacity: tag(VC.next - 0.1) }}>NEXT</div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 70, textAlign: "center", fontFamily: FONT, fontSize: 52, fontWeight: 600, letterSpacing: -1.2, color: "#fff", opacity: head, transform: `translateY(${(1 - head) * 12}px)` }}>
          Everything you work with, a node on one workdesk.
        </div>
        <svg width={W} height={H} style={{ position: "absolute", inset: 0 }}>
          {VNODES.filter((n) => n.next).map((n, i) => {
            const from = today[i % today.length];
            const x1 = from.x + NW, y1 = from.y + NH / 2, x2 = n.x, y2 = n.y + NH / 2;
            const k = Math.max(0, Math.min(1, wires * 1.6 - i * 0.08));
            if (k <= 0) return null;
            const mx = (x1 + x2) / 2;
            const d = `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
            return <path key={n.id} d={d} fill="none" stroke="rgba(224,122,74,0.6)" strokeWidth={2} pathLength={1} style={{ strokeDasharray: `${k} 1` }} />;
          })}
        </svg>
        {VNODES.map((n) => {
          const inn = spring({ frame: frame - XF - Math.round(n.at * FPS), fps, config: { damping: 16, stiffness: 140 } });
          return (
            <div
              key={n.id}
              style={{
                position: "absolute", left: n.x, top: n.y, width: n.w ?? NW, height: NH, borderRadius: 18,
                display: "flex", alignItems: "center", gap: 20, padding: "0 24px", boxSizing: "border-box",
                background: n.next ? "rgba(255,255,255,0.035)" : "rgba(255,255,255,0.08)",
                border: n.next ? "2px dashed rgba(255,255,255,0.28)" : `2px solid ${ACCENT}`,
                boxShadow: n.next ? "none" : "0 18px 50px rgba(0,0,0,0.45)",
                opacity: Math.min(1, inn), transform: `scale(${0.82 + 0.18 * inn})`,
              }}
            >
              <div style={{ minWidth: 56, display: "flex", justifyContent: "center", opacity: n.next ? 0.92 : 1 }}>{n.icon}</div>
              <div style={{ fontFamily: FONT, fontSize: n.name.length > 18 && !n.w ? 25 : 30, fontWeight: 600, color: n.next ? "rgba(255,255,255,0.82)" : "#fff", letterSpacing: -0.4, lineHeight: 1.15 }}>{n.name}</div>
            </div>
          );
        })}
      </AbsoluteFill>
      {/* The workdesk idea */}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", opacity: idea }}>
        <div style={{ fontFamily: MONO, fontSize: 24, letterSpacing: 3, color: ACCENT, marginBottom: 22 }}>THE IDEA</div>
        <div style={{ fontFamily: FONT, fontSize: 76, fontWeight: 700, letterSpacing: -2.4, color: "#fff", textAlign: "center", lineHeight: 1.05, transform: `translateY(${(1 - idea) * 16}px)` }}>
          A workdesk for<br />AI-pilled builders
        </div>
        <div style={{ marginTop: 54, display: "flex", flexDirection: "column", gap: 22 }}>
          {IDEAS.map((it) => {
            const k = interpolate(t, [it.at - 0.05, it.at + 0.4], [0, 1], { ...clamp, easing: ease });
            return (
              <div key={it.text} style={{ display: "flex", alignItems: "center", gap: 20, opacity: k, transform: `translateX(${(1 - k) * -20}px)` }}>
                <div style={{ width: 14, height: 14, borderRadius: 7, background: ACCENT }} />
                <div style={{ fontFamily: FONT, fontSize: 42, fontWeight: 500, color: "rgba(255,255,255,0.92)", letterSpacing: -0.6 }}>{it.text}</div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---- End card ----------------------------------------------------------------
const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = spring({ frame, fps, config: { damping: 20, stiffness: 90 } });
  const b = interpolate(frame, [s(EC.tagline), s(EC.tagline + 0.5)], [0, 1], clamp);
  const b2 = interpolate(frame, [s(EC.tagline2), s(EC.tagline2 + 0.5)], [0, 1], clamp);
  const c = interpolate(frame, [s(EC.url), s(EC.url + 0.5)], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ opacity: interpolate(frame, [0, 12], [0, 1], clamp) }}>
      <Backdrop />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 34, transform: `translateY(${(1 - a) * 30}px)`, opacity: a }}>
          <Img src={staticFile("yc/logo-white.png")} style={{ width: 150, height: 150 }} />
          <div style={{ fontFamily: FONT, fontSize: 132, fontWeight: 700, color: "#fff", letterSpacing: -5 }}>Tacit</div>
        </div>
        <div style={{ marginTop: 34, fontFamily: FONT, fontSize: 46, color: "rgba(255,255,255,0.92)", fontWeight: 500, letterSpacing: -0.8, opacity: b }}>
          The workdesk for AI-pilled builders
        </div>
        <div style={{ marginTop: 8, fontFamily: FONT, fontSize: 46, color: "rgba(255,255,255,0.92)", fontWeight: 500, letterSpacing: -0.8, opacity: b2 }}>
          who want their work to compound.
        </div>
        <div style={{ marginTop: 26, fontFamily: MONO, fontSize: 30, color: ACCENT, opacity: c, letterSpacing: 0.5 }}>
          Free &amp; open source · tacitai.online
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---- Master ------------------------------------------------------------------
const Master: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: BG }}>
      <Sequence from={0} durationInFrames={s(HOOK_END)}>
        <Hook />
      </Sequence>
      {SHOTS.map((shot, i) => (
        <Sequence key={i} from={s(shot.at) - (shot.xf ?? XF)} durationInFrames={s(shot.dur) + (shot.xf ?? XF)}>
          <ShotView shot={shot} />
        </Sequence>
      ))}
      <Sequence from={s(MARK.vision) - XF} durationInFrames={s(MARK.made - MARK.vision) + XF + 8}>
        <Vision />
      </Sequence>
      <Sequence from={s(END_AT)} durationInFrames={TOTAL - s(END_AT)}>
        <EndCard />
      </Sequence>
      <Captions />
      {VO.map((v) => (
        <Sequence key={v.file} from={s(v.at)} durationInFrames={s(v.dur) + 6}>
          <Audio src={staticFile(`yc/${v.file}`)} volume={1} />
        </Sequence>
      ))}
      {/* soft clicks: the "Needs you" choice on "One click", and picking Codex on "Codex" */}
      <Sequence from={s(CUE.click1)} durationInFrames={s(0.6)}>
        <Audio src={staticFile("yc/click.mp3")} volume={0.5} />
      </Sequence>
      <Sequence from={s(CUE.click2)} durationInFrames={s(0.6)}>
        <Audio src={staticFile("yc/click.mp3")} volume={0.4} />
      </Sequence>
      {frame < 0 ? null : null}
    </AbsoluteFill>
  );
};

const Root: React.FC = () => (
  <>
    <Composition id="TacitYCDemo" component={Master} durationInFrames={TOTAL} fps={FPS} width={W} height={H} />
    <Composition id="TacitYCDemoStill" component={Master} durationInFrames={TOTAL} fps={FPS} width={W} height={H} />
  </>
);

registerRoot(Root);

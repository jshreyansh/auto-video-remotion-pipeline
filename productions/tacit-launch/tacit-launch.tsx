/**
 * Tacit launch film, product section (after the Michael Scott clip). Review round 4:
 * narration in Shreyansh's own Cartesia voice; "open any app" (Studio take) and a real-speed
 * wire drag; a smart-connections explainer built from the node contracts; the template library
 * (design preview) and example workdesks (illustrative).
 *
 * Picture: real recordings of the Tacit dev app (public/launch/takes),
 * captured over CDP at 3200×1800 while Claude Code, Codex and OpenCode worked
 * on the "Lantern" demo page. The pointer is drawn from the driver's log (a
 * screencast has no system cursor). Sped-up shots say so.
 * Every app shot keeps the left rail and, where it is open, the manager chat
 * in frame (review note: no cropped chrome).
 * Custom shots, drawn in the app's own tokens and icons, explain what one
 * screen can't: the four kinds of things on the workdesk, everything that
 * needs you in one place, the "done" moment, the activity trail, and the
 * Sleep cycle / Curator memory (not built yet; labelled design preview).
 * The wire pulse after the drag is the app's own browser-call dot (seen in
 * the recording for a frame), held for a few loops so it can be read.
 * Voice: Shreyansh's Cartesia voice (sonic-3.6), level-matched to the opening,
 * split at word boundaries where a shot needs room.
 * Sound: the score continued from the overload scene; the soft message pop
 * the Blender scene uses for clicks, under every click here.
 */
import React from "react";
import {
  AbsoluteFill,
  Audio,
  Composition,
  Easing,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  registerRoot,
  staticFile,
  useCurrentFrame,
} from "remotion";
import TAKES from "./takes.json";
import VOJ from "./vo.json";

const FPS = 24;
const W = 1920;
const H = 1080;
const SRC_W = 3200;
const SRC_H = 1800;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = Easing.bezier(0.45, 0, 0.2, 1);
const s = (sec: number) => Math.round(sec * FPS);
const FONT = '-apple-system, "SF Pro Display", "Helvetica Neue", sans-serif';
const MONO = '"SF Mono", ui-monospace, Menlo, monospace';
// The app's dark tokens (src/index.css).
const T = {
  bg: "#1a1918",
  sidebar: "#141312",
  surface: "#222120",
  surfaceHover: "#2a2928",
  border: "#333231",
  borderHover: "#43423f",
  text: "#e4e2df",
  text2: "#918e89",
  muted: "#7a7773",
  meta: "#a8a59f",
  accent: "#c4c0b8",
  accentSoft: "rgba(196, 192, 184, 0.14)",
  pin: "#e0b75b",
  pinSoft: "rgba(224, 183, 91, 0.16)",
  amber: "#d4a24e",
  cyan: "#6cc4b0",
  cyanSoft: "rgba(108, 196, 176, 0.16)",
  green: "#4ade80",
  red: "#e87272",
  purple: "#9b7ad8",
};
const BG = "#141414";

type Take = keyof typeof TAKES;
type VoId = keyof typeof VOJ;
const norm = (w: string) => w.toLowerCase().replace(/[^a-z0-9']/g, "");
/** Start of the nth word equal to `word` within a voice line (seconds into its file). */
function wt(id: VoId, word: string, nth = 1): number {
  let n = 0;
  for (const [w, st] of VOJ[id].words as [string, number][]) if (norm(w) === norm(word) && ++n === nth) return st;
  throw new Error(`no "${word}" #${nth} in ${id}`);
}

// ---- Timeline (seconds from the first frame of this section) ---------------
// Review round 4: Shreyansh's voice; open any app (Studio take); drag to connect;
// any app / agent / device; smart connections; template library; example workdesks.
const HANDOFF = 84 / FPS; // the Blender move after the slump
const REVEAL_SPLIT = wt("reveal", "Tacit") - 0.07; // "Let's give the manager a desk." | "Tacit Workdesk…"
const REVEAL_A = 0.55;
const REVEAL_B = 3.75;
const ONE_FIELD = REVEAL_B + wt("reveal", "one") - REVEAL_SPLIT;
const REVEAL_END = REVEAL_B + VOJ.reveal.dur - REVEAL_SPLIT;
// The connect line is played in four pieces.
const C_DRAG = wt("connect", "Then") - 0.06; // "Then drag to connect."
const C_ANY = wt("connect", "any", 2) - 0.06; // "Any app, to any agent, to any device."
const C_SMART = wt("connect", "Smart") - 0.06; // "Smart connections know what to share…"
// Open any app: the Studio take (Claude Code, Codex, a browser and a task opened from the left rail, then Overview).
const OPEN = REVEAL_END + 1.2;
const OPEN_SPEED = 3.5;
const OPEN_A: [number, number] = [4.4, 25.6]; // take seconds: the three apps, Lantern typed and loaded
const OPEN_B: [number, number] = [38.9, 45.45]; // the task, then Overview clicked
const OPEN_HOLD = 45.8; // Overview, everything tiled (captured the moment after the click)
const OPEN_B_AT = OPEN + (OPEN_A[1] - OPEN_A[0]) / OPEN_SPEED;
const OPEN_HOLD_AT = OPEN_B_AT + (OPEN_B[1] - OPEN_B[0]) / OPEN_SPEED;
const OPEN_VO = OPEN + 2.9; // "Open any app on the canvas, just like your laptop."
// Then drag to connect: Q-connect at real speed, then the call pulsing along the wire.
const DRAG = OPEN_HOLD_AT + 1.5;
const STACK_AT = DRAG + 5.9; // "Any app, to any agent, to any device."
const STACK_LEAD = STACK_AT - C_ANY; // file time → timeline, for the Stack's word cues
const WIRES_AT = STACK_AT + (C_SMART - C_ANY) + 1.0;
const WIRES_VO = WIRES_AT + 0.5;
const WIRES_LEAD = WIRES_VO - C_SMART;
const WIRES_END = WIRES_VO + VOJ.connect.dur - C_SMART + 0.9;
const DIRECT = WIRES_END + 0.4;
const NEEDS_GAP = 2.6; // room for the Needs you panel before "Ask…"
const ASK = DIRECT + wt("direct", "Ask") + NEEDS_GAP;
const DIRECT_END = ASK + VOJ.direct.dur - wt("direct", "Ask");
const PROOF = DIRECT_END + 0.7;
const SEE = PROOF + wt("proof", "See") + 0.35;
const CHECK = SEE + 3.0;
const LOOK = CHECK + 2.1;
const PROOF_END = LOOK + VOJ.workdesk.dur;
const COMPOUND = PROOF_END + 0.9;
const NEXT_A = COMPOUND - 0.3; // typing the next job, 4×
const NEXT_B = NEXT_A + 2.05; // sent; the manager's first line, 3×
const WITH = NEXT_B + 1.55; // "…with those decisions…" lands on "checking the saved notes"
const MEMORY_AT = WITH + 0.9;
const COMPOUND_END = WITH + VOJ.compound.dur - wt("compound", "with");
const TEMPLATES = COMPOUND_END + 1.0;
const TEMPLATES_END = TEMPLATES + VOJ.templates.dur + 2.4; // room for the template to land as a workdesk
const EXAMPLES = TEMPLATES_END + 0.5;
const EXAMPLES_END = EXAMPLES + VOJ.examples.dur + 1.1;
const SPACES = EXAMPLES_END + 0.6;
const SPACES_IT = SPACES + wt("spaces", "it's");
const END_VO = SPACES + VOJ.spaces.dur + 0.8;
const END_AT = END_VO - 0.4;
export const TOTAL_SEC = END_VO + VOJ.end.dur + 2.2;

// Voice pieces: [file, from (s into file), to (s into file) | null, placed so `from` plays at `at`].
const cut = (id: VoId, word: string, nth = 1) => Math.max(0, wt(id, word, nth) - 0.06);
const VOICE: { id: VoId; from: number; to: number | null; at: number }[] = [
  { id: "reveal", from: 0, to: REVEAL_SPLIT, at: REVEAL_A },
  { id: "reveal", from: REVEAL_SPLIT, to: null, at: REVEAL_B },
  { id: "connect", from: 0, to: C_DRAG, at: OPEN_VO },
  { id: "connect", from: C_DRAG, to: C_ANY, at: DRAG },
  { id: "connect", from: C_ANY, to: C_SMART, at: STACK_AT },
  { id: "connect", from: C_SMART, to: null, at: WIRES_VO },
  { id: "direct", from: 0, to: cut("direct", "Ask"), at: DIRECT },
  { id: "direct", from: cut("direct", "Ask"), to: null, at: ASK - 0.06 },
  { id: "proof", from: 0, to: cut("proof", "See"), at: PROOF },
  { id: "proof", from: cut("proof", "See"), to: cut("proof", "Check"), at: SEE - 0.06 },
  { id: "proof", from: cut("proof", "Check"), to: null, at: CHECK - 0.06 },
  { id: "workdesk", from: 0, to: null, at: LOOK - 0.02 },
  { id: "compound", from: 0, to: cut("compound", "with"), at: COMPOUND },
  { id: "compound", from: cut("compound", "with"), to: null, at: WITH - 0.06 },
  { id: "templates", from: 0, to: null, at: TEMPLATES },
  { id: "examples", from: 0, to: null, at: EXAMPLES },
  { id: "spaces", from: 0, to: null, at: SPACES },
  { id: "end", from: 0, to: null, at: END_VO },
];

type Region = [number, number, number]; // x, y, width in source px; 16:9
type Shot = {
  at: number;
  dur: number;
  take?: Take;
  still?: string;
  from?: number; // source seconds
  speed?: number;
  a: Region;
  b?: Region;
  xf?: number; // crossfade frames in (default 8; 0 = cut)
  label?: string;
  pulseFrom?: number; // take seconds after which the wire pulse loops
};

const FULL: Region = [0, 0, 3200];
// Left rail + manager chat + the canvas beside it, bottom-aligned (composer in frame).
const CHAT_LOW: Region = [0, 563, 2200];
// Left rail + manager chat + the panel beside it, top-aligned (headers in frame).
const CHAT_TOP: Region = [0, 0, 2200];
const SHOTS: Shot[] = [];
const add = (at: number, end: number, sh: Omit<Shot, "at" | "dur">) => SHOTS.push({ ...sh, at, dur: end - at });

// Reveal: the whole workdesk, nothing cropped; All Nodes on "one field of view".
add(HANDOFF - 0.35, ONE_FIELD - 0.2, { take: "M-overview", from: 0.4, a: FULL, xf: 14 });
add(ONE_FIELD - 0.2, OPEN, { take: "L-tray", from: 1.5, a: FULL });
// Open any app, just like your laptop: an empty canvas; Claude Code, Codex, a browser (Lantern typed in) and a
// task opened from the left rail, each as a window; then Overview shows them side by side.
add(OPEN, OPEN_B_AT, { take: "U-build", from: OPEN_A[0], speed: OPEN_SPEED, a: FULL, label: "3.5× speed" });
add(OPEN_B_AT, OPEN_HOLD_AT, { take: "U-build", from: OPEN_B[0], speed: OPEN_SPEED, a: FULL, label: "3.5× speed", xf: 0 });
add(OPEN_HOLD_AT, DRAG - 0.3, { take: "U-build", from: OPEN_HOLD, a: FULL, xf: 0 });
// Then drag to connect: the wire drawn by hand at real speed, then the call pulsing along it.
add(DRAG - 0.3, STACK_AT - 0.3, { take: "Q-connect", from: 4.3, a: FULL, pulseFrom: 8.25, xf: 10 });
// (Any app, any agent, any device: the Stack. Smart connections: the Wires explainer. Both below.)
// Give it a goal / see what's moving.
add(DIRECT - 0.2, DIRECT + wt("direct", "See") - 0.15, { take: "A-goal", from: 29.0, speed: 2, a: CHAT_LOW, label: "2× speed" });
add(DIRECT + wt("direct", "See") - 0.15, DIRECT + wt("direct", "Step") - 0.15, { take: "C-working", from: 8, speed: 6, a: FULL, label: "6× speed" });
// (Step into the moment that needs you: the Needs you panel, below.)
// Ask what happened while you were away.
add(ASK - 0.2, ASK + 2.1, { take: "H-recap", from: 4.4, speed: 2, a: CHAT_LOW, label: "2× speed" });
add(ASK + 2.1, PROOF - 0.2, { take: "H-recap", from: 20.6, a: CHAT_TOP });
// (Done: the pop-up, below.)  See the change: the Diff tab, header in frame.
add(SEE - 0.45, CHECK - 0.25, { take: "S-diff", from: 2.3, speed: 1.5, a: CHAT_TOP, label: "1.5× speed" });
// (Check the source / across the workdesk: the activity trail, below.)
// Then start the next job: typed and sent; the manager starts from the saved notes.
add(NEXT_A, NEXT_B, { take: "T-nextjob", from: 2.6, speed: 4, a: CHAT_LOW, label: "4× speed" });
add(NEXT_B, MEMORY_AT + 0.2, { take: "T-nextjob", from: 10.8, speed: 3, a: CHAT_LOW, label: "3× speed", xf: 0 });
// (Not from zero: the memory timeline. Templates and examples: below.)
// The future isn't one perfect AI: the grid, whole. It's a system: the canvas, whole.
add(SPACES - 0.3, SPACES_IT - 0.1, { take: "P-gridfull", from: 0.4, a: FULL, xf: 10 });
add(SPACES_IT - 0.1, END_AT, { still: "hero.png", a: FULL, b: [40, 22, 3120] });

// Custom shots: [start, end].
const STACK: [number, number] = [STACK_AT - 0.3, WIRES_AT - 0.1];
const WIRES: [number, number] = [WIRES_AT - 0.1, DIRECT - 0.2];
const NEEDS: [number, number] = [DIRECT + wt("direct", "Step") - 0.15, ASK - 0.2];
const DONE: [number, number] = [PROOF - 0.2, SEE - 0.45];
const TRAIL: [number, number] = [CHECK - 0.25, NEXT_A];
const MEMORY: [number, number] = [MEMORY_AT, TEMPLATES - 0.3];
const TEMPL: [number, number] = [TEMPLATES - 0.3, EXAMPLES - 0.3];
const EXAMPLE: [number, number] = [EXAMPLES - 0.3, SPACES - 0.3];

// ---- Pieces -----------------------------------------------------------------
const Chip: React.FC<{ text: string; opacity: number }> = ({ text, opacity }) => (
  <div
    style={{
      position: "absolute",
      top: 34,
      right: 38,
      padding: "7px 14px",
      borderRadius: 999,
      background: "rgba(13,13,16,0.7)",
      border: "1px solid rgba(255,255,255,0.12)",
      color: "rgba(255,255,255,0.85)",
      fontFamily: MONO,
      fontSize: 19,
      opacity,
    }}
  >
    {text}
  </div>
);

/** Where the pointer was at source time `t` in a take, or null before it appeared. */
function pointerAt(take: Take, t: number): { x: number; y: number; down: number; seen: number } | null {
  const ev = TAKES[take].pointer as [number, string, number, number][];
  if (!ev.length || t < ev[0][0]) return null;
  let i = 0;
  while (i + 1 < ev.length && ev[i + 1][0] <= t) i++;
  const [t0, , x0, y0] = ev[i];
  const nx = ev[i + 1];
  let x = x0;
  let y = y0;
  if (nx && nx[0] - t0 < 0.25) {
    const k = (t - t0) / Math.max(0.001, nx[0] - t0);
    x = x0 + (nx[2] - x0) * k;
    y = y0 + (nx[3] - y0) * k;
  }
  let down = 99;
  let held = false;
  for (const e of ev) {
    if (e[0] > t) break;
    if (e[1] === "click" || e[1] === "down") down = t - e[0];
    if (e[1] === "down") held = true;
    if (e[1] === "up") held = false;
  }
  if (held) down = 0.2; // dragging: the button stays pressed
  return { x, y, down, seen: t - ev[ev.length - 1][0] };
}

const Cursor: React.FC<{ x: number; y: number; size: number; press: number; opacity: number }> = ({ x, y, size, press, opacity }) => (
  <div style={{ position: "absolute", left: x, top: y, width: size, height: size, opacity, pointerEvents: "none" }}>
    {press > 0 ? (
      <div
        style={{
          position: "absolute",
          left: -size * 0.6 * press,
          top: -size * 0.6 * press,
          width: size * 1.2 * press,
          height: size * 1.2 * press,
          borderRadius: "50%",
          border: `${size * 0.06}px solid rgba(255,255,255,${0.7 * (1 - press)})`,
        }}
      />
    ) : null}
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.5))" }}>
      <path d="M4 2.5 L4 19.5 L8.6 15.4 L11.6 22 L14.4 20.8 L11.5 14.4 L17.6 14.4 Z" fill="#fff" stroke="#111" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  </div>
);

// The Codex → Lantern wire as drawn in Q-connect (source px), for the pulse.
const WIRE: [number, number][] = [[1700, 1046], [1701, 1059], [1703, 1071], [1708, 1083], [1716, 1093], [1726, 1100], [1738, 1104], [1750, 1106], [1763, 1106], [1775, 1105], [1788, 1103], [1800, 1101], [1812, 1098], [1824, 1095], [1837, 1091], [1849, 1087], [1860, 1084], [1872, 1080], [1884, 1075], [1896, 1071], [1908, 1067], [1920, 1063], [1932, 1059], [1943, 1055], [1955, 1051], [1967, 1047], [1979, 1043], [1991, 1040], [2003, 1036], [2016, 1034], [2028, 1031], [2040, 1029], [2053, 1028], [2065, 1029], [2078, 1031], [2090, 1035], [2100, 1042], [2108, 1052], [2113, 1063], [2115, 1075], [2116, 1088]];
function along(pts: [number, number][], k: number): [number, number] {
  const f = Math.min(pts.length - 1.0001, Math.max(0, k * (pts.length - 1)));
  const i = Math.floor(f);
  const r = f - i;
  return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * r, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * r];
}

const XF = 8;
const ShotView: React.FC<{ shot: Shot }> = ({ shot }) => {
  const frame = useCurrentFrame();
  const xf = shot.xf ?? XF;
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
  const speed = shot.speed ?? 1;
  const srcStart = (shot.from ?? 0) - (xf / FPS) * speed;
  const srcT = srcStart + (frame / FPS) * speed;
  const p = shot.take ? pointerAt(shot.take, srcT) : null;
  // The app's browser-call dot: r 4 css px (8 source px), accent fill, surface ring, 1.2 s per pass.
  const pulse = shot.pulseFrom !== undefined && srcT >= shot.pulseFrom ? along(WIRE, ((srcT - shot.pulseFrom) / speed / 1.2) % 1) : null;
  return (
    <AbsoluteFill style={{ opacity: fade, overflow: "hidden", background: BG }}>
      <div style={{ position: "absolute", width: SRC_W, height: SRC_H, transformOrigin: "0 0", transform: `scale(${k}) translate(${-x}px, ${-y}px)` }}>
        {shot.take ? (
          <OffthreadVideo
            src={staticFile(`launch/takes/${shot.take}.mp4`)}
            startFrom={Math.max(0, Math.round(srcStart * FPS))}
            playbackRate={speed}
            muted
            toneMapped={false}
            style={{ width: SRC_W, height: SRC_H }}
          />
        ) : (
          <Img src={staticFile(`launch/stills/${shot.still}`)} style={{ width: SRC_W, height: SRC_H }} />
        )}
        {pulse ? (
          <div
            style={{
              position: "absolute",
              left: pulse[0] - 9,
              top: pulse[1] - 9,
              width: 18,
              height: 18,
              borderRadius: "50%",
              background: T.accent,
              border: `2px solid ${T.surface}`,
              boxShadow: "0 0 14px rgba(196,192,184,0.55)",
            }}
          />
        ) : null}
        {p ? (
          <Cursor
            x={p.x}
            y={p.y}
            size={30 / k}
            press={p.down < 0.45 ? p.down / 0.45 : 0}
            opacity={interpolate(p.seen, [1.2, 2.0], [1, 0], clamp)}
          />
        ) : null}
      </div>
      {shot.label ? <Chip text={shot.label} opacity={chip} /> : null}
    </AbsoluteFill>
  );
};

// ---- Shared bits for the custom shots ----------------------------------------
const icon = (name: string) => staticFile(`launch/icons/${name}`);
const Backdrop: React.FC<{ dim?: number; blur?: number }> = ({ dim = 0.62, blur = 6 }) => (
  <AbsoluteFill style={{ background: BG }}>
    <Img src={staticFile("launch/stills/hero.png")} style={{ width: W, height: H, objectFit: "cover", filter: `blur(${blur}px)`, transform: "scale(1.03)" }} />
    <AbsoluteFill style={{ background: `rgba(14,13,12,${dim})` }} />
  </AbsoluteFill>
);
const Panel: React.FC<{ style?: React.CSSProperties; children: React.ReactNode }> = ({ style, children }) => (
  <div
    style={{
      position: "absolute",
      borderRadius: 18,
      background: T.surface,
      border: `1px solid ${T.border}`,
      boxShadow: "0 30px 90px rgba(0,0,0,0.55)",
      fontFamily: FONT,
      color: T.text,
      ...style,
    }}
  >
    {children}
  </div>
);
const Btn: React.FC<{ children: React.ReactNode; on?: number; tone?: "accent" | "plain" | "green" }> = ({ children, on = 0, tone = "plain" }) => (
  <span
    style={{
      display: "inline-block",
      padding: "8px 16px",
      borderRadius: 10,
      fontSize: 19,
      border: `1px solid ${tone === "green" ? "rgba(74,222,128,0.5)" : T.borderHover}`,
      background:
        tone === "accent" ? T.accent : tone === "green" ? "rgba(74,222,128,0.12)" : `rgba(196,192,184,${0.04 + 0.22 * on})`,
      color: tone === "accent" ? "#1a1918" : tone === "green" ? T.green : T.text,
      marginRight: 10,
    }}
  >
    {children}
  </span>
);
/** A pointer for the custom shots (output px), with the same press ring. */
const Pointer: React.FC<{ path: [number, number, number][]; clicks: number[] }> = ({ path, clicks }) => {
  const f = useCurrentFrame();
  const sec = f / FPS;
  if (sec < path[0][0]) return null;
  let i = 0;
  while (i + 1 < path.length && path[i + 1][0] <= sec) i++;
  const a = path[i];
  const b = path[i + 1] ?? a;
  const k = b === a ? 1 : ease(Math.min(1, (sec - a[0]) / (b[0] - a[0])));
  const x = a[1] + (b[1] - a[1]) * k;
  const y = a[2] + (b[2] - a[2]) * k;
  const since = Math.min(...clicks.map((c) => (sec >= c ? sec - c : 99)));
  return <Cursor x={x} y={y} size={30} press={since < 0.45 ? since / 0.45 : 0} opacity={1} />;
};

// ---- Agents, models, apps and devices ----------------------------------------
const DeviceIcon: React.FC<{ kind: "mac" | "phone" | "globe" | "server" }> = ({ kind }) => (
  <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke={T.accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    {kind === "mac" && (
      <>
        <rect x="3" y="4" width="18" height="12" rx="1.5" />
        <path d="M1.5 19.5h21" />
      </>
    )}
    {kind === "phone" && (
      <>
        <rect x="7" y="2.5" width="10" height="19" rx="2" />
        <path d="M11 18.5h2" />
      </>
    )}
    {kind === "globe" && (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18" />
      </>
    )}
    {kind === "server" && (
      <>
        <rect x="3.5" y="3.5" width="17" height="7" rx="1.5" />
        <rect x="3.5" y="13.5" width="17" height="7" rx="1.5" />
        <path d="M7 7h.01M7 17h.01" />
      </>
    )}
  </svg>
);
type Item = { label: string; sub?: string; img?: string; device?: "mac" | "phone" | "globe" | "server"; model?: string; stack?: string[]; anyApp?: boolean };
const GROUPS: { title: string; word: string; nth?: number; after?: number; items: Item[] }[] = [
  {
    title: "APPS",
    word: "app",
    nth: 2,
    items: [
      { label: "Browser", img: "browser.png" },
      { label: "Terminal, tasks, notes", stack: ["terminal-shell.png", "task.svg", "note.png"] },
      { label: "Excel, Blender, Figma", sub: "the apps you already use", stack: ["excel.svg", "blender.png", "figma.svg"] },
      { label: "Any app", sub: "across PC and mobile", anyApp: true },
    ],
  },
  {
    title: "AGENTS",
    word: "agent",
    items: [
      { label: "Claude Code", img: "terminal-claude.png" },
      { label: "Codex", img: "codex.png" },
      { label: "OpenCode", img: "opencode.png" },
      { label: "Antigravity", img: "antigravity.png" },
    ],
  },
  {
    title: "MODELS",
    word: "agent",
    after: 0.45,
    items: [
      { label: "Opus 5.5", sub: "in Claude Code", img: "claude.png" },
      { label: "GPT-6.1-Sol", sub: "in Codex", img: "openai.png" },
      { label: "Big Pickle", sub: "in OpenCode", model: "BP" },
      { label: "Whatever they run next", model: "+" },
    ],
  },
  {
    title: "DEVICES",
    word: "device",
    items: [
      { label: "Your Mac", device: "mac" },
      { label: "Phone width", sub: "390px checks", device: "phone" },
      { label: "Browser profiles", device: "globe" },
      { label: "Remote machines", sub: "VMs", device: "server" },
    ],
  },
];
const Stack: React.FC = () => {
  const f = useCurrentFrame();
  const sec = f / FPS;
  const lead = STACK_LEAD - STACK[0]; // word times in the connect file → shot time
  const fade = interpolate(f, [0, 8], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <Backdrop />
      <div style={{ position: "absolute", left: 110, right: 110, top: 250, display: "flex", gap: 30 }}>
        {GROUPS.map((g) => {
          const on = interpolate(sec, [lead + wt("connect", g.word, g.nth ?? 1) + (g.after ?? 0) - 0.15, lead + wt("connect", g.word, g.nth ?? 1) + (g.after ?? 0) + 0.35], [0, 1], { ...clamp, easing: ease });
          return (
            <div
              key={g.title}
              style={{
                flex: 1,
                height: 470,
                borderRadius: 18,
                background: T.surface,
                border: `1px solid ${T.border}`,
                boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
                padding: "26px 26px",
                opacity: on,
                transform: `translateY(${(1 - on) * 40}px)`,
                fontFamily: FONT,
              }}
            >
              <div style={{ fontSize: 17, letterSpacing: 2.4, color: T.text2 }}>{g.title}</div>
              <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 20 }}>
                {g.items.map((it, j) => {
                  const o = interpolate(on, [0.2 + j * 0.15, 0.6 + j * 0.15], [0, 1], clamp);
                  const boxW = g.items.some((x) => x.stack) ? 164 : 80;
                  if (it.stack) {
                    // A small deck: the front card first, the other two slide in from the sides and peek out behind it.
                    const fan = interpolate(on, [0.3 + j * 0.15, 0.85 + j * 0.15], [0, 1], { ...clamp, easing: ease });
                    return (
                      <div key={it.label} style={{ display: "flex", alignItems: "center", gap: 16, opacity: o }}>
                        <div style={{ position: "relative", width: boxW, height: 80, flex: "0 0 auto" }}>
                          {[0, 2, 1].map((k) => {
                            const side = k - 1; // -1 left, 0 front, 1 right
                            const x = 42 + side * 42 * fan + side * 80 * (1 - fan);
                            return (
                              <div
                                key={k}
                                style={{
                                  position: "absolute",
                                  left: x,
                                  top: side ? 4 : 0,
                                  width: 80,
                                  height: 80,
                                  borderRadius: 16,
                                  background: T.surfaceHover,
                                  border: `1px solid ${T.borderHover}`,
                                  boxShadow: side ? "0 8px 18px rgba(0,0,0,0.45)" : "0 12px 26px rgba(0,0,0,0.55)",
                                  transform: `rotate(${side * 11 * fan}deg) scale(${side ? 0.86 : 1})`,
                                  opacity: side ? fan : 1,
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  zIndex: side ? 1 : 2,
                                }}
                              >
                                <Img src={icon(it.stack![k])} style={{ width: 52, height: 52, objectFit: "contain" }} />
                              </div>
                            );
                          })}
                        </div>
                        <div>
                          <div style={{ fontSize: 23, color: T.text, lineHeight: 1.2 }}>{it.label}</div>
                          {it.sub ? <div style={{ fontSize: 17, color: T.text2, marginTop: 2 }}>{it.sub}</div> : null}
                        </div>
                      </div>
                    );
                  }
                  return (
                    <div key={it.label} style={{ display: "flex", alignItems: "center", gap: 16, opacity: o }}>
                      <div style={{ width: boxW, display: "flex", justifyContent: "center", flex: "0 0 auto" }}>
                      <div
                        style={{
                          width: 80,
                          height: 80,
                          borderRadius: 16,
                          background: T.surfaceHover,
                          border: `1px solid ${T.border}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          overflow: "hidden",
                        }}
                      >
                        {it.img ? <Img src={icon(it.img)} style={{ width: 60, height: 60, objectFit: "contain" }} /> : null}
                        {it.device ? <DeviceIcon kind={it.device} /> : null}
                        {it.model ? <span style={{ fontFamily: MONO, fontSize: 22, color: T.accent }}>{it.model}</span> : null}
                        {it.anyApp ? (
                          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke={T.accent} strokeWidth="1.5" strokeLinecap="round">
                            <rect x="3" y="3" width="7.5" height="7.5" rx="2" />
                            <rect x="13.5" y="3" width="7.5" height="7.5" rx="2" />
                            <rect x="3" y="13.5" width="7.5" height="7.5" rx="2" />
                            <path d="M17.25 13.5v7.5M13.5 17.25h7.5" />
                          </svg>
                        ) : null}
                      </div>
                      </div>
                      <div>
                        <div style={{ fontSize: 27, color: T.text }}>{it.label}</div>
                        {it.sub ? <div style={{ fontSize: 17, color: T.text2, marginTop: 2 }}>{it.sub}</div> : null}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 770, textAlign: "center", fontFamily: FONT, fontSize: 28, color: T.meta, opacity: interpolate(sec, [lead + wt("connect", "device") + 0.4, lead + wt("connect", "device") + 0.9], [0, 1], clamp) }}>
        all on one workdesk
      </div>
    </AbsoluteFill>
  );
};

// ---- Step into the moment that needs you --------------------------------------
type Ask = { src: string; who: string; q: string; opts: string[]; from: [number, number] };
const ASKS: Ask[] = [
  { src: "terminal-claude.png", who: "Manager · Lantern launch", q: "Which plan gets the “Most popular” badge?", opts: ["Free", "Pro ($8/mo)", "Team ($14/user/mo)"], from: [-500, -300] },
  { src: "codex.png", who: "Codex · QA", q: "Run browser_eval on the Lantern tab?", opts: ["Allow", "Deny"], from: [700, -420] },
  { src: "browser.png", who: "Browser · Lantern", q: "“Get Pro” opens an email link. Open it?", opts: ["Read the link only", "Open"], from: [800, 300] },
  { src: "task.svg", who: "Task · Launch checklist", q: "Ship the launch copy as written?", opts: ["Review", "Ship"], from: [-600, 380] },
];
const NeedsYou: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const sec = f / FPS;
  const fade = interpolate(f, [0, 8], [0, 1], clamp);
  const CLICK = dur - 1.25;
  const answered = interpolate(sec, [CLICK + 0.1, CLICK + 0.45], [0, 1], clamp);
  const count = sec > CLICK + 0.2 ? 3 : Math.min(4, Math.floor(interpolate(sec, [0.35, 1.65], [0, 4.99], clamp)));
  const PX = 520;
  const PY = 120;
  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <Backdrop dim={0.68} />
      <Panel style={{ left: PX, top: PY, width: 880, height: 840, padding: "28px 32px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ fontSize: 30, fontWeight: 600 }}>Needs you</span>
          <span style={{ minWidth: 34, height: 34, borderRadius: 17, background: T.pin, color: "#1a1918", fontSize: 20, fontWeight: 700, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{count}</span>
        </div>
        <div style={{ fontSize: 19, color: T.text2, marginTop: 6 }}>Every decision on this workdesk, in one place</div>
        <div style={{ height: 1, background: T.border, margin: "20px 0 6px" }} />
        {ASKS.map((a, i) => {
          const t0 = 0.35 + i * 0.33;
          const inK = interpolate(sec, [t0, t0 + 0.55], [0, 1], { ...clamp, easing: ease });
          const done = i === 0 ? answered : 0;
          return (
            <div
              key={a.who}
              style={{
                padding: "16px 18px",
                marginTop: 12,
                borderRadius: 14,
                border: `1px solid ${done ? "rgba(74,222,128,0.35)" : "rgba(224,183,91,0.30)"}`,
                background: done ? "rgba(74,222,128,0.06)" : T.pinSoft,
                opacity: inK,
                transform: `translate(${(1 - inK) * a.from[0]}px, ${(1 - inK) * a.from[1]}px) scale(${0.85 + 0.15 * inK})`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 17, color: T.meta }}>
                <Img src={icon(a.src)} style={{ width: 26, height: 26, objectFit: "contain" }} />
                {a.who}
                <span style={{ marginLeft: "auto", color: done ? T.green : T.pin, fontSize: 16 }}>{done > 0.5 ? "Answered · Pro" : "waiting on you"}</span>
              </div>
              <div style={{ fontSize: 23, marginTop: 8, color: T.text }}>{a.q}</div>
              <div style={{ marginTop: 12 }}>
                {a.opts.map((o, j) => (
                  <Btn key={o} tone={i === 0 && j === 1 && done > 0.5 ? "green" : "plain"} on={i === 0 && j === 1 ? interpolate(sec, [CLICK - 0.5, CLICK], [0, 1], clamp) : 0}>
                    {o}
                  </Btn>
                ))}
              </div>
            </div>
          );
        })}
      </Panel>
      {/* Where each one came from: its node, still on the workdesk. */}
      {ASKS.map((a, i) => {
        const t0 = 0.2 + i * 0.33;
        const o = interpolate(sec, [t0, t0 + 0.3, t0 + 0.9, t0 + 1.3], [0, 1, 1, 0.35], clamp);
        const pos = [
          [160, 150],
          [1600, 110],
          [1640, 760],
          [150, 820],
        ][i];
        return (
          <div key={a.who} style={{ position: "absolute", left: pos[0], top: pos[1], opacity: o, display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 14, background: T.surface, border: `1px solid ${T.border}`, fontFamily: FONT, fontSize: 18, color: T.meta }}>
            <Img src={icon(a.src)} style={{ width: 34, height: 34, objectFit: "contain" }} />
            {a.who.split(" · ")[0]}
          </div>
        );
      })}
      <Pointer
        path={[
          [CLICK - 1.0, 1250, 900],
          [CLICK - 0.15, PX + 32 + 18 + 108 + 70, PY + 28 + 120 + 112],
          [dur, PX + 32 + 18 + 108 + 72, PY + 28 + 120 + 114],
        ]}
        clicks={[CLICK]}
      />
    </AbsoluteFill>
  );
};

// ---- When an agent says it's done -------------------------------------------
const DonePopup: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const sec = f / FPS;
  const fade = interpolate(f, [0, 8], [0, 1], clamp);
  const DONE_AT = PROOF - DONE[0] + wt("proof", "done") - 0.1;
  const inK = interpolate(sec, [DONE_AT - 0.3, DONE_AT + 0.2], [0, 1], { ...clamp, easing: ease });
  const CLICK = dur - 0.55;
  const X = 1250;
  const Y = 96;
  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <Backdrop dim={0.35} blur={0} />
      <Panel style={{ left: X, top: Y, width: 600, padding: "22px 24px", opacity: inK, transform: `translateY(${(1 - inK) * -30}px)` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Img src={icon("codex.png")} style={{ width: 40, height: 40, objectFit: "contain" }} />
          <div>
            <div style={{ fontSize: 24, fontWeight: 600 }}>
              Codex is done <span style={{ color: T.green }}>✓</span>
            </div>
            <div style={{ fontSize: 18, color: T.text2, marginTop: 2 }}>QA on Lantern · 7 of 7 steps</div>
          </div>
        </div>
        <div style={{ fontSize: 20, color: T.meta, marginTop: 14, lineHeight: 1.4 }}>Links, console and the 390px layout pass. Report is ready.</div>
        <div style={{ marginTop: 16 }}>
          <Btn tone="accent">See the changes</Btn>
          <Btn>Activity</Btn>
          <Btn>Report</Btn>
        </div>
      </Panel>
      <Pointer
        path={[
          [CLICK - 1.1, 1000, 700],
          [CLICK - 0.1, X + 24 + 90, Y + 22 + 160],
          [dur, X + 24 + 92, Y + 22 + 162],
        ]}
        clicks={[CLICK]}
      />
    </AbsoluteFill>
  );
};

// ---- Check the source / what happened in the browser ---------------------------
type Row = [string, string, string, string, string?]; // time, kind, text, filter, source icon
const TRAIL_ROWS: Row[] = [
  ["5:31 PM", "read", "AGENTS.md · the launch rules", "source"],
  ["5:31 PM", "read", "index.html · nav, pricing, FAQ", "source"],
  ["5:32 PM", "read", "styles.css · 390px breakpoints", "source"],
  ["5:32 PM", "read", "app.js · the nav link handler", "source"],
  ["5:33 PM", "git", "log -3 · 93f6cd2 pricing, ff72ee7 mobile, fd8d9ae nav", "source"],
  ["5:28 PM", "decision", "You · Pro gets the “Most popular” badge", "all", "terminal-claude.png"],
  ["5:30 PM", "commit", "Claude · 93f6cd2 pricing, Pro as most popular", "all", "terminal-claude.png"],
  ["5:34 PM", "browser", "Codex · opened Lantern, clicked “Pricing”", "all", "codex.png"],
  ["5:35 PM", "console", "Codex · 0 errors, 390px with no sideways scroll", "all", "browser.png"],
  ["5:36 PM", "task", "Manager · launch task 7 of 7, block lifted", "all", "task.svg"],
];
const KIND_COLOR: Record<string, string> = { read: T.cyan, git: T.purple, decision: T.pin, commit: T.purple, browser: T.cyan, console: T.green, task: T.accent };
const Trail: React.FC = () => {
  const f = useCurrentFrame();
  const sec = f / FPS;
  const fade = interpolate(f, [0, 8], [0, 1], clamp);
  const toBrowser = interpolate(sec, [LOOK - TRAIL[0] - 0.35, LOOK - TRAIL[0] + 0.15], [0, 1], { ...clamp, easing: ease });
  const filter = toBrowser > 0.5 ? "all" : "source";
  const rows = TRAIL_ROWS.filter((r) => r[3] === filter);
  const local = toBrowser > 0.5 ? sec - (LOOK - TRAIL[0] - 0.1) : sec;
  return (
    <AbsoluteFill style={{ opacity: fade }}>
      <Backdrop dim={0.7} />
      <Panel style={{ left: 380, top: 170, width: 1160, height: 730, padding: "28px 34px" }}>
        <div style={{ fontSize: 28, fontWeight: 600 }}>Activity</div>
        <div style={{ marginTop: 6, fontSize: 19, color: T.text2 }}>
          {filter === "all" ? "Lantern launch · every agent, app and decision" : "Codex · QA on Lantern"} <span style={{ fontFamily: MONO, fontSize: 17 }}>~/tacit-film/lantern</span>
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 22 }}>
          {[
            ["All", "all"],
            ["What it read", "source"],
            ["Browser", "browser"],
            ["Prompts", "prompts"],
          ].map(([label, key]) => (
            <span
              key={key}
              style={{
                padding: "8px 16px",
                borderRadius: 999,
                fontSize: 19,
                border: `1px solid ${key === filter ? T.accent : T.border}`,
                background: key === filter ? T.accentSoft : "transparent",
                color: key === filter ? T.text : T.text2,
              }}
            >
              {label}
            </span>
          ))}
        </div>
        <div style={{ position: "relative", marginTop: 30, marginLeft: 8 }}>
          {/* The trail itself: a line that grows as each step lands on it. */}
          <div style={{ position: "absolute", left: 125, top: 14, width: 2, height: interpolate(local, [0.2, 0.2 + rows.length * 0.32], [0, rows.length * 104 - 60], clamp), background: T.borderHover }} />
          {rows.map((r, i) => {
            const t0 = 0.25 + i * 0.32;
            const o = interpolate(local, [t0, t0 + 0.3], [0, 1], clamp);
            return (
              <div key={r[2]} style={{ display: "flex", alignItems: "flex-start", height: 104, opacity: o, transform: `translateX(${(1 - o) * 24}px)` }}>
                <span style={{ width: 104, fontSize: 17, color: T.muted, paddingTop: 4 }}>{r[0]}</span>
                <span style={{ width: 16, height: 16, marginTop: 7, marginLeft: 12, borderRadius: 8, background: KIND_COLOR[r[1]], boxShadow: `0 0 0 5px ${T.surface}` }} />
                <span style={{ width: 132, marginLeft: 26, fontSize: 20, color: KIND_COLOR[r[1]], fontFamily: MONO, paddingTop: 2 }}>{r[1]}</span>
                {r[4] ? <Img src={icon(r[4])} style={{ width: 28, height: 28, objectFit: "contain", marginRight: 12 }} /> : null}
                <span style={{ flex: 1, fontSize: 24, color: T.text, paddingTop: 0 }}>{r[2]}</span>
              </div>
            );
          })}
        </div>
      </Panel>
      <div style={{ position: "absolute", left: 40, bottom: 30, fontFamily: MONO, fontSize: 15, color: "rgba(255,255,255,0.35)" }}>Activity trail of the launch, redrawn for legibility</div>
    </AbsoluteFill>
  );
};

// ---- Not from zero: the trail becomes memory (Sleep cycle and Curator) --------
const ACTIVITY = [
  ["prompt", "Get this launch ready"],
  ["worker", "Claude started on FAQ, nav links and phone layout"],
  ["asked", "Which plan gets “Most popular”? You: Pro"],
  ["browser", "Codex QA: links, console, 390px pass"],
  ["prompt", "Email is the signup for this launch"],
  ["closed", "Codex finished its report, closed"],
  ["memory", "Launch ready: task done, block lifted"],
] as const;
const KEEP_FROM = [2, 4, 3]; // which activity rows each kept note came from
const KEPT = [
  ["DECISION", "lantern-launch-decisions", "Pro is “Most popular”. Email is the launch signup."],
  ["METHOD", "lantern-manager-methods", "Check commits and AGENTS.md before handing out work."],
  ["RULE", "no-computer-use-for-workers", "QA runs in the canvas browser, never the real mouse."],
] as const;
const Memory: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const sec = f / FPS;
  const fade = interpolate(f, [0, 10], [0, 1], clamp);
  const rowIn = (i: number) => interpolate(sec, [0.15 + i * 0.16, 0.45 + i * 0.16], [0, 1], clamp);
  const scan = interpolate(sec, [1.3, 2.6], [0, ACTIVITY.length], clamp); // the cycle reads the trail top to bottom
  const keep = (i: number) => interpolate(sec, [2.5 + i * 0.3, 3.2 + i * 0.3], [0, 1], { ...clamp, easing: ease });
  const graph = interpolate(sec, [2.2, 3.2], [0, 1], { ...clamp, easing: ease });
  const nodes = Array.from({ length: 34 }, (_, i) => {
    const a = i * 2.39996;
    const r = 110 + ((i * 53) % 170);
    return { x: Math.cos(a) * r, y: Math.sin(a) * r * 0.72, s: 5 + ((i * 7) % 6), d: 0.12 * (i % 9) };
  });
  const CX = 1440;
  const CY = 470;
  const KP = [
    [1240, 330],
    [1620, 360],
    [1560, 650],
  ];
  const ROW_Y0 = 300;
  const ROW_H = 62;
  return (
    <AbsoluteFill style={{ background: BG, opacity: fade }}>
      <AbsoluteFill style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
      <Panel style={{ left: 110, top: 110, width: 800, height: 860, padding: "26px 30px" }}>
        <div style={{ fontSize: 26, fontWeight: 600 }}>Memory</div>
        <div style={{ marginTop: 6, fontSize: 19, color: T.text2 }}>
          lantern <span style={{ fontFamily: MONO, fontSize: 17 }}>~/tacit-film/lantern</span>
        </div>
        <div style={{ display: "flex", gap: 30, marginTop: 22, fontSize: 21, color: T.text2 }}>
          <span>Worktree</span>
          <span>Workdesk</span>
          <span style={{ color: T.text }}>Activity</span>
        </div>
        <div style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 12, fontSize: 19, color: "#b9b4ab" }}>
          <svg width="20" height="20" viewBox="0 0 24 24">
            <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z" fill="#c9a96a" />
          </svg>
          Sleep cycle · the work is quiet, curating the last run
        </div>
      </Panel>
      {/* The trail: one timeline, every step of the launch on it. */}
      <div style={{ position: "absolute", left: 182, top: ROW_Y0 + 8, width: 2, height: interpolate(sec, [0.15, 1.3], [0, (ACTIVITY.length - 1) * ROW_H], clamp), background: T.borderHover }} />
      {ACTIVITY.map(([kind, text], i) => {
        const o = rowIn(i);
        const read = scan > i + 0.5;
        const kept = KEEP_FROM.indexOf(i);
        return (
          <div key={i} style={{ position: "absolute", left: 140, top: ROW_Y0 + i * ROW_H, width: 740, display: "flex", alignItems: "center", gap: 16, fontFamily: FONT, opacity: o * (read && kept < 0 ? 0.45 : 1) }}>
            <span style={{ width: 30, fontSize: 15, color: T.muted, fontFamily: MONO }}>{String(i + 1).padStart(2, "0")}</span>
            <span style={{ width: 14, height: 14, borderRadius: 7, background: kept >= 0 && keep(kept) > 0.05 ? "#c9a96a" : kind === "browser" ? T.cyan : kind === "asked" ? T.pin : T.accent, boxShadow: `0 0 0 5px ${T.surface}` }} />
            <span style={{ width: 84, fontSize: 17, color: T.text2, fontFamily: MONO }}>{kind}</span>
            <span style={{ flex: 1, fontSize: 20, color: T.text }}>{text}</span>
          </div>
        );
      })}
      {/* The scan line of the cycle. */}
      <div style={{ position: "absolute", left: 130, width: 760, top: ROW_Y0 - 14 + scan * ROW_H, height: 2, background: "rgba(201,169,106,0.6)", boxShadow: "0 0 18px rgba(201,169,106,0.5)", opacity: interpolate(sec, [1.2, 1.4, 2.5, 2.8], [0, 1, 1, 0], clamp) }} />
      <div style={{ position: "absolute", left: 140, top: ROW_Y0 + ACTIVITY.length * ROW_H + 24, fontFamily: FONT, fontSize: 16, letterSpacing: 1.5, color: T.text2, opacity: keep(0) }}>CURATOR · KEPT FOR THE NEXT RUN</div>
      {KEPT.map(([kind, name], i) => (
        <div key={name} style={{ position: "absolute", left: 140, top: ROW_Y0 + ACTIVITY.length * ROW_H + 58 + i * 50, width: 720, height: 40, display: "flex", alignItems: "center", gap: 12, padding: "0 14px", borderRadius: 10, border: "1px solid rgba(201,169,106,0.35)", background: "rgba(201,169,106,0.08)", fontFamily: FONT, opacity: interpolate(keep(i), [0.05, 0.3], [0, 1], clamp) }}>
          <span style={{ fontSize: 13, letterSpacing: 1.2, color: "#c9a96a", width: 80 }}>{kind}</span>
          <span style={{ fontFamily: MONO, fontSize: 16, color: T.text }}>{name}</span>
        </div>
      ))}
      {/* The memory graph: what earlier runs left. */}
      <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, opacity: graph }}>
        {nodes.map((nd, i) => {
          const o = interpolate(sec, [2.3 + nd.d, 2.8 + nd.d], [0, 1], clamp);
          return (
            <g key={i} opacity={o}>
              <line x1={CX} y1={CY} x2={CX + nd.x} y2={CY + nd.y} stroke="rgba(255,255,255,0.08)" />
              <circle cx={CX + nd.x} cy={CY + nd.y} r={nd.s} fill={["#8d8a85", T.cyan, "#c9a96a", T.purple][i % 4]} opacity={0.55} />
            </g>
          );
        })}
        <circle cx={CX} cy={CY} r={30} fill="#e9e7e4" />
        <text x={CX} y={CY + 62} fill="#8d8a85" fontSize={17} fontFamily={MONO} textAnchor="middle" letterSpacing={2}>
          MEMORY
        </text>
        {KEPT.map(([, name], i) => {
          const k = keep(i);
          const settled = interpolate(sec, [3.2 + i * 0.3, 3.5 + i * 0.3], [0, 1], clamp);
          return (
            <g key={name} opacity={settled}>
              <line x1={CX} y1={CY} x2={KP[i][0]} y2={KP[i][1]} stroke="rgba(201,169,106,0.6)" strokeWidth={1.6} />
              <circle cx={KP[i][0]} cy={KP[i][1]} r={13 * (0.6 + 0.4 * k)} fill="#c9a96a" />
              <text x={KP[i][0]} y={KP[i][1] + 38} fill="#c8c3bb" fontSize={18} fontFamily={MONO} textAnchor="middle">
                {name}
              </text>
            </g>
          );
        })}
      </svg>
      {/* Each kept note travels from its step on the trail into memory. */}
      {KEPT.map(([kind, name, text], i) => {
        const k = keep(i);
        const fromX = 520;
        const fromY = ROW_Y0 + KEEP_FROM[i] * ROW_H - 6;
        const toX = KP[i][0] - 170;
        const toY = KP[i][1] + 56;
        const x = fromX + (toX - fromX) * k;
        const y = fromY + (toY - fromY) * k;
        const o = interpolate(k, [0, 0.1, 0.85, 1], [0, 1, 1, 0], clamp);
        return (
          <div key={name} style={{ position: "absolute", left: x, top: y, width: 340, padding: "8px 12px", borderRadius: 12, border: "1px solid rgba(201,169,106,0.4)", background: "rgba(34,33,32,0.96)", fontFamily: FONT, opacity: o }}>
            <div style={{ fontSize: 13, letterSpacing: 1.2, color: "#c9a96a" }}>
              {kind} · <span style={{ fontFamily: MONO }}>{name}</span>
            </div>
            <div style={{ fontSize: 16, marginTop: 3, color: T.text }}>{text}</div>
          </div>
        );
      })}
      {/* And the next job reads them first. */}
      <div style={{ position: "absolute", left: 1090, top: 820, width: 700, fontFamily: FONT, fontSize: 22, color: T.meta, opacity: interpolate(sec, [dur - 2.2, dur - 1.6], [0, 1], clamp) }}>
        <span style={{ color: T.text }}>Next job</span> · reads the three notes before it hands out work
      </div>
      <div style={{ position: "absolute", left: 40, bottom: 30, fontFamily: MONO, fontSize: 15, color: "rgba(255,255,255,0.35)" }}>Sleep cycle and Curator: design preview</div>
    </AbsoluteFill>
  );
};

// ---- End card: the mark the opening built, and the name --------------------
const Mark: React.FC<{ size: number }> = ({ size }) => (
  <svg width={size} height={size} viewBox="270 230 490 530">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#a9afac" />
        <stop offset="1" stopColor="#4d5351" />
      </linearGradient>
    </defs>
    <path d="M360 258 L668 258 Q740 262 705 325 L368 665 Q330 700 295 640 L295 320 Q295 258 360 258 Z" fill="url(#g)" stroke="rgba(120,220,210,0.35)" strokeWidth="3" />
    <path d="M682 437 Q730 410 730 460 L730 670 Q728 732 665 733 L492 733 Q465 733 472 707 Q498 610 570 545 Z" fill="url(#g)" stroke="rgba(120,220,210,0.35)" strokeWidth="3" />
  </svg>
);

const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  const sec = f / FPS;
  const lead = END_VO - END_AT;
  const inn = interpolate(sec, [0, 1.0], [0, 1], { ...clamp, easing: ease });
  const words = interpolate(sec, [0.6, 1.4], [0, 1], { ...clamp, easing: ease });
  const tag = interpolate(sec, [lead + wt("end", "For") + 0.0, lead + wt("end", "For") + 0.8], [0, 1], clamp);
  const tag2 = interpolate(sec, [lead + wt("end", "across") - 0.1, lead + wt("end", "across") + 0.6], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: "#000", alignItems: "center", justifyContent: "center" }}>
      <div style={{ opacity: inn, transform: `scale(${0.94 + 0.06 * inn})` }}>
        <Mark size={250} />
      </div>
      <div style={{ marginTop: 26, fontFamily: FONT, fontSize: 64, fontWeight: 600, letterSpacing: -1.2, color: "#ecebe8", opacity: words }}>Tacit Workdesk</div>
      <div style={{ marginTop: 16, fontFamily: FONT, fontSize: 30, color: "#b3afa8", opacity: tag }}>For builders whose work compounds.</div>
      <div style={{ marginTop: 8, fontFamily: FONT, fontSize: 30, color: "#8f8b85", opacity: tag2 }}>Across everything, with every run.</div>
    </AbsoluteFill>
  );
};

// ---- Round 4 explainers: smart connections, template library, example workdesks --------
type NodeSpec = { icon: string; label: string; sub: string };
/** A node as it sits on the canvas, small: icon, name, kind. Centered on (x, y). */
const MiniNode: React.FC<{ n: NodeSpec; x: number; y: number; w?: number; on: number; glow?: number; scale?: number }> = ({ n, x, y, w = 300, on, glow = 0, scale = 1 }) => (
  <div
    style={{
      position: "absolute",
      left: x - w / 2,
      top: y - 46,
      width: w,
      height: 92,
      borderRadius: 16,
      background: T.surface,
      border: `1px solid ${glow > 0 ? `rgba(196,192,184,${0.25 + 0.5 * glow})` : T.borderHover}`,
      boxShadow: `0 18px 50px rgba(0,0,0,0.5)${glow > 0 ? `, 0 0 ${30 * glow}px rgba(196,192,184,${0.18 * glow})` : ""}`,
      display: "flex",
      alignItems: "center",
      gap: 16,
      padding: "0 20px",
      boxSizing: "border-box",
      opacity: on,
      transform: `translateY(${(1 - on) * 14}px) scale(${scale * (0.96 + 0.04 * on)})`,
      fontFamily: FONT,
    }}
  >
    <Img src={icon(n.icon)} style={{ width: 46, height: 46, objectFit: "contain", flex: "0 0 auto" }} />
    <div style={{ minWidth: 0 }}>
      <div style={{ fontSize: 25, color: T.text, whiteSpace: "nowrap" }}>{n.label}</div>
      <div style={{ fontFamily: MONO, fontSize: 16, color: T.text2, marginTop: 3, whiteSpace: "nowrap" }}>{n.sub}</div>
    </div>
  </div>
);
/** A wire from a to b that draws itself (k 0→1), with an optional dot running along it. */
const Wire: React.FC<{ a: [number, number]; b: [number, number]; k: number; dot?: number; bend?: number; dashed?: boolean }> = ({ a, b, k, dot, bend = 0, dashed }) => {
  const mx = (a[0] + b[0]) / 2 - (b[1] - a[1]) * bend;
  const my = (a[1] + b[1]) / 2 + (b[0] - a[0]) * bend;
  const d = `M${a[0]} ${a[1]} Q${mx} ${my} ${b[0]} ${b[1]}`;
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) * 1.15;
  const at = (t: number): [number, number] => [
    (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * mx + t * t * b[0],
    (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * my + t * t * b[1],
  ];
  const p = dot !== undefined ? at(dot) : null;
  return (
    <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
      <path d={d} fill="none" stroke="rgba(196,192,184,0.55)" strokeWidth={2.5} strokeLinecap="round"
        strokeDasharray={dashed ? "8 10" : `${len} ${len}`} strokeDashoffset={dashed ? 0 : len * (1 - k)} opacity={dashed ? k : 1} />
      {p && k > 0.98 ? <circle cx={p[0]} cy={p[1]} r={7} fill={T.accent} stroke={T.surface} strokeWidth={2.5} style={{ filter: "drop-shadow(0 0 8px rgba(196,192,184,0.6))" }} /> : null}
    </svg>
  );
};
const WireChip: React.FC<{ text: string; x: number; y: number; on: number; tone?: "accent" | "cyan" }> = ({ text, x, y, on, tone = "accent" }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      transform: `translate(-50%, -50%) scale(${0.9 + 0.1 * on})`,
      padding: "7px 14px",
      borderRadius: 999,
      background: tone === "cyan" ? "rgba(20,40,36,0.92)" : "rgba(28,27,26,0.94)",
      border: `1px solid ${tone === "cyan" ? "rgba(108,196,176,0.45)" : T.borderHover}`,
      color: tone === "cyan" ? T.cyan : T.text,
      fontFamily: MONO,
      fontSize: 18,
      whiteSpace: "nowrap",
      opacity: on,
    }}
  >
    {text}
  </div>
);
const Badge: React.FC<{ text: string; on: number }> = ({ text, on }) => (
  <div style={{ position: "absolute", right: 46, bottom: 38, fontFamily: MONO, fontSize: 18, color: T.muted, opacity: on }}>{text}</div>
);
const Heading: React.FC<{ kicker: string; line: string; on: number }> = ({ kicker, line, on }) => (
  <div style={{ position: "absolute", left: 110, top: 86, fontFamily: FONT, opacity: on, transform: `translateY(${(1 - on) * 10}px)` }}>
    <div style={{ fontFamily: MONO, fontSize: 19, letterSpacing: 2.5, color: T.muted }}>{kicker}</div>
    <div style={{ fontSize: 40, color: T.text, marginTop: 10, letterSpacing: -0.5 }}>{line}</div>
  </div>
);

// Smart connections: what each wire carries comes from the node contracts at its two ends
// (shared/node-contracts.ts: agent tell/ask/hand off, browser read/drive, note read/append, task read/log).
const Wires: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const sec = f / FPS;
  const lead = WIRES_LEAD - WIRES[0] + 8 / FPS;
  const cue = (w: string, nth = 1) => lead + wt("connect", w, nth);
  const up = (t: number, d = 0.45) => interpolate(sec, [t, t + d], [0, 1], { ...clamp, easing: ease });
  const out = interpolate(sec, [dur - 0.35, dur], [1, 0], clamp);
  const N: Record<string, NodeSpec & { x: number; y: number }> = {
    claude: { icon: "terminal-claude.png", label: "Claude Code", sub: "agent", x: 440, y: 420 },
    codex: { icon: "codex.png", label: "Codex", sub: "agent", x: 960, y: 420 },
    browser: { icon: "browser.png", label: "Lantern", sub: "browser", x: 1480, y: 420 },
    note: { icon: "note.png", label: "Launch notes", sub: "note", x: 440, y: 780 },
    task: { icon: "task.svg", label: "Launch QA", sub: "task", x: 1480, y: 780 },
  };
  const nodesOn = up(0.05, 0.5);
  const w1 = up(cue("Smart") - 0.1, 0.55);
  const w2 = up(cue("know") - 0.1, 0.55);
  const w3 = up(cue("share") - 0.15, 0.5);
  const w4 = up(cue("share") + 0.2, 0.5);
  const sys = up(cue("all") - 0.05, 0.6);
  const build = up(cue("build") - 0.1, 0.5);
  const run = (off: number) => ((sec + off) / 1.3) % 1;
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <Backdrop dim={0.86} blur={10} />
      <Heading kicker="SMART CONNECTIONS" line="Each end says what it offers. The wire carries just that." on={up(0.1, 0.5)} />
      {/* one workdesk */}
      <div style={{ position: "absolute", left: 210, top: 300, width: 1500, height: 600, borderRadius: 28, border: "1.5px dashed rgba(196,192,184,0.35)", opacity: sys }} />
      <div style={{ position: "absolute", left: 236, top: 286, padding: "0 12px", background: "#1b1a19", fontFamily: MONO, fontSize: 18, color: T.meta, opacity: sys }}>one workdesk</div>
      <Wire a={[595, 420]} b={[805, 420]} k={w1} dot={sys > 0.5 ? run(0) : undefined} />
      <Wire a={[1115, 420]} b={[1325, 420]} k={w2} dot={sys > 0.5 ? run(0.4) : undefined} />
      <Wire a={[440, 730]} b={[440, 470]} k={w3} dot={sys > 0.5 ? run(0.8) : undefined} />
      <Wire a={[1040, 470]} b={[1360, 735]} k={w4} bend={0.12} dot={sys > 0.5 ? run(0.2) : undefined} />
      {Object.entries(N).map(([k, n]) => (
        <MiniNode key={k} n={n} x={n.x} y={n.y} on={nodesOn} glow={sys} />
      ))}
      <WireChip text="tell · ask · hand off" x={700} y={372} on={w1} />
      <WireChip text="read · drive" x={1220} y={372} on={w2} />
      <WireChip text="page · console errors ←" x={1220} y={470} on={up(cue("know") + 0.35, 0.4)} tone="cyan" />
      <WireChip text="read · append" x={560} y={600} on={w3} />
      <WireChip text="read · log" x={1270} y={600} on={w4} />
      {/* room to build on */}
      <div style={{ position: "absolute", left: 960 - 150, top: 780 - 46, width: 300, height: 92, borderRadius: 16, border: "1.5px dashed rgba(196,192,184,0.4)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontSize: 24, color: T.text2, opacity: build }}>
        + whatever you add next
      </div>
    </AbsoluteFill>
  );
};

// ---- Mini workdesk pieces (templates and examples): app-style windows on a dotted canvas ----------
type Kind = "terminal" | "browser" | "note" | "task" | "chart" | "scene";
type GNode = { kind: Kind; icon: string; title: string; sub?: string; lines?: string[]; x: number; y: number; w: number; h: number };
const DOTS: React.CSSProperties = {
  backgroundColor: "#191817",
  backgroundImage: "radial-gradient(rgba(196,192,184,0.13) 1px, transparent 1.3px)",
  backgroundSize: "18px 18px",
};
/** One node as the canvas draws it: title bar, then what it holds. */
const MiniWin: React.FC<{ n: GNode; on: number; t: number; glow?: number; prog?: number }> = ({ n, on, t, glow = 0, prog = 1 }) => {
  const tb = Math.max(25, Math.round(n.h * 0.21));
  const fs = Math.max(11, Math.round(n.h * 0.095));
  const body: React.ReactNode = (() => {
    const lines = n.lines ?? [];
    if (n.kind === "terminal")
      return (
        <div style={{ fontFamily: MONO, fontSize: fs, lineHeight: 1.55, color: T.text2, whiteSpace: "nowrap", overflow: "hidden" }}>
          {lines.map((l, i) => {
            const shown = i < Math.ceil(lines.length * prog);
            return (
              <div key={i} style={{ opacity: shown ? 1 : 0, color: l.startsWith("✓") ? T.green : l.startsWith(">") ? T.text : T.text2 }}>
                {l}
              </div>
            );
          })}
          <span style={{ display: "inline-block", width: fs * 0.55, height: fs * 1.1, background: T.accent, opacity: Math.floor(t * 2) % 2 ? 0.8 : 0.15, verticalAlign: "middle" }} />
        </div>
      );
    if (n.kind === "browser")
      return (
        <div>
          <div style={{ fontFamily: MONO, fontSize: fs * 0.9, color: T.muted, background: "#1a1918", border: `1px solid ${T.border}`, borderRadius: 6, padding: "2px 7px", whiteSpace: "nowrap", overflow: "hidden" }}>{lines[0] ?? "localhost"}</div>
          <div style={{ marginTop: fs * 0.7, borderRadius: 6, background: "#efe9df", padding: fs * 0.6, height: n.h - tb - fs * 4.2, boxSizing: "border-box", overflow: "hidden" }}>
            <div style={{ width: "62%", height: fs * 0.9, borderRadius: 3, background: "#1f1d1a" }} />
            <div style={{ width: "40%", height: fs * 0.6, borderRadius: 3, background: "#a39c90", marginTop: fs * 0.5 }} />
            <div style={{ display: "flex", gap: fs * 0.4, marginTop: fs * 0.7 }}>
              {[0, 1, 2].map((k) => (
                <div key={k} style={{ flex: 1, height: fs * 2.2, borderRadius: 3, background: k === 1 ? "#2d3550" : "#d8cfbf" }} />
              ))}
            </div>
          </div>
        </div>
      );
    if (n.kind === "note")
      return (
        <div style={{ fontFamily: FONT, fontSize: fs * 1.05, lineHeight: 1.5, color: T.text2 }}>
          {lines.map((l, i) => (
            <div key={i} style={{ whiteSpace: "nowrap", overflow: "hidden", color: i === 0 ? T.text : T.text2 }}>
              {l}
            </div>
          ))}
        </div>
      );
    if (n.kind === "task")
      return (
        <div style={{ fontFamily: FONT, fontSize: fs * 1.05, lineHeight: 1.65 }}>
          {lines.map((l, i) => {
            const done = i < Math.round(lines.length * prog) - (prog < 1 ? 0 : 0);
            return (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: fs * 0.55, whiteSpace: "nowrap", color: done ? T.text2 : T.text }}>
                <span style={{ width: fs * 1.05, height: fs * 1.05, borderRadius: 4, border: `1.5px solid ${done ? T.green : T.borderHover}`, background: done ? "rgba(74,222,128,0.18)" : "transparent", display: "inline-flex", alignItems: "center", justifyContent: "center", color: T.green, fontSize: fs * 0.8 }}>
                  {done ? "✓" : ""}
                </span>
                <span style={{ textDecoration: done ? "line-through" : "none", textDecorationColor: "rgba(145,142,137,0.5)" }}>{l}</span>
              </div>
            );
          })}
        </div>
      );
    if (n.kind === "chart") {
      const pts = [0.62, 0.55, 0.6, 0.48, 0.52, 0.4, 0.44, 0.33, 0.36, 0.26, 0.3, 0.2];
      const cw = n.w - 20, ch = n.h - tb - fs * 2.6;
      const k = Math.max(0.05, prog);
      const shown = pts.slice(0, Math.max(2, Math.round(pts.length * k)));
      const d = shown.map((p, i) => `${(i / (pts.length - 1)) * cw},${p * ch}`).join(" ");
      return (
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: MONO, fontSize: fs * 0.95, color: T.text2 }}>
            <span>{lines[0]}</span>
            <span style={{ color: T.green }}>{lines[1]}</span>
          </div>
          <svg width={cw} height={ch} style={{ marginTop: fs * 0.4, overflow: "visible" }}>
            {[0.25, 0.5, 0.75].map((g) => (
              <line key={g} x1={0} x2={cw} y1={g * ch} y2={g * ch} stroke="rgba(196,192,184,0.08)" />
            ))}
            <polyline points={d} fill="none" stroke={T.green} strokeWidth={Math.max(1.5, fs * 0.16)} strokeLinejoin="round" strokeLinecap="round" />
          </svg>
        </div>
      );
    }
    // scene: a 3D viewport
    return (
      <div style={{ height: n.h - tb - 16, borderRadius: 6, background: "radial-gradient(circle at 50% 70%, #3a3836 0%, #1c1b1a 70%)", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: "30%", top: "32%", width: "26%", height: "34%", background: "linear-gradient(135deg, #8a8580, #4c4946)", borderRadius: 3, transform: `rotate(${-8 + 6 * Math.sin(t * 1.3)}deg)` }} />
        <div style={{ position: "absolute", left: "60%", top: "46%", width: "16%", height: "16%", borderRadius: "50%", background: "radial-gradient(circle at 35% 35%, #e0b75b, #8a6a2a)" }} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: "16%", height: 1, background: "rgba(196,192,184,0.18)" }} />
      </div>
    );
  })();
  return (
    <div
      style={{
        position: "absolute",
        left: n.x,
        top: n.y,
        width: n.w,
        height: n.h,
        borderRadius: Math.max(8, n.h * 0.07),
        background: T.surface,
        border: `1px solid ${glow > 0 ? `rgba(196,192,184,${0.3 + 0.45 * glow})` : T.borderHover}`,
        boxShadow: `0 ${n.h * 0.08}px ${n.h * 0.22}px rgba(0,0,0,0.45)`,
        overflow: "hidden",
        opacity: on,
        transform: `translateY(${(1 - on) * 10}px) scale(${0.94 + 0.06 * on})`,
        fontFamily: FONT,
      }}
    >
      <div style={{ height: tb, display: "flex", alignItems: "center", gap: tb * 0.3, padding: `0 ${tb * 0.35}px`, borderBottom: `1px solid ${T.border}`, background: "#242322" }}>
        <Img src={icon(n.icon)} style={{ width: tb * 0.62, height: tb * 0.62, objectFit: "contain" }} />
        <span style={{ fontSize: tb * 0.5, color: T.text, whiteSpace: "nowrap" }}>{n.title}</span>
        {n.sub ? <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: tb * 0.38, color: T.muted, whiteSpace: "nowrap" }}>{n.sub}</span> : null}
      </div>
      <div style={{ padding: tb * 0.38 }}>{body}</div>
    </div>
  );
};
/** Wires between node sides, drawn in the graph's own coordinates, with a call running along each. */
const GraphWires: React.FC<{ w: number; h: number; nodes: GNode[]; edges: [number, number][]; on: (i: number) => number; t: number; scale?: number }> = ({ w, h, nodes, edges, on, t, scale = 1 }) => (
  <svg width={w} height={h} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
    {edges.map(([a, b], i) => {
      const A = nodes[a], B = nodes[b];
      const ax = A.x + A.w / 2, ay = A.y + A.h / 2, bx = B.x + B.w / 2, by = B.y + B.h / 2;
      const horiz = Math.abs(bx - ax) > Math.abs(by - ay);
      const p0 = horiz ? [bx > ax ? A.x + A.w : A.x, ay] : [ax, by > ay ? A.y + A.h : A.y];
      const p3 = horiz ? [bx > ax ? B.x : B.x + B.w, by] : [bx, by > ay ? B.y : B.y + B.h];
      const off = horiz ? (p3[0] - p0[0]) * 0.45 : (p3[1] - p0[1]) * 0.45;
      const p1 = horiz ? [p0[0] + off, p0[1]] : [p0[0], p0[1] + off];
      const p2 = horiz ? [p3[0] - off, p3[1]] : [p3[0], p3[1] - off];
      const d = `M${p0[0]} ${p0[1]} C${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]} ${p3[0]} ${p3[1]}`;
      const k = on(i);
      const len = Math.hypot(p3[0] - p0[0], p3[1] - p0[1]) * 1.2 + 4;
      const u = ((t + i * 0.37) / 1.4) % 1;
      const bez = (q: number, c: number) => (1 - q) ** 3 * p0[c] + 3 * (1 - q) ** 2 * q * p1[c] + 3 * (1 - q) * q * q * p2[c] + q ** 3 * p3[c];
      return (
        <g key={i}>
          <path d={d} fill="none" stroke="rgba(196,192,184,0.5)" strokeWidth={2 * scale} strokeLinecap="round" strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - k)} />
          {k > 0.98 ? <circle cx={bez(u, 0)} cy={bez(u, 1)} r={4.5 * scale} fill={T.accent} stroke={T.surface} strokeWidth={1.8 * scale} /> : null}
          <circle cx={p0[0]} cy={p0[1]} r={3 * scale} fill="#8f8b85" opacity={k} />
          <circle cx={p3[0]} cy={p3[1]} r={3 * scale} fill="#8f8b85" opacity={k} />
        </g>
      );
    })}
  </svg>
);

// ---- Template library (not built yet: design preview) -----------------------------------------
type Tpl = { name: string; desc: string; nodes: GNode[]; edges: [number, number][] };
// Thumbnails are drawn at 2× and scaled to the card (0.5).
const quad = (spec: [Kind, string, string, string[]][], edges: [number, number][]): { nodes: GNode[]; edges: [number, number][] } => ({
  nodes: spec.map(([kind, ic, title, lines], i) => ({ kind, icon: ic, title, lines, x: 24 + (i % 2) * 276, y: 22 + Math.floor(i / 2) * 176, w: 236, h: 150 })),
  edges,
});
const BUILDER: Tpl[] = [
  { name: "Ship a web app", desc: "Plan it, build it, test it live, ship it.", ...quad([["terminal", "terminal-claude.png", "Claude Code", ["> build the pricing page", "✓ 4 files changed"]], ["terminal", "codex.png", "Codex", ["> review the diff", "✓ 2 notes"]], ["task", "task.svg", "Launch", ["Pricing", "QA", "Ship"]], ["browser", "browser.png", "Preview", ["localhost:4321"]]], [[0, 1], [0, 2], [1, 3], [2, 3]]) },
  { name: "PR review & QA", desc: "Every pull request read, run and checked.", ...quad([["terminal", "codex.png", "Reviewer", ["> gh pr view 214", "✓ read 12 files"]], ["terminal", "terminal-shell.png", "Tests", ["$ npm test", "✓ 128 passed"]], ["note", "note.png", "Review notes", ["PR 214", "naming · edge case"]], ["browser", "browser.png", "Staging", ["staging.app"]]], [[0, 1], [0, 2], [1, 3]]) },
  { name: "Launch kit", desc: "Pricing page, launch copy, the checklist.", ...quad([["note", "note.png", "Launch copy", ["Headline", "3 lines of copy"]], ["terminal", "terminal-claude.png", "Writer", ["> tighten the copy", "✓ v3 saved"]], ["task", "task.svg", "Checklist", ["Copy", "Pricing", "Post"]], ["browser", "browser.png", "Landing", ["yourapp.com"]]], [[0, 1], [1, 3], [2, 3]]) },
];
const CREATOR: Tpl[] = [
  { name: "Channel autopilot", desc: "Write, schedule and post across your channels.", ...quad([["terminal", "terminal-claude.png", "Writer", ["> draft this week", "✓ 3 posts"]], ["browser", "browser.png", "Channels", ["your channels"]], ["note", "note.png", "Drafts", ["Mon · recap", "Wed · behind it"]], ["task", "task.svg", "Calendar", ["Mon 9:00", "Wed 9:00", "Fri 9:00"]]], [[0, 1], [0, 2], [2, 3], [3, 1]]) },
  { name: "Video studio", desc: "Brief, script, voice, edit, render.", ...quad([["note", "note.png", "Brief", ["One page", "60 seconds"]], ["terminal", "terminal-claude.png", "Editor", ["> cut v4", "✓ 152 s"]], ["scene", "blender.png", "Blender", []], ["terminal", "terminal-shell.png", "Render", ["✓ 2399/2399"]]], [[0, 1], [1, 3], [2, 3]]) },
  { name: "Newsletter", desc: "Research the week, draft it, send it.", ...quad([["browser", "browser.png", "Sources", ["12 links saved"]], ["terminal", "terminal-claude.png", "Researcher", ["> summarise the week", "✓ 6 stories"]], ["note", "note.png", "Issue #42", ["Top story", "Quick hits"]], ["task", "task.svg", "Send", ["Draft", "Proof", "Send"]]], [[0, 1], [1, 2], [2, 3]]) },
];
const RAIL_ICONS = ["terminal-claude.png", "codex.png", "opencode.png", "browser.png", "task.svg"];
const Templates: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const sec = f / FPS;
  const lead = TEMPLATES - TEMPL[0] + 8 / FPS;
  const cue = (w: string) => lead + wt("templates", w);
  const up = (t: number, d = 0.45) => interpolate(sec, [t, t + d], [0, 1], { ...clamp, easing: ease });
  const out = interpolate(sec, [dur - 0.35, dur], [1, 0], clamp);
  // The app window: rail on the left, the canvas beside it.
  const FX = 150, FY = 92, FW = 1620, FH = 900, RAIL = 74;
  const frame = up(0.0, 0.45);
  const OPEN_AT = cue("Pick") - 0.2;
  const lib = up(OPEN_AT, 0.45);
  const creator = up(cue("creators") - 0.1, 0.3);
  const CLICK = cue("creators") + 1.15;
  const drop = up(CLICK + 0.15, 0.4);
  const empty = 1 - up(OPEN_AT - 0.1, 0.3);
  const list = creator > 0.5 ? CREATOR : BUILDER;
  const swap = creator < 0.5 ? 1 - creator * 2 : (creator - 0.5) * 2;
  // Library modal, inside the window.
  const MX = FX + 190, MY = FY + 110, MW = 1260, MH = 690, SIDE = 230;
  const cardX = (i: number) => MX + SIDE + 30 + i * 330;
  const cardY = MY + 120;
  const useBtn: [number, number] = [cardX(0) + 250, cardY + 488];
  const emptyBtn: [number, number] = [FX + RAIL + (FW - RAIL) / 2, FY + FH / 2 + 56];
  const ptr: [number, number, number][] = [
    [0.6, FX + FW - 300, FY + FH - 160],
    [OPEN_AT - 0.45, emptyBtn[0], emptyBtn[1]],
    [cue("builders") - 0.2, MX + 110, MY + 137],
    [cue("creators") - 0.35, MX + 110, MY + 189],
    [cue("creators") + 0.7, useBtn[0], useBtn[1]],
    [dur, useBtn[0], useBtn[1]],
  ];
  const clicks = [OPEN_AT, cue("creators") - 0.1, CLICK];
  // The workdesk the template lands as (canvas coordinates inside the window).
  const tpl = CREATOR[0];
  const DK = 1.55; // the thumbnail's 2× layout, grown to canvas size
  const ox = FX + RAIL + 270, oy = FY + 150;
  const landed: GNode[] = tpl.nodes.map((n) => ({ ...n, x: ox + n.x * DK * 1.35, y: oy + n.y * DK, w: n.w * DK, h: n.h * DK }));
  const tLocal = sec;
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <Backdrop dim={0.88} blur={12} />
      {/* the window */}
      <div style={{ position: "absolute", left: FX, top: FY, width: FW, height: FH, borderRadius: 20, overflow: "hidden", border: `1px solid ${T.border}`, boxShadow: "0 40px 120px rgba(0,0,0,0.6)", opacity: frame, transform: `scale(${0.98 + 0.02 * frame})`, ...DOTS }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: RAIL, background: T.sidebar, borderRight: `1px solid ${T.border}`, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 26, gap: 16 }}>
          {RAIL_ICONS.map((ic) => (
            <div key={ic} style={{ width: 44, height: 44, borderRadius: 10, background: T.surfaceHover, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Img src={icon(ic)} style={{ width: 28, height: 28, objectFit: "contain" }} />
            </div>
          ))}
        </div>
        <div style={{ position: "absolute", left: RAIL + 28, top: 22, fontFamily: MONO, fontSize: 18, color: T.muted }}>
          {drop > 0.5 ? <>channel-autopilot <span style={{ color: T.text }}>/ main</span></> : <>new workdesk</>}
        </div>
        {/* empty state */}
        <div style={{ position: "absolute", left: RAIL, right: 0, top: FH / 2 - 90, textAlign: "center", fontFamily: FONT, opacity: empty }}>
          <div style={{ fontSize: 36, color: T.text, letterSpacing: -0.4 }}>Nothing on this canvas yet.</div>
          <div style={{ fontSize: 21, color: T.text2, marginTop: 12 }}>Add an agent, a browser or a note from the left bar.</div>
          <div style={{ display: "inline-block", marginTop: 34, padding: "12px 24px", borderRadius: 12, border: `1px solid ${T.borderHover}`, background: `rgba(196,192,184,${0.08 + 0.12 * interpolate(sec, [OPEN_AT - 0.4, OPEN_AT], [0, 1], clamp)})`, fontSize: 21, color: T.text }}>
            Start from a template
          </div>
        </div>
      </div>
      {/* the library */}
      <div style={{ position: "absolute", left: MX, top: MY, width: MW, height: MH, borderRadius: 18, background: "#1f1e1d", border: `1px solid ${T.borderHover}`, boxShadow: "0 40px 110px rgba(0,0,0,0.65)", overflow: "hidden", opacity: lib * (1 - drop), transform: `translateY(${(1 - lib) * 24}px) scale(${1 - 0.03 * drop})`, fontFamily: FONT }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: SIDE, background: T.sidebar, borderRight: `1px solid ${T.border}`, padding: "28px 18px", boxSizing: "border-box" }}>
          <div style={{ fontSize: 25, color: T.text, marginLeft: 8 }}>Templates</div>
          <div style={{ fontFamily: MONO, fontSize: 14, color: T.muted, margin: "26px 0 10px 8px", letterSpacing: 1.5 }}>CATEGORIES</div>
          {[["Builder", "terminal-claude.png"], ["Creator", "note.png"]].map(([c, ic], i) => {
            const active = i === 0 ? 1 - creator : creator;
            return (
              <div key={c} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 12px", borderRadius: 10, marginBottom: 6, background: `rgba(196,192,184,${0.12 * active})`, color: active > 0.5 ? T.text : T.text2, fontSize: 20 }}>
                <Img src={icon(ic)} style={{ width: 22, height: 22, objectFit: "contain", opacity: 0.9 }} />
                {c}
                <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 15, color: T.muted }}>3</span>
              </div>
            );
          })}
          <div style={{ position: "absolute", left: 26, bottom: 26, right: 18, fontSize: 15, color: T.muted, lineHeight: 1.45 }}>Each one opens as a workdesk, already wired.</div>
        </div>
        <div style={{ position: "absolute", left: SIDE + 30, top: 30, fontSize: 28, color: T.text }}>{creator > 0.5 ? "Creator" : "Builder"}</div>
        <div style={{ position: "absolute", left: SIDE + 30, top: 70, fontSize: 18, color: T.text2 }}>{creator > 0.5 ? "Make, schedule and publish, on repeat." : "Plan, build, check and ship."}</div>
        <div style={{ position: "absolute", right: 30, top: 34, width: 280, padding: "10px 16px", borderRadius: 10, border: `1px solid ${T.border}`, background: "#1a1918", fontSize: 17, color: T.muted }}>Search templates</div>
        {list.map((tp, i) => {
          const picked = creator > 0.5 && i === 0 ? interpolate(sec, [CLICK - 0.6, CLICK - 0.2], [0, 1], clamp) : 0;
          return (
            <div key={tp.name} style={{ position: "absolute", left: cardX(i) - MX, top: cardY - MY, width: 310, height: 535, borderRadius: 16, background: T.surface, border: `1px solid ${picked > 0 ? `rgba(196,192,184,${0.3 + 0.4 * picked})` : T.border}`, overflow: "hidden", opacity: swap * up(OPEN_AT + 0.1 + i * 0.08, 0.4) }}>
              <div style={{ position: "relative", height: 300, ...DOTS, borderBottom: `1px solid ${T.border}`, overflow: "hidden" }}>
                <div style={{ position: "absolute", left: 9, top: 51, width: 560, height: 380, transform: "scale(0.52)", transformOrigin: "0 0" }}>
                  <GraphWires w={560} h={380} nodes={tp.nodes} edges={tp.edges} on={() => 1} t={tLocal} scale={1.6} />
                  {tp.nodes.map((n, j) => (
                    <MiniWin key={j} n={n} on={1} t={tLocal} />
                  ))}
                </div>
              </div>
              <div style={{ padding: "20px 22px" }}>
                <div style={{ fontSize: 24, color: T.text }}>{tp.name}</div>
                <div style={{ fontSize: 17, color: T.text2, marginTop: 8, lineHeight: 1.4 }}>{tp.desc}</div>
              </div>
              <div style={{ position: "absolute", left: 22, right: 22, bottom: 20, display: "flex", alignItems: "center" }}>
                {tp.nodes.map((n, j) => (
                  <div key={j} style={{ width: 32, height: 32, borderRadius: 16, background: T.surfaceHover, border: `2px solid ${T.surface}`, marginLeft: j ? -8 : 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Img src={icon(n.icon)} style={{ width: 18, height: 18, objectFit: "contain" }} />
                  </div>
                ))}
                <span style={{ marginLeft: "auto", padding: "8px 16px", borderRadius: 9, fontSize: 17, background: picked > 0.5 ? T.accent : "rgba(196,192,184,0.1)", color: picked > 0.5 ? "#1a1918" : T.text, border: `1px solid ${T.borderHover}` }}>Use template</span>
              </div>
            </div>
          );
        })}
      </div>
      {/* …and it lands as a workdesk, already wired */}
      {drop > 0 ? (
        <>
          <GraphWires w={W} h={H} nodes={landed} edges={tpl.edges} on={(i) => up(CLICK + 0.5 + i * 0.12, 0.45)} t={tLocal} scale={1.5} />
          {landed.map((n, i) => (
            <MiniWin key={i} n={n} on={up(CLICK + 0.2 + i * 0.09, 0.4)} t={tLocal} prog={up(CLICK + 0.8, 1.2)} />
          ))}
          <div style={{ position: "absolute", left: FX + RAIL + (FW - RAIL) / 2, top: FY + FH - 70, transform: "translateX(-50%)", padding: "10px 20px", borderRadius: 12, background: "rgba(28,27,26,0.95)", border: `1px solid ${T.borderHover}`, fontFamily: FONT, fontSize: 19, color: T.text, opacity: up(CLICK + 0.9, 0.4), whiteSpace: "nowrap" }}>
            <span style={{ color: T.green }}>✓</span>&nbsp; Channel autopilot is ready · 4 nodes, wired
          </div>
        </>
      ) : null}
      {sec < CLICK + 0.45 ? <Pointer path={ptr} clicks={clicks} /> : null}
      <Badge text="Template library · design preview" on={frame} />
    </AbsoluteFill>
  );
};

// ---- Example workdesks (illustrative, not customer stories) -------------------------------------
type Ex = { kicker: string; who: string; line: string; word: string; nodes: GNode[]; edges: [number, number][]; steps: string[]; result: string; loop?: boolean };
const exq = (spec: [Kind, string, string, string, string[]][], edges: [number, number][]) => ({
  nodes: spec.map(([kind, ic, title, sub, lines], i) => ({ kind, icon: ic, title, sub, lines, x: 12 + (i % 2) * 190, y: 14 + Math.floor(i / 2) * 146, w: 172, h: 126 })),
  edges,
});
const EXAMPLES_SET: Ex[] = [
  {
    kicker: "BUILDER", who: "A solo founder", line: "ships an app", word: "founder",
    ...exq([["terminal", "terminal-claude.png", "Claude Code", "builds", ["> pricing page", "✓ 4 files"]], ["terminal", "codex.png", "Codex", "reviews", ["> review diff", "✓ 2 notes"]], ["terminal", "opencode.png", "OpenCode", "tests", ["$ npm test", "✓ 128 passed"]], ["browser", "browser.png", "Browser", "live", ["localhost:4321"]]], [[0, 1], [0, 2], [1, 3], [2, 3]]),
    steps: ["Plan the build", "Build and review", "Test it", "Check it live"], result: "✓ shipped",
  },
  {
    kicker: "CREATOR", who: "A creator", line: "runs a channel that posts itself", word: "creator",
    ...exq([["terminal", "terminal-claude.png", "Writer", "drafts", ["> this week's posts", "✓ 3 drafts"]], ["note", "note.png", "Drafts", "note", ["Mon · recap", "Wed · behind it", "Fri · story"]], ["task", "task.svg", "Calendar", "task", ["Mon 9:00", "Wed 9:00", "Fri 9:00"]], ["browser", "browser.png", "Channels", "posts", ["your channels"]]], [[0, 1], [1, 2], [2, 3], [0, 3]]),
    steps: ["Draft from your notes", "Schedule the week", "Post everywhere", "See what landed"], result: "✓ posted",
  },
  {
    kicker: "INVESTOR", who: "My stocks", line: "read, revise, check, again", word: "investor",
    ...exq([["chart", "browser.png", "Market data", "browser", ["Watchlist · 30d", "+4.2%"]], ["terminal", "terminal-claude.png", "Analyst", "agent", ["> read today's signals", "✓ 3 changes"]], ["note", "note.png", "Bets", "note", ["Thesis · sizes", "2 revised"]], ["chart", "terminal-shell.png", "ROI", "roi.py", ["portfolio", "+11.8%"]]], [[0, 1], [1, 2], [2, 3], [3, 1]]),
    steps: ["Read signals", "Revise bets", "Analyse ROI", "Reiterate"], result: "↻ again tomorrow", loop: true,
  },
  {
    kicker: "STUDIO", who: "A studio", line: "turns one brief into a finished film", word: "studio",
    ...exq([["note", "note.png", "Brief", "note", ["Launch film", "60–150 s"]], ["terminal", "terminal-claude.png", "Editor", "agent", ["> cut v4", "✓ 152 s"]], ["scene", "blender.png", "Blender", "3D", []], ["terminal", "terminal-shell.png", "Render", "film", ["render 2399/2399", "✓ film.mp4"]]], [[0, 1], [1, 2], [1, 3], [2, 3]]),
    steps: ["Brief", "Script and edit", "3D scenes", "Render"], result: "✓ film.mp4",
  },
];
const Examples: React.FC<{ dur: number }> = ({ dur }) => {
  const f = useCurrentFrame();
  const sec = f / FPS;
  const lead = EXAMPLES - EXAMPLE[0] + 8 / FPS;
  const up = (t: number, d = 0.45) => interpolate(sec, [t, t + d], [0, 1], { ...clamp, easing: ease });
  const out = interpolate(sec, [dur - 0.35, dur], [1, 0], clamp);
  const CW = 414, GAP = 22, X0 = (W - (4 * CW + 3 * GAP)) / 2, Y0 = 118, CH = 860;
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <Backdrop dim={0.88} blur={12} />
      {EXAMPLES_SET.map((ex, i) => {
        const t0 = lead + wt("examples", ex.word) - 0.35;
        const on = up(t0, 0.5);
        const x0 = X0 + i * (CW + GAP);
        // Steps go one after another; the investor's loop starts over after "Reiterate".
        const stepT = (k: number) => t0 + 0.7 + k * 0.42;
        const cycle = ex.loop ? Math.max(0, sec - stepT(4)) : 0;
        const again = ex.loop && cycle > 0.35 ? Math.floor((cycle - 0.35) / 2.1) + 1 : 0;
        const stepAt = (k: number) => (again ? stepT(4) + 0.35 + (again - 1) * 2.1 + 0.25 + k * 0.42 : stepT(k));
        return (
          <div key={ex.who} style={{ position: "absolute", left: x0, top: Y0, width: CW, height: CH, borderRadius: 22, background: "rgba(31,30,29,0.94)", border: `1px solid ${T.border}`, boxShadow: "0 30px 80px rgba(0,0,0,0.5)", overflow: "hidden", opacity: on, transform: `translateY(${(1 - on) * 22}px)`, fontFamily: FONT }}>
            <div style={{ padding: "26px 28px 0" }}>
              <div style={{ fontFamily: MONO, fontSize: 15, letterSpacing: 2, color: T.muted }}>{ex.kicker}</div>
              <div style={{ fontSize: 31, color: T.text, marginTop: 10, letterSpacing: -0.3 }}>{ex.who}</div>
              <div style={{ fontSize: 19, color: T.text2, marginTop: 6 }}>{ex.line}</div>
            </div>
            <div style={{ position: "absolute", left: 18, top: 150, width: CW - 36, height: 304, borderRadius: 14, border: `1px solid ${T.border}`, overflow: "hidden", ...DOTS }}>
              <GraphWires w={CW - 36} h={304} nodes={ex.nodes} edges={ex.edges} on={(k) => up(t0 + 0.45 + k * 0.1, 0.4)} t={sec} />
              {ex.nodes.map((n, j) => (
                <MiniWin key={j} n={n} on={up(t0 + 0.2 + j * 0.08, 0.4)} t={sec} prog={up(t0 + 0.6 + j * 0.3, 0.8)} />
              ))}
            </div>
            <div style={{ position: "absolute", left: 28, right: 28, top: 482 }}>
              {ex.steps.map((st, k) => {
                const doneK = sec >= stepAt(k) + 0.42;
                const active = sec >= stepAt(k) && !doneK;
                return (
                  <div key={k} style={{ display: "flex", alignItems: "center", gap: 14, height: 54, borderBottom: k < 3 ? `1px solid ${T.border}` : "none" }}>
                    <span style={{ width: 26, height: 26, borderRadius: 13, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontFamily: MONO, border: `1.5px solid ${doneK ? T.green : active ? T.accent : T.borderHover}`, background: doneK ? "rgba(74,222,128,0.16)" : "transparent", color: doneK ? T.green : T.muted }}>
                      {doneK ? "✓" : ex.loop && k === 3 ? "↻" : k + 1}
                    </span>
                    <span style={{ fontSize: 20, color: doneK || active ? T.text : T.text2 }}>{st}</span>
                    {active ? <span style={{ marginLeft: "auto", fontFamily: MONO, fontSize: 14, color: T.accent }}>running</span> : null}
                  </div>
                );
              })}
            </div>
            {ex.loop ? (
              <svg width="40" height="200" style={{ position: "absolute", right: 14, top: 500, opacity: up(stepT(3), 0.4) }}>
                <path d="M10 186 C 34 186, 34 186, 34 150 L 34 30 C 34 12, 34 12, 14 12" fill="none" stroke="rgba(196,192,184,0.5)" strokeWidth="2" strokeDasharray="5 6" />
                <path d="M20 6 L 12 12 L 20 18" fill="none" stroke="rgba(196,192,184,0.7)" strokeWidth="2" />
              </svg>
            ) : null}
            <div style={{ position: "absolute", left: 28, bottom: 26, padding: "8px 14px", borderRadius: 10, fontFamily: MONO, fontSize: 17, color: ex.loop ? T.accent : T.green, background: ex.loop ? "rgba(196,192,184,0.08)" : "rgba(74,222,128,0.1)", border: `1px solid ${ex.loop ? T.borderHover : "rgba(74,222,128,0.35)"}`, opacity: up(stepT(4), 0.4) }}>
              {ex.result}
            </div>
          </div>
        );
      })}
      <Badge text="Example workdesks · illustrative" on={up(lead + 0.1, 0.5)} />
    </AbsoluteFill>
  );
};

// ---- Sound ---------------------------------------------------------------------
const CLICKS: number[] = [];
for (const sh of SHOTS) {
  if (!sh.take) continue;
  const speed = sh.speed ?? 1;
  for (const [t, kind] of TAKES[sh.take].pointer as [number, string, number, number][]) {
    if (kind !== "click" && kind !== "down") continue;
    const outT = sh.at + (t - (sh.from ?? 0)) / speed;
    if (outT >= sh.at && outT < sh.at + sh.dur) CLICKS.push(outT);
  }
}
CLICKS.push(NEEDS[0] + (NEEDS[1] - NEEDS[0] + 8 / FPS) - 1.25); // Pro, in the Needs you panel
CLICKS.push(DONE[0] + (DONE[1] - DONE[0] + 8 / FPS) - 0.55); // See the changes
CLICKS.push(TEMPLATES + wt("templates", "Pick") - 0.2); // Start from a template
CLICKS.push(TEMPLATES + wt("templates", "creators") - 0.1); // Creator
CLICKS.push(TEMPLATES + wt("templates", "creators") + 1.15); // Use template

const Custom: React.FC<{ span: [number, number]; children: (dur: number) => React.ReactNode }> = ({ span, children }) => {
  const dur = span[1] - span[0] + 8 / FPS;
  return (
    <Sequence from={s(span[0]) - 8} durationInFrames={s(span[1] - span[0]) + 8}>
      {children(dur)}
    </Sequence>
  );
};

const Master: React.FC = () => {
  const total = s(TOTAL_SEC);
  return (
    <AbsoluteFill style={{ background: BG }}>
      <Sequence durationInFrames={s(HANDOFF)}>
        <OffthreadVideo src={staticFile("launch/handoff.mp4")} muted />
      </Sequence>
      {SHOTS.map((sh, i) => {
        const xf = sh.xf ?? XF;
        return (
          <Sequence key={i} from={Math.max(0, s(sh.at) - xf)} durationInFrames={s(sh.dur) + xf}>
            <ShotView shot={sh} />
          </Sequence>
        );
      })}
      <Custom span={STACK}>{() => <Stack />}</Custom>
      <Custom span={WIRES}>{(d) => <Wires dur={d} />}</Custom>
      <Custom span={NEEDS}>{(d) => <NeedsYou dur={d} />}</Custom>
      <Custom span={DONE}>{(d) => <DonePopup dur={d} />}</Custom>
      <Custom span={TRAIL}>{() => <Trail />}</Custom>
      <Custom span={MEMORY}>{(d) => <Memory dur={d} />}</Custom>
      <Custom span={TEMPL}>{(d) => <Templates dur={d} />}</Custom>
      <Custom span={EXAMPLE}>{(d) => <Examples dur={d} />}</Custom>
      <Sequence from={s(END_AT)} durationInFrames={total - s(END_AT)}>
        <EndCard />
      </Sequence>

      {/* Voice, split at word boundaries where a shot needs room. */}
      {VOICE.map((v, i) => (
        <Sequence key={i} from={s(v.at)} durationInFrames={v.to === null ? undefined : s(v.to - v.from)}>
          <Audio src={staticFile(`launch/vo/${v.id}.wav`)} startFrom={s(v.from)} endAt={v.to === null ? undefined : s(v.to)} />
        </Sequence>
      ))}

      {/* Score: picks up where the overload scene left it (cue position ~40 s). */}
      <Audio src={staticFile("launch/music.mp3")} startFrom={s(40)} volume={(f) => 0.06 * interpolate(f, [0, s(2.5), total - s(3), total - 1], [0, 1, 1, 0], clamp)} />

      {/* One soft air move into the workdesk; the Blender scene's soft pop under each click. */}
      <Sequence from={s(HANDOFF - 0.5)}>
        <Audio src={staticFile("launch/sfx/whoosh-short.mp3")} volume={0.1} />
      </Sequence>
      {CLICKS.map((t, i) => (
        <Sequence key={i} from={s(t)} durationInFrames={s(0.55)}>
          <Audio src={staticFile("launch/sfx/pop.mp3")} volume={0.32} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

const Root: React.FC = () => (
  <>
    <Composition id="TacitLaunchProduct" component={Master} durationInFrames={s(TOTAL_SEC)} fps={FPS} width={W} height={H} />
  </>
);
registerRoot(Root);

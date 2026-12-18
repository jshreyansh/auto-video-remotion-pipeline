/**
 * Feynest Launch Film v6.5 (Cut 5 — VO-Free, GTA 6 Main-Drop & Bar-Locked,
 * Viral-Reel Captions, Dead-Zone Frosted-Glass Callout Capsules, Feynman L-Cut Finale).
 *
 * - Frames are 24 fps and half-open: [start, end) means `end` is the first frame of the next shot.
 * - REVEAL_FRAME (838) anchors to GTA 6 mainDropSeconds (~48.74 s, full -5 dB bass/groove explosion);
 *   "So we built a desk." dissolves smoothly across the 2-beat pickup and unveils T1 directly on the drop.
 * - All product transitions after REVEAL_FRAME align to the 125.98 BPM bar / 8-count grid (1 bar = 45.72 f).
 * - Feynman's voice L-cuts across the 3D Blender ident ("It just happens they got interested in this thing,
 *   and they learned all this stuff. They're just people.") — voice-only over the ident, then music swells
 *   for the metallic snap-shut + Feynest lockup.
 * - After any edit run: node productions/tacit-launch/scripts/check-v62-timeline.mjs
 */
import type {CameraMove, Region, TopCalloutCue} from './v62-components';

export const FPS = 24;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const SAMPLE_RATE = 48000;
export const TOTAL_FRAMES = 3380; // 140.8333 s = 2:20.8 = 6,760,000 samples
export const REVEAL_FRAME = 838; // GTA 6 full -5 dB main drop (48.74 s) = first frame of T1 desk reveal
export const DISSOLVE_FRAMES = 8;

export type Frames = readonly [start: number, end: number];
export type Status = 'measured' | 'provisional';
export type TakeId = 'T1' | 'T2' | 'T3' | 'T4' | 'T5' | 'T6' | 'T7' | 'T8';
type Base = {n: number; id: string; frames: Frames; /** music energy 0-10, [from, to] */ energy: readonly [number, number]};
export type ClipShot = Base & {kind: 'clip'; src: string; /** first clip frame used */ clipIn: number; playbackRate?: number; tag?: string};
export type CardShot = Base & {kind: 'card'; text: string; chatBox?: boolean; unveilOut?: boolean};
/** dissolveIn: hold the previous take under this one for that many frames, so takes need that much spare tail. */
export type ProductShot = Base & {kind: 'product'; take: TakeId; dissolveIn: number; unveilIn?: number; callouts?: readonly TopCalloutCue[]};
export type IdentShot = Base & {kind: 'ident' | 'lockup'};
export type Shot = ClipShot | CardShot | ProductShot | IdentShot;

const CLIPS = 'launch/clips-v62';
const SFX_DIR = 'launch/sfx-v62';
const V62_TAKES = 'launch/takes-v62';
const V63_TAKES = 'launch/takes-v63';

export const SHOTS: readonly Shot[] = [
  // Act I — Tight cinematic opening -> 0.96s direct crack zoom riding the 2-beat pickup into the -5 dB main drop
  {n: 1, id: 'ironman', kind: 'clip', frames: [0, 96], src: `${CLIPS}/01_ironman.mp4`, clipIn: 0, energy: [5, 5]},
  {n: 2, id: 'card-promised', kind: 'card', frames: [96, 134], text: 'We were promised this.', energy: [5, 5]},
  {n: 3, id: 'card-settled', kind: 'card', frames: [134, 178], text: 'We settled for this.', chatBox: true, energy: [3, 3]},
  {n: 4, id: 'collison', kind: 'clip', frames: [178, 323], src: `${CLIPS}/02_collison.mp4`, clipIn: 0, tag: 'John Collison, Stripe', energy: [3, 3]},
  {n: 5, id: 'card-one-box', kind: 'card', frames: [323, 360], text: 'One box became twenty.', energy: [4, 4]},
  // Sped up to 2.34x (5.00s frantic chaos escalation, ending cleanly on exact pre-slump frame 287).
  {n: 6, id: 'overload', kind: 'clip', frames: [360, 480], src: `${CLIPS}/03_overload.mp4`, clipIn: 7, playbackRate: 2.34, energy: [4, 7]},
  {n: 7, id: 'michael-scott', kind: 'clip', frames: [480, 601], src: `${CLIPS}/04_michael_scott.mp4`, clipIn: 0, tag: 'Michael Scott, Regional Manager', energy: [2, 2]},
  {n: 8, id: 'slump', kind: 'clip', frames: [601, 636], src: `${CLIPS}/05_slump.mp4`, clipIn: 0, energy: [2, 2]},
  {n: 9, id: 'ive', kind: 'clip', frames: [636, 704], src: `${CLIPS}/06_jony_ive_order.mp4`, clipIn: 0, tag: 'Jony Ive', energy: [2, 3]},
  {n: 10, id: 'handoff', kind: 'clip', frames: [704, 776], src: `${CLIPS}/07_handoff.mp4`, clipIn: 0, energy: [3, 4]},
  {n: 11, id: 'card-built-a-desk', kind: 'card', frames: [776, 838], text: 'So we built a desk.', unveilOut: true, energy: [4, 7]},

  // Act II & III — Quantized to 125.98 BPM bar / 8-count grid from Bar 0 = frame 838 (main drop 48.74s)
  {n: 12, id: 'desk-reveal', kind: 'product', frames: [838, 998], take: 'T1', dissolveIn: 0, unveilIn: 14, energy: [9, 9]}, // Bar 0 -> Bar 3.5 (6.67s @ 2.85x, no top text — clean reveal)
  {n: 13, id: 'jobs', kind: 'clip', frames: [998, 1070], src: `${CLIPS}/08_jobs.mp4`, clipIn: 0, tag: 'Steve Jobs', energy: [5, 5]},
  {n: 14, id: 'card-think-in-space', kind: 'card', frames: [1070, 1113], text: 'Think in space.', energy: [6, 6]},
  {
    n: 15, id: 'canvas-sketch', kind: 'product', frames: [1113, 1364], take: 'T2', dissolveIn: 0, energy: [7, 8],
    callouts: [{tag: 'Spatial Canvas', text: 'Draw, wire, and watch your system update live.', startFrame: 6, endFrame: 238, position: 'top-center'}],
  }, // Bar 6 -> Bar 11.5 (10.46s @ 1.5x)
  {n: 16, id: 'boris', kind: 'clip', frames: [1364, 1530], src: `${CLIPS}/09_boris_thousands.mp4`, clipIn: 0, tag: 'Boris Cherny, Claude Code', energy: [5, 5]},
  {n: 17, id: 'card-put-them-to-work', kind: 'card', frames: [1530, 1570], text: 'Put them to work.', energy: [7, 7]},
  // 4-shot workflow run cutting cleanly on 8-count / bar boundaries (Bar 16 -> 20 -> 24 -> 28 -> 31.5)
  {
    n: 18, id: 'chat-terminal', kind: 'product', frames: [1570, 1753], take: 'T3', dissolveIn: 0, energy: [8, 9],
    callouts: [{tag: 'Any Agent', text: 'Claude, Codex, Antigravity — or any CLI.', startFrame: 6, endFrame: 172, position: 'top-center'}],
  }, // Bar 16 -> 20 (7.625s @ 1.4x)
  {
    n: 19, id: 'task-board', kind: 'product', frames: [1753, 1936], take: 'T4', dissolveIn: DISSOLVE_FRAMES, energy: [7, 8],
    callouts: [{tag: 'Task Board', text: 'One board. Agents only ping when they need you.', startFrame: 6, endFrame: 172, position: 'top-center'}],
  }, // Bar 20 -> 24 (7.625s @ 1.0x)
  {
    n: 20, id: 'grid-canvas', kind: 'product', frames: [1936, 2119], take: 'T5', dissolveIn: DISSOLVE_FRAMES, energy: [8, 8],
    callouts: [{tag: 'Grid & Canvas', text: 'Grid for focus. Canvas to explore.', startFrame: 6, endFrame: 172, position: 'top-center'}],
  }, // Bar 24 -> 28 (7.625s @ 1.6x)
  {
    n: 21, id: 'usage', kind: 'product', frames: [2119, 2279], take: 'T6', dissolveIn: DISSOLVE_FRAMES, energy: [6, 7],
    callouts: [{tag: 'Multi-Account', text: 'Multiple accounts, one desk. Rotate limits automatically.', startFrame: 6, endFrame: 150, position: 'top-center'}],
  }, // Bar 28 -> 31.5 (6.67s @ 1.0x)
  {n: 22, id: 'karpathy', kind: 'clip', frames: [2279, 2443], src: `${CLIPS}/10_karpathy.mp4`, clipIn: 0, tag: 'Andrej Karpathy', energy: [5, 5]},
  {n: 23, id: 'card-shows-you', kind: 'card', frames: [2443, 2484], text: 'So it shows you.', energy: [6, 6]},
  {
    n: 24, id: 'walkthrough', kind: 'product', frames: [2484, 2758], take: 'T7', dissolveIn: 0, energy: [7, 8],
    callouts: [{tag: 'Walkthrough', text: 'Live visual walkthroughs of everything agents build.', startFrame: 6, endFrame: 260, position: 'top-center'}],
  }, // Bar 36 -> 42 (11.42s @ 1.18x)
  {
    n: 25, id: 'memory', kind: 'product', frames: [2758, 2918], take: 'T8', dissolveIn: DISSOLVE_FRAMES, energy: [8, 7],
    callouts: [
      {tag: 'Shared Memory', text: 'Shared memory across every agent.', startFrame: 6, endFrame: 72, position: 'top-center'},
      {tag: 'Memory Curator', text: 'A curator cleans and compounds it for next time.', startFrame: 76, endFrame: 154, position: 'top-center'},
    ],
  }, // Bar 42 -> 45.5 (6.67s @ 1.0x), straight into Feynman

  // Finale — Feynman deeply ducks the music over the 2964-3010 splice, then swells into full 3D Blender ident + upgraded lockup
  {n: 26, id: 'feynman', kind: 'clip', frames: [2918, 3028], src: `${CLIPS}/11_feynman_miracle.mp4`, clipIn: 0, tag: 'Richard Feynman', energy: [3, 4]},
  {n: 27, id: 'ident', kind: 'ident', frames: [3028, 3268], energy: [6, 9]},
  {n: 28, id: 'lockup', kind: 'lockup', frames: [3268, 3380], energy: [9, 0]},
];

export const shotById = (id: string): Shot => {
  const s = SHOTS.find((x) => x.id === id);
  if (!s) throw Error(`Unknown shot ${id}`);
  return s;
};

/* ---------------------------------------------------------------- ending */

/**
 * The mark locks on source frame 212. From frame 233 the top of the picture crops it, so the clip plays
 * 0-212 and then holds 212 to frame 239.
 */
export const IDENT = {
  src: `${CLIPS}/12_blender_ident_full.mp4`,
  stillSrc: `${CLIPS}/12_blender_mark_locked.png`,
  identFrames: 240,
  lockupFrames: 112,
  lockFrame: 212,
  lockFilmFrame: 3028 + 212,
  holdFrames: 27,
  markBounds: {x: 524, y: 84, width: 756, height: 817},
  finaleRegion: {x: -58, y: -48, width: 1920, height: 1080},
  brand: 'Feynest',
  headline: 'A Visual Workdesk for Building with AI',
  url: 'feynest.si',
} as const;

/* ---------------------------------------------------------------- voices */

export type Voice = {
  id: string; src: string; at: number; durationFrames: number; text: string;
  /** Speech inside the file, in seconds, from a 10 ms envelope of the finished WAV. */
  speech: readonly [number, number];
  /** Per-speaker music duck depth in dB. Deep duck (-13 dB) used ONLY on Feynman. */
  duckDb: number;
  status: Status;
};
/** All ~-16 LUFS, peaks <= -2.9 dBTP, 48 kHz stereo. Play at unity. Mute the picture clips. */
export const VOICES: readonly Voice[] = [
  {id: 'collison', src: `${CLIPS}/02_collison.wav`, at: 178, durationFrames: 145, speech: [0.03, 6.03], duckDb: -7.5, status: 'measured', text: 'We still enter text into text boxes, you know, literally the same as terminals from the 1970s.'},
  {id: 'michael-scott', src: `${CLIPS}/04_michael_scott.wav`, at: 480, durationFrames: 121, speech: [0.03, 5.0], duckDb: -7.5, status: 'measured', text: 'I knew exactly what to do. But in a much more real sense, I had no idea what to do.'},
  // Starts on Jony Ive's face and carries cleanly over handoff.
  {id: 'ive', src: `${CLIPS}/06_jony_ive_order_audio.wav`, at: 636, durationFrames: 142, speech: [0.1, 5.79], duckDb: -7.5, status: 'measured', text: 'My goal, and our goal collectively, has been to bring order to chaos.'},
  {id: 'jobs', src: `${CLIPS}/08_jobs.wav`, at: 998, durationFrames: 72, speech: [0.08, 2.77], duckDb: -7.5, status: 'measured', text: 'A computer has always been a bicycle of the mind.'},
  {id: 'boris', src: `${CLIPS}/09_boris_thousands.wav`, at: 1364, durationFrames: 166, speech: [0.0, 6.81], duckDb: -7.5, status: 'measured', text: 'I think currently probably like a few hundred agents going. Usually every night I have like a few thousand that are doing deeper work.'},
  {id: 'karpathy', src: `${CLIPS}/10_karpathy.wav`, at: 2279, durationFrames: 164, speech: [0.0, 6.61], duckDb: -7.5, status: 'measured', text: "Reading text is effortful and it's not fun, but looking at stuff is fun, and it's just kind of like a highway to your brain."},
  // Deep duck (-13 dB) gives Feynman weight over the 2964-3010 splice, L-cuts voice-only across the Blender ident
  // through "They're just people." (frame 3196 = ident 7.0s), then swells music cleanly into the 3D mark lock (3240).
  {id: 'feynman', src: `${CLIPS}/11_feynman_miracle.wav`, at: 2918, durationFrames: 278, speech: [0.12, 11.35], duckDb: -13, status: 'measured', text: "I was an ordinary person who studied hard. There's no miracle people. It just happens they got interested in this thing, and they learned all this stuff. They're just people."},
];

const round = (x: number, d = 3) => Math.round(x * 10 ** d) / 10 ** d;
export type SpeechInterval = {id: string; start: number; end: number; startFrame: number; endFrame: number};
export const SPEECH_INTERVALS: readonly SpeechInterval[] = VOICES.map((v) => ({
  id: v.id,
  start: round(v.at / FPS + v.speech[0]), end: round(v.at / FPS + v.speech[1]),
  startFrame: v.at + Math.floor(v.speech[0] * FPS), endFrame: v.at + Math.ceil(v.speech[1] * FPS),
}));

/* ------------------------------------------------------------- narration */
// Cut 3 is intentionally VO-free (Pass 2 adds Apple-ad floating kinetic text after Pass 1 picture approval).
export type NarrationLine = {shot: string; text: string; sentences: readonly string[]; wordCount: number; startFrame: number; endFrame: number; start: number; end: number};
export const NARRATION: readonly NarrationLine[] = [];
export const NARRATION_WORD_COUNT = 0;

/* ---------------------------------------------------------------- camera */

export const SOURCE_WIDTH = 3200;
export const SOURCE_HEIGHT = 1800;
export const FULL: Region = [0, 0, SOURCE_WIDTH];
/** 3200x1800 -> 1920x1080 allows up to ~1.88x (1700 px) while remaining razor-sharp. */
export const MIN_REGION_WIDTH = 1700;
export const regionAround = (cx: number, cy: number, width = 2100): Region => {
  const w = Math.min(SOURCE_WIDTH, Math.max(MIN_REGION_WIDTH, width)), h = (w * 9) / 16;
  return [Math.min(SOURCE_WIDTH - w, Math.max(0, cx - w / 2)), Math.min(SOURCE_HEIGHT - h, Math.max(0, cy - h / 2)), w];
};

export type TakeSpec = {
  shot: string;
  src: string;
  pointerSrc: string;
  filmSeconds: number;
  sourceIn: number;
  playbackRate: number;
  move?: CameraMove;
  moves?: readonly CameraMove[];
  target?: string;
  note: string;
  status: Status;
};

const T4_NEEDS_YOU = regionAround(2240, 740, 1850);
const T8_FRIDAY_CARD = regionAround(1335, 510, 1720);
const T8_DETAIL_SIDEBAR = regionAround(2660, 620, 1720);

export const TAKES: Readonly<Record<TakeId, TakeSpec>> = {
  T1: {
    shot: 'desk-reveal',
    src: `${V63_TAKES}/T1.mp4`,
    pointerSrc: `${V63_TAKES}/T1.pointer.json`,
    filmSeconds: 28.208,
    sourceIn: 2.8,
    playbackRate: 2.85,
    status: 'measured',
    note: 'Complete 2.85x hero reveal (2.8s -> 21.8s): organic Lantern 2 war room -> Manager "Visualize and walk through" -> live diagram draw -> walkthrough tour stops 1/4, 2/4, 3/4 before Steve Jobs.',
  },
  T2: {
    shot: 'canvas-sketch',
    src: `${V63_TAKES}/T2.mp4`,
    pointerSrc: `${V63_TAKES}/T2.pointer.json`,
    filmSeconds: 25.313,
    sourceIn: 2.2,
    playbackRate: 1.5,
    status: 'measured',
    note: 'Trimmed idle start/end at 1.5x: sprawling mixed-node spatial system -> Pen circle + Arrow wire -> live agent diff, browser update & diagram draw.',
  },
  T3: {
    shot: 'chat-terminal',
    src: `${V63_TAKES}/T3.mp4`,
    pointerSrc: `${V63_TAKES}/T3.pointer.json`,
    filmSeconds: 12.0,
    sourceIn: 0.5,
    playbackRate: 1.4,
    status: 'measured',
    note: '1.4x fleet burst: Manager prompt spawns 8 new workers + 3 browsers across the organic canvas, worker tray ticks up, silky pan over glowing wires.',
  },
  T4: {
    shot: 'task-board',
    src: `${V62_TAKES}/T4.mp4`,
    pointerSrc: `${V62_TAKES}/T4.pointer.json`,
    filmSeconds: 15.375,
    sourceIn: 3.25,
    playbackRate: 1.0,
    status: 'measured',
    moves: [
      {from: FULL, to: T4_NEEDS_YOU, startFrame: 28, endFrame: 62, easing: 'bezier'},
      {from: T4_NEEDS_YOU, to: FULL, startFrame: 126, endFrame: 162, easing: 'quintic'},
    ],
    target: 'Needs you card (2112-2500, 695-980)',
    note: 'Starts cleanly on open Task Board, zooms straight onto Needs you card as option is clicked & submitted, then pulls back to show card moving to Working.',
  },
  T5: {
    shot: 'grid-canvas',
    src: `${V63_TAKES}/T5.mp4`,
    pointerSrc: `${V63_TAKES}/T5.pointer.json`,
    filmSeconds: 13.646,
    sourceIn: 0.55,
    playbackRate: 1.6,
    status: 'measured',
    note: '1.6x rhythm: Canvas (Manager + Index bar open) -> Grid Overview -> agent tabs + YouTube, YC, a16z browser tabs -> back to Canvas -> floating detached Manager.',
  },
  T6: {
    shot: 'usage',
    src: `${V62_TAKES}/T6.mp4`,
    pointerSrc: `${V62_TAKES}/T6.pointer.json`,
    filmSeconds: 14.396,
    sourceIn: 4.2,
    playbackRate: 1.0,
    status: 'measured',
    move: {from: FULL, to: regionAround(1680, 560, 2100), startFrame: 18, endFrame: 56, easing: 'bezier'},
    target: 'Connected sign-ins multi-account cards and glowing activity heatmap',
    note: 'Masked accounts (4 signed in, 2 API) with smooth guided zoom onto account rotation row.',
  },
  T7: {
    shot: 'walkthrough',
    src: `${V63_TAKES}/T1.mp4`,
    pointerSrc: `${V63_TAKES}/T1.pointer.json`,
    filmSeconds: 28.208,
    sourceIn: 13.8,
    playbackRate: 1.18,
    status: 'measured',
    note: 'Calm guided 4-stop walkthrough from T1 (How Lantern works 1/4 -> 4/4) directly answering Karpathy.',
  },
  T8: {
    shot: 'memory',
    src: `${V62_TAKES}/T8.mp4`,
    pointerSrc: `${V62_TAKES}/T8.pointer.json`,
    filmSeconds: 19.833,
    sourceIn: 9.2,
    playbackRate: 1.0,
    status: 'measured',
    moves: [
      {from: FULL, to: T8_FRIDAY_CARD, startFrame: 6, endFrame: 36, easing: 'bezier'},
      {from: T8_FRIDAY_CARD, to: T8_DETAIL_SIDEBAR, startFrame: 52, endFrame: 88, easing: 'bezier'},
    ],
    target: 'Friday calls move to 3pm card (1335, 800) -> right-side detail sidebar (2580, 680)',
    note: '2-step guided zoom: focuses Friday calls move to 3pm card on click (frame 42), then glides directly to the opened detail sidebar on the right.',
  },
};

/* ----------------------------------------------------------------- sound */

/** `peak` is the measured delay from the start of the file to the sound you hear, in frames. */
export const SFX = {
  pop: {src: `${SFX_DIR}/pop.mp3`, seconds: 1.07, peak: 2},
  click: {src: `${SFX_DIR}/click.mp3`, seconds: 0.13, peak: 0},
  whoosh: {src: `${SFX_DIR}/whoosh-short.mp3`, seconds: 0.47, peak: 4},
  keyTick: {src: `${SFX_DIR}/key-tick.wav`, seconds: 0.13, peak: 0},
  softThud: {src: `${SFX_DIR}/soft-thud.wav`, seconds: 0.42, peak: 0},
  penScratch: {src: `${SFX_DIR}/pen-scratch.wav`, seconds: 1.35, peak: 1},
  logoLockClick: {src: `${SFX_DIR}/logo-lock-click.wav`, seconds: 0.45, peak: 2},
} as const;
export type SfxName = keyof typeof SFX;
export type SfxCue = {sfx: SfxName; hit: number; playAt: number; gain: number; why: string; status: Status};
const fixed = (sfx: SfxName, hit: number, gain: number, why: string): SfxCue => ({sfx, hit, playAt: hit - SFX[sfx].peak, gain, why, status: 'measured'});
export const OVERLOAD_WINDOWS = [36, 74, 104, 129, 158, 182, 213, 272] as const;

export const SFX_CUES: readonly SfxCue[] = [
  // Live typing ticks on "We settled for this." ChatGPT prompt box
  fixed('keyTick', 136, 0.28, 'typing starts in chat prompt box'),
  fixed('keyTick', 142, 0.24, 'typing tick 2'),
  fixed('keyTick', 148, 0.26, 'typing tick 3'),
  fixed('keyTick', 155, 0.24, 'typing tick 4'),
  fixed('keyTick', 162, 0.26, 'typing tick 5'),
  fixed('keyTick', 169, 0.22, 'typing tick 6'),
  fixed('pop', 327, 0.2, 'One box became twenty.'),
  ...OVERLOAD_WINDOWS.map((f, i) => fixed('pop', 360 + Math.round((f - 7) / 2.34), round(0.15 + (0.1 * i) / (OVERLOAD_WINDOWS.length - 1)), `window ${i + 1} arrives`)),
  fixed('softThud', 622, 0.6, 'his head meets the desk'),
  fixed('pop', 871, 0.22, 'Visualize and walk through submitted'),
  fixed('pop', 922, 0.2, 'Live architecture diagram wired and walkthrough begins'),
  fixed('penScratch', 1192, 0.35, 'Pen circles Thursday sticky in T2'),
  fixed('pop', 1270, 0.22, 'Week view agent receives wire and reacts live'),
  fixed('pop', 1616, 0.24, 'Manager spawns parallel worker fleet in T3'),
  fixed('click', 1830, 0.22, 'Move them to 3pm selected on Needs you card'),
  fixed('pop', 1855, 0.22, 'Needs you card submitted to Working'),
  fixed('click', 1961, 0.2, 'Canvas to Grid focus switch'),
  fixed('click', 2061, 0.2, 'Grid back to Canvas and Manager detach'),
  fixed('pop', 2532, 0.18, 'walkthrough tour stop 2'),
  fixed('pop', 2608, 0.18, 'walkthrough tour stop 3'),
  fixed('pop', 2684, 0.18, 'walkthrough tour stop 4'),
  fixed('pop', 2800, 0.22, 'Friday calls move to 3pm opened in Memory'),
];

/** Input for scripts/mix-v62-master.mjs. Paths are relative to productions/tacit-launch/. */
export const mixPlan = (musicGain = 0.34) => ({
  frames: TOTAL_FRAMES,
  fps: FPS,
  musicGain,
  dialogue: VOICES.map((v) => ({
    src: `public/${v.src}`,
    atFrame: v.at,
    durationFrames: v.durationFrames,
    sourceIn: 0,
    gain: 1,
    duckDb: v.duckDb,
  })),
  sfx: SFX_CUES.filter((c) => c.status === 'measured').map((c) => ({
    src: `public/${SFX[c.sfx].src}`,
    atFrame: c.playAt,
    duration: SFX[c.sfx].seconds,
    gain: c.gain,
  })),
  /** Light dip under Tony Stark's opening beat. */
  duckOnly: [{atFrame: 0, durationFrames: 96, duckDb: -3.5}],
});

/**
 * Tacit launch film: capacity -> scattered work (review cut).
 *
 * Editorial reconstruction, not a recording of the Tacit product. The browser
 * plate is a screenshot of this landing-page project; the terminal and cut
 * review are composed from the same launch-job story for motion approval.
 */

import React from "react";
import {
  AbsoluteFill,
  Audio,
  Composition,
  Img,
  Sequence,
  interpolate,
  registerRoot,
  staticFile,
  useCurrentFrame,
} from "remotion";

const FPS = 24;
const FRAMES = 330;
const W = 1920;
const H = 1080;
const font = "-apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif";
const mono = "'SFMono-Regular', Menlo, Consolas, monospace";
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

const ease = (frame: number, start: number, end: number) => {
  const t = interpolate(frame, [start, end], [0, 1], clamp);
  return t * t * (3 - 2 * t);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

type Surface = "terminal" | "browser" | "creative";

const WindowChrome: React.FC<{title: string; right: string; children: React.ReactNode; accent?: string}> = ({title, right, children, accent = "#a3a6aa"}) => (
  <div style={{width: 900, height: 610, overflow: "hidden", borderRadius: 18, background: "#0b0d10", border: "1px solid rgba(245,247,250,.22)", boxShadow: "0 45px 100px rgba(0,0,0,.72), 0 1px 0 rgba(255,255,255,.14) inset", fontFamily: font, color: "#f1f0ec"}}>
    <div style={{height: 54, display: "flex", alignItems: "center", gap: 18, padding: "0 19px", background: "linear-gradient(#1b1d21,#121417)", borderBottom: "1px solid #34383e"}}>
      <div style={{display: "flex", gap: 8}}>{["#ff6158", "#febc2e", "#29c840"].map(c => <div key={c} style={{width: 12, height: 12, borderRadius: 8, background: c, opacity: .78}} />)}</div>
      <div style={{fontSize: 16, letterSpacing: .2, color: "#d5d8dc", fontWeight: 600}}>{title}</div>
      <div style={{marginLeft: "auto", fontSize: 13, fontFamily: mono, color: accent, letterSpacing: .7}}>{right}</div>
    </div>
    {children}
  </div>
);

const Terminal: React.FC<{frame: number}> = ({frame}) => {
  const reveal = Math.max(0, Math.floor((frame - 38) / 12));
  const lines: {lead: string; main: string; color?: string}[] = [
    {lead: "$", main: "codex  ·  launch page", color: "#f0efea"},
    {lead: "→", main: "Reading app/PostStory.tsx", color: "#c9cbd0"},
    {lead: "→", main: "Updating layout for the launch", color: "#c9cbd0"},
    {lead: "+", main: "Responsive hero and motion states", color: "#a7d7bc"},
    {lead: "✓", main: "Change ready to review", color: "#a7d7bc"},
  ];
  return <WindowChrome title="Agent terminal" right="launch / working" accent="#99d1ab">
    <div style={{padding: "35px 39px", fontFamily: mono, fontSize: 20, lineHeight: 2.1, color: "#c4c7c9"}}>
      <div style={{fontSize: 13, letterSpacing: 2.4, textTransform: "uppercase", color: "#6f777e", marginBottom: 22}}>PROJECT  /  TACIT LANDING</div>
      {lines.map((line, i) => <div key={line.main} style={{opacity: i <= reveal ? 1 : .13, transform: `translateY(${i <= reveal ? 0 : 9}px)`, transition: "none", whiteSpace: "nowrap"}}>
        <span style={{color: line.lead === "+" || line.lead === "✓" ? "#65bd86" : "#90959c", marginRight: 18}}>{line.lead}</span>
        <span style={{color: line.color}}>{line.main}</span>
      </div>)}
      <div style={{height: 1, background: "#2e3438", margin: "35px 0 23px"}} />
      <div style={{display: "flex", justifyContent: "space-between", fontSize: 14, color: "#899198"}}><span>1 file changed</span><span>awaiting review · 00:12</span></div>
    </div>
  </WindowChrome>;
};

const Browser: React.FC<{frame: number}> = ({frame}) => {
  const checking = frame < 112;
  return <WindowChrome title="Browser" right={checking ? "checking page" : "page loaded"} accent={checking ? "#d5c18c" : "#9fd7b2"}>
    <div style={{height: 46, display: "flex", alignItems: "center", gap: 17, padding: "0 22px", color: "#bbc0c3", background: "#16191c", borderBottom: "1px solid #303337", fontSize: 16}}>
      <span>‹</span><span>›</span><span>↻</span>
      <div style={{height: 29, flex: 1, borderRadius: 8, background: "#26292d", display: "flex", alignItems: "center", paddingLeft: 14, fontFamily: mono, fontSize: 13, color: "#a7adb2"}}>localhost:3000 · launch preview</div>
    </div>
    <div style={{height: 510, overflow: "hidden", position: "relative", background: "#050506"}}>
      <Img src={staticFile("tacit-next/launch-page.png")} style={{width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", opacity: .96}} />
      <div style={{position: "absolute", right: 20, bottom: 20, display: "flex", alignItems: "center", gap: 9, padding: "8px 11px", background: "rgba(15,18,21,.88)", border: "1px solid rgba(255,255,255,.17)", borderRadius: 7, color: checking ? "#e1cc92" : "#a8ddb9", fontFamily: mono, fontSize: 12}}><span style={{width: 6, height: 6, background: checking ? "#d5b967" : "#83cc9d", borderRadius: 8}} />{checking ? "checking responsive view" : "preview updated"}</div>
    </div>
  </WindowChrome>;
};

const Creative: React.FC<{frame: number}> = ({frame}) => (
  <WindowChrome title="Launch film" right="cut 02 / review" accent="#cfadd7">
    <div style={{height: 427, position: "relative", overflow: "hidden", background: "#010203"}}>
      <Img src={staticFile("tacit-next/creative-preview.png")} style={{width: "100%", height: "100%", objectFit: "cover", objectPosition: "center"}} />
      <div style={{position: "absolute", left: 22, top: 20, background: "rgba(8,10,12,.76)", border: "1px solid rgba(255,255,255,.22)", borderRadius: 7, padding: "9px 13px", fontFamily: mono, fontSize: 13, color: "#e7eaed"}}>TACIT  /  OPENING  /  CUT 02</div>
    </div>
    <div style={{padding: "18px 24px", background: "#15171b"}}>
      <div style={{display: "flex", alignItems: "center", gap: 12, color: "#aeb5ba", fontFamily: mono, fontSize: 12}}><span>00:23</span><div style={{flex: 1, height: 10, borderRadius: 5, background: "linear-gradient(90deg,#997caa 0 38%,#505c6a 38% 63%,#b989a2 63% 100%)", position: "relative"}}><div style={{position: "absolute", left: `${interpolate(frame, [78, 150], [37, 51], clamp)}%`, top: -5, height: 20, width: 2, background: "#f2e9f5"}} /></div><span>00:41</span></div>
      <div style={{fontSize: 13, color: "#777f86", marginTop: 18, letterSpacing: 1}}>REVIEW PENDING</div>
    </div>
  </WindowChrome>
);

const SurfaceWindow: React.FC<{kind: Surface; frame: number; x: number; y: number; scale: number; opacity: number; rotation?: number; z: number}> = ({kind, frame, x, y, scale, opacity, rotation = 0, z}) => (
  <div style={{position: "absolute", left: x, top: y, width: 900, height: 610, transformOrigin: "center center", transform: `translate(-50%, -50%) scale(${scale}) rotate(${rotation}deg)`, opacity, zIndex: z, willChange: "transform"}}>
    {kind === "terminal" ? <Terminal frame={frame} /> : kind === "browser" ? <Browser frame={frame} /> : <Creative frame={frame} />}
  </div>
);

const Approval: React.FC<{frame: number}> = ({frame}) => {
  const enter = ease(frame, 230, 252);
  const x = lerp(2090, 1465, enter);
  return <div style={{position: "absolute", left: x, top: 542, width: 525, height: 210, zIndex: 3, opacity: enter, borderRadius: 15, background: "linear-gradient(135deg,#292632,#17171c)", border: "1px solid rgba(221,191,224,.53)", boxShadow: "0 35px 85px rgba(0,0,0,.7)", color: "#f5f0f2", fontFamily: font, padding: "23px 29px"}}>
    <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", color: "#d0a7ca", fontSize: 13, letterSpacing: 2}}>NEEDS YOU <span style={{color: "#74717b", fontFamily: mono, letterSpacing: 0}}>Launch film</span></div>
    <div style={{fontSize: 30, fontWeight: 620, marginTop: 20}}>Use cut 02?</div>
    <div style={{fontSize: 16, color: "#a9a2af", marginTop: 9}}>The campaign export is waiting for approval.</div>
  </div>;
};

const Cursor: React.FC<{frame: number}> = ({frame}) => {
  const initial = ease(frame, 34, 65);
  const scatter = ease(frame, 138, 208);
  const x = lerp(970, 620, initial) + 650 * scatter;
  const y = lerp(665, 365, initial) + 50 * scatter;
  return <svg style={{position: "absolute", left: x, top: y, zIndex: 12, filter: "drop-shadow(0 4px 5px rgba(0,0,0,.7))", opacity: interpolate(frame, [25, 40, 250, 275], [0, 1, 1, 0], clamp)}} width="43" height="52" viewBox="0 0 43 52"><path d="M3 2 L3 43 L13 33 L21 49 L28 46 L20 30 L35 30 Z" fill="#f8fafb" stroke="#101315" strokeWidth="3" strokeLinejoin="round" /></svg>;
};

const Film: React.FC = () => {
  const frame = useCurrentFrame();
  // Drop the flattened bridge frame before the independently moving rails
  // separate; otherwise a ghost copy of both rows remains in the middle.
  const bridgeFade = 1 - ease(frame, 0, 9);
  const railFade = 1 - ease(frame, 33, 58);
  const open = ease(frame, 6, 48);
  const workVisible = ease(frame, 18, 50);
  const scatter = ease(frame, 105, 176);
  const terminalFocus = ease(frame, 138, 186);
  const browserFocus = ease(frame, 185, 240);

  const terminalX = lerp(520, 760, terminalFocus) - 1120 * browserFocus;
  const terminalScale = lerp(.70, 1.27, terminalFocus) - .45 * browserFocus;
  const browserX = lerp(1050, 1540, scatter) - 530 * browserFocus;
  const browserScale = .70 + .19 * scatter + .29 * browserFocus;
  const creativeX = 1515 + 350 * scatter - 130 * browserFocus;
  const creativeScale = .59 - .10 * scatter;

  return <AbsoluteFill style={{width: W, height: H, background: "radial-gradient(ellipse at 51% 50%,#13161b 0%,#07090c 50%,#020304 100%)", overflow: "hidden"}}>
    <AbsoluteFill style={{opacity: workVisible, transform: `scale(${lerp(.87, 1, ease(frame, 20, 100))})`}}>
      <div style={{position: "absolute", left: 95, top: 88, fontFamily: mono, fontSize: 13, letterSpacing: 3.5, color: "#788087", opacity: 1 - ease(frame, 104, 155)}}>ONE BUILDER  /  ONE LAUNCH</div>
      <SurfaceWindow kind="creative" frame={frame} x={creativeX} y={552} scale={creativeScale} opacity={workVisible} rotation={lerp(2, 5, scatter)} z={2} />
      <Approval frame={frame} />
      <SurfaceWindow kind="terminal" frame={frame} x={terminalX} y={lerp(535, 525, scatter)} scale={terminalScale} opacity={workVisible} rotation={lerp(-3, -1, scatter)} z={terminalFocus > .25 && browserFocus < .38 ? 6 : 4} />
      <SurfaceWindow kind="browser" frame={frame} x={browserX} y={518} scale={browserScale} opacity={workVisible} rotation={lerp(2, 0, scatter)} z={browserFocus > .2 ? 7 : 5} />
    </AbsoluteFill>

    <Img src={staticFile("tacit-next/bridge-frame.png")} style={{position: "absolute", width: W, height: H, opacity: bridgeFade, transform: `scale(${1 + .07 * open})`}} />
    <div style={{position: "absolute", inset: 0, opacity: railFade, clipPath: "inset(346px 0 557px 0)", transform: `translateY(${-435 * open}px) scale(${1 + .06 * open})`}}><Img src={staticFile("tacit-next/bridge-frame.png")} style={{width: W, height: H}} /></div>
    <div style={{position: "absolute", inset: 0, opacity: railFade, clipPath: "inset(553px 0 348px 0)", transform: `translateY(${420 * open}px) scale(${1 + .06 * open})`}}><Img src={staticFile("tacit-next/bridge-frame.png")} style={{width: W, height: H}} /></div>
    <AbsoluteFill style={{pointerEvents: "none", boxShadow: "inset 0 0 170px rgba(0,0,0,.72)", opacity: interpolate(frame, [0, 50], [.15, .8], clamp)}} />
    <Cursor frame={frame} />

    <Sequence from={9}><Audio src={staticFile("tacit-next/capacity-vo.wav")} volume={1} /></Sequence>
    <Sequence from={104}><Audio src={staticFile("tacit-next/scatter-vo.wav")} volume={1} /></Sequence>
    <Audio src={staticFile("audio/music/storytelling/in-all-seriousness.mp3")} startFrom={418} volume={(f) => interpolate(f, [0, 110, 290], [.065, .067, .043], clamp)} />
    <Sequence from={17}><Audio src={staticFile("audio/sfx/whoosh-short.mp3")} volume={.12} /></Sequence>
    <Sequence from={66}><Audio src={staticFile("audio/sfx/click.mp3")} volume={.15} /></Sequence>
    <Sequence from={90}><Audio src={staticFile("audio/sfx/tick.mp3")} volume={.10} /></Sequence>
    <Sequence from={158}><Audio src={staticFile("audio/sfx/whoosh-short.mp3")} volume={.09} /></Sequence>
    <Sequence from={235}><Audio src={staticFile("audio/sfx/chime.mp3")} volume={.075} /></Sequence>
  </AbsoluteFill>;
};

registerRoot(() => <Composition id="TacitNextBeat" component={Film} durationInFrames={FRAMES} fps={FPS} width={W} height={H} />);

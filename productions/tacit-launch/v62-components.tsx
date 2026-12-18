import React from 'react';
import {AbsoluteFill, Easing, Html5Video, Img, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export type Region = readonly [x: number, y: number, width: number];
export type PointerEventV62 = {t: number; kind: 'move' | 'down' | 'up' | 'click'; xPx: number; yPx: number; button?: number};
export type TakeTelemetry = {schema: 'feynest/take/v1'; pixelSize: readonly [number, number]; events: readonly PointerEventV62[]; [key: string]: unknown};
export type CameraMove = {from: Region; to: Region; startFrame: number; endFrame: number; easing?: 'quintic' | 'bezier'};
const clamp = (x: number) => Math.max(0, Math.min(1, x));
export const smootherstep = (u: number) => {const t=clamp(u); return t*t*t*(t*(t*6-15)+10);};
const ease = Easing.bezier(.42,0,.2,1);
export const sourceTimeAt = (frame: number, fps: number, sourceIn=0, playbackRate=1) => sourceIn+frame/fps*playbackRate;

/** Pure source-space camera; ordered continuous moves with literal holds between segments. */
export const CinematicScreen: React.FC<{
  src: string; sourceIn?: number; playbackRate?: number; region?: Region; move?: CameraMove; moves?: readonly CameraMove[];
  telemetry?: TakeTelemetry; sourceWidth?: number; sourceHeight?: number; inset?: number; borderRadius?: number;
}> = ({src,sourceIn=0,playbackRate=1,region,move,moves,telemetry,sourceWidth=3200,sourceHeight=1800,inset=0,borderRadius=0}) => {
 const f=useCurrentFrame(), {width,height,fps}=useVideoConfig();
 if(sourceIn<0||playbackRate<=0)throw Error('Invalid source mapping');
 if(!Number.isFinite(sourceWidth)||!Number.isFinite(sourceHeight)||sourceWidth<=0||sourceHeight<=0)throw Error('Invalid source geometry');
 const steps=moves??(move?[move]:[]);
 for(let i=0;i<steps.length;i++){const step=steps[i];if(step.endFrame<=step.startFrame)throw Error('Camera move must have positive duration');if(i>0&&(step.startFrame<steps[i-1].endFrame||step.from.some((n,j)=>Math.abs(n-steps[i-1].to[j])>.01)))throw Error('Camera moves must be ordered, non-overlapping and position-continuous');}
 move=steps[0];for(const step of steps){if(f>=step.startFrame)move=step;else break;}
 if(move && move.endFrame<=move.startFrame)throw Error('Camera move must have positive duration');
 const p=move?(move.easing==='bezier'?ease(clamp((f-move.startFrame)/(move.endFrame-move.startFrame))):smootherstep((f-move.startFrame)/(move.endFrame-move.startFrame))):0;
 const a=move?.from??region??[0,0,Math.min(sourceWidth,sourceHeight*16/9)],b=move?.to??a;
 // Center and log-width interpolation avoid transform-origin coupling.
 const rw=Math.exp(Math.log(a[2])+(Math.log(b[2])-Math.log(a[2]))*p);
 const cx=a[0]+a[2]/2+(b[0]+b[2]/2-a[0]-a[2]/2)*p;
 const cy=a[1]+a[2]*9/32+(b[1]+b[2]*9/32-a[1]-a[2]*9/32)*p;
 const x=cx-rw/2,y=cy-rw*9/32;
 if(rw<=0||x<-.01||y<-.01||x+rw>sourceWidth+.01||y+rw*9/16>sourceHeight+.01)throw Error('Camera Region exceeds source bounds or sharpness limit');
 const vw=width-2*inset,vh=vw*9/16,k=vw/rw;
 return <AbsoluteFill style={{background:'#000'}}><div style={{position:'absolute',left:inset,top:(height-vh)/2,width:vw,height:vh,overflow:'hidden',borderRadius,boxShadow:inset?'0 18px 60px #0008':undefined}}>
  <div style={{position:'absolute',width:sourceWidth,height:sourceHeight,transformOrigin:'0 0',transform:`scale(${k}) translate(${-x}px, ${-y}px)`}}>
   <Html5Video src={src} startFrom={Math.round(sourceIn*fps)} playbackRate={playbackRate} muted style={{width:sourceWidth,height:sourceHeight}} />
   {telemetry?<SmoothCursor telemetry={telemetry} sourceIn={sourceIn} playbackRate={playbackRate} cameraScale={k}/>:null}
  </div></div></AbsoluteFill>;
};

/** Events remain in raw recording coordinates; click/down/up anchors are never smoothed away. */
export const SmoothCursor: React.FC<{telemetry: TakeTelemetry; sourceIn?: number; playbackRate?: number; cameraScale?: number}> = ({telemetry,sourceIn=0,playbackRate=1,cameraScale=1}) => {
 const f=useCurrentFrame(),{fps}=useVideoConfig(),t=sourceTimeAt(f,fps,sourceIn,playbackRate),ev=telemetry.events;
 if(telemetry.schema!=='feynest/take/v1')throw Error('Unsupported pointer schema');
 if(!ev.length||t<ev[0].t)return null;
 let lo=0,hi=ev.length-1;while(lo<hi){const mid=Math.ceil((lo+hi)/2);if(ev[mid].t<=t)lo=mid;else hi=mid-1;}
 const e=ev[lo],next=ev[lo+1];let x=e.xPx,y=e.yPx;
 // Driver already follows minimum jerk. Linear interpolation preserves genuine stroke geometry;
 // no second easing pass at each sample, no overshoot, no interpolation over missing paths.
 if(next&&next.kind==='move'&&next.t-e.t<=.1&&next.t>e.t){const u=clamp((t-e.t)/(next.t-e.t));x+=(next.xPx-x)*u;y+=(next.yPx-y)*u;}
 let lastActivity=ev[0].t,pressTime=-Infinity,held=false;
 for(let i=0;i<=lo;i++){const q=ev[i],prior=ev[i-1];if(q.kind!=='move'||!prior||q.xPx!==prior.xPx||q.yPx!==prior.yPx)lastActivity=q.t;if(q.kind==='down'||q.kind==='click'){pressTime=q.t;held=q.kind==='down';}if(q.kind==='up')held=false;}
 const age=(t-pressTime)/playbackRate,down=held?.9:age<.08?1-.1*clamp(age/.08):age<.16?.9+.1*clamp((age-.08)/.08):1;
 const opacity=held?1:1-clamp((t-lastActivity-1.5)/.25),size=30/cameraScale,r=clamp(age/.32),radius=(8+14*r)/cameraScale;
 return <div style={{position:'absolute',left:x,top:y,opacity,pointerEvents:'none'}}>
  {age>=0&&age<.32?<div style={{position:'absolute',left:-radius,top:-radius,width:radius*2,height:radius*2,border:`${1.4/cameraScale}px solid rgba(255,255,255,${.25*(1-r)})`,borderRadius:'50%'}}/>:null}
  <svg width={size} height={size} viewBox="0 0 24 24" style={{display:'block',transform:`scale(${down})`,transformOrigin:'0 0',filter:'drop-shadow(0 2px 2px #0008)'}}><path d="M2 1L2 19L7 14L11 22L14 20L10 13L18 13Z" fill="white" stroke="#161616" strokeWidth="1.2" strokeLinejoin="round"/></svg>
 </div>;
};

export const FilmyIntertitle: React.FC<{text: string; chatBox?: boolean; unveilOut?: boolean}> = ({text,chatBox=false,unveilOut=false}) => {
 const f=useCurrentFrame(),{durationInFrames}=useVideoConfig();
 const prompt='Check all 4 repos, run the tests, open the browser, fix the layout...';
 const typed=prompt.slice(0,Math.max(1,Math.floor(f*1.8)+1));
 const outStart=durationInFrames-20;
 const outP=unveilOut?ease(clamp((f-outStart)/17)):0;
 const inP=chatBox?1:ease(clamp(f/7));
 const driftScale=unveilOut?1+0.025*clamp(f/Math.max(1,outStart))+0.055*outP:1;
 const glowOpacity=unveilOut?ease(clamp((f-(durationInFrames-18))/18))*0.18:0;
 return <AbsoluteFill style={{background:'#000',color:'#ECEBE8',alignItems:'center',justifyContent:'center',fontFamily:'SF Pro Display, -apple-system, BlinkMacSystemFont, sans-serif'}}>
  {unveilOut?<div style={{position:'absolute',inset:0,opacity:glowOpacity,background:'radial-gradient(ellipse 68% 54% at 50% 50%, rgba(168,214,210,0.38) 0%, rgba(255,255,255,0.08) 42%, rgba(0,0,0,0) 76%)'}}/>:null}
  <div style={{opacity:inP*(1-outP),textAlign:'center',transform:`translateY(${(1-inP)*10}px) scale(${driftScale})`,filter:outP>0?`blur(${outP*10}px)`:undefined}}>
   <div style={{fontSize:84,fontWeight:chatBox?650:500,letterSpacing:'-.025em'}}>{text}</div>
   {chatBox?<div style={{width:1060,margin:'56px auto 0',textAlign:'left'}}>
    <div style={{display:'inline-block',fontSize:23,color:'#bababa',padding:'9px 17px',borderRadius:30,border:'1px solid #ffffff1a',marginBottom:18}}>GPT-5 <span style={{marginLeft:9,color:'#777'}}>▾</span></div>
    <div style={{position:'relative',height:222,padding:'30px 34px',boxSizing:'border-box',background:'#202020',border:'1px solid #ffffff20',borderRadius:30,boxShadow:'0 16px 70px #0008'}}>
     <div style={{fontSize:30,lineHeight:1.5,maxWidth:950,minHeight:80}}>{typed}<span style={{display:'inline-block',verticalAlign:'-.12em',width:2,height:31,background:'#ECEBE8',opacity:Math.floor(f/12)%2===0?1:0,marginLeft:3}}/></div>
     <svg style={{position:'absolute',left:34,bottom:27}} width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="#ccc" strokeWidth="1.7" strokeLinecap="round"><path d="M8 13l7-7a3 3 0 014 4L9 20a5 5 0 01-7-7L13 2M6 15l9-9"/></svg>
     <div style={{position:'absolute',right:26,bottom:22,width:48,height:48,borderRadius:'50%',background:'#ECEBE8',display:'flex',alignItems:'center',justifyContent:'center'}}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#202020" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg></div>
    </div>
   </div>:null}
  </div>
 </AbsoluteFill>;
};

export type SpeakerCue = {startSec: number; endSec: number; text: string};
/** Viral-reel high-impact bold captions: thick crisp black outline, no box, sitting below midline so faces stay 100% clear. */
export const SpeakerCaption: React.FC<{cues: ReadonlyArray<SpeakerCue>; fps: number; localFrame: number; yPercent?: number}> = ({cues,fps,localFrame,yPercent=70}) => {
 if(fps<=0)throw Error('Caption fps must be positive');
 return <AbsoluteFill style={{pointerEvents:'none'}}>{cues.map((cue,i)=>{
  const start=cue.startSec*fps,end=cue.endSec*fps;
  if(end<=start)throw Error('Caption cue must have positive duration');
  if(localFrame<start||localFrame>=end)return null;
  const inP=clamp((localFrame-start)/3),outP=clamp((end-localFrame)/3);
  const opacity=Math.min(inP,outP),popScale=0.94+0.06*ease(inP);
  return <div key={i} style={{position:'absolute',top:`${yPercent}%`,left:'8%',right:'8%',transform:`translateY(-50%) scale(${popScale})`,textAlign:'center',whiteSpace:'pre-line',fontFamily:'SF Pro Display, -apple-system, BlinkMacSystemFont, sans-serif',fontSize:62,fontWeight:800,letterSpacing:'-0.022em',lineHeight:1.16,color:'#FFFFFF',WebkitTextStroke:'11px rgba(0,0,0,0.96)',paintOrder:'stroke fill',textShadow:'0 6px 26px rgba(0,0,0,0.82), 0 2px 6px rgba(0,0,0,0.95)',opacity}}>{cue.text}</div>;
 })}</AbsoluteFill>;
};

export type CalloutPosition = 'top-center';
export type TopCalloutCue = {tag: string; text: string; startFrame: number; endFrame: number; position?: CalloutPosition};
/** High-contrast warm-ivory ceramic pill locked top-center: dark badge lands first, then smoothly unfolds into the full line. */
export const TopCallout: React.FC<{cues: ReadonlyArray<TopCalloutCue>}> = ({cues}) => {
 const f=useCurrentFrame(),{fps}=useVideoConfig();
 if(!cues.length)return null;
 return <AbsoluteFill style={{pointerEvents:'none'}}>{cues.map((cue,i)=>{
  if(cue.endFrame<=cue.startFrame)throw Error('TopCallout cue must have positive duration');
  if(f<cue.startFrame||f>=cue.endFrame)return null;
  const age=f-cue.startFrame;
  const pop=spring({frame:age,fps,config:{damping:17,stiffness:210,mass:0.7}});
  const unfold=spring({frame:Math.max(0,age-3),fps,config:{damping:20,stiffness:145,mass:0.85}});
  const inOpacity=clamp(age/5);
  const outP=ease(clamp((cue.endFrame-f)/10));
  const opacity=Math.min(inOpacity,outP);
  const dy=(1-pop)*-16-(1-outP)*12;
  const sc=(0.93+0.07*pop)*(0.985+0.015*outP);
  const textOpacity=clamp((age-4)/9);
  const textDx=(1-unfold)*-14;
  // Dynamic-Island-style smooth capsule expansion: outer pill physically expands from badge width to full width
  const padRight=Math.round(12+16*unfold);
  const textMaxW=Math.round(unfold*1150);
  const textMarginL=Math.round(unfold*16);
  return <div key={i} style={{position:'absolute',top:50,left:44,right:44,display:'flex',justifyContent:'center'}}>
   <div style={{position:'relative',display:'inline-flex',alignItems:'center',padding:`11px ${padRight}px 11px 12px`,borderRadius:999,background:'rgba(247, 246, 241, 0.96)',border:'1px solid rgba(255, 255, 255, 0.98)',boxShadow:'0 22px 58px rgba(0, 0, 0, 0.72), 0 6px 18px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 1)',opacity,transform:`translateY(${dy.toFixed(2)}px) scale(${sc.toFixed(4)})`,fontFamily:'SF Pro Display, -apple-system, BlinkMacSystemFont, sans-serif'}}>
    <div style={{display:'inline-flex',alignItems:'center',gap:8,padding:'8px 15px',borderRadius:999,background:'#111317',boxShadow:'0 2px 8px rgba(0, 0, 0, 0.25)',flexShrink:0}}>
     <span style={{width:7,height:7,borderRadius:'50%',background:'#6EE7D8',boxShadow:'0 0 9px rgba(110, 231, 216, 0.95)'}}/>
     <span style={{fontSize:14,fontWeight:700,letterSpacing:'0.11em',lineHeight:1,color:'#F7F6F1',textTransform:'uppercase'}}>{cue.tag}</span>
    </div>
    <div style={{overflow:'hidden',maxWidth:textMaxW,marginLeft:textMarginL,display:'flex',alignItems:'center'}}>
     <span style={{fontSize:29,fontWeight:700,letterSpacing:'-0.025em',lineHeight:1.15,color:'#101216',whiteSpace:'nowrap',opacity:textOpacity,transform:`translateX(${textDx.toFixed(2)}px)`}}>{cue.text}</span>
    </div>
   </div>
  </div>;
 })}</AbsoluteFill>;
};

/** objectFit contain preserves each original aspect ratio, including 4:3 and 2.39:1. */
export const FamousClipClean: React.FC<{src: string; sourceIn?: number; playbackRate?: number; name?: string; tag?: string; muted?: boolean; volume?: number}> = ({src,sourceIn=0,playbackRate=1,name,tag,muted=false,volume=1}) => {
 const f=useCurrentFrame(),{fps,durationInFrames}=useVideoConfig();
 const rawLabel=tag??name;
 const [speakerName, ...rest]=rawLabel?rawLabel.split(', '):[];
 const speakerRole=rest.join(', ');
 const tagEnd=Math.min(durationInFrames-4,Math.round(3.4*fps));
 const inP=ease(clamp((f-2)/10));
 const outP=ease(clamp((tagEnd-f)/10));
 const tagOpacity=rawLabel&&f<tagEnd?Math.min(inP,outP):0;
 return <AbsoluteFill style={{background:'#000'}}><Html5Video src={src} startFrom={Math.round(sourceIn*fps)} playbackRate={playbackRate} muted={muted} volume={volume} style={{width:'100%',height:'100%',objectFit:'contain'}}/>
  {rawLabel&&tagOpacity>0.005?<div style={{position:'absolute',left:72,bottom:72,display:'flex',alignItems:'stretch',gap:18,opacity:tagOpacity,transform:`translateX(${(1-inP)*-14}px)`,pointerEvents:'none'}}>
   <div style={{width:5,borderRadius:3,background:'#FFFFFF',boxShadow:'0 2px 14px rgba(0,0,0,0.85)'}}/>
   <div style={{fontFamily:'SF Pro Display, -apple-system, BlinkMacSystemFont, sans-serif',textAlign:'left'}}>
    <div style={{fontSize:48,fontWeight:700,letterSpacing:'-0.025em',lineHeight:1.06,color:'#FFFFFF',textShadow:'0 4px 22px rgba(0,0,0,0.92), 0 1px 4px rgba(0,0,0,0.95)'}}>{speakerName}</div>
    {speakerRole?<div style={{fontSize:27,fontWeight:500,letterSpacing:'0.005em',lineHeight:1.2,marginTop:5,color:'rgba(236,235,232,0.88)',textShadow:'0 3px 16px rgba(0,0,0,0.92)'}}>{speakerRole}</div>:null}
   </div>
  </div>:null}</AbsoluteFill>;
};

/** finalFrameSrc MUST be the extracted formed-mark frame, markRegion measured on that exact image.
 * Extraction: ffmpeg -i ident.mp4 -vf "select=eq(n\\,239)" -frames:v 1 ident-final.png
 * This isolates the real metallic mark rather than shrinking the whole desk/background.
 */
export const BlenderFinale: React.FC<{src: string; finalFrameSrc: string; markRegion: {x:number;y:number;width:number;height:number}; sourceWidth?: number; sourceHeight?: number; sourceIn?: number; identFrames?: number; lockupFrames?: number; brand?: string; headline?: string | readonly [string,string]; url?: string}> = ({src,finalFrameSrc,markRegion,sourceWidth=1920,sourceHeight=1080,sourceIn=0,identFrames=240,lockupFrames=112,brand='Feynest',headline='A Visual Workdesk for Building with AI',url='feynest.si'}) => {
 const f=useCurrentFrame(),{width,height}=useVideoConfig(),local=Math.max(0,f-identFrames);
 if(markRegion.width<=0||markRegion.height<=0)throw Error('Measured markRegion is required');
 const settle=ease(clamp(local/26));
 const breath=1+0.032*smootherstep(clamp((local-16)/Math.max(1,lockupFrames-16)));
 const initialScale=width/sourceWidth,finalScale=(width*0.395/markRegion.width)*breath;
 const scale=initialScale+(finalScale-initialScale)*settle;
 const startX=(markRegion.x+markRegion.width/2)*initialScale,startY=(markRegion.y+markRegion.height/2)*initialScale;
 const cx=startX+(width/2-startX)*settle,cy=startY+(height*0.345-startY)*settle;
 const auraOpacity=ease(clamp((local-4)/28));
 const brandP=ease(clamp((local-12)/16));
 const headP=ease(clamp((local-22)/16));
 const urlP=ease(clamp((local-34)/16));
 const markBright=1+0.15*settle,markContrast=1+0.07*settle;
 return <AbsoluteFill style={{background:'#000',fontFamily:'SF Pro Display, -apple-system, BlinkMacSystemFont, sans-serif',color:'#ECEBE8'}}>
  <Sequence durationInFrames={identFrames}><Html5Video src={src} startFrom={Math.round(sourceIn*24)} muted style={{width:'100%',height:'100%',objectFit:'contain'}}/></Sequence>
  <Sequence from={identFrames} durationInFrames={lockupFrames}>
   {/* Subtle studio radial aura echoing the 3D bevel's cool silver-teal rim light */}
   <div style={{position:'absolute',inset:0,opacity:auraOpacity,background:'radial-gradient(ellipse 46% 38% at 50% 34%, rgba(168,214,210,0.13) 0%, rgba(255,255,255,0.04) 36%, rgba(0,0,0,0) 72%)'}}/>
   {/* Exact full frame first; dissolve base frame away while the lifted metallic mark glides seamlessly */}
   <Img src={finalFrameSrc} style={{position:'absolute',width,height,objectFit:'contain',opacity:1-clamp(local/10)}}/>
   <div style={{position:'absolute',left:cx-markRegion.width*scale/2,top:cy-markRegion.height*scale/2,width:markRegion.width*scale,height:markRegion.height*scale,overflow:'hidden',mixBlendMode:'lighten',filter:`brightness(${markBright}) contrast(${markContrast})`}}>
    <Img src={finalFrameSrc} style={{position:'absolute',width:sourceWidth*scale,height:sourceHeight*scale,maxWidth:'none',left:-markRegion.x*scale,top:-markRegion.y*scale}}/>
   </div>
   {/* Staggered Apple-keynote editorial lockup */}
   <div style={{position:'absolute',top:'55.5%',width:'100%',textAlign:'center',opacity:brandP,transform:`translateY(${(1-brandP)*16}px)`,filter:`blur(${(1-brandP)*5}px)`}}>
    <span style={{display:'inline-block',fontSize:92,fontWeight:600,letterSpacing:'-.042em',lineHeight:1.05,background:'linear-gradient(180deg, #FFFFFF 0%, #D4D6D4 100%)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>{brand}</span>
   </div>
   <div style={{position:'absolute',top:'68.2%',width:'100%',textAlign:'center',fontSize:38,fontWeight:450,letterSpacing:'-.016em',lineHeight:1.3,color:'rgba(236,235,232,0.82)',whiteSpace:'nowrap',opacity:headP,transform:`translateY(${(1-headP)*12}px)`,filter:`blur(${(1-headP)*4}px)`}}>
    {typeof headline==='string'?headline:<>{headline[0]}<br/>{headline[1]}</>}
   </div>
   <div style={{position:'absolute',top:'80.2%',width:'100%',display:'flex',justifyContent:'center',opacity:urlP,transform:`translateY(${(1-urlP)*10}px)`}}>
    <div style={{fontSize:23,fontWeight:500,letterSpacing:'0.085em',color:'rgba(244,244,242,0.92)',padding:'11px 30px',borderRadius:999,border:'1px solid rgba(255,255,255,0.16)',background:'rgba(255,255,255,0.045)',boxShadow:'0 10px 30px rgba(0,0,0,0.55)'}}>{url}</div>
   </div>
  </Sequence></AbsoluteFill>;
};

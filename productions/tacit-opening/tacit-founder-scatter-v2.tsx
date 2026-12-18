import React from 'react';
import {AbsoluteFill,Composition,Img,interpolate,registerRoot,staticFile,useCurrentFrame} from 'remotion';

// Dedicated revision: preserve the old opening and the approved Blender lanes.
const photos=['01-demis-alphago.jpg','02-sam-openai-devday.jpg','03-dario-claude.jpg','04-sundar-gemini.jpg','05-satya-copilot.jpg','06-elon-grok.jpg'];
const marks=['claude-color.svg','codex-color.svg','openclaw-color.svg','hermesagent.svg','meta-muse.png','grokbot-user.png','kimi-color.svg','deepseek-color.svg','Apple_Intelligence.png','bytedance-icon.png','cerebras-net-logo.png','cognition-ai-logo.png','Copilot icon.png','cursor-com-logo.png','deepmind-com-logo.png','elevenlabs-io-logo.png','huggingface-co-logo.png','mistral-ai-logo.png','pika-art-logo.png','Qwen_logo.png','runwayml-com-logo.png','ssi-inc-logo.png','thinkingmachinesai_logo.png','unnamed.png','vvoaguaD5inxpz96kncmL2JbZbQ.png'];
// Authored scatter, not random per-frame motion or two hidden horizontal rows.
const placements=[
 [110,160,-24,112],[320,94,17,102],[548,145,-15,106],[775,83,7,108],
 [1000,130,18,104],[1230,88,-17,108],[1450,148,12,100],[1750,112,23,112],
 [135,368,12,114],[302,285,-19,96],[1650,315,-16,102],[1810,437,17,112],
 [92,610,-10,108],[255,750,22,100],[1647,650,24,100],[1810,750,-12,112],
 [130,911,25,110],[370,980,-18,104],[565,885,12,104],[760,979,-24,114],
 [1000,917,16,104],[1228,980,-13,112],[1435,895,27,104],[1630,977,4,104],[1810,942,23,106],
];
// Interlocking editorial collage: protect the upper, face-bearing half of each
// earlier photograph instead of burying everything beneath the last arrival.
const stacks=[[-325,-175,-9,520],[30,-205,5,550],[345,-100,9,500],[-350,130,-7,520],[-15,155,3,530],[330,210,-5,550]];
const arrivals=[[-1150,-90],[120,-880],[1120,-260],[-980,500],[-180,900],[1120,500]];
const clamp={extrapolateLeft:'clamp',extrapolateRight:'clamp'} as const;
const ease=(t:number)=>1-Math.pow(1-Math.max(0,Math.min(1,t)),3);
const Scatter:React.FC=()=>{
 const f=useCurrentFrame();
 return <AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 48%,#171a20 0%,#080a0d 48%,#030405 80%)',overflow:'hidden'}}>
  <AbsoluteFill style={{opacity:interpolate(f,[0,10],[0,1],clamp),transform:`scale(${interpolate(f,[0,167],[.98,1.02],clamp)})`}}>
   {marks.map((src,i)=>{
    const [x,y,rot,size]=placements[i]; const delay=12+(i*17%77);
    const t=ease((f-delay)/18); if(f<delay)return null;
    const drift=Math.sin((f-delay)*.018+i)*4;
    return <div key={src} style={{position:'absolute',left:x,top:y,width:size,height:size,
      opacity:t,transform:`translate(-50%,-50%) translate(${(x-960)*.20*(1-t)}px,${(y-540)*.25*(1-t)+drift}px) rotate(${rot*.65+(1-t)*8}deg) scale(${.78+.22*t})`,
      display:'flex',alignItems:'center',justifyContent:'center',boxSizing:'border-box',padding:11,
      borderRadius:19,border:'1px solid rgba(255,255,255,.38)',background:'linear-gradient(145deg,#292b30,#0a0b0e)',
      boxShadow:'0 14px 30px #0008,inset 0 1px 0 #ffffff30'}}>
       <Img src={staticFile(`tacit-opening/logos/${src}`)} style={{width:'100%',height:'100%',objectFit:'contain',borderRadius:9,filter:src==='hermesagent.svg'?'invert(1)':undefined}}/>
    </div>;
   })}
   {photos.map((src,i)=>{
    const delay=i*18; if(f<delay)return null;
    const age=f-delay; const t=ease(age/22); const [x,y,rot,w]=stacks[i];
    const [ax,ay]=arrivals[i];
    const settle=age>22?Math.sin((age-22)*.38)*Math.exp(-(age-22)/7):0;
    return <div key={src} style={{position:'absolute',left:960+x,top:490+y,width:w,height:w*9/16,
      opacity:interpolate(age,[0,5],[0,1],clamp),
      padding:3,background:'#d0cec8',borderRadius:13,overflow:'hidden',boxSizing:'border-box',
      transform:`translate(-50%,-50%) translate(${ax*(1-t)}px,${ay*(1-t)+settle*3}px) rotate(${rot+(1-t)*(i%2?12:-12)+settle*.4}deg) scale(${.95+.05*t})`,
      boxShadow:'0 18px 38px #000b,0 2px 7px #0008',zIndex:10+i}}>
      <Img src={staticFile(`tacit-opening/images/${src}`)} style={{width:'100%',height:'100%',objectFit:'cover',borderRadius:10}}/>
    </div>;
   })}
  </AbsoluteFill>
 </AbsoluteFill>;
};
registerRoot(()=> <Composition id="TacitFounderScatter" component={Scatter} width={1920} height={1080} fps={24} durationInFrames={168}/>);

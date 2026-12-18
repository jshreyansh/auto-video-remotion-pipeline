#!/usr/bin/env node
/** Non-destructive CDP recorder. NEVER starts/reloads/closes the dev app.
 * --probe                 read-only visible selector inventory (no emulation or input)
 * --take T1 --plan path    record one staged take, 2s preroll + 3s postroll (--pre/--post seconds to change)
 * --take T1 --hold 6       explicitly record a static staged view; never invent actions
 * --speed 3                overcrank: slow page animations and plan time 3x, play back at 1x (default 1). All plan/telemetry times are film time.
 * --help                  full action contract
 * A plan is {T1:{actions:[{type:'move',selector:'...',duration:0.7},{type:'click',selector:'...'},{type:'wait',seconds:2}],hold:1},...}.
 * Supported actions: eval(js,name) runs page code and logs a marker; move, path(points,duration), click, down, up, type(text), key(key/code/modifiers), scroll(deltaY), wait.
 * Use x/y CSS coordinates OR an exact live CSS selector from --probe. Drawing: down, move..., up.
 * Plans T1–T9 are supplied by the staging owner after live selectors are verified.
 */
import {setTimeout as delay} from 'node:timers/promises';import {createHash} from 'node:crypto';import fs from 'node:fs';import fsp from 'node:fs/promises';import path from 'node:path';import {spawnSync} from 'node:child_process';
const a=process.argv.slice(2),get=(k,d)=>{const i=a.indexOf(k);return i<0?d:a[i+1];};
if(a.includes('--help')){console.log(fs.readFileSync(new URL(import.meta.url),'utf8').split('*/')[0]+'*/');process.exit(0);}
const endpoint=get('--endpoint','http://127.0.0.1:9225'),take=get('--take');
const PRE=Number(get('--pre')??2),POST=Number(get('--post')??3);if(!(PRE>=0&&POST>=0))throw Error('Invalid --pre/--post');
if(!a.includes('--probe')&&!/^T[1-9]$/.test(take??''))throw Error('Use --probe or --take T1 … T9');
let plan;
if(get('--plan')){plan=JSON.parse(fs.readFileSync(get('--plan'),'utf8'))[take];if(!plan)throw Error(`No ${take} in plan`);}
if(!a.includes('--probe')&&!plan&&get('--hold')===undefined)throw Error('Staging owner must provide --plan or explicit --hold seconds; recorder never guesses app actions');
const targets=await(await fetch(endpoint+'/json/list')).json(),matches=targets.filter(t=>t.type==='page'&&t.url==='http://localhost:5173/');
if(matches.length!==1)throw Error(`Expected one exact http://localhost:5173/ renderer, found ${matches.length}`);
const target=matches[0],ws=new WebSocket(target.webSocketDebuggerUrl);await new Promise((r,j)=>{ws.addEventListener('open',r,{once:true});ws.addEventListener('error',j,{once:true});});
let serial=0;const pending=new Map(),listeners=new Map();
ws.addEventListener('message',e=>{const msg=JSON.parse(String(e.data));if(msg.id){const p=pending.get(msg.id);if(p){clearTimeout(p.timer);pending.delete(msg.id);msg.error?p.reject(Error(JSON.stringify(msg.error))):p.resolve(msg.result);}}else for(const fn of listeners.get(msg.method)??[])fn(msg.params);});
ws.addEventListener('close',()=>{for(const p of pending.values()){clearTimeout(p.timer);p.reject(Error('CDP disconnected'));}pending.clear();});
function send(method,params={}){return new Promise((resolve,reject)=>{const id=++serial,timer=setTimeout(()=>{pending.delete(id);reject(Error('CDP timeout: '+method));},15000);pending.set(id,{resolve,reject,timer});ws.send(JSON.stringify({id,method,params}));});}
const on=(name,fn)=>listeners.set(name,[...(listeners.get(name)??[]),fn]);
async function evaluate(expression){const r=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(JSON.stringify(r.exceptionDetails));return r.result.value;}
const SPEED=Number(get('--speed',1));if(!(SPEED>=1&&SPEED<=8))throw Error('--speed must be 1 to 8');
const VIEW={w:1920,h:1080},PX=3200/VIEW.w;
const abortController=new AbortController();
const abort=()=>abortController.abort();process.once('SIGINT',abort);process.once('SIGTERM',abort);
const sleep=ms=>delay(ms*SPEED,undefined,{signal:abortController.signal}),realMono=()=>Number(process.hrtime.bigint())/1e6,mono=()=>realMono()/SPEED;
const inventory=`Array.from(document.querySelectorAll('button,[role=button],input,textarea,[contenteditable=true],[data-testid]')).map(e=>{const r=e.getBoundingClientRect();return {tag:e.tagName,role:e.getAttribute('role'),name:e.getAttribute('aria-label'),text:(e.innerText||e.getAttribute('placeholder')||'').slice(0,100),testid:e.getAttribute('data-testid'),id:e.id,rect:{x:r.x,y:r.y,width:r.width,height:r.height},visible:r.width>0&&r.height>0}}).filter(e=>e.visible)`;
let emulated=false,started=false,recordError=null,recorded=false,frameQueue=Promise.resolve(),queueSize=0,firstFrameResolve;
const firstFrame=new Promise(r=>firstFrameResolve=r);let inFlight=null,dropped=0,frames=[],events=[],markers=[],originNode=null,epochOffsetMs=0,clockUncertaintyMs=Infinity,lastPosition=null,held=false;
const out=path.resolve(get('--out','productions/tacit-launch/public/launch/takes-v62')),dir=take?path.join(out,take+'.frames'):null;
let original;
try{
 original=await evaluate(`({width:innerWidth,height:innerHeight,dpr:devicePixelRatio,url:location.href,outer:[outerWidth,outerHeight]})`);
 if(a.includes('--probe')){console.log(JSON.stringify({targetId:target.id,geometry:original,controls:await evaluate(inventory)},null,2));}
 else{
  const actions=plan?.actions??[],hold=Number(plan?.hold??get('--hold',0));
  if(!Number.isFinite(hold)||hold<0)throw Error('Invalid hold');
  for(const ac of actions)if(!['move','click','down','up','type','key','scroll','wait','eval','path'].includes(ac.type))throw Error('Unknown action '+ac.type);
  if(fs.existsSync(path.join(out,take+'.mp4'))&&!a.includes('--overwrite'))throw Error('Take exists; choose --overwrite deliberately');
  if(fs.existsSync(dir))throw Error('Raw frame directory exists; archive it explicitly before retrying: '+dir);
  fs.mkdirSync(dir,{recursive:true});
  // This is capture geometry only; never touches storage, wallpaper, layout data or profile.
  // Works on a 1x or a Retina display without moving the window: lay the app out at 1920×1080, raster it at 5/3,
  // and enlarge only the drawing surface. The window's own size and position never change.
  await send('Emulation.setDeviceMetricsOverride',{width:VIEW.w,height:VIEW.h,deviceScaleFactor:PX,scale:PX,dontSetVisibleSize:true,mobile:false});await send('Emulation.setVisibleSize',{width:3200,height:1800});emulated=true;
  await send('Page.enable');await sleep(1200);
  // --before file.js: page-side preparation (masks, crisp terminals), run once the film geometry is live.
  if(get('--before')){await evaluate(fs.readFileSync(get('--before'),'utf8'));await sleep(1500);}
  // Epoch→monotonic calibration, keep the shortest round-trip sample.
  for(let i=0;i<7;i++){const before=realMono(),epoch=await evaluate('performance.timeOrigin+performance.now()'),after=realMono(),half=(after-before)/2;if(half<clockUncertaintyMs){clockUncertaintyMs=half;epochOffsetMs=epoch-(before+after)/2;}}
  if(clockUncertaintyMs>20.833)throw Error('Clock calibration uncertainty exceeds one delivery frame');
  on('Page.screencastFrame',ev=>{
   void send('Page.screencastFrameAck',{sessionId:ev.sessionId}).catch(e=>{recordError=e;});
   if(recordError)return;
   const timestamp=ev.metadata.timestamp;if(!Number.isFinite(timestamp)){recordError=Error('Missing frame timestamp');return;}
   const captureNode=(timestamp*1000-epochOffsetMs)/SPEED;
   if(Math.abs(captureNode-mono())>5000){recordError=Error(`Unexpected CDP timestamp clock (off by ${Math.round(captureNode-mono())} ms at frame ${frames.length}); refusing misaligned capture`);return;}
   if(originNode===null){originNode=captureNode;firstFrameResolve();}
   if(++queueSize>120){recordError=Error('Capture writer overloaded');return;}
   const index=frames.length,file=`frame-${String(index).padStart(6,'0')}.jpg`,t=(captureNode-originNode)/1000;
   if(frames.length&&t<=frames.at(-1).t){queueSize--;if(frames.at(-1).t-t>1/48||++dropped>frames.length*.05+3)recordError=Error('Non-monotonic frame timestamps');return;} // a same-tick repeat is dropped
   frames.push({file,t,metadata:ev.metadata});
   frameQueue=frameQueue.then(async()=>{const data=Buffer.from(ev.data,'base64');
    // Decode actual screencast dimensions, not only screenshot dimensions. ffprobe first JPEG.
    await fsp.writeFile(path.join(dir,file),data);if(index===0){const q=spawnSync('ffprobe',['-v','error','-select_streams','v:0','-show_entries','stream=width,height','-of','json',path.join(dir,file)],{encoding:'utf8'});if(q.status!==0)throw Error(q.stderr);const dim=JSON.parse(q.stdout).streams[0];if(dim.width!==3200||dim.height!==1800)throw Error(`Screencast emitted ${dim.width}×${dim.height}; refusing fake high-DPI`);}
   }).catch(e=>{recordError=e;}).finally(()=>queueSize--);
  });
  if(SPEED!==1){await send('Animation.enable');await send('Animation.setPlaybackRate',{playbackRate:1/SPEED});}
  await send('Page.startScreencast',{format:'jpeg',quality:95,maxWidth:3200,maxHeight:1800,everyNthFrame:1});started=true;
  await Promise.race([firstFrame,sleep(10000).then(()=>{throw Error('No screencast frames');})]);await frameQueue;if(recordError)throw recordError;
  const stamp=()=>{if(recordError)throw recordError;return (mono()-originNode)/1000;};
  const log=(kind,x,y,extra={})=>events.push({t:extra.sentAt!==undefined?(extra.sentAt+extra.ackAt)/2:stamp(),kind,xCss:x,yCss:y,xPx:x*PX,yPx:y*PX,...extra});
  async function position(ac){if(ac.selector){return await evaluate(`(()=>{const es=document.querySelectorAll(${JSON.stringify(ac.selector)});if(es.length!==1)throw Error('Selector must match exactly one control');const r=es[0].getBoundingClientRect();if(r.width<=0||r.height<=0)throw Error('Target hidden');return {x:r.x+r.width/2,y:r.y+r.height/2}})()`);}if(Number.isFinite(ac.x)&&Number.isFinite(ac.y))return {x:ac.x,y:ac.y};if(lastPosition)return lastPosition;throw Error('Action requires verified selector or CSS x/y');}
  // Moves go out on a steady 60 Hz clock; waiting for each reply would stretch every stroke. Presses still wait, in order.
  function glide(x,y){const e={t:stamp(),kind:'move',xCss:x,yCss:y,xPx:x*PX,yPx:y*PX,buttons:held?1:0};events.push(e);inFlight=send('Input.dispatchMouseEvent',{type:'mouseMoved',x:x*PX,y:y*PX,button:held?'left':'none',buttons:held?1:0}).catch(err=>{recordError=err;});}
  async function moveTo(ac){const end=await position(ac),begin=lastPosition??end,d=ac.duration??.7;if(d<0||d>10)throw Error('Invalid move duration');const start=mono(),steps=Math.max(1,Math.ceil(d*60));
   for(let i=0;i<=steps;i++){const u=i/steps,q=u*u*u*(u*(u*6-15)+10),x=begin.x+(end.x-begin.x)*q,y=begin.y+(end.y-begin.y)*q;
    const due=start+d*1000*u;if(due>mono())await sleep(due-mono());if(x<0||x>VIEW.w||y<0||y>VIEW.h)throw Error('Pointer out of viewport');
    glide(x,y);lastPosition={x,y};
   }
  }
  // One continuous hand stroke through many points, eased as a whole (slow in, slow out).
  async function followPath(ac){const pts=[[lastPosition.x,lastPosition.y],...ac.points],len=[0];for(let i=1;i<pts.length;i++)len.push(len[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));
   const start=mono(),steps=Math.max(1,Math.ceil(ac.duration*60));let j=1;
   for(let i=1;i<=steps;i++){const u=i/steps,d=len.at(-1)*(u*u*(3-2*u)*.6+u*.4);while(j<pts.length-1&&len[j]<d)j++;const f=(d-len[j-1])/Math.max(1e-6,len[j]-len[j-1]),x=pts[j-1][0]+(pts[j][0]-pts[j-1][0])*f,y=pts[j-1][1]+(pts[j][1]-pts[j-1][1])*f;
    const due=start+ac.duration*1000*u;if(due>mono())await sleep(due-mono());glide(x,y);lastPosition={x,y};}
  }
  async function button(down){if(!lastPosition)throw Error('Move pointer to target before down/up');await inFlight;const {x,y}=lastPosition,sentAt=stamp();await send('Input.dispatchMouseEvent',{type:down?'mousePressed':'mouseReleased',x:x*PX,y:y*PX,button:'left',buttons:down?1:0,clickCount:1});held=down;log(down?'down':'up',x,y,{sentAt,ackAt:stamp()});}
  await sleep(PRE*1000);
  for(const ac of actions){stamp();switch(ac.type){
   case 'move':await moveTo(ac);break;
   case 'path':await followPath(ac);break;
   case 'click':await moveTo(ac);await sleep(180);await button(true);await sleep(60);await button(false);break;
   case 'down':if(ac.selector||Number.isFinite(ac.x))await moveTo({...ac,duration:ac.duration??0});await button(true);break;
   case 'up':await button(false);break;
   case 'type':await send('Input.insertText',{text:String(ac.text)});break;
   case 'key':await send('Input.dispatchKeyEvent',{type:'keyDown',key:ac.key,code:ac.code,modifiers:ac.modifiers??0});await send('Input.dispatchKeyEvent',{type:'keyUp',key:ac.key,code:ac.code,modifiers:ac.modifiers??0});break;
   case 'scroll':{const {x,y}=await position(ac);await send('Input.dispatchMouseEvent',{type:'mouseWheel',x:x*PX,y:y*PX,deltaX:ac.deltaX??0,deltaY:ac.deltaY??0});break;}
   case 'eval':markers.push({t:stamp(),name:ac.name??'eval'});void evaluate(ac.js).catch(e=>{if(!/collected/.test(e.message))recordError=e;});break;
   case 'wait':if(!Number.isFinite(ac.seconds)||ac.seconds<0)throw Error('Invalid wait');await sleep(ac.seconds*1000);break;
  }if(ac.settle)await sleep(ac.settle*1000);}
  if(held)throw Error('Unreleased mouse drag in plan');await sleep(hold*1000+POST*1000);
  const total=stamp();await send('Page.stopScreencast');started=false;await frameQueue;if(recordError)throw recordError;
  if(frames.length<1)throw Error('Empty capture');
  const concat=frames.map((f,i)=>`file '${f.file}'\noption framerate 1000000\nduration ${Math.max(1/1000000,(frames[i+1]?.t??total)-f.t).toFixed(6)}`).join('\n')+`\nfile '${frames.at(-1).file}'\noption framerate 1000000\n`;
  await fsp.writeFile(path.join(dir,'frames.ffconcat'),'ffconcat version 1.0\n'+concat);
  const result=spawnSync('ffmpeg',['-v','error','-y','-f','concat','-safe','0','-i',path.join(dir,'frames.ffconcat'),'-t',String(total),'-vf','fps=48,setsar=1','-c:v','libx264','-preset','slow','-crf','14','-pix_fmt','yuv420p','-an',path.join(out,take+'.mp4')],{encoding:'utf8'});if(result.status!==0)throw Error(result.stderr);
  const encodedProbe=spawnSync('ffprobe',['-v','error','-select_streams','v:0','-show_entries','stream=width,height,r_frame_rate,duration','-of','json',path.join(out,take+'.mp4')],{encoding:'utf8'});
  if(encodedProbe.status!==0)throw Error(encodedProbe.stderr);const encoded=JSON.parse(encodedProbe.stdout).streams[0];
  if(encoded.width!==3200||encoded.height!==1800||encoded.r_frame_rate!=='48/1'||Math.abs(Number(encoded.duration)-total)>1/24)throw Error('Encoded dimensions/fps/duration validation failed');
  const gaps=frames.slice(1).flatMap((f,i)=>f.t-frames[i].t>1/12?[{at:frames[i].t,duration:f.t-frames[i].t}]:[]);
  // Event-driven static gaps are valid, but long gaps overlapping a held drawing stroke need review; cursor-only movement does not repaint CDP frames.
  const actionGaps=gaps.filter(g=>{const h=events.filter(e=>e.kind==='move'&&e.buttons===1&&e.t>=g.at&&e.t<=g.at+g.duration);return h.length&&g.at+g.duration-h[0].t>1/8;});
  const telemetry={schema:'feynest/take/v1',take,pixelSize:[3200,1800],cssSize:[VIEW.w,VIEW.h],dpr:PX,captureFps:48,overcrank:SPEED,clock:'monotonic',clockUncertaintyMs,duration:total,sourceIn:PRE,videoSHA256:createHash('sha256').update(fs.readFileSync(path.join(out,take+'.mp4'))).digest('hex'),events,markers,targetId:target.id,frames:frames.map(f=>({t:f.t,file:f.file})),qc:{encoded,droppedRepeats:dropped,longGaps:gaps,actionGaps,passed:actionGaps.length===0}};
  await fsp.writeFile(path.join(out,take+'.pointer.json'),JSON.stringify(telemetry,null,2)+'\n');
  await fsp.writeFile(path.join(dir,'timestamps.json'),JSON.stringify(frames,null,2)+'\n');
  recorded=true;console.log(JSON.stringify({video:path.join(out,take+'.mp4'),pointer:path.join(out,take+'.pointer.json'),duration:total,actionGaps:actionGaps.length},null,2));
  if(actionGaps.length)throw Error('Action capture stalled: inspect actionGaps; take is not approved');
 }
}finally{
 // Release any held input even on an action error; never close the renderer/browser.
 if(held&&lastPosition){await send('Input.dispatchMouseEvent',{type:'mouseReleased',x:lastPosition.x*PX,y:lastPosition.y*PX,button:'left',buttons:0,clickCount:1}).catch(e=>console.error('Release failed:',e.message));}
 if(started)await send('Page.stopScreencast').catch(e=>console.error('Stop failed:',e.message));
 await frameQueue;
if(SPEED!==1){await send('Animation.setPlaybackRate',{playbackRate:1}).catch(()=>{});await send('Animation.disable').catch(()=>{});}
if(emulated){await send('Emulation.clearDeviceMetricsOverride');await send('Emulation.setVisibleSize',{width:original.outer[0],height:original.outer[1]}).catch(()=>{});}
 ws.close();process.removeListener('SIGINT',abort);process.removeListener('SIGTERM',abort);
 if(!recorded&&!a.includes('--probe')&&dir&&fs.existsSync(dir))console.error('Incomplete raw capture retained for diagnostics:',dir);
}

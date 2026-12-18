#!/usr/bin/env node
/** node scripts/mix-v62-master.mjs --plan mix.json [--out dir]
 * Plan: {frames:3538,fps:24,musicGain:0.32,dialogue:[{src,at,duration,sourceIn:0,gain:1,duckDb:-4}],sfx:[{src,at,duration,gain:0.2}],duckOnly:[{at:0,duration:4,duckDb:-3}]}
 * Times are seconds. Each entry may instead use atFrame/durationFrames. Paths resolve relative to plan.
 * At least one real dialogue/SFX entry is required; no fabricated silent final master.
 */
import fs from 'node:fs';import path from 'node:path';import os from 'node:os';import {spawnSync} from 'node:child_process';
const a=process.argv.slice(2),get=(k,d)=>{const i=a.indexOf(k);return i<0?d:a[i+1];};
if(a.includes('--help')){console.log('node scripts/mix-v62-master.mjs --plan mix.json [--out dir] [--music file]');process.exit(0);}
if(!get('--plan'))throw Error('--plan JSON is required; see script header for schema');
const planPath=path.resolve(get('--plan')),p=JSON.parse(fs.readFileSync(planPath,'utf8')),root=path.dirname(planPath);
const fps=p.fps??24,frames=p.frames??3538,sr=48000,N=Math.round(frames/fps*sr),duration=N/sr;
if(!Number.isInteger(frames)||frames<=0||!Number.isInteger(N)||fps<=0)throw Error('Invalid film duration');
const out=path.resolve(get('--out','productions/tacit-launch/public/launch/audio-v62'));fs.mkdirSync(out,{recursive:true});
const music=path.resolve(get('--music','productions/tacit-launch/public/launch/music-v62-bed.wav'));
if(!Number.isFinite(p.musicGain??.32)||(p.musicGain??.32)<=0)throw Error('musicGain must be positive');
const musicProbe=spawnSync('ffprobe',['-v','error','-show_entries','format=duration','-of','json',music],{encoding:'utf8'});
if(musicProbe.status!==0)throw Error(musicProbe.stderr);
if(Number(JSON.parse(musicProbe.stdout).format.duration)<duration-1/sr)throw Error('Music bed is shorter than film; rebuild it, never pad with silence');
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'v62-mix-'));
function run(cmd,args){const r=spawnSync(cmd,args,{encoding:'utf8',maxBuffer:8*1024*1024});if(r.status!==0)throw Error(r.stderr||r.stdout);return r.stderr;}
function interval(e){const at=e.atFrame!==undefined?e.atFrame/fps:e.at,d=e.durationFrames!==undefined?e.durationFrames/fps:e.duration;if(!Number.isFinite(at)||at<0||!Number.isFinite(d)||d<=0||at+d>duration+1/sr)throw Error('Invalid interval '+JSON.stringify(e));return {...e,at,duration:d};}
const dialogue=(p.dialogue??[]).map(interval),sfx=(p.sfx??[]).map(interval),only=(p.duckOnly??[]).map(interval);
if(!dialogue.length&&!sfx.length)throw Error('Provide actual dialogue or SFX before producing a final mix');
const duck=[...dialogue,...only].map(e=>{const d=e.duckDb??-4;if(!Number.isFinite(d)||d< -24||d>0)throw Error('duckDb must be finite, between -24 and 0');return {...e,duckDb:d,attack:d<=-10?.18:.1,release:d<=-10?.95:.55,linear:10**(d/20)};});
const raw=Buffer.alloc(N*4),smooth=t=>{const x=Math.max(0,Math.min(1,t));return x*x*(3-2*x);};
for(let i=0;i<N;i++){const t=i/sr;let g=1;for(const e of duck){if(t<e.at-e.attack||t>e.at+e.duration+e.release)continue;const depth=t<e.at?smooth((t-e.at+e.attack)/e.attack):t<e.at+e.duration?1:1-smooth((t-e.at-e.duration)/e.release);g=Math.min(g,1-(1-e.linear)*depth);}raw.writeFloatLE(g,i*4);}
try{
 const envelope=path.join(out,'duck-envelope.wav');fs.writeFileSync(path.join(tmp,'envelope.f32'),raw);
 run('ffmpeg',['-v','error','-y','-f','f32le','-ar',String(sr),'-ac','1','-i',path.join(tmp,'envelope.f32'),'-c:a','pcm_f32le',envelope]);
 const inputs=['-i',music,'-i',envelope];let graph=`[0:a]aresample=48000,aformat=sample_fmts=flt:channel_layouts=stereo,atrim=end_sample=${N},volume=${p.musicGain??.32}[bed];[1:a]pan=stereo|c0=c0|c1=c0[env];[bed][env]amultiply[ducked];`;
 let idx=2;const labels=['[ducked]'];
 for(const e of [...dialogue,...sfx]){const src=path.resolve(root,e.src);if(!fs.existsSync(src))throw Error('Missing source '+src);const srcIn=e.sourceIn??0,gain=e.gain??1;if(srcIn<0||!Number.isFinite(gain)||gain<0)throw Error('Invalid sourceIn/gain');
  const meta=JSON.parse(spawnSync('ffprobe',['-v','error','-show_entries','format=duration','-of','json',src],{encoding:'utf8'}).stdout);if(Number(meta.format?.duration)+.03<srcIn+e.duration)throw Error('Interval exceeds source: '+src);
  inputs.push('-i',src);graph+=`[${idx}:a]aresample=48000,aformat=sample_fmts=flt:channel_layouts=stereo,atrim=start_sample=${Math.round(srcIn*sr)}:end_sample=${Math.round((srcIn+e.duration)*sr)},asetpts=PTS-STARTPTS,volume=${gain},adelay=${Math.round(e.at*sr)}S:all=1[a${idx}];`;labels.push(`[a${idx}]`);idx++;
 }
 graph+=`${labels.join('')}amix=inputs=${labels.length}:normalize=0:duration=longest:dropout_transition=0,apad=whole_len=${N},atrim=end_sample=${N}[mix]`;
 const premix=path.join(out,'premix.wav');run('ffmpeg',['-v','error','-y',...inputs,'-filter_complex',graph,'-map','[mix]','-c:a','pcm_f32le',premix]);
 function loudness(file,targetTP=-1){const log=run('ffmpeg',['-hide_banner','-i',file,'-af',`loudnorm=I=-14.0:TP=${targetTP}:LRA=11:print_format=json`,'-f','null','-']);const matches=log.match(/\{[\s\S]*?\}/g);if(!matches)throw Error('No loudnorm JSON');return JSON.parse(matches.at(-1));}
 let verified,first,targetTP=-1;const master=path.join(out,'master.wav'),aac=path.join(out,'master-aac.m4a');
 for(let attempt=0;attempt<2;attempt++){
  first=loudness(premix,targetTP);const filter=`loudnorm=I=-14.0:TP=${targetTP}:LRA=11:measured_I=${first.input_i}:measured_TP=${first.input_tp}:measured_LRA=${first.input_lra}:measured_thresh=${first.input_thresh}:offset=${first.target_offset}:linear=true:print_format=json`;
  run('ffmpeg',['-v','info','-y','-i',premix,'-af',filter,'-ar','48000','-c:a','pcm_s24le',master]);
  run('ffmpeg',['-v','error','-y','-i',master,'-c:a','aac','-b:a','320k',aac]);verified=loudness(aac);
  if(Math.abs(Number(verified.input_i)+14)<=.3&&Number(verified.input_tp)<=-1)break;targetTP=-1.5;
 }
 const passed=Math.abs(Number(verified.input_i)+14)<=.3&&Number(verified.input_tp)<=-1;
 fs.writeFileSync(path.join(out,'mix-report.json'),JSON.stringify({passed,frames,fps,samples:N,duck:{floorDb:Math.min(...duck.map(e=>e.duckDb),0),attackMs:100,releaseMs:550,deepAttackMs:180,deepReleaseMs:950,intervals:duck},musicGain:p.musicGain??.32,firstPass:first,postAAC:verified,master,aac},null,2)+'\n');
 console.log(JSON.stringify({passed,master,aac,postAAC:verified},null,2));if(!passed)throw Error('Post-AAC loudness/true peak failed');
}finally{fs.rmSync(tmp,{recursive:true,force:true});}

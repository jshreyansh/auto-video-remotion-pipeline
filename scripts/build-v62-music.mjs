#!/usr/bin/env node
/** Reproducible, single-splice 48k stereo float music bed. No dev-app access.
 * node scripts/build-v62-music.mjs [--frames 3538] [--reveal-frame 968] [--source file] [--out dir] [--reveal-anchor impact|groove]
 * Analysis requires the installed Python numpy/scipy. All edit positions are sample-domain.
 */
import {spawnSync} from 'node:child_process';
import fs from 'node:fs';
import {createHash} from 'node:crypto';
import path from 'node:path';
import os from 'node:os';
const args=process.argv.slice(2), arg=(k,d)=>{const i=args.indexOf(k);return i<0?d:args[i+1];};
const revealAnchor=arg('--reveal-anchor','impact');
if(!['impact','mainDrop','groove'].includes(revealAnchor))throw Error('--reveal-anchor must be impact, mainDrop, or groove');
const frames=Number(arg('--frames',3538)), reveal=Number(arg('--reveal-frame',968));
if(!Number.isInteger(frames)||frames<2400||!Number.isInteger(reveal))throw Error('Invalid frame counts');
const source=arg('--source','/Users/openclaw/.gemini/antigravity-cli/brain/80c900e7-ed3e-49ea-a3ab-2ac6a9569126/scratch/gta6_clean_source.m4a');
const out=path.resolve(arg('--out','productions/tacit-launch/public/launch'));fs.mkdirSync(out,{recursive:true});
const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'v62-music-'));
function run(cmd,a){const r=spawnSync(cmd,a,{encoding:'utf8',maxBuffer:16*1024*1024});if(r.status!==0)throw Error(`${cmd}: ${r.stderr||r.stdout}`);return r.stdout;}
try{
 const decoded=path.join(tmp,'source.wav');
 run('ffmpeg',['-v','error','-y','-i',source,'-ar','48000','-ac','2','-c:a','pcm_f32le',decoded]);
 const analysis=JSON.parse(run('python3',['-c',String.raw`
import numpy as np,json,sys
from scipy.io import wavfile
from scipy.signal import stft,find_peaks
sr,x=wavfile.read(sys.argv[1]); m=x.mean(1)[::4]
f,t,z=stft(m,12000,nperseg=1024,noverlap=904)
on=np.maximum(0,np.diff(np.abs(z),axis=1)).sum(0); t=t[1:]
mask=(t>50)&(t<138); bpms=np.arange(125,127,.005)
scores=[abs((np.exp(2j*np.pi*t[mask]*b/60)*on[mask]).sum()) for b in bpms]
bpm=float(bpms[np.argmax(scores)])
def peak(a,b):
 ids=np.where((t>=a)&(t<b))[0];return float(t[ids[np.argmax(on[ids])]])
drop=peak(47.5,48); second=peak(162.8,163.2)
# Strong observed quarter-note attacks; these are measured attacks, not all bar labels.
p,_=find_peaks(on,distance=35,prominence=.35)
print(json.dumps({'sampleRate':sr,'sourceSamples':len(x),'bpm':bpm,'beatSeconds':60/bpm,'barSeconds':240/bpm,'mainDropSeconds':peak(48.55,48.95),'grooveDownbeatSeconds':peak(51.4,51.8),'groovePickupSeconds':peak(50.5,50.9),'firstDropSeconds':drop,'secondDropSeconds':second,'onsetResolutionSeconds':.01,'joinOutgoingSeconds':peak(137.15,137.5),'joinIncomingSeconds':peak(195.2,195.6),'phraseGridInterpretation':'4/4; outgoing is bar 48 relative to first drop, incoming is bar 18 of the second full-energy section, retaining its real ending/ring-out; bar phase inferred from arrangement','measuredBeatAttacksSeconds':[round(float(t[i]),4) for i in p if 47<t[i]<209]}))
`,decoded]));
 // Attack timestamps refer to STFT centers (10ms resolution). All subsequent positions are integer samples.
 const sr=48000,N=frames*2000, anchorSec=revealAnchor==='groove'?analysis.grooveDownbeatSeconds:revealAnchor==='mainDrop'?analysis.mainDropSeconds:analysis.firstDropSeconds, drop=Math.round(anchorSec*sr);
 const start=drop-reveal*2000, cross=Math.round(analysis.barSeconds*sr);
 const joinA=Math.round(analysis.joinOutgoingSeconds*sr),joinB=Math.round(analysis.joinIncomingSeconds*sr);
 if(start<0)throw Error('Source has insufficient intro handle');
 const joinOut=joinA-start, endA=joinA+cross, lenB=N-joinOut;
 if(joinB+lenB>analysis.sourceSamples)throw Error('Source too short for requested duration');
 const graph=`[0:a]asplit=2[a][b];[a]atrim=start_sample=${start}:end_sample=${endA},asetpts=PTS-STARTPTS[aa];[b]atrim=start_sample=${joinB}:end_sample=${joinB+lenB},asetpts=PTS-STARTPTS[bb];[aa][bb]acrossfade=ns=${cross}:o=1:c1=qsin:c2=qsin,afade=t=in:st=0:d=0.005,afade=t=out:st=${N/sr-1.5}:d=1.5,atrim=end_sample=${N}[bed]`;
 const outputBed=path.join(out,'music-v62-bed.wav'),bed=path.join(tmp,'music-v62-bed.wav');
 run('ffmpeg',['-v','error','-y','-i',decoded,'-filter_complex',graph,'-map','[bed]','-ar','48000','-c:a','pcm_f32le',bed]);
 const qc=JSON.parse(run('python3',['-c',String.raw`
import numpy as np,json,sys
from scipy.io import wavfile
sr,x=wavfile.read(sys.argv[1]);N=int(sys.argv[2]);join=float(sys.argv[3]);cross=float(sys.argv[4]);end=len(x)/sr
_,source=wavfile.read(sys.argv[5]);start=int(sys.argv[6]);joinB=int(sys.argv[7]);reveal_sec=float(sys.argv[8]);joinSample=round(join*sr)
assert len(x)==N and x.shape[1]==2 and np.isfinite(x).all()
channels={'left':x[:,0],'right':x[:,1],'mono':x.mean(1)};reports={};failure=[]
for name,v in channels.items():
 n=len(v)//4800; rms=np.sqrt((v[:n*4800].astype(float).reshape(n,4800)**2).mean(1));db=20*np.log10(np.maximum(rms,1e-12)); delta=np.diff(db)
 raw=[{'t':round((i+1)*.1,3),'deltaDb':round(float(d),3)} for i,d in enumerate(delta) if d< -3 and (i+1)*.1<end-1.5]
 # Detect a sustained edit cliff by 500ms windows either side, not a kick's natural 100ms decay.
 power=np.convolve(rms*rms,np.ones(5)/5,'valid');smooth=10*np.log10(np.maximum(power,1e-24)); cliffs=[]
 for i in range(5,len(smooth)-5):
  t=(i+2)*.1
  if (reveal_sec)<t and t+1.0<end-1.5 and smooth[i+5]-smooth[i]<-3:
   cliffs.append({'t':round(t,3),'deltaDb':round(float(smooth[i+5]-smooth[i]),3)})
 # Digital gaps are measured as 100ms RMS < -55 dBFS, excluding intentional final fade.
 gaps=[round(i*.1,3) for i,d in enumerate(db) if d < -55 and .005<i*.1<end-1.5]
 # Specifically protect the pre-fade finale region before the intentional fade.
 region=db[max(0,len(db)-120):max(1,len(db)-20)]
 # Prove whether a flagged decay is inherited bit-for-bit from the clean source, rather than introduced by our edit.
 inherited=[];introduced=[]
 # Equal-power overlap must not create >3 dB cancellation against the quieter source.
 holes=[]
 for a in range(joinSample,joinSample+round(cross*sr)-4800,4800):
  off=a-joinSample; va=v[a:a+4800]; oa=source[start+a:start+a+4800]; ib=source[joinB+off:joinB+off+4800]
  oa=oa.mean(1) if name=='mono' else oa[:,{'left':0,'right':1}[name]]
  ib=ib.mean(1) if name=='mono' else ib[:,{'left':0,'right':1}[name]]
  actual=np.sqrt(np.mean(va.astype(float)**2));floor=min(np.sqrt(np.mean(oa.astype(float)**2)),np.sqrt(np.mean(ib.astype(float)**2)))
  if actual<floor*10**(-3/20):holes.append(round(a/sr,5))
 channelIndex={'left':0,'right':1}.get(name)
 for c in cliffs:
  a=round((c['t']-.2)*sr);b=min(len(v),a+sr)
  off=start if b<=joinSample else joinB-joinSample if a>=joinSample+round(cross*sr) else None
  ref=None if off is None else source[a+off:b+off]
  if ref is not None:
   ref=ref.mean(1) if name=='mono' else ref[:,channelIndex]
  (inherited if ref is not None and np.allclose(v[a:b],ref,rtol=2e-5,atol=2e-6) else introduced).append(c)
 reports[name]={'spliceCancellation100msWindows':holes,'inheritedSourceDecays':inherited,'editInducedCliffs':introduced,'minRmsDb135to145':float(region.min()),'raw100msDropsOver3dB':raw,'sustained500msCliffs':cliffs,'silent100msWindows':gaps,'opening100msRmsDb':float(db[0])}
 if introduced or gaps or holes:failure.append(name)
# A constant-power overlap must not create an amplitude hole or large one-sample discontinuity.
splice=x[int(join*sr):int((join+cross)*sr)]
maxstep=float(np.max(np.abs(np.diff(splice,axis=0))))
print(json.dumps({'passed':not failure,'sampleCount':len(x),'durationSeconds':end,'maxSpliceSampleStep':maxstep,'channels':reports,'criteria':'No digital gaps or edit-induced sustained >3dB cliffs; inherited source transients proven against original PCM and raw 100ms decays listed for review. Final 1.5s fade excluded.'}))
`,bed,String(N),String(joinOut/sr),String(cross/sr),decoded,String(start),String(joinB),String(reveal/24)]));
 const report={...analysis,revealAnchor,revealAnchorSourceSeconds:drop/sr,sourceSHA256:createHash('sha256').update(fs.readFileSync(source)).digest('hex'),bedSHA256:createHash('sha256').update(fs.readFileSync(bed)).digest('hex'),frames,fps:24,outputSamples:N,sourceStartSample:start,revealFrame:reveal,revealSample:reveal*2000,sourceDropSample:drop,join:{outputStartSample:joinOut,outgoingStartSample:joinA,incomingStartSample:joinB,overlapSamples:cross,curve:'qsin/qsin'},filtergraph:graph,qc};
 fs.writeFileSync(path.join(out,'music-v62-analysis.json'),JSON.stringify(report,null,2)+'\n');
 if(qc.passed)fs.renameSync(bed,outputBed);
 console.log(JSON.stringify({bed:outputBed,revealAnchor,revealAnchorSourceSeconds:drop/sr,firstDropSource:analysis.firstDropSeconds,secondDropSource:analysis.secondDropSeconds,bpm:analysis.bpm,revealFrame:reveal,joinOutputSeconds:joinOut/sr,passed:qc.passed,report:path.join(out,'music-v62-analysis.json')},null,2));
 if(!qc.passed)throw Error('Music continuity gate failed: inspect music-v62-analysis.json');
}finally{fs.rmSync(tmp,{recursive:true,force:true});}

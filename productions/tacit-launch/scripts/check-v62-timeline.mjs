#!/usr/bin/env node
/** Checks v62-timeline.ts against the real media, then writes v62-mix-plan.json for scripts/mix-v62-master.mjs. */
import fs from 'node:fs'; import path from 'node:path'; import {fileURLToPath} from 'node:url'; import {spawnSync} from 'node:child_process'; import {createRequire} from 'node:module';
const prod = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), req = createRequire(path.join(prod, '../../package.json'));
const js = req('esbuild').transformSync(fs.readFileSync(path.join(prod, 'v62-timeline.ts'), 'utf8'), {loader: 'ts', format: 'esm'}).code;
const t = await import('data:text/javascript;base64,' + Buffer.from(js).toString('base64'));
const bad = [], ok = (c, m) => { if (!c) bad.push(m); }, pub = (s) => path.join(prod, 'public', s);
const probe = (f, s, e) => { const r = spawnSync('ffprobe', ['-v', 'error', ...(s === 'v' ? ['-count_frames'] : []), '-select_streams', s, '-show_entries', `stream=${e}`, '-of', 'json', f], {encoding: 'utf8'}); if (r.status) throw Error(r.stderr); return JSON.parse(r.stdout).streams[0]; };
ok(t.SHOTS.length === 28, `needs 28 shots, got ${t.SHOTS.length}`);
ok(t.SHOTS[0].frames[0] === 0, 'must start at 0');
ok(t.SHOTS.at(-1).frames[1] === t.TOTAL_FRAMES, 'must end on TOTAL_FRAMES');
t.SHOTS.forEach((s, i) => {
  ok(s.n === i + 1, `shot ${s.id}: number`);
  ok(s.frames[1] > s.frames[0], `shot ${s.id}: empty`);
  if (i) ok(s.frames[0] === t.SHOTS[i - 1].frames[1], `gap or overlap before ${s.id}`);
  if (s.kind === 'clip') {
    const v = probe(pub(s.src), 'v', 'nb_read_frames,width,height,pix_fmt,color_range,r_frame_rate');
    const rate = s.playbackRate ?? 1;
    const needed = s.clipIn + (s.frames[1] - s.frames[0]) * rate;
    ok(+v.nb_read_frames + 0.5 >= needed, `${s.id}: clip has ${v.nb_read_frames} frames, shot needs ${needed.toFixed(1)}`);
    ok(v.width === 1920 && v.height === 1080 && v.pix_fmt === 'yuv420p' && v.color_range === 'tv' && v.r_frame_rate === '24/1', `${s.id}: format ${JSON.stringify(v)}`);
  }
  if (s.kind === 'product') {
    const k = t.TAKES[s.take];
    const next = t.SHOTS[i + 1];
    const tail = next?.kind === 'product' ? next.dissolveIn : 0;
    const durFrames = s.frames[1] - s.frames[0];
    ok(k?.shot === s.id, `${s.take} points at another shot`);
    ok(fs.existsSync(pub(k.src)), `${s.take}: missing video ${k.src}`);
    ok(fs.existsSync(pub(k.pointerSrc)), `${s.take}: missing pointer ${k.pointerSrc}`);
    const neededSec = k.sourceIn + ((durFrames + tail) / t.FPS) * (k.playbackRate ?? 1);
    ok(neededSec <= k.filmSeconds + 0.05, `${s.take}: needs ${neededSec.toFixed(2)}s, take is ${k.filmSeconds}s`);
    const moves = k.moves ?? (k.move ? [k.move] : []);
    for (let m = 0; m < moves.length; m++) {
      const mv = moves[m];
      ok(mv.endFrame <= durFrames, `${s.take}: move ${m} runs past the shot (${mv.endFrame} > ${durFrames})`);
      for (const [x, y, w] of [mv.from, mv.to]) {
        ok(w >= t.MIN_REGION_WIDTH - 1e-6 && x >= 0 && y >= 0 && x + w <= 3200.001 && y + w * 9 / 16 <= 1800.001, `${s.take}: region out of bounds`);
      }
    }
  }
});
ok(t.shotById('desk-reveal').frames[0] === t.REVEAL_FRAME, 'desk is not on REVEAL_FRAME');
const id = probe(pub(t.IDENT.src), 'v', 'nb_read_frames');
ok(+id.nb_read_frames === t.IDENT.identFrames, 'ident length');
ok(fs.existsSync(pub(t.IDENT.stillSrc)), 'mark still missing');
for (const v of t.VOICES) {
  const a = probe(pub(v.src), 'a', 'duration_ts,sample_rate,channels');
  ok(+a.duration_ts === v.durationFrames * 2000 && +a.sample_rate === 48000 && a.channels === 2, `${v.id}: wav ${JSON.stringify(a)}`);
  ok(v.speech[1] <= v.durationFrames / t.FPS, `${v.id}: speech past file`);
}
for (const c of t.SFX_CUES) {
  ok(c.playAt >= 0 && c.playAt < t.TOTAL_FRAMES, `sfx ${c.why}`);
  ok(fs.existsSync(pub(t.SFX[c.sfx].src)), `missing ${c.sfx}`);
}
if (bad.length) { console.error('FAILED\n' + bad.join('\n')); process.exit(1); }
fs.writeFileSync(path.join(prod, 'v62-mix-plan.json'), JSON.stringify(t.mixPlan(), null, 2) + '\n');
console.log(`PASS  ${t.SHOTS.length} shots, ${t.TOTAL_FRAMES} frames = ${(t.TOTAL_FRAMES / t.FPS).toFixed(4)} s, desk on ${t.REVEAL_FRAME} (mainDrop), VO-free`);
console.table(t.SPEECH_INTERVALS);

// Audio for "Mẹ dắt đi xem mắt" (voices, effects and music beds from ElevenLabs, in out/audio/xem-mat).
//
//   node examples/me-dat-di-xem-mat.mix.mjs probe
//       measure every clip -> out/audio/xem-mat/durations.json (the generator stretches shots to fit)
//   node examples/me-dat-di-xem-mat.mix.mjs mix out/me-dat-di-xem-mat.mp4 out/me-dat-di-xem-mat.final.mp4
//       lay every cue from examples/me-dat-di-xem-mat.cues.json under the silent render
//
// A cue is { key, at, vol } plus, for ambiences and music beds, { loop: true, len, fade }:
// the clip is repeated to fill `len` seconds and faded in and out over `fade` seconds.
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const ffmpeg = createRequire(import.meta.url)('ffmpeg-static');
const DIR = 'out/audio/xem-mat';
const CUES = 'examples/me-dat-di-xem-mat.cues.json';

// Every sound effect and ambience (keys s_*) is scaled by this, so they sit under the voices.
const SFX_GAIN = 0.55;
// One-shot effects that run long are cut to these lengths (seconds).
const MAX_LEN = { s_scratch: 1.6, s_boing: 1.4, s_pop: 1.2, s_rumble: 2.2 };

const stderrOf = (args) => spawnSync(ffmpeg, args, { encoding: 'utf8' }).stderr;
const durationOf = (file) => {
  const m = /Duration: (\d+):(\d+):([\d.]+)/.exec(stderrOf(['-hide_banner', '-i', file]));
  return m ? Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]) : 0;
};
const fileOf = (key) => [`${DIR}/${key}.mp3`, `${DIR}/${key}.wav`].find(existsSync);

const probe = () => {
  const out = {};
  for (const f of readdirSync(DIR)) {
    const m = /^(.+)\.(mp3|wav)$/.exec(f);
    if (m) out[m[1]] = Math.round(durationOf(`${DIR}/${f}`) * 100) / 100;
  }
  writeFileSync(`${DIR}/durations.json`, JSON.stringify(out, null, 1) + '\n');
  console.log(`${Object.keys(out).length} clips measured`);
};

const mix = (video, outFile) => {
  const { cues, duration } = JSON.parse(readFileSync(CUES, 'utf8'));
  const used = cues.filter((c) => {
    if (fileOf(c.key)) return true;
    console.warn(`missing clip ${c.key}, skipped`);
    return false;
  });
  const args = ['-y', '-hide_banner', '-loglevel', 'error', '-i', video];
  const chains = [];
  used.forEach((c, i) => {
    if (c.loop) args.push('-stream_loop', '-1');
    args.push('-i', fileOf(c.key));
    let shape = '';
    if (c.loop) {
      const len = Math.max(0.2, c.len ?? 4), fade = Math.min(c.fade ?? 0.3, len / 3);
      shape = `atrim=0:${len},afade=t=in:d=${fade},afade=t=out:st=${Math.max(0, len - fade)}:d=${fade},`;
    } else if (MAX_LEN[c.key]) {
      const max = MAX_LEN[c.key];
      shape = `atrim=0:${max},afade=t=out:st=${Math.max(0, max - 0.4)}:d=0.4,`;
    }
    const ms = Math.max(0, Math.round(c.at * 1000));
    const vol = c.key.startsWith('s_') ? c.vol * SFX_GAIN : c.vol;
    chains.push(`[${i + 1}:a]${shape}aresample=44100,aformat=channel_layouts=stereo,volume=${vol},adelay=${ms}|${ms}[a${i}]`);
  });
  const filter = `${chains.join(';')};${used.map((_, i) => `[a${i}]`).join('')}amix=inputs=${used.length}:normalize=0:dropout_transition=0,alimiter=limit=0.9,apad,atrim=0:${duration}[mix]`;
  writeFileSync(`${DIR}/mix-filter.txt`, filter);
  execFileSync(ffmpeg, [...args, '-filter_complex_script', `${DIR}/mix-filter.txt`, '-map', '0:v', '-map', '[mix]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', outFile], { stdio: 'inherit' });
  console.log(`wrote ${outFile} with ${used.length} cues`);
};

const [cmd, a, b] = process.argv.slice(2);
if (cmd === 'probe') probe();
else if (cmd === 'mix') mix(a ?? 'out/me-dat-di-xem-mat.mp4', b ?? 'out/me-dat-di-xem-mat.final.mp4');
else console.log('usage: probe | mix <video> <out>');

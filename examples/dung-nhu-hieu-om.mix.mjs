// Audio for "Đừng như Hiếu Ốm" (voices + sound effects from ElevenLabs, in out/audio/hieu-om).
//
//   node examples/dung-nhu-hieu-om.mix.mjs probe
//       measure every clip -> out/audio/hieu-om/durations.json (the generator stretches shots to fit),
//       find the pauses in l13 where the bleeps go, and write the bleep tone s_beep.wav
//   node examples/dung-nhu-hieu-om.mix.mjs mix out/dung-nhu-hieu-om.mp4 out/dung-nhu-hieu-om.final.mp4
//       lay every cue from examples/dung-nhu-hieu-om.cues.json under the silent render
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const ffmpeg = createRequire(import.meta.url)('ffmpeg-static');
const DIR = 'out/audio/hieu-om';
const CUES = 'examples/dung-nhu-hieu-om.cues.json';

// Long effects are cut to these lengths (seconds) and faded out.
const MAX_LEN = {
  s_rain: 7, s_tick: 3, s_typing: 3, s_drums: 3, s_footsteps: 3.2, s_crickets: 2.5, s_scribble: 3,
  s_pages: 2.2, s_door: 2.5, s_thunder: 3, s_rewind: 2.5, s_typewriter: 3, s_sigh: 2.5, s_whoosh: 0.8,
};

const stderrOf = (args) => spawnSync(ffmpeg, args, { encoding: 'utf8' }).stderr;
const durationOf = (file) => {
  const m = /Duration: (\d+):(\d+):([\d.]+)/.exec(stderrOf(['-hide_banner', '-i', file]));
  return m ? Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]) : 0;
};
const fileOf = (key) => [`${DIR}/${key}.mp3`, `${DIR}/${key}.wav`].find(existsSync);

const probe = () => {
  // Bleep tone for the swearing in 3.4.
  execFileSync(ffmpeg, ['-y', '-hide_banner', '-loglevel', 'error', '-f', 'lavfi', '-i', 'sine=frequency=1000:duration=0.55', '-af', 'volume=0.5,afade=t=in:d=0.02,afade=t=out:st=0.5:d=0.05', `${DIR}/s_beep.wav`]);
  const out = {};
  for (const f of readdirSync(DIR)) {
    const m = /^(.+)\.(mp3|wav)$/.exec(f);
    if (m) out[m[1]] = Math.round(durationOf(`${DIR}/${f}`) * 100) / 100;
  }
  // The pauses after "Anh thì biết cái…" and "Làm leader mà…" carry the bleeps.
  const sil = stderrOf(['-hide_banner', '-i', `${DIR}/l13.mp3`, '-af', 'silencedetect=noise=-35dB:d=0.15', '-f', 'null', '-']);
  out.l13_beeps = [...sil.matchAll(/silence_start: ([\d.]+)/g)].map((m) => Number(m[1])).filter((t) => t > 0.3 && t < out.l13 - 0.2).slice(0, 2);
  writeFileSync(`${DIR}/durations.json`, JSON.stringify(out, null, 1) + '\n');
  console.log(`${Object.keys(out).length - 1} clips measured; bleeps at ${out.l13_beeps.join(', ')}s`);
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
    args.push('-i', fileOf(c.key));
    const max = MAX_LEN[c.key];
    const trim = max ? `atrim=0:${max},afade=t=out:st=${Math.max(0, max - 0.6)}:d=0.6,` : '';
    const ms = Math.max(0, Math.round(c.at * 1000));
    chains.push(`[${i + 1}:a]${trim}aresample=44100,aformat=channel_layouts=stereo,volume=${c.vol},adelay=${ms}|${ms}[a${i}]`);
  });
  const filter = `${chains.join(';')};${used.map((_, i) => `[a${i}]`).join('')}amix=inputs=${used.length}:normalize=0:dropout_transition=0,alimiter=limit=0.9,apad,atrim=0:${duration}[mix]`;
  writeFileSync(`${DIR}/mix-filter.txt`, filter);
  execFileSync(ffmpeg, [...args, '-filter_complex_script', `${DIR}/mix-filter.txt`, '-map', '0:v', '-map', '[mix]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', outFile], { stdio: 'inherit' });
  console.log(`wrote ${outFile} with ${used.length} cues`);
};

const [cmd, a, b] = process.argv.slice(2);
if (cmd === 'probe') probe();
else if (cmd === 'mix') mix(a ?? 'out/dung-nhu-hieu-om.mp4', b ?? 'out/dung-nhu-hieu-om.final.mp4');
else console.log('usage: probe | mix <video> <out>');

// Audio for "FE đua deadline 2027": voices, effects and music laid under the silent render.
//   node examples/fe-deadline-2027.mix.mjs out/fe-deadline-2027.mp4 out/fe-deadline-2027.final.mp4
// Clips live in out/audio/fe-deadline-2027 (voices v1-v7 and s_rotor from ElevenLabs,
// voice "Cuong" oDwTDN34TJi6YiaJ8uzb for every line; the other effects come from the series' shared folder).
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const ffmpeg = createRequire(import.meta.url)('ffmpeg-static');
const DIR = 'out/audio/fe-deadline-2027';
const DURATION = 15.6;
const DONE = 12.6; // midnight, matches the generator

// key, start (s), volume, and optional: len (cut + fade out), loop (repeat to fill len)
const cues = [
  { key: 'm_epic', at: 0, vol: 0.28, len: DURATION },
  { key: 's_rotor', at: 0, vol: 0.32, len: DURATION, loop: true },
  { key: 's_whoosh', at: 0.8, vol: 0.6 },
  // Voices, one per bubble
  { key: 'v1', at: 0.8, vol: 1.1 },
  { key: 'v2', at: 3.4, vol: 1.1 },
  { key: 's_typing', at: 3.4, vol: 0.5 },
  { key: 'v3', at: 5.4, vol: 1.1 },
  { key: 'v4', at: 7.4, vol: 1.1 },
  { key: 'v5', at: 9.4, vol: 1.1 },
  { key: 'v6', at: 11.0, vol: 1.1 },
  // Obstacles (beats as in the generator)
  { key: 's_roar', at: 0.9, vol: 0.55 },
  { key: 's_vibrate', at: 1.9, vol: 0.5 }, // bug buzz, wave 1
  { key: 's_pop', at: 3.4, vol: 0.7, len: 0.5 },
  { key: 's_paper', at: 4.5, vol: 0.7 },
  { key: 's_slam', at: 5.0, vol: 0.8 },
  { key: 's_ting', at: 5.4, vol: 0.7 },
  { key: 's_swipe', at: 5.55, vol: 0.7 },
  { key: 's_vibrate', at: 6.3, vol: 0.5 }, // bug buzz, wave 2
  { key: 's_pop', at: 7.4, vol: 0.7, len: 0.5 },
  { key: 's_thunder', at: 8.35, vol: 0.75, len: 1.6 },
  { key: 's_crash', at: 8.75, vol: 0.45 },
  { key: 's_whoosh', at: 9.4, vol: 0.9 },
  { key: 's_roar', at: 9.6, vol: 0.45 },
  { key: 's_tense', at: 10.2, vol: 0.5 },
  { key: 's_boing', at: DONE, vol: 0.5, len: 0.6 }, // the cloud bursts
  // One tick per day of the 20-day countdown, louder over the last three
  ...Array.from({ length: 20 }, (_, i) => ({ key: "s_tick", at: DONE - 10 + i * 0.5, vol: i >= 17 ? 0.9 : 0.45, len: 0.4 })),
  // Midnight
  { key: 's_firework', at: DONE, vol: 0.8 },
  { key: 's_crowd', at: DONE + 0.1, vol: 0.55, len: 3 },
  { key: 's_firework', at: DONE + 1.1, vol: 0.6 },
  { key: 'v7', at: DONE - 0.1, vol: 1.15 },
];

const args = ['-y', '-hide_banner', '-loglevel', 'error', '-i', process.argv[2] ?? 'out/fe-deadline-2027.mp4'];
const chains = cues.map((c, i) => {
  if (c.loop) args.push('-stream_loop', '-1');
  args.push('-i', `${DIR}/${c.key}.mp3`);
  const cut = c.len ? `atrim=0:${c.len},afade=t=out:st=${Math.max(0, c.len - 0.6)}:d=0.6,` : '';
  const ms = Math.round(c.at * 1000);
  return `[${i + 1}:a]${cut}aresample=44100,aformat=channel_layouts=stereo,volume=${c.vol},adelay=${ms}|${ms}[a${i}]`;
});
const filter = `${chains.join(';')};${cues.map((_, i) => `[a${i}]`).join('')}amix=inputs=${cues.length}:normalize=0:dropout_transition=0,alimiter=limit=0.8:level=0,apad,atrim=0:${DURATION}[mix]`;
writeFileSync(`${DIR}/mix-filter.txt`, filter);
const out = process.argv[3] ?? 'out/fe-deadline-2027.final.mp4';
execFileSync(ffmpeg, [...args, '-filter_complex_script', `${DIR}/mix-filter.txt`, '-map', '0:v', '-map', '[mix]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', out], { stdio: 'inherit' });
console.log(`wrote ${out} with ${cues.length} cues`);

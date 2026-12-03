// Audio for "Chuyện tình Hoàng & Vân": voices in audio/tap-N, effects (s_*) and music (m_*) in audio/shared.
//
//   node series/chuyen-tinh-hoang-van/mix.mjs probe
//       measure every clip -> durations.json in each audio folder (the generators stretch shots to fit)
//   node series/chuyen-tinh-hoang-van/mix.mjs tap-3 [silent.mp4] [final.mp4]
//       lay every cue from episodes/tap-3.cues.json under the silent render
//
// A cue is { key, at, vol } plus, for ambiences and music beds, { loop: true, len, fade }:
// the clip is repeated to fill `len` seconds and faded in and out over `fade` seconds.
import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ffmpeg = createRequire(import.meta.url)('ffmpeg-static');
const SERIES = dirname(fileURLToPath(import.meta.url));
const AUDIO = join(SERIES, 'audio');
const OUT = 'out/chuyen-tinh-hoang-van';

// Every sound effect and ambience (keys s_*) is scaled by this, so they sit under the voices.
const SFX_GAIN = 0.55;
// maxLen: one-shot effects that run long are cut to these lengths (seconds).
// gain: clips recorded quieter or louder than the rest, brought level (linear).
const EPISODES = {
  'tap-1': { maxLen: { s_scratch: 1.6, s_boing: 1.4, s_pop: 1.2, s_rumble: 2.2 }, gain: {} },
  'tap-2': {
    maxLen: { s_scratch: 1.6, s_boing: 1.4, s_pop: 1.2, s_rumble: 2.2 },
    gain: { a01: 3.2, a02: 1.7, a03: 1.8, a04: 2.7, a05: 1.4, m_tired: 2.4, m_kid: 0.65, m_monster: 0.75, m_drum: 0.75, s_roar: 0.8, s_shutter: 4 },
  },
  'tap-3': {
    maxLen: { s_boing: 1.4, s_pop: 1.2 },
    gain: { a01: 3, a02: 2.2, a03: 1.5, h05: 1.8, h10: 0.75, n11: 1.7, m_guitar: 1.8, m_tired: 2.4, m_drum: 0.75, s_shutter: 4 },
  },
};

const durationOf = (file) => {
  const { stderr } = spawnSync(ffmpeg, ['-hide_banner', '-i', file], { encoding: 'utf8' });
  const m = /Duration: (\d+):(\d+):([\d.]+)/.exec(stderr);
  return m ? Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]) : 0;
};

const probe = () => {
  for (const entry of readdirSync(AUDIO, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const dir = join(AUDIO, entry.name), out = {};
    for (const f of readdirSync(dir)) {
      const m = /^(.+)\.(mp3|wav)$/.exec(f);
      if (m) out[m[1]] = Math.round(durationOf(join(dir, f)) * 100) / 100;
    }
    writeFileSync(join(dir, 'durations.json'), JSON.stringify(out, null, 1) + '\n');
    console.log(`${entry.name}: ${Object.keys(out).length} clips measured`);
  }
};

const mix = (episode, video, outFile) => {
  const { maxLen = {}, gain = {} } = EPISODES[episode] ?? {};
  // A clip in the episode's own folder wins over a shared one.
  const fileOf = (key) => [episode, 'shared'].flatMap((d) => ['mp3', 'wav'].map((x) => join(AUDIO, d, `${key}.${x}`))).find(existsSync);
  const { cues, duration } = JSON.parse(readFileSync(join(SERIES, 'episodes', `${episode}.cues.json`), 'utf8'));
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
    } else if (maxLen[c.key]) {
      const max = maxLen[c.key];
      shape = `atrim=0:${max},afade=t=out:st=${Math.max(0, max - 0.4)}:d=0.4,`;
    }
    const ms = Math.max(0, Math.round(c.at * 1000));
    const vol = (c.key.startsWith('s_') ? c.vol * SFX_GAIN : c.vol) * (gain[c.key] ?? 1);
    chains.push(`[${i + 1}:a]${shape}aresample=44100,aformat=channel_layouts=stereo,volume=${vol},adelay=${ms}|${ms}[a${i}]`);
  });
  const filter = `${chains.join(';')};${used.map((_, i) => `[a${i}]`).join('')}amix=inputs=${used.length}:normalize=0:dropout_transition=0,alimiter=limit=0.9,apad,atrim=0:${duration}[mix]`;
  const tmp = mkdtempSync(join(tmpdir(), 'mix-'));
  try {
    const script = join(tmp, 'filter.txt');
    writeFileSync(script, filter);
    execFileSync(ffmpeg, [...args, '-filter_complex_script', script, '-map', '0:v', '-map', '[mix]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', outFile], { stdio: 'inherit' });
  } finally {
    rmSync(tmp, { recursive: true, force: true });
  }
  console.log(`wrote ${outFile} with ${used.length} cues`);
};

const [cmd, a, b] = process.argv.slice(2);
if (cmd === 'probe') probe();
else if (/^tap-\d+$/.test(cmd ?? '')) mix(cmd, a ?? `${OUT}/${cmd}.mp4`, b ?? `${OUT}/${cmd}.final.mp4`);
else console.log('usage: probe | tap-N [silent.mp4] [final.mp4]');

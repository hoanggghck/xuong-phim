// Audio for "Chuyện tình Hoàng & Vân": voices in audio/tap-N, effects (s_*) and music (m_*) in audio/shared.
//
//   node series/chuyen-tinh-hoang-van/mix.mjs probe
//       measure every clip -> durations.json in each audio folder (the generators stretch shots to fit)
//   node series/chuyen-tinh-hoang-van/mix.mjs tap-3 [silent.mp4] [final.mp4]
//       lay every cue from episodes/tap-3.cues.json under the silent render
//
//   node series/chuyen-tinh-hoang-van/mix.mjs full
//       join every episode's final film into one, without the "Còn tiếp…" endings -> out/chuyen-tinh-hoang-van/tron-bo.final.mp4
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
  'tap-1': { maxLen: { s_boing: 1.4, s_pop: 1.2 }, gain: {} },
  'tap-2': {
    maxLen: { s_boing: 1.4, s_pop: 1.2 },
    gain: { a01: 3.2, a02: 1.7, a03: 1.8, a04: 2.7, a05: 1.4, m_tired: 2.4, m_kid: 0.65, m_monster: 0.75, m_drum: 0.75, s_roar: 0.8, s_shutter: 4 },
  },
  'tap-3': {
    maxLen: { s_boing: 1.4, s_pop: 1.2 },
    gain: { a01: 3, a02: 2.2, a03: 1.5, h05: 1.8, h10: 0.75, n11: 1.7, m_guitar: 1.8, m_tired: 2.4, m_drum: 0.75, s_shutter: 4 },
  },
  'tap-4': {
    maxLen: { s_boing: 1.4, s_pop: 1.2 },
    gain: {
      h02: 1.3, v01: 2.4, v02: 2, v03: 2.2, v04: 2, v05: 1.25, v06: 0.9, v07: 1.8, v08: 1.7, v09: 2.2, s_ooh: 4.5, s_truck: 4.5, s_heart: 2, s_giggle: 12, m_love: 1.8, m_epic: 0.75, m_fail: 1.6,
      s_shutter: 4, s_sizzle: 22, s_rain: 14, s_crowd: 7, s_wind: 7, s_cicada: 8, s_paper: 3.5, s_vibrate: 3, s_slam: 1.5, s_doorbell: 2.5, s_swipe: 2.5, s_whoosh: 1.4,
    },
  },
  'tap-5': {
    maxLen: { s_boing: 1.4, s_pop: 1.2 },
    gain: {
      v01: 1.5, v02: 3.5, v03: 2,
      m_love: 1.8, m_guitar: 1.8, m_kid: 0.65, m_epic: 0.75, m_fail: 1.6,
      s_ooh: 4.5, s_heart: 2, s_giggle: 12, s_shutter: 4, s_sizzle: 22, s_rain: 14, s_crowd: 7, s_wind: 7, s_paper: 3.5, s_vibrate: 3, s_slam: 1.5, s_swipe: 2.5, s_whoosh: 1.4,
    },
  },
  'tap-6': {
    maxLen: { s_boing: 1.4, s_pop: 1.2 },
    gain: {
      h08: 1.6, m01: 1.3,
      v01: 4.5, v02: 3.9, v03: 3.7, v04: 2.5, v05: 1.5, v06: 1.4, v07: 2.9, v08: 2.4, v09: 1.4, v10: 1.7, v11: 2.1, v12: 1.45, v13: 1.6, v14: 2.2, v15: 1.5, v16: 4.9,
      m_love: 1.8, m_tired: 2.4, m_drum: 0.75,
      s_ooh: 4.5, s_giggle: 12, s_shutter: 4, s_sizzle: 22, s_wind: 7, s_paper: 3.5, s_vibrate: 3, s_slam: 1.5, s_swipe: 2.5, s_whoosh: 1.4, s_doorbell: 2.5,
    },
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

// The episodes were mixed at different loudness; bring each to the same level (LUFS) in the joined film.
const FULL_LUFS = -19.5;
const gainOf = (file) => {
  const { stderr } = spawnSync(ffmpeg, ['-hide_banner', '-i', file, '-vn', '-af', 'ebur128', '-f', 'null', '-'], { encoding: 'utf8', maxBuffer: 1e8 });
  return Math.round((FULL_LUFS - Number(/Summary:[^]*?I: +(-[0-9.]+) LUFS/.exec(stderr)[1])) * 10) / 10;
};

// Where each episode stops in the joined film, just before its "Còn tiếp…" (seconds; the last one plays out).
// Episode 3 stops right after "Ok.", before the jump: episode 4 opens on that same jump and freeze flash.
// Update these when an episode's timing changes.
const FULL_END = { 'tap-1': 278.7, 'tap-2': 260.1, 'tap-3': 273.7 };

// One film out of every final episode, re-encoded so the cuts land on exact frames.
const full = (outFile) => {
  const eps = Object.keys(EPISODES).map((e) => {
    const file = `${OUT}/${e}.final.mp4`;
    const whole = JSON.parse(readFileSync(join(SERIES, 'episodes', `${e}.cues.json`), 'utf8')).duration;
    return { file, frames: Math.round((FULL_END[e] ?? whole) * 30), cut: e in FULL_END };
  });
  const chains = eps.map(({ file, frames, cut }, i) => {
    const len = frames / 30;
    const fade = cut ? `afade=t=out:st=${len - 0.35}:d=0.35,` : '';
    return `[${i}:v]trim=end_frame=${frames},setpts=PTS-STARTPTS[v${i}];`
      + `[${i}:a]aresample=44100,volume=${gainOf(file)}dB,alimiter=limit=0.9:level=disabled,apad,atrim=0:${len},${fade}asetpts=PTS-STARTPTS[a${i}]`;
  });
  execFileSync(ffmpeg, ['-y', '-hide_banner', '-loglevel', 'error', ...eps.flatMap((e) => ['-i', e.file]),
    '-filter_complex', `${chains.join(';')};${eps.map((_, i) => `[v${i}][a${i}]`).join('')}concat=n=${eps.length}:v=1:a=1[v][a]`,
    '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', '30', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', outFile], { stdio: 'inherit' });
  console.log(`wrote ${outFile}: ${eps.length} episodes, ${(eps.reduce((n, e) => n + e.frames, 0) / 30).toFixed(1)}s`);
};

const [cmd, a, b] = process.argv.slice(2);
if (cmd === 'probe') probe();
else if (cmd === 'full') full(a ?? `${OUT}/tron-bo.final.mp4`);
else if (/^tap-\d+$/.test(cmd ?? '')) mix(cmd, a ?? `${OUT}/${cmd}.mp4`, b ?? `${OUT}/${cmd}.final.mp4`);
else console.log('usage: probe | full [film.mp4] | tap-N [silent.mp4] [final.mp4]');

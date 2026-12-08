// Timeline, camera, dialogue, subtitles, audio cues and film output.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  W, H, CARD_STEP, backdrop, CUR, characters, actions, r2, rect, text, setCur, inSet, newRow,
} from './stage.mjs';

// ======================= TIMELINE =======================
export let T = 0;
export const A = (char, d, f = {}, at = T) => actions.push({ char, do: d, ...f, at: r2(at) });
export let CAM = { x: 640, y: 360, z: 1 };
export const cam = (x, y, zoom, dur = 0.001, easing = 'linear', at = T) => { actions.push({ do: 'camera', to: { x: r2(x), y: r2(y), zoom }, duration: dur, easing, at: r2(at) }); CAM = { x, y, z: zoom }; };
export const fit = (x, y, z) => [Math.min(Math.max(x, 640 / z), W - 640 / z), Math.min(Math.max(y, 360 / z), H - 360 / z)];
export const cut = (set, x = 640, y = 360, zoom = 1) => { const [fx, fy] = fit(x, y, zoom); cam(fx, set.oy + fy, zoom); };
export const pan = (set, x, y, zoom, dur, easing = 'easeInOut') => { const [fx, fy] = fit(x, y, zoom); cam(fx, set.oy + fy, zoom, dur, easing); };
// ---------- audio ----------
// Each film fills VOICE and DUR through loadAudio().
export const DUR = {};
export const VOICE = {};
export const voiced = new Set();
// Key for a line: quotes and wrapping parentheses are not spoken. Each clip plays once.
export const voiceOf = (line) => {
  const key = VOICE[line.replace(/["“”]/g, '').replace(/^\((.*)\)$/, '$1').trim()];
  if (!key || voiced.has(key)) return undefined;
  voiced.add(key);
  return key;
};
export const cues = [];
export let stretch = 0;
export const cue = (key, at = T, vol = 1, o = {}) => cues.push({ key, at: r2(at), vol, ...o });
export const sfx = (key, offset = 0, vol = 0.6, o = {}) => cue(key, T + offset, vol, o);
export const clip = (key) => DUR[key] ?? 0;
export let bedOpen = null;
export const musicBed = (key, vol = 0.16, at = T) => {
  if (bedOpen) { bedOpen.len = r2(at - bedOpen.at); if (bedOpen.len > 0.3) cues.push(bedOpen); }
  bedOpen = key ? { key, at: r2(at), vol, loop: true, fade: 1.2 } : null;
};
export const hold = (d) => { T += d + stretch; stretch = 0; };
export const expr = (char, v, at = T, duration) => A(char, 'expression', { value: v, ...(duration ? { duration } : {}) }, at);
// A spoken line: the bubble stays up for the whole clip; the extra time stretches the shot.
export const say = (char, t, dur, o = {}) => {
  const at = o.at ?? T;
  const key = voiceOf(t);
  let eff = dur;
  if (key) { cue(key, at); eff = Math.max(dur, clip(key) + 0.25); if (o.at === undefined) stretch += eff - dur; }
  const { at: _a, ...rest } = o;
  A(char, 'say', { text: t, duration: r2(eff), ...rest }, at);
};
export const showCard = (c, dur) => { cam(c.x, c.y, 1); T += dur + stretch; stretch = 0; };
export const MARKS = [];
export const mark = (name) => MARKS.push(`${name}@${r2(T)}`);

// Burned-in subtitle on the current shot (narration), placed in screen space for the camera at call time.
export const sub = (line, start, dur, o = {}) => {
  const key = voiceOf(line);
  if (key) {
    cue(key, start);
    const need = clip(key) + 0.2;
    if (need > dur) { stretch += need - dur; dur = need; }
  }
  const { x, y, z } = CAM;
  setCur(0);
  const sx = (px) => x + (px - 640) / z, sy = (py) => y + (py - 360) / z;
  const when = [[start, start + dur]];
  rect(sx(0), sy(630), W / z, 80 / z, '#000000', { opacity: 0.55, depth: 90000, when });
  text(sx(640), sy(670), line, (o.size ?? 30) / z, o.fg ?? '#fff6d8', { depth: 90001, when, outline: '#2a2020', olw: 4 / z });
  return dur;
};
// Narration spread over several subtitle lines (per-line durations, each stretched to its clip).
export const narrate = (lines, start, durs) => {
  let t = start;
  lines.forEach((l, i) => { const d = Array.isArray(durs) ? durs[i] : durs; t += sub(l, t, d); });
  return t;
};
// Screen-space overlay helpers for pop-up text over the current shot.
export const pop = (line, px, py, size, fill, when, o = {}) => {
  const { x, y, z } = CAM;
  setCur(0);
  return text(x + (px - 640) / z, y + (py - 360) / z, line, size / z, fill, { depth: 80000, when, outline: o.outline ?? '#ffffff', olw: (o.olw ?? 6) / z });
};
export const screenRect = (px, py, w, h, fill, when, o = {}) => {
  const { x, y, z } = CAM;
  setCur(0);
  return rect(x + (px - 640) / z, y + (py - 360) / z, w / z, h / z, fill, { depth: o.depth ?? 79999, when, r: (o.r ?? 0) / z, ink: o.ink, opacity: o.opacity });
};
// Game-style name card sliding in on the right of the current shot.
export const nameCard = (lines, start, dur) => {
  const when = [[start, start + dur]];
  screenRect(760, 70, 480, 54 + lines.length * 40, '#ffffff', when, { r: 16, ink: true });
  screenRect(760, 70, 480, 44, '#f2994a', when, { r: 16 });
  pop(lines[0], 1000, 93, 28, '#ffffff', when, { outline: '#c06a2a', olw: 4 });
  lines.slice(1).forEach((l, i) => pop(l, 1000, 146 + i * 40, 22, '#3b3b48', when, { olw: 2 }));
};

export const setCam = (c) => { CAM = c; };
const SERIES = join(dirname(fileURLToPath(import.meta.url)), '..');
// Clip lengths come from audio/shared (effects, music) and audio/<episode> (voices); see mix.mjs probe.
export const loadAudio = (episode, voice) => {
  Object.assign(VOICE, voice);
  for (const dir of ['shared', episode]) {
    const file = join(SERIES, 'audio', dir, 'durations.json');
    if (existsSync(file)) Object.assign(DUR, JSON.parse(readFileSync(file, 'utf8')));
  }
};
// A full-frame graphic on the card row, created on first use below every set made so far.
export const card = (draw) => {
  if (cardRowY === null) cardRowY = newRow();
  const x0 = cardIndex++ * CARD_STEP;
  setCur(cardRowY);
  draw(x0, cardRowY);
  return { x: x0 + 640, y: cardRowY + 360 };
};
let cardRowY = null, cardIndex = 0;
// Place the card row now, below the sets made so far, instead of on first use.
export const cardRow = () => { if (cardRowY === null) cardRowY = newRow(); setCur(cardRowY); };
// Write the scene and its cue sheet. The world is laid out in 1280x720 units; outScale 1.5 renders 1920x1080.
export const writeFilm = (episode, { title, outScale = 1 }) => {
  const out = join(SERIES, 'episodes', `${episode}.yaml`);
  const total = r2(T + 0.3);
  musicBed(null, 0, total);
  const sorted = actions.map((a, i) => [a, i]).sort((p, q) => p[0].at - q[0].at || p[1] - q[1]).map((p) => p[0]);
  for (const a of sorted) {
    for (const k of Object.keys(a)) if (a[k] === undefined) delete a[k];
    if (a.do === 'camera') a.to.zoom = Math.round(a.to.zoom * outScale * 1000) / 1000;
  }
  const j = (v) => JSON.stringify(v);
  writeFileSync(out, [
    `# "Chuyện tình Hoàng & Vân", ${title}; generated by ${episode}.gen.mjs`,
    `video: ${j({ width: W * outScale, height: H * outScale, fps: 30, style: 'peg', duration: total, background: '#000000' })}`,
    'ground: null',
    'backdrop:', ...backdrop.map((b) => `  - ${j(b)}`),
    'characters:', ...characters.map((c) => `  - ${j(c)}`),
    'actions:', ...sorted.map((a) => `  - ${j(a)}`),
  ].join('\n') + '\n');
  writeFileSync(out.replace(/\.ya?ml$/, '.cues.json'), JSON.stringify({ duration: total, cues: cues.sort((a, b) => a.at - b.at) }, null, 1) + '\n');
  console.log(MARKS.join('  '));
  console.log(`wrote ${out}: ${backdrop.length} shapes, ${characters.length} characters, ${sorted.length} actions, ${total}s`);
};

// ---------- helpers that keep the depth origin on the set being drawn ----------
export const keep = (fn) => (...a) => { const oy = CUR; const r = fn(...a); inSet({ oy }); return r; };
export const popK = keep(pop), subK = keep(sub), narrateK = keep(narrate), screenK = keep(screenRect);
// Draw one thing at growing sizes so it springs in: draw(scale, when).
export const springIn = (t, until, draw) => {
  const steps = [0.35, 0.75, 1.12, 1.05, 0.98];
  steps.forEach((k, i) => draw(k, [[t + i * 0.06, t + (i + 1) * 0.06]]));
  draw(1, [[t + steps.length * 0.06, until]]);
};
// Camera shake on the current framing.
export const shake = (t, amp = 5) => {
  const { x, y, z } = CAM;
  for (let i = 0; i < 8; i++) {
    const k = i === 7 ? 0 : (1 - i / 8) / z;
    actions.push({ do: 'camera', to: { x: r2(x + (i % 2 ? amp : -amp) * k), y: r2(y + (i % 3 ? amp : -amp) * k), zoom: z }, duration: 0.001, easing: 'linear', at: r2(t + i * 0.04) });
  }
};
// Fade steps over the current frame, opacity a to b.
export const fadeK = (fill, a, b, t, dur, depth = 79000, steps = 10) => {
  for (let i = 0; i < steps; i++) {
    const op = Math.round((a + ((b - a) * (i + 1)) / steps) * 100) / 100;
    if (op > 0) screenK(-20, -20, W + 40, H + 40, fill, [[t + (dur * i) / steps, t + (dur * (i + 1)) / steps]], { depth, opacity: op });
  }
};

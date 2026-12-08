// Small reusable props, plants, icons and colour helpers.
import { rect, poly, circle, text } from './stage.mjs';

export const INK = '#262626';
// amount > 0 darkens, < 0 lightens (same rule as src/math.ts shade()).
export const tint = (hex, amount) => {
  const n = parseInt(hex.slice(1), 16);
  const ch = (s) => { const c = (n >> s) & 255; return Math.round(amount >= 0 ? c * (1 - amount) : c + (255 - c) * -amount); };
  return '#' + [16, 8, 0].map((s) => ch(s).toString(16).padStart(2, '0')).join('');
};
// A group of blobs with one clean ink silhouette: ink pass (r + w), then the fill pass.
export const blobs = (list, fill, o = {}, w = 3) => {
  for (const [x, y, r] of list) circle(x, y, r + w, INK, o);
  for (const [x, y, r] of list) circle(x, y, r, fill, o);
};

// Leafy tree: tapered trunk with two branches, a three-tone crown with highlights and leaf ticks.
export const tree = (x, y, k, fill = '#79bf6a', o = {}) => {
  const bark = '#8a5a3a';
  poly([[x - 11 * k, y], [x - 7 * k, y - 60 * k], [x - 26 * k, y - 96 * k], [x - 20 * k, y - 100 * k], [x - 3 * k, y - 76 * k],
    [x + 2 * k, y - 104 * k], [x + 9 * k, y - 104 * k], [x + 7 * k, y - 70 * k], [x + 24 * k, y - 92 * k], [x + 29 * k, y - 87 * k],
    [x + 8 * k, y - 52 * k], [x + 12 * k, y], [x + 20 * k, y + 4 * k], [x - 20 * k, y + 4 * k]], bark, { ink: true, stroke: INK, lw: 1.6, ...o });
  bar(x + 3 * k, y - 8 * k, 26 * k, 2 * k, 2, tint(bark, 0.3), o);
  bar(x - 4 * k, y - 30 * k, 18 * k, 2 * k, -4, tint(bark, 0.3), o);
  const crown = [[0, -150, 46], [-40, -128, 36], [40, -128, 36], [-26, -100, 32], [26, -100, 32], [0, -112, 40], [-58, -104, 24], [58, -104, 24]];
  const at = (l, dx = 0, dy = 0, kr = 1) => l.map(([cx, cy, r]) => [x + (cx + dx) * k, y + (cy + dy) * k, r * k * kr]);
  blobs(at(crown), tint(fill, 0.22), o, 2.6);
  for (const [cx, cy, r] of at(crown, -5, -6, 0.82)) circle(cx, cy, r, fill, o);
  for (const [cx, cy, r] of at([[-8, -166, 20], [-48, -140, 14], [30, -144, 15], [-30, -112, 12]])) circle(cx, cy, r, tint(fill, -0.35), o);
  for (const [dx, dy] of [[-20, -134], [16, -120], [44, -112], [-50, -110], [4, -96], [-10, -150], [26, -160]]) {
    poly([[x + (dx - 5) * k, y + (dy - 3) * k], [x + dx * k, y + (dy + 2) * k], [x + (dx + 5) * k, y + (dy - 3) * k], [x + dx * k, y + dy * k]], tint(fill, 0.38), o);
  }
  if (o.fruit) for (const [dx, dy] of [[-30, -120], [22, -136], [44, -100], [-6, -100]]) circle(x + dx * k, y + dy * k, 5 * k, o.fruit, { ink: true, stroke: INK, lw: 1, ...o });
};
// Ground-hugging leafy bush with the same three-tone treatment.
export const bush = (x, y, k, fill = '#6fb35f', o = {}) => {
  const l = [[-46, -22, 26], [-20, -44, 32], [14, -52, 34], [44, -36, 28], [62, -16, 20], [0, -24, 36], [-62, -12, 18]];
  const at = (dx = 0, dy = 0, kr = 1) => l.map(([cx, cy, r]) => [x + (cx + dx) * k, y + (cy + dy) * k, r * k * kr]);
  blobs(at(), tint(fill, 0.22), o, 2.6);
  for (const [cx, cy, r] of at(-4, -5, 0.8)) circle(cx, cy, r, fill, o);
  for (const [dx, dy, r] of [[-22, -56, 12], [10, -66, 14], [-48, -32, 9]]) circle(x + dx * k, y + dy * k, r * k, tint(fill, -0.35), o);
  rect(x - 80 * k, y, 160 * k, 6 * k, tint(fill, 0.3), { r: 3, ...o });
};
// Potted plant standing on a floor line.
export const pottedPlant = (x, y, k, o = {}) => {
  bush(x, y - 46 * k, 0.62 * k, '#6fb35f', o);
  poly([[x - 30 * k, y - 50 * k], [x + 30 * k, y - 50 * k], [x + 22 * k, y], [x - 22 * k, y]], '#d98c62', { ink: true, stroke: INK, lw: 1.6, ...o });
  rect(x - 34 * k, y - 58 * k, 68 * k, 12 * k, '#e9a37a', { r: 3 * k, ink: true, stroke: INK, lw: 1.6, ...o });
  bar(x - 16 * k, y - 40 * k, 30 * k, 3 * k, 175, tint('#d98c62', -0.3), o);
};

// A thin bar from (x,y) at angle deg (0 = up, clockwise).
export const bar = (x, y, len, w, deg, fill, o = {}) => {
  const a = (deg * Math.PI) / 180, dx = Math.sin(a), dy = -Math.cos(a), nx = -dy * (w / 2), ny = dx * (w / 2);
  poly([[x + nx, y + ny], [x + dx * len + nx, y + dy * len + ny], [x + dx * len - nx, y + dy * len - ny], [x - nx, y - ny]], fill, o);
};
export const heart = (x, y, s, fill, o = {}) => {
  const pts = [];
  for (let i = 0; i < 24; i++) {
    const t = (i / 24) * Math.PI * 2;
    pts.push([x + (16 * Math.sin(t) ** 3 * s) / 16, y - ((13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * s) / 16]);
  }
  poly(pts, fill, { ink: true, ...o });
};
export const sparkle = (x, y, s, fill, o = {}) =>
  poly([[x, y - s], [x + s * 0.22, y - s * 0.22], [x + s, y], [x + s * 0.22, y + s * 0.22], [x, y + s], [x - s * 0.22, y + s * 0.22], [x - s, y], [x - s * 0.22, y - s * 0.22]], fill, o);
export const burst = (x, y, r, fill, o = {}) => {
  const pts = [];
  for (let i = 0; i < 20; i++) { const a = (i * Math.PI) / 10, rr = i % 2 ? r * 0.62 : r; pts.push([x + Math.sin(a) * rr, y - Math.cos(a) * rr]); }
  poly(pts, fill, { ink: true, ...o });
};
export const clockFace = (cx, cy, r, h, m, o = {}) => {
  circle(cx, cy, r, o.face ?? '#ffffff', { ink: true, ...o });
  for (let i = 0; i < 12; i++) bar(cx + Math.sin((i * Math.PI) / 6) * r * 0.82, cy - Math.cos((i * Math.PI) / 6) * r * 0.82, r * 0.1, r * 0.05, i * 30, '#3a3a3a', o);
  bar(cx, cy, r * 0.5, r * 0.09, ((h % 12) + m / 60) * 30, '#3a3a3a', o);
  bar(cx, cy, r * 0.75, r * 0.06, m * 6, o.hand ?? '#3a3a3a', o);
  circle(cx, cy, r * 0.07, '#e0645a', o);
};
// Windows of a looping flip-book: phase k of n, each phase lasting `step` seconds, between a and b.
export const cycle = (a, b, step, n, k) => {
  const out = [];
  for (let t = a + k * step; t < b; t += n * step) out.push([t, Math.min(b, t + step)]);
  return out;
};
// Shake: n alternating offsets between a and b.
export const jitter = (a, b, step) => [cycle(a, b, step, 2, 0), cycle(a, b, step, 2, 1)];
export const phone = (x, y, w, h, o = {}) => {
  rect(x, y, w, h, '#2b2d33', { r: w * 0.14, ink: true, ...o });
  rect(x + w * 0.07, y + h * 0.08, w * 0.86, h * 0.84, o.screen ?? '#f4f7fb', { r: w * 0.06, ...o });
};
export const calc = (x, y, s, o = {}) => {
  rect(x - 22 * s, y - 30 * s, 44 * s, 60 * s, '#8fa3b8', { r: 6 * s, ink: true, ...o });
  rect(x - 16 * s, y - 24 * s, 32 * s, 14 * s, '#dff3d8', { r: 2 * s, ...o });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) rect(x - 15 * s + c * 11 * s, y - 4 * s + r * 10 * s, 8 * s, 7 * s, '#f6f1e4', { r: 1, ...o });
};
export const book = (x, y, s, o = {}) => {
  rect(x - 26 * s, y - 20 * s, 52 * s, 40 * s, '#f2c94c', { r: 3, ink: true, ...o });
  rect(x - 1.5 * s, y - 20 * s, 3 * s, 40 * s, '#b38a1e', o);
  for (let i = 0; i < 3; i++) { rect(x - 20 * s, y - 10 * s + i * 9 * s, 14 * s, 2.5 * s, '#8a6a1e', o); rect(x + 6 * s, y - 10 * s + i * 9 * s, 14 * s, 2.5 * s, '#8a6a1e', o); }
};
export const laptopIcon = (x, y, s, o = {}) => {
  rect(x - 30 * s, y - 26 * s, 60 * s, 38 * s, '#2a2f3a', { r: 4 * s, ink: true, ...o });
  rect(x - 25 * s, y - 21 * s, 50 * s, 28 * s, '#1e2430', o);
  text(x, y - 7 * s, '</>', 16 * s, '#61afef', o);
  poly([[x - 38 * s, y + 12 * s], [x + 38 * s, y + 12 * s], [x + 32 * s, y + 20 * s], [x - 32 * s, y + 20 * s]], '#9aa3b0', { ink: true, ...o });
};
export const codeLines = (x, y, w, h, o = {}) => {
  rect(x, y, w, h, '#1e2430', o);
  const cols = ['#c678dd', '#61afef', '#98c379', '#e5c07b', '#e06c75'];
  const step = Math.max(6, h / 9);
  for (let i = 0; i < Math.floor(h / step) - 1; i++) rect(x + 4 + (i % 4) * (w / 14), y + 4 + i * step, w * (0.25 + ((i * 37) % 45) / 100), step * 0.45, cols[i % cols.length], { r: 1, ...o });
};

// Deterministic scatter.
export const rnd = (n) => { const v = Math.sin(n * 12.9898) * 43758.5453; return v - Math.floor(v); };
export const mix = (a, b, k) => '#' + [1, 3, 5].map((i) => { const p = parseInt(a.slice(i, i + 2), 16), q = parseInt(b.slice(i, i + 2), 16); return Math.round(p + (q - p) * k).toString(16).padStart(2, '0'); }).join('');

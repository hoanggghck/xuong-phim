// "Chuyện tình Hoàng & Vân", Tập 1: Mẹ dắt đi xem mắt.
// Usage: node series/chuyen-tinh-hoang-van/episodes/tap-1.gen.mjs
// Self-contained: written before the kit existed, so it keeps its own copy of the helpers.
// Same layout as dung-nhu-hieu-om.gen.mjs: each location is a "set" stacked vertically in the world
// (y offset = index * GAP) with its own copies of the cast; the camera cuts between sets.
// Close-ups that are pure graphics (phone screens, map, chat) live on one horizontal card row.
// Narration is burned in as subtitles laid over the current shot.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SERIES = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(SERIES, 'episodes/tap-1.yaml');
const W = 1280, H = 720, GAP = 1000, CARD_STEP = 1400;

const backdrop = [];
let CUR = 0; // y offset of the set being drawn into (depths are set-relative)
const characters = [];
const actions = [];
const r2 = (n) => Math.round(n * 100) / 100;

// ---------- shape helpers (absolute coords; o.depth is set-relative) ----------
const push = (shape, o = {}) => {
  if (!o.ink && shape.stroke === undefined) { shape.stroke = o.stroke ?? shape.fill; shape.lineWidth = o.lw ?? 0.5; }
  if (o.ink && o.stroke) { shape.stroke = o.stroke; shape.lineWidth = o.lw ?? 2; }
  if (o.depth !== undefined) shape.depth = o.depth + CUR;
  if (o.opacity !== undefined) shape.opacity = o.opacity;
  if (o.when) shape.when = o.when.map(([a, b]) => [r2(a), r2(b)]);
  backdrop.push(shape);
  return shape;
};
const rect = (x, y, w, h, fill, o = {}) => push({ type: 'rect', x: r2(x), y: r2(y), w: r2(w), h: r2(h), r: o.r ?? 0, fill }, o);
const poly = (points, fill, o = {}) => push({ type: 'polygon', points: points.map(([a, b]) => [r2(a), r2(b)]), fill }, o);
const circle = (x, y, r, fill, o = {}) => push({ type: 'circle', x: r2(x), y: r2(y), r: r2(r), fill }, o);
const ellipse = (x, y, rx, ry, fill, o = {}) => push({ type: 'ellipse', x: r2(x), y: r2(y), rx: r2(rx), ry: r2(ry), fill }, o);
const text = (x, y, t, size, fill, o = {}) => {
  const s = { type: 'text', x: r2(x), y: r2(y), text: t, size: r2(size), fill, align: o.align ?? 'center' };
  if (o.outline) { s.stroke = o.outline; s.lineWidth = o.olw ?? Math.max(2, size / 8); }
  return push(s, { ...o, ink: true, stroke: undefined });
};
const cloud = (x, y, size, fill, o = {}) => push({ type: 'cloud', x, y, size, fill }, { ink: true, ...o });

// ---------- colour + outline helpers for the props ----------
const INK = '#262626';
// amount > 0 darkens, < 0 lightens (same rule as src/math.ts shade()).
const tint = (hex, amount) => {
  const n = parseInt(hex.slice(1), 16);
  const ch = (s) => { const c = (n >> s) & 255; return Math.round(amount >= 0 ? c * (1 - amount) : c + (255 - c) * -amount); };
  return '#' + [16, 8, 0].map((s) => ch(s).toString(16).padStart(2, '0')).join('');
};
// A group of blobs with one clean ink silhouette: ink pass (r + w), then the fill pass.
const blobs = (list, fill, o = {}, w = 3) => {
  for (const [x, y, r] of list) circle(x, y, r + w, INK, o);
  for (const [x, y, r] of list) circle(x, y, r, fill, o);
};

// Leafy tree: tapered trunk with two branches, a three-tone crown with highlights and leaf ticks.
const tree = (x, y, k, fill = '#79bf6a', o = {}) => {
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
const bush = (x, y, k, fill = '#6fb35f', o = {}) => {
  const l = [[-46, -22, 26], [-20, -44, 32], [14, -52, 34], [44, -36, 28], [62, -16, 20], [0, -24, 36], [-62, -12, 18]];
  const at = (dx = 0, dy = 0, kr = 1) => l.map(([cx, cy, r]) => [x + (cx + dx) * k, y + (cy + dy) * k, r * k * kr]);
  blobs(at(), tint(fill, 0.22), o, 2.6);
  for (const [cx, cy, r] of at(-4, -5, 0.8)) circle(cx, cy, r, fill, o);
  for (const [dx, dy, r] of [[-22, -56, 12], [10, -66, 14], [-48, -32, 9]]) circle(x + dx * k, y + dy * k, r * k, tint(fill, -0.35), o);
  rect(x - 80 * k, y, 160 * k, 6 * k, tint(fill, 0.3), { r: 3, ...o });
};
// Potted plant standing on a floor line.
const pottedPlant = (x, y, k, o = {}) => {
  bush(x, y - 46 * k, 0.62 * k, '#6fb35f', o);
  poly([[x - 30 * k, y - 50 * k], [x + 30 * k, y - 50 * k], [x + 22 * k, y], [x - 22 * k, y]], '#d98c62', { ink: true, stroke: INK, lw: 1.6, ...o });
  rect(x - 34 * k, y - 58 * k, 68 * k, 12 * k, '#e9a37a', { r: 3 * k, ink: true, stroke: INK, lw: 1.6, ...o });
  bar(x - 16 * k, y - 40 * k, 30 * k, 3 * k, 175, tint('#d98c62', -0.3), o);
};

// A thin bar from (x,y) at angle deg (0 = up, clockwise).
const bar = (x, y, len, w, deg, fill, o = {}) => {
  const a = (deg * Math.PI) / 180, dx = Math.sin(a), dy = -Math.cos(a), nx = -dy * (w / 2), ny = dx * (w / 2);
  poly([[x + nx, y + ny], [x + dx * len + nx, y + dy * len + ny], [x + dx * len - nx, y + dy * len - ny], [x - nx, y - ny]], fill, o);
};
const heart = (x, y, s, fill, o = {}) => {
  const pts = [];
  for (let i = 0; i < 24; i++) {
    const t = (i / 24) * Math.PI * 2;
    pts.push([x + (16 * Math.sin(t) ** 3 * s) / 16, y - ((13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * s) / 16]);
  }
  poly(pts, fill, { ink: true, ...o });
};
const sparkle = (x, y, s, fill, o = {}) =>
  poly([[x, y - s], [x + s * 0.22, y - s * 0.22], [x + s, y], [x + s * 0.22, y + s * 0.22], [x, y + s], [x - s * 0.22, y + s * 0.22], [x - s, y], [x - s * 0.22, y - s * 0.22]], fill, o);
const burst = (x, y, r, fill, o = {}) => {
  const pts = [];
  for (let i = 0; i < 20; i++) { const a = (i * Math.PI) / 10, rr = i % 2 ? r * 0.62 : r; pts.push([x + Math.sin(a) * rr, y - Math.cos(a) * rr]); }
  poly(pts, fill, { ink: true, ...o });
};
const clockFace = (cx, cy, r, h, m, o = {}) => {
  circle(cx, cy, r, o.face ?? '#ffffff', { ink: true, ...o });
  for (let i = 0; i < 12; i++) bar(cx + Math.sin((i * Math.PI) / 6) * r * 0.82, cy - Math.cos((i * Math.PI) / 6) * r * 0.82, r * 0.1, r * 0.05, i * 30, '#3a3a3a', o);
  bar(cx, cy, r * 0.5, r * 0.09, ((h % 12) + m / 60) * 30, '#3a3a3a', o);
  bar(cx, cy, r * 0.75, r * 0.06, m * 6, o.hand ?? '#3a3a3a', o);
  circle(cx, cy, r * 0.07, '#e0645a', o);
};
// Windows of a looping flip-book: phase k of n, each phase lasting `step` seconds, between a and b.
const cycle = (a, b, step, n, k) => {
  const out = [];
  for (let t = a + k * step; t < b; t += n * step) out.push([t, Math.min(b, t + step)]);
  return out;
};
// Shake: n alternating offsets between a and b.
const jitter = (a, b, step) => [cycle(a, b, step, 2, 0), cycle(a, b, step, 2, 1)];
const phone = (x, y, w, h, o = {}) => {
  rect(x, y, w, h, '#2b2d33', { r: w * 0.14, ink: true, ...o });
  rect(x + w * 0.07, y + h * 0.08, w * 0.86, h * 0.84, o.screen ?? '#f4f7fb', { r: w * 0.06, ...o });
};
const calc = (x, y, s, o = {}) => {
  rect(x - 22 * s, y - 30 * s, 44 * s, 60 * s, '#8fa3b8', { r: 6 * s, ink: true, ...o });
  rect(x - 16 * s, y - 24 * s, 32 * s, 14 * s, '#dff3d8', { r: 2 * s, ...o });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) rect(x - 15 * s + c * 11 * s, y - 4 * s + r * 10 * s, 8 * s, 7 * s, '#f6f1e4', { r: 1, ...o });
};
const book = (x, y, s, o = {}) => {
  rect(x - 26 * s, y - 20 * s, 52 * s, 40 * s, '#f2c94c', { r: 3, ink: true, ...o });
  rect(x - 1.5 * s, y - 20 * s, 3 * s, 40 * s, '#b38a1e', o);
  for (let i = 0; i < 3; i++) { rect(x - 20 * s, y - 10 * s + i * 9 * s, 14 * s, 2.5 * s, '#8a6a1e', o); rect(x + 6 * s, y - 10 * s + i * 9 * s, 14 * s, 2.5 * s, '#8a6a1e', o); }
};
const laptopIcon = (x, y, s, o = {}) => {
  rect(x - 30 * s, y - 26 * s, 60 * s, 38 * s, '#2a2f3a', { r: 4 * s, ink: true, ...o });
  rect(x - 25 * s, y - 21 * s, 50 * s, 28 * s, '#1e2430', o);
  text(x, y - 7 * s, '</>', 16 * s, '#61afef', o);
  poly([[x - 38 * s, y + 12 * s], [x + 38 * s, y + 12 * s], [x + 32 * s, y + 20 * s], [x - 32 * s, y + 20 * s]], '#9aa3b0', { ink: true, ...o });
};
const codeLines = (x, y, w, h, o = {}) => {
  rect(x, y, w, h, '#1e2430', o);
  const cols = ['#c678dd', '#61afef', '#98c379', '#e5c07b', '#e06c75'];
  const step = Math.max(6, h / 9);
  for (let i = 0; i < Math.floor(h / step) - 1; i++) rect(x + 4 + (i % 4) * (w / 14), y + 4 + i * step, w * (0.25 + ((i * 37) % 45) / 100), step * 0.45, cols[i % cols.length], { r: 1, ...o });
};

// ---------- cast ----------
const BASE = {
  hoang: { build: 'round', hair: 'side', glasses: 'square', outfit: 'plaid',
           colors: { skin: '#f2c9a0', hair: '#b8864a', shirt: '#d9413a', pants: '#3f6296' } },
  van: { build: 'slim', hair: 'long', glasses: 'round', outfit: 'dress',
         colors: { skin: '#fde4d4', hair: '#2b1e19', shirt: '#f7b9c9', pants: '#e894ac' } },
  vanYoung: { build: 'slim', hair: 'long', outfit: 'dress',
              colors: { skin: '#fde4d4', hair: '#2b1e19', shirt: '#ffffff', pants: '#dfe7f5' } },
  meH: { build: 'regular', hair: 'long', outfit: 'dress',
         colors: { skin: '#f3cfae', hair: '#2b1e19', shirt: '#6fb5a0', pants: '#3f7f6c' } },
  meV: { build: 'regular', hair: 'bob', outfit: 'jacket',
         colors: { skin: '#f3cdb0', hair: '#2b1e19', shirt: '#a37fc9', pants: '#4a3d63' } },
  boH: { build: 'slim', hair: 'buzz', outfit: 'plain',
         colors: { skin: '#e9b98f', hair: '#3a3a3a', shirt: '#6b8fb5', pants: '#3a4352' } },
  chu: { build: 'round', hair: 'short', outfit: 'plain',
         colors: { skin: '#e9b98f', hair: '#2b2b2b', shirt: '#9fc5e8', pants: '#4a5a78' } },
  thim: { build: 'round', hair: 'curly', outfit: 'dress',
          colors: { skin: '#f0c39c', hair: '#2b1e19', shirt: '#e8706a', pants: '#a8443e' } },
  boy1: { build: 'regular', hair: 'spiky', outfit: 'plain', colors: { skin: '#f2c9a0', hair: '#1f1a17', shirt: '#ffffff', pants: '#2f3b52' } },
  boy2: { build: 'slim', hair: 'short', outfit: 'plain', colors: { skin: '#e9b98f', hair: '#3b2a20', shirt: '#ffffff', pants: '#2f3b52' } },
};
// Hoàng's shirt options at the mirror.
const SHIRTS = { blue: '#4a7bd0', green: '#5aa64a', red: '#d9413a' };
const HS = 1.6; // Hoàng's scale in wide shots; Vân is about half a head shorter
// Mẹ Hoàng is nearly as tall as Hoàng; Mẹ Vân is as short as Vân.
const VS = r2(HS * 0.85), MHS = r2(HS * 0.95), MVS = VS;

const sets = {};
let setCount = 0;
const newSet = (name) => { const oy = setCount++ * GAP; CUR = oy; return (sets[name] = { name, oy }); };
const inSet = (set) => { CUR = set.oy; return set.oy; };
const castIn = (set, base, o = {}) => {
  const b = BASE[base];
  const id = `${o.idSuffix ? `${base}${o.idSuffix}` : base}_${set.name}`;
  const colors = { ...b.colors, ...(o.colors ?? {}) };
  const { colors: _c, idSuffix: _s, ...rest } = o;
  characters.push({ id, ...b, ...rest, y: set.oy + (o.y ?? 600), colors });
  return id;
};

// ======================= SET BUILDERS =======================
// Café: wall, plants, a big window; tables are depth props.
const cafeRoom = (set, o = {}) => {
  const oy = set.oy;
  rect(0, oy, W, H, '#fbf1e1');
  rect(0, oy + 470, W, 250, '#e8cfa9');
  rect(0, oy + 456, W, 14, '#d9b98d');
  for (let i = 0; i < 6; i++) rect(0, oy + 520 + i * 36, W, 2, '#dcc196');
  // Window with greenery outside
  rect(380, oy + 70, 520, 250, '#cdebd9', { r: 10, ink: true });
  for (const [x, s] of [[440, 0.9], [560, 1.2], [700, 1.0], [830, 1.1]]) tree(x, oy + 320, s, '#7cc47a');
  rect(636, oy + 70, 8, 250, '#ffffff');
  rect(370, oy + 316, 540, 14, '#ffffff', { r: 4 });
  // Hanging lamps
  for (const lx of [220, 1060]) {
    rect(lx - 1.5, oy, 3, 120, '#6b5a4a');
    poly([[lx - 34, oy + 150], [lx + 34, oy + 150], [lx + 20, oy + 118], [lx - 20, oy + 118]], '#f6c46a', { ink: true });
  }
  // Shelf with cups and potted plants
  rect(60, oy + 230, 220, 12, '#b48a5e', { ink: true });
  for (let i = 0; i < 4; i++) rect(78 + i * 50, oy + 198, 30, 32, ['#f7b9c9', '#ffffff', '#a8d8c8', '#f6d58a'][i], { r: 4, ink: true });
  pottedPlant(1190, oy + 520, 1.1);
  pottedPlant(100, oy + 520, 1.0);
  rect(520, oy + 22, 240, 46, '#3c4a3e', { r: 10, ink: true });
  text(640, oy + 46, '1989 CAFÉ', 26, '#f6e7c8');
  if (o.menu) {
    rect(960, oy + 150, 180, 120, '#3c4a3e', { r: 6, ink: true });
    text(1050, oy + 185, 'MENU', 22, '#ffffff');
    text(1050, oy + 215, 'bạc xỉu · trà đào', 14, '#e6e6e1');
    text(1050, oy + 240, 'cà phê muối', 14, '#e6e6e1');
  }
};
/// Round café table, side view seen a little from above: wooden top with an edge band and a sheen,
// a turned pedestal and a cast-iron tripod foot. Optional cups with saucers.
const cafeTable = (x, fy, s, depth, o = {}) => {
  const d = { depth, when: o.when };
  const top = fy - 124 * s;
  // Pedestal and foot
  poly([[x - 70 * s, fy], [x - 58 * s, fy - 10 * s], [x - 12 * s, fy - 18 * s], [x + 12 * s, fy - 18 * s], [x + 58 * s, fy - 10 * s], [x + 70 * s, fy], [x + 56 * s, fy + 2 * s], [x - 56 * s, fy + 2 * s]], '#3b3b48', { ink: true, ...d });
  poly([[x - 9 * s, fy - 16 * s], [x - 6 * s, top + 20 * s], [x + 6 * s, top + 20 * s], [x + 9 * s, fy - 16 * s]], '#4a4a58', { ink: true, ...d });
  rect(x - 13 * s, fy - 70 * s, 26 * s, 9 * s, '#3b3b48', { r: 4 * s, ink: true, ...d });
  rect(x - 3 * s, top + 24 * s, 3 * s, fy - top - 44 * s, '#8a8a98', d);
  // Top: edge band, then the surface ellipse with a sheen
  poly([[x - 118 * s, top], [x + 118 * s, top], [x + 118 * s, top + 12 * s], [x + 100 * s, top + 22 * s], [x - 100 * s, top + 22 * s], [x - 118 * s, top + 12 * s]], '#9a6a3e', { ink: true, ...d });
  ellipse(x, top, 118 * s, 20 * s, '#d49a62', { ink: true, ...d });
  ellipse(x - 30 * s, top - 4 * s, 56 * s, 7 * s, '#e8b884', d);
  ellipse(x + 50 * s, top + 4 * s, 22 * s, 3 * s, '#e8b884', d);
  if (o.cups) {
    const c = { depth: depth + 1, when: o.when };
    for (const [dx, drink] of [[-52, '#8a5a3a'], [48, '#f2a0a8']]) {
      const cx = x + dx * s;
      ellipse(cx, top + 1 * s, 22 * s, 5 * s, '#ffffff', { ink: true, ...c });
      poly([[cx - 14 * s, top - 30 * s], [cx + 14 * s, top - 30 * s], [cx + 11 * s, top - 2 * s], [cx - 11 * s, top - 2 * s]], '#ffffff', { ink: true, ...c });
      ellipse(cx, top - 30 * s, 14 * s, 4 * s, drink, { ink: true, ...c });
      circle(cx + 17 * s, top - 18 * s, 7 * s, INK, c); circle(cx + 17 * s, top - 18 * s, 4 * s, '#f6efe6', c);
      for (const k of [0, 1]) bar(cx - 4 * s + k * 8 * s, top - 36 * s, 10 * s, 2 * s, k ? 12 : -12, '#d8d0c6', c);
    }
  }
};
// Bistro chair seen from the side: woven seat with thickness, two splayed bentwood legs,
// a curved back with a top rail and spindles. dir: the way the sitter faces (the back is behind them).
const cafeChair = (x, fy, s, dir, depth, o = {}) => {
  const d = { depth, when: o.when };
  const wood = '#9a6438', dark = '#7a4a28';
  const seatY = fy - 62 * s, bx = x - dir * 34 * s;
  // Legs: back leg splays back, front leg forward
  poly([[bx - 4 * s, seatY + 8 * s], [bx + 4 * s, seatY + 8 * s], [bx - dir * 8 * s + 3 * s, fy], [bx - dir * 8 * s - 4 * s, fy]], dark, { ink: true, ...d });
  const fx = x + dir * 32 * s;
  poly([[fx - 4 * s, seatY + 8 * s], [fx + 4 * s, seatY + 8 * s], [fx + dir * 8 * s + 4 * s, fy], [fx + dir * 8 * s - 3 * s, fy]], dark, { ink: true, ...d });
  // Leg ring
  poly([[bx - dir * 4 * s, fy - 24 * s], [fx + dir * 4 * s, fy - 24 * s], [fx + dir * 4 * s, fy - 20 * s], [bx - dir * 4 * s, fy - 20 * s]], wood, { ink: true, ...d });
  // Back: curved posts with a top rail and spindles
  const lean = -dir * 10 * s;
  poly([[bx - 5 * s, seatY], [bx + 5 * s, seatY], [bx + 5 * s + lean, seatY - 92 * s], [bx - 5 * s + lean, seatY - 92 * s]], wood, { ink: true, ...d });
  for (const k of [0.3, 0.55]) rect(bx + lean * k - 18 * s, seatY - 92 * s * k - 2 * s, 36 * s, 5 * s, wood, { r: 2, ink: true, ...d });
  rect(bx + lean - 24 * s, seatY - 104 * s, 48 * s, 16 * s, wood, { r: 8 * s, ink: true, ...d });
  rect(bx + lean - 18 * s, seatY - 100 * s, 30 * s, 3 * s, '#c48a58', d);
  // Seat: cushion with thickness and a woven pattern
  rect(x - 44 * s, seatY - 2 * s, 88 * s, 14 * s, '#c98f4e', { r: 6 * s, ink: true, ...d });
  rect(x - 44 * s, seatY - 8 * s, 88 * s, 10 * s, '#efc27a', { r: 5 * s, ink: true, ...d });
  for (let i = 0; i < 7; i++) rect(x - 38 * s + i * 12 * s, seatY - 6 * s, 6 * s, 3 * s, '#d9a85a', d);
};

// Hoàng's room: desk, laptop, wall clock, window (day/night flicker), stacked cups.
const HROOM = { x: 470, y: 560 };
const hoangRoom = (set, o = {}) => {
  const oy = set.oy;
  rect(0, oy, W, H, '#e7edf6');
  rect(0, oy + 560, W, 160, '#b8c4d6');
  rect(0, oy + 548, W, 12, '#a3b1c6');
  // Window: day / night flip-book
  const wx = 840, wy = oy + 90;
  rect(wx - 8, wy - 8, 316, 236, '#ffffff', { r: 8, ink: true });
  if (o.flicker) {
    const [a, b] = o.flicker;
    const day = cycle(a, b, 0.45, 2, 0), night = cycle(a, b, 0.45, 2, 1);
    rect(wx, wy, 300, 220, '#9ed6f5', { when: [[0, a], ...day, [b, 9999]] });
    circle(wx + 220, wy + 60, 32, '#ffd35a', { ink: true, when: [[0, a], ...day, [b, 9999]] });
    rect(wx, wy, 300, 220, '#25305a', { when: night });
    circle(wx + 80, wy + 60, 24, '#fff4c2', { when: night });
    for (let i = 0; i < 6; i++) sparkle(wx + 140 + i * 26, wy + 40 + (i % 3) * 30, 5, '#fff4c2', { when: night });
  } else rect(wx, wy, 300, 220, '#9ed6f5');
  rect(wx + 146, wy, 8, 220, '#ffffff');
  // Wall clock: hands spin while the flicker runs
  const cx = 470, cy = oy + 140;
  circle(cx, cy, 58, '#ffffff', { ink: true });
  for (let i = 0; i < 12; i++) bar(cx + Math.sin((i * Math.PI) / 6) * 48, cy - Math.cos((i * Math.PI) / 6) * 48, 6, 3, i * 30, '#3a3a3a');
  if (o.flicker) {
    const [a, b] = o.flicker;
    for (let k = 0; k < 8; k++) {
      const w = cycle(a, b, 0.06, 8, k);
      bar(cx, cy, 42, 4, k * 45, '#e0645a', { when: w });
      bar(cx, cy, 26, 6, k * 6, '#3a3a3a', { when: w });
    }
    bar(cx, cy, 42, 4, 0, '#e0645a', { when: [[0, a], [b, 9999]] });
    bar(cx, cy, 26, 6, 300, '#3a3a3a', { when: [[0, a], [b, 9999]] });
  } else { bar(cx, cy, 42, 4, 0, '#3a3a3a'); bar(cx, cy, 26, 6, 300, '#3a3a3a'); }
  circle(cx, cy, 5, '#e0645a');
  // Poster
  rect(120, oy + 110, 160, 200, '#ffffff', { r: 4, ink: true });
  text(200, oy + 180, 'DEADLINE', 22, '#d9413a');
  text(200, oy + 215, 'IS COMING', 18, '#4a5668');
  // Desk in front of Hoàng (seated, feet at HROOM.y)
  const d = HROOM.y + 10;
  rect(560, oy + 452, 520, 20, '#c9a77c', { ink: true, depth: d });
  rect(580, oy + 472, 16, 90, '#8e6b45', { depth: d });
  rect(1044, oy + 472, 16, 90, '#8e6b45', { depth: d });
  // Laptop open on the desk, screen facing the viewer a little
  poly([[600, oy + 452], [760, oy + 452], [752, oy + 444], [608, oy + 444]], '#9aa3b0', { ink: true, depth: d + 1 });
  rect(612, oy + 340, 140, 104, '#2a2f3a', { r: 6, ink: true, depth: d + 1 });
  codeLines(619, oy + 347, 126, 90, { depth: d + 2 });
  // Cups that pile up over time
  const cupsAt = o.cups ?? [];
  const spots = [[830, 0], [868, 0], [906, 0], [849, 1], [887, 1], [868, 2]];
  spots.forEach(([x, row], i) => {
    const t = cupsAt[i] ?? 0;
    const y = oy + 452 - 36 * (row + 1);
    rect(x - 15, y, 30, 36, '#ffffff', { r: 4, ink: true, depth: d + 3, when: [[t, 9999]] });
    rect(x - 15, y + 6, 30, 8, '#8a5a3a', { depth: d + 3, when: [[t, 9999]] });
  });
  // Chair back behind Hoàng
  rect(HROOM.x - 70, oy + 400, 20, 160, '#56637a', { r: 6, ink: true });
};

// Schoolyard (Vân, years ago): sepia-tinted.
const school = (set) => {
  const oy = set.oy;
  rect(0, oy, W, H, '#fbefd5');
  rect(80, oy + 120, 1120, 320, '#f3d9a8', { ink: true });
  for (let i = 0; i < 7; i++) rect(130 + i * 150, oy + 170, 90, 90, '#cfe3e6', { r: 4, ink: true });
  rect(560, oy + 320, 160, 120, '#a77a52', { ink: true });
  rect(520, oy + 90, 240, 46, '#c94a3a', { r: 4, ink: true });
  text(640, oy + 114, 'TRƯỜNG THPT', 22, '#ffffff');
  rect(0, oy + 440, W, 280, '#e2c99a');
  for (const x of [60, 1220]) tree(x, oy + 600, 1.4, '#88b867');
  text(150, oy + 60, 'Ngày xưa…', 30, '#8a6a4a');
};

// Three panels of Vân's routine.
const PANELS = [{ x: 213, label: 'ĐI LÀM' }, { x: 640, label: 'VỀ NHÀ' }, { x: 1067, label: 'NẰM LƯỚT ĐIỆN THOẠI' }];
const loopSet = (set, start, steps) => {
  const oy = set.oy;
  rect(0, oy, W, H, '#f6eef7');
  PANELS.forEach((p, i) => {
    const x0 = p.x - 190;
    rect(x0, oy + 140, 380, 440, '#ffffff', { r: 16, ink: true });
    if (i === 0) { rect(x0 + 40, oy + 200, 300, 160, '#dfe9f5', { r: 8 }); for (let k = 0; k < 4; k++) rect(x0 + 60 + k * 70, oy + 230, 50, 120, '#b7c8dc'); rect(x0 + 60, oy + 470, 260, 16, '#c9a77c', { ink: true }); }
    if (i === 1) { rect(x0 + 130, oy + 220, 120, 240, '#c98b5a', { r: 6, ink: true }); circle(x0 + 230, oy + 350, 7, '#f2c94c'); }
    if (i === 2) { rect(x0 + 30, oy + 420, 320, 70, '#f7b9c9', { r: 14, ink: true }); rect(x0 + 40, oy + 400, 90, 40, '#ffffff', { r: 14, ink: true }); }
    text(p.x, oy + 620, p.label, 26, '#7a5a8a');
    if (i < 2) text(p.x + 213, oy + 360, '→', 60, '#c9a0d8');
  });
  // Highlight frame per step
  steps.forEach(([a, b, i]) => rect(PANELS[i].x - 196, oy + 134, 392, 452, '#f2994a', { r: 18, opacity: 0.25, when: [[a, b]] }));
  text(640, oy + 70, 'Hiện tại', 34, '#7a5a8a');
  void start;
};

// Bed seen from the side, head at x1 (right), foot at x0 (left); `top` is the mattress top (absolute y).
// The headboard, mattress and pillow sit behind a sitter; the frame rail, footboard and duvet are depth props
// (depth `d`) so they cover the lower body of someone sitting in bed.
const bed = (x0, x1, top, d, o = {}) => {
  const wood = o.wood ?? '#b9814e', duvet = o.duvetColor ?? '#f4a3bb';
  const floor = top + 64;
  // Nightstand with a lamp beyond the headboard
  if (o.nightstand) {
    const nx = x1 + 52;
    rect(nx, top - 24, 80, floor - top + 24, wood, { r: 6, ink: true });
    rect(nx + 8, top - 6, 64, 26, tint(wood, -0.25), { r: 4, ink: true });
    circle(nx + 40, top + 7, 4, '#f2c94c');
    rect(nx + 36, top - 70, 8, 46, '#e9d9c2', { ink: true });
    poly([[nx + 14, top - 70], [nx + 66, top - 70], [nx + 56, top - 112], [nx + 24, top - 112]], '#fff1c9', { ink: true });
  }
  // Headboard: rounded panel with an inset
  rect(x1 - 6, top - 170, 52, floor - top + 170, wood, { r: 22, ink: true });
  rect(x1 + 4, top - 152, 32, 130, tint(wood, -0.25), { r: 14 });
  // Mattress and sheet
  rect(x0 + 6, top, x1 - x0, 46, '#ffffff', { r: 14, ink: true });
  rect(x0 + 12, top + 30, x1 - x0 - 12, 5, '#dfe7f5');
  // Pillow with a crease
  rect(x1 - 118, top - 40, 112, 48, '#ffffff', { r: 22, ink: true });
  ellipse(x1 - 62, top - 16, 34, 6, '#e9eef5');
  // Frame rail, legs and footboard in front
  rect(x0 - 6, top + 40, x1 - x0 + 46, 18, wood, { r: 5, ink: true, depth: d });
  rect(x0 + 6, top + 58, 14, floor - top - 58, tint(wood, 0.25), { ink: true, depth: d });
  rect(x0 - 16, top - 46, 30, floor - top + 46, wood, { r: 14, ink: true, depth: d });
  rect(x0 - 10, top - 34, 18, 60, tint(wood, -0.25), { r: 8, depth: d });
  // Duvet: soft top line, hangs over the front edge with a scalloped hem, polka dots and a folded band
  if (o.duvet !== false) {
    const dx1 = x1 - 120, when = o.duvetWhen;
    const pts = [[x0 + 14, top - 22], [x0 + (dx1 - x0) * 0.35, top - 30], [x0 + (dx1 - x0) * 0.7, top - 26], [dx1, top - 14], [dx1 + 16, top + 10], [dx1 + 10, top + 52]];
    const n = 8;
    for (let i = 1; i <= n; i++) { const xx = dx1 + 10 - ((dx1 - x0) * i) / n; pts.push([xx + ((dx1 - x0) / n) * 0.5, top + 60], [xx, top + 52]); }
    pts.push([x0 + 14, top + 50]);
    poly(pts, duvet, { ink: true, depth: d + 1, when });
    poly([[dx1 - 30, top - 18], [dx1, top - 14], [dx1 + 16, top + 10], [dx1 + 10, top + 52], [dx1 - 20, top + 52], [dx1 - 14, top + 8]], tint(duvet, -0.4), { ink: true, depth: d + 2, when });
    for (let i = 0; i < 12; i++) circle(x0 + 40 + ((i * 53) % (dx1 - x0 - 80)), top - 6 + ((i * 29) % 48), 5, '#ffffff', { depth: d + 2, when });
    bar(x0 + 60, top + 2, (dx1 - x0) * 0.4, 2.5, 95, tint(duvet, 0.18), { depth: d + 2, when });
  }
  // A mound under the duvet (someone hiding) during these windows
  if (o.lump) {
    const cx = o.lumpX ?? (x0 + x1) / 2 - 40;
    const pts = [];
    for (let i = 0; i <= 16; i++) { const a = Math.PI * (i / 16); pts.push([cx - Math.cos(a) * 160, top + 30 - Math.sin(a) * (90 + Math.sin(a * 3) * 6)]); }
    poly(pts, duvet, { ink: true, depth: d + 3, when: o.lump });
    for (let i = 0; i < 9; i++) circle(cx - 110 + i * 28, top - 10 - ((i * 37) % 50), 5, '#ffffff', { depth: d + 4, when: o.lump });
  }
};
// Sofa seen from the front: back with two tufted cushions, two seat cushions, rolled arms, short legs.
// Seat fronts and arms are depth props (depth `d`) so people sitting on it sink in.
const sofa = (x0, x1, seat, floor, color, d) => {
  const dark = tint(color, 0.22), light = tint(color, -0.25), mid = (x0 + x1) / 2;
  rect(x0 + 20, seat - 120, x1 - x0 - 40, 140, dark, { r: 24, ink: true });
  for (const [a, b] of [[x0 + 46, mid - 4], [mid + 4, x1 - 46]]) {
    rect(a, seat - 104, b - a, 110, color, { r: 20, ink: true });
    for (const k of [0.3, 0.7]) circle(a + (b - a) * k, seat - 54, 4, dark);
  }
  rect(x0 + 30, seat + 34, x1 - x0 - 60, floor - seat - 46, dark, { r: 8, ink: true, depth: d });
  for (const [a, b] of [[x0 + 44, mid - 2], [mid + 2, x1 - 44]]) {
    rect(a, seat - 4, b - a, 44, light, { r: 14, ink: true, depth: d });
    rect(a + 10, seat + 2, b - a - 20, 6, tint(light, -0.35), { r: 3, depth: d });
  }
  for (const ax of [x0, x1 - 60]) {
    rect(ax, seat - 50, 60, floor - seat + 38, color, { r: 20, ink: true, depth: d + 1 });
    ellipse(ax + 30, seat - 46, 34, 16, light, { ink: true, depth: d + 1 });
  }
  for (const lx of [x0 + 18, x1 - 30]) rect(lx, floor - 12, 12, 14, '#7a5634', { r: 3, ink: true, depth: d + 1 });
};

// Wooden sofa (Vietnamese living-room style) seen from the front: carved backrest with slats,
// thin seat cushions, wooden arms and legs. Seat, arms and legs are depth props (depth `d`).
const woodSofa = (x0, x1, seat, floor, cushion, d) => {
  const wood = '#8a5a36', light = '#b07a48', dark = '#6a4226';
  // Backrest: top rail, frame and a carved panel of slats
  rect(x0 + 14, seat - 132, x1 - x0 - 28, 136, wood, { r: 6, ink: true });
  rect(x0 + 32, seat - 112, x1 - x0 - 64, 100, light, { r: 4, ink: true });
  const slats = 9;
  for (let i = 0; i < slats; i++) rect(x0 + 44 + (i * (x1 - x0 - 100)) / (slats - 1), seat - 104, 12, 84, wood, { r: 3 });
  rect(x0 + 32, seat - 64, x1 - x0 - 64, 8, dark);
  rect(x0 - 4, seat - 150, x1 - x0 + 8, 24, wood, { r: 12, ink: true });
  rect(x0 + 10, seat - 144, x1 - x0 - 20, 5, light, { r: 2 });
  ellipse((x0 + x1) / 2, seat - 138, 40, 14, light, { ink: true });
  // Seat rail, carved apron and legs
  rect(x0 + 6, seat + 18, x1 - x0 - 12, 24, wood, { r: 4, ink: true, depth: d });
  for (let i = 0; i < 5; i++) ellipse(x0 + 70 + (i * (x1 - x0 - 140)) / 4, seat + 30, 14, 5, dark, { depth: d });
  for (const lx of [x0 + 8, x0 + (x1 - x0) / 2 - 7, x1 - 22]) rect(lx, seat + 40, 14, floor - seat - 40, dark, { r: 3, ink: true, depth: d });
  // Thin seat cushions
  const mid = (x0 + x1) / 2;
  for (const [a, b] of [[x0 + 30, mid - 2], [mid + 2, x1 - 30]]) {
    rect(a, seat - 6, b - a, 26, cushion, { r: 10, ink: true, depth: d + 1 });
    rect(a + 8, seat - 2, b - a - 16, 5, tint(cushion, -0.35), { r: 2, depth: d + 1 });
  }
  // Arms: posts with a rail on top
  for (const ax of [x0 - 4, x1 - 26]) {
    rect(ax, seat - 70, 30, floor - seat + 70, wood, { r: 6, ink: true, depth: d + 2 });
    rect(ax + 8, seat - 56, 14, 60, light, { r: 4, depth: d + 2 });
    rect(ax - 10, seat - 82, 50, 18, wood, { r: 9, ink: true, depth: d + 2 });
  }
};

// Vân's bedroom (bed on the right, door on the left).
const VBED = { x: 840, y: 520 };
const vanRoom = (set, o = {}) => {
  const oy = set.oy;
  rect(0, oy, W, H, '#fde9ef');
  rect(0, oy + 560, W, 160, '#e9c7a5');
  rect(0, oy + 548, W, 12, '#d8b28e');
  // Door
  rect(80, oy + 250, 170, 300, '#c98b5a', { ink: true });
  circle(225, oy + 400, 8, '#f2c94c', { ink: true });
  // Window with curtains
  rect(420, oy + 90, 260, 190, o.dark ? '#3a4470' : '#bfe3ff', { r: 6, ink: true });
  poly([[410, oy + 80], [480, oy + 80], [450, oy + 290], [410, oy + 290]], '#f7b9c9', { ink: true });
  poly([[620, oy + 80], [690, oy + 80], [690, oy + 290], [650, oy + 290]], '#f7b9c9', { ink: true });
  // Vanity
  rect(330, oy + 380, 150, 170, '#f6e7c8', { r: 6, ink: true });
  ellipse(405, oy + 330, 50, 60, '#dff3ff', { ink: true });
  // Bed: Vân sits in it (feet at VBED.y); the duvet covers her legs.
  bed(700, 1120, oy + 496, VBED.y + 5, { duvetWhen: o.blanketWhen, lump: o.lump, lumpX: 900, nightstand: true });
};

// Hoàng's room with a tall mirror.
const MIRROR = { x: 820, me: 560 };
const mirrorRoom = (set) => {
  const oy = set.oy;
  rect(0, oy, W, H, '#eef1f6');
  rect(0, oy + 600, W, 120, '#c9b8a6');
  rect(0, oy + 588, W, 12, '#b39e88');
  // Clothes rack
  rect(120, oy + 230, 260, 8, '#8a6a4a', { ink: true });
  rect(124, oy + 230, 8, 370, '#8a6a4a');
  rect(368, oy + 230, 8, 370, '#8a6a4a');
  Object.values(SHIRTS).forEach((c, i) => poly([[160 + i * 70, oy + 245], [210 + i * 70, oy + 245], [222 + i * 70, oy + 360], [148 + i * 70, oy + 360]], c, { ink: true }));
  // Mirror (reflection copies stand inside it, in front of the glass)
  rect(MIRROR.x - 10, oy + 150, 340, 460, '#b07a44', { r: 14, ink: true });
  rect(MIRROR.x + 6, oy + 166, 308, 428, '#dcebf5', { r: 8 });
  poly([[MIRROR.x + 30, oy + 200], [MIRROR.x + 60, oy + 200], [MIRROR.x + 20, oy + 260]], '#ffffff', { opacity: 0.7 });
};

// A street with a looping scroll (flip-book of offsets) behind the scooter.
const scooter = (x, fy, s, o = {}) => {
  const d = o.depth;
  // Wheels and body behind riders' feet line, front shield in front
  circle(x - 80 * s, fy + 34 * s, 30 * s, '#2b2d33', { ink: true, depth: d - 2, when: o.when });
  circle(x + 90 * s, fy + 34 * s, 30 * s, '#2b2d33', { ink: true, depth: d - 2, when: o.when });
  circle(x - 80 * s, fy + 34 * s, 12 * s, '#c9ccd2', { depth: d - 2, when: o.when });
  circle(x + 90 * s, fy + 34 * s, 12 * s, '#c9ccd2', { depth: d - 2, when: o.when });
  poly([[x - 120 * s, fy - 4 * s], [x + 40 * s, fy - 4 * s], [x + 70 * s, fy + 30 * s], [x - 110 * s, fy + 30 * s]], o.color ?? '#f2a0a8', { ink: true, depth: d - 1, when: o.when });
  poly([[x + 36 * s, fy + 30 * s], [x + 54 * s, fy - 40 * s], [x + 70 * s, fy - 78 * s], [x + 100 * s, fy - 80 * s], [x + 104 * s, fy - 40 * s], [x + 112 * s, fy + 30 * s]], o.color ?? '#f2a0a8', { ink: true, depth: d + 1, when: o.when });
  poly([[x + 74 * s, fy - 70 * s], [x + 94 * s, fy - 72 * s], [x + 96 * s, fy - 50 * s], [x + 78 * s, fy - 48 * s]], '#ffffff', { opacity: 0.45, depth: d + 1, when: o.when });
  rect(x + 60 * s, fy - 90 * s, 52 * s, 10 * s, '#2b2d33', { r: 4, depth: d + 1, when: o.when });
  circle(x + 112 * s, fy - 60 * s, 9 * s, '#fff4c2', { ink: true, depth: d + 1, when: o.when });
};
const streetScroll = (oy, x0, x1, groundY, a, b, o = {}) => {
  const span = x1 - x0;
  rect(x0, oy, span, groundY - oy, o.sky ?? '#cfeaff');
  rect(x0, groundY, span, oy + H - groundY, '#8f97a3');
  rect(x0, groundY - 10, span, 10, '#c9ccd2');
  const n = 4, step = 0.09, shift = 40;
  for (let k = 0; k < n; k++) {
    const w = [...(k === 0 ? [[0, a], [b, 9999]] : []), ...cycle(a, b, step, n, k)];
    for (let x = x0 - 160 + k * shift; x < x1 + 160; x += 160) {
      if (x + 70 > x0 && x < x1) rect(Math.max(x0, x), groundY + 70, Math.min(70, x1 - Math.max(x0, x)), 8, '#ffffff', { when: w });
    }
    for (let x = x0 - 320 + k * shift * 2; x < x1 + 320; x += 320) {
      if (x - 50 > x0 && x + 50 < x1) tree(x, groundY - 10, 0.9, '#7cc47a', { when: w });
      if (x + 110 > x0 && x + 210 < x1) rect(x + 110, groundY - 190, 100, 180, ['#f6d58a', '#f7b9c9', '#a8d8c8'][Math.abs(Math.round(x / 320)) % 3], { r: 4, ink: true, when: w });
    }
  }
};

// Two homes side by side for the phone call.
const homeSet = (set, o = {}) => {
  const oy = set.oy;
  rect(0, oy, W, H, o.wall ?? '#f4ecdc');
  rect(0, oy + 560, W, 160, o.floor ?? '#dcc3a0');
  rect(0, oy + 548, W, 12, '#cbb08a');
  rect(860, oy + 100, 240, 170, '#cfe9f7', { r: 6, ink: true });
  rect(976, oy + 100, 8, 170, '#ffffff');
  if (o.sofa) {
    woodSofa(90, 570, oy + 436, oy + 560, o.sofa, 570);
    pottedPlant(640, oy + 560, 1.1);
  }
  if (o.photo) { rect(240, oy + 140, 160, 120, '#ffffff', { r: 4, ink: true }); heart(320, oy + 200, 26, '#f2a0b8'); }
};

// Italian restaurant for the ending: terracotta wall, brick arch window, flag bunting, string lights,
// a pizzeria sign, a table with a red-and-white checked cloth and a pizza.
const italianRoom = (set) => {
  const oy = set.oy;
  rect(0, oy, W, H, '#f3d2b3');
  rect(0, oy + 470, W, 250, '#b9825a');
  for (let i = 0; i < 9; i++) rect(i * 150 - (i % 2) * 40, oy + 470, 2, 250, '#a06d48');
  rect(0, oy + 456, W, 14, '#8e5a3a');
  // Brick arch window with a view of an evening street
  const ax = 640, ay = oy + 260;
  poly([...Array.from({ length: 13 }, (_, i) => { const a = Math.PI * (i / 12); return [ax - Math.cos(a) * 190, ay - Math.sin(a) * 160]; }), [ax + 190, ay + 140], [ax - 190, ay + 140]], '#c8643b', { ink: true });
  poly([...Array.from({ length: 13 }, (_, i) => { const a = Math.PI * (i / 12); return [ax - Math.cos(a) * 160, ay - Math.sin(a) * 134]; }), [ax + 160, ay + 124], [ax - 160, ay + 124]], '#f6b26b');
  for (const [x, h] of [[520, 110], [580, 150], [660, 90], [730, 130]]) rect(x, ay + 124 - h, 50, h, '#d9825a', { ink: true });
  for (const [x, y] of [[535, ay + 40], [600, ay + 10], [745, ay + 30]]) rect(x, y, 14, 18, '#fff1a8');
  rect(ax - 6, ay - 134, 12, 258, '#ffffff');
  // Bunting in the flag colours and string lights
  for (let i = 0; i < 14; i++) {
    const x = 30 + i * 92, y = oy + 40 + Math.sin((i / 13) * Math.PI) * 30;
    poly([[x, y], [x + 60, y], [x + 30, y + 44]], ['#3f9a52', '#ffffff', '#d9413a'][i % 3], { ink: true });
  }
  for (let i = 0; i < 18; i++) circle(20 + i * 72, oy + 150 + Math.sin((i / 17) * Math.PI) * 26, 7, '#ffe27a', { ink: true });
  // Sign and a shelf of olive-oil bottles and tomato cans
  rect(90, oy + 190, 260, 90, '#2f6d3c', { r: 12, ink: true });
  text(220, oy + 226, 'PASTA', 28, '#ffffff');
  text(220, oy + 260, 'PARADISE', 24, '#f6e7c8');
  rect(930, oy + 290, 260, 12, '#8e5a3a', { ink: true });
  for (let i = 0; i < 5; i++) rect(950 + i * 48, oy + 230, 22, 60, ['#9bbf4a', '#d9413a', '#9bbf4a', '#f2c94c', '#d9413a'][i], { r: 6, ink: true });
  pottedPlant(1200, oy + 470, 1.0);
  pottedPlant(80, oy + 470, 0.9);
};
// Table with a checked cloth hanging over the edge and a pizza on top.
const italianTable = (x, fy, s, depth) => {
  const top = fy - 120 * s, d = { depth };
  cafeTable(x, fy, s, depth - 2);
  const w = 132 * s, hang = 70 * s;
  poly([[x - w, top - 8 * s], [x + w, top - 8 * s], [x + w + 10 * s, top + hang], [x - w - 10 * s, top + hang]], '#ffffff', { ink: true, ...d });
  const cols = 10;
  for (let c = 0; c < cols; c++) for (let r = 0; r < 3; r++) {
    if ((c + r) % 2) continue;
    const x0 = x - w - 10 * s + ((2 * w + 20 * s) * c) / cols, cw = (2 * w + 20 * s) / cols, rh = (hang + 8 * s) / 3;
    rect(x0, top - 8 * s + r * rh, cw, rh, '#d9413a', d);
  }
  ellipse(x, top - 8 * s, w, 20 * s, '#ffffff', { ink: true, depth: depth + 1 });
  for (let c = 0; c < 8; c++) if (c % 2 === 0) ellipse(x - w * 0.8 + c * w * 0.23, top - 8 * s, w * 0.1, 15 * s, '#e46a5c', { depth: depth + 1 });
  // Pizza on a board
  ellipse(x, top - 14 * s, 74 * s, 16 * s, '#b9825a', { ink: true, depth: depth + 2 });
  ellipse(x, top - 18 * s, 62 * s, 13 * s, '#e9b35a', { ink: true, depth: depth + 2 });
  ellipse(x, top - 19 * s, 54 * s, 10 * s, '#e05a3a', { depth: depth + 2 });
  for (const [dx, dy] of [[-30, -2], [-6, -6], [20, -3], [36, 2], [-16, 3], [6, 4]]) ellipse(x + dx * s, top + (dy - 19) * s, 7 * s, 3 * s, '#a8322a', { depth: depth + 3 });
  for (const [dx, dy] of [[-40, 1], [28, -6], [-2, 1]]) ellipse(x + dx * s, top + (dy - 19) * s, 5 * s, 2 * s, '#3f9a52', { depth: depth + 3 });
  for (const k of [-1, 1]) {
    const gx = x + k * 96 * s;
    poly([[gx - 10 * s, top - 50 * s], [gx + 10 * s, top - 50 * s], [gx + 7 * s, top - 12 * s], [gx - 7 * s, top - 12 * s]], '#e8f4fb', { ink: true, depth: depth + 2 });
    rect(gx - 7 * s, top - 34 * s, 14 * s, 20 * s, k < 0 ? '#f6a04a' : '#c8e6f5', { depth: depth + 2 });
  }
};

// Pink "WOW" close-up set.
const pinkSet = (set, o = {}) => {
  const oy = set.oy;
  rect(0, oy, W, H, o.bg ?? '#ffd3e2');
  for (let i = 0; i < 9; i++) circle(120 + i * 140, oy + 120 + (i % 3) * 200, 40 + (i % 4) * 14, '#ffffff', { opacity: 0.35 });
};

// Thought bubble frame: scalloped white border inside the frame.
const thoughtFrame = (oy, when) => {
  for (let i = 0; i < 16; i++) circle(i * 85, oy + 4, 60, '#ffffff', { ink: true, depth: 6000, when });
  for (let i = 0; i < 16; i++) circle(i * 85, oy + 716, 60, '#ffffff', { ink: true, depth: 6000, when });
  for (let i = 0; i < 10; i++) circle(4, oy + i * 80, 60, '#ffffff', { ink: true, depth: 6000, when });
  for (let i = 0; i < 10; i++) circle(1276, oy + i * 80, 60, '#ffffff', { ink: true, depth: 6000, when });
};

// ======================= BUILD THE SETS =======================
const S = {};
S.title = newSet('title'); cafeRoom(S.title);
// Two empty chairs facing each other at a table, used for the title and the ending.
const TABLE = { x: 640, y: 640 };
const titleTable = (set) => {
  inSet(set);
  cafeChair(470, set.oy + TABLE.y, 1.3, 1, TABLE.y - 90);
  cafeChair(810, set.oy + TABLE.y, 1.3, -1, TABLE.y - 90);
  cafeTable(TABLE.x, set.oy + TABLE.y, 1.25, TABLE.y + 20, { cups: true });
};
titleTable(S.title);
S.hroom = newSet('hroom');
// Scene 2 timing is fixed below; the flicker window and cup times are absolute.
const SC2 = 8;
hoangRoom(S.hroom, { flicker: [SC2 + 0.8, SC2 + 6.2], cups: [SC2 + 1.5, SC2 + 2.4, SC2 + 3.2, SC2 + 4.0, SC2 + 4.8, SC2 + 5.5] });
S.school = newSet('school'); school(S.school);
S.loop = newSet('loop');
S.vbedIcons = newSet('vbedIcons');
S.mirror = newSet('mirror'); mirrorRoom(S.mirror);
S.street = newSet('street');
S.split = newSet('split');
S.vroom = newSet('vroom');
S.cafe = newSet('cafe'); cafeRoom(S.cafe, { menu: true });
S.wowH = newSet('wowH'); pinkSet(S.wowH);
S.wowV = newSet('wowV'); pinkSet(S.wowV, { bg: '#ffe6ef' });
S.chi = newSet('chi');
S.hot = newSet('hot');
S.cool = newSet('cool');
S.wait = newSet('wait');
S.vbedNight = newSet('vbedNight');
S.hhome = newSet('hhome'); homeSet(S.hhome, { sofa: '#7fa6c9', photo: true });
S.vhome = newSet('vhome'); homeSet(S.vhome, { wall: '#fde9ef', floor: '#e9c7a5', sofa: '#c9a0d8' });
S.end = newSet('end'); italianRoom(S.end);
inSet(S.end);
cafeChair(505, S.end.oy + TABLE.y, 1.2, 1, TABLE.y - 90);
cafeChair(775, S.end.oy + TABLE.y, 1.2, -1, TABLE.y - 90);
italianTable(TABLE.x, S.end.oy + TABLE.y, 0.8, TABLE.y + 20);
let cardRowY = 0, cardIndex = 0;
const cardRow = () => { cardRowY = setCount++ * GAP; CUR = cardRowY; };
cardRow();
const card = (draw) => { const x0 = cardIndex++ * CARD_STEP; CUR = cardRowY; draw(x0, cardRowY); return { x: x0 + 640, y: cardRowY + 360 }; };

// ======================= CAST PER SET =======================
const C = {};
C.h_hroom = castIn(S.hroom, 'hoang', { x: HROOM.x, y: HROOM.y, scale: 1.9, facing: 'right', expression: 'fierce', outfit: 'plain', colors: { shirt: '#8fa3b8' } });
C.v_school = castIn(S.school, 'vanYoung', { x: -80, y: 640, scale: 1.4, facing: 'right' });
C.b1_school = castIn(S.school, 'boy1', { x: 520, y: 600, scale: 1.5, facing: 'right' });
C.b2_school = castIn(S.school, 'boy2', { x: 820, y: 600, scale: 1.5, facing: 'left' });
C.loop = PANELS.map((p, i) => castIn(S.loop, 'van', { idSuffix: `${i}`, x: p.x + (i === 2 ? -40 : 0), y: i === 2 ? 470 : 540, scale: 1.25, visible: false, facing: i === 1 ? 'left' : 'right' }));
C.v_icons = castIn(S.vbedIcons, 'van', { x: VBED.x, y: VBED.y, scale: 1.6, facing: 'left', glasses: false, expression: 'neutral' });
// Mirror: three shirts, each with its reflection (facing back at him).
C.mirror = Object.entries(SHIRTS).map(([k, c]) => ({
  me: castIn(S.mirror, 'hoang', { idSuffix: `_${k}`, x: MIRROR.me, y: 600, scale: 1.8, facing: 'right', visible: k === 'blue', colors: { shirt: c } }),
  ref: castIn(S.mirror, 'hoang', { idSuffix: `_${k}_ref`, x: MIRROR.x + 200, y: 560, scale: 1.45, facing: 'left', visible: k === 'blue', colors: { shirt: c } }),
}));
const BIKE = { x: 640, y: 560 };
C.h_street = castIn(S.street, 'hoang', { x: BIKE.x + 10, y: BIKE.y, scale: 1.5, facing: 'right', expression: 'happy' });
C.m_street = castIn(S.street, 'meH', { x: BIKE.x - 90, y: BIKE.y - 2, scale: 1.42, facing: 'right', expression: 'happy' });
C.h_split = castIn(S.split, 'hoang', { x: 330, y: 520, scale: 1.0, facing: 'right', expression: 'happy' });
C.m_split = castIn(S.split, 'meH', { x: 270, y: 518, scale: 0.95, facing: 'right', expression: 'happy' });
C.v_vroom = castIn(S.vroom, 'van', { x: VBED.x, y: VBED.y, scale: 1.6, facing: 'left', glasses: false, visible: false });
C.v2_vroom = castIn(S.vroom, 'van', { idSuffix: '2', x: 400, y: 640, scale: 1.6, facing: 'left', glasses: false, visible: false });
C.v3_vroom = castIn(S.vroom, 'van', { idSuffix: '3', x: 400, y: 640, scale: 1.6, facing: 'left', visible: false, expression: 'surprised' });
C.mv_vroom = castIn(S.vroom, 'meV', { x: 330, y: 600, scale: 1.6, facing: 'right', visible: false });
C.mvBig_vroom = castIn(S.vroom, 'meV', { idSuffix: 'Big', x: 560, y: 700, scale: 3.2, facing: 'right', visible: false, expression: 'angry' });
// Café (main): Hoàng left, Vân right, moms' table on the right edge.
const CAFE = { y: 640, h: 430, v: 850, table: 640, momTable: 1110 };
C.h_cafe = castIn(S.cafe, 'hoang', { x: -150, y: CAFE.y, scale: HS, facing: 'right' });
C.mh_cafe = castIn(S.cafe, 'meH', { x: -260, y: CAFE.y, scale: MHS, facing: 'right' });
C.v_cafe = castIn(S.cafe, 'van', { x: 1430, y: CAFE.y, scale: VS, facing: 'left' });
C.mv_cafe = castIn(S.cafe, 'meV', { x: 1540, y: CAFE.y, scale: MVS, facing: 'left' });
C.h_wow = castIn(S.wowH, 'hoang', { x: 640, y: 1000, scale: 4.6, facing: 'right', expression: 'surprised' });
C.v_wow = castIn(S.wowV, 'van', { x: 640, y: 1040, scale: 5.4, facing: 'left', expression: 'happy' });
C.v_chi = castIn(S.chi, 'van', { x: 640, y: 1040, scale: 5.4, facing: 'left', expression: 'angry' });
C.v_hot = castIn(S.hot, 'van', { x: 644, y: 565, scale: 1.05, facing: 'right', expression: 'scared' });
C.v_cool = castIn(S.cool, 'van', { x: 640, y: 560, scale: 1.4, facing: 'right', expression: 'happy' });
C.h_wait = castIn(S.wait, 'hoang', { x: 300, y: 560, scale: 1.3, facing: 'right' });
C.v_wait = castIn(S.wait, 'van', { x: 1000, y: 540, scale: 1.3, facing: 'left', glasses: false });
C.v_night = castIn(S.vbedNight, 'van', { x: VBED.x, y: VBED.y, scale: 1.6, facing: 'left', glasses: false, expression: 'thinking' });
C.h_hhome = castIn(S.hhome, 'hoang', { x: 880, y: 640, scale: HS, facing: 'left', expression: 'sad' });
C.mh_hhome = castIn(S.hhome, 'meH', { x: 410, y: 470, scale: MHS, facing: 'right' });
C.bh_hhome = castIn(S.hhome, 'boH', { x: 250, y: 470, scale: MHS, facing: 'right' });
C.mv_vhome = castIn(S.vhome, 'meV', { x: 380, y: 640, scale: 1.3, facing: 'right' });
C.v_vhome = castIn(S.vhome, 'van', { x: 900, y: 640, scale: 1.3, facing: 'left', glasses: false });
C.h_end = castIn(S.end, 'hoang', { x: 505, y: TABLE.y - 74, scale: 1.4, facing: 'right', visible: false, expression: 'happy' });
C.v_end = castIn(S.end, 'van', { x: 775, y: TABLE.y - 74, scale: 1.19, facing: 'left', visible: false, expression: 'happy' });

// ======================= TIMELINE =======================
let T = 0;
const A = (char, d, f = {}, at = T) => actions.push({ char, do: d, ...f, at: r2(at) });
let CAM = { x: 640, y: 360, z: 1 };
const cam = (x, y, zoom, dur = 0.001, easing = 'linear', at = T) => { actions.push({ do: 'camera', to: { x: r2(x), y: r2(y), zoom }, duration: dur, easing, at: r2(at) }); CAM = { x, y, z: zoom }; };
const fit = (x, y, z) => [Math.min(Math.max(x, 640 / z), W - 640 / z), Math.min(Math.max(y, 360 / z), H - 360 / z)];
const cut = (set, x = 640, y = 360, zoom = 1) => { const [fx, fy] = fit(x, y, zoom); cam(fx, set.oy + fy, zoom); };
const pan = (set, x, y, zoom, dur, easing = 'easeInOut') => { const [fx, fy] = fit(x, y, zoom); cam(fx, set.oy + fy, zoom, dur, easing); };
// ---------- audio ----------
// Voice and effect clips live in audio/shared and audio/tap-1; durations.json holds their lengths
// (mix.mjs probe). A line lasts at least as long as its clip and the
// shot it is in is stretched to match. Voices: male = Hoàng + narrator, female = Vân, mom = both mothers.
const DUR = {};
for (const dir of ['shared', 'tap-1']) {
  const file = join(SERIES, 'audio', dir, 'durations.json');
  if (existsSync(file)) Object.assign(DUR, JSON.parse(readFileSync(file, 'utf8')));
}
const VOICE = {
  'Có những chuyện tình bắt đầu từ ánh mắt.': 'n01', 'Còn chuyện của chúng tôi… bắt đầu từ một ông chú mai mối.': 'n02',
  'Tết năm ấy, chú của Hoàng bị ốm, không đi chúc Tết được.': 'n15', 'Chú thím là chú thím của Hoàng… nhưng lại là anh chị họ của Vân.': 'n16',
  'Nên năm đó, Vân chở mẹ đi thăm anh chị.': 'n17', 'Vân vừa về được một lúc… thì Hoàng chở mẹ tới.': 'n18', 'Và thế là… chú nảy ra một ý!': 'n19',
  'Con chúc chú thím năm mới, chú mau khỏe nha!': 'h08', 'Chúc anh chị năm mới, anh mau khỏe nha!': 'a06',
  'Ông tính mai mối hai đứa hả? Hợp đó nha!': 't01',
  'Đây là Hoàng.': 'n03', 'Mấy năm liền, người yêu duy nhất của Hoàng là…': 'n04', '…công việc ổn định.': 'n05',
  'Còn đây là Vân. Hồi trẻ… mắt để trên trời.': 'n06', 'Có tuổi rồi thì mắt để… trên gối.': 'n07',
  'Sáng hôm ấy, Hoàng tự thấy mình chưa bao giờ bảnh như vậy.': 'n08', 'Còn Vân… thì phải được mẹ hỗ trợ khởi động.': 'n09',
  'Lúc đó Vân chưa chắc về Hoàng.': 'n10', 'Nhưng Vân rất chắc về… quãng đường đi làm.': 'n11',
  'Trưa hôm đó, Hoàng ngủ gật trên bàn…': 'n12', '…và mơ thấy hai đứa sẽ yêu nhau.': 'n13',
  'Dạ… chị làm ở đâu ạ?': 'h01', 'Vân làm ở khu nào?': 'h02', 'Ơ, gần nhà em lắm, đi tầm 10 phút là tới!': 'h03',
  'Chào Vân…': 'h04', 'Chào Vân, mình là…': 'h05', 'Mới gặp xong nhắn liền… sợ làm phiền. Để tối.': 'h06',
  'Con nhắn rồi mà không thấy trả lời.': 'h07',
  'Nhuộm vàng chóe… trẻ trâu dữ vậy trời?': 'a01', 'Quận 2.': 'a02', 'Giờ này mới nhắn hả?': 'a03',
  'Vân ơi, dậy đi con!': 'm01', 'VÂN! Dậy!': 'm02', 'Dạ chào chị! Lần đầu gặp chị, hân hạnh quá!': 'm04', 'Gọi tên cho thoải mái đi con!': 'm05',
  'Sao rồi con?': 'm06', 'Để mẹ gọi chú thím!': 'm07', 'Ừ… ừ… để tui nói nó!': 'm08',
};
const voiced = new Set();
// Key for a line: quotes and wrapping parentheses are not spoken. Each clip plays once.
const voiceOf = (line) => {
  const key = VOICE[line.replace(/["“”]/g, '').replace(/^\((.*)\)$/, '$1').trim()];
  if (!key || voiced.has(key)) return undefined;
  voiced.add(key);
  return key;
};
const cues = [];
let stretch = 0;
const cue = (key, at = T, vol = 1, o = {}) => cues.push({ key, at: r2(at), vol, ...o });
const sfx = (key, offset = 0, vol = 0.6, o = {}) => cue(key, T + offset, vol, o);
const clip = (key) => DUR[key] ?? 0;
let bedOpen = null;
const musicBed = (key, vol = 0.16, at = T) => {
  if (bedOpen) { bedOpen.len = r2(at - bedOpen.at); if (bedOpen.len > 0.3) cues.push(bedOpen); }
  bedOpen = key ? { key, at: r2(at), vol, loop: true, fade: 1.2 } : null;
};
const hold = (d) => { T += d + stretch; stretch = 0; };
const expr = (char, v, at = T, duration) => A(char, 'expression', { value: v, ...(duration ? { duration } : {}) }, at);
// A spoken line: the bubble stays up for the whole clip; the extra time stretches the shot.
const say = (char, t, dur, o = {}) => {
  const at = o.at ?? T;
  const key = voiceOf(t);
  let eff = dur;
  if (key) { cue(key, at); eff = Math.max(dur, clip(key) + 0.25); if (o.at === undefined) stretch += eff - dur; }
  const { at: _a, ...rest } = o;
  A(char, 'say', { text: t, duration: r2(eff), ...rest }, at);
};
const showCard = (c, dur) => { cam(c.x, c.y, 1); T += dur + stretch; stretch = 0; };
const MARKS = [];
const mark = (name) => MARKS.push(`${name}@${r2(T)}`);

// Burned-in subtitle on the current shot (narration), placed in screen space for the camera at call time.
const sub = (line, start, dur, o = {}) => {
  const key = voiceOf(line);
  if (key) {
    cue(key, start);
    const need = clip(key) + 0.2;
    if (need > dur) { stretch += need - dur; dur = need; }
  }
  const { x, y, z } = CAM;
  CUR = 0;
  const sx = (px) => x + (px - 640) / z, sy = (py) => y + (py - 360) / z;
  const when = [[start, start + dur]];
  rect(sx(0), sy(630), W / z, 80 / z, '#000000', { opacity: 0.55, depth: 90000, when });
  text(sx(640), sy(670), line, (o.size ?? 30) / z, o.fg ?? '#fff6d8', { depth: 90001, when, outline: '#2a2020', olw: 4 / z });
  return dur;
};
// Narration spread over several subtitle lines (per-line durations, each stretched to its clip).
const narrate = (lines, start, durs) => {
  let t = start;
  lines.forEach((l, i) => { const d = Array.isArray(durs) ? durs[i] : durs; t += sub(l, t, d); });
  return t;
};
// Screen-space overlay helpers for pop-up text over the current shot.
const pop = (line, px, py, size, fill, when, o = {}) => {
  const { x, y, z } = CAM;
  CUR = 0;
  return text(x + (px - 640) / z, y + (py - 360) / z, line, size / z, fill, { depth: 80000, when, outline: o.outline ?? '#ffffff', olw: (o.olw ?? 6) / z });
};
const screenRect = (px, py, w, h, fill, when, o = {}) => {
  const { x, y, z } = CAM;
  CUR = 0;
  return rect(x + (px - 640) / z, y + (py - 360) / z, w / z, h / z, fill, { depth: o.depth ?? 79999, when, r: (o.r ?? 0) / z, ink: o.ink, opacity: o.opacity });
};
// Game-style name card sliding in on the right of the current shot.
const nameCard = (lines, start, dur) => {
  const when = [[start, start + dur]];
  screenRect(760, 70, 480, 54 + lines.length * 40, '#ffffff', when, { r: 16, ink: true });
  screenRect(760, 70, 480, 44, '#f2994a', when, { r: 16 });
  pop(lines[0], 1000, 93, 28, '#ffffff', when, { outline: '#c06a2a', olw: 4 });
  lines.slice(1).forEach((l, i) => pop(l, 1000, 146 + i * 40, 22, '#3b3b48', when, { olw: 2 }));
};

// ---------------- Hồi 1 — Hai kẻ ế ----------------
// Cảnh 1 — Mở đầu (0:00–0:08)
mark('c1');
cut(S.title, 640, 380, 1.0);
musicBed('m_main', 0.16); sfx('s_cafe', 0, 0.22, { loop: true, len: 8 });
pan(S.title, 640, 420, 1.12, 7.5, 'linear');
CAM = { x: 640, y: S.title.oy + 380, z: 1 };
inSet(S.title);
screenRect(110, 100, 1060, 170, '#ffffff', [[1.0, 8]], { r: 30, ink: true, opacity: 0.92 });
pop('MỐI LƯƠNG DUYÊN TỪ VIỆC MAI MỐI', 640, 170, 50, '#e0645a', [[1.0, 8]], { outline: '#ffffff', olw: 10 });
heart(640, S.title.oy + 245, 22, '#f2a0b8', { depth: 80001, when: [[1.6, 8]] });
narrate(['"Có những chuyện tình bắt đầu từ ánh mắt.', 'Còn chuyện của chúng tôi… bắt đầu từ một ông chú mai mối."'], 2.6, [2.6, 2.8]);
hold(8);

// ---------------- Hồi 0 — Tết năm ấy: the matchmaking ----------------
// Hoàng's uncle (chú) is sick over Tết. Vân (his younger cousin) brings her mother to visit; right after they
// leave, Hoàng brings his mother. Chú puts two and two together. Chú never speaks: his idea is a thought bubble.
mark('c0');
{
  // Tết decorations
  const maiTree = (x, y, k) => {
    poly([[x - 30 * k, y - 60 * k], [x + 30 * k, y - 60 * k], [x + 22 * k, y], [x - 22 * k, y]], '#3f7fbf', { ink: true });
    rect(x - 34 * k, y - 68 * k, 68 * k, 12 * k, '#5b97d1', { r: 3, ink: true });
    for (const [a, l] of [[-28, 150], [-8, 190], [14, 170], [34, 130], [-48, 110]]) bar(x, y - 60 * k, l * k, 5 * k, a, '#6b4226');
    for (let i = 0; i < 34; i++) {
      const a = ((-50 + ((i * 37) % 90)) * Math.PI) / 180, r = (60 + ((i * 53) % 130)) * k;
      const fx = x + Math.sin(a) * r, fy = y - 60 * k - Math.cos(a) * r;
      circle(fx, fy, 7 * k, '#ffd23f', { ink: true, stroke: '#c98a00', lw: 0.8 });
      circle(fx, fy, 2.5 * k, '#e0702a');
    }
  };
  const lantern = (x, y, k) => {
    rect(x - 1.5, y - 80 * k, 3, 80 * k, '#6b4226');
    ellipse(x, y + 30 * k, 34 * k, 40 * k, '#e0302a', { ink: true });
    for (const dx of [-14, 0, 14]) rect(x + dx * k - 1.5 * k, y - 6 * k, 3 * k, 72 * k, '#b81e1a');
    rect(x - 16 * k, y - 12 * k, 32 * k, 8 * k, '#ffd23f', { ink: true });
    rect(x - 16 * k, y + 64 * k, 32 * k, 8 * k, '#ffd23f', { ink: true });
    for (const dx of [-6, 0, 6]) rect(x + dx * k - 1, y + 72 * k, 2, 24 * k, '#ffd23f');
  };
  const couplet = (x, y, words) => {
    rect(x - 48, y, 96, 60 + words.length * 56, '#d9302a', { ink: true });
    words.forEach((w, i) => text(x, y + 50 + i * 56, w, 18, '#ffd23f'));
  };

  // Chú thím's living room
  const S_TH = newSet('tetHome'), oy = S_TH.oy;
  rect(0, oy, W, H, '#fbe3c4');
  rect(0, oy + 560, W, 160, '#d9a877');
  rect(0, oy + 548, W, 12, '#b98a5a');
  for (let i = 0; i < 7; i++) rect(0, oy + 590 + i * 22, W, 2, '#c99a68');
  rect(400, oy + 34, 480, 70, '#d9302a', { r: 8, ink: true });
  text(640, oy + 70, 'CHÚC MỪNG NĂM MỚI', 30, '#ffd23f');
  couplet(330, oy + 140, ['AN', 'KHANG']);
  couplet(950, oy + 140, ['THỊNH', 'VƯỢNG']);
  lantern(200, oy + 90, 1); lantern(1080, oy + 90, 1);
  rect(40, oy + 250, 170, 300, '#a8703f', { ink: true });
  rect(56, oy + 266, 138, 284, '#3b2a20');
  woodSofa(520, 1000, oy + 436, oy + 560, '#e0504a', 570);
  // Side table with the five-fruit tray, the hoa mai in a pot
  rect(1062, oy + 470, 120, 14, '#8a5a36', { r: 4, ink: true, depth: 610 });
  rect(1072, oy + 484, 10, 120, '#6a4226', { depth: 610 });
  rect(1162, oy + 484, 10, 120, '#6a4226', { depth: 610 });
  ellipse(1122, oy + 466, 54, 10, '#f2c94c', { ink: true, depth: 611 });
  for (const [dx, c] of [[-24, '#f2994a'], [0, '#5aa64a'], [22, '#e0504a'], [-10, '#ffd23f'], [12, '#f2994a']]) circle(1122 + dx, oy + 450 - (dx === -10 || dx === 12 ? 12 : 0), 12, c, { ink: true, depth: 612 });
  maiTree(1215, oy + 600, 1.05);

  // Cast
  const chu = castIn(S_TH, 'chu', { x: 700, y: 470, scale: 1.5, facing: 'left', expression: 'sad' });
  const thim = castIn(S_TH, 'thim', { x: 860, y: 470, scale: 1.45, facing: 'left', expression: 'sad' });
  const vTH = castIn(S_TH, 'van', { x: -120, y: 640, scale: VS, facing: 'right', expression: 'happy' });
  const mvTH = castIn(S_TH, 'meV', { x: -240, y: 640, scale: MVS, facing: 'right', expression: 'happy' });
  const hTH = castIn(S_TH, 'hoang', { x: -120, y: 640, scale: HS, facing: 'right', expression: 'happy' });
  const mhTH = castIn(S_TH, 'meH', { x: -250, y: 640, scale: MHS, facing: 'right', expression: 'happy' });
  // Sick props on chú: an ice pack on the head and a thermometer
  const sickWhen = [[T, T + 60]];
  rect(672, oy + 280, 54, 14, '#8fd0f0', { r: 7, ink: true, depth: 80000, when: sickWhen });
  bar(736, oy + 330, 26, 4, 115, '#ffffff', { ink: true, stroke: INK, lw: 0.8, depth: 80000, when: sickWhen });
  circle(758, oy + 340, 3.5, '#e0504a', { depth: 80001, when: sickWhen });

  // The road there, Tết flags and lanterns over the scrolling street
  const S_TR = newSet('tetRoad'), ry = S_TR.oy;
  const roadA = T, roadB = T + 60;
  streetScroll(ry, 0, W, ry + 600, roadA - 1, roadB);
  for (let i = 0; i < 6; i++) {
    const x = 90 + i * 230;
    rect(x - 2, ry + 120, 4, 480, '#6b6b78');
    poly([[x + 2, ry + 120], [x + 70, ry + 135], [x + 2, ry + 165]], '#d9302a', { ink: true });
    text(x + 26, ry + 142, '★', 14, '#ffd23f');
  }
  for (let i = 0; i < 7; i++) lantern(60 + i * 200, ry + 40, 0.7);
  rect(0, ry + 34, W, 4, '#6b4226');
  const vR = castIn(S_TR, 'van', { x: 650, y: 560, scale: 1.15, facing: 'right', expression: 'happy', visible: false });
  const mvR = castIn(S_TR, 'meV', { x: 570, y: 558, scale: 1.12, facing: 'right', expression: 'happy', visible: false });
  const hR = castIn(S_TR, 'hoang', { x: 650, y: 560, scale: 1.4, facing: 'right', expression: 'happy', visible: false });
  const mhR = castIn(S_TR, 'meH', { x: 560, y: 558, scale: 1.3, facing: 'right', expression: 'happy', visible: false });

  // P1 — Tết, chú is sick
  inSet(S_TH);
  cut(S_TH, 760, 400, 1.15);
  musicBed('m_tet', 0.14);
  pop('TẾT NĂM ẤY', 470, 70, 40, '#d9302a', [[T, T + 3]], { olw: 8 });
  A(chu, 'sit', { duration: 60 }); A(thim, 'sit', { duration: 60 });
  A(chu, 'tremble', { duration: 9 });
  sfx('s_cough', 0.8, 0.5); sfx('s_cough', 3.4, 0.5);
  pop('khụ khụ…', 560, 250, 28, '#7a5a8a', [[T + 0.8, T + 2.0], [T + 3.4, T + 4.4]]);
  sub('"Tết năm ấy, chú của Hoàng bị ốm, không đi chúc Tết được."', T + 0.4, 4.0);
  hold(4.4);
  nameCard(['CHÚ & THÍM', 'Chú thím của Hoàng', '…và là anh chị họ của Vân'], T + 0.2, 5.2);
  sub('"Chú thím là chú thím của Hoàng… nhưng lại là anh chị họ của Vân."', T + 0.3, 4.8);
  hold(5.2);

  // P2 — Vân drives her mother over on the red scooter
  inSet(S_TR);
  const p2 = T;
  scooter(640, ry + 560, 1.1, { depth: 566, color: '#d9413a', when: [[p2 - 0.1, p2 + 6]] });
  cut(S_TR, 640, 400, 1.15);
  A(vR, 'appear', { duration: 0.05 }); A(mvR, 'appear', { duration: 0.05 });
  A(vR, 'sit', { duration: 6 }); A(mvR, 'sit', { duration: 6 });
  A(mvR, 'nod', { duration: 2 }, T + 1.2);
  sfx('s_scooter', 0, 0.4, { loop: true, len: 4.2 }); sfx('s_firecracker', 0.5, 0.3, { loop: true, len: 3.5 });
  sub('"Nên năm đó, Vân chở mẹ đi thăm anh chị."', T + 0.4, 3.4);
  hold(4.2);
  A(vR, 'disappear', { duration: 0.05 }); A(mvR, 'disappear', { duration: 0.05 });

  // P3 — the visit
  inSet(S_TH);
  cut(S_TH);
  A(vTH, 'walk', { to: 400, duration: 2.0 }); A(mvTH, 'walk', { to: 270, duration: 2.0 });
  expr(thim, 'happy', T + 1.0);
  hold(2.1);
  // Gift box held out, then set down
  const gift = (x, y, when) => {
    rect(x - 22, y - 18, 44, 36, '#d9302a', { r: 3, ink: true, depth: 80000, when });
    rect(x - 3, y - 18, 6, 36, '#ffd23f', { depth: 80001, when });
    rect(x - 22, y - 3, 44, 6, '#ffd23f', { depth: 80001, when });
  };
  gift(450, oy + 540, [[T, T + 2.8]]);
  gift(1100, oy + 440, [[T + 2.8, T + 60]]);
  A(vTH, 'gesture', { duration: 1.6 });
  say(vTH, 'Chúc anh chị năm mới, anh mau khỏe nha!', 2.4, { gesture: true });
  A(chu, 'nod', { duration: 1.4 }, T + 0.6);
  hold(2.6);
  A(mvTH, 'nod', { duration: 1.2 }); expr(chu, 'happy', T, 2);
  hold(1.2);
  A(vTH, 'wave', { duration: 1.2 }); A(mvTH, 'wave', { duration: 1.2 }); A(thim, 'wave', { duration: 1.2 });
  hold(1.2);
  A(vTH, 'walk', { to: -160, duration: 1.8 }); A(mvTH, 'walk', { to: -260, duration: 1.8 });
  hold(1.9);

  // P4 — not long after, Hoàng drives his mother over
  inSet(S_TR);
  const p4 = T;
  scooter(640, ry + 560, 1.3, { depth: 566, color: '#4a7bd0', when: [[p4 - 0.1, p4 + 6]] });
  cut(S_TR, 640, 400, 1.15);
  pop('MỘT LÚC SAU…', 640, 90, 40, '#3b3b48', [[T, T + 2]], { olw: 8 });
  A(hR, 'appear', { duration: 0.05 }); A(mhR, 'appear', { duration: 0.05 });
  A(hR, 'sit', { duration: 6 }); A(mhR, 'sit', { duration: 6 });
  sfx('s_scooter', 0, 0.4, { loop: true, len: 4.2 }); sfx('s_firecracker', 0.8, 0.3, { loop: true, len: 3 });
  sub('"Vân vừa về được một lúc… thì Hoàng chở mẹ tới."', T + 0.4, 3.6);
  hold(4.2);
  A(hR, 'disappear', { duration: 0.05 }); A(mhR, 'disappear', { duration: 0.05 });

  // P5 — Hoàng's visit; chú looks from the door to Hoàng and back
  inSet(S_TH);
  cut(S_TH);
  A(hTH, 'walk', { to: 410, duration: 2.0 }); A(mhTH, 'walk', { to: 270, duration: 2.0 });
  hold(2.1);
  say(hTH, 'Con chúc chú thím năm mới, chú mau khỏe nha!', 2.6, { gesture: true });
  A(chu, 'nod', { duration: 1.2 }, T + 0.4);
  hold(2.8);
  // He glances at the door Vân just left by, then back at Hoàng
  cut(S_TH, 620, 380, 1.6);
  expr(chu, 'thinking');
  pop('?', 600, 170, 60, '#3f6296', [[T + 0.2, T + 1.8]], { olw: 6 });
  A(chu, 'turn', { facing: 'right' }, T + 0.4); A(chu, 'turn', { facing: 'left' }, T + 1.2);
  hold(1.8);

  // P6 — the idea
  cut(S_TH, 760, 330, 2.0);
  expr(chu, 'happy');
  sfx('s_bulb', 0, 0.6);
  const idea = [[T, T + 3.6]];
  // Light bulb over chú's head
  circle(640, oy + 200, 26, '#fff3a0', { ink: true, depth: 90000, when: idea });
  rect(630, oy + 224, 20, 16, '#9aa3b0', { r: 3, ink: true, depth: 90000, when: idea });
  for (let i = 0; i < 8; i++) bar(640 + Math.sin(i * 0.785) * 36, oy + 200 - Math.cos(i * 0.785) * 36, 14, 3, i * 45, '#ffd23f', { depth: 90000, when: idea });
  pop('BÙM!', 700, 120, 60, '#e0504a', [[T, T + 1.2]], { olw: 8 });
  // Thought bubble: Hoàng and Vân with a heart between them
  for (const [x, y, r] of [[770, 280, 8], [792, 255, 13]]) circle(x, oy + y, r, '#ffffff', { ink: true, when: idea });
  for (const [x, y, r] of [[860, 200, 52], [930, 180, 60], [1000, 200, 52], [900, 238, 48], [970, 238, 48]]) circle(x, oy + y, r + 3, INK, { when: idea });
  for (const [x, y, r] of [[860, 200, 52], [930, 180, 60], [1000, 200, 52], [900, 238, 48], [970, 238, 48]]) circle(x, oy + y, r, '#ffffff', { when: idea });
  heart(930, oy + 175, 18, '#f2a0b8', { when: idea });
  const miniH = castIn(S_TH, 'hoang', { idSuffix: 'mini', x: 895, y: 268, scale: 0.42, facing: 'right', expression: 'happy', visible: false });
  const miniV = castIn(S_TH, 'van', { idSuffix: 'mini', x: 965, y: 268, scale: 0.36, facing: 'left', expression: 'happy', visible: false });
  // The bubble is plain backdrop (no depth), so the two little figures draw on top of it.
  for (const c of [miniH, miniV]) { A(c, 'appear', { duration: 0.2 }, T + 0.3); A(c, 'disappear', { duration: 0.2 }, T + 3.4); }
  sub('"Và thế là… chú nảy ra một ý!"', T + 0.3, 3.2);
  hold(3.6);
  // Thím reads his mind
  cut(S_TH, 790, 380, 1.5);
  expr(thim, 'happy');
  say(thim, 'Ông tính mai mối hai đứa hả? Hợp đó nha!', 2.8, { gesture: true });
  A(chu, 'nod', { duration: 1.6 }, T + 0.8);
  hold(3.0);
  musicBed('m_main', 0.16);
}

// Cảnh 2 — Giới thiệu Hoàng (0:08–0:22)
mark('c2');
cut(S.hroom, 700, 380, 1.15);
sfx('s_tick', 0.8, 0.35, { loop: true, len: 5.4 }); sfx('s_typing', 0.8, 0.3, { loop: true, len: 5.4 });
A(C.h_hroom, 'sit', { duration: 14 });
A(C.h_hroom, 'tremble', { duration: 5.2 }, T + 0.8);
pan(S.hroom, 640, 360, 1.0, 5.4, 'linear');
hold(6.2);
cut(S.hroom, 560, 400, 1.3);
sfx('s_bubble', 0.3, 0.6);
expr(C.h_hroom, 'happy');
nameCard(['HOÀNG', 'Lập trình viên · 1m74', 'Lý do ế: bận phát triển bản thân'], T + 0.3, 7.5);
narrate(['"Đây là Hoàng.', 'Mấy năm liền, người yêu duy nhất của Hoàng là…', '…công việc ổn định."'], T + 1.0, [1.8, 3.0, 2.4]);
A(C.h_hroom, 'nod', { duration: 1.4 }, T + 5.2);
hold(7.8);

// Cảnh 3 — Giới thiệu Vân (0:22–0:42)
mark('c3');
// 3a: back in school
cut(S.school, 640, 380, 1.05);
A(C.v_school, 'walk', { to: 1400, duration: 6.4 });
A(C.b1_school, 'wave', { duration: 1.6 }, T + 1.6); expr(C.b1_school, 'happy', T + 1.4);
A(C.b2_school, 'wave', { duration: 1.6 }, T + 1.6); expr(C.b2_school, 'happy', T + 1.4);
expr(C.b1_school, 'sad', T + 3.6); expr(C.b2_school, 'sad', T + 3.6);
A(C.b1_school, 'turn', { facing: 'right' }, T + 3.6);
const schoolT = T;
inSet(S.school);
// "Hứ!" floats above Vân as she passes the boys (camera is static here, so screen = world).
for (const a of [schoolT + 2.0, schoolT + 3.1]) text(-80 + (1480 / 6.4) * (a + 0.5 - schoolT), S.school.oy + 420, 'Hứ!', 34, '#c94a3a', { depth: 80000, when: [[a, a + 1.0]], outline: '#ffffff', olw: 6 });
cue('a05', schoolT + 2.0);
sub('"Còn đây là Vân. Hồi trẻ… mắt để trên trời."', T + 1.2, 4.6);
hold(6.4);
// 3b: the routine loop, three times, faster each time
const loopSteps = [];
{
  let t = T + 0.3;
  for (const step of [0.75, 0.5, 0.3]) for (let i = 0; i < 3; i++) { loopSteps.push([t, t + step, i]); t += step; }
}
loopSet(S.loop, T, loopSteps);
cut(S.loop);
for (const [a] of loopSteps) cue('s_bubble', a, 0.35);
for (const [a, b, i] of loopSteps) { A(C.loop[i], 'appear', { duration: 0.05 }, a); A(C.loop[i], 'disappear', { duration: 0.05 }, b - 0.05); }
A(C.loop[2], 'sit', { duration: 6 }, T);
hold(5.2);
// 3c: bed, invitations fly in, blanket over the head
cut(S.vbedIcons, 760, 380, 1.1);
for (let i = 0; i < 3; i++) sfx('s_bubble', 0.4 + i * 0.6, 0.5);
sfx('s_pop', 3.6, 0.5);
vanRoom(S.vbedIcons, { blanketWhen: [[0, 9999]], lump: [[T + 3.4, T + 9]] });
A(C.v_icons, 'sit', { duration: 9 });
A(C.v_icons, 'disappear', { duration: 0.2 }, T + 3.2);
{
  inSet(S.vbedIcons);
  const oy = S.vbedIcons.oy;
  const icons = [['SỰ KIỆN', 300, 150, '#f2c94c'], ['CÂU LẠC BỘ', 560, 110, '#a8d8c8'], ['APP HẸN HÒ', 420, 300, '#f7b9c9']];
  icons.forEach(([label, x, y, c], i) => {
    const a = T + 0.4 + i * 0.6;
    rect(x - 100, oy + y - 34, 200, 68, c, { r: 18, ink: true, depth: 80000, when: [[a, T + 9]] });
    text(x, oy + y, label, 24, '#3b3b48', { depth: 80001, when: [[a, T + 9]] });
    bar(x - 90, oy + y - 30, 200, 9, 110, '#e0504a', { depth: 80002, when: [[T + 3.6 + i * 0.25, T + 9]] });
  });
}
nameCard(['VÂN', 'Kế toán · 1m52', 'Lý do ế: hồi trẻ kén, bây giờ… lười'], T + 4.0, 4.8);
sub('"Có tuổi rồi thì mắt để… trên gối."', T + 4.6, 3.6);
hold(8.6);

// ---------------- Hồi 2 — Sáng hôm xem mắt ----------------
// Cảnh 4 — Nhà Hoàng (0:42–0:58)
mark('c4');
cut(S.mirror, 700, 380, 1.05);
{
  const [blue, green, red] = C.mirror;
  inSet(S.mirror);
  const oy = S.mirror.oy;
  const swap = (from, to, at) => { for (const k of ['me', 'ref']) { A(from[k], 'disappear', { duration: 0.15 }, at); A(to[k], 'appear', { duration: 0.15 }, at + 0.15); } };
  expr(blue.me, 'thinking', T + 0.4); expr(blue.ref, 'thinking', T + 0.4);
  A(blue.me, 'shakeHead', { duration: 1.2 }, T + 0.6); A(blue.ref, 'shakeHead', { duration: 1.2 }, T + 0.6);
  text(MIRROR.me, oy + 300, '✗', 60, '#e0504a', { depth: 80000, when: [[T + 1.2, T + 2.0]] });
  swap(blue, green, T + 2.0);
  expr(green.me, 'thinking', T + 2.2); expr(green.ref, 'thinking', T + 2.2);
  A(green.me, 'shakeHead', { duration: 1.2 }, T + 2.5); A(green.ref, 'shakeHead', { duration: 1.2 }, T + 2.5);
  text(MIRROR.me, oy + 300, '✗', 60, '#e0504a', { depth: 80000, when: [[T + 3.0, T + 3.8]] });
  swap(green, red, T + 3.8);
  expr(red.me, 'happy', T + 4.1); expr(red.ref, 'happy', T + 4.1);
  A(red.me, 'nod', { duration: 1.2 }, T + 4.3); A(red.ref, 'nod', { duration: 1.2 }, T + 4.3);
  text(MIRROR.me, oy + 300, '✓', 60, '#4fb286', { depth: 80000, when: [[T + 4.6, T + 5.6]] });
  sfx('s_ting', 4.6, 0.6);
  hold(5.6);
  // Hair, glasses, wink
  cut(S.mirror, 760, 400, 1.7);
  A(red.me, 'gesture', { duration: 1.4 }); A(red.ref, 'gesture', { duration: 1.4 });
  expr(red.me, 'wink', T + 1.4); expr(red.ref, 'wink', T + 1.4);
  for (const [x, y, s] of [[MIRROR.me + 30, 330, 16], [MIRROR.x + 230, 360, 12]]) sparkle(x, oy + y, s, '#ffd35a', { ink: true, depth: 80000, when: [[T + 1.3, T + 3.4]] });
  hold(1.4);
  pop('✦ Lịch sự ✦', 640, 160, 54, '#d9413a', [[T, T + 2.2]]);
  sfx('s_ting', 0, 0.6);
  hold(2.4);
}
// 4b: on the scooter with mom
inSet(S.street);
{
  const oy = S.street.oy, a = T, b = T + 8.2;
  streetScroll(oy, 0, W, oy + 600, a - 1, b + 1);
  scooter(BIKE.x, oy + BIKE.y, 1.3, { depth: BIKE.y + 6 });
  for (let i = 0; i < 6; i++) text(BIKE.x - 160 - i * 60, oy + 360 - (i % 2) * 40, i % 2 ? '♫' : '♪', 40, '#7a5a8a', { depth: 80000, when: cycle(a + 0.3 + i * 0.12, b, 0.5, 2, i % 2) });
  cut(S.street, 640, 400, 1.15);
  sfx('s_scooter', 0, 0.45, { loop: true, len: 7.6 }); sfx('s_birds', 0, 0.3, { loop: true, len: 7.6 });
  A(C.h_street, 'sit', { duration: 8.4 }); A(C.m_street, 'sit', { duration: 8.4 });
  A(C.h_street, 'nod', { duration: 6 }, T + 0.5);
  A(C.m_street, 'nod', { duration: 2 }, T + 3);
  sub('"Sáng hôm ấy, Hoàng tự thấy mình chưa bao giờ bảnh như vậy."', T + 1.0, 5.0);
  hold(7.6);
}

// Cảnh 5 — Nhà Vân, cùng lúc đó (0:58–1:15)
mark('c5');
inSet(S.split);
{
  const oy = S.split.oy, a = T, b = T + 3.6;
  streetScroll(oy, 0, 640, oy + 560, a - 1, b + 1);
  scooter(300, oy + 520, 0.85, { depth: 526 });
  rect(640, oy, 640, H, '#fde9ef');
  bed(740, 1150, oy + 440, 9999, { duvet: false, lump: [[0, 9999]], lumpX: 960 });
  text(990, oy + 330, 'z z z', 40, '#9b7bc4');
  rect(636, oy, 8, H, '#3b3b48');
  text(320, oy + 60, 'Hoàng', 30, '#3f6296', { outline: '#ffffff' });
  text(960, oy + 60, 'Vân', 30, '#d9608a', { outline: '#ffffff' });
  cut(S.split);
  sfx('s_scooter', 0, 0.3, { loop: true, len: 3.4 }); sfx('s_snore', 0.3, 0.6, { loop: true, len: 3.1 });
  A(C.h_split, 'sit', { duration: 4 }); A(C.m_split, 'sit', { duration: 4 });
  hold(3.4);
}
// 5b: Vân's room; three wake-up calls
vanRoom(S.vroom, { lump: [[T, T + 4.6]], blanketWhen: [[0, 9999]] });
cut(S.vroom, 640, 380, 1.0);
A(C.mv_vroom, 'appear', { duration: 0.3 }); A(C.mv_vroom, 'walk', { to: 620, duration: 1.0 }, T + 0.3);
hold(1.3);
say(C.mv_vroom, 'Vân ơi, dậy đi con!', 1.7, { gesture: true }); hold(1.8);
inSet(S.vroom);
cue('a04');
text(990, S.vroom.oy + 360, 'ừm…', 30, '#7a5a8a', { depth: 80000, when: [[T, T + 1.0]] }); hold(1.0);
expr(C.mv_vroom, 'angry');
say(C.mv_vroom, 'VÂN! Dậy!', 1.4, { gesture: true }); hold(1.4);
text(990, S.vroom.oy + 360, '(trở mình)', 26, '#7a5a8a', { depth: 80000, when: [[T, T + 1.0]] }); hold(1.0);
// Third time: mom puffs up to twice the size, smoke on the head, the frame shakes
A(C.mv_vroom, 'disappear', { duration: 0.05 }); A(C.mvBig_vroom, 'appear', { duration: 0.1 });
A(C.mvBig_vroom, 'tremble', { duration: 1.8 });
{
  const oy = S.vroom.oy, [j0, j1] = jitter(T, T + 1.8, 0.06);
  for (const [i, w] of [[0, j0], [1, j1]]) pop('DẬY NGAY!!!', 760 + i * 14, 200 + i * 8, 96, '#e0504a', w, { olw: 12 });
  cue('m03', T, 1); cue('s_rumble', T, 0.6);
  for (let i = 0; i < 4; i++) cloud(260 + i * 60, oy + 40 + (i % 2) * 30, 0.5, '#9a9aa6', { depth: 80000, when: [[T, T + 1.9]] });
}
hold(1.9);
// Vân pops up like a spring
A(C.mvBig_vroom, 'disappear', { duration: 0.05 }); A(C.mv_vroom, 'appear', { duration: 0.05 });
A(C.v_vroom, 'appear', { duration: 0.05 }); A(C.v_vroom, 'jump', { duration: 0.6 }, T + 0.05); expr(C.v_vroom, 'surprised');
sfx('s_boing', 0.05, 0.6);
A(C.v_vroom, 'startle', { duration: 0.6 }, T + 0.05);
expr(C.mv_vroom, 'neutral', T);
hold(0.8);
A(C.v_vroom, 'disappear', { duration: 0.05 });
// 5c: fast-forward x4 at the vanity
{
  const t0 = T, steps = ['rửa mặt', 'kẻ mắt', 'đánh son', 'đeo kính'];
  A(C.v2_vroom, 'appear', { duration: 0.05 });
  cut(S.vroom, 520, 380, 1.25);
  pop('▶▶ x4', 1080, 80, 44, '#3b3b48', [[t0, t0 + 3.6]], { olw: 6 });
  cue('s_ff', t0, 0.5);
  steps.forEach((s, i) => {
    const a = t0 + 0.2 + i * 0.6;
    A(C.v2_vroom, 'move', { to: { x: 380 + (i % 2) * 60 }, duration: 0.25, easing: 'linear' }, a);
    A(C.v2_vroom, 'tremble', { duration: 0.5 }, a);
    pop(s, 300 + (i % 2) * 240, 180 + i * 50, 34, '#d9608a', [[a, a + 0.6]]);
  });
  A(C.v2_vroom, 'disappear', { duration: 0.05 }, t0 + 2.6); A(C.v3_vroom, 'appear', { duration: 0.05 }, t0 + 2.6);
  A(C.v3_vroom, 'run', { to: 100, duration: 0.8 }, t0 + 2.8);
  pop('(còn một chiếc giày chưa xỏ!)', 640, 560, 30, '#3b3b48', [[t0 + 2.8, t0 + 4.4]], { olw: 5 });
  sub('"Còn Vân… thì phải được mẹ hỗ trợ khởi động."', t0 + 0.4, 4.0);
  A(C.mv_vroom, 'shakeHead', { duration: 1.4 }, t0 + 3.2);
  hold(4.6);
}

// ---------------- Hồi 3 — Ở quán cà phê ----------------
// Café furniture (two tables), built now that the cast is placed.
inSet(S.cafe);
cafeTable(CAFE.table, S.cafe.oy + CAFE.y, 1.15, CAFE.y + 20, { cups: true });
cafeTable(CAFE.momTable, S.cafe.oy + 600, 0.9, 520);
cafeChair(CAFE.h - 10, S.cafe.oy + CAFE.y, 1.15, 1, CAFE.y - 80);
cafeChair(CAFE.v + 10, S.cafe.oy + CAFE.y, 1.15, -1, CAFE.y - 80);
// Cảnh 6 — Hai bà mẹ (1:15–1:22)
mark('c6');
sfx('s_cafe', 0, 0.2, { loop: true, len: 8 });
cut(S.cafe);
A(C.mh_cafe, 'walk', { to: 560, duration: 2.2 }); A(C.h_cafe, 'walk', { to: CAFE.h, duration: 2.2 });
A(C.mv_cafe, 'walk', { to: 720, duration: 2.2 }); A(C.v_cafe, 'walk', { to: CAFE.v, duration: 2.2 });
hold(2.2);
// First time they meet: a polite bow each, then introductions.
expr(C.mh_cafe, 'happy'); expr(C.mv_cafe, 'happy');
A(C.mh_cafe, 'nod', { duration: 1.2 }); A(C.mv_cafe, 'nod', { duration: 1.2 });
hold(1.0);
say(C.mh_cafe, 'Dạ chào chị! Lần đầu gặp chị, hân hạnh quá!', 2.2, { gesture: true });
hold(2.2);
A(C.mv_cafe, 'say', { text: 'Dạ, chào chị! Hân hạnh!', duration: 1.6 });
hold(1.8);
// Off to the next table together, already chatting
A(C.mh_cafe, 'walk', { to: 1040, duration: 2.0 }); A(C.mv_cafe, 'walk', { to: 1180, duration: 2.0 });
A(C.mv_cafe, 'say', { text: 'blah blah ♥', duration: 1.6 }, T + 0.4);
hold(2.2);
A(C.mh_cafe, 'turn', { facing: 'left' });
expr(C.h_cafe, 'neutral'); expr(C.v_cafe, 'neutral');
hold(0.4);

// Cảnh 7 — Khoảnh khắc "WOW" (1:22–1:34)
mark('c7');
inSet(S.wowH);
{
  const oy = S.wowH.oy, t0 = T;
  cut(S.wowH, 640, 360, 1);
  musicBed('m_love', 0.22); sfx('s_ting', 0.6, 0.5); sfx('s_ting', 2.0, 0.8);
  for (let i = 0; i < 14; i++) heart(80 + ((i * 263) % 1120), oy + 60 + ((i * 151) % 600), 14 + (i % 3) * 6, '#ff7aa2', { when: [[t0, t0 + 6.5]] });
  for (let i = 0; i < 10; i++) ellipse(100 + ((i * 331) % 1100), oy + 80 + ((i * 97) % 560), 10, 6, '#ffffff', { opacity: 0.9, when: cycle(t0, t0 + 6.5, 0.4, 2, i % 2) });
  // Glasses glint, then heart eyes over the lenses
  sparkle(760, oy + 500, 50, '#ffffff', { ink: true, depth: 90000, when: [[t0 + 0.6, t0 + 1.4]] });
  for (const dx of [12, 108]) heart(640 + dx, oy + 552, 40, '#e0304a', { depth: 90000, when: [[t0 + 1.4, t0 + 6.2]] });
  burst(640, oy + 120, 120, '#fff176', { depth: 89999, when: [[t0 + 2.0, t0 + 4.8]] });
  text(640, oy + 132, 'WOW', 110, '#e0304a', { depth: 90000, when: [[t0 + 2.0, t0 + 4.8]], outline: '#ffffff', olw: 12 });
  text(1080, oy + 220, 'ting~', 40, '#9b6bd6', { depth: 90000, when: [[t0 + 2.1, t0 + 3.4]], outline: '#ffffff' });
  A(C.h_wow, 'tremble', { duration: 4 }, t0 + 1.4);
  hold(5.6);
}
// Vân, the way Hoàng sees her
inSet(S.wowV);
{
  const oy = S.wowV.oy, t0 = T;
  cut(S.wowV);
  circle(640, oy + 340, 330, '#fff6c9', { opacity: 0.55 });
  circle(640, oy + 340, 250, '#ffffff', { opacity: 0.45 });
  for (let i = 0; i < 12; i++) sparkle(640 + Math.sin(i * 0.52) * 400, oy + 340 - Math.cos(i * 0.52) * 300, 14 + (i % 3) * 6, '#ffd35a', { ink: true, when: cycle(t0, t0 + 4, 0.35, 2, i % 2) });
  for (let i = 0; i < 10; i++) ellipse(120 + ((i * 211) % 1040), oy + 60 + ((i * 173) % 600), 12, 7, '#ff9fbf', { when: [[t0, t0 + 4]] });
  for (const dx of [-120, 110]) ellipse(640 + dx, oy + 470, 34, 18, '#ff8fab', { opacity: 0.6, depth: 90000, when: [[t0, t0 + 4]] });
  A(C.v_wow, 'nod', { duration: 2.4 }, t0 + 0.6);
  hold(4.0);
}
// Pop! back to normal
cut(S.cafe, 640, 420, 1.6);
inSet(S.cafe);
pop('BỤP!', 640, 140, 72, '#3b3b48', [[T, T + 0.9]], { olw: 8 });
musicBed('m_main', 0.16); sfx('s_pop', 0, 0.8);
A(C.h_cafe, 'startle', { duration: 0.7 }); expr(C.h_cafe, 'surprised', T, 0.8);
A(C.h_cafe, 'gesture', { duration: 1.2 }, T + 0.8);
hold(2.2);
// Vân's side: she clocks the dyed blond hair and is not impressed.
cut(S.cafe, 440, 450, 2.6);
expr(C.h_cafe, 'happy');
pop('▼', 615, 235, 56, '#e0504a', [[T + 0.2, T + 1.8]], { olw: 6 });
pop('TÓC VÀNG HOE?!', 640, 150, 56, '#e0504a', [[T + 0.2, T + 1.8]], { olw: 8 });
sfx('s_bubble', 0.2, 0.6);
hold(1.8);
cut(S.cafe, 850, 470, 2.0);
expr(C.v_cafe, 'thinking');
A(C.v_cafe, 'shakeHead', { duration: 1.4 }, T + 0.3);
say(C.v_cafe, '(Nhuộm vàng chóe… trẻ trâu dữ vậy trời?)', 2.8);
hold(3.0);
expr(C.v_cafe, 'neutral');

// Cảnh 8 — Câu hỏi "chết người" (1:34–1:50)
mark('c8');
sfx('s_cafe', 0, 0.2, { loop: true, len: 3 });
cut(S.cafe, 640, 420, 1.45);
expr(C.h_cafe, 'happy');
say(C.h_cafe, 'Dạ… chị làm ở đâu ạ?', 2.6, { gesture: true }); hold(2.8);
// Freeze, then the "CHỊ???" close-up
inSet(S.chi);
{
  const oy = S.chi.oy, t0 = T;
  rect(0, oy, W, H, '#2a2333');
  for (let i = 0; i < 18; i++) bar(640, oy + 360, 900, 30, i * 20, '#3b2f48');
  text(640, oy + 170, 'CHỊ???', 170, '#e0504a', { when: [[t0 + 0.3, t0 + 5.2]], outline: '#ffffff', olw: 12 });
  cut(S.chi);
  musicBed(null); sfx('s_scratch', 0, 0.7);
  A(C.v_chi, 'tremble', { duration: 1.4 }, t0 + 0.3);
  text(1250, oy + 680, '(Vân hơn Hoàng đúng 1 tuổi)', 24, '#ffffff', { align: 'right', when: [[t0 + 1.4, t0 + 5.2]] });
  hold(5.2);
}
cut(S.cafe, 820, 380, 1.15);
musicBed('m_main', 0.16); sfx('s_cafe', 0, 0.2, { loop: true, len: 6 });
expr(C.mh_cafe, 'happy');
say(C.mh_cafe, 'Gọi tên cho thoải mái đi con!', 2.6, { gesture: true });
A(C.mh_cafe, 'turn', { facing: 'left' });
expr(C.h_cafe, 'scared', T + 0.2);
expr(C.v_cafe, 'angry', T);
hold(2.8);
cut(S.cafe, 640, 420, 1.45);
A(C.h_cafe, 'nod', { duration: 1.4 });
pop('hì hì…', 470, 200, 34, '#3f6296', [[T, T + 1.6]]);
expr(C.v_cafe, 'sad', T + 1.0);
hold(2.6);

// Cảnh 9 — Làm quen (1:50–2:02)
mark('c9');
sfx('s_cafe', 0, 0.2, { loop: true, len: 10 });
cut(S.cafe, 640, 420, 1.3);
const SEAT_Y = S.cafe.oy + CAFE.y - 70;
A(C.h_cafe, 'move', { to: { x: CAFE.h - 10, y: SEAT_Y }, duration: 0.4 });
A(C.v_cafe, 'move', { to: { x: CAFE.v + 10, y: SEAT_Y }, duration: 0.4 });
const sitFrom = T + 0.3;
expr(C.v_cafe, 'neutral', T + 0.4);
hold(0.8);
{
  const oy = S.cafe.oy, when = [[T, T + 9.5]];
  inSet(S.cafe);
  calc(CAFE.v - 40, oy + 330, 1.1, { depth: 80000, when });
  book(CAFE.v + 50, oy + 330, 1.1, { depth: 80000, when });
  laptopIcon(CAFE.h - 10, oy + 300, 1.2, { depth: 80000, when });
}
hold(0.8);
say(C.h_cafe, 'Vân làm ở khu nào?', 2.0, { gesture: true }); hold(2.2);
say(C.v_cafe, 'Quận 2.', 1.4); hold(1.6);
expr(C.h_cafe, 'surprised', T, 1.0);
say(C.h_cafe, 'Ơ, gần nhà em lắm, đi tầm 10 phút là tới!', 3.0, { gesture: true }); hold(3.2);
// Map pop-up
sfx('s_bubble', 0.1, 0.6);
showCard(card((x, y) => {
  rect(x, y, W, H, '#e9f3e1');
  for (let i = 0; i < 8; i++) rect(x + i * 170, y, 18, H, '#ffffff');
  for (let i = 0; i < 5; i++) rect(x, y + 60 + i * 150, W, 18, '#ffffff');
  rect(x + 900, y + 80, 260, 160, '#bfe3ff', { r: 30 });
  text(x + 1030, y + 160, 'sông Sài Gòn', 22, '#5a8ab0');
  poly([[x + 420, y + 420], [x + 560, y + 360], [x + 700, y + 380], [x + 820, y + 320], [x + 820, y + 334], [x + 700, y + 394], [x + 560, y + 374], [x + 420, y + 434]], '#f2994a', { ink: true });
  circle(x + 420, y + 427, 26, '#3f6296', { ink: true });
  circle(x + 820, y + 327, 26, '#e894ac', { ink: true });
  text(x + 420, y + 490, 'nhà Hoàng', 26, '#3f6296');
  text(x + 820, y + 270, 'cty Vân · Q.2', 26, '#c0607a');
  rect(x + 560, y + 230, 140, 70, '#ffffff', { r: 16, ink: true });
  text(x + 630, y + 266, "10'", 44, '#e0504a');
}), 2.6);

// Cảnh 10 — Trong đầu Vân (2:02–2:20)
mark('c10');
inSet(S.hot);
{
  // Flashback: Vân on her small red scooter, stuck in a rush-hour jam under a blazing sun.
  const oy = S.hot.oy, t0 = T, dur = 7;
  rect(0, oy, W, H, '#ffb24a');
  rect(0, oy + 180, W, 260, '#ffc768');
  // Blazing sun: glow rings, pulsing rays, hot core
  const sx = 1100, sy = oy + 130;
  for (const [r, op] of [[230, 0.18], [170, 0.28], [125, 0.4]]) circle(sx, sy, r, '#fff1a0', { opacity: op });
  for (let k = 0; k < 2; k++) burst(sx, sy, 150, k ? '#ffd23f' : '#ffe066', { when: cycle(t0, t0 + dur, 0.18, 2, k) });
  circle(sx, sy, 84, '#fff7c2', { ink: true });
  circle(sx - 20, sy - 20, 30, '#ffffff', { opacity: 0.6 });
  // Shophouses with signs and power lines
  const shops = ['#e9a37a', '#f6d58a', '#a8d8c8', '#f7b9c9', '#c9b8e8', '#e9a37a', '#9fd0e8'];
  shops.forEach((c, i) => {
    const x = i * 190 - 30, h = 170 + ((i * 53) % 70);
    rect(x, oy + 440 - h, 180, h, c, { ink: true });
    rect(x + 20, oy + 440 - h + 20, 140, 30, ['#d9413a', '#3f6296', '#3f9a52'][i % 3], { r: 4, ink: true });
    for (let r = 0; r < 2; r++) rect(x + 30 + r * 70, oy + 440 - h + 70, 50, 40, '#ffffff', { r: 3, opacity: 0.8 });
  });
  for (const y of [oy + 210, oy + 226]) bar(0, y, 1300, 2.5, 90, '#3b3b48');
  // Heat shimmer over the road
  for (let i = 0; i < 8; i++) for (let k = 0; k < 2; k++) {
    const x = 60 + i * 160 + k * 20, y = oy + 300 + (i % 3) * 40;
    poly([[x, y], [x + 20, y - 8], [x + 40, y], [x + 60, y - 8], [x + 60, y - 4], [x + 40, y + 4], [x + 20, y - 4], [x, y + 4]], '#ffffff', { opacity: 0.45, when: cycle(t0, t0 + dur, 0.25, 2, k) });
  }
  rect(0, oy + 440, W, 280, '#8f97a3');
  for (let i = 0; i < 8; i++) rect(40 + i * 170, oy + 600, 80, 8, '#ffffff', { opacity: 0.7 });
  // Traffic: three rows of riders on scooters, packed tight. Vân in the middle row.
  const ROWS = [
    { y: 470, s: 0.9, xs: [-20, 100, 220, 340, 460, 580, 700, 820, 940, 1060, 1180, 1300] },
    { y: 565, s: 1.05, xs: [40, 200, 360, 920, 1080, 1240] },
    { y: 680, s: 1.3, xs: [60, 270, 1010, 1220] },
  ];
  const looks = [
    { hair: 'short', hat: 'cap', colors: { shirt: '#4a7bd0', hat: '#e0504a' } },
    { hair: 'bun', colors: { shirt: '#f2994a', hair: '#3b2a20' } },
    { hair: 'spiky', hat: 'cap', colors: { shirt: '#5aa64a', hat: '#2f3b52' } },
    { hair: 'long', colors: { shirt: '#9b6bd6' } },
    { hair: 'buzz', hat: 'cap', colors: { shirt: '#6b7a8f', hat: '#f2c94c' } },
    { hair: 'side', colors: { shirt: '#e86fa0' } },
  ];
  const moods = ['angry', 'sad', 'scared', 'angry', 'fierce', 'sad'];
  const bikeCols = ['#4a7bd0', '#3b3b48', '#ffffff', '#5aa64a', '#f2c94c', '#9aa3b0'];
  let n = 0;
  for (const row of ROWS) for (const x of row.xs) {
    const look = looks[n % looks.length];
    scooter(x, oy + row.y, row.s * 0.82, { depth: row.y + 6, color: bikeCols[n % bikeCols.length] });
    const id = castIn(S.hot, 'boy1', { idSuffix: `r${n}`, x: x + 4 * row.s, y: row.y, scale: row.s, facing: 'right', build: n % 3 ? 'regular' : 'round', outfit: 'plain', expression: moods[n % moods.length], ...look, colors: { skin: ['#f2c9a0', '#e9b98f', '#f3cdb0'][n % 3], hair: '#1f1a17', pants: '#2f3b52', ...look.colors } });
    A(id, 'sit', { duration: dur });
    if (n % 2) A(id, 'tremble', { duration: dur - 0.5 }, t0 + (n % 4) * 0.2);
    n++;
  }
  // Vân on her small red scooter
  scooter(640, oy + 565, 0.8, { depth: 571, color: '#d9413a' });
  A(C.v_hot, 'sit', { duration: dur }); A(C.v_hot, 'tremble', { duration: dur - 0.4 });
  for (let i = 0; i < 6; i++) ellipse(590 + (i % 3) * 46, oy + 360 + Math.floor(i / 3) * 34, 6, 10, '#6fc3ff', { ink: true, depth: 90000, when: cycle(t0, t0 + dur, 0.3, 2, i % 2) });
  // Honks
  for (const [a, x, y, t] of [[0.6, 230, 330, 'BÍP BÍP!'], [1.6, 1010, 420, 'TIN TIN!'], [3.0, 380, 300, 'BÍÍÍP!'], [4.4, 860, 330, 'BÍP!']]) {
    text(x, oy + y, t, 34, '#e0504a', { depth: 90000, when: [[t0 + a, t0 + a + 0.9]], outline: '#ffffff', olw: 6 });
  }
  rect(80, oy + 100, 260, 110, '#ffffff', { r: 16, ink: true, depth: 6001 });
  text(210, oy + 155, '40+ phút', 44, '#e0504a', { depth: 6002 });
  // Calendar flip -> 10 NĂM, over the sky
  const cw = [[t0 + 3.0, t0 + dur]];
  rect(490, oy + 150, 300, 200, '#ffffff', { r: 10, ink: true, depth: 90001, when: cw });
  rect(490, oy + 150, 300, 56, '#c23b3b', { r: 10, depth: 90002, when: cw });
  for (const [i, m] of ['T2', 'T3', 'T4', 'T5'].entries()) text(640, oy + 280, m, 64, '#3b3b48', { depth: 90002, when: [[t0 + 3.0 + i * 0.25, t0 + 3.25 + i * 0.25]] });
  text(640, oy + 280, '10 NĂM', 64, '#c23b3b', { depth: 90002, when: [[t0 + 4.0, t0 + dur]] });
  thoughtFrame(oy, [[t0, t0 + dur]]);
  rect(520, oy + 84, 240, 48, '#ffffff', { r: 20, ink: true, depth: 6001, when: [[t0, t0 + dur]] });
  text(640, oy + 108, 'HỒI TƯỞNG', 28, '#8a5a1e', { depth: 6002, when: [[t0, t0 + dur]] });
  cut(S.hot);
  sfx('s_traffic', 0, 0.55, { loop: true, len: dur }); sfx('s_scooter', 0, 0.3, { loop: true, len: dur });
  pan(S.hot, 640, 420, 1.2, dur, 'linear');
  hold(dur);
}
inSet(S.cool);
{
  const oy = S.cool.oy, t0 = T;
  rect(0, oy, W, H, '#bfe8ff');
  rect(0, oy + 560, W, 160, '#a7b4c2');
  for (let i = 0; i < 8; i++) rect(40 + i * 170, oy + 630, 80, 8, '#ffffff');
  for (const x of [120, 400, 900, 1180]) tree(x, oy + 560, 1.1, '#7cc47a');
  for (let i = 0; i < 4; i++) text(300 + i * 160, oy + 130 + (i % 2) * 40, 'v', 40, '#3b3b48', { when: cycle(t0, t0 + 5, 0.4, 2, i % 2) });
  rect(80, oy + 100, 260, 110, '#ffffff', { r: 16, ink: true });
  text(210, oy + 155, '10 phút', 44, '#2e9e5b');
  text(1000, oy + 260, '♪ chíp chíp', 36, '#4a7bd0', { when: cycle(t0, t0 + 5, 0.6, 2, 0) });
  thoughtFrame(oy, [[t0, t0 + 5]]);
  rect(500, oy + 84, 280, 48, '#ffffff', { r: 20, ink: true, depth: 6001, when: [[t0, t0 + 5]] });
  text(640, oy + 108, 'TƯỞNG TƯỢNG', 28, '#2f5d9e', { depth: 6002, when: [[t0, t0 + 5]] });
  cut(S.cool);
  sfx('s_birds', 0, 0.45, { loop: true, len: 5 });
  A(C.v_cool, 'sit', { duration: 5 }); A(C.v_cool, 'nod', { duration: 3 }, T + 0.6);
  hold(5.0);
}
cut(S.cafe, 820, 420, 1.6);
sfx('s_cafe', 0, 0.2, { loop: true, len: 6.4 });
expr(C.v_cafe, 'happy');
A(C.v_cafe, 'tremble', { duration: 2.4 });
pop('(tủm tỉm)', 820, 180, 32, '#c0607a', [[T + 0.4, T + 2.8]]);
narrate(['"Lúc đó Vân chưa chắc về Hoàng.', 'Nhưng Vân rất chắc về… quãng đường đi làm."'], T + 0.6, [2.4, 3.0]);
hold(6.4);

// Cảnh 11 — Chia tay (2:20–2:30)
mark('c11');
sfx('s_cafe', 0, 0.2, { loop: true, len: 8.2 }); sfx('s_bubble', 0.4, 0.5);
const sitTo = T;
cut(S.cafe);
A(C.h_cafe, 'gesture', { duration: 1.6 }, T + 0.2); A(C.v_cafe, 'gesture', { duration: 1.6 }, T + 0.2);
{
  const oy = S.cafe.oy, w = [[T + 0.4, T + 2.4]];
  inSet(S.cafe);
  phone(CAFE.h + 70, oy + 420, 40, 70, { depth: 80000, when: w });
  phone(CAFE.v - 110, oy + 470, 40, 70, { depth: 80000, when: w });
  text(640, oy + 380, '⇄', 50, '#4fb286', { depth: 80000, when: w, outline: '#ffffff' });
}
expr(C.mh_cafe, 'happy', T + 1.0); expr(C.mv_cafe, 'happy', T + 1.0);
A(C.mh_cafe, 'nod', { duration: 1.2 }, T + 0.6); A(C.mv_cafe, 'nod', { duration: 1.2 }, T + 0.6);
A(C.mh_cafe, 'move', { to: { x: 1080 }, duration: 0.25 }, T + 2.0); A(C.mv_cafe, 'move', { to: { x: 1140 }, duration: 0.25 }, T + 2.0);
A(C.mh_cafe, 'cheer', { duration: 0.8 }, T + 2.0); A(C.mv_cafe, 'cheer', { duration: 0.8 }, T + 2.0);
pop('CHÁT!', 1110, 340, 44, '#f2994a', [[T + 2.2, T + 3.2]]);
sfx('s_clap', 2.2, 0.8);
hold(3.4);
A(C.h_cafe, 'move', { to: { y: S.cafe.oy + CAFE.y }, duration: 0.3 }, T - 0.4); A(C.v_cafe, 'move', { to: { y: S.cafe.oy + CAFE.y }, duration: 0.3 }, T - 0.4);
A(C.h_cafe, 'wave', { duration: 1.6 }); A(C.v_cafe, 'wave', { duration: 1.6 });
A(C.mh_cafe, 'wave', { duration: 1.6 }); A(C.mv_cafe, 'wave', { duration: 1.6 });
hold(1.8);
A(C.h_cafe, 'walk', { to: -200, duration: 2.6 }); A(C.mh_cafe, 'walk', { to: -320, duration: 3.4 });
A(C.v_cafe, 'walk', { to: 1450, duration: 2.6 }); A(C.mv_cafe, 'walk', { to: 1500, duration: 2.6 });
expr(C.h_cafe, 'happy');
pop('♪ ♫', 280, 300, 40, '#7a5a8a', [[T + 0.6, T + 2.6]]);
hold(3.0);
// Seated span at the café table: the scene 9 sit until the goodbyes
A(C.h_cafe, 'sit', { duration: r2(sitTo - sitFrom) }, sitFrom);
A(C.v_cafe, 'sit', { duration: r2(sitTo - sitFrom) }, sitFrom);
A(C.mh_cafe, 'sit', { duration: r2(sitTo + 2.0 - (sitFrom - 6)) }, sitFrom - 6);
A(C.mv_cafe, 'sit', { duration: r2(sitTo + 2.0 - (sitFrom - 6)) }, sitFrom - 6);

// ---------------- Hồi 4 — Chuyện tin nhắn ----------------
// Cảnh 12 — Chờ đợi (2:30–2:45)
mark('c12');
// Cảnh 12a — Giấc mơ trưa: back home at noon, Hoàng dozes off at his desk and dreams the two of them fall in love.
mark('c12a');
{
  // Noon nap at the desk (the room's clock flicker and cups ended long ago).
  cut(S.hroom, 560, 400, 1.3);
  A(C.h_hroom, 'sit', { duration: 12 });
  expr(C.h_hroom, 'happy');
  pop('12:00 · giờ ngủ trưa', 1040, 80, 32, '#3f6296', [[T, T + 2.6]], { olw: 6 });
  sfx('s_snore', 0.3, 0.6, { loop: true, len: 2.5 });
  for (let i = 0; i < 3; i++) pop('Z', 640 + i * 34, 250 - i * 34, 30 + i * 10, '#7a5a8a', cycle(T + 0.3 + i * 0.3, T + 2.8, 0.45, 2, 0), { olw: 5 });
  sub('"Trưa hôm đó, Hoàng ngủ gật trên bàn…"', T + 0.4, 2.4);
  hold(2.8);
  // The dream
  const S_DREAM = newSet('dream');
  const oy = S_DREAM.oy, t0 = T, dur = 6.4;
  rect(0, oy, W, H, '#f6dcf4');
  rect(0, oy + 470, W, 250, '#f9c7df');
  for (let i = 0; i < 7; i++) cloud(90 + i * 190, oy + 120 + (i % 2) * 60, 0.9, '#ffffff', { opacity: 0.85 });
  for (let i = 0; i < 16; i++) heart(60 + ((i * 197) % 1160), oy + 80 + ((i * 113) % 380), 10 + (i % 3) * 5, '#ff8fb1', { when: cycle(t0, t0 + dur, 0.5, 2, i % 2) });
  for (let i = 0; i < 10; i++) sparkle(100 + ((i * 271) % 1080), oy + 60 + ((i * 89) % 420), 10, '#fff4a8', { ink: true, when: cycle(t0, t0 + dur, 0.35, 2, (i + 1) % 2) });
  // A big heart rises behind them when they meet
  heart(640, oy + 300, 150, '#ff6f9a', { when: [[t0 + 2.4, t0 + dur]] });
  heart(640, oy + 300, 110, '#ffa3c0', { when: [[t0 + 2.4, t0 + dur]] });
  thoughtFrame(oy, [[t0, t0 + dur]]);
  rect(500, oy + 84, 280, 48, '#ffffff', { r: 20, ink: true, depth: 6001, when: [[t0, t0 + dur]] });
  text(640, oy + 108, 'GIẤC MƠ TRƯA', 28, '#c0607a', { depth: 6002, when: [[t0, t0 + dur]] });
  const hD = castIn(S_DREAM, 'hoang', { x: 120, y: 620, scale: HS, facing: 'right', expression: 'happy' });
  const vD = castIn(S_DREAM, 'van', { x: 1160, y: 620, scale: VS, facing: 'left', expression: 'happy' });
  cut(S_DREAM);
  musicBed('m_love', 0.22); sfx('s_dream', 0, 0.7);
  A(hD, 'walk', { to: 560, duration: 2.2 }); A(vD, 'walk', { to: 700, duration: 2.2 });
  A(vD, 'cheer', { duration: 1.2 }, T + 2.3); A(hD, 'jump', { duration: 0.9 }, T + 2.3);
  pop('♥', 630, 330, 70, '#e0304a', [[T + 2.6, T + 4.0]], { olw: 6 });
  // Then they stroll off together, side by side
  A(vD, 'turn', { facing: 'right' }, T + 3.8);
  A(hD, 'walk', { to: 1500, duration: 2.8 }, T + 4.0); A(vD, 'walk', { to: 1620, duration: 2.8 }, T + 4.0);
  sub('"…và mơ thấy hai đứa sẽ yêu nhau."', T + 0.6, 3.6);
  hold(dur);
  // Waking up with a silly grin
  cut(S.hroom, 560, 400, 1.3);
  A(C.h_hroom, 'startle', { duration: 0.6 });
  pop('!', 640, 220, 70, '#e0504a', [[T, T + 0.8]], { olw: 6 });
  musicBed('m_main', 0.16); sfx('s_pop', 0, 0.6);
  A(C.h_hroom, 'tremble', { duration: 1.2 }, T + 0.8);
  pop('hì hì…', 640, 230, 34, '#c0607a', [[T + 0.9, T + 2.2]]);
  hold(2.3);
}
inSet(S.wait);
{
  const oy = S.wait.oy, t0 = T, dur = 15;
  rect(0, oy, 640, H, '#e7edf6'); rect(0, oy + 560, 640, 160, '#b8c4d6');
  rect(640, oy, 640, H, '#fde9ef'); rect(640, oy + 560, 640, 160, '#e9c7a5');
  rect(380, oy + 440, 240, 16, '#c9a77c', { ink: true, depth: 570 });
  rect(420, oy + 360, 120, 80, '#2a2f3a', { r: 6, ink: true, depth: 570 });
  codeLines(426, oy + 366, 108, 68, { depth: 571 });
  bed(780, 1130, oy + 490, 545);
  rect(636, oy, 8, H, '#3b3b48');
  // Clock in the middle: 13h -> 19h (the noon nap came first)
  const hours = [13, 14, 15, 16, 17, 18, 19];
  hours.forEach((h, i) => {
    const a = t0 + (i * dur) / hours.length, b = i === hours.length - 1 ? t0 + dur + 0.2 : t0 + ((i + 1) * dur) / hours.length;
    clockFace(640, oy + 110, 70, h, 0, { when: [[a, b]], depth: 80000, hand: '#e0504a' });
    text(640, oy + 215, `${h}:00`, 34, '#3b3b48', { when: [[a, b]], depth: 80000, outline: '#ffffff' });
  });
  // Hoàng: types, deletes, puts the phone down
  phone(338, oy + 452, 30, 52, { depth: 80000, when: [[t0 + 0.4, t0 + 7.4]] });
  cut(S.wait);
  musicBed(null); sfx('s_tick', 0, 0.5, { loop: true, len: dur });
  cue('s_typing', t0 + 0.4, 0.4, { loop: true, len: 1.6 }); cue('s_typing', t0 + 3.0, 0.4, { loop: true, len: 1.6 });
  A(C.h_wait, 'sit', { duration: dur + 1 }); A(C.v_wait, 'sit', { duration: dur + 1 });
  say(C.h_wait, 'Chào Vân…', 1.4, {}); actions[actions.length - 1].at = r2(t0 + 0.6);
  text(160, oy + 260, '⌫ xóa', 26, '#e0504a', { depth: 80000, when: [[t0 + 2.1, t0 + 2.9]] });
  say(C.h_wait, 'Chào Vân, mình là…', 1.4, { at: t0 + 3.0 });
  text(160, oy + 260, '⌫ xóa', 26, '#e0504a', { depth: 80000, when: [[t0 + 4.5, t0 + 5.3]] });
  say(C.h_wait, '(Mới gặp xong nhắn liền… sợ làm phiền. Để tối.)', 3.2, { at: t0 + 5.4 });
  A(C.h_wait, 'expression', { value: 'thinking' }, t0 + 5.4);
  A(C.h_wait, 'expression', { value: 'fierce' }, t0 + 8.8);
  A(C.h_wait, 'tremble', { duration: 5.4 }, t0 + 9.0);
  // Vân: 13h fine, 15h frown, 18h hair on end + smoke
  phone(938, oy + 436, 30, 52, { depth: 80000, when: [[t0, t0 + dur]] });
  A(C.v_wait, 'expression', { value: 'neutral' }, t0);
  A(C.v_wait, 'expression', { value: 'thinking' }, t0 + 6.6);
  A(C.v_wait, 'expression', { value: 'angry' }, t0 + 11.6);
  A(C.v_wait, 'tremble', { duration: 3.2 }, t0 + 11.6);
  for (let i = 0; i < 3; i++) cloud(960 + i * 50, oy + 300 - (i % 2) * 20, 0.45, '#9a9aa6', { depth: 80000, when: [[t0 + 11.8, t0 + dur]] });
  for (const k of [0, 1]) A(C.v_wait, 'turn', { facing: k ? 'left' : 'right' }, t0 + 3 + k * 0.4);
  hold(dur);
}

// Cảnh 13 — 7 giờ tối (2:45–2:55)
mark('c13');
musicBed('m_main', 0.14); sfx('s_notify', 0.1, 0.8);
showCard(card((x, y) => {
  rect(x, y, W, H, '#2b2440');
  phone(x + 470, y + 40, 340, 640, { screen: '#3a4470' });
  text(x + 640, y + 150, '19:00', 72, '#ffffff');
  rect(x + 500, y + 260, 280, 110, '#ffffff', { r: 18, ink: true });
  text(x + 640, y + 292, 'Hoàng', 24, '#3f6296');
  text(x + 640, y + 334, '"Chào Vân, Hoàng đây…"', 22, '#3b3b48');
  for (const dx of [-250, 250]) text(x + 640 + dx, y + 320, dx < 0 ? '((' : '))', 60, '#f2c94c');
}), 2.4);
vanRoom(S.vbedNight, { dark: true, blanketWhen: [[0, 9999]] });
cut(S.vbedNight, 760, 380, 1.15);
A(C.v_night, 'sit', { duration: 9 });
say(C.v_night, 'Giờ này mới nhắn hả?', 2.2); hold(2.4);
A(C.v_night, 'turn', { facing: 'right' }); expr(C.v_night, 'angry');
A(C.v_night, 'shakeHead', { duration: 1.0 });
pop('BƠ.', 640, 200, 140, '#3b3b48', [[T + 0.6, T + 3.4]], { olw: 12 });
sfx('s_pop', 0.6, 0.7);
hold(3.6);

// Cảnh 14 — Hôm sau, nhà Hoàng (2:55–3:05)
mark('c14');
cut(S.hhome);
pop('Hôm sau', 120, 60, 32, '#3b3b48', [[T, T + 2]]);
A(C.mh_hhome, 'sit', { duration: 10 }); A(C.bh_hhome, 'sit', { duration: 10 });
say(C.mh_hhome, 'Sao rồi con?', 1.6, { gesture: true }); hold(1.8);
A(C.h_hhome, 'shakeHead', { duration: 1.4 });
say(C.h_hhome, 'Con nhắn rồi mà không thấy trả lời.', 2.6); hold(2.8);
expr(C.mh_hhome, 'fierce');
say(C.mh_hhome, 'Để mẹ gọi chú thím!', 1.4, { gesture: true }); hold(1.6);
// The call goes to chú thím, and chú thím pass it on to Vân's house
sfx('s_ring', 0.2, 0.7, { loop: true, len: 1.8 }); sfx('s_ring', 2.3, 0.7, { loop: true, len: 1.8 });
showCard(card((x, y) => {
  rect(x, y, W, H, '#fbf1e1');
  for (const [hx, c, label] of [[170, '#7fa6c9', 'nhà Hoàng'], [640, '#f2c94c', 'nhà chú thím'], [1110, '#c9a0d8', 'nhà Vân']]) {
    poly([[x + hx - 110, y + 400], [x + hx, y + 300], [x + hx + 110, y + 400]], '#c94a3a', { ink: true });
    rect(x + hx - 90, y + 400, 180, 150, c, { ink: true });
    rect(x + hx - 25, y + 470, 50, 80, '#8a5a3a', { ink: true });
    text(x + hx, y + 600, label, 30, '#3b3b48');
  }
  const t0 = T;
  for (let i = 0; i < 6; i++) circle(x + 290 + i * 45, y + 380 + Math.sin(i * 1.1) * 22, 7, '#3b3b48', { when: [[t0 + i * 0.2, 9999]] });
  for (let i = 0; i < 6; i++) circle(x + 760 + i * 45, y + 380 + Math.sin(i * 1.1) * 22, 7, '#3b3b48', { when: [[t0 + 2.1 + i * 0.2, 9999]] });
  phone(x + 600, y + 120, 80, 140, { screen: '#bde7c6' });
  text(x + 400, y + 300, 'reng reng!', 34, '#e0504a', { outline: '#ffffff', when: [[t0, t0 + 2]] });
  text(x + 870, y + 300, 'reng reng!', 34, '#e0504a', { outline: '#ffffff', when: [[t0 + 2.1, 9999]] });
}), 4.4);

// Cảnh 15 — Nhà Vân (3:05–3:15)
mark('c15');
cut(S.vhome);
A(C.mv_vhome, 'nod', { duration: 2.4 });
inSet(S.vhome); phone(418, S.vhome.oy + 420, 26, 46, { depth: 80000, when: [[T, T + 4.0]] });
say(C.mv_vhome, 'Ừ… ừ… để tui nói nó!', 2.4); hold(2.4);
A(C.mv_vhome, 'turn', { facing: 'right' }); expr(C.mv_vhome, 'fierce');
cut(S.vhome, 380, 360, 1.8);
{
  inSet(S.vhome);
  pop('— — —', 380, 250, 40, '#e0504a', [[T + 0.3, T + 1.6]]);
}
hold(1.6);
cut(S.vhome, 900, 420, 1.6);
expr(C.v_vhome, 'scared'); A(C.v_vhome, 'startle', { duration: 0.6 }); A(C.v_vhome, 'tremble', { duration: 1.4 }, T + 0.6);
hold(1.8);
sfx('s_typing', 0.2, 0.5, { loop: true, len: 1.5 }); sfx('s_ting', 2.2, 0.6);
showCard(card((x, y) => {
  rect(x, y, W, H, '#fde9ef');
  phone(x + 470, y + 40, 340, 640);
  rect(x + 510, y + 120, 260, 60, '#e6eaf0', { r: 16 });
  text(x + 640, y + 150, 'Chào Vân, Hoàng đây…', 18, '#3b3b48');
  rect(x + 520, y + 400, 250, 110, '#7fc8ff', { r: 18, ink: true });
  text(x + 645, y + 435, 'Xin lỗi nha, hôm qua', 18, '#ffffff');
  text(x + 645, y + 460, 'Vân không check', 18, '#ffffff');
  text(x + 645, y + 485, 'điện thoại ^^"', 18, '#ffffff');
  text(x + 1080, y + 650, '(xạo đấy)', 30, '#c0607a');
}), 3.2);

// Cảnh 16 — Kết (3:15–3:25)
mark('c16');
musicBed('m_love', 0.2);
{
  const msgs = [['L', 'Hôm nay Vân làm gì?'], ['R', 'Làm sổ sách nè'], ['L', 'Vất vả ghê :D'], ['R', 'Ừa hehe'], ['L', 'Vân thích ăn gì?'], ['R', 'Pizza!!'], ['L', 'Cuối tuần này đi ăn đồ Ý nha?'], ['R', 'Ừ.']];
  let t = T + 0.2;
  const c = card((x, y) => {
    rect(x, y, W, H, '#f4f7fb');
    text(x + 640, y + 40, 'Vân ♥ Hoàng', 30, '#c0607a');
    msgs.forEach(([side, m], i) => {
      const a = t; t += i < 5 ? 0.8 - i * 0.1 : 1.0;
      cue('s_bubble', a, 0.5);
      const left = side === 'L', bw = 30 + m.length * 13, bx = left ? x + 80 : x + W - 80 - bw, by = y + 80 + i * 74;
      rect(bx, by, bw, 56, left ? '#dfe7f5' : '#ffd3e2', { r: 20, ink: true, when: [[a, 9999]] });
      text(bx + bw / 2, by + 28, m, 24, '#3b3b48', { when: [[a, 9999]] });
      if (i < 4) heart(left ? bx + bw + 24 : bx - 24, by + 28, 12, '#f2a0b8', { when: [[a + 0.2, 9999]] });
    });
  });
  showCard(c, t - T + 1.6);
}
// Final: the first date, at an Italian restaurant
cut(S.end, 640, 500, 2.0);
A(C.h_end, 'appear', { duration: 0.4 }); A(C.v_end, 'appear', { duration: 0.4 });
A(C.h_end, 'sit', { duration: 12 }); A(C.v_end, 'sit', { duration: 12 });
pan(S.end, 640, 440, 1.4, 3.0);
A(C.h_end, 'gesture', { duration: 2 }, T + 0.6); A(C.v_end, 'nod', { duration: 2 }, T + 1.2);
hold(3.2);
CAM = { x: 640, y: S.end.oy + 440, z: 1.4 };
screenRect(150, 100, 980, 100, '#ffffff', [[T, T + 6]], { r: 30, ink: true, opacity: 0.92 });
pop('Và thế là… buổi hẹn hò đầu tiên bắt đầu.', 640, 150, 44, '#e0645a', [[T, T + 6]], { olw: 8 });
cue('n14', T + 0.1); stretch += Math.max(0, clip('n14') + 0.4 - 3.0);
hold(3.0);
pop('Còn tiếp…', 1090, 640, 36, '#3b3b48', [[T, T + 3]], { olw: 6 });
hold(3.0);
const TOTAL = r2(T);
musicBed(null, 0, TOTAL + 0.3);

// Stable sort by start time.
const sorted = actions.map((a, i) => [a, i]).sort((p, q) => p[0].at - q[0].at || p[1] - q[1]).map((p) => p[0]);
for (const a of sorted) for (const k of Object.keys(a)) if (a[k] === undefined) delete a[k];

const j = (v) => JSON.stringify(v);
const lines = [
  '# "Chuyện tình Hoàng & Vân", Tập 1: Mẹ dắt đi xem mắt; generated by tap-1.gen.mjs from the Claude Docs script',
  '# (one set per location, stacked vertically; the camera cuts between sets; graphic cards on the last row).',
  `video: ${j({ width: W, height: H, fps: 30, style: 'peg', duration: r2(TOTAL + 0.3), background: '#000000' })}`,
  'ground: null',
  'backdrop:',
  ...backdrop.map((b) => `  - ${j(b)}`),
  'characters:',
  ...characters.map((c) => `  - ${j(c)}`),
  'actions:',
  ...sorted.map((a) => `  - ${j(a)}`),
];
writeFileSync(OUT, lines.join('\n') + '\n');
// Audio cue sheet for the mixer (mix.mjs).
writeFileSync(OUT.replace(/\.ya?ml$/, '.cues.json'), JSON.stringify({ duration: r2(TOTAL + 0.3), cues: cues.sort((a, b) => a.at - b.at) }, null, 1) + '\n');
const missing = Object.values(VOICE).filter((k) => !voiced.has(k));
if (missing.length) console.log('voice lines never placed: ' + missing.join(', '));
console.log(MARKS.join('  '));
console.log(`wrote ${OUT}: ${backdrop.length} shapes, ${characters.length} characters, ${sorted.length} actions, ${TOTAL}s`);

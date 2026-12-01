// Usage: node examples/dung-nhu-hieu-om.gen.mjs examples/dung-nhu-hieu-om.yaml
// Generator for "Đừng như Hiếu Ốm". Each location is a "set" stacked vertically in the world
// (y offset = index * GAP) with its own copies of the cast; the camera cuts between sets.
// Intertitles (V.O, clocks, calendar, polaroids, end cards) live on one horizontal card row.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const OUT = process.argv[2] ?? 'dung-nhu-hieu-om.yaml';
const W = 1280, H = 720, GAP = 1000, CARD_STEP = 1400;

const backdrop = [];
let CUR = 0; // y offset of the set being built (depths are set-relative)
const characters = [];
const actions = [];
const r2 = (n) => Math.round(n * 100) / 100;

// ---------- shape helpers (absolute coords) ----------
const rect = (x, y, w, h, fill, o = {}) =>
  backdrop.push({ type: 'rect', x, y, w, h, r: o.r ?? 0, fill, ...(o.ink ? {} : { stroke: o.stroke ?? fill, lineWidth: o.lw ?? 0.5 }), ...(o.depth !== undefined ? { depth: o.depth + CUR } : {}), ...(o.opacity !== undefined ? { opacity: o.opacity } : {}) });
const poly = (points, fill, o = {}) =>
  backdrop.push({ type: 'polygon', points: points.map(([a, b]) => [r2(a), r2(b)]), fill, ...(o.ink ? {} : { stroke: o.stroke ?? fill, lineWidth: o.lw ?? 0.5 }), ...(o.depth !== undefined ? { depth: o.depth + CUR } : {}), ...(o.opacity !== undefined ? { opacity: o.opacity } : {}) });
const circle = (x, y, r, fill, o = {}) =>
  backdrop.push({ type: 'circle', x, y, r, fill, ...(o.ink ? {} : { stroke: o.stroke ?? fill, lineWidth: o.lw ?? 0.5 }), ...(o.depth !== undefined ? { depth: o.depth + CUR } : {}) });
const ellipse = (x, y, rx, ry, fill, o = {}) =>
  backdrop.push({ type: 'ellipse', x, y, rx, ry, fill, ...(o.ink ? {} : { stroke: o.stroke ?? fill, lineWidth: o.lw ?? 0.5 }), ...(o.depth !== undefined ? { depth: o.depth + CUR } : {}) });
const text = (x, y, t, size, fill, o = {}) =>
  backdrop.push({ type: 'text', x, y, text: t, size, fill, align: o.align ?? 'center', ...(o.depth !== undefined ? { depth: o.depth + CUR } : {}) });
const cloud = (x, y, size, fill) => backdrop.push({ type: 'cloud', x, y, size, fill });
const tree = (x, y, size, fill) => backdrop.push({ type: 'tree', x, y, size, fill });

// A thin bar from (x,y) at angle deg (0 = up, clockwise), used for clock hands and rain.
const bar = (x, y, len, w, deg, fill, o = {}) => {
  const a = (deg * Math.PI) / 180, dx = Math.sin(a), dy = -Math.cos(a), nx = -dy * (w / 2), ny = dx * (w / 2);
  poly([[x + nx, y + ny], [x + dx * len + nx, y + dy * len + ny], [x + dx * len - nx, y + dy * len - ny], [x - nx, y - ny]], fill, o);
};
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const confetti = (x0, y0, w, h, n) => {
  const cols = ['#e0504a', '#f2c94c', '#4fb286', '#4a7bd0', '#9b6bd6', '#f2994a'];
  for (let i = 0; i < n; i++) {
    const x = x0 + rnd() * w, y = y0 + rnd() * h;
    bar(x, y, 10 + rnd() * 8, 6, rnd() * 180, cols[i % cols.length]);
  }
};
const upArrow = (x, y, s, fill) =>
  poly([[x, y - 40 * s], [x + 30 * s, y - 6 * s], [x + 12 * s, y - 6 * s], [x + 12 * s, y + 34 * s], [x - 12 * s, y + 34 * s], [x - 12 * s, y - 6 * s], [x - 30 * s, y - 6 * s]], fill, { ink: true });
const rainCloud = (x, y) => {
  cloud(x, y, 1.15, '#5d6470');
  for (let i = 0; i < 9; i++) bar(x - 70 + i * 18, y + 48 + (i % 3) * 14, 26, 3, 200, '#7fa6c9');
  for (let i = 0; i < 8; i++) bar(x - 60 + i * 18, y + 100 + (i % 2) * 16, 22, 3, 200, '#7fa6c9');
};
const clockFace = (cx, cy, r, h, m, o = {}) => {
  circle(cx, cy, r, o.face ?? '#ffffff', { ink: true });
  for (let i = 0; i < 12; i++) bar(cx + Math.sin((i * Math.PI) / 6) * r * 0.82, cy - Math.cos((i * Math.PI) / 6) * r * 0.82, r * 0.1, r * 0.04, i * 30, '#262626');
  bar(cx, cy, r * 0.5, r * 0.09, ((h % 12) + m / 60) * 30, '#262626');
  bar(cx, cy, r * 0.75, r * 0.06, m * 6, o.hand ?? '#262626');
  circle(cx, cy, r * 0.07, '#e0504a');
};

// ---------- screen contents ----------
const screen = (x, y, w, h, kind, o = {}) => {
  if (kind === 'movie') {
    rect(x, y, w, h, '#8fd3ff');
    poly([[x, y + h], [x, y + h * 0.6], [x + w * 0.25, y + h * 0.35], [x + w * 0.5, y + h * 0.65], [x + w * 0.7, y + h * 0.4], [x + w, y + h * 0.7], [x + w, y + h]], '#4f9a4a');
    const sx = x + w * 0.68, sy = y + h * 0.42, R = Math.min(w, h) * 0.28;
    const pts = [];
    for (let i = 0; i < 16; i++) { const a = (i * Math.PI) / 8, rr = i % 2 ? R * 0.5 : R; pts.push([sx + Math.sin(a) * rr, sy - Math.cos(a) * rr]); }
    poly(pts, '#ffb02e');
    if (R > 30) text(sx, sy + 6, 'BOOM!', Math.round(R * 0.45), '#c23b3b');
    if (o.clock) { rect(x + w - 92, y + 8, 84, 30, '#1e2430', { r: 6 }); text(x + w - 50, y + 26, o.clock, 20, '#ffffff'); }
  } else if (kind === 'code' || kind === 'done') {
    rect(x, y, w, h, '#1e2430');
    const cols = ['#c678dd', '#61afef', '#98c379', '#e5c07b', '#e06c75'];
    const step = h < 120 ? 9 : 22, lh = h < 120 ? 4 : 9;
    for (let i = 0; i < Math.floor(h / step) - 1; i++) rect(x + 6 + (i % 4) * (w / 30), y + 6 + i * step, w * (0.25 + ((i * 37) % 50) / 100), lh, cols[i % cols.length], { r: 2 });
    if (kind === 'done') {
      rect(x + w * 0.12, y + h * 0.3, w * 0.76, h * 0.4, '#2e9e5b', { r: 14, ink: true });
      text(x + w / 2, y + h / 2 + 10, 'DONE ✓', Math.round(h * 0.16), '#ffffff');
    }
  } else rect(x, y, w, h, '#14161a');
};

// ---------- cast ----------
const BASE = {
  // The owner's cast: hieu_om / leader_cu / sep from examples/new-characters.yaml,
  // hieu (Hiếu Mập) / tai from examples/team.yaml. Only the script's props are added
  // (Hiếu Ốm's headphones, Hiếu Mập's boba, the leader's laptop).
  ho: { species: 'mouse', build: 'tall', hair: 'bald', outfit: 'hoodie', headphones: true,
        colors: { skin: '#aeaab0', shirt: '#4a7bd0', pants: '#2f3b52', hat: '#e0504a' } },
  hm: { species: 'mouse', build: 'chubby', hair: 'bald', glasses: 'oval', outfit: 'suit', holding: 'boba',
        colors: { skin: '#aeaab0', shirt: '#2f3a4a', pants: '#1f2630' } },
  tai: { species: 'cat', build: 'slim', hair: 'bald', outfit: 'hoodie',
         colors: { skin: '#fff3e3', shirt: '#9c6b45', pants: '#4a3a2c', accent: '#f2a54a' } },
  ld: { species: 'snake', build: 'slim', hair: 'bald', outfit: 'jacket', holding: 'laptop',
        colors: { skin: '#7fb35a', accent: '#4d7a35', shirt: '#6b5b8a', pants: '#3a3150', prop: '#ffffff' } },
  sep: { species: 'tiger', build: 'round', hair: 'bald', outfit: 'suit', expression: 'fierce',
         colors: { skin: '#f08a2c', shirt: '#23262d', pants: '#15171c' } },
  npc1: { build: 'regular', hair: 'bun', outfit: 'dress', colors: { skin: '#f5d0b0', hair: '#5a3825', shirt: '#e86fa0', pants: '#7a3355' } },
  npc2: { build: 'round', hair: 'buzz', outfit: 'jacket', colors: { skin: '#d9a47c', hair: '#1f1a17', shirt: '#4a7bd0', pants: '#2b2f3a' } },
};
const greyOf = (hex) => {
  const n = parseInt(hex.slice(1), 16), l = Math.round(0.3 * (n >> 16) + 0.59 * ((n >> 8) & 255) + 0.11 * (n & 255));
  return '#' + [l, l, l].map((v) => v.toString(16).padStart(2, '0')).join('');
};
const sets = {};
let setCount = 0;
const newSet = (name) => { const oy = setCount++ * GAP; CUR = oy; return (sets[name] = { name, oy }); };
const castIn = (set, base, o = {}) => {
  const b = BASE[base];
  const id = `${base}_${set.name}`;
  let colors = { ...b.colors, ...(o.colors ?? {}) };
  if (o.tone === 'grey') colors = Object.fromEntries(Object.entries({ skin: '#f2c9a0', shoes: '#222222', hat: '#7b4fd6', accent: '#f2a54a', prop: '#42b883', hair: '#3b2a20', shirt: '#4a7bd0', pants: '#2f3b52', ...colors }).map(([k, v]) => [k, greyOf(v)]));
  if (o.tone === 'silhouette') colors = Object.fromEntries(['skin', 'hair', 'shirt', 'pants', 'shoes', 'hat', 'accent', 'prop'].map((k) => [k, '#2b2b33']));
  const { colors: _c, tone: _t, ...rest } = o;
  characters.push({ id, ...b, ...rest, y: set.oy + (o.y ?? 600), colors });
  return id;
};

// ---------- set builders ----------
const hallway = (set, o) => {
  const oy = set.oy, grey = o.grey, g = (c) => (grey ? greyOf(c) : c);
  rect(0, oy, W, H, g('#e9e1f2'));
  rect(0, oy + 610, W, 110, g('#c9b8a6'));
  rect(0, oy + 596, W, 14, g('#b39e88'));
  for (let i = 0; i < 4; i++) rect(0, oy + 640 + i * 24, W, 2, g('#b8a692'));
  // Boss door: an open, dark doorway with a frame and a sign.
  rect(548, oy + 250, 184, 360, g('#8a6a4a'), { ink: true });
  rect(566, oy + 268, 148, 342, g('#3b3030'));
  rect(570, oy + 200, 140, 38, g('#ffffff'), { r: 6, ink: true });
  text(640, oy + 225, 'PHÒNG GIÁM ĐỐC', 16, g('#2f3b52'));
  // Bench and a plant on the left, a window on the right.
  rect(70, oy + 520, 200, 20, g('#9c7046'), { ink: true });
  rect(86, oy + 540, 12, 60, g('#9c7046'));
  rect(242, oy + 540, 12, 60, g('#9c7046'));
  tree(1180, oy + 600, 0.75, g('#6fb35f'));
  poly([[1160, oy + 598], [1200, oy + 598], [1195, oy + 636], [1165, oy + 636]], g('#c8643b'), { ink: true });
  rect(880, oy + 90, 220, 150, g('#cfe9f7'), { r: 6, ink: true });
  rect(986, oy + 90, 8, 150, g('#ffffff'));
  rect(330, oy + 120, 140, 90, g('#fffdf5'), { r: 4, ink: true });
  text(400, oy + 160, 'Review lương', 16, g('#c23b3b'));
  text(400, oy + 186, 'Q3 · 9:00', 14, g('#4a5668'));
  if (o.confetti) confetti(560, oy + 620, 600, 90, 50);
  if (o.arrows) { upArrow(820, oy + 330, 1.1, '#4fb286'); upArrow(1010, oy + 300, 1.3, '#4fb286'); upArrow(1150, oy + 360, 0.9, '#4fb286'); confetti(760, oy + 70, 480, 220, 40); }
  if (o.cloud) rainCloud(900, oy + 270);
};

// Office: one long joined desk, four seats facing the camera (seat x below).
const SEATS = { ld: 250, tai: 500, hm: 780, ho: 1030 };
const office = (set, o) => {
  const oy = set.oy, p = o.palette;
  rect(0, oy, W, H, p.wall);
  rect(0, oy + 360, W, 360, p.floor);
  rect(0, oy + 344, W, 16, p.trim);
  // Windows
  for (const wx of [70, 990]) {
    rect(wx, oy + 60, 220, 170, p.window, { r: 6, ink: true });
    for (let i = 0; i < 4; i++) rect(wx + 14 + i * 52, oy + 140 - (i % 2) * 30, 40, 90 + (i % 2) * 30, p.city);
    rect(wx + 106, oy + 60, 8, 170, '#ffffff');
  }
  if (o.moon) circle(1180, oy + 100, 18, '#fff4c2');
  // Board
  rect(430, oy + 70, 420, 130, '#ffffff', { r: 6, ink: true });
  text(640, oy + 120, 'SPRINT 12 · 12 task', 26, '#2f5d9e');
  for (let i = 0; i < 6; i++) rect(470 + i * 60, oy + 150, 44, 30, ['#f2994a', '#4fb286', '#9b6bd6', '#e0504a', '#ffe27a', '#ffb3c7'][i], { r: 3 });
  // Chair backs
  for (const sx of Object.values(SEATS)) rect(sx - 36, oy + 330, 72, 110, p.chair, { r: 12, ink: true });
  // Desk (depth 470: in front of people seated at feet 467)
  const d = 470;
  rect(160, oy + 600, 14, 110, '#7a5634', { depth: d, ink: true });
  rect(1106, oy + 600, 14, 110, '#7a5634', { depth: d, ink: true });
  poly([[190, oy + 445], [1090, oy + 445], [1130, oy + 540], [150, oy + 540]], p.desk, { depth: d, ink: true });
  poly([[150, oy + 540], [1130, oy + 540], [1130, oy + 604], [150, oy + 604]], p.deskFront, { depth: d, ink: true });
  for (const [k, sx] of Object.entries(SEATS)) {
    rect(sx - 34, oy + 452, 68, 40, '#3a4352', { r: 4, depth: d, ink: true });
    if (o.plates) {
      rect(sx - 112, oy + 550, 224, 46, '#fffdf5', { r: 6, depth: d, ink: true });
      text(sx, oy + 570, o.plates[k][0], 17, '#c23b3b', { depth: d });
      text(sx, oy + 589, o.plates[k][1], 11, '#4a5668', { depth: d });
    }
  }
  rect(630, oy + 500, 16, 20, '#e0504a', { r: 3, depth: d, ink: true });
  if (o.tumbleweed) {
    circle(880, oy + 668, 34, '#b08a52', { ink: true, depth: 900 });
    for (let i = 0; i < 4; i++) bar(880, oy + 668, 30, 3, i * 45, '#7a5a2e', { depth: 900 });
    text(980, oy + 640, '...', 40, '#ffffff', { depth: 900 });
  }
  if (o.dim) rect(0, oy, W, H, '#1d2a4a', { opacity: o.dim, depth: 5000 });
};
const PAL = {
  warm: { wall: '#f4ecdc', floor: '#dcc3a0', trim: '#e6d8bd', window: '#cfe9f7', city: '#a9c6dc', chair: '#6b7a8f', desk: '#ecd7b6', deskFront: '#c9a77c' },
  evening: { wall: '#e8d6c0', floor: '#c7ab88', trim: '#d6c2a4', window: '#f4a261', city: '#7b5a7a', chair: '#5d6a7e', desk: '#dcc3a0', deskFront: '#b48f63' },
  cold: { wall: '#d9e2ec', floor: '#aebccb', trim: '#c4d1de', window: '#9fb4c8', city: '#7d93aa', chair: '#56637a', desk: '#c8d3de', deskFront: '#93a3b5' },
};

// Hiếu Ốm's desk, over the shoulder, at twice the office scale (office: people 1.3, monitor 68x40;
// here: Hiếu Ốm 2.6, monitor 140x84), so the monitor is about the size of his head, as at the team desk.
// He sits with his back to us (x 430, feet 700); the desk and the aisle are behind him.
const HO_DESK = { x: 430, y: 700, scale: 2.6 };
const hoDesk = (set, o) => {
  const oy = set.oy, cold = o.cold;
  rect(0, oy, W, H, cold ? '#d3dde8' : '#f4ecdc');
  rect(0, oy + 330, W, 70, cold ? '#b9c7d6' : '#e6d8bd');
  rect(0, oy + 400, W, 320, cold ? '#a3b3c4' : '#dcc3a0');
  rect(80, oy + 70, 260, 160, cold ? '#9fb4c8' : '#cfe9f7', { r: 6, ink: true });
  rect(206, oy + 70, 8, 160, '#ffffff');
  rect(860, oy + 90, 240, 130, '#ffffff', { r: 6, ink: true });
  text(980, oy + 140, 'SPRINT 12', 24, '#2f5d9e');
  for (let i = 0; i < 4; i++) rect(880 + i * 52, oy + 168, 40, 30, ['#f2994a', '#4fb286', '#9b6bd6', '#e0504a'][i], { r: 3 });
  // Desk (depth 600): behind Hiếu Ốm, in front of the aisle walkers (feet 520).
  const d = 600;
  rect(320, oy + 576, 16, 124, '#7a5634', { depth: d, ink: true });
  rect(1010, oy + 576, 16, 124, '#7a5634', { depth: d, ink: true });
  rect(290, oy + 556, 760, 22, cold ? '#c8d3de' : '#ecd7b6', { depth: d, ink: true });
  // Monitor: 140x84 with its stand, a little right of his head so the screen shows past it.
  const mx = 520, my = 440, mw = 140, mh = 84;
  rect(mx + mw / 2 - 8, oy + my + mh, 16, 556 - my - mh, '#3a4352', { depth: d, ink: true });
  rect(mx + mw / 2 - 30, oy + 550, 60, 8, '#3a4352', { depth: d, ink: true, r: 3 });
  rect(mx, oy + my, mw, mh, '#2a2f3a', { r: 6, depth: d, ink: true });
  const inner = [mx + 7, oy + my + 7, mw - 14, mh - 14];
  depthScreen(...inner, o.screen, d);
  // Alt+Tab overlay: the code screen drawn over the movie only inside its "when" windows (set by the timeline).
  if (o.overlay) { const from = backdrop.length; depthScreen(...inner, o.overlay, d + 1); set.overlay = backdrop.slice(from); for (const sh of set.overlay) sh.when = []; }
  rect(540, oy + 544, 110, 10, '#e6e6e1', { r: 3, depth: d + 2, ink: true });
  if (o.screen === 'movie') {
    poly([[700, oy + 516], [736, oy + 516], [731, oy + 556], [705, oy + 556]], '#ffffff', { depth: d + 2, ink: true });
    for (let i = 0; i < 3; i++) poly([[705 + i * 11, oy + 516], [711 + i * 11, oy + 516], [709 + i * 10, oy + 556], [706 + i * 10, oy + 556]], '#e0504a', { depth: d + 2 });
    for (let i = 0; i < 5; i++) circle(703 + i * 7, oy + 513 - (i % 2) * 3, 5, '#fff3c4', { depth: d + 2, ink: true });
  }
  if (o.headphonesOnDesk) {
    const hx = 820, hy = oy + 552;
    poly([[hx - 28, hy - 4], [hx - 16, hy - 22], [hx + 16, hy - 22], [hx + 28, hy - 4], [hx + 21, hy - 4], [hx + 12, hy - 16], [hx - 12, hy - 16], [hx - 21, hy - 4]], '#e0504a', { depth: d + 2, ink: true });
    ellipse(hx - 24, hy - 2, 8, 7, '#e0504a', { depth: d + 2, ink: true });
    ellipse(hx + 24, hy - 2, 8, 7, '#e0504a', { depth: d + 2, ink: true });
  }
};
// Screens drawn as depth props so they stay in front of the aisle walkers.
const depthScreen = (x, y, w, h, kind, d) => {
  const start = backdrop.length;
  screen(x, y, w, h, kind, { clock: kind === 'movie' && w > 200 ? '11:00' : undefined });
  for (let i = start; i < backdrop.length; i++) backdrop[i].depth = d + CUR;
};

const bossRoom = (set, o = {}) => {
  const oy = set.oy;
  rect(0, oy, W, H, '#efe7da');
  rect(0, oy + 600, W, 120, '#a88a6a');
  rect(0, oy + 586, W, 14, '#8e7254');
  rect(150, oy + 250, 170, 350, '#8a6a4a', { ink: true });
  rect(166, oy + 266, 138, 334, '#3b3030');
  // Bookshelf, certificate, plant
  rect(430, oy + 120, 200, 260, '#7a5634', { ink: true });
  for (let s = 0; s < 3; s++) {
    rect(440, oy + 200 + s * 80, 180, 8, '#5b3f24');
    for (let b = 0; b < 7; b++) rect(446 + b * 24, oy + 140 + s * 80, 18, 58, ['#c23b3b', '#2f5d9e', '#4fb286', '#f2c94c', '#9b6bd6', '#e6e6e1', '#f2994a'][(b + s) % 7], { r: 2 });
  }
  rect(980, oy + 90, 170, 110, '#fffdf5', { r: 4, ink: true });
  text(1065, oy + 140, 'CEO', 24, '#c28a1e');
  text(1065, oy + 172, 'Im lặng là vàng', 14, '#4a5668');
  tree(700, oy + 590, 0.8, '#6fb35f');
  // Desk in front of the boss (seated at feet 520)
  const d = 530;
  poly([[730, oy + 470], [1180, oy + 470], [1210, oy + 540], [700, oy + 540]], '#5b3f24', { depth: d, ink: true });
  rect(700, oy + 540, 510, 90, '#4a321c', { depth: d, ink: true });
  rect(790, oy + 480, 70, 44, '#1d1d22', { r: 4, depth: d, ink: true });
  rect(1040, oy + 488, 90, 40, '#ffffff', { r: 2, depth: d, ink: true });
  rect(1052, oy + 496, 60, 4, '#c9ccd2', { depth: d });
  rect(1052, oy + 506, 50, 4, '#c9ccd2', { depth: d });
  if (o.glass) {
    rect(0, oy, W, H, '#e7eef3', { opacity: 0.72, depth: 5000 });
    for (let i = 0; i < 6; i++) rect(0, oy + 60 + i * 110, W, 3, '#ffffff', { opacity: 0.8, depth: 5001 });
    rect(560, oy + 40, 160, 44, '#ffffff', { r: 6, depth: 5002, ink: true });
    text(640, oy + 68, 'ĐANG REVIEW', 16, '#c23b3b', { depth: 5002 });
  }
};

const faceoff = (set) => {
  const oy = set.oy;
  poly([[0, oy], [700, oy], [580, oy + 120], [690, oy + 240], [560, oy + 360], [680, oy + 480], [560, oy + 600], [660, oy + 720], [0, oy + 720]], '#d9412f');
  poly([[700, oy], [W, oy], [W, oy + 720], [660, oy + 720], [560, oy + 600], [680, oy + 480], [560, oy + 360], [690, oy + 240], [580, oy + 120]], '#2f6fd9');
  for (let i = 0; i < 6; i++) {
    poly([[80 + i * 90, oy + 720], [120 + i * 90, oy + 560 - (i % 2) * 80], [160 + i * 90, oy + 720]], '#f2994a');
    poly([[760 + i * 90, oy + 720], [800 + i * 90, oy + 560 - ((i + 1) % 2) * 80], [840 + i * 90, oy + 720]], '#6fb3ff');
  }
};

const teaShop = (set) => {
  const oy = set.oy;
  rect(0, oy, W, H, '#6b4a3a');
  rect(0, oy + 560, W, 160, '#4a3226');
  rect(120, oy + 80, 420, 260, '#1f2a4a', { r: 8, ink: true });
  for (let i = 0; i < 12; i++) circle(150 + i * 33, oy + 120 + (i % 3) * 22, 5, ['#ffd36b', '#ff8fa3', '#8fd3ff'][i % 3]);
  rect(326, oy + 80, 8, 260, '#d8c3a5');
  rect(760, oy + 90, 380, 120, '#f6e7c8', { r: 8, ink: true });
  text(950, oy + 140, 'TRÀ SỮA', 34, '#8b4a2b');
  text(950, oy + 180, 'full topping · 35k', 18, '#6b4a3a');
  for (const lx of [430, 850]) {
    rect(lx - 2, oy, 4, 90, '#262626');
    poly([[lx - 34, oy + 90], [lx + 34, oy + 90], [lx + 48, oy + 122], [lx - 48, oy + 122]], '#ffd36b', { ink: true });
    circle(lx, oy + 150, 90, '#ffd36b', { opacity: undefined });
    backdrop[backdrop.length - 1].opacity = 0.12;
  }
  const d = 610;
  ellipse(640, oy + 545, 200, 30, '#c98b5a', { depth: d, ink: true });
  rect(628, oy + 570, 24, 110, '#7a5634', { depth: d, ink: true });
  ellipse(640, oy + 686, 70, 12, '#7a5634', { depth: d, ink: true });
};

// Split screen for shot 2.7
const splitSet = (set) => {
  const oy = set.oy;
  rect(0, oy, 640, H, '#2a2f3a');
  screen(60, oy + 120, 520, 360, 'done');
  rect(640, oy, 640, H, '#e8d6c0');
  rect(640, oy + 560, 640, 160, '#c7ab88');
  clockFace(960, oy + 110, 60, 19, 30);
  rect(636, oy, 8, H, '#262626');
  rect(0, oy + 620, W, 100, '#000000', { opacity: 0.7 });
  text(640, oy + 672, 'Task vẫn xong. Nhưng cái giá… là thời gian của cả team.', 28, '#ffffff');
};

// ---------- card row ----------
let cardRowY = 0, cardIndex = 0;
const cardRow = () => { cardRowY = setCount++ * GAP; CUR = cardRowY; };
const card = (draw) => {
  const x0 = cardIndex++ * CARD_STEP;
  draw(x0, cardRowY);
  return { x: x0 + 640, y: cardRowY + 360 };
};
const voCard = (lines, o = {}) =>
  card((x, y) => {
    rect(x, y, W, H, o.bg ?? '#111318');
    lines.forEach((l, i) => text(x + 640, y + 360 - ((lines.length - 1) * 30) + i * 60, l, o.size ?? 40, o.fg ?? '#ffffff'));
    if (o.tag) text(x + 640, y + 110, o.tag, 22, '#f2c94c');
  });
const clockCard = (h, m, caption, o = {}) =>
  card((x, y) => {
    rect(x, y, W, H, o.bg ?? '#f4ecdc');
    clockFace(x + 640, y + 300, 200, h, m, { hand: o.hand });
    text(x + 640, y + 560, `${h}:${String(m).padStart(2, '0')}`, 56, o.hand ?? '#2f3b52');
    if (caption) { rect(x, y + 620, W, 100, '#000000', { opacity: 0.7 }); text(x + 640, y + 672, caption, 30, '#ffffff'); }
  });

// ======================= BUILD THE SETS =======================
const S = {};
S.hallGrey = newSet('hallGrey'); hallway(S.hallGrey, { grey: true, cloud: true });
S.office = newSet('office');
office(S.office, { palette: PAL.warm, plates: {
  ld: ['LEADER', 'Bận nhất team'], tai: ['TÀI', 'Chăm chỉ, ít nói'],
  hm: ['HIẾU MẬP', 'Vui là chính, làm là chủ yếu'], ho: ['HIẾU ỐM', 'Giỏi nhất team. Và… vấn đề nhất team'] } });
S.evening = newSet('evening'); office(S.evening, { palette: PAL.evening, moon: true });
S.cold = newSet('cold'); office(S.cold, { palette: PAL.cold });
S.coldTw = newSet('coldTw'); office(S.coldTw, { palette: PAL.cold, tumbleweed: true });
S.movie = newSet('movie'); hoDesk(S.movie, { screen: 'movie', overlay: 'code' });
S.code = newSet('code'); hoDesk(S.code, { screen: 'code' });
S.movieCold = newSet('movieCold'); hoDesk(S.movieCold, { screen: 'movie', cold: true });
S.noHp = newSet('noHp'); hoDesk(S.noHp, { screen: 'movie', cold: true, headphonesOnDesk: true });
S.off = newSet('off'); hoDesk(S.off, { screen: 'off', cold: true, headphonesOnDesk: true });
S.split = newSet('split'); splitSet(S.split);
S.faceoff = newSet('faceoff'); faceoff(S.faceoff);
S.hall = newSet('hall'); hallway(S.hall, { arrows: true });
S.boss = newSet('boss'); bossRoom(S.boss);
S.glass = newSet('glass'); bossRoom(S.glass, { glass: true });
S.hallCloud = newSet('hallCloud'); hallway(S.hallCloud, { confetti: true, cloud: true });
S.tea = newSet('tea'); teaShop(S.tea);
cardRow();

// ======================= CAST PER SET =======================
const C = {};
const seat = (set, k, o = {}) => castIn(set, k, { x: SEATS[k], y: 467, scale: 1.3, facing: k === 'ho' ? 'left' : 'right', ...o });
C.hoGrey = castIn(S.hallGrey, 'ho', { x: 640, y: 650, scale: 1.5, visible: false, expression: 'sad', tone: 'grey' });

for (const s of ['office', 'evening', 'cold', 'coldTw']) {
  const set = S[s];
  const bag = s === 'evening' ? { holding: 'bag', colors: { prop: '#e0504a' } } : {};
  C[`ld_${s}`] = seat(set, 'ld', s === 'evening' ? { holding: 'bag' } : {});
  C[`tai_${s}`] = seat(set, 'tai', bag);
  C[`hm_${s}`] = seat(set, 'hm', s === 'evening' ? { holding: 'bag' } : {});
  C[`ho_${s}`] = seat(set, 'ho', s === 'cold' || s === 'coldTw' ? { headphones: s === 'coldTw' } : {});
}
for (const s of ['movie', 'code', 'movieCold', 'noHp', 'off']) {
  const set = S[s];
  C[`ho_${s}`] = castIn(set, 'ho', { ...HO_DESK, facing: 'right', headphones: !['noHp', 'off'].includes(s), expression: s === 'off' ? 'sad' : 'neutral', visible: s !== 'off' });
  const near = s === 'movieCold' || s === 'noHp';
  C[`ld_${s}`] = castIn(set, 'ld', near ? { x: s === 'noHp' ? 150 : -160, y: 700, scale: 2.6, holding: 'none' } : { x: -140, y: 520, scale: 1.7, holding: 'laptop' });
}
C.hm_movie = castIn(S.movie, 'hm', { x: -160, y: 700, scale: 2.6 });
C.ld_noHp_near = null;
for (const k of ['tai', 'hm', 'ld']) C[`${k}_split`] = castIn(S.split, k, { x: { tai: 800, hm: 960, ld: 1120 }[k], y: 640, scale: 1.4, expression: 'sad', facing: 'left', holding: k === 'tai' ? 'none' : k === 'hm' ? 'boba' : 'bag' });
C.ld_face = castIn(S.faceoff, 'ld', { x: 400, y: 700, scale: 2.1, facing: 'right', holding: 'none', expression: 'angry' });
C.ho_face = castIn(S.faceoff, 'ho', { x: 880, y: 700, scale: 2.1, facing: 'left', headphones: false, expression: 'angry' });
// Hallway (queue + leader's march)
C.ld_hall = castIn(S.hall, 'ld', { x: -140, y: 650, scale: 1.5, holding: 'none', expression: 'angry' });
const QUEUE = { npc1: 480, npc2: 390, tai: 300, hm: 210, ho: 110 };
for (const [k, x] of Object.entries(QUEUE)) C[`${k}_hall`] = castIn(S.hall, k, { x, y: 650, scale: 1.4, facing: 'right', visible: false, holding: k === 'hm' ? 'boba' : 'none', headphones: k === 'ho' ? true : undefined });
// Boss room
C.sep_boss = castIn(S.boss, 'sep', { x: 950, y: 520, scale: 1.6, facing: 'left' });
C.ld_boss = castIn(S.boss, 'ld', { x: 235, y: 640, scale: 1.6, holding: 'none', visible: false, expression: 'angry' });
C.ho_boss = castIn(S.boss, 'ho', { x: 560, y: 640, scale: 1.6, headphones: false, visible: false, expression: 'happy' });
C.sep_glass = castIn(S.glass, 'sep', { x: 950, y: 520, scale: 1.6, facing: 'left', tone: 'silhouette' });
C.ho_glass = castIn(S.glass, 'ho', { x: 560, y: 640, scale: 1.6, headphones: false, tone: 'silhouette' });
C.ho_hallCloud = castIn(S.hallCloud, 'ho', { x: 640, y: 650, scale: 1.5, headphones: false, visible: false, expression: 'sad' });
C.tai_tea = castIn(S.tea, 'tai', { x: 450, y: 600, scale: 1.6, facing: 'right', holding: 'boba', expression: 'sad' });
C.hm_tea = castIn(S.tea, 'hm', { x: 830, y: 600, scale: 1.6, facing: 'left', holding: 'boba', expression: 'sad' });
// Hallway extras: neither the hall leader nor anyone else stands in the grey/cloud hallways.

// ======================= TIMELINE =======================
let T = 0;
const A = (char, d, f = {}, at = T) => actions.push({ char, do: d, ...f, at: r2(at) });
const cam = (x, y, zoom, dur = 0.001, easing = 'linear', at = T) => actions.push({ do: 'camera', to: { x: r2(x), y: r2(y), zoom }, duration: dur, easing, at: r2(at) });
// Keep the frame inside the set so neighbouring sets and the black gap never show.
const fit = (x, y, z) => [Math.min(Math.max(x, 640 / z), W - 640 / z), Math.min(Math.max(y, 360 / z), H - 360 / z)];
const cut = (set, x = 640, y = 360, zoom = 1) => { const [fx, fy] = fit(x, y, zoom); cam(fx, set.oy + fy, zoom); };
const pan = (set, x, y, zoom, dur, easing = 'easeInOut') => { const [fx, fy] = fit(x, y, zoom); cam(fx, set.oy + fy, zoom, dur, easing); };
// ---------- audio ----------
// Voice clips live in out/audio/hieu-om/<key>.mp3; durations.json holds their lengths.
// Each line lasts at least as long as its clip, and the shot after it is stretched to match.
const AUDIO_DIR = 'out/audio/hieu-om';
const DUR = existsSync(`${AUDIO_DIR}/durations.json`) ? JSON.parse(readFileSync(`${AUDIO_DIR}/durations.json`, 'utf8')) : {};
const VOICE = {
  'Ok cả nhà, sprint này mình có 12 task nha. Chiến thôi!': 'l01', 'Rột rột… Ok anh! 👍': 'l02', 'Ừ ừ.': 'l03',
  'Há há há! Đoạn này đỉnh vãi!': 'l04', 'HÁ HÁ HÁ!': 'l05', 'Ê, cái API này ông làm chưa?': 'l06', 'Từ từ, chiều tối tính.': 'l07',
  'Ê review code cho tôi cái! Gấp! Merge luôn tối nay!': 'l08',
  'Hiếu, anh nói thật. Em làm được việc, nhưng cách em làm đang ảnh hưởng cả team.': 'l09',
  'Ngày nào mọi người cũng phải ở lại vì em.': 'l10',
  'Task em có trễ cái nào không? Không chứ gì? Vậy anh quan tâm em làm lúc nào làm gì?': 'l11',
  'Đây là làm việc nhóm, không phải làm một mình!': 'l12', 'Anh thì biết cái #@$%&! Làm leader mà #@$%&!… BÍP BÍP!': 'l13',
  'Anh ơi, em không chịu nổi nữa rồi!': 'l14', 'Nó xem phim cả ngày, tối mới làm…': 'l15', '…giờ còn chửi cả em trước mặt team!': 'l16',
  'Ừ. Anh biết rồi.': 'l17', '…Thế thôi á?': 'l18', 'Có tăng lương nha anh em!!! Tối nay trà sữa full topping!': 'l19',
  'Tôi giỏi nhất team, chắc phải tăng gấp đôi mấy ông. Đợi tin vui nhé!': 'l20',
  'Năng lực của em thì anh không phủ nhận.': 'l21', 'Nhưng công ty cần người làm việc được với người khác.': 'l22',
  'Hợp đồng của em sẽ không được gia hạn.': 'l23', 'Sao thế ông? Được bao nhiêu?': 'l24',
  '(thở dài) Không được review gì cả. Công ty không ký tiếp hợp đồng.': 'l25',
  'Ông ấy giỏi thật mà… Tôi cứ tưởng giỏi là đủ.': 'l26', 'Giỏi giúp mình được nhận vào.': 'l27',
  'Nhưng thái độ mới quyết định mình có được ở lại hay không.': 'l28',
  'Vậy từ mai: làm việc đúng giờ, tôn trọng leader, không bắt anh em ở lại vì mình.': 'l29', 'Và ít xem phim thôi.': 'l30',
};
const cues = [];
let stretch = 0;
const cue = (key, at = T, vol = 1) => cues.push({ key, at: r2(at), vol });
const sfx = (key, offset = 0, vol = 0.6) => cue(key, T + offset, vol);
const clip = (key) => DUR[key] ?? 0;
const showCard = (c, dur, vo) => {
  cam(c.x, c.y, 1);
  if (vo) { cue(vo, T + 0.15); dur = Math.max(dur, clip(vo) + 0.5); }
  T += dur;
};
const hold = (d) => { T += d + stretch; stretch = 0; };
// Narration over a shot: the shot lasts at least the clip.
const vo = (key, window) => { cue(key); stretch += Math.max(0, clip(key) + 0.3 - window); };
const say = (char, t, dur, o = {}) => {
  const key = VOICE[t];
  let eff = dur;
  if (key) { cue(key); eff = Math.max(dur, clip(key) + 0.3); stretch += eff - dur; }
  A(char, 'say', { text: t, duration: r2(eff), ...o });
};
const expr = (char, v, at = T, duration) => A(char, 'expression', { value: v, ...(duration ? { duration } : {}) }, at);
const moveTo = (char, set, x, y, dur, at = T) => A(char, 'move', { to: { ...(x !== undefined ? { x } : {}), ...(y !== undefined ? { y: set.oy + y } : {}) }, duration: dur, easing: 'easeInOut' }, at);

// Everyone seated at their desks sits from t=0; standing spans are cut out below.
const sitSpans = [];
const sitUntil = (char, from, to) => sitSpans.push([char, from, to]);

// ---- Cảnh 0 — Hook ----
cut(S.hallGrey); sfx('s_door', 0.4); sfx('s_thunder', 1.6, 0.5); sfx('s_rain', 1.0, 0.35);
A(C.hoGrey, 'appear', { duration: 0.7 }, 0.6);
A(C.hoGrey, 'walk', { to: 900, duration: 2.6 }, 1.4);
hold(4.2);
pan(S.hallGrey, 900, 470, 2.1, 1.3); hold(2.3);
sfx('s_freeze', 0, 0.7);
showCard(voCard(['"Đây là Hiếu Ốm.', 'Và đây… là ngày tệ nhất trong sự nghiệp của cậu ấy."'], { tag: 'V.O', size: 36 }), 4.2, 'v01');
sfx('s_rewind', 0, 0.6);
showCard(voCard(['◀◀  3 THÁNG TRƯỚC', ''], { size: 64, tag: '"Để hiểu vì sao, hãy quay lại từ đầu."', bg: '#1b1530' }), 3.2, 'v02');

// ---- Cảnh 1 — Giới thiệu team ----
showCard(voCard(['"Một team nhỏ, bốn con người."'], { tag: 'V.O', bg: '#2a3a5a' }), 2.4, 'v03');
cut(S.office, 640, 330, 1.15); pan(S.office, 640, 360, 1, 2.2); hold(2.6);
const officeSeated = ['ld', 'tai', 'hm', 'ho'].map((k) => C[`${k}_office`]);
// 1.2 Leader
pan(S.office, 330, 380, 1.5, 0.6); hold(0.6);
sitUntil(C.ld_office, 0, T);
A(C.ld_office, 'cheer', { duration: 1.2 }); expr(C.ld_office, 'happy', T, 4);
hold(0.6);
say(C.ld_office, 'Ok cả nhà, sprint này mình có 12 task nha. Chiến thôi!', 3.4, { gesture: true }); hold(3.6);
const ldSitAgain = T;
// 1.3 Tài
pan(S.office, 520, 380, 1.5, 0.5); hold(0.5);
A(C.tai_office, 'nod', { duration: 1.8 }); A(C.tai_office, 'tremble', { duration: 1.8 }); hold(2.2);
// 1.4 Hiếu Mập
pan(S.office, 780, 380, 1.5, 0.5); hold(0.5);
expr(C.hm_office, 'happy', T, 3);
say(C.hm_office, 'Rột rột… Ok anh! 👍', 1.8); A(C.hm_office, 'wave', { duration: 1.8 }); hold(2.2);
// 1.5 Hiếu Ốm
pan(S.office, 980, 380, 1.5, 0.5); hold(0.5);
A(C.ho_office, 'gesture', { duration: 1.6 }); say(C.ho_office, 'Ừ ừ.', 1.6); hold(1.8);
cut(S.movie, 560, 440, 1.25); sfx('s_bing', 0.2, 0.7); hold(2.0);

// ---- Cảnh 2 — Một ngày của Hiếu Ốm ----
sfx('s_tick', 0, 0.5);
showCard(clockCard(9, 0, '"9 giờ sáng. Hiếu Ốm bắt đầu… ngày làm việc."'), 3.0, 'v04');
showCard(card((x, y) => { rect(x, y, W, H, '#2a2f3a'); screen(x + 40, y + 30, W - 80, H - 60, 'movie', { clock: '9:05' });
  ellipse(x + 1150, y + 700, 120, 70, '#f1c7a3', { ink: true }); for (let i = 0; i < 5; i++) circle(x + 1080 + i * 30, y + 640 - (i % 2) * 10, 16, '#fff3c4', { ink: true }); }), 2.6);
// 2.2a
cut(S.movie, 560, 460, 1.5);
expr(C.ho_movie, 'happy'); A(C.ho_movie, 'tremble', { duration: 2.8 });
say(C.ho_movie, 'Há há há! Đoạn này đỉnh vãi!', 2.6); hold(2.9);
// 2.2b
cut(S.office);
A(C.ho_office, 'tremble', { duration: 2.6 }); expr(C.ho_office, 'happy', T, 2.6); say(C.ho_office, 'HÁ HÁ HÁ!', 2.4);
A(C.tai_office, 'turn', { facing: 'right' }); expr(C.tai_office, 'angry', T + 0.3, 2.4); expr(C.hm_office, 'angry', T + 0.4, 2.4);
hold(2.8);
// 2.3 Alt+Tab gag: the leader walks the aisle in both the movie and the code set; cut on his position.
const gag = T;
A(C.ld_movie, 'walk', { to: 1420, duration: 3.2 }, gag);
A(C.ld_movie, 'walk', { to: -140, duration: 2.0 }, gag + 3.8);
// Same shot throughout; the code screen covers the movie while the leader passes.
cut(S.movie, 560, 460, 1.4);
const tabs = [[gag + 0.75, gag + 2.5], [gag + 4.1, gag + 5.5]];
for (const sh of S.movie.overlay) sh.when = tabs.map(([a, b]) => [r2(a), r2(b)]);
for (const [a, b] of tabs) { sfx('s_whoosh', a - gag - 0.1, 0.6); sfx('s_whoosh', b - gag - 0.1, 0.6); }
hold(6.1);
// 2.4 15:00
showCard(clockCard(15, 0), 1.4);
cut(S.movie, 420, 360, 1.05);
A(C.hm_movie, 'walk', { to: 150, duration: 1.2 }); hold(1.2);
say(C.hm_movie, 'Ê, cái API này ông làm chưa?', 2.4); hold(2.5);
A(C.ho_movie, 'gesture', { duration: 2.4 }); expr(C.ho_movie, 'neutral');
say(C.ho_movie, 'Từ từ, chiều tối tính.', 2.4); hold(2.6);
A(C.hm_movie, 'walk', { to: -160, duration: 1.2 });
// 2.5
showCard(clockCard(17, 15, '"Và khi mọi người chuẩn bị về…"', { hand: '#e0504a' }), 2.6, 'v05');
cut(S.evening);
const leaveAt = T + 0.4;
for (const k of ['ld', 'tai', 'hm']) sitUntil(C[`${k}_evening`], 0, leaveAt);
A(C.tai_evening, 'walk', { to: 380, duration: 1.6 }, leaveAt + 0.3);
A(C.hm_evening, 'walk', { to: 640, duration: 1.6 }, leaveAt + 0.5);
hold(2.4);
cut(S.code, 560, 470, 1.7); sfx('s_typing', 0, 0.7);
expr(C.ho_code, 'fierce'); A(C.ho_code, 'tremble', { duration: 3.2 }); hold(3.2);
showCard(voCard(['"…mới là lúc Hiếu Ốm thật sự làm việc."'], { tag: 'V.O' }), 2.2, 'v06');
// 2.6
cut(S.evening);
sitUntil(C.ho_evening, 0, T);
expr(C.ho_evening, 'fierce', T, 3.4); A(C.ho_evening, 'gesture', { duration: 3.2 });
say(C.ho_evening, 'Ê review code cho tôi cái! Gấp! Merge luôn tối nay!', 3.2);
A(C.tai_evening, 'startle', { duration: 0.8 }, T + 0.4); A(C.hm_evening, 'startle', { duration: 0.8 }, T + 0.4);
A(C.tai_evening, 'turn', { facing: 'right' }, T + 0.6); A(C.hm_evening, 'turn', { facing: 'right' }, T + 0.6);
expr(C.tai_evening, 'sad', T + 1); expr(C.hm_evening, 'sad', T + 1); expr(C.ld_evening, 'sad', T + 1.2);
sfx('s_sigh', 1.3, 0.7); A(C.ld_evening, 'shakeHead', { duration: 2 }, T + 1.4);
hold(3.6);
// 2.7 split
cut(S.split); vo('v07', 4.2); hold(4.2);

// ---- Cảnh 3 — Bùng nổ (cold) ----
cut(S.movieCold, 460, 360, 1.05);
A(C.ld_movieCold, 'walk', { to: 150, duration: 1.4 });
hold(1.5);
expr(C.ld_movieCold, 'sad');
say(C.ld_movieCold, 'Hiếu, anh nói thật. Em làm được việc, nhưng cách em làm đang ảnh hưởng cả team.', 4.6, { gesture: true }); hold(4.8);
say(C.ld_movieCold, 'Ngày nào mọi người cũng phải ở lại vì em.', 2.8); hold(3.0);
// 3.2 headphones -> face
cut(S.noHp, 820, 540, 2.6); sfx('s_slam', 0.55, 0.9);
expr(C.ld_noHp, 'sad', 0.1);
expr(C.ho_noHp, 'angry'); A(C.ho_noHp, 'turn', { facing: 'left' }, T + 0.6); A(C.ho_noHp, 'startle', { duration: 0.8 }, T + 0.6);
hold(0.9);
pan(S.noHp, 420, 360, 1.05, 0.9); hold(0.9);
say(C.ho_noHp, 'Task em có trễ cái nào không? Không chứ gì? Vậy anh quan tâm em làm lúc nào làm gì?', 5.2, { gesture: true }); hold(5.4);
// 3.3a face-off
cut(S.faceoff);
say(C.ld_face, 'Đây là làm việc nhóm, không phải làm một mình!', 3.2, { gesture: true }); hold(3.4);
// 3.3b shot / reverse shot, closer each time
sfx('s_drums', 0, 0.6);
const fl = (z) => cut(S.faceoff, 400, 430, z), fh = (z) => cut(S.faceoff, 880, 430, z);
fl(2.0); hold(0.6); fh(2.3); hold(0.5); fl(2.6); hold(0.42); fh(2.9); hold(0.36); fl(3.2); hold(0.3); fh(3.5); hold(0.3);
// 3.4
cut(S.faceoff, 820, 380, 1.45); for (const b of DUR.l13_beeps ?? []) cue('s_beep', T + b, 0.5);
expr(C.ho_face, 'fierce'); A(C.ho_face, 'gesture', { duration: 3.6 });
say(C.ho_face, 'Anh thì biết cái #@$%&! Làm leader mà #@$%&!… BÍP BÍP!', 3.6); hold(3.8);
// 3.5
cut(S.coldTw); sfx('s_pendrop', 0.6, 0.8);
for (const k of ['tai', 'hm', 'ld']) { A(C[`${k}_coldTw`], 'startle', { duration: 0.8 }, T + 0.5); expr(C[`${k}_coldTw`], 'surprised', T + 0.5); }
expr(C.ho_coldTw, 'angry');
hold(3.2);
cut(S.faceoff, 400, 430, 2.4); expr(C.ld_face, 'angry'); A(C.ld_face, 'tremble', { duration: 1.6 }); hold(1.6);

// ---- Cảnh 4 — Méc sếp ----
cut(S.hall, 200, 450, 1.5); sfx('s_footsteps', 0, 0.6);
A(C.ld_hall, 'walk', { to: 640, duration: 3.0, speed: undefined });
pan(S.hall, 560, 450, 1.5, 3.0, 'linear');
hold(3.0);
A(C.ld_hall, 'disappear', { duration: 0.3 }); hold(0.4);
cut(S.boss);
A(C.ld_boss, 'appear', { duration: 0.3 }); A(C.sep_boss, 'sit', { duration: 400 }, 0);
A(C.ld_boss, 'walk', { to: 560, duration: 1.0 }, T + 0.2); hold(1.2);
say(C.ld_boss, 'Anh ơi, em không chịu nổi nữa rồi!', 1.9, { gesture: true }); hold(1.9);
say(C.ld_boss, 'Nó xem phim cả ngày, tối mới làm…', 1.9, { gesture: true }); hold(1.9);
say(C.ld_boss, '…giờ còn chửi cả em trước mặt team!', 2.0, { gesture: true }); hold(2.2);
cut(S.boss, 950, 400, 1.6);
A(C.sep_boss, 'nod', { duration: 1.8 }); hold(1.6);
say(C.sep_boss, 'Ừ. Anh biết rồi.', 2.0); hold(2.2);
cut(S.boss);
A(C.ld_boss, 'walk', { to: 235, duration: 1.2 }); expr(C.ld_boss, 'surprised'); hold(1.2);
sfx('s_crickets', 0.6, 0.6); say(C.ld_boss, '…Thế thôi á?', 1.8); hold(1.9);
A(C.ld_boss, 'disappear', { duration: 0.3 }); hold(0.5);
sfx('s_scribble', 0.2, 0.7);
showCard(card((x, y) => {
  rect(x, y, W, H, '#5b3f24');
  rect(x + 300, y + 160, 680, 420, '#1d1d22', { r: 12, ink: true });
  rect(x + 330, y + 185, 300, 370, '#f6f1e4'); rect(x + 650, y + 185, 300, 370, '#f6f1e4');
  for (let i = 0; i < 7; i++) rect(x + 350, y + 220 + i * 44, 240 - (i % 3) * 40, 6, '#9aa0ab');
  rect(x + 670, y + 220, 200, 6, '#9aa0ab'); bar(x + 820, y + 300, 240, 14, 200, '#c28a1e');
  text(x + 640, y + 640, '✎ sột soạt…', 30, '#f6e7c8');
}), 3.0);
sfx('s_pages', 0, 0.6);
for (const m of ['THÁNG 3', 'THÁNG 4', 'THÁNG 5', 'THÁNG 6']) showCard(card((x, y) => {
  rect(x, y, W, H, '#e8e2d6'); rect(x + 440, y + 120, 400, 480, '#ffffff', { r: 10, ink: true });
  rect(x + 440, y + 120, 400, 110, '#c23b3b', { r: 10 }); text(x + 640, y + 185, m, 52, '#ffffff');
  for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) rect(x + 470 + c * 50, y + 260 + r * 64, 36, 36, '#efe7da', { r: 4 });
}), 0.55);

// ---- Cảnh 5 — Mọi thứ như chưa có gì ----
showCard(voCard(['"Mọi thứ trôi qua như chưa từng có chuyện gì."'], { tag: 'V.O' }), 2.6, 'v08');
cut(S.movie, 560, 460, 1.5); expr(C.ho_movie, 'happy'); A(C.ho_movie, 'tremble', { duration: 1.2 }); hold(1.3);
cut(S.code, 560, 460, 1.5); expr(C.ho_code, 'neutral'); hold(0.8);
showCard(clockCard(17, 15, '', { hand: '#e0504a' }), 0.9);
cut(S.code, 560, 470, 1.7); sfx('s_typing', 0, 0.7); expr(C.ho_code, 'fierce'); A(C.ho_code, 'tremble', { duration: 1.3 }); hold(1.3);
cut(S.cold);
A(C.ld_cold, 'turn', { facing: 'left' }); expr(C.ld_cold, 'angry'); A(C.ho_cold, 'turn', { facing: 'right' }); expr(C.ho_cold, 'angry');
hold(2.8);
showCard(voCard(['"Ít nhất… là Hiếu Ốm nghĩ vậy."'], { tag: 'V.O' }), 2.4, 'v09');

// ---- Cảnh 6 — Ngày review lương ----
showCard(card((x, y) => { rect(x, y, W, H, '#2f5d9e'); confetti(x, y, W, H, 120); rect(x + 200, y + 270, 880, 180, '#ffffff', { r: 18, ink: true }); text(x + 640, y + 382, 'KỲ REVIEW LƯƠNG', 76, '#c23b3b'); }), 2.6);
cut(S.hall, 110, 470, 1.6);
for (const k of Object.keys(QUEUE)) A(C[`${k}_hall`], 'appear', { duration: 0.01 });
for (const k of ['npc1', 'npc2', 'tai']) expr(C[`${k}_hall`], 'scared', T);
expr(C.hm_hall, 'happy', T); expr(C.ho_hall, 'happy', T);
A(C.npc2_hall, 'turn', { facing: 'left' }, T + 1.5); A(C.npc2_hall, 'turn', { facing: 'right' }, T + 3.2);
pan(S.hall, 480, 470, 1.6, 4.0, 'linear'); hold(4.2);
// 6.1 the first two go in and come out happy
cut(S.hall);
const goIn = (k, wait = 1.0) => {
  const c = C[`${k}_hall`];
  A(c, 'walk', { to: 640, duration: Math.max(0.6, (640 - QUEUE[k]) / 260) }); T += Math.max(0.6, (640 - QUEUE[k]) / 260);
  A(c, 'disappear', { duration: 0.3 }); T += 0.3 + wait;
  expr(c, 'happy'); A(c, 'appear', { duration: 0.3 }); sfx('s_ting', 0, 0.6); T += 0.3;
};
goIn('npc1'); A(C.npc1_hall, 'cheer', { duration: 1.4 }); A(C.npc1_hall, 'walk', { to: 1440, duration: 2.4 }, T + 0.4); hold(0.8);
goIn('npc2'); A(C.npc2_hall, 'jump', { duration: 1.0 }); A(C.npc2_hall, 'walk', { to: 1440, duration: 2.4 }, T + 1.0); hold(1.4);
// 6.2 Tài, then Hiếu Mập
goIn('tai'); expr(C.tai_hall, 'happy');
A(C.tai_hall, 'walk', { to: 860, duration: 1.0 }); A(C.tai_hall, 'nod', { duration: 1.2 }, T + 1.0); pan(S.hall, 800, 420, 1.4, 1.0); hold(2.0);
cut(S.hall);
goIn('hm');
A(C.hm_hall, 'walk', { to: 1010, duration: 1.2 }); pan(S.hall, 900, 420, 1.3, 1.2); hold(1.2);
A(C.hm_hall, 'jump', { duration: 1.0 }); A(C.hm_hall, 'cheer', { duration: 3.4 }, T + 1.0);
say(C.hm_hall, 'Có tăng lương nha anh em!!! Tối nay trà sữa full topping!', 3.6); hold(3.8);
A(C.tai_hall, 'turn', { facing: 'left' }); A(C.hm_hall, 'turn', { facing: 'left' });
// 6.3 Hiếu Ốm's turn
cut(S.hall, 180, 450, 1.4);
expr(C.ho_hall, 'happy'); A(C.ho_hall, 'walk', { to: 520, duration: 2.6 }); pan(S.hall, 520, 450, 1.4, 2.6, 'linear');
say(C.ho_hall, 'Tôi giỏi nhất team, chắc phải tăng gấp đôi mấy ông. Đợi tin vui nhé!', 3.8, { gesture: true }); hold(2.6);
A(C.ho_hall, 'wave', { duration: 1.4 }); hold(1.4);
A(C.ho_hall, 'walk', { to: 640, duration: 0.6 }); hold(0.6); A(C.ho_hall, 'disappear', { duration: 0.3 }); hold(0.5);
// 6.4
cut(S.hall, 840, 430, 1.3); sfx('s_tick', 0, 0.6);
A(C.tai_hall, 'turn', { facing: 'right' }); expr(C.tai_hall, 'thinking'); expr(C.hm_hall, 'thinking', T + 0.4); hold(3.0);
// 6.5a frosted glass
cut(S.glass); A(C.sep_glass, 'sit', { duration: 400 }, 0); A(C.sep_glass, 'gesture', { duration: 2 }, T + 0.6); hold(3.0);
// 6.5b
A(C.ho_boss, 'appear', { duration: 0.01 }); expr(C.ho_boss, 'happy');
cut(S.boss, 950, 400, 1.6); A(C.sep_boss, 'gesture', { duration: 1.4 });
say(C.sep_boss, 'Năng lực của em thì anh không phủ nhận.', 2.8); hold(3.0);
cut(S.boss, 560, 450, 1.7); expr(C.ho_boss, 'neutral', T + 0.4); hold(1.4);
cut(S.boss, 950, 400, 1.6);
say(C.sep_boss, 'Nhưng công ty cần người làm việc được với người khác.', 3.2); hold(3.4);
cut(S.boss, 560, 450, 1.9); expr(C.ho_boss, 'sad', T + 0.3); hold(1.4);
cut(S.boss, 950, 400, 1.8);
say(C.sep_boss, 'Hợp đồng của em sẽ không được gia hạn.', 3.0); hold(3.2);
cut(S.boss, 560, 450, 2.2); expr(C.ho_boss, 'surprised'); A(C.ho_boss, 'startle', { duration: 0.8 }); expr(C.ho_boss, 'sad', T + 1.2); hold(2.4);

// ---- Cảnh 7 — Quay lại hiện tại ----
cut(S.hallCloud); sfx('s_door', 0.4); sfx('s_thunder', 1.6, 0.5); sfx('s_rain', 1.0, 0.35);
A(C.ho_hallCloud, 'appear', { duration: 0.7 }, T + 0.5);
A(C.ho_hallCloud, 'walk', { to: 900, duration: 2.6 }, T + 1.3);
hold(4.2);
pan(S.hallCloud, 900, 470, 1.6, 1.0); hold(1.4);
showCard(voCard(['"Và đó là lý do… đám mây đen ấy xuất hiện."'], { tag: 'V.O', bg: '#2a3040' }), 2.8, 'v10');
cut(S.off, 560, 470, 1.5);
A(C.ho_off, 'appear', { duration: 0.3 }); A(C.ho_off, 'sit', { duration: 3 }); hold(2.6);
cut(S.cold);
expr(C.ho_cold, 'sad'); A(C.ld_cold, 'disappear', { duration: 0.01 });
A(C.tai_cold, 'move', { to: { x: 820 }, duration: 1.0 }); A(C.hm_cold, 'move', { to: { x: 920 }, duration: 1.0 });
A(C.tai_cold, 'turn', { facing: 'right' }); expr(C.tai_cold, 'sad'); expr(C.hm_cold, 'surprised');
hold(1.2);
say(C.hm_cold, 'Sao thế ông? Được bao nhiêu?', 2.3); hold(2.5);
A(C.ho_cold, 'shakeHead', { duration: 1.6 });
say(C.ho_cold, '(thở dài) Không được review gì cả. Công ty không ký tiếp hợp đồng.', 4.0); expr(C.hm_cold, 'sad', T + 1); hold(4.3);
const polaroid = (caption, draw) => showCard(card((x, y) => {
  rect(x, y, W, H, '#2a3040');
  rect(x + 390, y + 70, 500, 560, '#ffffff', { r: 4, ink: true });
  rect(x + 420, y + 100, 440, 400, '#d9d2c3');
  draw(x + 420, y + 100);
  text(x + 640, y + 570, caption, 34, '#2f3b52');
}), 0.95);
sfx('s_shutter', 0.05, 0.7); polaroid('xem phim', (x, y) => screen(x + 20, y + 40, 400, 320, 'movie'));
sfx('s_shutter', 0.05, 0.7); polaroid('17:15', (x, y) => clockFace(x + 220, y + 200, 150, 17, 15, { hand: '#e0504a' }));
sfx('s_shutter', 0.05, 0.7); polaroid('leader thở dài', (x, y) => { circle(x + 220, y + 210, 110, '#e8b996', { ink: true }); bar(x + 175, y + 190, 30, 8, 90, '#262626'); bar(x + 245, y + 190, 30, 8, 90, '#262626'); ellipse(x + 220, y + 260, 22, 10, '#262626'); text(x + 350, y + 150, '…haizz', 28, '#4a5668'); });
sfx('s_shutter', 0.05, 0.7); polaroid('BÍP!', (x, y) => { rect(x, y, 440, 400, '#d9412f'); text(x + 220, y + 230, '#@$%&!', 80, '#ffffff'); });

// ---- Cảnh 8 — Bài học (tea shop) ----
cut(S.tea);
A(C.tai_tea, 'sit', { duration: 60 }, T); A(C.hm_tea, 'sit', { duration: 60 }, T);
pan(S.tea, 640, 400, 1.25, 4.0); hold(1.0);
say(C.hm_tea, 'Ông ấy giỏi thật mà… Tôi cứ tưởng giỏi là đủ.', 3.4); hold(3.6);
cut(S.tea, 450, 420, 1.7); expr(C.tai_tea, 'neutral');
say(C.tai_tea, 'Giỏi giúp mình được nhận vào.', 2.4); hold(2.6);
say(C.tai_tea, 'Nhưng thái độ mới quyết định mình có được ở lại hay không.', 3.6, { gesture: true }); hold(3.8);
cut(S.tea, 640, 400, 1.25);
A(C.hm_tea, 'nod', { duration: 1.6 }); expr(C.hm_tea, 'happy'); hold(1.0);
pan(S.tea, 640, 460, 1.9, 0.5); hold(0.5);
sfx('s_clink', 0.3, 0.8); A(C.tai_tea, 'move', { to: { x: 510 }, duration: 0.35 }); A(C.hm_tea, 'move', { to: { x: 770 }, duration: 0.35 }); hold(0.35);
A(C.tai_tea, 'move', { to: { x: 450 }, duration: 0.4 }); A(C.hm_tea, 'move', { to: { x: 830 }, duration: 0.4 }); hold(0.5);
pan(S.tea, 640, 400, 1.25, 0.5); hold(0.5);
say(C.hm_tea, 'Vậy từ mai: làm việc đúng giờ, tôn trọng leader, không bắt anh em ở lại vì mình.', 4.6, { gesture: true }); hold(4.8);
expr(C.tai_tea, 'happy'); say(C.tai_tea, 'Và ít xem phim thôi.', 2.0); hold(2.0);
A(C.tai_tea, 'cheer', { duration: 1.8 }); A(C.hm_tea, 'cheer', { duration: 1.8 }); expr(C.hm_tea, 'happy'); hold(2.0);
const L1 = 'Năng lực giúp bạn được tuyển.', L2 = 'Thái độ giúp bạn được giữ lại.';
sfx('s_typewriter', 0.1, 0.5); cue('v11', T + 0.15);
showCard(voCard([L1, ''], { size: 48 }), Math.max(2.2, clip('v11') * 0.5));
showCard(voCard([L1, L2], { size: 48 }), Math.max(3.2, clip('v11') * 0.5 + 0.8));
const ending = (sun) => card((x, y) => {
  rect(x, y, W, H, sun ? '#fff4d6' : '#111318');
  text(x + 640, y + 360, 'Đừng như Hiếu Ốm.', 72, sun ? '#c23b3b' : '#ffffff');
  if (sun) { circle(x + 1080, y + 150, 60, '#ffc93c', { ink: true }); for (let i = 0; i < 8; i++) bar(x + 1080 + Math.sin(i * 0.785) * 78, y + 150 - Math.cos(i * 0.785) * 78, 26, 8, i * 45, '#ffc93c'); }
  else rainCloud(x + 1080, y + 140);
});
cue('v12', T + 0.2);
showCard(ending(false), 1.8);
showCard(ending(true), Math.max(3.4, clip('v12') + 1.5));
const TOTAL = r2(T);

// Sitting spans: office copies sit all film except their standing windows.
const officeCopies = ['office', 'evening', 'cold', 'coldTw'].flatMap((s) => ['ld', 'tai', 'hm', 'ho'].map((k) => C[`${k}_${s}`]));
const standing = new Map(); // char -> [from, to] windows of standing
for (const [c, , to] of sitSpans) standing.set(c, to);
for (const c of officeCopies) {
  const until = standing.get(c);
  if (until === undefined) actions.push({ char: c, do: 'sit', duration: TOTAL + 1, at: 0 });
  else actions.push({ char: c, do: 'sit', duration: r2(Math.max(0.1, until)), at: 0 });
}
// Leader sits back down after introducing the sprint.
actions.push({ char: C.ld_office, do: 'sit', duration: r2(TOTAL - ldSitAgain + 1), at: r2(ldSitAgain) });
for (const s of ['movie', 'code', 'movieCold', 'noHp', 'off']) actions.push({ char: C[`ho_${s}`], do: 'turn', facing: 'away', at: 0 });
for (const s of ['movie', 'code', 'movieCold', 'noHp']) actions.push({ char: C[`ho_${s}`], do: 'sit', duration: TOTAL + 1, at: 0 });
actions.push({ char: C.ho_off, do: 'sit', duration: TOTAL + 1, at: 0 });

// Stable sort by start time.
const sorted = actions.map((a, i) => [a, i]).sort((p, q) => p[0].at - q[0].at || p[1] - q[1]).map((p) => p[0]);
for (const a of sorted) for (const k of Object.keys(a)) if (a[k] === undefined) delete a[k];

const j = (v) => JSON.stringify(v);
const lines = [
  '# "Đừng như Hiếu Ốm" — generated from the Claude Docs script (one set per location, stacked vertically;',
  '# the camera cuts between sets; intertitle cards live on the last row).',
  `video: ${j({ width: W, height: H, fps: 30, style: 'peg', duration: r2(TOTAL + 0.5), background: '#000000' })}`,
  'ground: null',
  'backdrop:',
  ...backdrop.map((b) => `  - ${j(b)}`),
  'characters:',
  ...characters.map((c) => `  - ${j(c)}`),
  'actions:',
  ...sorted.map((a) => `  - ${j(a)}`),
];
writeFileSync(OUT, lines.join('\n') + '\n');
// Audio cue sheet for the mixer (examples/dung-nhu-hieu-om.mix.mjs).
writeFileSync(OUT.replace(/\.ya?ml$/, '.cues.json'), JSON.stringify({ audioDir: AUDIO_DIR, duration: r2(TOTAL + 0.5), cues: cues.sort((a, b) => a.at - b.at) }, null, 1) + '\n');
console.log(`wrote ${OUT}: ${backdrop.length} shapes, ${characters.length} characters, ${sorted.length} actions, ${TOTAL}s`);

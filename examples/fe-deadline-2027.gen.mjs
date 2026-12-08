// FE team racing the 2027 deadline in a helicopter (15 s, silent).
// Writes examples/fe-deadline-2027.yaml: node examples/fe-deadline-2027.gen.mjs
import { writeFileSync } from 'node:fs';
import { stringify } from 'yaml';

const W = 1280, H = 720, END = 15.6;
const DONE = 12.6; // the moment the countdown reaches 01/01/2027 and the task bar is full
const r2 = (n) => Math.round(n * 100) / 100;
const backdrop = [];
const add = (...s) => backdrop.push(...s);
const line = '#262626';

// ---------- sky, scrolling clouds and hills ----------
add({ type: 'rect', x: -10, y: -10, w: W + 20, h: H + 20, fill: '#5ec2f2' });
// Clouds slide right (the helicopter flies left); two copies per row so the loop has no gap.
for (const [y, size, speed, x0] of [[150, 1.3, 9, 100], [300, 0.9, 6, 700], [560, 1.1, 7.5, 380]]) {
  for (const k of [0, 1]) {
    add({ type: 'cloud', x: x0 - k * (W + 300), y, size, fill: '#ffffff', drift: { at: 0, for: speed, dx: W + 300, loop: true } });
  }
}
// Hills along the bottom, also scrolling.
for (const k of [0, 1]) {
  const ox = -k * 1600;
  add({ type: 'ellipse', x: ox + 200, y: 760, rx: 360, ry: 120, fill: '#6fbf4f', drift: { at: 0, for: 4, dx: 1600, loop: true } });
  add({ type: 'ellipse', x: ox + 750, y: 790, rx: 420, ry: 130, fill: '#58a83e', drift: { at: 0, for: 4, dx: 1600, loop: true } });
  add({ type: 'ellipse', x: ox + 1300, y: 770, rx: 380, ry: 120, fill: '#6fbf4f', drift: { at: 0, for: 4, dx: 1600, loop: true } });
}
// Speed lines behind the tail.
for (const [y, len] of [[230, 120], [270, 80], [330, 140]]) {
  add({ type: 'rect', x: 1150, y, w: len, h: 4, r: 2, fill: '#ffffff', opacity: 0.7, drift: { at: 0, for: 0.5, dx: 160, loop: true } });
}

// ---------- helicopter (nose to the left) ----------
const HX = 560, HY = 350; // body centre
// Tail boom and fin
add({ type: 'polygon', points: [[HX + 150, HY - 40], [HX + 470, HY - 20], [HX + 470, HY + 10], [HX + 150, HY + 50]], fill: '#e23b2e', stroke: line, lineWidth: 4 });
add({ type: 'polygon', points: [[HX + 440, HY - 20], [HX + 500, HY - 110], [HX + 530, HY - 110], [HX + 500, HY + 10]], fill: '#ffcf2e', stroke: line, lineWidth: 4 });
add({ type: 'circle', x: HX + 480, y: HY - 5, r: 22, fill: '#9aa3ad', stroke: line, lineWidth: 4 });
// Skid struts and bar
add({ type: 'rect', x: HX - 140, y: HY + 90, w: 12, h: 70, fill: '#9aa3ad', stroke: line, lineWidth: 3 });
add({ type: 'rect', x: HX + 110, y: HY + 90, w: 12, h: 70, fill: '#9aa3ad', stroke: line, lineWidth: 3 });
// Body
add({ type: 'ellipse', x: HX, y: HY, rx: 230, ry: 115, fill: '#e23b2e', stroke: line, lineWidth: 5 });
// Cockpit glass
add({ type: 'ellipse', x: HX - 120, y: HY - 30, rx: 105, ry: 75, fill: '#bfe8fb', stroke: line, lineWidth: 4 });
// Rotor mast
add({ type: 'rect', x: HX - 12, y: HY - 150, w: 24, h: 40, fill: '#ffcf2e', stroke: line, lineWidth: 4 });

// Front of the body, drawn over Tú's lower half (depth sorts it in front of him).
const front = 1000;
add({ type: 'polygon', points: [[HX - 228, HY + 10], [HX + 228, HY + 10], [HX + 200, HY + 62], [HX + 120, HY + 100], [HX, HY + 115], [HX - 120, HY + 100], [HX - 200, HY + 62]], fill: '#e23b2e', stroke: line, lineWidth: 5, depth: front });
add({ type: 'polygon', points: [[HX - 222, HY + 30], [HX + 222, HY + 30], [HX + 205, HY + 58], [HX - 205, HY + 58]], fill: '#ffcf2e', depth: front });
add({ type: 'text', x: HX + 40, y: HY - 10, text: 'FE TEAM', size: 44, fill: '#ffffff', depth: front });
add({ type: 'text', x: HX, y: HY + 52, text: 'TASK MOBILE', size: 22, fill: '#262626', depth: front });
// Side windows
add({ type: 'rect', x: HX + 20, y: HY - 80, w: 50, h: 44, r: 8, fill: '#bfe8fb', stroke: line, lineWidth: 3 });
add({ type: 'rect', x: HX + 90, y: HY - 80, w: 50, h: 44, r: 8, fill: '#bfe8fb', stroke: line, lineWidth: 3 });
// Skid bar the three hang from (in front of their hands)
const BAR_Y = HY + 150;
add({ type: 'rect', x: HX - 230, y: BAR_Y, w: 440, h: 16, r: 8, fill: '#9aa3ad', stroke: line, lineWidth: 4 });

// Rotor: wide and narrow blades swap every frame-ish so it reads as spinning.
const fast = (from, to, step, phase) => {
  const out = [];
  for (let t = from + phase * step; t < to; t += step * 2) out.push([r2(t), r2(t + step)]);
  return out;
};
add({ type: 'ellipse', x: HX, y: HY - 152, rx: 330, ry: 14, fill: '#9aa3ad', stroke: line, lineWidth: 4, when: fast(0, END, 0.07, 0) });
add({ type: 'ellipse', x: HX, y: HY - 152, rx: 120, ry: 14, fill: '#9aa3ad', stroke: line, lineWidth: 4, when: fast(0, END, 0.07, 1) });
add({ type: 'circle', x: HX, y: HY - 152, r: 16, fill: '#ffcf2e', stroke: line, lineWidth: 4 });

// ---------- obstacles: the deadline monster, bugs, change requests, lightning ----------
// Beats (each voice line clears one obstacle):
//   0-2.4  the DEADLINE storm cloud chases from behind, roaring
//   1.8    bug wave 1 dives at the roof        -> 3.4 Hiếu "Code xong, push nè!" squashes them (FIXED!)
//   4.4    a CHANGE REQUEST slaps Tú's glass   -> 5.4 Hoàng "Review OK, merge!" stamps it MERGED, it blows away
//   6.2    bug wave 2 goes for the hanging three -> 7.4 Đức "Test pass hết rồi!" squashes them (PASS!)
//   8.4    the cloud throws lightning at the tail -> 9.4 Tài "Build app... deploy!" fires the booster, cloud knocked back
//   10-12.6 the cloud closes in again          -> 11.0 Tú "Giữ chặt!" ... midnight: the cloud bursts
const TOP = 2000; // depth that draws over every character

// Moves a group of shapes (drawn around 0,0) through keyframes [t, x, y, easing?].
const shift = (p, x, y) => {
  if (p.points) return { ...p, points: p.points.map(([a, b]) => [r2(a + x), r2(b + y)]) };
  return { ...p, x: r2(p.x + x), y: r2(p.y + y) };
};
const along = (parts, keys, extra = {}) => {
  for (let i = 0; i + 1 < keys.length; i++) {
    const [t0, x0, y0] = keys[i], [t1, x1, y1, ease] = keys[i + 1];
    for (const p of parts) {
      add({ ...shift(p, x0, y0), ...extra, when: [[r2(t0), r2(t1)]],
            drift: { at: r2(t0), for: r2(Math.max(0.01, t1 - t0)), dx: r2(x1 - x0), dy: r2(y1 - y0), easing: ease ?? 'linear' } });
    }
  }
};
const star = (n, ro, ri) => Array.from({ length: n * 2 }, (_, i) => {
  const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2, r = i % 2 ? ri : ro;
  return [r2(Math.cos(a) * r), r2(Math.sin(a) * r)];
});
// A splat where something got squashed, with an optional word.
const splat = (x, y, t, color = '#ffcf2e') => {
  add({ type: 'polygon', points: star(8, 34, 16).map(([a, b]) => [a + x, b + y]), fill: color, stroke: line, lineWidth: 3, depth: TOP, when: [[r2(t), r2(t + 0.5)]] });
};
const word = (x, y, t, text, fill, dur = 0.9) => {
  add({ type: 'text', x, y, text, size: 40, fill, stroke: '#ffffff', lineWidth: 8, depth: TOP + 1, when: [[r2(t), r2(t + dur)]] });
};

// Bug: red beetle, head to the right (it flies toward the helicopter), labelled BUG.
const BUG = [
  { type: 'rect', x: -14, y: -2, w: 30, h: 4, fill: line },
  { type: 'rect', x: -10, y: 8, w: 4, h: 12, fill: line },
  { type: 'rect', x: 4, y: 8, w: 4, h: 12, fill: line },
  { type: 'ellipse', x: -4, y: -14, rx: 14, ry: 8, fill: '#ffffff', opacity: 0.7, stroke: line, lineWidth: 2 },
  { type: 'ellipse', x: 0, y: 0, rx: 18, ry: 13, fill: '#e0453a', stroke: line, lineWidth: 3 },
  { type: 'circle', x: -6, y: -2, r: 3, fill: line },
  { type: 'circle', x: 6, y: 4, r: 3, fill: line },
  { type: 'circle', x: 20, y: -2, r: 9, fill: line },
  { type: 'circle', x: 23, y: -4, r: 3, fill: '#ffffff' },
  { type: 'text', x: 0, y: -30, text: 'BUG', size: 16, fill: '#e0453a', stroke: '#ffffff', lineWidth: 4 },
];
const bug = (keys) => along(BUG, keys, { depth: TOP });

// Wave 1: three bugs zig-zag in from the left onto the roof, squashed at 3.4.
const W1 = 3.4;
bug([[1.8, -60, 160], [2.4, 250, 230], [3.0, 520, 170], [W1, 700, 215]]);
bug([[2.0, -60, 260], [2.6, 300, 170], [3.1, 650, 240], [W1, 820, 200]]);
bug([[2.2, -60, 120], [2.8, 380, 200], [3.2, 760, 150], [W1, 960, 215]]);
for (const [x, y] of [[700, 215], [820, 200], [960, 215]]) splat(x, y, W1);
word(830, 150, W1, 'FIXED!', '#3fbf5a');

// Change request: a sheet that slaps onto Tú's glass, gets stamped MERGED and blows away.
const CR = [
  { type: 'rect', x: -62, y: -44, w: 124, h: 88, r: 4, fill: '#ffffff', stroke: line, lineWidth: 3 },
  { type: 'text', x: 0, y: -22, text: 'CHANGE', size: 18, fill: '#d9312a' },
  { type: 'text', x: 0, y: -2, text: 'REQUEST', size: 18, fill: '#d9312a' },
  { type: 'rect', x: -44, y: 16, w: 88, h: 4, fill: '#c9c9c9' },
  { type: 'rect', x: -44, y: 28, w: 64, h: 4, fill: '#c9c9c9' },
];
const GX = HX - 120, GY = HY - 30; // glass centre
along(CR, [[4.4, -140, 180], [5.0, GX, GY, 'easeIn'], [5.55, GX, GY], [6.2, -160, -120, 'easeIn']], { depth: TOP });
add({ type: 'rect', x: GX - 58, y: GY - 2, w: 116, h: 34, r: 6, fill: '#3fbf5a', stroke: line, lineWidth: 3, depth: TOP + 1, when: [[5.4, 5.55]] });
add({ type: 'text', x: GX, y: GY + 15, text: 'MERGED', size: 22, fill: '#ffffff', depth: TOP + 2, when: [[5.4, 5.55]] });
word(GX, GY - 80, 5.0, 'CHANGE REQUEST?!', '#d9312a', 0.5);
// A second, smaller one sneaks in during the lightning and is blown away by the booster.
along(CR.map((p) => ({ ...p, opacity: 0.95 })), [[8.6, -140, 560], [9.4, 250, 600], [10.0, -200, 420, 'easeIn']], { depth: TOP });

// Wave 2: two bugs dive at the hanging three, squashed at 7.4.
const W2 = 7.4;
bug([[6.2, -60, 520], [6.8, 200, 620], [W2, 420, 560]]);
bug([[6.5, -60, 680], [7.0, 300, 560], [W2, 560, 620]]);
splat(420, 560, W2, '#6ef08a');
splat(560, 620, W2, '#6ef08a');
word(500, 500, W2, 'PASS!', '#3fbf5a');

// The DEADLINE storm cloud: creeps up behind the tail, bobbing, knocked back at 9.4, back again, bursts at midnight.
const MON = [
  { type: 'cloud', x: 0, y: 0, size: 2.4, fill: '#3d3350', stroke: line, lineWidth: 5 },
  { type: 'polygon', points: [[-62, -40], [-18, -26], [-24, -8], [-60, -18]], fill: '#ffffff', stroke: line, lineWidth: 2 },
  { type: 'polygon', points: [[62, -40], [18, -26], [24, -8], [60, -18]], fill: '#ffffff', stroke: line, lineWidth: 2 },
  { type: 'circle', x: -32, y: -20, r: 6, fill: '#ff3b30' },
  { type: 'circle', x: 32, y: -20, r: 6, fill: '#ff3b30' },
  { type: 'ellipse', x: 0, y: 30, rx: 48, ry: 22, fill: '#1a1424', stroke: line, lineWidth: 2 },
  { type: 'polygon', points: [[-40, 18], [-30, 34], [-20, 16], [-10, 34], [0, 14], [10, 34], [20, 16], [30, 34], [40, 18]], fill: '#ffffff' },
  { type: 'text', x: 0, y: -132, text: 'DEADLINE', size: 34, fill: '#ff4d4d', stroke: '#1a1424', lineWidth: 8 },
];
const monKeys = [];
const creep = (t0, t1, x0, x1) => {
  for (let t = t0, k = 0; t < t1 - 0.01; t = r2(t + 0.4), k++) {
    const f = (t - t0) / (t1 - t0);
    monKeys.push([t, r2(x0 + (x1 - x0) * f), 470 + (k % 2 ? -10 : 10), 'easeInOut']);
  }
};
creep(0, 9.4, 1330, 1130);
monKeys.push([10.0, 1280, 450, 'easeOut']); // knocked back by the booster
creep(10.0, DONE, 1280, 1090);
monKeys.push([DONE, 1090, 470, 'easeInOut']);
// The first key has no easing of its own; give every key an end so along() can pair them.
along(MON, monKeys);
// Midnight: the cloud bursts into grey puffs.
for (let a = 0; a < 8; a++) {
  const ang = (a / 8) * Math.PI * 2;
  add({ type: 'circle', x: 1090, y: 470, r: 34, fill: '#7a7088', opacity: 0.8, when: [[DONE, r2(DONE + 0.7)]],
        drift: { at: DONE, for: 0.7, dx: r2(Math.cos(ang) * 120), dy: r2(Math.sin(ang) * 90), easing: 'easeOut' } });
}
word(1090, 470, DONE, 'BÙM!', '#ff6b5a', 0.6);

// Lightning bolts from the cloud at the tail, with a white screen flash.
const bolt = (x, y) => [[0, 0], [-80, -60], [-40, -70], [-120, -180], [-30, -100], [-70, -90], [0, -30]].map(([a, b]) => [x + a, y + b]);
for (const [t, x, y] of [[8.4, 1110, 470], [8.75, 1090, 460], [9.05, 1130, 480]]) {
  add({ type: 'polygon', points: bolt(x, y), fill: '#ffe94a', stroke: '#ffffff', lineWidth: 4, depth: TOP, when: [[t, r2(t + 0.18)]] });
  add({ type: 'rect', x: -10, y: -10, w: W + 20, h: H + 20, fill: '#ffffff', opacity: 0.45, depth: TOP + 5, when: [[t, r2(t + 0.06)]] });
}

// Booster after the deploy: a flickering flame out of the tail and extra speed lines.
const BOOST = [9.4, DONE + 0.4];
const fx = HX + 500, fy = HY - 5;
add({ type: 'polygon', points: [[fx + 10, fy - 22], [fx + 110, fy], [fx + 10, fy + 22]], fill: '#ff9a2e', stroke: line, lineWidth: 3, when: fast(BOOST[0], BOOST[1], 0.08, 0) });
add({ type: 'polygon', points: [[fx + 10, fy - 26], [fx + 150, fy], [fx + 10, fy + 26]], fill: '#ffcf2e', stroke: line, lineWidth: 3, when: fast(BOOST[0], BOOST[1], 0.08, 1) });
for (const [y, len] of [[150, 160], [420, 200], [540, 140], [620, 180]]) {
  add({ type: 'rect', x: 900, y, w: len, h: 5, r: 2, fill: '#ffffff', opacity: 0.8, when: [BOOST], drift: { at: 0, for: 0.35, dx: 380, loop: true } });
}
word(1120, 250, 9.4, 'BOOST!', '#ff9a2e', 0.7);

// ---------- HUD: countdown clock (left) and task bar (right) ----------
add({ type: 'rect', x: 24, y: 20, w: 430, h: 86, r: 16, fill: '#262626', opacity: 0.9 });
// 20 days left (12/12/2026) at t = 2.6 → 01/01/2027 at DONE, one day every half second.
const DAYS = 20, DAY = 10 / DAYS;
const start = DONE - 10;
for (let d = DAYS; d >= 1; d--) {
  const t0 = d === DAYS ? 0 : r2(start + (DAYS - d) * DAY), t1 = r2(start + (DAYS - d + 1) * DAY);
  const date = `${String(32 - d).padStart(2, '0')}/12/2026`;
  add({ type: 'text', x: 239, y: 50, text: date, size: 22, fill: '#ffcf2e', when: [[t0, t1]] });
  add({ type: 'text', x: 239, y: 92, text: `CÒN ${d} NGÀY`, size: 40, fill: d <= 3 ? '#ff6b5a' : '#ffffff', when: [[t0, t1]] });
}
add({ type: 'text', x: 239, y: 92, text: 'VỀ ĐÍCH!', size: 40, fill: '#6ef08a', when: [[DONE, END + 1]] });
add({ type: 'text', x: 239, y: 50, text: '01/01/2027', size: 22, fill: '#6ef08a', when: [[DONE, END + 1]] });

add({ type: 'rect', x: 826, y: 20, w: 430, h: 86, r: 16, fill: '#262626', opacity: 0.9 });
add({ type: 'text', x: 846, y: 52, text: 'Task mobile', size: 22, fill: '#ffffff', align: 'left' });
add({ type: 'rect', x: 846, y: 66, w: 390, h: 24, r: 12, fill: '#4a4f5a' });
// The bar fills in jumps, one per member's line, then the last stretch to 100 %.
const steps = [[0, 0.62], [3.4, 0.7], [5.4, 0.78], [7.4, 0.86], [9.4, 0.94], [DONE - 0.4, 1]];
steps.forEach(([t, f], i) => {
  const t1 = i + 1 < steps.length ? steps[i + 1][0] : END + 1;
  const pct = Math.round(f * 100);
  add({ type: 'rect', x: 846, y: 66, w: r2(390 * f), h: 24, r: 12, fill: f === 1 ? '#6ef08a' : '#ffcf2e', when: [[t, t1]] });
  add({ type: 'text', x: 1236, y: 52, text: `${pct}%`, size: 22, fill: f === 1 ? '#6ef08a' : '#ffcf2e', align: 'right', when: [[t, t1]] });
});

// ---------- finale: 2027 banner, fireworks, values scroll ----------
const fin = [[DONE, END + 1]];
add({ type: 'rect', x: 380, y: 116, w: 520, h: 60, r: 18, fill: '#ffcf2e', stroke: line, lineWidth: 4, when: fin });
add({ type: 'text', x: 640, y: 158, text: 'CHÚC MỪNG NĂM MỚI 2027!', size: 30, fill: '#d9312a', when: fin });
const burst = (x, y, color, t) => {
  const w = [[r2(t), r2(t + 0.9)]];
  for (let a = 0; a < 12; a++) {
    const ang = (a / 12) * Math.PI * 2;
    add({ type: 'circle', x: r2(x + Math.cos(ang) * 10), y: r2(y + Math.sin(ang) * 10), r: 6, fill: color, when: w,
          drift: { at: t, for: 0.9, dx: r2(Math.cos(ang) * 70), dy: r2(Math.sin(ang) * 70 + 20), easing: 'easeOut' } });
  }
};
burst(180, 230, '#ff6b5a', DONE + 0.1);
burst(1100, 200, '#ffcf2e', DONE + 0.4);
burst(260, 470, '#b98bff', DONE + 0.8);
burst(1020, 420, '#6ef08a', DONE + 1.1);
burst(170, 250, '#ffcf2e', DONE + 1.5);
burst(1110, 220, '#ff9ad5', DONE + 1.7);

// Values scroll hanging under the tail, as in the poster.
const sv = [[r2(DONE + 0.3), END + 1]];
add({ type: 'rect', x: 1010, y: 400, w: 240, h: 250, r: 10, fill: '#fff6d6', stroke: line, lineWidth: 4, when: sv });
add({ type: 'text', x: 1130, y: 438, text: 'FE TEAM', size: 26, fill: '#262626', when: sv });
['Đoàn kết', 'Cố gắng', 'Thành thật', 'Trách nhiệm', 'Uy tín'].forEach((v, i) => {
  const y = 476 + i * 34;
  add({ type: 'rect', x: 1030, y: y - 20, w: 22, h: 22, r: 4, fill: '#3fbf5a', stroke: line, lineWidth: 2, when: sv });
  add({ type: 'text', x: 1064, y, text: v, size: 22, fill: '#262626', align: 'left', when: sv });
});

// ---------- cast ----------
const BASE = {
  tu: { species: 'ox', build: 'round', hair: 'bald', hat: 'pilot', glasses: 'sun', outfit: 'hoodie', holding: 'laptop', print: 'FE',
        colors: { skin: '#b8a690', shirt: '#262626', pants: '#262626', prop: '#42b883' } },
  hieu: { species: 'mouse', build: 'chubby', hair: 'bald', hat: 'headband', outfit: 'hoodie', holding: 'laptop', print: 'FE',
          colors: { skin: '#aeaab0', shirt: '#262626', pants: '#262626', hat: '#e23b2e', prop: '#2f8fe0' } },
  hoang: { species: 'pig', build: 'round', hair: 'bald', glasses: 'round', hat: 'cap', outfit: 'hoodie', print: 'FE',
           colors: { skin: '#f7b8c4', shirt: '#262626', pants: '#262626', hat: '#7b4fd6' } },
  duc: { species: 'mouse', build: 'slim', hair: 'bald', outfit: 'hoodie', print: 'FE',
         colors: { skin: '#9ea4ad', shirt: '#262626', pants: '#262626' } },
  tai: { species: 'cat', build: 'slim', hair: 'bald', headphones: true, outfit: 'hoodie', holding: 'boba', print: 'FE',
         colors: { skin: '#fff3e3', shirt: '#262626', pants: '#262626', accent: '#f2a54a', hat: '#ffcf2e' } },
};
const S = 1.15; // cast scale
const HANG_Y = BAR_Y + 150; // feet line of the hanging three (hands on the bar)
const characters = [
  { id: 'tu', ...BASE.tu, x: HX - 125, y: HY + 60, scale: S, facing: 'left', shadow: false },
  { id: 'hieu', ...BASE.hieu, x: HX + 330, y: HY - 25, scale: S, facing: 'left', shadow: false },
  { id: 'hoang', ...BASE.hoang, x: HX - 150, y: HANG_Y, scale: S, facing: 'left', shadow: false },
  { id: 'duc', ...BASE.duc, x: HX - 10, y: HANG_Y, scale: S, facing: 'left', shadow: false },
  { id: 'tai', ...BASE.tai, x: HX + 130, y: HANG_Y, scale: S, facing: 'left', shadow: false },
];

// ---------- actions ----------
const hang = ['hoang', 'duc', 'tai'];
const actions = [
  ...hang.map((c) => ({ char: c, do: 'hooray', duration: DONE, at: 0 })),
  { char: 'hieu', do: 'sit', duration: END, at: 0 },
  // Everyone sweats as the clock runs down.
  ...['tu', 'hieu', 'hoang', 'duc', 'tai'].map((c) => ({ char: c, do: 'expression', value: 'fierce', at: 0, duration: DONE })),

  // Camera starts on the clock, then pulls back to the whole helicopter.
  { do: 'camera', to: { x: 300, y: 140, zoom: 1.9 }, duration: 0.01, at: 0 },
  { do: 'camera', to: { x: 640, y: 360, zoom: 1 }, duration: 1.6, at: 0.8, easing: 'easeInOut' },

  { char: 'tu', do: 'say', text: 'Còn 20 ngày nữa là 2027!', at: 1.2, duration: 2.1 },
  { char: 'hieu', do: 'say', text: 'Code xong, push nè!', at: 3.4, duration: 1.8 },
  { char: 'hieu', do: 'gesture', duration: 1.8, at: 'with' },
  { char: 'hoang', do: 'say', text: 'Review OK, merge!', at: 5.4, duration: 1.8 },
  { char: 'duc', do: 'say', text: 'Test pass hết rồi!', at: 7.4, duration: 1.8 },
  { char: 'tai', do: 'say', text: 'Build app... deploy!', at: 9.4, duration: 1.8 },
  { char: 'tu', do: 'say', text: 'Giữ chặt! Về đích!', at: 11.0, duration: 1.5 },

  // Midnight: done.
  { do: 'camera', to: { x: 640, y: 360, zoom: 1.06 }, duration: 0.25, at: DONE, easing: 'backOut' },
  { do: 'camera', to: { x: 640, y: 360, zoom: 1 }, duration: 0.6, at: r2(DONE + 0.25) },
  ...['tu', 'hieu', 'hoang', 'duc', 'tai'].map((c) => ({ char: c, do: 'expression', value: 'happy', at: DONE })),
  { char: 'hieu', do: 'cheer', duration: r2(END - DONE), at: DONE },
  ...hang.map((c) => ({ char: c, do: 'hooray', duration: r2(END - DONE), at: DONE })),
];

// Reactions to the obstacles.
actions.push(
  { char: 'hieu', do: 'expression', value: 'surprised', at: 2.5, duration: 0.9 },
  { char: 'tu', do: 'expression', value: 'scared', at: 5.0, duration: 0.5 },
  { char: 'tu', do: 'startle', at: 5.0, duration: 0.5 },
  ...hang.map((c) => ({ char: c, do: 'expression', value: 'scared', at: 6.6, duration: 0.8 })),
  ...['tu', 'hieu', 'hoang', 'duc', 'tai'].map((c) => ({ char: c, do: 'expression', value: 'scared', at: 8.4, duration: 1.0 })),
  ...['tu', 'hieu', 'hoang', 'duc', 'tai'].map((c) => ({ char: c, do: 'expression', value: 'scared', at: 10.4, duration: 0.6 })),
);
// Short camera shakes on every hit.
const shake = (t0, dur = 0.36, amp = 10) => {
  const n = Math.round(dur / 0.06);
  for (let i = 0; i < n; i++) {
    const a = amp * (1 - i / n) * (i % 2 ? -1 : 1);
    actions.push({ do: 'camera', to: { x: 640 + a, y: 360 - a * 0.5, zoom: 1 }, duration: 0.06, at: r2(t0 + i * 0.06), easing: 'linear' });
  }
  actions.push({ do: 'camera', to: { x: 640, y: 360, zoom: 1 }, duration: 0.06, at: r2(t0 + n * 0.06), easing: 'linear' });
};
shake(3.4, 0.24, 6);
shake(5.0, 0.36, 12);
shake(8.4, 0.3, 14);
shake(8.75, 0.3, 12);
shake(9.05, 0.3, 10);
shake(9.4, 0.42, 8);

// The hanging three sway a little, out of step with each other.
hang.forEach((c, i) => {
  const x0 = characters.find((ch) => ch.id === c).x;
  for (let t = 0.2 + i * 0.17, k = 0; t < END - 0.5; t += 0.55, k++) {
    actions.push({ char: c, do: 'move', to: { x: x0 + (k % 2 ? -9 : 9) }, duration: 0.55, at: r2(t), easing: 'easeInOut' });
  }
});

const script = {
  video: { width: W, height: H, fps: 30, style: 'peg', background: '#5ec2f2', duration: END },
  ground: { y: 900, color: '#5ec2f2', line: false },
  backdrop,
  characters,
  actions,
};
const out = process.argv[2] ?? 'examples/fe-deadline-2027.yaml';
writeFileSync(out, `# Generated by fe-deadline-2027.gen.mjs; edit that file, not this one.\n${stringify(script, { lineWidth: 0 })}`);
console.log(`wrote ${out}`);

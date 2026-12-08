// District 7: Phu My bridge, the coffee shop villa, and the Starlight bridge at night (episode 4).
import { W, H, r2, group, rect, poly, circle, ellipse, text } from '../stage.mjs';
import { INK, bar, rnd, mix, cycle, tree } from '../props.mjs';
import { sky, scroll, inkO, arch, towers, stars } from './saigon.mjs';

const line = (ax, ay, bx, by, w, fill, o = {}) => bar(ax, ay, Math.hypot(bx - ax, by - ay), w, (Math.atan2(bx - ax, ay - by) * 180) / Math.PI, fill, o);

// A container truck standing on (x, y), driving right.
export const truck = (x, y, s, color, o = {}) => {
  const R = (a, b, w, hh, f, q = {}) => rect(x + a * s, y + b * s, w * s, hh * s, f, { ...inkO, ...o, ...q });
  R(-210, -150, 270, 118, color); for (let i = 0; i < 12; i++) R(-200 + i * 22, -144, 5, 106, mix(color, '#202838', 0.18), { ink: false });
  R(-214, -34, 330, 14, '#3a4250'); R(66, -118, 74, 98, '#f2f4f6', { r: 8 * s }); R(96, -106, 38, 40, '#9fd0ea', { r: 4 * s });
  for (const a of [-170, -126, -10, 104]) { circle(x + a * s, y - 18 * s, 22 * s, '#262a33', { ...inkO, ...o }); circle(x + a * s, y - 18 * s, 9 * s, '#c9ccd2', { ...inkO, ...o }); }
};

// The tower of Phu My bridge: an H of concrete, narrow above the deck. (x, y) is the deck, hh the height above it.
const tower = (x, y, hh, down, s = 1) => {
  for (const d of [-1, 1]) poly([[x + d * 46 * s, y + down], [x + d * 70 * s, y + down], [x + d * 52 * s, y], [x + d * 34 * s, y - hh], [x + d * 18 * s, y - hh], [x + d * 32 * s, y]], d < 0 ? '#e9e4da' : '#d6d0c4', { ink: true });
  for (const b of [-hh * 0.42, 22]) rect(x - 44 * s, y + b, 88 * s, 20 * s, '#dfd9cd', inkO);
};

// The whole bridge from the river bank; deck line at y = oy + 400.
export const PM = { deck: 400 };
export const phuMyWide = (S) => {
  const oy = S.oy, D = oy + PM.deck;
  sky(S, '#7fbfe8', '#ffd9a0', 520); circle(1060, oy + 190, 120, '#fff1c0', { opacity: 0.4 }); circle(1060, oy + 190, 56, '#ffe08a');
  for (let i = 0; i < 26; i++) { const w = 34 + rnd(i) * 40, hh = 20 + rnd(i + 5) * 70; rect(i * 52 - 30, oy + 520 - hh, w, hh, '#9fb0c4', { opacity: 0.75 }); }
  // Port cranes
  for (const x of [70, 170, 1140, 1230]) { rect(x - 4, oy + 420, 8, 100, '#d9603a', inkO); rect(x + 26, oy + 420, 8, 100, '#d9603a', inkO); rect(x - 50, oy + 412, 130, 9, '#e8744a', inkO); line(x + 14, oy + 380, x + 78, oy + 414, 4, '#b8502e'); line(x + 14, oy + 380, x - 46, oy + 414, 4, '#b8502e'); }
  rect(-60, oy + 516, W + 120, 260, '#5aa0c0'); for (let i = 0; i < 90; i++) rect((i * 97) % 1330 - 20, oy + 526 + ((i * 53) % 190), 30 + (i % 4) * 16, 4, i % 3 ? '#8fc6da' : '#ffe2b0', { r: 2, opacity: 0.7 });
  // Towers, cables, deck
  for (const x of [400, 880]) tower(x, D, 300, 150);
  for (const x of [400, 880]) for (let i = 0; i < 12; i++) for (const d of [-1, 1]) line(x + d * 14, D - 292 + i * 10, x + d * (236 - i * 17), D - 2, 2.6, '#fff8ea');
  poly([[-60, D + 60], [300, D + 4], [640, D - 6], [980, D + 4], [1340, D + 60], [1340, D + 84], [980, D + 24], [640, D + 14], [300, D + 24], [-60, D + 84]], '#c9c2b4', { ink: true, depth: 500 });
  for (const x of [100, 1180]) poly([[x - 12, D + 50], [x + 12, D + 50], [x + 16, D + 150], [x - 16, D + 150]], '#b8b0a2', { ink: true });
  // A container ship underneath
  group(scroll(0, 600, 1800), () => { poly([[470, oy + 610], [810, oy + 610], [780, oy + 654], [500, oy + 654]], '#b8443a', { ink: true }); for (let i = 0; i < 8; i++) for (let r = 0; r < 2; r++) rect(500 + i * 30, oy + 582 - r * 26, 28, 26, ['#4fa3d1', '#f2994a', '#5aa64a', '#e0645a'][(i + r * 3) % 4], inkO); rect(756, oy + 560, 40, 50, '#f2f4f6', inkO); });
};

// Riding across: cables and one tower slide past, river far below.
export const phuMyDeck = (S, t0, dur) => {
  const oy = S.oy;
  sky(S, '#7fbfe8', '#ffe0b0', 520); circle(1080, oy + 150, 52, '#ffe08a');
  rect(-60, oy + 430, W + 120, 130, '#6fb0cc'); for (let i = 0; i < 40; i++) rect((i * 97) % 1300, oy + 440 + ((i * 31) % 90), 40, 3, '#b8e0ea', { r: 2 });
  group(scroll(t0, dur, -220), () => { for (let i = 0; i < 40; i++) { const hh = 14 + rnd(i) * 44; rect(i * 48 - 20, oy + 432 - hh, 40, hh, '#9fb4c8'); } for (const x of [300, 700, 1200]) { rect(x, oy + 360, 6, 72, '#d9603a'); rect(x - 40, oy + 356, 100, 6, '#d9603a'); } });
  group(scroll(t0, dur, -3000), () => {
    for (const x of [1500, 3300]) {
      poly([[x - 40, oy + 560], [x - 22, oy - 80], [x + 22, oy - 80], [x + 40, oy + 560]], '#e0dacd', { ink: true }); rect(x - 30, oy + 60, 60, 4, '#c4bcae'); rect(x - 34, oy + 240, 68, 4, '#c4bcae');
      for (let i = 0; i < 13; i++) for (const d of [-1, 1]) line(x + d * 20, oy - 60 + i * 12, x + d * (860 - i * 60), oy + 540, 6, '#fffaf0', { ink: true, stroke: '#b8ae9c', lw: 1 });
    }
    for (let i = 0; i < 64; i++) rect(-80 + i * 74, oy + 486, 7, 56, '#8a94a3', inkO);
    rect(-80, oy + 482, 4800, 8, '#b8c0cc', inkO); rect(-80, oy + 510, 4800, 6, '#b8c0cc');
  });
  rect(-60, oy + 538, W + 120, 240, '#7d8592'); rect(-60, oy + 534, W + 120, 14, '#c9c2b4', inkO);
  group(scroll(t0, dur, -5200), () => { for (let i = 0; i < 46; i++) rect(i * 160, oy + 660, 80, 9, '#ffffff'); });
};

// A bougainvillea in a patterned stone pot, and a leafy plant in a red bowl. (x, y) is the foot.
const stonePot = (x, y, k, flower, o = {}) => {
  bar(x, y - 60 * k, 60 * k, 6 * k, 4, '#7a5a3a', o);
  for (const [a, b, r] of [[-30, -130, 34], [28, -134, 34], [0, -160, 36], [-8, -108, 32], [34, -104, 24]]) circle(x + a * k, y + b * k, r * k, '#8fc46a', { ink: true, stroke: '#5f9448', lw: 2, ...o });
  for (let i = 0; i < 16; i++) circle(x + (rnd(i + x) * 110 - 54) * k, y - (96 + rnd(i * 3 + x) * 92) * k, 7 * k, i % 4 ? flower : '#ffffff', { ink: true, stroke: INK, lw: 1, ...o });
  poly([[x - 46 * k, y - 72 * k], [x + 46 * k, y - 72 * k], [x + 32 * k, y], [x - 32 * k, y]], '#b9ad98', { ink: true, ...o });
  rect(x - 50 * k, y - 78 * k, 100 * k, 14 * k, '#d6ccba', { r: 5 * k, ink: true, ...o });
  for (const a of [-24, 0, 24]) { circle(x + a * k, y - 42 * k, 9 * k, '#5a5248', o); circle(x + a * k, y - 42 * k, 5 * k, '#efe6d4', o); }
  rect(x - 36 * k, y - 22 * k, 72 * k, 6 * k, '#6a6054', o);
};
const redBowl = (x, y, k, o = {}) => {
  for (const [a, b, r] of [[-34, -62, 26], [32, -62, 26], [0, -80, 34], [-14, -56, 26], [16, -54, 26]]) circle(x + a * k, y + b * k, r * k, '#5fa04e', { ink: true, stroke: '#3f7a36', lw: 2, ...o });
  poly([[x - 48 * k, y - 46 * k], [x + 48 * k, y - 46 * k], [x + 26 * k, y], [x - 26 * k, y]], '#d9503a', { ink: true, ...o });
  rect(x - 54 * k, y - 54 * k, 108 * k, 12 * k, '#e8694f', { r: 5 * k, ink: true, ...o });
};

// Hiếu's townhouse villa with the coffee shop on the ground floor. Ground line oy+590.
export const villa = (S) => {
  const oy = S.oy, g = oy + 590;
  sky(S, '#9fd4f2', '#f4efe0', 600);
  // Neighbours
  rect(-60, g - 470, 230, 470, '#c4c8cf', { ink: true }); for (let r = 0; r < 4; r++) rect(20, g - 430 + r * 100, 90, 60, '#8fb0c4', inkO);
  rect(1120, g - 440, 220, 440, '#a8564a', { ink: true }); rect(1150, g - 400, 120, 80, '#8fb0c4', inkO); rect(1120, g - 230, 220, 230, '#d6d2cc', inkO);
  // Upper floors: white frames, terracotta cladding, grey cladding, red slats
  rect(170, g - 560, 950, 560, '#f4f1ec', { ink: true });
  rect(190, g - 600, 380, 46, '#7fa8c4', { ink: true }); rect(170, g - 560, 420, 34, '#fbfaf6', inkO);
  rect(190, g - 520, 390, 290, '#c98272', inkO); for (let i = 0; i < 9; i++) rect(190, g - 492 + i * 30, 390, 3, '#a8604f');
  rect(300, g - 480, 150, 120, '#e8e4dc', inkO); rect(312, g - 470, 126, 100, '#9fb8c4', inkO); line(375, g - 470, 375, g - 370, 4, '#ffffff');
  rect(600, g - 600, 150, 370, '#b4b2ae', inkO); for (let i = 0; i < 11; i++) rect(600, g - 572 + i * 32, 150, 3, '#8f8d89');
  rect(750, g - 600, 200, 370, '#fbfaf6', inkO); rect(790, g - 540, 84, 190, '#9fb8c4', inkO); line(832, g - 540, 832, g - 350, 4, '#ffffff');
  rect(770, g - 372, 130, 20, '#e8e4dc', inkO); rect(774, g - 440, 122, 70, '#d4ecf4', { ...inkO, opacity: 0.7 });
  for (let i = 0; i < 7; i++) rect(958 + i * 13, g - 590, 8, 360, '#b8483c', inkO); rect(1052, g - 600, 68, 370, '#7f9cb4', inkO);
  // Ground floor: the open shop, a folded gate, a roller door, a white fence
  rect(170, g - 236, 950, 236, '#8f8a86', { ink: true }); rect(170, g - 92, 950, 92, '#b0604c', inkO);
  rect(230, g - 214, 290, 214, '#3a3432', inkO); rect(246, g - 200, 258, 200, '#5a4a40');
  rect(262, g - 190, 90, 66, '#2b2624', inkO); text(307, g - 172, 'MENU', 18, '#ffe9a0'); for (let i = 0; i < 3; i++) rect(276, g - 158 + i * 11, 62, 4, '#d6cdbf');
  for (const x of [390, 450]) { rect(x - 1, g - 214, 3, 34, '#1d1a18'); circle(x, g - 172, 26, '#ffcf6a', { opacity: 0.35 }); circle(x, g - 172, 12, '#ffe9a0', inkO); }
  rect(366, g - 74, 136, 74, '#a8784a', inkO); rect(360, g - 84, 148, 14, '#c9986a', inkO); rect(384, g - 116, 40, 32, '#d6d9de', inkO); for (const x of [440, 462, 484]) rect(x, g - 100, 14, 16, '#ffffff', inkO);
  for (let i = 0; i < 4; i++) rect(522 + i * 16, g - 214, 16, 214, i % 2 ? '#4a4e55' : '#5a5e66', inkO);
  rect(588, g - 236, 34, 236, '#9a948e', inkO); rect(588, g - 92, 34, 92, '#b0604c', inkO);
  rect(622, g - 206, 330, 206, '#d9d0a8', inkO); for (let i = 0; i < 13; i++) rect(622, g - 190 + i * 15, 330, 2, '#bdb48c');
  rect(952, g - 236, 34, 236, '#9a948e', inkO);
  rect(986, g - 236, 134, 236, '#cfc9c0', inkO); for (let i = 0; i < 8; i++) rect(992 + i * 16, g - 130, 9, 130, '#ffffff', inkO); rect(986, g - 110, 134, 8, '#ffffff', inkO);
  // Paving and the street
  rect(-60, g - 6, W + 120, 220, '#b9b4ac'); for (let r = 0; r < 4; r++) for (let i = 0; i < 24; i++) rect(i * 58 - 60 + (r % 2) * 29, g + r * 24, 55, 21, (i + r) % 2 ? '#c4bfb6' : '#aea9a0', { r: 3 });
  rect(-60, g + 98, W + 120, 120, '#8f9298'); rect(-60, g + 92, W + 120, 10, '#d6d2cc', inkO);
  // Folded black awnings over the dark pergola
  for (const [x, w] of [[470, 190], [690, 190], [300, 130]]) for (let i = 0; i < w / 24; i++) circle(x + i * 24, g - 262, 15, i % 2 ? '#3a3c42' : '#4a4d54', { ink: true, stroke: INK, lw: 1.5 });
  rect(150, g - 280, 800, 12, '#3f434a', inkO);
  for (let i = 0; i < 36; i++) rect(150 + i * 27, g - 246, 18, 34, '#5a5f68', { ink: true, stroke: INK, lw: 1.2 });
  rect(140, g - 252, 990, 14, '#4a4f58', inkO); rect(140, g - 220, 990, 14, '#4a4f58', inkO);
  for (const x of [590, 1106]) rect(x, g - 210, 14, 214, '#5a5f68', inkO);
  // Sign
  rect(632, g - 262, 320, 74, '#2b2624', { r: 10, ink: true, depth: 400 }); rect(640, g - 254, 304, 58, '#3a302a', { r: 7, depth: 401 });
  text(792, g - 224, 'GAMIN COFFEE', 38, '#ffe9a0', { depth: 402 });
  // Pots and street trees
  redBowl(190, g + 18, 0.9); redBowl(660, g + 18, 0.9);
  for (const [i, x] of [780, 866, 950, 1034].entries()) stonePot(x, g + 30 - i * 5, 0.86, ['#ff5a7a', '#ffffff', '#e8365a', '#ff8ab0'][i]);
  tree(70, g + 24, 2.5, '#6fae58'); tree(1210, g + 24, 2.4, '#8cc46a');
};

// Its front terrace: under the pergola, the open shop behind and the street plants at the side.
export const terrace = (S) => {
  const oy = S.oy, f = oy + 520;
  rect(-60, oy - 60, W + 120, H + 120, '#cfc9c0');
  // Street side on the right
  rect(800, oy - 60, 600, 600, '#b8e2f2'); for (let i = 0; i < 8; i++) circle(820 + i * 70, oy + 300 + (i % 2) * 24, 78, i % 2 ? '#8cc46a' : '#79b45c'); rect(800, oy + 330, 600, 200, '#d6d2cc', inkO); for (let i = 0; i < 24; i++) rect(806 + i * 24, oy + 350, 13, 170, '#ffffff', inkO); rect(800, oy + 372, 600, 10, '#ffffff', inkO);
  // Shop front on the left
  rect(-60, oy + 60, 860, 470, '#9a948e', inkO); rect(-60, oy + 390, 860, 140, '#b0604c', inkO);
  rect(30, oy + 130, 400, 396, '#4a3e38', inkO); rect(46, oy + 146, 368, 380, '#6a5648');
  rect(70, oy + 166, 150, 110, '#2b2624', inkO); text(145, oy + 192, 'MENU', 26, '#ffe9a0'); for (let i = 0; i < 4; i++) { rect(88, oy + 214 + i * 15, 70, 5, '#d6cdbf'); rect(176, oy + 214 + i * 15, 26, 5, '#ffcf6a'); }
  for (const x of [270, 340]) { rect(x - 1, oy + 146, 3, 46, '#1d1a18'); circle(x, oy + 206, 34, '#ffcf6a', { opacity: 0.3 }); circle(x, oy + 206, 16, '#ffe9a0', inkO); }
  for (let i = 0; i < 4; i++) rect(432 + i * 18, oy + 130, 18, 396, i % 2 ? '#4a4e55' : '#5a5e66', inkO);
  rect(530, oy + 130, 250, 396, '#d9d0a8', inkO); for (let i = 0; i < 24; i++) rect(530, oy + 146 + i * 16, 250, 2, '#bdb48c');
  // Sign
  rect(540, oy + 150, 230, 64, '#2b2624', { r: 9, ink: true }); text(655, oy + 183, 'GAMIN COFFEE', 28, '#ffe9a0');
  // Pergola overhead
  rect(-60, oy - 60, W + 120, 120, '#e8f2f4'); for (let i = 0; i < 30; i++) rect(-60 + i * 48, oy - 60, 26, 110, '#5a5f68', inkO); rect(-60, oy + 44, W + 120, 22, '#4a4f58', inkO);
  for (const x of [810, 1250]) rect(x, oy + 60, 18, 470, '#5a5f68', inkO);
  // Floor
  rect(-60, f, W + 120, 260, '#b9b4ac'); for (let r = 0; r < 6; r++) for (let i = 0; i < 18; i++) rect(i * 80 - 60 + (r % 2) * 40, f + 4 + r * 42, 76, 38, (i + r) % 2 ? '#c4bfb6' : '#aea9a0', { r: 3 });
  for (const [x, c] of [[1010, '#ff5a7a'], [1120, '#ffffff'], [1210, '#e8365a']]) stonePot(x, f + 14, 0.95, c);
  rect(60, oy + 500, 1010, 26, '#b8845a', { r: 8, ink: true, depth: 700 }); rect(60, oy + 520, 1010, 14, '#94643f', { r: 5, ink: true, depth: 699 }); for (const x of [110, 1000]) rect(x, oy + 530, 26, 170, '#94643f', { ink: true, depth: 698 });
};

// A tall glass: fill colour, straw and a slice on the rim. (x, y) is its foot.
export const drink = (x, y, s, fill, o = {}) => {
  bar(x + 6 * s, y - 20 * s, 66 * s, 5 * s, 16, '#ff6a8a', { ink: true, stroke: INK, lw: 1, ...o });
  poly([[x - 20 * s, y - 60 * s], [x + 20 * s, y - 60 * s], [x + 14 * s, y], [x - 14 * s, y]], '#f4fbff', { ink: true, ...o });
  poly([[x - 18 * s, y - 46 * s], [x + 18 * s, y - 46 * s], [x + 13 * s, y - 3 * s], [x - 13 * s, y - 3 * s]], fill, o);
  for (const [a, b] of [[-6, -34], [5, -26]]) rect(x + (a - 5) * s, y + (b - 5) * s, 10 * s, 10 * s, '#ffffff', { opacity: 0.55, ...o });
  circle(x - 20 * s, y - 58 * s, 11 * s, '#ffc23a', { ink: true, stroke: INK, lw: 1.2, ...o });
};

// A bow hair clip centred on (x, y).
export const hairClip = (x, y, s, color, o = {}) => {
  for (const d of [-1, 1]) poly([[x, y], [x + d * 22 * s, y - 15 * s], [x + d * 25 * s, y + 13 * s]], color, { ink: true, stroke: INK, lw: 1.8, ...o });
  circle(x, y, 7 * s, '#fff3a0', { ink: true, stroke: INK, lw: 1.6, ...o });
};

const NEON = ['#ff6ab0', '#ffb04a', '#ffe14d', '#6aff9a', '#5ad0ff', '#b07aff'];
// The pedestrian bridge from the lake side: a long low arch with water curtains and the Crescent behind.
export const starWide = (S, t0, dur) => {
  const oy = S.oy;
  sky(S, '#0b0f30', '#4a3a7a', 470); stars(S, 60, 240); circle(1080, oy + 100, 34, '#fff4c2');
  towers(-40, 1330, oy + 400, 61, 190, '#2c2f62'); for (let i = 0; i < 12; i++) circle(i * 112 + 20, oy + 396, 36, '#1f4a42');
  rect(-60, oy + 400, W + 120, 380, '#101a44');
  for (let i = 0; i < 70; i++) for (let k = 0; k < 2; k++) rect((i * 83) % 1300 + k * 10, oy + 410 + ((i * 37) % 290), 20 + (i % 3) * 14, 4, ['#ffe27a', '#a8d8ff', '#ff9ab4'][i % 3], { r: 2, opacity: 0.5, when: cycle(t0, t0 + dur, 0.24, 2, k) });
  const y = (x) => oy + 470 - 70 * Math.sin((Math.PI * (x + 60)) / 1400);
  // Water curtains falling from the deck, colours running along
  for (let i = 0; i < 46; i++) { const x = 60 + i * 25; for (let k = 0; k < 6; k++) poly([[x - 5, y(x) + 14], [x + 5, y(x) + 14], [x + 15, oy + 590], [x - 3, oy + 590]], NEON[(i + k) % 6], { opacity: 0.42, when: cycle(t0, t0 + dur, 0.2, 6, k) }); }
  for (let i = 0; i < 46; i++) ellipse(68 + i * 25, oy + 592, 16, 5, '#ffffff', { opacity: 0.4 });
  for (const x of [200, 640, 1080]) poly([[x - 14, y(x)], [x + 14, y(x)], [x + 20, oy + 640], [x - 20, oy + 640]], '#8a92b4', { ink: true });
  const top = Array.from({ length: 29 }, (_, i) => [-60 + i * 50, y(-60 + i * 50)]);
  poly([...top, ...top.map(([x, b]) => [x, b + 18]).reverse()], '#c4cae0', { ink: true, depth: 500 });
  for (let i = 0; i < 70; i++) { const x = -40 + i * 20; for (let k = 0; k < 3; k++) circle(x, y(x) + 9, 4, ['#ffe9a0', '#ffffff', '#a8e0ff'][(i + k) % 3], { depth: 501, when: cycle(t0, t0 + dur, 0.22, 3, k) }); }
  for (let i = 0; i < 48; i++) { const x = -50 + i * 29; rect(x, y(x) - 26, 3, 28, '#dfe4f4', { depth: 480 }); } for (let i = 0; i < 28; i++) line(top[i][0], top[i][1] - 26, top[i + 1][0], top[i + 1][1] - 26, 4, '#dfe4f4', { depth: 480 });
  return (x) => y(x) - oy;
};

// On the deck, seen from the side: rail, starry floor, water curtain and lake behind. Feet at y = 620.
export const starDeck = (S, t0, dur, dx) => {
  const oy = S.oy;
  sky(S, '#0b0f30', '#52407f', 470); stars(S, 60, 260); circle(1050, oy + 110, 36, '#fff4c2');
  group(scroll(t0, dur, dx * 0.25), () => { towers(-40, 1900, oy + 430, 91, 200, '#2c2f62'); });
  rect(-60, oy + 428, W + 120, 150, '#121c4a'); for (let i = 0; i < 30; i++) rect((i * 91) % 1290, oy + 436 + ((i * 29) % 80), 36, 4, i % 2 ? '#ffe27a' : '#8fd0ff', { r: 2, opacity: 0.45 });
  group(scroll(t0, dur, dx), () => {
    for (let i = 0; i < 60; i++) { const x = -60 + i * 42; for (let k = 0; k < 6; k++) poly([[x, oy + 560], [x + 12, oy + 400], [x + 34, oy + 380], [x + 56, oy + 400], [x + 64, oy + 560], [x + 54, oy + 560], [x + 46, oy + 408], [x + 34, oy + 394], [x + 22, oy + 408], [x + 10, oy + 560]], NEON[(i + k) % 6], { opacity: 0.34, when: cycle(t0, t0 + dur, 0.2, 6, k) }); }
    for (let i = 0; i < 40; i++) rect(-60 + i * 66, oy + 462, 9, 104, '#c4cae0', inkO);
    for (const b of [460, 496, 530]) rect(-80, oy + b, 2700, b === 460 ? 11 : 5, '#e8ecf8', b === 460 ? inkO : {});
    rect(-80, oy + 562, 2700, 220, '#5f5a86'); for (let i = 0; i < 44; i++) line(-60 + i * 62, oy + 562, -90 + i * 62, oy + 780, 2.5, '#4f4a74');
    for (let i = 0; i < 130; i++) for (let k = 0; k < 3; k++) circle(-60 + ((i * 173) % 2640), oy + 580 + ((i * 59) % 150), 4.5, ['#fff3b0', '#ffffff', '#8fe0ff'][(i + k) % 3], { when: cycle(t0, t0 + dur, 0.26, 3, k) });
  });
};

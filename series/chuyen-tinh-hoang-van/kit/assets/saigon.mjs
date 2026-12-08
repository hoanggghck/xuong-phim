// Saigon landmarks, the double-decker bus and scooter rides (episode 4).
import { W, r2, rect, poly, circle, ellipse, text } from '../stage.mjs';
import { INK, bar, sparkle, cycle, rnd, mix } from '../props.mjs';
import { castIn } from '../cast.mjs';
import { scooter } from '../sets.mjs';
import { T, A } from '../timeline.mjs';
import { helmet } from './effects.mjs';

export const sky = (S, a, b, to = 560) => { const n = 18; for (let i = 0; i < n; i++) rect(-60, S.oy - 60 + (i * (to + 60)) / n, W + 120, (to + 60) / n + 1.5, mix(a, b, i / (n - 1))); };
export const stars = (S, n, y1) => { for (let i = 0; i < n; i++) circle(rnd(i + 5) * 1280, S.oy + rnd(i + 70) * y1, 1 + rnd(i) * 1.6, '#fff4c2'); };
export const scroll = (t0, dur, dx, easing = 'linear') => ({ drift: { at: r2(t0), for: dur, dx, dy: 0, easing } });
export const inkO = { ink: true, stroke: INK, lw: 1.6 };
export const arch = (x, y, w, hh, fill, o = {}) => poly([...Array.from({ length: 11 }, (_, i) => { const a = Math.PI * (i / 10); return [x - Math.cos(a) * w / 2, y - hh + w / 2 - Math.sin(a) * w / 2]; }), [x + w / 2, y], [x - w / 2, y]], fill, o);

// City Hall: cream French wings, red roofs, a clock tower in the middle.
export const cityHall = (x, y, s, lit) => {
  const wall = lit ? '#f7d98a' : '#f4e2ac', trim = '#fff8e4', roof = '#b8604a', win = lit ? '#fff3b0' : '#8a9ab0';
  const R = (a, b, w, hh, f, o = inkO) => rect(x + a * s, y + b * s, w * s, hh * s, f, o), P = (pts, f) => poly(pts.map(([a, b]) => [x + a * s, y + b * s]), f, inkO);
  R(-210, -130, 420, 130, wall); P([[-214, -130], [-190, -164], [190, -164], [214, -130]], roof);
  for (const a of [-184, 184]) { R(a - 36, -150, 72, 150, wall); P([[a - 40, -150], [a - 24, -196], [a + 24, -196], [a + 40, -150]], roof); R(a - 4, -214, 8, 20, trim); }
  for (let i = 0; i < 11; i++) { arch(x + (-170 + i * 34) * s, y - 12 * s, 18 * s, 46 * s, win, inkO); R(-178 + i * 34, -112, 16, 34, win); }
  R(-212, -70, 424, 7, trim);
  // Tower
  R(-44, -210, 88, 210, wall); R(-50, -216, 100, 10, trim); R(-28, -284, 56, 70, wall); circle(x, y - 248 * s, 18 * s, '#ffffff', inkO); bar(x, y - 248 * s, 13 * s, 2.5 * s, 0, INK); bar(x, y - 248 * s, 10 * s, 2.5 * s, 120, INK);
  P([[-32, -284], [-22, -316], [0, -340], [22, -316], [32, -284]], roof); R(-2, -372, 4, 34, '#8a5a36'); P([[2, -372], [30, -364], [2, -354]], '#d9302a'); sparkle(x + 12 * s, y - 363 * s, 4 * s, '#ffe14d');
  arch(x, y, 34 * s, 70 * s, '#8a5a36', inkO); R(-20, -190, 40, 50, win);
};

// Bitexco: a lotus bud of glass with a helipad sticking out near the top.
export const bitexco = (x, y, s, lit) => {
  const side = [[-46, 0], [-58, -150], [-62, -280], [-54, -400], [-36, -500], [-10, -580], [6, -600]], right = [[16, -580], [34, -500], [48, -400], [54, -280], [52, -150], [44, 0]];
  const P = (pts, f, o) => poly(pts.map(([a, b]) => [x + a * s, y + b * s]), f, o);
  P([...side, ...right], lit ? '#33528a' : '#8fb8d0', inkO);
  P([[-46, 0], [-58, -150], [-62, -280], [-54, -400], [-36, -500], [-10, -580], [-4, -560], [-22, -440], [-30, -280], [-26, -120], [-20, 0]], lit ? '#4a74b8' : '#b8dcea');
  for (let i = 0; i < 24; i++) { const yy = -18 - i * 22, w = 52 + 9 * Math.sin((i / 24) * 2.4) - (i > 16 ? (i - 16) * 6 : 0); if (w > 8) rect(x - w * s, y + yy * s, (w + w * 0.82) * s, 3 * s, lit ? (i % 3 ? '#ffe9a0' : '#8fd0ff') : '#6f9ab5', { opacity: 0.8 }); }
  // Helipad
  P([[40, -430], [64, -444], [60, -424], [44, -412]], '#7a8698', inkO); ellipse(x + 76 * s, y - 446 * s, 36 * s, 8 * s, lit ? '#ffd23f' : '#cfd6de', inkO);
  rect(x + 4 * s, y - 640 * s, 3 * s, 42 * s, '#9aa3b0'); if (lit) circle(x + 5.5 * s, y - 640 * s, 5 * s, '#ff4a44');
};

// Opera House: a tall arch over the steps, two wings, statues on top.
export const opera = (x, y, s, lit) => {
  const wall = lit ? '#f9dfa8' : '#f2dcc4', R = (a, b, w, hh, f, o = inkO) => rect(x + a * s, y + b * s, w * s, hh * s, f, o), P = (pts, f) => poly(pts.map(([a, b]) => [x + a * s, y + b * s]), f, inkO);
  R(-190, -150, 380, 150, wall); P([[-194, -150], [-160, -190], [160, -190], [194, -150]], '#c9725a');
  P([...Array.from({ length: 13 }, (_, i) => { const a = Math.PI * (i / 12); return [-Math.cos(a) * 104, -190 - Math.sin(a) * 84]; }), [104, 0], [-104, 0]], '#fff1d4');
  arch(x, y - 20 * s, 150 * s, 220 * s, lit ? '#ffe9a0' : '#c9a890', inkO); arch(x, y - 20 * s, 110 * s, 190 * s, lit ? '#f2b25a' : '#8f7a6a');
  for (const a of [-70, -24, 24, 70]) { R(a - 7, -130, 14, 112, '#fffaf0'); R(a - 10, -136, 20, 8, '#fffaf0'); }
  for (const a of [-160, -126, 126, 160]) { arch(x + a * s, y - 16 * s, 22 * s, 56 * s, lit ? '#fff3b0' : '#8a9ab0', inkO); R(a - 10, -130, 20, 38, lit ? '#fff3b0' : '#8a9ab0'); }
  for (const a of [-60, 60]) { circle(x + a * s, y - 268 * s, 9 * s, '#e8dcc8', inkO); R(a - 8, -260, 16, 26, '#e8dcc8'); }
  R(-120, -20, 240, 10, '#e0d0b8'); R(-136, -10, 272, 10, '#cfbea4');
  text(x, y - 216 * s, 'NHÀ HÁT THÀNH PHỐ', 17 * s, '#8a5a36');
};

// Notre-Dame: two brick bell towers with grey spires.
export const notreDame = (x, y, s, lit) => {
  const brick = lit ? '#d9704a' : '#b8583e', dark = '#96432e', R = (a, b, w, hh, f, o = inkO) => rect(x + a * s, y + b * s, w * s, hh * s, f, o), P = (pts, f, o = inkO) => poly(pts.map(([a, b]) => [x + a * s, y + b * s]), f, o);
  R(-66, -230, 132, 230, brick); P([[-70, -230], [0, -300], [70, -230]], brick); circle(x, y - 204 * s, 30 * s, '#fff1d4', inkO); circle(x, y - 204 * s, 22 * s, lit ? '#ffe27a' : '#7a8fb0', inkO);
  for (let i = 0; i < 6; i++) bar(x, y - 204 * s, 22 * s, 2.5 * s, i * 60, '#fff1d4');
  bar(x, y - 300 * s, 24 * s, 4 * s, 0, '#fff1d4'); R(-9, -320, 18, 4, '#fff1d4');
  for (const a of [-106, 106]) {
    R(a - 42, -340, 84, 340, brick); for (const b of [-340, -236, -140]) R(a - 46, b, 92, 8, '#fff1d4');
    for (const q of [-16, 16]) { arch(x + (a + q) * s, y - 250 * s, 20 * s, 70 * s, lit ? '#ffdf8f' : '#4a3a3a', inkO); arch(x + (a + q) * s, y - 154 * s, 20 * s, 62 * s, lit ? '#ffc46b' : '#4a3a3a', inkO); }
    P([[a - 46, -340], [a, -486], [a + 46, -340]], '#8a96a6'); P([[a - 46, -340], [a, -486], [a - 8, -340]], '#a6b1c0'); bar(x + a * s, y - 486 * s, 30 * s, 4 * s, 0, '#fff1d4'); R(a - 9, -508, 18, 4, '#fff1d4');
    for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) R(a - 32 + j * 34 + (i % 2) * 10, -126 + i * 20, 18, 3, dark, {});
  }
  for (const a of [-40, 0, 40]) arch(x + a * s, y, (a ? 30 : 38) * s, (a ? 78 : 98) * s, a ? '#6b3a2a' : '#4a2a1e', inkO);
  for (const a of [-106, 106]) arch(x + a * s, y, 34 * s, 74 * s, '#6b3a2a', inkO);
  R(-60, -140, 120, 6, '#fff1d4');
};

// Central Post Office: yellow, one great arch with a clock.
export const postOffice = (x, y, s, lit) => {
  const wall = lit ? '#ffd85a' : '#f2c65a', R = (a, b, w, hh, f, o = inkO) => rect(x + a * s, y + b * s, w * s, hh * s, f, o);
  R(-200, -150, 400, 150, wall); R(-206, -160, 412, 14, '#fff6dc'); R(-70, -196, 140, 196, wall);
  arch(x, y - 60 * s, 110 * s, 124 * s, '#fff6dc', inkO); arch(x, y - 60 * s, 86 * s, 106 * s, lit ? '#fff3b0' : '#7aa88f', inkO);
  circle(x, y - 170 * s, 15 * s, '#ffffff', inkO); bar(x, y - 170 * s, 10 * s, 2 * s, 0, INK); bar(x, y - 170 * s, 8 * s, 2 * s, 180, INK);
  R(-60, -60, 120, 60, '#fff6dc'); for (const a of [-36, 0, 36]) arch(x + a * s, y, 24 * s, 48 * s, '#5a8a6a', inkO);
  for (const a of [-172, -136, -100, 100, 136, 172]) { arch(x + a * s, y - 8 * s, 22 * s, 56 * s, lit ? '#fff3b0' : '#5a8a6a', inkO); R(a - 10, -124, 20, 40, lit ? '#fff3b0' : '#5a8a6a'); }
  text(x, y - 214 * s, 'BƯU ĐIỆN', 24 * s, '#5a4a1a', { outline: '#fff6dc', olw: 4 });
};
export const majestic = (x, y, s) => {
  const R = (a, b, w, hh, f, o = inkO) => rect(x + a * s, y + b * s, w * s, hh * s, f, o);
  R(-190, -290, 380, 290, '#f6e6c4'); R(-198, -300, 396, 14, '#fffaf0'); R(-60, -340, 120, 54, '#f6e6c4'); R(-66, -348, 132, 12, '#fffaf0');
  for (let r = 0; r < 4; r++) { R(-194, -226 + r * 58, 388, 5, '#fffaf0', {}); for (let c = 0; c < 8; c++) arch(x + (-160 + c * 46) * s, y + (-232 + r * 58) * s, 22 * s, 40 * s, (r + c) % 3 ? '#ffe27a' : '#8a7a6a', inkO); }
  R(-150, -58, 300, 12, '#c0504a'); for (const a of [-100, 0, 100]) arch(x + a * s, y, 44 * s, 46 * s, '#ffd98a', inkO);
  text(x, y - 316 * s, 'MAJESTIC', 24 * s, '#ff5a4a', { outline: '#fffaf0', olw: 4 });
};

// Landmark 81: a bundle of tubes stepping up to a spire.
export const landmark81 = (x, y, s) => {
  [[-48, 300, 24], [-26, 400, 26], [24, 360, 26], [46, 250, 22], [-2, 520, 30]].forEach(([a, hh, w], i) => {
    rect(x + (a - w / 2) * s, y - hh * s, w * s, hh * s, ['#3a5a8a', '#44679c', '#44679c', '#3a5a8a', '#5a82ba'][i], inkO);
    for (let k = 0; k < hh / 14; k++) rect(x + (a - w / 2 + 4) * s, y + (-hh + 8 + k * 14) * s, (w - 8) * s, 4 * s, k % 4 ? '#ffe9a0' : '#9ad0ff', { opacity: 0.85 });
  });
  rect(x - 4 * s, y - 580 * s, 4 * s, 62 * s, '#c9d6ea'); circle(x - 2 * s, y - 580 * s, 5 * s, '#ff5a5a');
};

// A row of lit towers along the bank.
export const towers = (x0, x1, y, seed, hMax, fill = '#2a3566') => {
  for (let x = x0, i = seed; x < x1; i++) { const w = 44 + rnd(i) * 46, hh = hMax * (0.35 + 0.65 * rnd(i + 40)); rect(x, y - hh, w, hh, mix(fill, '#4a5a9a', rnd(i + 9)), { ink: true, stroke: '#161c3c', lw: 1 }); for (let r = 0; r < hh / 18 - 1; r++) for (let c = 0; c < w / 16 - 1; c++) if (rnd(i * 31 + r * 7 + c) > 0.45) rect(x + 7 + c * 16, y - hh + 8 + r * 18, 8, 9, rnd(i + r + c) > 0.3 ? '#ffe27a' : '#a8d8ff'); x += w + 3; }
};
export const streetLamp = (x, y, hh, t) => {
  rect(x - 3, y - hh, 6, hh, '#3a3f52', inkO); rect(x - 3, y - hh, 34, 6, '#3a3f52', inkO); ellipse(x + 28, y - hh + 12, 12, 8, '#8a8a7a', inkO);
  const on = { when: [[t, 9999]] }; ellipse(x + 28, y - hh + 12, 12, 8, '#ffe27a', { ...inkO, ...on }); circle(x + 28, y - hh + 14, 34, '#ffe27a', { opacity: 0.28, ...on }); poly([[x + 16, y - hh + 18], [x + 40, y - hh + 18], [x + 90, y], [x - 34, y]], '#ffe9a0', { opacity: 0.16, ...on });
};

// The red open-top double-decker; (x, y) is the middle of its wheel line, dir the way it drives.
// Riders stand on the deck at deckY(y, s) and are hidden up to the chest by the rail (depth d).
export const deckY = (y, s) => y - 236 * s;
export const bus = (x, y, s, dir, d, o = {}) => {
  const X = (a) => x + a * s * dir, Y = (b) => y + b * s;
  const R = (a, b, w, hh, f, q = {}) => rect(Math.min(X(a), X(a + w)), Y(b), w * s, hh * s, f, { r: (q.r ?? 0) * s, ...q, depth: q.depth ?? d }), ink = { ink: true, stroke: INK, lw: 2.4 * Math.max(0.5, Math.min(1.2, s)) };
  const P = (pts, f, q = {}) => poly(pts.map(([a, b]) => [X(a), Y(b)]), f, { ...ink, ...q, depth: q.depth ?? d });
  const x0 = o.stairs ? -216 : -320;
  // Far rail and seats behind the riders
  R(-312, -300, 620, 14, '#a8221c', { ...ink, depth: d - 400 }); for (let i = 0; i < 6; i++) R(-190 + i * 84, -312, 34, 80, '#f2c24a', { ...ink, r: 10, depth: d - 399 });
  if (o.stairs) {
    R(-320, -310, 110, 284, '#6a1a18', { ...ink, depth: d - 398 });
    for (let i = 0; i < 9; i++) R(-312 + i * 11, -52 - i * 24, 34, 8, '#d9d9e0', { ...ink, lw: 1.2, depth: d - 397 });
    R(-320, -306, 12, 280, '#c62f28', ink);
  }
  // Lower deck, windows, upper deck panel
  P([[x0, -232], [320, -232], [326, -150], [326, -30], [x0, -30]], '#d9342c'); R(x0 + 10, -206, 316 - x0 - 24, 84, '#2c3a52', { ...ink, r: 10 });
  for (let i = 0; i < 6; i++) if (-296 + i * 100 > x0) { R(-296 + i * 100, -200, 84, 72, o.night ? '#ffe9a8' : '#bfe0f0', { r: 6 }); circle(X(-256 + i * 100), Y(-146), 15 * s, o.night ? '#b89a6a' : '#7fa8c0', { depth: d }); R(-272 + i * 100, -140, 34, 12, o.night ? '#b89a6a' : '#7fa8c0'); }
  P([[x0, -296], [326, -296], [326, -226], [x0, -226]], '#e8443a'); R(x0 + 6, -290, 312 - x0, 7, '#ff8a7a');
  R(x0 + 4, -232, 318 - x0, 10, '#ffd23f', {}); R(x0, -112, 324 - x0, 8, '#ffd23f', {});
  // Windscreen on the top deck, front and headlight
  P([[300, -296], [318, -342], [326, -342], [326, -296]], '#cfe9f7', { opacity: 0.75 });
  R(292, -206, 30, 84, o.night ? '#ffe9a8' : '#cfe9f7', { ...ink, r: 6 }); circle(X(318), Y(-60), 11 * s, '#fff4c2', { ...ink, depth: d });
  text(X(60), Y(-262), 'SÀI GÒN CITY TOUR', 34 * s, '#ffffff', { depth: d, outline: '#a8221c', olw: 5 * s });
  if (o.night) P([[326, -70], [640, -40], [640, 10], [326, -46]], '#fff4b8', { opacity: 0.3, stroke: '#fff4b8', lw: 0.5 });
  for (const a of [-200, 210]) { circle(X(a), Y(-34), 42 * s, '#262a33', { ...ink, depth: d }); circle(X(a), Y(-34), 20 * s, '#c9ccd2', { ...ink, depth: d }); for (let i = 0; i < 4; i++) bar(X(a), Y(-34), 18 * s, 4 * s, i * 90 + 20, '#6a6f7a', { depth: d }); }
  // Fairy lights on the rail at night
  if (o.night) for (let i = 0; i < 17; i++) if (-300 + i * 38 > x0) circle(X(-300 + i * 38), Y(-298), 5 * s, i % 2 ? '#ffe14d' : '#ff9ab4', { depth: d + 1 });
};

// A ride shot: the pair in the front row of a big bus, seen from the side.
export const BUS = { x: 560, y: 830, s: 1.15 };
export const riders = (S, dir, sfxName) => {
  const at = (a) => BUS.x + a * BUS.s * dir, y = deckY(BUS.y, BUS.s), facing = dir > 0 ? 'right' : 'left';
  const h = castIn(S, 'hBus', { idSuffix: sfxName, x: at(150), y, scale: 1.45, facing, expression: 'happy', shadow: false });
  const v = castIn(S, 'vBus', { idSuffix: sfxName, x: at(235), y: y + 6, scale: 1.25, facing, expression: 'happy', shadow: false });
  return [h, v];
};

// Wind streaks, right to left for a bus driving right.
export const wind = (S, t0, t1, n = 8, dir = 1) => { for (let i = 0; i < n; i++) rect(dir > 0 ? 1320 : -200, S.oy + 60 + rnd(i + 3) * 300, 90 + rnd(i) * 80, 4, '#ffffff', { r: 2, opacity: 0.55, depth: 3000, when: [[t0, t1]], drift: { at: r2(t0 - rnd(i + 8) * 0.9), for: 0.9, dx: -1600 * dir, dy: 0, easing: 'linear', loop: true } }); };

// Hair streaming behind Vân's head (dir as above), drawn just behind her.
export const flyHair = (S, x, y, t0, t1, dir = 1, k = 1) => { for (let p = 0; p < 4; p++) { const w = [0, 7, 2, -6][p]; for (const [a, b] of [[0, 0], [10, 16], [4, 32]]) poly([[x, y - 10 + a], [x - 34 * k * dir, y - 16 + a + w * 0.6], [x - (74 + b * 0.3) * k * dir, y - 4 + b + w], [x - 36 * k * dir, y + 6 + b * 0.8 + w * 0.5], [x, y + 18 + b * 0.5]], '#2b1e19', { ink: true, stroke: INK, lw: 1.5, depth: 562, when: cycle(t0, t1, 0.09, 4, p) }); } };

// A scooter ride with both riders; the street is drawn by `street`.
// helmets: [Vân's, Hoàng's] colours.
export const scooterRide = (S, id, base, x = 490, helmets = ['#ff9fbf', '#4a7bd0']) => {
  const oy = S.oy;
  const h = castIn(S, base[0], { idSuffix: id, x, y: 600, scale: 1.5, facing: 'right', expression: 'happy' });
  const v = castIn(S, base[1], { idSuffix: id, x: x - 82, y: 597, scale: 1.2, facing: 'right', expression: 'neutral', depthShift: 8 });
  for (const c of [h, v]) A(c, 'sit', { duration: 24 }, T);
  scooter(x - 10, oy + 600, 1.35, { depth: 606, color: '#d9413a' });
  helmet(x - 78, oy + 480, 1.15, helmets[0], { depth: 605.5 }); helmet(x + 6, oy + 452, 1.42, helmets[1], { depth: 602 });
  return [h, v];
};

// "Chuyện tình Hoàng & Vân", Tập 5: Lắc tay chữ Love.
// Usage: node series/chuyen-tinh-hoang-van/episodes/tap-5.gen.mjs
import {
  loadAudio, T, A, popK, springIn, screenK, actions, inSet, rect, INK, circle, heart, tint, poly, W, H, ellipse, text,
  cafeRoom, cafeTable, cafeChair, mark, newSet, castIn, musicBed, cut, fadeK, expr, cue, r2, cycle,
  sfx, hold, bar, CAM, shake, card, sparkle, cam, narrateK, clockFace, rnd, scooter, group, tree, say, writeFilm,
  burst, keep, setCur, hoangRoom, HROOM, mirrorRoom, MIRROR, pinkSet, vanRoom, VBED, woodSofa, VOICE,
} from '../kit/index.mjs';
import { tickBox, steam, sweat, helmet, cross, line } from '../kit/assets/effects.mjs';
import { park, leaves, benchPair } from '../kit/assets/gia-dinh-park.mjs';
import { chatPhone } from '../kit/assets/phone-chat.mjs';
import { sky, scroll, scooterRide, stars, streetLamp, wind } from '../kit/assets/saigon.mjs';
import * as nhaVan from '../kit/places/nha-van.mjs';

const EPISODE = 'tap-5';
loadAudio(EPISODE, {
  'Đã là người yêu rồi.': 'n01',
  'Sinh nhật đầu tiên thì phải chơi lớn.': 'n02',
  'Lựa 77 49 cái.': 'n03',
  'Cuối cùng chọn được cái đẹp nhất,': 'n04',
  'và vừa vặn tay Vân nhất.': 'n05',
  'Hoàng được làm remote hai ngày mỗi tuần.': 'n06',
  'Hai ngày đó… không phải để ngồi nhà.': 'n07',
  'Cuối tuần thì đơn giản: đi ăn, nói chuyện.': 'n08',
  'Vậy thôi mà vui.': 'n09',
  'Chở đi chở về cả trăm ngày.': 'n10',
  'Tới lúc phải chở Vân về một chỗ khác.': 'n11',
  'Cái này!': 'h01',
  'Em dậy chưa?': 'h02',
  'Cuối tuần này em về nhà anh, ra mắt bố mẹ nha.': 'h03',
  'Đúng gu của mình rồi đó.': 'v01',
  'Dậy rồi…': 'v02',
  'Đi thôi anh!': 'v03',
});

// ======================= HELPERS =======================
const SHOW = (c, at = T) => A(c, 'appear', { duration: 0.02 }, at);
const HIDE = (c, at = T) => A(c, 'disappear', { duration: 0.02 }, at);
// A word that slams in, in screen space.
const slam = (line, x, y, size, fill, a, until, outline = '#2b2350', olw = 14) => {
  [2.2, 1.5, 1.15, 0.94].forEach((k, i) => popK(line, x, y, size * k, fill, [[a + i * 0.05, a + (i + 1) * 0.05]], { outline, olw }));
  popK(line, x, y, size, fill, [[a + 0.2, until]], { outline, olw });
};
// Screen-space label on a white pill.
const pill = (line, x, y, w, size, fill, a, until) => springIn(a, until, (k, when) => {
  screenK(x - (w / 2) * k, y - size * 0.9 * k, w * k, size * 1.8 * k, '#ffffff', when, { r: size * 0.6 * k, ink: true, depth: 79990 });
  popK(line, x, y + 1, size * k, fill, when, { olw: 0.1 });
});
// A spoken line that is shown some other way (a text message): its clip plays, no bubble.
const voice = (line, at) => { const key = VOICE[line]; if (key) cue(key, at); };
// Screen space of the current shot, for shapes that popK/screenK do not cover.
const XS = (px) => CAM.x + (px - 640) / CAM.z, YS = (py) => CAM.y + (py - 360) / CAM.z;
const polyS = keep((pts, fill, o) => { setCur(0); poly(pts.map(([a, b]) => [XS(a), YS(b)]), fill, o); });
const circleS = keep((px, py, r, fill, o) => { setCur(0); circle(XS(px), YS(py), r / CAM.z, fill, o); });
// Speech-style bubble with no voice (chatter), in screen space.
const chat = (line, px, py, a, b, fill = '#ffffff') => springIn(a, b, (k, when) => {
  const w = (line.length * 15 + 44) * k, hh = 54 * k;
  polyS([[px - 12 * k, py + hh / 2 - 4], [px + 12 * k, py + hh / 2 - 4], [px - 6 * k, py + hh / 2 + 20 * k]], fill, { depth: 79989, when });
  screenK(px - w / 2, py - hh / 2, w, hh, fill, when, { r: 26 * k, ink: true, depth: 79990 });
  popK(line, px, py + 1, 28 * k, '#2f2f3a', when, { olw: 0.1 });
});
// A closed hand, with no arm: (x, y) is its middle.
const fist = (x, y, s, skin, o) => {
  rect(x - 25 * s, y - 21 * s, 50 * s, 44 * s, skin, { r: 17 * s, ink: true, ...o });
  for (const q of [-8, 2, 12]) rect(x + q * s, y - 10 * s, 3 * s, 15 * s, '#8a5a42', { r: 1.5, ...o });
  ellipse(x - 12 * s, y + 8 * s, 13 * s, 8 * s, skin, { ink: true, stroke: INK, lw: 1.8, ...o });
};
const SKIN_H = '#f2c9a0', SKIN_V = '#fde4d4';

// ---------- the birthday checklist, top left of the shot ----------
const LIST = ['hoa', 'quán ăn', 'quà'];
const tick = (px, py, a, b, spring) => {
  const draw = (k, when) => {
    screenK(px - 14 * k, py - 14 * k, 28 * k, 28 * k, '#3fb56a', when, { r: 6 * k, ink: true, depth: 79983 });
    polyS([[-9, 0], [-5, -4], [-2, 0], [6, -8], [10, -4], [-2, 8]].map(([u, v]) => [px + u * k, py + v * k]), '#ffffff', { depth: 79984, when });
  };
  if (spring) { springIn(a, b, draw); cue('s_ting', a, 0.6); } else draw(1, [[a, b]]);
};
const checklist = (a, b, done, fresh = []) => {
  const when = [[a, b]];
  screenK(28, 96, 236, 196, '#fffdf5', when, { r: 14, ink: true, depth: 79980 });
  screenK(92, 84, 108, 26, '#9aa3b0', when, { r: 8, ink: true, depth: 79981 });
  popK('CHECKLIST', 146, 136, 24, '#c0504a', when, { olw: 0.1 });
  LIST.forEach((l, i) => {
    const ly = 182 + i * 40;
    screenK(48, ly - 14, 28, 28, '#ffffff', when, { r: 6, ink: true, depth: 79982 });
    popK(l, 160, ly, 26, '#3b3b48', when, { olw: 0.1 });
    if (done.includes(i)) tick(62, ly, fresh.includes(i) ? a + 0.5 + fresh.indexOf(i) * 0.35 : a, b, fresh.includes(i));
  });
};

// ---------- heads-up display: drawn over every shot once the camera path is known ----------
const HUD = [];
const hud = (a, b, draw) => HUD.push([a, b, draw]);
const drawHud = (end) => {
  const ease = { linear: (t) => t, easeIn: (t) => t ** 3, easeOut: (t) => 1 - (1 - t) ** 3, easeInOut: (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2) };
  const moves = actions.filter((a) => a.do === 'camera').map((a, i) => [a, i]).sort((p, q) => p[0].at - q[0].at || p[1] - q[1]).map((p) => p[0]);
  // The camera of every frame, merged into windows [from, until, x, y, zoom] whose edges fall between frames.
  const wins = [];
  let base = { x: 640, y: 360, zoom: 1 }, next = 0, cur = null;
  for (let n = 0; n / 30 < end; n++) {
    const t = n / 30;
    while (next < moves.length && moves[next].at + moves[next].duration <= t) base = moves[next++].to;
    let c = base;
    const m = moves[next];
    if (m && m.at < t) { const u = (ease[m.easing] ?? ease.linear)((t - m.at) / m.duration); c = { x: base.x + (m.to.x - base.x) * u, y: base.y + (m.to.y - base.y) * u, zoom: base.zoom + (m.to.zoom - base.zoom) * u }; }
    if (cur && cur[2] === c.x && cur[3] === c.y && cur[4] === c.zoom) cur[1] = t + 0.02;
    else wins.push((cur = [t - 0.013, t + 0.02, c.x, c.y, c.zoom]));
  }
  inSet({ oy: 0 });
  for (const [a, b, draw] of HUD) for (const [p, q, x, y, z] of wins) {
    const s = Math.max(a, p), e = Math.min(b, q);
    if (e - s > 0.004) draw((px) => x + (px - 640) / z, (py) => y + (py - 360) / z, z, [[s, e]]);
  }
};
// The heart badge in the corner counts the bracelets tried at the gold shop: [time, label, bounce].
const CNT = [];
// A null label hides the badge from that moment on.
const counter = (label, at = T, bounce = true) => CNT.push([at, label, bounce]);
const badge = (k, label) => (X, Y, z, when) => {
  const o = { depth: 95000, when }, cx = 1172, cy = 72, ink = { ink: true, stroke: INK, lw: 2.5 / z };
  circle(X(cx), Y(cy), (50 * k) / z, '#ff6a9a', { opacity: 0.25, ...o });
  heart(X(cx), Y(cy + 2 * k), (38 * k) / z, '#ff4a7a', { ...o, ...ink });
  circle(X(cx - 14 * k), Y(cy - 11 * k), (5.5 * k) / z, '#ffffff', { opacity: 0.85, ...o });
  if (!label) return;
  const w = Math.max(150, label.length * 14 + 30);
  rect(X(cx - w / 2), Y(cy + 44), w / z, 36 / z, '#ffffff', { r: 18 / z, ...o, ...ink, depth: 95001 });
  text(X(cx), Y(cy + 63), label, 24 / z, '#d0306a', { depth: 95002, when });
};
const counterHud = (end) => CNT.sort((p, q) => p[0] - q[0]).forEach(([t0, label, bounce], i) => {
  const t1 = CNT[i + 1]?.[0] ?? end;
  const steps = bounce ? [...[0.5, 1.0, 1.4, 1.25, 1.1].map((k, n) => [t0 + n * 0.06, t0 + (n + 1) * 0.06, k]), [t0 + 0.3, t1, 1]] : [[t0, t1, 1]];
  if (label !== null) for (const [a, b, k] of steps) if (Math.min(b, t1) - a > 0.004) hud(a, Math.min(b, t1), badge(k, label));
});
// Days counting up quickly: labels spread evenly over [a, b].
const countUp = (a, b, nums, fmt) => nums.forEach((n, i) => counter(fmt(n), a + ((b - a) * i) / nums.length, i === nums.length - 1));

// ---------- props ----------
const GOLD = '#f2c14a', GOLDD = '#a8781a';
// Chain bracelet: gold links around an ellipse. o.shape picks the link: o (round), sq, tri, dia, heart.
const LINKS = ['o', 'sq', 'tri', 'dia', 'heart'];
const link = (x, y, r, fill, shape, o) => {
  const st = { ink: true, stroke: GOLDD, lw: Math.max(1, r / 4), ...o };
  if (shape === 'sq') rect(x - r, y - r, 2 * r, 2 * r, fill, { r: r * 0.25, ...st });
  else if (shape === 'tri') poly([[x, y - r * 1.2], [x + r * 1.1, y + r * 0.8], [x - r * 1.1, y + r * 0.8]], fill, st);
  else if (shape === 'dia') poly([[x, y - r * 1.3], [x + r, y], [x, y + r * 1.3], [x - r, y]], fill, st);
  else if (shape === 'heart') heart(x, y, r * 1.3, fill, st);
  else circle(x, y, r, fill, st);
};
const chain = (cx, cy, rx, ry, th, o = {}, from = 0, to = 1) => {
  const { shape = 'o', ...rest } = o, N = Math.max(14, Math.round((rx + ry) / Math.max(2.5, th * (shape === 'o' ? 0.9 : 1.25))));
  for (let i = Math.floor(from * N); i < Math.ceil(to * N); i++) { const a = (i / N) * Math.PI * 2; link(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, th, i % 2 ? GOLD : '#ffd970', shape, rest); }
};
const loveCharm = (cx, cy, s, o = {}) => {
  rect(cx - 30 * s, cy - 12 * s, 60 * s, 24 * s, GOLD, { r: 10 * s, ink: true, stroke: GOLDD, lw: 2 * s, ...o });
  text(cx, cy + 1 * s, 'love', 18 * s, '#8a5a10', { depth: o.depth, when: o.when });
};
const bulbIcon = (x, y, k, o) => {
  for (let i = 0; i < 8; i++) bar(x + Math.sin((i * Math.PI) / 4) * 50 * k, y - Math.cos((i * Math.PI) / 4) * 50 * k, 22 * k, 6 * k, i * 45, '#ffd23f', o);
  circle(x, y, 34 * k, '#ffe14d', { ink: true, ...o }); rect(x - 14 * k, y + 28 * k, 28 * k, 20 * k, '#9aa3b0', { r: 4, ink: true, ...o });
  circle(x - 10 * k, y - 10 * k, 8 * k, '#ffffff', { opacity: 0.8, ...o });
};
// Big bouquet; (x, y) is the bottom tip of the wrap. About 350*s tall.
const bouquet = (x, y, s, o = {}) => {
  const P = (pts) => pts.map(([a, b]) => [x + a * s, y + b * s]);
  const d = o.depth ?? 0, O = (k) => ({ ...o, depth: d + k * 0.01 });
  poly(P([[0, 0], [-150, -230], [-120, -300], [0, -250], [120, -300], [150, -230]]), '#ffffff', { ink: true, ...O(0) });
  for (let i = 0; i < 18; i++) circle(x + (-110 + (i % 6) * 44) * s, y + (-262 + Math.floor(i / 6) * 22) * s, 3 * s, '#dcdce6', O(1));
  for (const [a, b, r] of [[-100, -280, 34], [100, -280, 34], [-60, -335, 28], [70, -340, 28], [0, -360, 26], [-128, -250, 22], [128, -250, 22]]) ellipse(x + a * s, y + b * s, r * s, r * 0.55 * s, '#5aa64a', { ink: true, ...O(2) });
  const rose = (a, b, r, f) => { circle(x + a * s, y + b * s, r * s, f, { ink: true, ...O(3) }); circle(x + (a - 2) * s, y + (b - 2) * s, r * 0.62 * s, tint(f, 0.12), O(3.1)); circle(x + (a - 3) * s, y + (b - 3) * s, r * 0.3 * s, tint(f, 0.25), O(3.2)); };
  for (const [a, b, r] of [[-70, -282, 27], [0, -305, 31], [70, -284, 27], [-36, -250, 25], [38, -250, 25], [-104, -250, 21], [104, -250, 21]]) rose(a, b, r, '#f7a3b8');
  for (const [a, b, r] of [[-62, -326, 19], [52, -330, 19], [-118, -290, 17], [120, -292, 17]]) burst(x + a * s, y + b * s, r * s, '#ff8fb0', { stroke: '#c0507a', lw: 1.2, ...O(3) });
  for (const [a, b] of [[-22, -338], [22, -344], [-90, -312], [92, -314], [0, -268]]) {
    for (let i = 0; i < 6; i++) { const q = (i / 6) * Math.PI * 2; circle(x + (a + Math.cos(q) * 7) * s, y + (b + Math.sin(q) * 7) * s, 5 * s, '#ffffff', { ink: true, stroke: '#b8b8c0', lw: 1, ...O(3.3) }); }
    circle(x + a * s, y + b * s, 4 * s, '#ffd23f', O(3.4));
  }
  poly(P([[0, 8], [-122, -222], [-60, -206], [0, -216], [60, -206], [122, -222]]), '#e8508a', { ink: true, ...O(4) });
  poly(P([[0, 8], [-122, -222], [-70, -210], [-8, 0]]), '#f27aa8', O(4.1));
  rect(x - 48 * s, y - 122 * s, 96 * s, 24 * s, '#6f7a3a', { ink: true, ...O(5) });
  for (const k of [-1, 1]) poly(P([[k * 6, -110], [k * 34, -56], [k * 18, -54], [k * 2, -104]]), '#6f7a3a', { ink: true, ...O(5.05) });
  for (const k of [-1, 1]) ellipse(x + k * 26 * s, y - 132 * s, 24 * s, 12 * s, '#7d8a44', { ink: true, ...O(5.1) });
  circle(x, y - 132 * s, 9 * s, '#5a6630', { ink: true, ...O(5.2) });
  text(x, y - 109 * s, 'LOVE AT FIRST SIGHT', 7.5 * s, '#fff6d8', O(5.3));
};
// Die, 52*s wide; (x, y) is its centre.
const dice = (x, y, s, o = {}) => { rect(x - 26 * s, y - 26 * s, 52 * s, 52 * s, '#ffffff', { r: 9 * s, ink: true, ...o }); for (const [a, b] of [[-13, -13], [0, 0], [13, 13]]) circle(x + a * s, y + b * s, 5 * s, '#e0302a', o); };
// Glass jar; y is its bottom. The lid's bottom sits at y - 118*s.
const jarBody = (x, y, s, o = {}) => {
  rect(x - 50 * s, y - 110 * s, 100 * s, 110 * s, '#d9f0fa', { r: 16 * s, ink: true, ...o });
  rect(x - 40 * s, y - 100 * s, 12 * s, 80 * s, '#ffffff', { r: 6 * s, opacity: 0.7, ...o });
  rect(x - 54 * s, y - 118 * s, 108 * s, 12 * s, '#bfe0f0', { r: 5 * s, ink: true, ...o });
};
const jarLid = (x, y, s, o = {}) => { rect(x - 58 * s, y - 24 * s, 116 * s, 24 * s, '#2b2b30', { r: 8 * s, ink: true, ...o }); rect(x - 50 * s, y - 20 * s, 60 * s, 5 * s, '#5a5a64', { r: 2 * s, ...o }); rect(x - 20 * s, y - 34 * s, 40 * s, 12 * s, '#17171b', { r: 5 * s, ink: true, ...o }); };
const plasticCup = (x, y, s, o = {}) => {
  poly([[x - 16 * s, y - 50 * s], [x + 16 * s, y - 50 * s], [x + 12 * s, y], [x - 12 * s, y]], '#e8f6ff', { ink: true, stroke: '#9ab8c8', lw: 1.5, opacity: 0.85, ...o });
  rect(x - 13 * s, y - 36 * s, 26 * s, 30 * s, '#f2c27a', { opacity: 0.55, ...o });
  for (const [a, b] of [[-5, -30], [5, -24]]) rect(x + a * s - 5 * s, y + b * s, 10 * s, 9 * s, '#ffffff', { r: 2, opacity: 0.8, ...o });
};
// Slice of grilled meat.
const chunk = (x, y, s, o, deg = 0) => {
  const a = (deg * Math.PI) / 180, P = (pts) => pts.map(([u, v]) => [x + (u * Math.cos(a) - v * Math.sin(a)) * s, y + (u * Math.sin(a) + v * Math.cos(a)) * s]);
  poly(P([[-20, -10], [16, -13], [22, 4], [-16, 10]]), '#a85a36', { ink: true, stroke: INK, lw: 1.6 * Math.min(1.4, s), ...o });
  poly(P([[-18, -2], [19, -6], [20, 0], [-17, 4]]), '#f0cfa0', o);
};

// ======================= SETS =======================
const goldShop = (S) => {
  const oy = S.oy;
  rect(-40, oy - 40, W + 80, H + 80, '#f7e6c4');
  for (let i = 0; i < 8; i++) rect(20 + i * 170, oy + 130, 140, 280, '#f2d9a8', { r: 10 });
  rect(-40, oy + 100, W + 80, 14, '#d9a63a'); rect(-40, oy + 420, W + 80, 14, '#d9a63a');
  rect(420, oy + 22, 440, 70, '#b0182a', { r: 12, ink: true }); text(640, oy + 58, 'TIỆM VÀNG', 42, '#ffd23f', { outline: '#6a0a10', olw: 5 });
  // Wall cabinet behind the counter
  rect(740, oy + 150, 480, 240, '#7a1a22', { r: 10, ink: true }); rect(752, oy + 162, 456, 216, '#f6e9d8', { r: 6 });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { const bx = 790 + c * 74, by = oy + 200 + r * 66; ellipse(bx, by, 22, 10, GOLD, { ink: true, stroke: GOLDD, lw: 1.5 }); ellipse(bx, by, 14, 5, '#f6e9d8'); }
  for (let i = 0; i < 10; i++) sparkle(780 + rnd(i) * 420, oy + 180 + rnd(i + 9) * 180, 8, '#fff6c2', { when: cycle(T, T + 30, 0.3, 2, i % 2) });
  // Door on the left, spotlights
  rect(40, oy + 250, 170, 350, '#c9e6f2', { ink: true }); rect(118, oy + 250, 10, 350, '#8a6a3a'); circle(110, oy + 230, 12, '#ffd23f', { ink: true });
  for (const x of [380, 700, 1000]) { rect(x - 22, oy + 114, 44, 20, '#3a3a3a', { r: 6, ink: true }); poly([[x - 16, oy + 134], [x + 16, oy + 134], [x + 150, oy + 600], [x - 150, oy + 600]], '#fff3b0', { opacity: 0.16 }); }
  // Floor
  rect(-40, oy + 600, W + 80, 160, '#e8d2b0'); for (let i = 0; i < 12; i++) rect(i * 120 - 40, oy + 600, 3, 160, '#d4bb94');
  rect(-40, oy + 596, W + 80, 8, '#cdb28a');
  // Glass counter (covers the clerk's legs)
  const d = { depth: 650 };
  rect(600, oy + 556, 700, 90, '#8a3a2a', { ink: true, ...d }); rect(600, oy + 560, 700, 10, '#d9a63a', d);
  rect(610, oy + 446, 680, 110, '#dff3ff', { ink: true, opacity: 0.7, ...d });
  for (let i = 0; i < 4; i++) {
    rect(634 + i * 158, oy + 494, 138, 44, '#b0182a', { r: 6, ink: true, depth: 651 });
    for (let j = 0; j < 3; j++) { ellipse(658 + i * 158 + j * 44, oy + 510, 17, 8, GOLD, { ink: true, stroke: GOLDD, lw: 1.5, depth: 652 }); ellipse(658 + i * 158 + j * 44, oy + 511, 10, 3.5, '#b0182a', { depth: 653 }); }
  }
  for (let i = 0; i < 8; i++) sparkle(650 + i * 80, oy + 500 + (i % 2) * 20, 9, '#ffffff', { depth: 654, when: cycle(T, T + 30, 0.25, 2, i % 2) });
  rect(600, oy + 432, 700, 16, '#eaf8ff', { r: 4, ink: true, depth: 655 });
};
// The office tower on Nguyễn Bá Lân; night lights the windows and the street lamp.
const office = (S, night) => {
  const oy = S.oy;
  if (night) { sky(S, '#121636', '#3a3474', 620); stars(S, 24, 160); } else sky(S, '#6a6ab0', '#f6a478', 620);
  for (const [x, k] of [[60, 1.2], [330, 1.0], [1230, 1.1]]) tree(x, oy + 600, k, night ? '#3f6a4a' : '#6fae62');
  rect(420, oy + 10, 780, 600, night ? '#3a4466' : '#8a9ab8', { ink: true });
  for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) { const lit = night ? rnd(r * 7 + c) > 0.35 : rnd(r * 7 + c) > 0.6; rect(450 + c * 106, oy + 40 + r * 52, 78, 34, lit ? '#ffe9a0' : night ? '#283050' : '#c4d6ea', { r: 3 }); }
  rect(680, oy + 410, 260, 22, '#2f3a56', { ink: true }); rect(700, oy + 432, 220, 172, '#bfe0f0', { ink: true }); rect(808, oy + 432, 4, 172, '#6a7a96');
  if (night) rect(700, oy + 432, 220, 172, '#ffe9a0', { opacity: 0.45 });
  rect(-40, oy + 600, W + 80, 60, '#c9c3b8', { ink: true }); rect(-40, oy + 660, W + 80, 100, '#5a6070');
  for (let i = 0; i < 9; i++) rect(i * 160, oy + 700, 80, 7, '#d9dbe6');
  rect(196, oy + 300, 8, 300, '#6a7080', { ink: true }); rect(110, oy + 286, 180, 70, '#2f7a4a', { r: 8, ink: true });
  text(200, oy + 312, 'NGUYỄN BÁ LÂN', 20, '#ffffff'); text(200, oy + 338, 'Thảo Điền', 17, '#d8f0dc');
  streetLamp(370, oy + 600, 330, night ? 0 : 9999);
  if (night) rect(-60, oy - 60, W + 120, H + 120, '#1a1e4a', { opacity: 0.12, depth: 2500 });
};
// Manchenduel: cream paint over wood streaks up top, horizontal boards below, a wall bench and a table in front.
const SEAT = { h: 500, v: 770, y: 548 };
const restaurant = (S, o = {}) => {
  const oy = S.oy;
  rect(-40, oy - 40, W + 80, 380, '#f3e7d2');
  for (let i = 0; i < 16; i++) rect(i * 84 + rnd(i) * 40 - 30, oy - 40, 5 + rnd(i + 20) * 9, 370, '#e2c08a', { opacity: 0.4 });
  for (let i = 0; i < 50; i++) rect(rnd(i) * 1300 - 20, oy + rnd(i + 9) * 300, 8 + rnd(i + 3) * 36, 3, '#d9b07a', { opacity: 0.5, r: 1.5 });
  rect(-40, oy + 330, W + 80, 270, '#9a6a3e'); for (let r = 0; r < 8; r++) rect(-40, oy + 336 + r * 32, W + 80, 3, '#7a4f2a');
  rect(-40, oy + 322, W + 80, 14, '#7a4f2a', { ink: true });
  rect(460, oy + 54, 360, 74, '#7a4f2a', { r: 10, ink: true }); text(640, oy + 92, 'MANCHENDUEL', 34, '#ffe9b8'); text(640, oy + 152, 'thịt nướng', 24, '#a8774e');
  for (const lx of [230, 1050]) { rect(lx - 1.5, oy - 40, 3, 140, '#5a4a3a'); poly([[lx - 36, oy + 130], [lx + 36, oy + 130], [lx + 20, oy + 96], [lx - 20, oy + 96]], '#f6c46a', { ink: true }); circle(lx, oy + 150, 90, '#fff3c4', { opacity: 0.25 }); }
  if (o.clock) clockFace(1140, oy + 210, 44, 8, 0, { face: '#fffdf5' });
  // Wall bench
  rect(-40, oy + 512, W + 80, 26, '#b07a48', { ink: true }); rect(-40, oy + 538, W + 80, 64, '#8a5a36');
  rect(-40, oy + 600, W + 80, 160, '#c9b49a');
  // Table in front
  const d = { depth: 700 };
  rect(290, oy + 510, 700, 26, '#e3c38e', { r: 8, ink: true, ...d }); rect(300, oy + 536, 680, 220, '#c9a06a', { ink: true, ...d });
  for (let i = 0; i < 5; i++) rect(300, oy + 566 + i * 36, 680, 3, '#b08a56', d);
  if (o.cups !== false) for (const cx of [360, 920]) plasticCup(cx, oy + 520, 1.1, { depth: 702 });
};
// Vườn Lài: Vân's lane and gate (the same front as every episode), the street plate on her wall.
// open: the windows when the gate stands open; it is shut the rest of the time.
const DOOR = 975;
const alley = (S, mode, open = []) => {
  const oy = S.oy, night = mode === 'night', rain = mode === 'rain';
  const { gate, half } = nhaVan.front(S, { x0: DOOR - 105, x1: DOOR + 105 }, { time: night ? 'night' : rain ? 'rain' : 'day', bin: false });
  const shut = []; let t = 0;
  for (const [a, b] of open) { shut.push([t, a]); t = b; }
  shut.push([t, 9999]);
  gate(half, shut); if (open.length) gate(26, open);
  rect(720, oy + 330, 80, 34, '#2a5aa8', { r: 4, ink: true }); text(760, oy + 348, 'VƯỜN LÀI', 14, '#ffffff');
  if (night) { streetLamp(560, oy + 600, 300, 0); rect(-60, oy - 60, W + 120, H + 120, '#1a1e4a', { opacity: 0.12, depth: 2500 }); }
  if (rain) {
    for (let i = 0; i < 6; i++) ellipse(120 + i * 210, oy + 660 + (i % 2) * 40, 70, 12, '#7f8aa0', { opacity: 0.6 });
    for (let k = 0; k < 3; k++) for (let i = 0; i < 40; i++) bar(rnd(i + k * 50) * 1400 - 60, oy + rnd(i + 7 + k * 30) * 720, 34, 3, 200, '#d8e6ff', { opacity: 0.7, depth: 3000, when: cycle(T, T + 30, 0.08, 3, k) });
  }
};
// Street stall: the dish name on the sign; night for dinner.
const stall = (S, dish, night) => {
  const oy = S.oy;
  rect(-40, oy - 40, W + 80, H + 80, night ? '#3a3050' : '#f6d58a');
  if (!night) for (let i = 0; i < 6; i++) rect(80 + i * 200, oy + 90, 120, 130, '#cfe9f7', { ink: true });
  rect(300, oy + 30, 680, 110, '#c0302a', { r: 14, ink: true }); text(640, oy + 88, dish, 66, '#ffffff', { outline: '#7a1410', olw: 7 });
  for (let i = 0; i < 9; i++) poly([[i * 160 - 40, oy + 160], [i * 160 + 120, oy + 160], [i * 160 + 110, oy + 230], [i * 160 - 30, oy + 230]], i % 2 ? '#ffffff' : '#3f8fd0', { ink: true });
  if (night) for (let i = 0; i < 18; i++) circle(i * 76 + 10, oy + 244 + Math.sin(i) * 8, 7, i % 3 ? '#ffe27a' : '#ff9ab4', { ink: true });
  rect(-40, oy + 560, W + 120, 200, night ? '#5a5468' : '#c9c3b8'); rect(-40, oy + 552, W + 120, 10, '#a8a094');
  rect(110, oy + 400, 120, 150, '#c9ccd2', { r: 10, ink: true }); rect(100, oy + 390, 140, 18, '#a8acb4', { r: 6, ink: true }); steam(170, oy + 370, T, T + 30);
  rect(90, oy + 550, 160, 14, '#7a5a3a');
  // Stools and the low blue table
  for (const x of [470, 820]) { rect(x - 36, oy + 590, 72, 14, '#e0403a', { r: 6, ink: true, depth: 540 }); poly([[x - 30, oy + 604], [x + 30, oy + 604], [x + 38, oy + 660], [x - 38, oy + 660]], '#c8302a', { ink: true, depth: 539 }); }
  rect(540, oy + 520, 200, 18, '#3f7fd0', { r: 6, ink: true, depth: 700 }); for (const x of [552, 716]) rect(x, oy + 538, 12, 120, '#2f62a8', { ink: true, depth: 699 });
  if (dish === 'BÁNH MÌ') for (const x of [590, 690]) { ellipse(x, oy + 516, 42, 9, '#ffffff', { ink: true, depth: 702 }); ellipse(x, oy + 506, 40, 13, '#e0a050', { ink: true, depth: 703 }); for (const q of [-16, 0, 16]) bar(x + q, oy + 500, 10, 3, 60, '#b8762a', { depth: 704 }); }
  else {
    const broth = { PHỞ: '#e8c890', 'HỦ TIẾU': '#f2e2b8', 'BÚN BÒ': '#e0703a', 'CƠM TẤM': '#ffffff' }[dish] ?? '#e8c890';
    for (const x of [590, 690]) { poly([[x - 40, oy + 494], [x + 40, oy + 494], [x + 24, oy + 520], [x - 24, oy + 520]], '#ffffff', { ink: true, depth: 702 }); ellipse(x, oy + 494, 40, 9, broth, { ink: true, depth: 703 }); for (const q of [-12, 6]) ellipse(x + q, oy + 492, 7, 3, dish === 'CƠM TẤM' ? '#c0602a' : '#6fb35f', { depth: 704 }); }
    if (!night) { steam(590, oy + 470, T, T + 30); steam(690, oy + 470, T, T + 30); }
  }
};

// ======================= Hồi 1 — Món quà =======================
// Cảnh 1 — Mở đầu (0:00–0:08): the last frame of episode 4, then the title.
mark('c1');
{
  const S = newSet('park1'), oy = S.oy, TT = 2.8, end = 8.2;
  park(S, 0, 0, true); leaves(S, 0, TT + 0.8, 10);
  const [h, v] = benchPair(S, '1', 610);
  expr(h, 'happy', 0); expr(v, 'happy', 0);
  for (let i = 0; i < 9; i++) group({ when: [[0, TT + 0.8]], drift: { at: r2(-(i % 3) * 0.9), for: 2.7, dx: i % 2 ? 40 : -40, dy: -260, easing: 'linear', loop: true } }, () => heart(470 + i * 24, oy + 320, 10 + (i % 3) * 4, i % 2 ? '#ff6a9a' : '#ff9ab4', { depth: 3000, opacity: 0.85 }));
  musicBed('m_love', 0.22);
  cut(S);
  fadeK('#000000', 1, 0, 0, 0.5, 99000);
  fadeK('#fff6ec', 0, 1, TT, 0.6, 79000);
  screenK(-20, -20, W + 40, H + 40, '#fff6ec', [[TT + 0.6, end + 1]], { depth: 79000 });
  for (let i = 0; i < 14; i++) group({ when: [[TT + 0.6, end]], drift: { at: r2(TT - rnd(i) * 3), for: 3.2, dx: 0, dy: -820, easing: 'linear', loop: true } }, () => heart(50 + i * 90, oy + 780, 12 + (i % 3) * 6, i % 2 ? '#ffc2d4' : '#ffe0a8', { depth: 79001 }));
  const t = TT + 0.8;
  springIn(t, end, (k, when) => {
    const R = (px, py, w, hh, fill, o = {}) => screenK(640 + (px - w / 2) * k, 330 + (py - hh / 2) * k, w * k, hh * k, fill, when, { ...o, r: (o.r ?? 0) * k, depth: 79990 });
    R(0, 0, 1010, 360, '#ffffff', { r: 40, ink: true });
    popK('CHUYỆN TÌNH HOÀNG VÂN', 640, 330 - 104 * k, 70 * k, '#e0645a', when, { olw: 0.1 });
    R(0, -6, 180, 54, '#f2994a', { r: 27 });
    popK('TẬP 5', 640, 330 - 5 * k, 36 * k, '#ffffff', when, { outline: '#c06a2a', olw: 4 });
    popK('LẮC TAY CHỮ LOVE', 640, 330 + 98 * k, 84 * k, '#d98a1a', when, { outline: '#fff3c4', olw: 8 });
  });
  sfx('s_ting', t, 0.6);
  musicBed('m_main', 0.16, TT + 0.6);

  fadeK('#ffffff', 0, 1, end - 0.3, 0.3, 99500, 6);
  hold(end);
}

// Cảnh 2 — Kế hoạch mới (0:08–0:20)
mark('c2');
{
  const S = newSet('room2'), oy = S.oy, t0 = T;
  hoangRoom(S);
  const h = castIn(S, 'hHome', { idSuffix: '2', x: HROOM.x, y: HROOM.y, scale: 1.7, facing: 'right', expression: 'thinking' });
  A(h, 'sit', { duration: 14 }, t0);
  cut(S, 620, 380, 1.25);
  fadeK('#ffffff', 1, 0, t0, 0.3, 99000);
  pill('Cuối tháng 4', 190, 80, 220, 32, '#e0702a', t0 + 0.2, t0 + 1.7);
  cue('s_typing', t0 + 0.2, 0.4, { loop: true, len: 1.4 });
  hold(1.7);
  // The laptop: the file blown up in episode 4 pulls itself back together
  const p0 = T, R = p0 + 0.3, FN = p0 + 1.9, CL = p0 + 2.8, CU = p0 + 4.2, end = p0 + 7.4;
  const c = card((x, y) => {
    rect(x - 20, y - 20, W + 40, H + 40, '#cfd8e6');
    rect(x + 150, y + 40, 980, 610, '#2a2f3a', { r: 30, ink: true }); rect(x + 180, y + 70, 920, 550, '#f4f7fb', { r: 10 });
    rect(x + 180, y + 70, 920, 44, '#dfe6f0', { r: 10 }); for (let i = 0; i < 3; i++) circle(x + 210 + i * 26, y + 92, 8, ['#ff6a5a', '#ffd23f', '#5ad07a'][i]);
    const fx = x + 260, fy = y + 150, q = 22, N = 10, M = 13;
    for (let r = 0; r < M; r++) for (let col = 0; col < N; col++) {
      const sx = x + 200 + rnd(r * 13 + col) * 880, sy = y + 130 + rnd(r * 7 + col + 99) * 460, f = r < 3 ? '#e0304a' : (r * 5 + col * 3) % 7 === 0 ? '#3b3b48' : '#ffffff';
      group({ when: [[R, R + 1.25]], drift: { at: r2(R + 0.05), for: 1.1, dx: r2(fx + col * q - sx), dy: r2(fy + r * q - sy), easing: 'easeOut' } }, () => rect(sx, sy, q - 1, q - 1, f, { ink: true, stroke: '#c8ccd6', lw: 1 }));
    }
    const iw = [[R + 1.2, 9999]];
    rect(fx, fy, N * q, M * q, '#ffffff', { ink: true, lw: 3, when: iw }); rect(fx, fy, N * q, 66, '#e0304a', { when: iw });
    text(fx + (N * q) / 2, fy + 140, 'OPERATION', 30, '#3b3b48', { when: iw }); text(fx + (N * q) / 2, fy + 200, '2/5', 56, '#e0304a', { when: iw });
    text(x + 770, y + 180, 'OPERATION 2/5', 52, '#3b3b48', { when: [[R + 1.3, 9999]] });
    springIn(FN, 9999, (k, when) => text(x + 770, y + 248, '— BẢN SINH NHẬT', 46 * k, '#e0702a', { when, outline: '#ffffff', olw: 6 }));
    LIST.forEach((l, i) => { const ly = y + 370 + i * 74, w = [[CL + i * 0.3, 9999]]; tickBox(x + 620, ly, 1.35, { when: w }, []); text(x + 660, ly + 2, l, 42, '#3b3b48', { align: 'left', when: w }); });
    rect(x + 590, y + 500, 330, 64, '#ffd23f', { r: 12, opacity: 0.4, when: [[CU + 1.2, 9999]] });
    group({ when: [[CU, 9999]], drift: { at: r2(CU), for: 1.1, dx: -230, dy: 220, easing: 'easeInOut' } }, () => poly([[0, 0], [0, 40], [11, 30], [20, 48], [28, 44], [19, 27], [33, 27]].map(([a, b]) => [x + 960 + a, y + 300 + b]), '#ffffff', { ink: true, stroke: INK, lw: 2.5 }));
  });
  cam(c.x, c.y, 1); cam(c.x, c.y, 1.06, 7.2, 'linear', p0 + 0.02);
  cue('s_whoosh', R, 0.5); cue('s_ting', R + 1.2, 0.6); cue('s_pop', FN, 0.6);
  narrateK(['"Đã là người yêu rồi.', 'Sinh nhật đầu tiên thì phải chơi lớn."'], p0 + 0.6, [2.6, 3.6]);
  hold(end - p0);
  // The idea
  inSet(S); cut(S, 560, 360, 1.5);
  const b0 = T;
  expr(h, 'surprised', b0); A(h, 'startle', { duration: 0.6 }, b0);
  springIn(b0 + 0.1, b0 + 3.6, (k, when) => bulbIcon(500, oy + 230, k, { depth: 3000, when }));
  cue('s_bulb', b0 + 0.1, 0.9);
  slam('LẮC TAY VÀNG!', 900, 200, 78, '#ffd23f', b0 + 0.5, b0 + 3.6, '#8a5a10', 16); cue('s_drum', b0 + 0.5, 0.8); shake(b0 + 0.55, 6);
  expr(h, 'happy', b0 + 0.6); A(h, 'cheer', { duration: 1.6 }, b0 + 0.7);
  hold(3.6);
}

// Cảnh 3 — Tiệm vàng (0:20–0:50)
mark('c3');
{
  const S = newSet('shop3'), oy = S.oy, t0 = T;
  goldShop(S);
  const cl = castIn(S, 'clerk', { x: 980, y: 560, scale: 1.45, facing: 'left', expression: 'happy' });
  const h = castIn(S, 'hShop', { x: -90, y: 640, scale: 1.6, facing: 'right', expression: 'happy' });
  cut(S); fadeK('#ffffff', 1, 0, t0, 0.3, 99000);
  musicBed('m_flash', 0.18);
  A(h, 'walk', { to: { x: 470, y: oy + 640 }, duration: 1.7 }, t0 + 0.1); cue('s_ting', t0 + 0.2, 0.5);
  A(cl, 'wave', { duration: 1.0 }, t0 + 1.0);
  pill('Tiệm vàng', 640, 670, 200, 30, '#b0182a', t0 + 0.3, t0 + 2.2);
  hold(2.2);
  // Detective mode
  cut(S, 560, 360, 1.7);
  const d0 = T;
  expr(h, 'fierce', d0); A(h, 'think', { duration: 2.8 }, d0 + 0.1);
  springIn(d0 + 0.4, d0 + 1.2, (k, when) => { sparkle(508, oy + 428, 30 * k, '#ffffff', { ink: true, depth: 3000, when }); sparkle(476, oy + 428, 18 * k, '#ffffff', { ink: true, depth: 3000, when }); });
  cue('s_ting', d0 + 0.4, 0.7); cue('s_tense', d0 + 0.3, 0.5);
  popK('lóe!', 640, 200, 44, '#4a7bd0', [[d0 + 0.4, d0 + 1.3]], { olw: 9 });
  for (let k = 0; k < 2; k++) popK('soi… soi…', 380, 640 - k * 8, 36, '#3b3b48', cycle(d0 + 1.2, d0 + 3.0, 0.3, 2, k), { olw: 8 });
  pill('(chế độ thám tử)', 880, 660, 330, 30, '#3a4a6a', d0 + 0.8, d0 + 3.0);
  hold(3.0);
  // Montage: every bracelet slides down to her elbow
  const m0 = T, TRY = 1.55, NT = 5, FAST = m0 + NT * TRY, mEnd = FAST + 2.4;
  const c = card((x, y) => {
    rect(x - 20, y - 20, W + 40, H + 40, '#7a0f1a'); circle(x + 380, y + 380, 330, '#a01a2a', { opacity: 0.6 });
    rect(x + 720, y + 60, 500, 600, '#fff6e6', { r: 24, ink: true });
    text(x + 970, y + 104, 'CỔ TAY VÂN', 36, '#c0504a');
    // Forearm upright: small hand on top, wrist, elbow at the bottom
    poly([[x + 950, y + 290], [x + 990, y + 290], [x + 1014, y + 600], [x + 926, y + 600]], SKIN_V, { ink: true, lw: 3, stroke: INK });
    rect(x + 940, y + 170, 60, 110, SKIN_V, { r: 26, ink: true, lw: 3, stroke: INK });
    for (let i = 0; i < 4; i++) rect(x + 944 + i * 14, y + 140, 11, 48, SKIN_V, { r: 5, ink: true, stroke: INK, lw: 1.5 });
    text(x + 1090, y + 300, '← cổ tay', 24, '#8a6a5a'); text(x + 1100, y + 590, '← khuỷu tay', 24, '#8a6a5a');
    for (let i = 0; i < NT; i++) {
      const a = m0 + i * TRY, rx = 120 + (i % 3) * 22, th = 9 + i * 1.6;
      springIn(a, a + TRY, (k, when) => chain(x + 380, y + 370, rx * k, rx * 0.52 * k, th * k, { when, depth: 10, shape: LINKS[i % 5] }));
      group({ when: [[a + 0.35, a + TRY]], drift: { at: r2(a + 0.55), for: 0.45, dx: 0, dy: 290, easing: 'easeIn' } }, () => chain(x + 970, y + 300, 62, 16, 5, { depth: 12, shape: LINKS[i % 5] }));
      text(x + 1110, y + 470, 'tuột!', 44, '#e0302a', { depth: 14, when: [[a + 1.0, a + TRY]], outline: '#ffffff', olw: 8 });
      cross(x + 380, y + 370, 150, 110, 22, a + 1.0, a + TRY, { depth: 20 });
    }
    // Fast forward: bracelets flipping by
    for (let k = 0; k < 4; k++) chain(x + 380, y + 370, 110 + k * 16, 58 + k * 8, 8 + k * 2, { depth: 10, shape: LINKS[(k + 1) % 5], when: cycle(FAST, mEnd, 0.08, 4, k) });
    for (let k = 0; k < 2; k++) text(x + 380, y + 640 - k * 8, 'vèo vèo vèo', 50, '#ffe14d', { depth: 30, outline: '#5a0a10', olw: 10, when: cycle(FAST, mEnd, 0.2, 2, k) });
  });
  cam(c.x, c.y, 1);
  for (let i = 0; i < NT; i++) { counter(`Đã thử: ${i + 1}`, m0 + i * TRY + 0.05); cue('s_pop', m0 + i * TRY, 0.5); cue('s_boing', m0 + i * TRY + 0.6, 0.5); cue('s_fail', m0 + i * TRY + 1.0, 0.35); }
  countUp(FAST, FAST + 1.5, [9, 14, 20, 28, 36, 45, 52, 60, 68, 74], (n) => `Đã thử: ${n}`);
  counter('Đã thử: 77 49', FAST + 1.6); cue('s_ff', FAST, 0.5); cue('s_drum', FAST + 1.6, 0.8);
  hold(mEnd - m0);
  // Sweating, and a frozen smile
  inSet(S); cut(S, 720, 360, 1.2);
  const w0 = T;
  expr(h, 'scared', w0); A(h, 'tremble', { duration: 2.4 }, w0);
  for (let k = 0; k < 3; k++) sweat(420 + k * 30, oy + 370 + (k % 2) * 16, 1.4, { depth: 3000, when: cycle(w0, w0 + 2.6, 0.3, 3, k) });
  A(cl, 'tremble', { duration: 2.4 }, w0); expr(cl, 'happy', w0);
  popK('(cười đơ)', 1010, 170, 34, '#b0182a', [[w0 + 0.4, w0 + 2.6]], { olw: 8 });
  popK('77 49 cái rồi…', 470, 170, 40, '#3b3b48', [[w0 + 0.2, w0 + 2.6]], { olw: 9 });
  hold(2.6);
  // The one
  const f0 = T;
  const c2 = card((x, y) => {
    rect(x - 20, y - 20, W + 40, H + 40, '#7a0f1a');
    for (let k = 0; k < 2; k++) for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2 + k * 0.17, at = (q) => [x + 640 + Math.sin(q) * 1000, y + 380 - Math.cos(q) * 1000]; poly([[x + 640, y + 380], at(a), at(a + 0.09)], '#ffe9a0', { opacity: 0.22, when: cycle(f0, f0 + 9, 0.25, 2, k) }); }
    ellipse(x + 640, y + 470, 300, 90, '#b0182a', { ink: true }); ellipse(x + 640, y + 455, 270, 70, '#c8283a');
    chain(x + 640, y + 400, 150, 70, 5.5, { depth: 5 });
    loveCharm(x + 640, y + 478, 1.6, { depth: 6 });
    for (let i = 0; i < 6; i++) sparkle(x + 470 + i * 70, y + 330 + (i % 2) * 140, 18, '#ffffff', { ink: true, depth: 8, when: cycle(f0, f0 + 9, 0.2, 2, i % 2) });
  });
  cam(c2.x, c2.y, 1.0); cam(c2.x, c2.y, 1.12, 2.8, 'easeOut', f0 + 0.02);
  popK('tèng!', 640, 140, 64, '#ffe14d', [[f0 + 0.3, f0 + 2.8]], { outline: '#5a0a10', olw: 12 }); cue('s_ting', f0 + 0.3, 1);
  hold(2.8);
  inSet(S); cut(S, 640, 360, 1.25);
  const k0 = T;
  expr(h, 'fierce', k0); A(h, 'gesture', { duration: 1.2 }, k0 + 0.1);
  say(h, 'Cái này!', 1.4, { at: k0 + 0.1 });
  slam('CHỐT!', 860, 200, 120, '#ffe14d', k0 + 1.5, k0 + 3.8, '#8a1410', 18); cue('s_drum', k0 + 1.5, 1); shake(k0 + 1.55, 9);
  expr(h, 'happy', k0 + 1.6); expr(cl, 'happy', k0 + 1.6); A(cl, 'nod', { duration: 1 }, k0 + 1.7);
  checklist(k0 + 1.9, k0 + 3.8, [2], [2]);
  musicBed('m_main', 0.16, k0 + 1.5);
  counter(null, k0 + 3.0);
  hold(3.8);
}

// Cảnh 4 — Tập ảo thuật (0:50–1:10)
mark('c4');
{
  // The diagram
  const b0 = T, step = (i) => b0 + 0.8 + i * 1.3, end = b0 + 6.6;
  const c = card((x, y) => {
    rect(x - 20, y - 20, W + 40, H + 40, '#2a5a9a');
    for (let i = 0; i < 33; i++) rect(x + i * 40, y - 20, 1.5, H + 40, '#3f6fb0'); for (let i = 0; i < 19; i++) rect(x - 20, y + i * 40, W + 40, 1.5, '#3f6fb0');
    text(x + 640, y + 70, 'BẢN VẼ KỸ THUẬT', 46, '#ffffff'); text(x + 640, y + 116, '(màn ảo thuật sinh nhật)', 26, '#bfd8ff');
    const L = { ink: true, stroke: '#ffffff', lw: 4 }, B = '#2a5a9a';
    const cx = [180, 490, 800, 1100].map((v) => x + v), by = y + 480;
    const parts = [
      (when) => { rect(cx[0] - 70, by - 160, 140, 140, B, { r: 20, ...L, when }); chain(cx[0], by - 90, 40, 20, 4, { when }); text(cx[0], by + 50, 'lắc tay → xúc xắc', 26, '#ffffff', { when }); },
      (when) => { rect(cx[1] - 60, by - 150, 120, 150, B, { r: 18, ...L, when }); rect(cx[1] - 22, by - 50, 44, 44, B, { r: 8, ...L, when }); for (const k of [-1, 1]) for (let i = 0; i < 3; i++) bar(cx[1] + k * (86 + i * 12), by - 110 + i * 22, 22, 5, k * 90, '#ffffff', { when }); text(cx[1], by + 50, 'lắc hũ', 26, '#ffffff', { when }); },
      (when) => { rect(cx[2] - 60, by - 150, 120, 150, B, { r: 18, ...L, when }); rect(cx[2] - 70, by - 178, 140, 28, B, { r: 8, ...L, when }); rect(cx[2] - 22, by - 148, 44, 44, B, { r: 8, ...L, when }); for (const k of [-1, 1]) rect(cx[2] + k * 24 - 9, by - 236, 18, 50, k < 0 ? '#e0403a' : '#ffffff', { ink: true, when }); rect(cx[2] - 33, by - 250, 66, 18, '#e0403a', { r: 9, ink: true, when }); text(cx[2], by + 50, 'nam châm hút', 26, '#ffffff', { when }); },
      (when) => { rect(cx[3] - 60, by - 150, 120, 150, B, { r: 18, ...L, when }); rect(cx[3] - 70, by - 260, 140, 28, B, { r: 8, ...L, when }); rect(cx[3] - 22, by - 230, 44, 44, B, { r: 8, ...L, when }); chain(cx[3], by - 26, 40, 12, 4, { when }); text(cx[3], by + 50, 'TÈN TEN!', 30, '#ffe14d', { when }); },
    ];
    parts.forEach((p, i) => { springIn(step(i), 9999, (k, when) => { if (k > 0.9) p(when); }); if (i) { line(cx[i - 1] + 90, by - 80, cx[i] - 100, by - 80, 6, '#ffe14d', { when: [[step(i) - 0.2, 9999]] }); poly([[cx[i] - 112, by - 96], [cx[i] - 84, by - 80], [cx[i] - 112, by - 64]], '#ffe14d', { when: [[step(i) - 0.2, 9999]] }); } });
  });
  cam(c.x, c.y, 1);
  fadeK('#000000', 1, 0, b0, 0.3, 99000);
  pill('Đêm, phòng Hoàng', 220, 690, 300, 26, '#2a5a9a', b0 + 0.2, b0 + 2.0);
  for (let i = 0; i < 4; i++) cue('s_pop', step(i), 0.5);
  musicBed('m_flash', 0.16);
  hold(end - b0);
  // Three tries in front of the mirror
  const p0 = T, TRY = 3.2;
  const c2 = card((x, y) => {
    rect(x - 20, y - 20, W + 40, H + 40, '#e7edf6');
    rect(x + 300, y + 30, 680, 470, '#b07a44', { r: 16, ink: true }); rect(x + 316, y + 46, 648, 438, '#dcebf5', { r: 8 });
    poly([[x + 360, y + 90], [x + 420, y + 90], [x + 340, y + 200]], '#ffffff', { opacity: 0.7 });
    rect(x - 20, y + 560, W + 40, 200, '#c98f5e', { ink: true }); rect(x - 20, y + 552, W + 40, 14, '#a8774e');
    const jx = x + 640, jy = y + 620, s = 2.1, LB = jy - 118 * s;
    for (let i = 0; i < 3; i++) {
      const a = p0 + i * TRY, b = a + TRY, SH = [a + 0.3, a + 1.4], OP = a + 1.7, all = [[a, b]];
      text(x + 160, y + 110, `Lần ${i + 1}`, 56, '#3b3b48', { when: all, outline: '#ffffff', olw: 10 });
      // Shake: jar, lid and hands jump between two spots
      for (let k = 0; k < 2; k++) {
        const when = cycle(SH[0], SH[1], 0.08, 2, k), dx = k ? 10 : -10, dy = k ? -8 : 4;
        jarBody(jx + dx, jy + dy, s, { when, depth: 10 }); jarLid(jx + dx, LB + dy, s, { when, depth: 12 });
        fist(jx - 140 + dx, jy - 170 + dy, 1.8, SKIN_H, { when, depth: 14 }); fist(jx + 140 + dx, jy - 170 + dy, 1.8, SKIN_H, { when, depth: 14 });
      }
      const still = [[a, SH[0]], [SH[1], b]];
      jarBody(jx, jy, s, { when: still, depth: 10 });
      for (let k = 0; k < 2; k++) text(x + 1060, y + 200 - k * 8, 'lắc lắc!', 48, '#e0702a', { depth: 40, outline: '#ffffff', olw: 9, when: cycle(SH[0], SH[1], 0.2, 2, k) });
      if (i === 0) {
        // Lid comes up empty, the die stays down and rolls away
        jarLid(jx, LB, s, { when: [[a, SH[0]], [SH[1], OP]], depth: 12 });
        group({ when: [[OP, b]], drift: { at: r2(OP), for: 0.4, dx: 0, dy: -150, easing: 'easeOut' } }, () => jarLid(jx, LB, s, { depth: 12 }));
        dice(jx, jy - 60, 2.0, { depth: 11, when: [[a, OP + 0.4]] });
        group({ when: [[OP + 0.4, b]], drift: { at: r2(OP + 0.4), for: 0.9, dx: 420, dy: 0, easing: 'easeOut' } }, () => { for (let k = 0; k < 2; k++) dice(jx + 120, jy - 54, 2.0, { depth: 11, when: cycle(OP + 0.4, b, 0.1, 2, k) }); });
        text(x + 640, y + 140, 'KHÔNG DÍNH', 70, '#e0302a', { depth: 40, outline: '#ffffff', olw: 12, when: [[OP + 0.5, b]] });
      } else if (i === 1) {
        // Too hard: the lid flies off
        jarLid(jx, LB, s, { when: [[a, SH[0]], [SH[1], SH[1] - 0.3]], depth: 12 });
        group({ when: [[SH[1] - 0.3, b]], drift: { at: r2(SH[1] - 0.3), for: 0.8, dx: 260, dy: -700, easing: 'easeOut' } }, () => jarLid(jx, LB, s, { depth: 12 }));
        dice(jx, jy - 60, 2.0, { depth: 11, when: [[a, b]] });
        text(x + 640, y + 140, 'BAY NẮP!', 76, '#e0302a', { depth: 40, outline: '#ffffff', olw: 12, when: [[SH[1], b]] });
      } else {
        // Click: the die rides up with the lid, the bracelet stays
        jarLid(jx, LB, s, { when: [[a, SH[0]], [SH[1], OP]], depth: 12 });
        group({ when: [[OP, b]], drift: { at: r2(OP), for: 0.5, dx: 0, dy: -170, easing: 'easeOut' } }, () => { jarLid(jx, LB, s, { depth: 12 }); dice(jx, LB + 52, 1.8, { depth: 11.5 }); });
        dice(jx, jy - 60, 2.0, { depth: 11, when: [[a, SH[1]]] });
        chain(jx, jy - 20, 60, 12, 4.5, { depth: 11, when: [[OP, b]] });
        text(x + 640, y + 140, 'DÍNH!', 90, '#3fb56a', { depth: 40, outline: '#ffffff', olw: 14, when: [[OP + 0.2, b]] });
        text(x + 860, y + 300, 'cạch', 40, '#3b3b48', { depth: 40, outline: '#ffffff', olw: 8, when: [[SH[1] - 0.05, SH[1] + 0.8]] });
      }
    }
  });
  cam(c2.x, c2.y, 1);
  cue('s_drum', p0 + 0.3, 0.4); cue('s_fail', p0 + 2.1, 0.6);
  cue('s_drum', p0 + TRY + 0.3, 0.5); cue('s_whoosh', p0 + TRY + 1.1, 0.8); cue('s_crash', p0 + TRY + 1.6, 0.5);
  cue('s_drum', p0 + 2 * TRY + 0.3, 0.4); cue('s_pop', p0 + 2 * TRY + 1.35, 0.9); cue('s_ting', p0 + 2 * TRY + 1.9, 0.9);
  hold(3 * TRY);
  // Ready
  const S = newSet('mirror4'), oy = S.oy, r0 = T;
  mirrorRoom(S);
  const h = castIn(S, 'hHome', { idSuffix: '4', x: 600, y: MIRROR.me, scale: 1.6, facing: 'right', expression: 'happy' });
  const hr = castIn(S, 'hHome', { idSuffix: '4r', x: MIRROR.x + 170, y: MIRROR.me - 30, scale: 1.4, facing: 'left', expression: 'happy' });
  rect(-60, oy - 60, W + 120, H + 120, '#1a2050', { opacity: 0.18, depth: 2500 });
  cut(S, 700, 360, 1.1);
  for (const c of [h, hr]) A(c, 'hooray', { duration: 3 }, r0 + 0.1);
  slam('ẢO THUẬT GIA:', 640, 150, 72, '#ffffff', r0 + 0.3, r0 + 3.6, '#2a3a7a', 16);
  slam('ĐÃ SẴN SÀNG', 640, 240, 86, '#ffe14d', r0 + 0.8, r0 + 3.6, '#2a3a7a', 18);
  cue('s_drum', r0 + 0.3, 0.8); cue('s_clap', r0 + 0.8, 0.7);
  hold(3.6);
}

// ======================= Hồi 2 — Đêm 2/5 =======================
// Cảnh 5 — Bó hoa (1:10–1:20)
mark('c5');
{
  const S = newSet('flowers5'), oy = S.oy, t0 = T, B = t0 + 0.9;
  pinkSet(S, { bg: '#ffe6ee' });
  for (let i = 0; i < 6; i++) { rect(70 + i * 210, oy + 470, 90, 120, '#9aa3b0', { r: 8, ink: true }); for (let k = 0; k < 5; k++) circle(85 + i * 210 + k * 15, oy + 450 - (k % 2) * 16, 14, ['#f7a3b8', '#ffffff', '#ff8fb0', '#ffd23f'][(i + k) % 4], { ink: true }); }
  rect(-40, oy + 590, W + 80, 170, '#f2d0dc');
  const h = castIn(S, 'hBday', { x: 420, y: 650, scale: 1.6, facing: 'right', expression: 'surprised' });
  cut(S); fadeK('#ffffff', 1, 0, t0, 0.3, 99000);
  pill('02/05', 640, 80, 160, 36, '#e0402a', t0 + 0.1, t0 + 4.4);
  springIn(B, 9999, (k, when) => bouquet(720, oy + 650, 1.25 * k, { depth: 700, when }));
  cue('s_pop', B, 0.8); cue('s_ooh', B + 0.2, 0.6);
  A(h, 'startle', { duration: 0.6 }, B); expr(h, 'happy', B + 0.8); A(h, 'cheer', { duration: 1.6 }, B + 0.9);
  popK('to đùng!', 980, 160, 56, '#e0508a', [[B + 0.4, t0 + 4.4]], { olw: 10 });
  popK('(gần bằng nửa người Vân)', 980, 650, 30, '#8a3a5a', [[B + 1.0, t0 + 4.4]], { olw: 7 });
  hold(4.4);
  // The ribbon, close
  cut(S, 720, 500, 2.4);
  const r0 = T;
  for (let i = 0; i < 5; i++) sparkle(640 + i * 40, oy + 320 + (i % 2) * 50, 10, '#ffffff', { ink: true, depth: 760, when: cycle(r0, r0 + 4, 0.25, 2, i % 2) });
  checklist(r0 + 0.3, r0 + 3.8, [0, 2], [0]);
  hold(3.8);
}

// Cảnh 6 — Trước tòa nhà công ty Vân (1:20–1:40)
mark('c6');
{
  const S = newSet('office6'), oy = S.oy, t0 = T, VO = t0 + 6.0;
  office(S, false);
  const h = castIn(S, 'hBday', { idSuffix: '6', x: 330, y: 640, scale: 1.6, facing: 'right', expression: 'happy' });
  bouquet(262, oy + 640, 0.72, { depth: 620 });
  const crowd = [['guest1', 0.8, 1450], ['ngoc', 1.6, -200], ['boy1', 2.4, 1450], ['pk3', 3.2, -220], ['guest2', 4.0, 1450]];
  for (const [b, at, tx] of crowd) { const c = castIn(S, b, { idSuffix: '6', x: 810, y: 612, scale: 1.4, facing: tx > 800 ? 'right' : 'left', visible: false }); SHOW(c, t0 + at); A(c, 'walk', { to: { x: tx, y: oy + 612 }, duration: 3.2 }, t0 + at + 0.05); }
  const v = castIn(S, 'vBday', { idSuffix: '6', x: 810, y: 615, scale: 1.36, facing: 'left', expression: 'happy', visible: false });
  cut(S); fadeK('#000000', 1, 0, t0, 0.4, 99000);
  clockFace(110, oy + 92, 44, 6, 30, { depth: 79990, when: [[t0 + 0.2, t0 + 6]] });
  pill('18:30', 230, 94, 150, 40, '#e0402a', t0 + 0.2, t0 + 6);
  pill('Nguyễn Bá Lân, Thảo Điền', 640, 690, 420, 28, '#2f7a4a', t0 + 0.4, t0 + 3.4);
  popK('(bó hoa: giấu kỹ)', 170, 420, 28, '#c0306a', [[t0 + 1.0, t0 + 5.6]], { olw: 7 });
  line(200, oy + 436, 240, oy + 500, 4, '#c0306a', { depth: 700, when: [[t0 + 1.0, t0 + 5.6]] });
  cue('s_crowd', t0 + 0.6, 0.3, { len: 5 });
  hold(VO - t0);
  SHOW(v, VO); A(v, 'walk', { to: { x: 520, y: oy + 625 }, duration: 2.0 }, VO + 0.1); A(v, 'wave', { duration: 1.4 }, VO + 0.4);
  cut(S, 470, 400, 1.55);
  A(h, 'wave', { duration: 1.0 }, VO + 0.6);
  expr(h, 'wink', VO + 2.4); popK('(tỉnh bơ)', 300, 170, 34, '#3b3b48', [[VO + 2.4, VO + 5]], { olw: 8 });
  chat('không có gì đâu~', 340, 250, VO + 2.6, VO + 5);
  for (let i = 0; i < 4; i++) sparkle(560 + i * 26, oy + 300 + (i % 2) * 20, 10, '#ffffff', { ink: true, depth: 3000, when: cycle(VO + 2.2, VO + 5, 0.2, 2, i % 2) });
  hold(5.0);
}

// Cảnh 7 — Tặng hoa (1:40–2:05)
mark('c7');
{
  const S = newSet('bbq7'), oy = S.oy, t0 = T, UP = t0 + 2.6, GIVE = t0 + 7.4;
  restaurant(S);
  const h = castIn(S, 'hBday', { idSuffix: '7', x: SEAT.h, y: SEAT.y, scale: 1.75, facing: 'right', expression: 'happy', shadow: false });
  const v = castIn(S, 'vBday', { idSuffix: '7', x: SEAT.v, y: SEAT.y, scale: 1.5, facing: 'left', expression: 'happy', shadow: false });
  for (const c of [h, v]) A(c, 'sit', { duration: 30 }, t0);
  cut(S); fadeK('#000000', 1, 0, t0, 0.4, 99000);
  musicBed('m_main', 0.14);
  pill('Quán thịt nướng · Thảo Điền', 640, 690, 440, 28, '#7a4f2a', t0 + 0.3, t0 + 2.4);
  cue('s_crowd', t0, 0.2, { len: 10 });
  hold(2.6);
  // Ta-da
  A(h, 'gesture', { duration: 1.2 }, UP);
  springIn(UP, GIVE, (k, when) => bouquet(640, oy + 600 - 60 * k, 0.62 * k, { depth: 703, when }));
  popK('TA-DA!', 620, 150, 70, '#ffe14d', [[UP + 0.2, UP + 1.6]], { outline: '#8a3a10', olw: 14 }); cue('s_pop', UP, 0.8); cue('s_ooh', UP + 0.3, 0.5);
  hold(1.8);
  // Vân, close: stars for eyes
  cut(S, 760, 410, 2.3);
  const C = T;
  expr(v, 'surprised', C); expr(v, 'happy', C + 0.9);
  for (const ex of [733, 767]) springIn(C + 0.8, C + 3.0, (k, when) => { sparkle(ex, oy + 405, 15 * k, '#ffe14d', { ink: true, depth: 1400, when }); });
  for (const ex of [733, 767]) for (let k = 0; k < 2; k++) sparkle(ex, oy + 405, k ? 11 : 15, '#ffe14d', { ink: true, depth: 1400, when: cycle(C + 3.0, GIVE, 0.2, 2, k) });
  for (const x of [726, 766]) ellipse(x, oy + 426, 12, 6, '#ff8aa0', { opacity: 0.75, depth: 1300, when: [[C + 0.9, 9999]] });
  popK('lấp lánh', 980, 230, 40, '#ffb02e', [[C + 1.0, GIVE]], { outline: '#6a3a10', olw: 9 }); cue('s_ting', C + 0.8, 0.8);
  hold(GIVE - C);
  // She takes it
  cut(S, 640, 380, 1.25);
  bouquet(742, oy + 640, 0.58, { depth: 705, when: [[GIVE, 9999]] });
  A(v, 'hug', { duration: 3 }, GIVE);
  say(v, 'Đúng gu của mình rồi đó.', 2.8, { at: GIVE + 0.3 });
  hold(3.2);
  // Bull's eye
  cut(S, 520, 400, 1.9);
  const G = T;
  expr(h, 'happy', G);
  springIn(G + 0.2, G + 3.4, (k, when) => { for (const [r, f] of [[56, '#e0302a'], [40, '#ffffff'], [24, '#e0302a'], [10, '#ffffff']]) circleS(380, 180, r * k, f, { ink: true, depth: 79990, when }); });
  popK('gu: TRÚNG', 560, 180, 56, '#e0302a', [[G + 0.4, G + 3.4]], { olw: 12 }); cue('s_ting', G + 0.4, 0.9);
  checklist(G + 0.8, G + 3.4, [0, 1, 2], [1]);
  hold(3.4);
}

// Cảnh 8 — Thịt nướng (2:05–2:25)
mark('c8');
{
  const S = newSet('bbq8'), oy = S.oy, t0 = T, dur = 11, end = t0 + dur;
  restaurant(S, { clock: false });
  const h = castIn(S, 'hBday', { idSuffix: '8', x: SEAT.h, y: SEAT.y, scale: 1.75, facing: 'right', expression: 'happy', shadow: false, holding: 'barechopsticks' });
  const v = castIn(S, 'vBday', { idSuffix: '8', x: SEAT.v, y: SEAT.y, scale: 1.5, facing: 'left', expression: 'happy', shadow: false, holding: 'barechopsticks' });
  for (const c of [h, v]) A(c, 'sit', { duration: 30 }, t0);
  bouquet(950, oy + 560, 0.6, { depth: 560 });
  // Grill in the middle of the table
  ellipse(640, oy + 516, 120, 24, '#2b2b2b', { ink: true, depth: 702 }); ellipse(640, oy + 510, 104, 18, '#4a4a4a', { depth: 703 });
  for (let i = 0; i < 7; i++) rect(546 + i * 30, oy + 494, 3, 32, '#8a8a8a', { depth: 704 });
  for (let k = 0; k < 2; k++) for (let i = 0; i < 5; i++) chunk(580 + i * 30, oy + 506 - ((i + k) % 2) * 4, 0.85, { depth: 705, when: cycle(t0, end, 0.15, 2, k) }, (i * 30 + k * 12) % 40);
  steam(600, oy + 470, t0, end); steam(690, oy + 470, t0, end);
  for (let k = 0; k < 2; k++) popK('xèo xèo', 640, 300 - k * 8, 40, '#e0702a', cycle(t0 + 0.3, t0 + 2.6, 0.2, 2, k), { olw: 9 });
  cue('s_sizzle', t0, 0.4, { loop: true, len: dur });
  // A piece each way
  const fly = (a, x0, x1) => { for (let n = 0; n < 8; n++) { const u = n / 7; chunk(x0 + (x1 - x0) * u, oy + 500 - Math.sin(u * Math.PI) * 90, 0.8, { depth: 720, when: [[a + n * 0.06, a + (n + 1) * 0.06]] }, n * 40); } };
  fly(t0 + 1.2, 640, 740); A(h, 'gesture', { duration: 0.8 }, t0 + 1.0); A(v, 'eat', { duration: 0.9 }, t0 + 1.7);
  fly(t0 + 3.0, 640, 540); A(v, 'gesture', { duration: 0.8 }, t0 + 2.8); A(h, 'eat', { duration: 0.9 }, t0 + 3.5);
  cut(S, 640, 380, 1.2); fadeK('#000000', 1, 0, t0, 0.3, 99000);
  // Chatter that never stops, while the wall clock spins
  for (const [line, px, py, a] of [['bla bla', 420, 210, 4.4], ['thiệt hả?', 860, 230, 5.4], ['haha', 400, 200, 6.3], ['bla bla bla', 880, 220, 7.0], ['haha!', 430, 210, 7.8], ['rồi sao nữa?', 870, 230, 8.6]]) chat(line, px, py, t0 + a, t0 + a + 1.0);
  for (const [c, a] of [[h, 4.4], [v, 5.4], [h, 7.0], [v, 8.6]]) A(c, 'gesture', { duration: 0.9 }, t0 + a);
  cue('s_giggle', t0 + 6.3, 0.5); cue('s_giggle', t0 + 7.8, 0.5);
  const cx = 1140, cy = oy + 200;
  clockFace(cx, cy, 44, 8, 0, { face: '#fffdf5', hand: '#fffdf5' });
  for (let k = 0; k < 8; k++) { const w = cycle(t0 + 4.2, end, 0.06, 8, k); bar(cx, cy, 33, 3.5, k * 45, '#e0645a', { when: w }); bar(cx, cy, 22, 5, 240 + k * 8, '#3a3a3a', { when: w }); }
  popK('2 tiếng sau…', 1040, 300, 30, '#7a4f2a', [[t0 + 6.0, end]], { olw: 7 });
  cue('s_tick', t0 + 4.2, 0.4, { loop: true, len: 6 });
  hold(dur);
}

// Cảnh 9 — Màn ảo thuật (2:25–2:55)
mark('c9');
{
  const S = newSet('bbq9'), oy = S.oy, t0 = T;
  restaurant(S);
  const h = castIn(S, 'hBday', { idSuffix: '9', x: SEAT.h, y: SEAT.y, scale: 1.75, facing: 'right', expression: 'fierce', shadow: false });
  const v = castIn(S, 'vBday', { idSuffix: '9', x: SEAT.v, y: SEAT.y, scale: 1.5, facing: 'left', expression: 'happy', shadow: false });
  for (const c of [h, v]) A(c, 'sit', { duration: 40 }, t0);
  bouquet(950, oy + 560, 0.6, { depth: 560 });
  jarBody(640, oy + 524, 0.85, { depth: 705 }); jarLid(640, oy + 524 - 118 * 0.85, 0.85, { depth: 706 });
  cut(S, 600, 380, 1.3); fadeK('#000000', 1, 0, t0, 0.3, 99000);
  musicBed('m_flash', 0.16);
  // Ahem: a ghost top hat and cape behind him
  const M = t0 + 0.5;
  A(h, 'gesture', { duration: 1.2 }, M);
  popK('e hèm!', 380, 200, 44, '#3b3b48', [[M, M + 1.2]], { olw: 9 }); cue('s_cough', M, 0.6);
  group({ when: [[M + 0.6, t0 + 4.4]] }, () => {
    poly([[420, oy + 360], [560, oy + 360], [610, oy + 560], [370, oy + 560]], '#c0203a', { opacity: 0.3, depth: 520 });
    rect(462, oy + 196, 96, 110, '#2b2b33', { opacity: 0.4, depth: 3000, r: 6 }); rect(440, oy + 296, 140, 18, '#2b2b33', { opacity: 0.4, depth: 3000, r: 8 }); rect(462, oy + 270, 96, 16, '#c0203a', { opacity: 0.4, depth: 3001 });
  });
  for (let i = 0; i < 6; i++) sparkle(400 + i * 40, oy + 200 + (i % 2) * 40, 10, '#fff3a0', { ink: true, depth: 3002, when: cycle(M + 0.6, t0 + 4.4, 0.2, 2, i % 2) });
  pill('(ảo thuật gia)', 520, 640, 260, 28, '#2a3a7a', M + 0.8, t0 + 4.4);
  cue('s_ting', M + 0.6, 0.6);
  hold(4.4);
  // The trick, close
  const p0 = T, IN = p0 + 1.4, LID = p0 + 2.4, SH = [p0 + 3.5, p0 + 4.9], OP = p0 + 6.4, end = p0 + 9.4;
  const c = card((x, y) => {
    rect(x - 20, y - 20, W + 40, H + 40, '#f3e7d2'); for (let i = 0; i < 16; i++) rect(x + i * 84 + rnd(i) * 40, y - 20, 6, 400, '#e2c08a', { opacity: 0.4 });
    rect(x - 20, y + 560, W + 40, 200, '#e3c38e', { ink: true });
    const jx = x + 640, jy = y + 620, s = 2.4, LB = jy - 118 * s;
    jarBody(jx, jy, s, { depth: 10, when: [[p0, SH[0]], [SH[1], 9999]] });
    for (let k = 0; k < 2; k++) {
      const when = cycle(SH[0], SH[1], 0.08, 2, k), dx = k ? 12 : -12;
      jarBody(jx + dx, jy - (k ? 8 : 0), s, { when, depth: 10 }); jarLid(jx + dx, LB - (k ? 8 : 0), s, { when, depth: 12 });
      fist(jx - 160 + dx, jy - 190, 2, SKIN_H, { when, depth: 14 }); fist(jx + 160 + dx, jy - 190, 2, SKIN_H, { when, depth: 14 });
    }
    // The die goes in, the lid goes on
    fist(jx + 10, y + 140, 2, SKIN_H, { depth: 14, when: [[p0 + 0.3, IN]] });
    dice(jx, y + 200, 2.2, { depth: 11, when: [[p0 + 0.3, IN]] });
    group({ when: [[IN, SH[0]]], drift: { at: r2(IN), for: 0.35, dx: 0, dy: jy - 66 - (y + 200), easing: 'easeIn' } }, () => dice(jx, y + 200, 2.2, { depth: 11 }));
    jarLid(x + 1050, jy, s, { depth: 12, when: [[p0, LID]] });
    group({ when: [[LID, SH[0]]], drift: { at: r2(LID), for: 0.6, dx: jx - (x + 1050), dy: LB - jy, easing: 'easeInOut' } }, () => jarLid(x + 1050, jy, s, { depth: 12 }));
    jarLid(jx, LB, s, { depth: 12, when: [[SH[1], OP]] });
    for (let k = 0; k < 2; k++) text(x + 1040, y + 220 - k * 8, 'lắc!', 64, '#e0702a', { depth: 40, outline: '#ffffff', olw: 10, when: cycle(SH[0], SH[1], 0.2, 2, k) });
    text(x + 880, y + 330, 'cạch', 40, '#3b3b48', { depth: 40, outline: '#ffffff', olw: 8, when: [[SH[1] - 0.1, SH[1] + 0.9]] });
    for (let k = 0; k < 3; k++) text(x + 640, y + 140, '.'.repeat(k + 1), 90, '#3b3b48', { depth: 40, when: [[SH[1] + 0.6 + k * 0.3, SH[1] + 0.9 + k * 0.3]] });
    // Open: the die is gone (stuck under the lid), the bracelet lies at the bottom
    group({ when: [[OP, end + 1]], drift: { at: r2(OP), for: 0.5, dx: 0, dy: -260, easing: 'easeOut' } }, () => jarLid(jx, LB, s, { depth: 12 }));
    chain(jx, jy - 24, 70, 13, 5, { depth: 11, when: [[OP, 9999]] }); loveCharm(jx, jy - 14, 1.1, { depth: 11.5, when: [[OP, 9999]] });
    for (let i = 0; i < 8; i++) sparkle(jx - 120 + i * 34, jy - 60 - (i % 3) * 30, 14, '#ffe14d', { ink: true, depth: 30, when: cycle(OP, end + 0.5, 0.18, 2, i % 2) });
    for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI * 2; group({ when: [[OP + 0.1, end + 1]], drift: { at: r2(OP + 0.1), for: 1.4, dx: Math.sin(a) * (300 + rnd(i) * 300), dy: -Math.cos(a) * 260 + 220, easing: 'easeOut' } }, () => rect(jx - 6, jy - 200, 14, 9, ['#ff6a9a', '#ffd23f', '#5ad0a0', '#6aa8ff'][i % 4], { depth: 35 })); }
  });
  cam(c.x, c.y, 1);
  cue('s_pop', IN + 0.3, 0.6); cue('s_pop', LID + 0.6, 0.5); cue('s_drum', SH[0], 0.5); cue('s_pop', SH[1], 0.9);
  cue('s_firework', OP + 0.1, 0.7); cue('s_ting', OP, 1);
  slam('TÈN TEN!', 640, 120, 110, '#ffe14d', OP + 0.2, end, '#8a1440', 18); shake(OP + 0.2, 8);
  hold(end - p0);
  // Her hands to her mouth
  inSet(S); cut(S, 640, 380, 1.3);
  const W0 = T;
  chain(640, oy + 516, 34, 6, 3, { depth: 707 });
  expr(v, 'surprised', W0); A(v, 'startle', { duration: 0.8 }, W0);
  popK('Ơ…!', 900, 210, 64, '#e0508a', [[W0 + 0.3, W0 + 2.6]], { olw: 12 }); cue('s_ooh', W0 + 0.2, 0.7);
  expr(h, 'happy', W0 + 1.0); A(h, 'crossArms', { duration: 2.6 }, W0 + 1.0);
  popK('hehe', 400, 210, 40, '#3b3b48', [[W0 + 1.4, W0 + 3.6]], { olw: 9 });
  hold(3.6);
}

// Cảnh 10 — Đeo lắc (2:55–3:08): close on her wrist; his fist brings the bracelet and puts it on
mark('c10');
{
  const t0 = T, IN = t0 + 0.4, LINK = [t0 + 1.4, t0 + 3.2], OUT = t0 + 3.6, GL = t0 + 4.6, end = t0 + 10.2;
  const c = card((x, y) => {
    rect(x - 20, y - 20, W + 40, H + 40, '#ffe3ec');
    for (let i = 0; i < 12; i++) circle(x + rnd(i) * 1280, y + rnd(i + 30) * 720, 30 + rnd(i + 4) * 50, '#ffffff', { opacity: 0.35 });
    for (let i = 0; i < 7; i++) heart(x + 120 + i * 180, y + 90 + (i % 2) * 40, 16, '#ffb3c8', { opacity: 0.6 });
    const ay = y + 470, wx = x + 600, fx = x + 720;
    // Vân's forearm from the left edge, one bare segment, ending in a round fist
    rect(x - 80, ay - 50, fx - x + 20, 100, SKIN_V, { r: 50, ink: true, lw: 3, stroke: INK, depth: 10 });
    circle(fx, ay, 78, SKIN_V, { ink: true, lw: 3, stroke: INK, depth: 11 });
    circle(fx - 20, ay - 22, 14, '#ffffff', { opacity: 0.35, depth: 11.1 });
    // The bracelet goes round her wrist link by link; the far half sits behind the arm
    const N = 20, rx = 22, ry = 66;
    for (let i = 0; i < N; i++) {
      const q = (i / N) * Math.PI * 2, front = Math.cos(q) >= 0, at = LINK[0] + (i * (LINK[1] - LINK[0])) / N;
      link(wx + Math.cos(q) * rx, ay + Math.sin(q) * ry, 8, i % 2 ? GOLD : '#ffd970', 'o', { depth: front ? 14 : 8, when: [[at, 9999]] });
    }
    loveCharm(wx + 26, ay + 84, 1.1, { depth: 15, when: [[LINK[1], 9999]] });
    rect(wx + 20, ay + 62, 4, 14, GOLDD, { depth: 14.5, when: [[LINK[1], 9999]] });
    // Hoàng's round fist, the bracelet dangling from it, comes down from the top
    const FX = wx + 10, FY = ay - 130;
    const fistB = (dy, withChain) => {
      circle(FX, FY + dy, 50, SKIN_H, { ink: true, stroke: INK, lw: 3, depth: 20 });
      circle(FX - 14, FY - 16 + dy, 10, '#ffffff', { opacity: 0.35, depth: 20.1 });
      if (withChain) { chain(FX + 4, FY + 74 + dy, 26, 40, 6, { depth: 19 }); loveCharm(FX + 4, FY + 124 + dy, 0.8, { depth: 19.5 }); }
    };
    group({ when: [[t0, LINK[0]]], drift: { at: r2(IN), for: 0.8, dx: 0, dy: 520, easing: 'easeOut' } }, () => fistB(-520, true));
    for (let k = 0; k < 2; k++) group({ when: cycle(LINK[0], OUT, 0.22, 2, k) }, () => fistB(k ? 6 : -6, false));
    group({ when: [[OUT, OUT + 0.8]], drift: { at: r2(OUT), for: 0.7, dx: 0, dy: -560, easing: 'easeIn' } }, () => fistB(0, false));
    for (let k = 0; k < 2; k++) for (let i = 0; i < 6; i++) bar(wx + Math.sin(i) * 130, ay - Math.cos(i) * 130, 40, 7, i * 60, '#fff3a0', { depth: 16, when: cycle(GL, end, 0.15, 2, (k + i) % 2) });
    springIn(GL, end, (k, when) => sparkle(wx + 30, ay + 30, 46 * k, '#ffffff', { ink: true, depth: 17, when }));
  });
  cam(c.x, c.y, 1.0); cam(c.x, c.y, 1.1, end - t0, 'linear', t0 + 0.02);
  fadeK('#ffffff', 1, 0, t0, 0.3, 99000);
  musicBed('m_love', 0.24);
  cue('s_ting', LINK[1], 0.6); popK('tách', 860, 200, 40, '#a8781a', [[LINK[1], LINK[1] + 0.8]], { olw: 8 }); cue('s_ting', GL, 1);
  narrateK(['"Lựa 77 49 cái.', 'Cuối cùng chọn được cái đẹp nhất,', 'và vừa vặn tay Vân nhất."'], t0 + 4.2, [1.8, 2.0, 2.0]);
  hold(end - t0);
}

// Cảnh 11 — Tấm ảnh (3:08–3:20)
mark('c11');
{
  const S = newSet('bbq11'), oy = S.oy, t0 = T, SNAP = t0 + 4.6, end = t0 + 9.0;
  restaurant(S);
  const h = castIn(S, 'hBday', { idSuffix: '11', x: SEAT.h, y: SEAT.y, scale: 1.75, facing: 'right', expression: 'happy', shadow: false });
  const hs = castIn(S, 'hBday', { idSuffix: '11s', x: SEAT.h + 20, y: SEAT.y, scale: 1.75, facing: 'right', expression: 'happy', shadow: false, visible: false });
  const v = castIn(S, 'vBday', { idSuffix: '11', x: SEAT.v, y: SEAT.y, scale: 1.5, facing: 'left', expression: 'happy', shadow: false });
  const st = castIn(S, 'staff', { idSuffix: '11', x: 150, y: 680, scale: 1.55, facing: 'right', expression: 'happy' });
  for (const c of [h, hs, v]) A(c, 'sit', { duration: 20 }, t0);
  rect(212, oy + 420, 40, 70, '#2b2d33', { r: 8, ink: true, depth: 3000 }); rect(216, oy + 426, 32, 58, '#cfe3fb', { r: 5, depth: 3001 });
  cut(S, 560, 380, 1.15); fadeK('#000000', 1, 0, t0, 0.3, 99000);
  A(h, 'wave', { duration: 1.0 }, t0 + 0.3); popK('(nhờ chụp giùm)', 420, 180, 30, '#3b3b48', [[t0 + 0.3, t0 + 1.8]], { olw: 7 });
  // Strike the pose
  const P = t0 + 1.6;
  A(v, 'move', { to: { x: 650 }, duration: 0.7, easing: 'easeInOut' }, P);
  HIDE(h, P + 0.4); SHOW(hs, P + 0.4); cue('s_ting', P + 0.4, 0.5);
  A(hs, 'hug', { duration: 6 }, P + 0.5);
  for (let i = 0; i < 3; i++) heart(600 + i * 34, oy + 250 - (i % 2) * 18, 12, '#ff6a9a', { depth: 1300, when: [[P + 0.9, 9999]] });
  bouquet(700, oy + 604, 0.5, { depth: 705, when: [[P + 0.6, 9999]] });
  for (const [n, a] of [['1…', 2.2], ['2…', 3.0], ['3!', 3.8]]) popK(n, 200, 260, 70, '#ffffff', [[t0 + a, t0 + a + 0.7]], { outline: '#2a2350', olw: 12 });
  for (const a of [2.2, 3.0, 3.8]) cue('s_tick', t0 + a, 0.6);
  // Snap: the frame freezes into a polaroid
  cue('s_shutter', SNAP, 0.9);
  for (let i = 0; i < 8; i++) screenK(-20, -20, W + 40, H + 40, '#ffffff', [[SNAP + i * 0.04, SNAP + (i + 1) * 0.04]], { depth: 78500, opacity: r2(0.9 - i * 0.11) });
  const pw = [[SNAP, end + 0.1]];
  for (const [x, y, w, hh] of [[-20, -20, 210, H + 40], [1090, -20, 210, H + 40]]) screenK(x, y, w, hh, '#3a2a33', pw, { depth: 78000 });
  for (const [x, y, w, hh] of [[190, 16, 900, 34], [190, 16, 34, 680], [1056, 16, 34, 680], [190, 560, 900, 136]]) screenK(x, y, w, hh, '#ffffff', pw, { depth: 78010 });
  popK('02.05.2024', 880, 630, 40, '#3b3b48', [[SNAP + 0.4, end]], { olw: 0.1 });
  for (let i = 0; i < 3; i++) heart(430 + i * 40, oy + 630 - (i % 2) * 10, 12, '#ff6a9a', { depth: 78020, when: [[SNAP + 0.6, end]] });
  checklist(SNAP + 1.0, end, [0, 1, 2]);
  springIn(SNAP + 1.0, end, (k, when) => popK('XONG HẾT!', 146, 330, 34 * k, '#3fb56a', when, { olw: 8 }));
  cue('s_heart', SNAP + 1.4, 0.9);
  fadeK('#000000', 0, 1, end - 0.5, 0.5, 99500);
  hold(end - t0);
}

// ======================= Hồi 3 — Vòng lặp =======================
// Cảnh 12 — Lịch tuần (3:20–3:30)
mark('c12');
{
  const t0 = T, end = t0 + 8.4, DAYS = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  const c = card((x, y) => {
    rect(x - 20, y - 20, W + 40, H + 40, '#fdf0dc');
    rect(x + 80, y + 70, 1120, 560, '#ffffff', { r: 20, ink: true }); rect(x + 80, y + 70, 1120, 90, '#e0402a', { r: 20, ink: true });
    text(x + 640, y + 116, 'LỊCH TUẦN CỦA HOÀNG', 46, '#ffffff');
    DAYS.forEach((d, i) => {
      const cx = x + 160 + i * 160;
      text(cx, y + 200, d, 40, i > 4 ? '#e0402a' : '#3b3b48');
      rect(cx - 70, y + 230, 140, 360, i > 4 ? '#ffeef2' : '#f6f7fb', { r: 12, ink: true, stroke: '#c8ccd6', lw: 2 });
      if (i === 0 || i === 4) {
        const a = t0 + 1.0 + (i ? 0.8 : 0);
        [2.2, 1.5, 1.15, 0.94, 1].forEach((k, n) => {
          const when = [[a + n * 0.05, n === 4 ? 9999 : a + (n + 1) * 0.05]];
          rect(cx - 64 * k, y + 390 - 34 * k, 128 * k, 68 * k, '#ffffff', { r: 10 * k, ink: true, stroke: '#e0302a', lw: 5, when, depth: 10 });
          text(cx, y + 392, 'REMOTE', 30 * k, '#e0302a', { when, depth: 11 });
        });
        heart(cx, y + 500, 22, '#ff6a9a', { when: [[a + 0.4, 9999]], depth: 12 });
      } else if (i < 5) text(cx, y + 400, 'lên công ty', 22, '#9aa3b0');
    });
  });
  cam(c.x, c.y, 1);
  fadeK('#000000', 1, 0, t0, 0.3, 99000);
  cue('s_slam', t0 + 1.0, 0.8); cue('s_slam', t0 + 1.8, 0.8);
  musicBed('m_guitar', 0.16);

  narrateK(['"Hoàng được làm remote hai ngày mỗi tuần.', 'Hai ngày đó… không phải để ngồi nhà."'], t0 + 2.4, [2.9, 3.0]);
  hold(end - t0);
}

// ---------- the daily loop: each beat is played once in full, then fast in scene 18 ----------
const V = [
  { h: 'hL0', v: 'vL0', sky: 'sun', dish: 'PHỞ' },
  { h: 'hL1', v: 'vL1', sky: 'rain', dish: 'BÁNH MÌ' },
  { h: 'hL2', v: 'vL2', sky: 'sun', dish: 'HỦ TIẾU' },
  { h: 'hL3', v: 'vL3', sky: 'sun', dish: 'BÚN BÒ' },
];
let seq = 0;
const uid = () => `q${seq++}`;
// The ringing alarm clock; drawn the same every time so the loop closes on this frame.
const alarmCard = (d) => {
  const t0 = T;
  const c = card((x, y) => {
    rect(x - 20, y - 20, W + 40, H + 40, '#ffe9a0');
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, at = (q) => [x + 640 + Math.sin(q) * 900, y + 380 - Math.cos(q) * 900]; poly([[x + 640, y + 380], at(a), at(a + 0.2)], '#ffd86a'); }
    for (let k = 0; k < 2; k++) {
      const o = { when: cycle(t0, t0 + d, 0.07, 2, k) }, dx = k ? 9 : -9;
      for (const s of [-1, 1]) { circle(x + 640 + dx + s * 150, y + 170, 62, '#e0402a', { ink: true, ...o }); rect(x + 640 + dx + s * 150 - 10, y + 200, 20, 40, '#a8302a', { ink: true, ...o }); }
      for (const s of [-1, 1]) bar(x + 640 + dx + s * 140, y + 600, 70, 16, s * 150, '#a8302a', { ink: true, ...o });
      circle(x + 640 + dx, y + 390, 230, '#e0402a', { ink: true, lw: 4, ...o });
      clockFace(x + 640 + dx, y + 390, 190, 6, 0, o);
      text(x + 640 + dx, y + 500, '06:00', 50, '#e0302a', o);
      text(x + (k ? 200 : 1080), y + 380, 'RENG!', 72, '#ffffff', { outline: '#a8201a', olw: 12, ...o });
    }
  });
  cam(c.x, c.y, 1); cue('s_ring', t0, 0.7, { len: d });
  hold(d);
};
// Split screen: Hoàng wide awake on the left, Vân under the duvet on the right.
const splitBeat = (r, full) => {
  const S = newSet(`split${uid()}`), oy = S.oy, t0 = T, d = full ? 11.4 : 0.75, end = t0 + d;
  rect(-40, oy - 40, 690, H + 80, '#e3ecf8'); rect(-40, oy + 580, 690, 180, '#b8c4d6');
  rect(60, oy + 80, 180, 150, '#ffffff', { r: 6, ink: true }); rect(72, oy + 92, 156, 126, '#ffd9a0'); circle(150, oy + 200, 26, '#ffb24a');
  rect(380, oy + 470, 240, 30, '#ffffff', { r: 12, ink: true }); rect(370, oy + 500, 260, 70, '#9a7a5a', { ink: true });
  rect(650, oy - 40, 690, H + 80, '#fde9ef'); rect(650, oy + 580, 690, 180, '#e9c7a5');
  rect(760, oy + 470, 420, 90, '#c9a07a', { r: 10, ink: true });
  const lump = []; for (let i = 0; i <= 16; i++) { const a = Math.PI * (i / 16); lump.push([960 - Math.cos(a) * 200, oy + 480 - Math.sin(a) * 90]); }
  poly(lump, '#f4a3bb', { ink: true, depth: 500 }); for (let i = 0; i < 8; i++) circle(800 + i * 44, oy + 440 - (i * 37) % 40, 6, '#ffffff', { depth: 501 });
  ellipse(1150, oy + 440, 52, 26, '#2b1e19', { ink: true, depth: 499 });
  rect(1200, oy + 400, 80, 80, '#c98b5a', { ink: true });
  rect(636, oy - 40, 14, H + 80, '#ffffff', { ink: true, depth: 9000 });
  const h = castIn(S, V[r].h, { idSuffix: uid(), x: 300, y: 600, scale: 1.45, facing: 'right', expression: 'happy', visible: !full });
  const h0 = full ? castIn(S, 'hHome', { idSuffix: uid(), x: 300, y: 600, scale: 1.45, facing: 'right', expression: 'surprised' }) : h;
  cut(S);
  if (!full) {
    A(h, 'jump', { duration: 0.5 }, t0);
    for (let k = 0; k < 2; k++) popK('khò', 1060 + k * 40, 300 - k * 30, 34, '#8a6aa0', cycle(t0, end, 0.15, 2, k), { olw: 7 });
    hold(d); return;
  }
  A(h0, 'jump', { duration: 0.7 }, t0 + 0.2); expr(h0, 'happy', t0 + 0.4);
  popK('tỉnh như sáo!', 320, 160, 40, '#e0702a', [[t0 + 0.5, t0 + 1.8]], { olw: 9 });
  hold(1.8);
  // Close on his phone: he texts her, she answers half asleep
  const P = newSet(`phone${uid()}`), poy = P.oy, p0 = T;
  rect(-60, poy - 60, W + 120, H + 120, '#ffe9a0'); for (let i = 0; i < 12; i++) { const q = (i / 12) * Math.PI * 2, at = (k) => [380 + Math.sin(k) * 900, poy + 420 - Math.cos(k) * 900]; poly([[380, poy + 420], at(q), at(q + 0.18)], '#ffd86a'); }
  const hp = castIn(P, 'hHome', { idSuffix: uid(), x: 330, y: 820, scale: 2.7, facing: 'right', expression: 'happy', shadow: false });
  const ph = chatPhone(poy, 700, 24, 460, 672);
  text(930, poy + 132, '06:00', 22, '#8a8a9a', { depth: 20004 });
  cut(P);
  ph.type('Em dậy chưa?', p0 + 0.2, 0.8, p0 + 1.1);
  ph.bubble('H', ['Em dậy chưa?'], 160, p0 + 1.1); voice('Em dậy chưa?', p0 + 1.15);
  A(hp, 'nod', { duration: 0.6 }, p0 + 1.2);
  ph.typing(p0 + 2.0, p0 + 3.0, 250);
  ph.bubble('V', ['Dậy rồi…'], 250, p0 + 3.0); voice('Dậy rồi…', p0 + 3.1);
  expr(hp, 'happy', p0 + 3.1); A(hp, 'cheer', { duration: 0.8 }, p0 + 3.3);
  hold(4.4);
  // Back to the split: her phone drops, she sleeps on; he is already out
  cut(S);
  const B = T;
  rect(1214, oy + 380, 50, 22, '#2b2d33', { r: 5, ink: true, when: [[t0, B]] });
  group({ when: [[B, B + 0.6]], drift: { at: r2(B + 0.1), for: 0.35, dx: -40, dy: 30, easing: 'easeIn' } }, () => { fist(1200, oy + 470, 0.8, SKIN_V, { depth: 502 }); rect(1210, oy + 440, 50, 22, '#2b2d33', { r: 5, ink: true, depth: 503 }); });
  rect(1170, oy + 470, 50, 22, '#2b2d33', { r: 5, ink: true, depth: 504, when: [[B + 0.6, end]] });
  for (let k = 0; k < 3; k++) popK('z', 1060 + k * 34, 330 - k * 34, 30 + k * 8, '#8a6aa0', cycle(B + 0.5, end, 0.3, 3, k), { olw: 7 });
  pill('ngủ nướng +30 phút', 960, 650, 300, 28, '#c0507a', B + 0.7, end); cue('s_snore', B + 0.5, 0.6);
  // His side: the morning routine at full speed
  const steps = ['đánh răng', 'thay đồ', 'đội nón', 'nổ máy'];
  steps.forEach((l, i) => { const a = B + 0.3 + i * 0.8; pill(l, 320, 150 + i * 56, 210, 28, '#2f7a4a', a, end); tick(200, 150 + i * 56, a + 0.1, end, false); cue('s_pop', a, 0.4); });
  HIDE(h0, B + 1.2); SHOW(h, B + 1.2); cue('s_whoosh', B + 1.2, 0.5);
  A(h, 'cheer', { duration: 1 }, B + 3.4); cue('s_scooter', B + 4.2, 0.6);
  popK('brừm!', 300, 520, 50, '#4a90d9', [[B + 4.2, end]], { olw: 10 });
  hold(end - B);
};
// Waiting five metres from her gate; the time always runs 6:45 → 7:00.
const waitBeat = (r, full) => {
  const S = newSet(`wait${uid()}`), oy = S.oy, t0 = T, d = full ? 10.4 : 0.95, end = t0 + d, X = 420;
  alley(S, V[r].sky, [[full ? t0 + 6.6 : t0 + 0.6, 9999]]);
  const h = castIn(S, V[r].h, { idSuffix: uid(), x: X, y: 600, scale: 1.5, facing: 'right', expression: 'neutral' });
  const vs = castIn(S, V[r].v, { idSuffix: uid(), x: X - 82, y: 597, scale: 1.2, facing: 'right', expression: 'happy', depthShift: 8, visible: false });
  for (const c of [h, vs]) A(c, 'sit', { duration: 30 }, t0);
  scooter(X - 10, oy + 600, 1.35, { depth: 606, color: '#d9413a' }); helmet(X + 6, oy + 452, 1.42, '#4a7bd0', { depth: 602 });
  const ON = full ? t0 + 8.6 : t0 + 0.75;
  helmet(X - 78, oy + 480, 1.15, '#ff9fbf', { depth: 605.5, when: [[ON, 9999]] });
  cut(S); if (full) fadeK('#ffffff', 1, 0, t0, 0.3, 99000);
  // Timer
  const T0 = t0 + (full ? 0.4 : 0.05), T1 = full ? t0 + 6.4 : t0 + 0.65;
  screenK(40, 40, 230, 70, '#ffffff', [[t0, end]], { r: 35, ink: true, depth: 79990 });
  for (let m = 0; m <= 15; m++) popK(m === 15 ? '7:00' : `6:${45 + m}`, 155, 76, 40, m === 15 ? '#e0302a' : '#3b3b48', [[m ? T0 + ((T1 - T0) * m) / 15 : t0, m === 15 ? end : T0 + ((T1 - T0) * (m + 1)) / 15]], { olw: 0.1 });
  if (!full) {
    const v = castIn(S, V[r].v, { idSuffix: uid(), x: DOOR, y: 600, scale: 1.3, facing: 'left', expression: 'happy', visible: false });
    SHOW(v, t0 + 0.6); HIDE(v, ON); SHOW(vs, ON); expr(h, 'happy', ON);
    hold(d); return;
  }
  rect(X + 150, oy + 690, DOOR - X - 220, 6, '#ffffff', { depth: 700 }); for (const x of [X + 150, DOOR - 70]) rect(x - 3, oy + 676, 6, 34, '#ffffff', { depth: 700 });
  text((X + 80 + DOOR) / 2, oy + 676, '5m', 36, '#ffffff', { depth: 701, outline: '#3b3b48', olw: 6 });
  pill('Vườn Lài, quận 12', 640, 690, 300, 26, '#2a5aa8', t0 + 0.3, t0 + 2.4);
  // Yawn, sky, birds, watch
  expr(h, 'surprised', t0 + 0.8); popK('ngáp~', 560, 200, 44, '#8a8a9a', [[t0 + 0.8, t0 + 2.0]], { olw: 9 }); cue('s_snore', t0 + 0.8, 0.3);
  expr(h, 'thinking', t0 + 2.1); popK('(nhìn trời)', 560, 180, 32, '#3b3b48', [[t0 + 2.1, t0 + 3.3]], { olw: 7 });
  for (let i = 0; i < 3; i++) group({ when: [[t0 + 3.2, t0 + 6.2]], drift: { at: r2(t0 + 3.2 + i * 0.4), for: 2.6, dx: -1500, dy: -60, easing: 'linear' } }, () => { const bx = 1340 + i * 80, by = oy + 130 + i * 30; for (const s of [-1, 1]) bar(bx, by, 22, 4, s * 60, '#2b2b33', { depth: 3000 }); });
  for (let i = 0; i < 3; i++) popK(`${i + 1} con…`, 560 + i * 20, 200, 38, '#3b3b48', [[t0 + 3.6 + i * 0.7, t0 + 4.3 + i * 0.7]], { olw: 8 });
  cue('s_birds', t0 + 3.3, 0.4);
  expr(h, 'neutral', t0 + 5.7); popK('mấy giờ rồi ta…', 560, 200, 34, '#3b3b48', [[t0 + 5.7, t0 + 6.4]], { olw: 7 });
  // The gate opens
  const OP = t0 + 6.6;
  const v = castIn(S, V[r].v, { idSuffix: uid(), x: DOOR, y: 600, scale: 1.3, facing: 'left', expression: 'happy', visible: false });
  SHOW(v, OP + 0.1); A(v, 'walk', { to: { x: X + 170, y: oy + 600 }, duration: 1.2 }, OP + 0.3); cue('s_slam', OP, 0.4);
  say(v, 'Đi thôi anh!', 1.4, { at: OP + 1.0 });
  expr(h, 'happy', OP + 1.0); A(h, 'cheer', { duration: 0.8 }, OP + 1.2);
  for (let i = 0; i < 5; i++) sparkle(X + 10 + i * 24, oy + 330 - (i % 2) * 20, 10, '#ffe14d', { ink: true, depth: 3000, when: cycle(OP + 1.2, end, 0.2, 2, i % 2) });
  popK('tươi tỉnh lại ngay!', 560, 160, 36, '#e0702a', [[OP + 1.3, end]], { olw: 8 });
  HIDE(v, ON); SHOW(vs, ON);
  hold(d);
};
// The street stall: breakfast, or dinner at night.
const stallBeat = (r, full, night = false, dish = V[r].dish) => {
  const S = newSet(`stall${uid()}`), oy = S.oy, t0 = T, d = full ? 6.0 : night ? 2.6 : 0.75, end = t0 + d;
  stall(S, dish, night);
  const h = castIn(S, V[r].h, { idSuffix: uid(), x: 470, y: 586, scale: 1.55, facing: 'right', expression: 'happy', holding: 'barechopsticks' });
  const v = castIn(S, V[r].v, { idSuffix: uid(), x: 820, y: 586, scale: 1.32, facing: 'left', expression: 'happy', holding: 'barechopsticks' });
  for (const c of [h, v]) A(c, 'sit', { duration: 20 }, t0);
  cut(S, 640, 380, 1.1);
  const n = Math.max(1, Math.floor(d / 0.9));
  for (let i = 0; i < n; i++) A(i % 2 ? v : h, 'eat', { duration: 0.8 }, t0 + i * 0.9);
  if (full || night) {
    pill(night ? '19:30 · ăn tối' : '7:05 · ăn sáng', 640, 690, 280, 28, '#c0302a', t0 + 0.2, end);
    for (let k = 0; k < 2; k++) popK(dish === 'BÁNH MÌ' ? 'rộp rộp' : 'xì xụp', 640, 330 - k * 8, 40, '#e0702a', cycle(t0 + 0.6, end, 0.25, 2, k), { olw: 9 });
    cue(dish === 'BÁNH MÌ' ? 's_paper' : 's_slurp', t0 + 0.6, 0.5);
  }
  if (full) { chat('ngon ghê!', 880, 230, t0 + 2.6, t0 + 4.2, '#ffd3e2'); chat('mai ăn nữa nha', 420, 220, t0 + 4.0, end, '#cfe3fb'); }
  hold(d);
};
// The chibi map of the ride, north up, after the real streets: Vườn Lài (quận 12) crosses sông Vàm Thuật
// on cầu sắt An Phú Đông into Nguyễn Thái Sơn (Gò Vấp), then Lê Quang Định and Bạch Đằng (Bình Thạnh),
// ngã tư Hàng Xanh, cầu Sài Gòn over the Saigon river, and Thảo Điền on the far bank.
// [name, x, y, label dx, label dy]
const ROUTE = [['Vườn Lài', 230, 92, -130, 0], ['cầu sắt An Phú Đông', 250, 196, 160, 12], ['Nguyễn Thái Sơn', 290, 400, 130, 0], ['Lê Quang Định', 450, 500, 0, 52], ['Bạch Đằng', 650, 545, 0, 52], ['ngã tư Hàng Xanh', 780, 515, 0, -70], ['cầu Sài Gòn', 930, 470, 0, -70], ['Home Credit (Thảo Điền)', 1100, 400, 0, -70]];
const label = (x, y, i, t) => springIn(t, 9999, (k, when) => { const [nm, px, py, lx, ly] = ROUTE[i]; const w = (nm.length * 13 + 30) * k; rect(x + px + lx - w / 2, y + py + ly - 18 * k, w, 36 * k, '#ffffff', { r: 18 * k, ink: true, depth: 30, when }); text(x + px + lx, y + py + ly, nm, 24 * k, '#3b3b48', { depth: 31, when }); });
// Points that bend each leg so the roads are not ruler-straight.
const BEND = [[], [], [[262, 260], [276, 330]], [[360, 470]], [[560, 540]], [], [], [[1010, 430]]];
const legPts = (i) => [ROUTE[i - 1].slice(1, 3), ...BEND[i], ROUTE[i].slice(1, 3)];
const mapCard = (segs) => {
  // segs: [[from index, to index, start, duration], ...] laid out by the caller
  const c = card((x, y) => {
    rect(x - 20, y - 20, W + 40, H + 40, '#f4ead2');
    // Side streets and blocks
    for (let i = 0; i < 26; i++) rect(x + rnd(i) * 1240, y + rnd(i + 40) * 700, 60 + rnd(i + 3) * 90, 40 + rnd(i + 5) * 60, '#e9dfc4', { r: 8 });
    for (let i = 0; i < 9; i++) line(x + rnd(i + 70) * 1200, y - 20, x + rnd(i + 80) * 1200, y + 740, 8, '#fffaf0');
    for (let i = 0; i < 6; i++) line(x - 20, y + 60 + i * 120, x + 1300, y + 80 + i * 110, 8, '#fffaf0');
    for (const [px, py, r] of [[120, 560, 60], [560, 330, 50], [1200, 600, 70]]) circle(x + px, y + py, r, '#cfe3b0', { opacity: 0.9 });
    // Sông Vàm Thuật: across the top, flowing into the Saigon river
    const vt = [[-20, 168], [120, 190], [250, 196], [420, 178], [600, 205], [760, 250], [900, 262]];
    for (let i = 1; i < vt.length; i++) line(x + vt[i - 1][0], y + vt[i - 1][1], x + vt[i][0], y + vt[i][1], 46, '#8fcbe8');
    text(x + 640, y + 172, 'sông Vàm Thuật', 20, '#4a88a8');
    // The Saigon river, top to bottom along the right
    const sg = [[900, -20], [930, 150], [900, 262], [940, 400], [920, 520], [980, 640], [960, 740]];
    for (let i = 1; i < sg.length; i++) line(x + sg[i - 1][0], y + sg[i - 1][1], x + sg[i][0], y + sg[i][1], 120, '#8fcbe8');
    text(x + 990, y + 690, 'sông Sài Gòn', 22, '#4a88a8');
    // District names
    for (const [nm, px, py] of [['QUẬN 12', 110, 50], ['GÒ VẤP', 130, 330], ['PHÚ NHUẬN', 230, 650], ['BÌNH THẠNH', 600, 360], ['THẢO ĐIỀN', 1150, 220]]) text(x + px, y + py, nm, 26, '#c8b890');
    // North arrow
    poly([[x + 60, y + 580], [x + 76, y + 624], [x + 44, y + 624]], '#3b3b48', { ink: true }); text(x + 60, y + 644, 'B', 22, '#3b3b48');
    // The route, then the two bridges on top
    for (let i = 1; i < ROUTE.length; i++) { const p = legPts(i); for (let k = 1; k < p.length; k++) line(x + p[k - 1][0], y + p[k - 1][1], x + p[k][0], y + p[k][1], 24, '#ffffff', { ink: true, stroke: '#c8bca0', lw: 2 }); }
    const bridge = (px, py, len, deg, col) => { bar(x + px, y + py, len, 30, deg, col, { ink: true, depth: 3 }); for (let k = -2; k <= 2; k++) bar(x + px + k * 12 * Math.cos((deg * Math.PI) / 180), y + py + k * 12 * Math.sin((deg * Math.PI) / 180), 26, 3, deg + 60, '#ffffff', { depth: 3.1 }); };
    bridge(250, 196, 70, 100, '#7a6a5a');
    bridge(930, 470, 120, 160, '#9aa3b0');
    for (const [, px, py] of ROUTE) circle(x + px, y + py, 12, '#e0402a', { ink: true, depth: 5 });
    for (const [a, b, t, dd] of segs) {
      for (let s = a; s < b; s++) {
        const ts = t + ((s - a) * dd) / (b - a), te = ts + dd / (b - a), p = legPts(s + 1);
        const lens = p.slice(1).map((q, k) => Math.hypot(q[0] - p[k][0], q[1] - p[k][1])), tot = lens.reduce((u, v) => u + v, 0);
        let u = ts;
        p.slice(1).forEach(([x1, y1], k) => {
          const [x0, y0] = p[k], v = u + ((te - ts) * lens[k]) / tot, lastLeg = s === b - 1 && b === ROUTE.length - 1 && k === p.length - 2;
          const n = Math.max(2, Math.round(lens[k] / 30));
          for (let j = 0; j < n; j++) circle(x + x0 + ((x1 - x0) * (j + 0.5)) / n, y + y0 + ((y1 - y0) * (j + 0.5)) / n, 5, '#e0402a', { depth: 6, when: [[u + ((v - u) * j) / n, 9999]] });
          group({ when: [[u, lastLeg ? 9999 : v]], drift: { at: r2(u), for: Math.max(0.02, r2(v - u)), dx: x1 - x0, dy: y1 - y0, easing: 'linear' } }, () => {
            ellipse(x + x0, y + y0 - 8, 34, 14, '#d9413a', { ink: true, depth: 20 }); for (const q of [-22, 22]) circle(x + x0 + q, y + y0 + 6, 9, '#2b2d33', { ink: true, depth: 19 });
            circle(x + x0 + 8, y + y0 - 34, 15, '#4a7bd0', { ink: true, depth: 21 }); circle(x + x0 - 14, y + y0 - 30, 13, '#ff9fbf', { ink: true, depth: 21 });
          });
          u = v;
        });
        if (dd / (b - a) > 0.4) label(x, y, s + 1, te - 0.05);
      }
    }
    if (segs[0][3] / (segs[0][1] - segs[0][0]) <= 0.4) return;
    label(x, y, 0, segs[0][2] - 0.05);
  });
  return c;
};
const trafficCard = (d) => {
  const t0 = T;
  const c = card((x, y) => {
    rect(x - 20, y - 20, W + 40, H + 40, '#8f97a3'); for (let i = 0; i < 10; i++) rect(x + i * 140, y + 350, 70, 10, '#ffffff');
    for (let r = 0; r < 5; r++) for (let i = 0; i < 11; i++) {
      const bx = x + 40 + i * 120 + (r % 2) * 50, by = y + 160 + r * 120, col = ['#4a7bd0', '#e0645a', '#5aa64a', '#f2c94c', '#9b6bd6'][(r + i) % 5];
      for (let k = 0; k < 2; k++) { const o = { when: cycle(t0, t0 + d, 0.1, 2, (k + i + r) % 2) }, dx = k ? 3 : -3; ellipse(bx + dx, by, 40, 15, r === 2 && i === 5 ? '#d9413a' : col, { ink: true, ...o }); circle(bx + dx + 6, by - 30, 15, r === 2 && i === 5 ? '#4a7bd0' : '#3b3b48', { ink: true, ...o }); if (r === 2 && i === 5) circle(bx + dx - 18, by - 26, 13, '#ff9fbf', { ink: true, ...o }); }
    }
  });
  cam(c.x, c.y, 1);
  slam('KẸT XE!', 640, 110, 100, '#ffe14d', t0 + 0.2, t0 + d, '#8a1410', 18);
  for (let k = 0; k < 2; k++) popK('bíp bíp!', 1000, 640 - k * 8, 44, '#ffffff', cycle(t0 + 0.4, t0 + d, 0.2, 2, k), { outline: '#2a2350', olw: 9 });
  pill('ngã tư Hàng Xanh', 260, 660, 300, 28, '#3b3b48', t0 + 0.2, t0 + d);
  cue('s_traffic', t0, 0.6, { len: d });
  hold(d);
};
const bridgeBeat = (r, d) => {
  const S = newSet(`bridge${uid()}`), oy = S.oy, t0 = T;
  sky(S, '#8fd0f5', '#e8f6ff', 600);
  rect(-60, oy + 470, W + 120, 300, '#6ab0d8'); for (let i = 0; i < 12; i++) rect(rnd(i) * 1280, oy + 500 + rnd(i + 3) * 200, 60, 4, '#d8f0ff', { opacity: 0.7 });
  group(scroll(t0, d, -1400), () => { for (let i = 0; i < 30; i++) { rect(-40 + i * 120, oy + 250, 14, 340, '#5a6a8a', { ink: true }); bar(-40 + i * 120, oy + 260, 170, 10, 135, '#5a6a8a', { ink: true }); } rect(-60, oy + 250, 4000, 20, '#5a6a8a', { ink: true }); });
  rect(-60, oy + 600, W + 120, 60, '#7a8090', { ink: true });
  group(scroll(t0, d, -2600), () => { for (let i = 0; i < 40; i++) rect(i * 100, oy + 560, 8, 40, '#c9ccd2', { ink: true }); rect(-60, oy + 556, 4400, 10, '#c9ccd2', { ink: true }); });
  const [h, v] = scooterRide(S, uid(), [V[r].h, V[r].v]);
  A(v, 'hug', { duration: d }, t0);
  wind(S, t0, t0 + d, 8);
  cut(S, 520, 400, 1.35);
  pill('cầu Sài Gòn', 640, 80, 220, 30, '#2a5aa8', t0 + 0.2, t0 + d);
  popK('gió sông mát rượi~', 900, 220, 36, '#ffffff', [[t0 + 0.8, t0 + d]], { outline: '#2a5a8a', olw: 8 });
  expr(h, 'happy', t0); cue('s_wind', t0, 0.5, { len: d }); cue('s_scooter', t0, 0.25, { len: d });
  hold(d);
};
// Drop-off at the office in the morning, or pick-up in the evening.
const officeBeat = (r, full, night) => {
  const S = newSet(`office${uid()}`), oy = S.oy, t0 = T, d = full ? (night ? 5.0 : 5.4) : 0.65, end = t0 + d;
  office(S, night);
  cut(S);
  if (!night) {
    const h = castIn(S, V[r].h, { idSuffix: uid(), x: 420, y: 640, scale: 1.5, facing: 'right', expression: 'happy' });
    A(h, 'sit', { duration: 20 }, t0); scooter(410, oy + 640, 1.35, { depth: 646, color: '#d9413a' }); helmet(426, oy + 492, 1.42, '#4a7bd0', { depth: 642 });
    const v = castIn(S, V[r].v, { idSuffix: uid(), x: 560, y: 630, scale: 1.3, facing: 'right', expression: 'happy' });
    A(v, 'walk', { to: { x: 810, y: oy + 615 }, duration: full ? 2.0 : 0.5 }, t0 + 0.1);
    if (full) {
      A(v, 'turn', { facing: 'left' }, t0 + 2.2); A(v, 'wave', { duration: 1.2 }, t0 + 2.3); A(h, 'wave', { duration: 1.2 }, t0 + 2.4);
      HIDE(v, t0 + 3.6); A(h, 'turn', { facing: 'left' }, t0 + 3.8);
      pill('7:55 · tới công ty', 640, 690, 300, 26, '#2f3a56', t0 + 0.2, t0 + 3.2);
      pill('…rồi về làm remote', 640, 690, 330, 28, '#2f7a4a', t0 + 3.8, end); cue('s_scooter', t0 + 3.9, 0.4);
    }
    hold(d); return;
  }
  const h = castIn(S, V[r].h, { idSuffix: uid(), x: 380, y: 640, scale: 1.55, facing: 'right', expression: 'happy' });
  const v = castIn(S, V[r].v, { idSuffix: uid(), x: 810, y: 615, scale: 1.3, facing: 'left', expression: 'happy', visible: false });
  SHOW(v, t0 + (full ? 1.4 : 0.1)); A(v, 'walk', { to: { x: 540, y: oy + 625 }, duration: full ? 1.8 : 0.45 }, t0 + (full ? 1.5 : 0.12));
  if (full) {
    clockFace(110, oy + 92, 44, 7, 0, { depth: 79990, when: [[t0 + 0.2, end]] }); pill('19:00', 230, 94, 150, 40, '#e0402a', t0 + 0.2, end);
    A(v, 'wave', { duration: 1 }, t0 + 3.4); A(h, 'wave', { duration: 1 }, t0 + 3.4); cue('s_crowd', t0, 0.2, { len: d });
  }
  hold(d);
};
// Home again: she goes in, turns, waves.
const doorBeat = (r, full) => {
  const S = newSet(`door${uid()}`), oy = S.oy, t0 = T, d = full ? 6.4 : 0.7, end = t0 + d, X = 420;
  alley(S, 'night', [[t0 + (full ? 2.0 : 0.4), t0 + (full ? 4.4 : 0.7)]]);
  const h = castIn(S, V[r].h, { idSuffix: uid(), x: X, y: 600, scale: 1.5, facing: 'right', expression: 'happy' });
  A(h, 'sit', { duration: 20 }, t0); scooter(X - 10, oy + 600, 1.35, { depth: 606, color: '#d9413a' }); helmet(X + 6, oy + 452, 1.42, '#4a7bd0', { depth: 602 });
  const v = castIn(S, V[r].v, { idSuffix: uid(), x: X + 170, y: 600, scale: 1.3, facing: 'right', expression: 'happy' });
  cut(S);
  A(v, 'walk', { to: { x: DOOR, y: oy + 600 }, duration: full ? 2.2 : 0.5 }, t0 + 0.1);
  rect(DOOR - 45, oy + 350, 90, 220, '#ffe9a0', { ink: true, depth: 50, when: [[t0 + (full ? 2.0 : 0.4), t0 + (full ? 4.4 : 0.7)]] });
  if (full) {
    A(v, 'turn', { facing: 'left' }, t0 + 2.4); A(v, 'wave', { duration: 1.4 }, t0 + 2.5); A(h, 'wave', { duration: 1.4 }, t0 + 2.6);
    HIDE(v, t0 + 4.2); cue('s_slam', t0 + 4.3, 0.4);
    slam('HẾT 1 NGÀY ĐI LÀM', 640, 140, 70, '#ffe14d', t0 + 4.6, end, '#2a2350', 14); cue('s_drum', t0 + 4.6, 0.7);
  } else HIDE(v, t0 + 0.6);
  hold(d);
};
// Weekend: just eating and talking.
const weekendBeat = (r, full) => {
  const S = newSet(`cafe${uid()}`), oy = S.oy, t0 = T, d = full ? 8.0 : 0.85, end = t0 + d;
  cafeRoom(S);
  cafeChair(470, oy + 600, 1.3, 1, 540); cafeChair(810, oy + 600, 1.3, -1, 540);
  cafeTable(640, oy + 612, 1.25, 600, { cups: true });
  const h = castIn(S, V[r].h, { idSuffix: uid(), x: 470, y: 560, scale: 1.75, facing: 'right', expression: 'happy' });
  const v = castIn(S, V[r].v, { idSuffix: uid(), x: 810, y: 560, scale: 1.5, facing: 'left', expression: 'happy' });
  for (const c of [h, v]) A(c, 'sit', { duration: 20 }, t0);
  cut(S, 640, 380, 1.1);
  if (!full) { chat('bla bla', 400, 210, t0, end); chat('haha', 880, 220, t0 + 0.2, end); hold(d); return; }
  // The bubbles pile on top of each other
  const L = [['bla bla', 400, 220], ['thiệt hả?', 880, 230], ['rồi sao nữa?', 420, 180], ['haha', 860, 190], ['bla bla bla', 380, 260], ['trời ơi!', 900, 260], ['kể tiếp đi', 440, 150], ['hihi', 860, 150]];
  L.forEach(([l, px, py], i) => { chat(l, px, py, t0 + 0.4 + i * 0.7, end); A(i % 2 ? v : h, 'gesture', { duration: 0.6 }, t0 + 0.4 + i * 0.7); });
  cue('s_giggle', t0 + 2.4, 0.5); cue('s_giggle', t0 + 5.2, 0.5);
  hold(d);
};

// Cảnh 13 — 6 giờ sáng (3:30–3:48)
mark('c13');
const LOOP_IN = T;
alarmCard(1.4);

musicBed('m_kid', 0.16, LOOP_IN);
splitBeat(0, true);

// Cảnh 14 — Đợi ở đầu hẻm (3:48–4:03)
mark('c14');
waitBeat(0, true);

// Cảnh 15 — Ăn sáng rồi đi làm (4:03–4:30)
mark('c15');
stallBeat(0, true);
{
  // The ride on the map, with the jam at Hàng Xanh and the wind on the bridge in between
  const m0 = T, A1 = 4.4, A2 = 1.2, A3 = 1.2;
  const TJ = m0 + A1, B0 = TJ + 2.6, M2 = B0, BR = M2 + A2, M3 = BR + 4.0;
  const c = mapCard([[0, 5, m0 + 0.4, A1 - 0.6], [5, 6, M2 + 0.05, A2 - 0.2], [6, 7, M3 + 0.05, A3 - 0.2]]);
  cam(c.x, c.y, 1); fadeK('#ffffff', 1, 0, m0, 0.3, 99000);
  cue('s_scooter', m0 + 0.4, 0.3, { len: A1 });
  hold(A1);
  trafficCard(2.6);
  cam(c.x, c.y, 1); hold(A2);
  bridgeBeat(0, 4.0);
  cam(c.x, c.y, 1); cue('s_ting', M3 + A3 - 0.2, 0.6); hold(A3);
}
officeBeat(0, true, false);

// Cảnh 16 — 7 giờ tối (4:30–4:45)
mark('c16');
officeBeat(0, true, true);
stallBeat(0, false, true, 'CƠM TẤM');
doorBeat(0, true);

// Cảnh 17 — Cuối tuần (4:45–4:58)
mark('c17');
{
  const t0 = T, end = t0 + 2.6;
  const c = card((x, y) => {
    rect(x - 20, y - 20, W + 40, H + 40, '#fdf0dc');
    rect(x + 410, y + 90, 460, 520, '#c9a27a', { r: 18, ink: true });
    rect(x + 440, y + 140, 400, 440, '#ffffff', { r: 6, ink: true }); text(x + 640, y + 230, 'THỨ 7', 70, '#e0402a'); text(x + 640, y + 380, '&', 50, '#9aa3b0'); text(x + 640, y + 500, 'CHỦ NHẬT', 64, '#e0402a');
    group({ drift: { at: r2(t0 + 0.4), for: 0.8, dx: 420, dy: 640, easing: 'easeIn' }, when: [[t0, t0 + 1.3]] }, () => { rect(x + 440, y + 140, 400, 440, '#ffffff', { r: 6, ink: true }); text(x + 640, y + 360, 'THỨ 6', 80, '#3b3b48'); });
  });
  cam(c.x, c.y, 1); cue('s_paper', t0 + 0.4, 0.6);
  hold(end - t0);
}
{
  const t0 = T;
  weekendBeat(0, true);
  narrateK(['"Cuối tuần thì đơn giản: đi ăn, nói chuyện.', 'Vậy thôi mà vui."'], t0 + 1.4, [3.2, 2.2]);
}

// Cảnh 18 — Vòng lặp (4:58–5:28): three fast rounds; it ends on the frame scene 13 starts on
mark('c18');
{
  const L0 = T;
  // The LOOP badge and the fast-forward mark, over every shot
  const loopBadge = (k) => (X, Y, z, when) => {
    const o = { depth: 95000, when }, cx = 140, cy = 70;
    rect(X(cx - 110 * k), Y(cy - 30 * k), (220 * k) / z, (60 * k) / z, '#2a2350', { r: (30 * k) / z, ink: true, stroke: '#ffffff', lw: 3 / z, ...o });
    for (let i = 0; i < 9; i++) { const a = -0.5 + (i / 9) * 5.2; circle(X(cx - 74 * k + Math.cos(a) * 15 * k), Y(cy + Math.sin(a) * 15 * k), (3.6 * k) / z, '#ffe14d', o); }
    poly([[X(cx - 74 * k + 15 * k), Y(cy - 14 * k)], [X(cx - 74 * k + 27 * k), Y(cy - 4 * k)], [X(cx - 74 * k + 8 * k), Y(cy - 2 * k)]], '#ffe14d', o);
    text(X(cx + 18 * k), Y(cy + 1), 'VÒNG LẶP', (26 * k) / z, '#ffffff', { depth: 95001, when });
  };
  hud(L0, L0 + 0.3, loopBadge(1.3)); hud(L0 + 0.3, 9999, loopBadge(1));
  const ff = (X, Y, z, when) => { for (const dx of [0, 26]) poly([[X(590 + dx), Y(40)], [X(616 + dx), Y(58)], [X(590 + dx), Y(76)]], '#ffffff', { depth: 95000, when, ink: true, stroke: INK, lw: 2 / z }); text(X(680), Y(59), 'x16', 28 / z, '#ffffff', { depth: 95000, when, outline: '#2a2350', olw: 5 / z }); };
  cue('s_ff', L0, 0.6);
  musicBed('m_kid', 0.2, L0);
  const MONTH = ['THÁNG 5', 'THÁNG 6', 'THÁNG 7', 'THÁNG 8', 'THÁNG 9'];
  for (let r = 1; r <= 3; r++) {
    const R0 = T;
    // Calendar pages flying across between rounds
    const mo = MONTH[r];
    for (let j = 0; j < 7; j++) hud(R0 + j * 0.06, R0 + (j + 1) * 0.06, (X, Y, z, when) => { const px = 1300 - j * 230, py = 620 - j * 80; rect(X(px - 90), Y(py - 60), 180 / z, 130 / z, '#ffffff', { r: 8 / z, ink: true, stroke: INK, lw: 2.5 / z, depth: 96000, when }); rect(X(px - 90), Y(py - 60), 180 / z, 36 / z, '#e0402a', { r: 8 / z, depth: 96001, when }); text(X(px), Y(py + 20), mo, 28 / z, '#3b3b48', { depth: 96002, when }); });
    alarmCard(0.45);
    splitBeat(r, false); waitBeat(r, false); stallBeat(r, false); mapCardFast(r);
    officeBeat(r, false, true); doorBeat(r, false); weekendBeat(r, false);
    hud(R0, T, ff);
  }
  // Back to 06:00: the frame scene 13 opened on, so 13–18 can be cut out as a loop
  mark('loopPoint');
  HUD.forEach((u) => { if (u[1] === 9999) u[1] = T; });
  alarmCard(1.4);
}
function mapCardFast(r) {
  const t0 = T, d = 0.9;
  const c = mapCard([[0, ROUTE.length - 1, t0 + 0.05, d - 0.1]]);
  cam(c.x, c.y, 1); void r;
  hold(d);
}

// ======================= Hồi 4 — Quyết định =======================
// Cảnh 19 — Phá vòng lặp (5:28–5:50)
mark('c19');
{
  const S = newSet('break19'), oy = S.oy, t0 = T, X = 420, SCR = t0 + 1.6;
  alley(S, 'night', [[SCR + 1.8, SCR + 4.4]]);
  const h = castIn(S, 'hL0', { idSuffix: '19', x: X, y: 600, scale: 1.5, facing: 'right', expression: 'happy' });
  A(h, 'sit', { duration: 30 }, t0); scooter(X - 10, oy + 600, 1.35, { depth: 606, color: '#d9413a' }); helmet(X + 6, oy + 452, 1.42, '#4a7bd0', { depth: 602 });
  const v = castIn(S, 'vL0', { idSuffix: '19', x: X + 170, y: 600, scale: 1.3, facing: 'right', expression: 'happy' });
  // Still spinning: the loop badge is up again, the days still racing
  const badgeAgain = (X2, Y2, z, when) => { rect(X2(30), Y2(40), 220 / z, 60 / z, '#2a2350', { r: 30 / z, ink: true, stroke: '#ffffff', lw: 3 / z, depth: 95000, when }); text(X2(140), Y2(71), 'VÒNG LẶP', 26 / z, '#ffffff', { depth: 95001, when }); };
  hud(t0, SCR, badgeAgain);

  // The loop breaks
  for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; hud(SCR, SCR + 1.2, (X2, Y2, z, when) => group({ when, drift: { at: r2(SCR), for: 1.0, dx: (Math.cos(a) * 220) / z, dy: (Math.sin(a) * 160 + 200) / z, easing: 'easeOut' } }, () => rect(X2(70 + (i % 5) * 20), Y2(50 + Math.floor(i / 5) * 24), 22 / z, 22 / z, i % 2 ? '#2a2350' : '#ffe14d', { depth: 95000, ink: true, stroke: '#ffffff', lw: 1.5 / z }))); }
  cut(S, 640, 360, 1.0);
  A(v, 'walk', { to: { x: DOOR, y: oy + 600 }, duration: 3.6 }, t0 + 0.1);
  rect(DOOR - 45, oy + 350, 90, 220, '#ffe9a0', { ink: true, depth: 50, when: [[SCR + 1.8, SCR + 4.4]] });
  rect(-60, oy - 60, W + 120, H + 120, '#8fa8c8', { opacity: 0.45, depth: 2600, when: [[SCR, SCR + 1.4]] });
  slam('RẸT!', 640, 200, 120, '#ffffff', SCR, SCR + 1.4, '#2a2350', 20); cue('s_swipe', SCR, 1); cue('s_freeze', SCR + 0.1, 0.8); shake(SCR, 10);
  musicBed(null, 0, SCR);
  musicBed('m_piano', 0.18, SCR + 1.4);
  A(v, 'turn', { facing: 'left' }, SCR + 4.0); A(v, 'wave', { duration: 1.2 }, SCR + 4.1); A(h, 'wave', { duration: 1.2 }, SCR + 4.2);
  HIDE(v, SCR + 5.4); cue('s_slam', SCR + 5.5, 0.4);

  hold(SCR + 6.0 - t0);
  // The thought: Mum and Dad at home, Vân standing shyly beside them
  cut(S);
  const B = T, BE = B + 3.0, bw = [[B + 0.3, BE]];
  expr(h, 'thinking', B);
  for (const [cx, cy, r] of [[470, 380, 12], [440, 330, 20], [400, 270, 30]]) circle(cx, oy + cy, r, '#ffffff', { ink: true, depth: 100, when: bw });
  for (const [cx, cy, rx, ry] of [[250, 150, 230, 120], [420, 120, 170, 100], [120, 160, 130, 90], [260, 70, 160, 80]]) ellipse(cx, oy + cy, rx, ry, '#ffffff', { ink: true, lw: 3, depth: 101, when: bw });
  for (const [cx, cy, rx, ry] of [[250, 150, 226, 116], [420, 120, 166, 96], [120, 160, 126, 86], [260, 70, 156, 76]]) ellipse(cx, oy + cy, rx, ry, '#fff6ec', { depth: 102, when: bw });
  group({ when: bw }, () => woodSofa(110, 330, oy + 220, oy + 262, '#e0a05a', 240));
  const dad = castIn(S, 'boH', { idSuffix: '19', x: 170, y: 250, scale: 0.75, facing: 'right', expression: 'happy', visible: false, shadow: false });
  const mom = castIn(S, 'meH', { idSuffix: '19', x: 270, y: 250, scale: 0.72, facing: 'right', expression: 'happy', visible: false, shadow: false });
  const vt = castIn(S, 'vBday', { idSuffix: '19t', x: 420, y: 262, scale: 0.62, facing: 'left', expression: 'scared', visible: false, shadow: false });
  for (const c of [dad, mom, vt]) { SHOW(c, B + 0.5); HIDE(c, BE); }
  for (const c of [dad, mom]) A(c, 'sit', { duration: 7 }, B);
  for (const x of [412, 432]) ellipse(x, oy + 200, 5, 3, '#ff8aa0', { opacity: 0.8, depth: 400, when: [[B + 0.6, BE]] });
  popK('(khép nép)', 560, 120, 26, '#8a3a5a', [[B + 1.2, BE]], { olw: 6 });
  cue('s_dream', B + 0.2, 0.6);
  hold(3.0);
  // Decided
  cut(S, X + 20, 380, 2.1);
  const D = T;
  expr(h, 'fierce', D); A(h, 'tremble', { duration: 0.7 }, D + 0.2);
  popK('(siết tay lái)', 660, 620, 30, '#ffffff', [[D + 0.2, D + 2]], { outline: '#2a2350', olw: 7 });
  for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; bar(X + 30 + Math.sin(a) * 160, oy + 380 - Math.cos(a) * 160, 60, 6, (a * 180) / Math.PI, '#ffe14d', { depth: 3000, when: cycle(D + 0.6, D + 3, 0.12, 2, i % 2) }); }
  slam('QUYẾT ĐỊNH RỒI', 640, 150, 92, '#ffe14d', D + 0.6, D + 3.2, '#8a1410', 18); cue('s_drum', D + 0.6, 1); shake(D + 0.7, 9);
  hold(3.2);
  cut(S, 640, 380, 1.1);
  narrateK(['"Chở đi chở về cả trăm ngày.', 'Tới lúc phải chở Vân về một chỗ khác."'], T + 0.2, [2.6, 3.0]);
  hold(5.9);
}

// Cảnh 20 — Kết (5:50–6:00)
mark('c20');
{
  const S = newSet('text20'), oy = S.oy, t0 = T;
  rect(-60, oy - 60, W + 120, H + 120, '#1d2248'); for (let i = 0; i < 30; i++) circle(rnd(i) * 1280, oy + rnd(i + 9) * 720, 2, '#fff4c2');
  const h = castIn(S, 'hL0', { idSuffix: '20', x: 330, y: 820, scale: 2.7, facing: 'right', expression: 'fierce', shadow: false });
  const ph = chatPhone(oy, 700, 24, 460, 672);
  cut(S); fadeK('#000000', 1, 0, t0, 0.3, 99000);
  ph.type('Cuối tuần này em về nhà anh…', t0 + 0.4, 2.2, t0 + 2.8);
  ph.bubble('H', ['Cuối tuần này em về nhà anh,', 'ra mắt bố mẹ nha.'], 140, t0 + 2.9);
  voice('Cuối tuần này em về nhà anh, ra mắt bố mẹ nha.', t0 + 2.9);
  expr(h, 'scared', t0 + 3.4); A(h, 'tremble', { duration: 1.0 }, t0 + 3.5);
  popK('gửi rồi!!', 330, 200, 44, '#ffe14d', [[t0 + 3.2, t0 + 5.4]], { outline: '#2a2350', olw: 9 });
  hold(5.4);
  // Her side
  const S2 = newSet('vroom20'), oy2 = S2.oy, v0 = T;
  vanRoom(S2, { dark: true });
  const v = castIn(S2, 'vBday', { idSuffix: '20', x: VBED.x, y: VBED.y, scale: 1.4, facing: 'left', expression: 'neutral' });
  A(v, 'sit', { duration: 12 }, v0);
  rect(-60, oy2 - 60, W + 120, H + 120, '#1a1e4a', { opacity: 0.25, depth: 2500 });
  rect(VBED.x - 120, oy2 + 360, 44, 74, '#2b2d33', { r: 8, ink: true, depth: 2600 }); rect(VBED.x - 116, oy2 + 366, 36, 62, '#cfe3fb', { r: 5, depth: 2601 });
  circle(VBED.x - 98, oy2 + 400, 120, '#cfe3fb', { opacity: 0.12, depth: 2602 });
  cut(S2, VBED.x - 60, 380, 1.8);
  expr(v, 'surprised', v0 + 0.6); A(v, 'startle', { duration: 0.7 }, v0 + 0.6);
  popK('!!', 860, 170, 80, '#ffe14d', [[v0 + 0.6, v0 + 2.4]], { outline: '#2a2350', olw: 12 }); cue('s_pop', v0 + 0.6, 0.7);
  springIn(v0 + 1.8, v0 + 4.6, (k, when) => { sparkle(VBED.x - 70, oy2 + 448, 30 * k, '#ffe14d', { ink: true, depth: 2700, when }); sparkle(VBED.x - 50, oy2 + 430, 14 * k, '#ffffff', { ink: true, depth: 2700, when }); });
  popK('love', 640, 560, 40, '#ffd970', [[v0 + 2.0, v0 + 4.6]], { outline: '#6a4a10', olw: 8 }); cue('s_ting', v0 + 1.8, 1);
  musicBed('m_love', 0.18);
  hold(2.6);
  cut(S2, 640, 360, 1.0);
  slam('Còn tiếp…', 640, 170, 96, '#ffffff', T + 0.6, T + 4.2, '#a03a5a', 18); cue('s_ting', T + 0.6, 0.8);
  fadeK('#000000', 0, 1, T + 3.2, 0.9, 99500, 14);
  hold(4.2);
}

counterHud(T + 0.3);
drawHud(T + 0.3);
writeFilm(EPISODE, { title: 'Tập 5: Lắc tay chữ Love', outScale: 1.5 });

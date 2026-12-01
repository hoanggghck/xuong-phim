// The five, drawn as 1950s geometric figures in the Mid-century Cartoon engine.
// Limited animation: bodies are held drawings; only arms, hands, eyes and mouths move.
// Units: feet at (0,0), head top about -600. Angles: 0 = screen right, PI/2 = down.
import { PAL, shape, ink, ellipse, spline, xform, move, rrect, rect, TAU, path, reg, sparkle } from './toon.js';

export const COL = {
  paper: PAL.paper, ink: PAL.ink,
  coral: '#E4613F', coralD: '#B8452B',
  mustard: '#E8B43A', mustardD: '#C08A1E', mustardL: '#F3D37F',
  teal: '#3FA7A0', tealD: '#257A74', tealL: '#8ACFC6',
  blue: '#7F9CC0', blueD: '#5B789E',
  avocado: '#A7AE5B', avocadoD: '#7E8538',
  pink: '#F0B4A8', pinkD: '#D98F82',
  plum: '#6E4A6B', navy: '#3B4766', navyD: '#2A3350',
  brown: '#8A5A3A', brownD: '#6A422A', cream: '#FBF6EA', creamD: '#E9DFC8',
  chrome: '#C9CFCB', chromeD: '#8E9894', tomato: '#D9503A',
};

// ---------------------------------------------------------------- who is who
export const MEMBERS = {
  tu: { name: 'Tú', species: 'ox', build: 'round', skin: '#C9A27E', skinD: '#A88260', muzzle: '#EAD3B4', top: COL.mustard, topD: COL.mustardD, pants: '#5A3E2B', outfit: 'hoodie', hat: 'pilot' },
  hoang: { name: 'Hoàng', species: 'pig', build: 'round', skin: '#F2B6A8', skinD: '#D98F82', top: COL.cream, topD: COL.creamD, pants: '#4A4F5A', outfit: 'hoodie', glasses: 'round' },
  duc: { name: 'Đức', species: 'mouse', build: 'slim', skin: '#A3A7AD', skinD: '#80858C', inner: '#F0B4A8', top: COL.teal, topD: COL.tealD, pants: '#2F4F43', outfit: 'hoodie' },
  hieu: { name: 'Hiếu', species: 'mouse', build: 'chubby', skin: '#B8B1B8', skinD: '#958D95', inner: '#F0B4A8', top: COL.navy, topD: COL.navyD, pants: '#262C3E', outfit: 'suit', glasses: 'oval' },
  tai: { name: 'Tài', species: 'cat', build: 'slim', skin: '#FBF1E0', skinD: '#E3D3B8', patch: '#E39A45', patch2: '#3A2E2A', inner: '#F0B4A8', top: '#9C6B45', topD: '#7A5033', pants: '#4A3A2C', outfit: 'hoodie' },
};
export const ORDER = ['tu', 'hoang', 'duc', 'hieu', 'tai'];

const UA = 108, FA = 100;
const bw = m => m.build === 'chubby' ? 66 : m.build === 'round' ? 58 : 50;   // half torso width at the shoulders
export function armJoints(m, pose, which) {
  const w = bw(m) - 6, sh = [which === 'F' ? w : -w, -384];
  const rest = which === 'F' ? { a1: 1.36, a2: 1.5 } : { a1: 1.78, a2: 1.64 };
  const arm = pose[which === 'F' ? 'armF' : 'armB'] || rest;
  const el = [sh[0] + Math.cos(arm.a1) * UA, sh[1] + Math.sin(arm.a1) * UA];
  const ha = [el[0] + Math.cos(arm.a2) * FA, el[1] + Math.sin(arm.a2) * FA];
  return { sh, el, ha, a2: arm.a2 };
}
// local -> screen (before the camera)
export function toScreen(pose, p) { const s = pose.s ?? 1; return [pose.x + p[0] * s, pose.y + p[1] * s]; }
// two-bone IK: arm angles that put the hand at a local target point
export function reach(m, which, target, bend = 1) {
  const w = bm(m, which), dx = target[0] - w[0], dy = target[1] - w[1];
  const d = Math.min(UA + FA - 0.5, Math.max(Math.abs(UA - FA) + 1, Math.hypot(dx, dy)));
  const base = Math.atan2(dy, dx), cosA = (UA * UA + d * d - FA * FA) / (2 * UA * d);
  const a1 = base - bend * Math.acos(Math.max(-1, Math.min(1, cosA)));
  const el = [w[0] + Math.cos(a1) * UA, w[1] + Math.sin(a1) * UA];
  const a2 = Math.atan2(w[1] + Math.sin(base) * d - el[1], w[0] + Math.cos(base) * d - el[0]);
  return { a1, a2 };
}
function bm(m, which) { const w = bw(m) - 6; return [which === 'F' ? w : -w, -384]; }

// UPA four-finger glove (three fingers + thumb), along angle a from the wrist
export function drawHand(ctx, x, y, a, kind = 'open', side = 1, k = 1, skin = PAL.white) {
  const parts = [], seps = [];
  const E = (cx, cy, rx, ry, rot = 0) => parts.push(ellipse(cx, cy, rx, ry, 18, 0, TAU, rot));
  E(12, 0, 15, 13.5);
  if (kind === 'open') { [-0.62, 0, 0.62].forEach(r => E(12 + Math.cos(r) * 25, Math.sin(r) * 25, 12, 5, r)); E(4, -15 * side, 10, 5, -1.35 * side); }
  else if (kind === 'flat') { [-10, 0, 10].forEach((dy, i) => E(34 + (i === 1 ? 3 : 0), dy, 13, 4.8)); E(10, -15 * side, 9, 5, -0.9 * side); seps.push([[24, -5], [40, -5]], [[24, 5], [40, 5]]); }
  else if (kind === 'point') { E(38, -5 * side, 19, 4.8); E(25, 5 * side, 7, 6); E(20, 11 * side, 6, 5.5); E(8, -14 * side, 8.5, 5, -1.0 * side); }
  else { E(26, -8, 6.5, 6.5); E(28, 1, 6.5, 6.5); E(25, 10, 6, 6); E(12, -14 * side, 9, 5.5, -0.4 * side); seps.push([[22, -3.5], [30, -3.5]], [[22, 5.5], [29, 5.5]]); }
  const P = parts.map(p => xform(p, x, y, a, k));
  ctx.save(); ctx.strokeStyle = PAL.ink; ctx.lineWidth = 6 * k; ctx.lineJoin = 'round';
  for (const p of P) { path(ctx, p); ctx.stroke(); }
  const o = reg(77, 0.6); ctx.fillStyle = skin;
  for (const p of P) { path(ctx, move(p, o[0] * 0.5, o[1] * 0.5)); ctx.fill(); }
  ctx.lineWidth = 2.4 * k; ctx.lineCap = 'round';
  for (const s2 of seps) { const q = xform(s2, x, y, a, k); ctx.beginPath(); ctx.moveTo(...q[0]); ctx.lineTo(...q[1]); ctx.stroke(); }
  ctx.restore();
}

function sleeve(ctx, J, seed, col, cuff) {
  const P = spline([J.sh, [(J.sh[0] + J.el[0]) / 2, (J.sh[1] + J.el[1]) / 2], J.el, [(J.el[0] + J.ha[0]) / 2, (J.el[1] + J.ha[1]) / 2], J.ha], false, 6);
  ink(ctx, P, 30, { seed, taper: false, wob: 0.08 });
  const o = reg(seed, 1);
  ink(ctx, move(P, o[0] * 0.6, o[1] * 0.6), 21, { seed: seed + 1, taper: false, wob: 0.05, color: col });
  const a = J.a2, cx = J.ha[0] - Math.cos(a) * 9, cy = J.ha[1] - Math.sin(a) * 9;
  ink(ctx, [[cx + Math.cos(a + 1.57) * 14, cy + Math.sin(a + 1.57) * 14], [cx - Math.cos(a + 1.57) * 14, cy - Math.sin(a + 1.57) * 14]], 3, { seed: seed + 2, taper: false, color: cuff });
}
function drawArm(ctx, m, pose, which, seed) {
  const J = armJoints(m, pose, which);
  const prop = pose.prop && (pose.prop.hand || 'F') === which ? pose.prop : null;
  if (prop && prop.behind) prop.draw(ctx, J);
  sleeve(ctx, J, seed, m.top, m.topD);
  const hk = pose[which === 'F' ? 'handF' : 'handB'] || 'open';
  drawHand(ctx, J.ha[0], J.ha[1], J.a2, hk, which === 'F' ? -1 : 1, 1, PAL.white);
  if (prop && !prop.behind) prop.draw(ctx, J);
  return J;
}

// pose: { x, y, s, face, armF, armB, handF, handB, blink, look:[dx,dy], prop:{hand, behind, draw(ctx, J)} }
export function drawMember(ctx, id, pose, t = 0) {
  const m = MEMBERS[id], face = pose.face || 'neutral', W = bw(m);
  ctx.save(); ctx.translate(pose.x, pose.y); ctx.scale(pose.s ?? 1, pose.s ?? 1);
  if (pose.shadow !== false) { ctx.save(); ctx.globalAlpha = 0.16; ctx.fillStyle = PAL.ink; ctx.beginPath(); ctx.ellipse(8, 2, W + 44, 11, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  if (m.species === 'mouse' || m.species === 'cat' || m.species === 'pig') tail(ctx, m);
  drawArm(ctx, m, pose, 'B', 70);
  // legs + shoes
  const lw = m.build === 'chubby' ? 30 : 24;
  [[-1, 42], [1, 44]].forEach(([sd, sdd]) => {
    const cx = sd * (W * 0.42);
    shape(ctx, [[cx - lw, -292], [cx + lw, -292], [cx + lw * 0.8, -26], [cx - lw * 0.8, -26]], { fill: m.pants, line: 3.8, seed: sdd, grain: 0.3, breaks: 0.15 });
    shape(ctx, spline([[cx - 26 + sd * 6, -4], [cx - 18 + sd * 6, -26], [cx + 18 + sd * 10, -24], [cx + 30 + sd * 10, -2]], true, 4), { fill: PAL.ink, line: 0, off: [0, 0], grain: 0 });
  });
  // torso: a trapezoid-ish egg, the garment in two flat colours
  const torso = m.build === 'chubby'
    ? spline([[-W, -380], [-W + 14, -402], [W - 14, -402], [W, -380], [W + 18, -330], [W + 8, -286], [-W - 8, -286], [-W - 18, -330]], true, 6)
    : spline([[-W, -380], [-W + 12, -400], [W - 12, -400], [W, -380], [W - 4, -310], [W, -282], [-W, -282], [-W + 4, -310]], true, 6);
  shape(ctx, torso, { fill: m.top, line: 4.2, seed: 50, grain: 0.35, breaks: 0.2, shade: [{ pts: [[W * 0.45, -410], [W + 30, -410], [W + 30, -270], [W * 0.5, -270]], color: m.topD, alpha: 0.55 }] });
  if (m.outfit === 'hoodie') {
    shape(ctx, rrect(-W * 0.55, -340, W * 1.1, 40, 10), { fill: m.topD, line: 2.8, seed: 51, grain: 0.2, breaks: 0.35 });   // kangaroo pocket
    ink(ctx, [[-12, -398], [-14, -352]], 2.6, { seed: 52, color: PAL.white });
    ink(ctx, [[12, -398], [14, -356]], 2.6, { seed: 53, color: PAL.white });
    shape(ctx, rrect(-W + 4, -300, W * 2 - 8, 16, 6), { fill: m.topD, line: 2.4, seed: 54, grain: 0.15, breaks: 0.4 }); // ribbed hem
  } else {
    // suit: white shirt V, a coral tie, lapels, two buttons
    shape(ctx, [[-24, -402], [24, -402], [0, -330]], { fill: PAL.white, line: 2.8, seed: 55, grain: 0.1 });
    shape(ctx, [[-7, -398], [7, -398], [10, -350], [0, -336], [-10, -350]], { fill: COL.coral, line: 2.6, seed: 56, grain: 0.15 });
    ink(ctx, [[-26, -402], [-6, -334], [-14, -300]], 3.2, { seed: 57 });
    ink(ctx, [[26, -402], [6, -334], [14, -300]], 3.2, { seed: 58 });
    [[0, -318], [0, -298]].forEach(([x, y], i) => shape(ctx, ellipse(x + 2, y, 4.5, 4.5, 10), { fill: PAL.ink, line: 0, off: [0, 0], grain: 0, seed: 59 + i }));
  }
  drawHead(ctx, m, pose, face, t);
  drawArm(ctx, m, pose, 'F', 60);
  ctx.restore();
}

function tail(ctx, m) {
  if (m.species === 'pig') { ink(ctx, spline([[-W0(m), -300], [-W0(m) - 22, -312], [-W0(m) - 30, -296], [-W0(m) - 18, -290], [-W0(m) - 26, -276]], false, 6), 5, { seed: 20, color: m.skinD }); return; }
  const c = m.species === 'cat' ? m.patch : m.skinD;
  ink(ctx, spline([[-W0(m) + 10, -300], [-W0(m) - 50, -270], [-W0(m) - 70, -200], [-W0(m) - 40, -150], [-W0(m) - 60, -110]], false, 8), m.species === 'cat' ? 16 : 6, { seed: 21, color: PAL.ink, taper: true });
  ink(ctx, spline([[-W0(m) + 10, -300], [-W0(m) - 50, -270], [-W0(m) - 70, -200], [-W0(m) - 40, -150], [-W0(m) - 60, -110]], false, 8).map(([x, y]) => [x + 2, y + 2]), m.species === 'cat' ? 9 : 2.5, { seed: 22, color: c, taper: true });
}
const W0 = m => bw(m);

// ---------------------------------------------------------------- heads (front view)
function drawHead(ctx, m, pose, face, t) {
  const blink = pose.blink ?? 0, look = pose.look || [0, 0];
  const S = m.species;
  const eyeY = -492, ex = S === 'ox' ? 30 : S === 'pig' ? 28 : 24;
  if (S === 'ox') {
    // horns, then ears, then the broad head with a light muzzle
    [-1, 1].forEach((sd, i) => shape(ctx, spline([[sd * 52, -548], [sd * 92, -574], [sd * 116, -620], [sd * 98, -590], [sd * 64, -566]], true, 5), { fill: COL.cream, line: 3.4, seed: 110 + i, grain: 0.15 }));
    [-1, 1].forEach((sd, i) => shape(ctx, ellipse(sd * 94, -504, 30, 13, 18, 0, TAU, sd * 0.35), { fill: m.skin, line: 3.6, seed: 112 + i, grain: 0.2, shade: [{ pts: ellipse(sd * 94, -500, 18, 6, 12, 0, TAU, sd * 0.35), color: COL.pink }] }));
    const head = spline([[-62, -566], [0, -580], [62, -566], [76, -500], [70, -450], [40, -418], [-40, -418], [-70, -450], [-76, -500]], true, 6);
    shape(ctx, head, { fill: m.skin, line: 4.2, seed: 114, grain: 0.2, breaks: 0.18, shade: [{ pts: [[30, -590], [90, -590], [90, -410], [40, -410]], color: m.skinD, alpha: 0.45 }] });
    shape(ctx, ellipse(0, -436, 60, 34, 30), { fill: m.muzzle, line: 3.6, seed: 115, grain: 0.15, breaks: 0.2 });
    [-1, 1].forEach((sd, i) => shape(ctx, ellipse(sd * 22, -444, 6, 8, 10), { fill: PAL.ink, line: 0, off: [0, 0], grain: 0, seed: 116 + i }));
    eyes(ctx, ex, eyeY + 6, face, blink, look, 0.95);
    mouth(ctx, 0, -418, face, 0.8);
    if (m.hat === 'pilot') pilotCap(ctx);
    return;
  }
  if (S === 'pig') {
    // floppy ears: rounded flaps that fold forward at the tip
    [-1, 1].forEach((sd, i) => shape(ctx, spline([[sd * 26, -548], [sd * 58, -594], [sd * 96, -590], [sd * 104, -548], [sd * 84, -526], [sd * 62, -534]], true, 6), { fill: m.skin, line: 3.6, seed: 120 + i, grain: 0.2, shade: [{ pts: spline([[sd * 70, -560], [sd * 98, -572], [sd * 100, -546], [sd * 82, -532]], true, 4), color: m.skinD, alpha: 0.7 }] }));
    shape(ctx, ellipse(0, -486, 82, 74, 48), { fill: m.skin, line: 4.2, seed: 122, grain: 0.2, breaks: 0.18, shade: [{ pts: ellipse(40, -470, 56, 70, 30), color: m.skinD, alpha: 0.35 }] });
    shape(ctx, ellipse(0, -456, 30, 21, 24), { fill: m.skinD, line: 3.6, seed: 123, grain: 0.15 });
    [-1, 1].forEach((sd, i) => shape(ctx, ellipse(sd * 10, -456, 4.5, 7, 10), { fill: PAL.ink, line: 0, off: [0, 0], grain: 0, seed: 124 + i }));
    eyes(ctx, ex, eyeY - 4, face, blink, look, 1);
    mouth(ctx, 0, -422, face, 0.9);
    glasses(ctx, 'round', ex, eyeY - 4);
    return;
  }
  // mouse / cat
  const chubby = m.build === 'chubby';
  const hw = chubby ? 74 : 62, hh = chubby ? 64 : 62;
  if (S === 'mouse') {
    [-1, 1].forEach((sd, i) => { shape(ctx, ellipse(sd * (hw - 2), -548, 44, 44, 36), { fill: m.skin, line: 4, seed: 130 + i, grain: 0.2 });
      shape(ctx, ellipse(sd * (hw - 2) + 2, -546, 27, 27, 28), { fill: m.inner, line: 0, seed: 132 + i, grain: 0.1 }); });
  } else {
    [-1, 1].forEach((sd, i) => { shape(ctx, [[sd * 20, -536], [sd * 60, -604], [sd * 66, -512]], { fill: i ? m.patch2 : m.patch, line: 3.6, seed: 134 + i, grain: 0.2 });
      shape(ctx, [[sd * 34, -540], [sd * 56, -584], [sd * 58, -528]], { fill: m.inner, line: 0, seed: 136 + i, grain: 0.1 }); });
  }
  const head = S === 'mouse'
    ? spline([[-hw, -500], [-hw + 12, -540], [0, -556], [hw - 12, -540], [hw, -500], [hw - 14, -458], [20, -428], [0, -420], [-20, -428], [-hw + 14, -458]], true, 6)
    : spline([[-hw, -500], [-hw + 10, -536], [0, -548], [hw - 10, -536], [hw, -500], [hw + 6, -460], [36, -428], [0, -424], [-36, -428], [-hw - 6, -460]], true, 6);
  const patch = S === 'cat' ? [{ pts: spline([[-hw - 10, -560], [-6, -560], [-10, -500], [-28, -470], [-hw - 10, -480]], true, 5), color: m.patch, alpha: 1 },
    { pts: spline([[24, -560], [hw + 10, -560], [hw + 10, -510], [40, -520]], true, 5), color: m.patch2, alpha: 1 }] : [{ pts: [[hw * 0.45, -570], [hw + 20, -570], [hw + 20, -420], [hw * 0.45, -420]], color: m.skinD, alpha: 0.4 }];
  shape(ctx, head, { fill: m.skin, line: 4.2, seed: 138, grain: 0.2, breaks: 0.18, shade: patch });
  // nose + whiskers
  shape(ctx, S === 'mouse' ? ellipse(0, -446, 10, 7.5, 14) : [[-9, -456], [9, -456], [0, -446]], { fill: S === 'mouse' ? PAL.ink : COL.pinkD, line: S === 'cat' ? 2.4 : 0, seed: 139, grain: 0 });
  [-1, 1].forEach((sd, i) => [0, 1].forEach(j => ink(ctx, [[sd * 24, -444 + j * 10], [sd * (hw + 18), -452 + j * 22]], 2.2, { seed: 140 + i * 2 + j, taper: true })));
  eyes(ctx, ex + (chubby ? 4 : 0), eyeY + 8, face, blink, look, 0.95);
  mouth(ctx, 0, -432, face, 0.8, S === 'cat');
  if (m.glasses) glasses(ctx, m.glasses, ex + (chubby ? 4 : 0), eyeY + 8);
}

function pilotCap(ctx) {
  // a leather aviator cap: dome, ear flaps, goggles pushed up on the forehead
  const cap = spline([[-70, -540], [-58, -578], [0, -594], [58, -578], [70, -540], [40, -548], [0, -552], [-40, -548]], true, 6);
  shape(ctx, cap, { fill: '#7B4B2E', line: 4, seed: 150, grain: 0.3, shade: [{ pts: [[20, -600], [80, -600], [80, -530], [30, -530]], color: '#5E3820', alpha: 0.6 }] });
  [-1, 1].forEach((sd, i) => shape(ctx, spline([[sd * 66, -548], [sd * 80, -520], [sd * 76, -480], [sd * 62, -496]], true, 4), { fill: '#7B4B2E', line: 3.4, seed: 151 + i, grain: 0.25 }));
  ink(ctx, [[-66, -562], [66, -562]], 7, { seed: 153, color: PAL.ink, taper: false });
  [-1, 1].forEach((sd, i) => { shape(ctx, ellipse(sd * 24, -566, 20, 16, 24), { fill: COL.chrome, line: 3.4, seed: 154 + i, grain: 0.1 });
    shape(ctx, ellipse(sd * 24, -566, 12, 9, 18), { fill: COL.tealL, line: 0, seed: 156 + i, grain: 0 }); });
}
function glasses(ctx, kind, ex, y) {
  [-1, 1].forEach((sd, i) => ink(ctx, kind === 'round' ? ellipse(sd * ex, y, 20, 20, 30) : ellipse(sd * ex, y, 23, 15, 30), 3.6, { closed: true, seed: 160 + i, breaks: 0.08 }));
  ink(ctx, [[-ex + (kind === 'round' ? 20 : 23), y - 2], [ex - (kind === 'round' ? 20 : 23), y - 2]], 3, { seed: 162, taper: false });
}
function eyes(ctx, ex, y, face, blink, look, k = 1) {
  [-1, 1].forEach((sd, i) => {
    const x = sd * ex + look[0], yy = y + look[1];
    if (face === 'happy' || blink > 0.5 || (face === 'wink' && i === 1)) {
      const up = face === 'happy' || face === 'wink';
      ink(ctx, up ? [[x - 9, yy + 3], [x, yy - 6], [x + 9, yy + 3]] : [[x - 9, yy], [x + 9, yy]], 4, { seed: 80 + i, taper: false });
    } else {
      const r = (face === 'wow' ? 9 : 7.4) * k;
      shape(ctx, ellipse(x, yy, r * 0.8, r * 1.3, 14), { fill: PAL.ink, line: 0, grain: 0, off: [0, 0] });
      shape(ctx, ellipse(x + 1.6, yy - 3.6, 2.3, 2.7, 8), { fill: PAL.white, line: 0, grain: 0, off: [0, 0] });
    }
    const by = face === 'wow' ? y - 28 : face === 'focus' ? y - 16 : y - 22, tilt = face === 'focus' ? (i ? -3 : 3) : 0;
    ink(ctx, [[sd * ex - 10, by + tilt], [sd * ex + 10, by - tilt - 1]], 3.4, { seed: 90 + i, taper: true });
  });
}
function mouth(ctx, x, y, face, k = 1, cat = false) {
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  if (face === 'happy') shape(ctx, spline([[-18, -4], [18, -4], [6, 14], [-6, 14]], true, 6), { fill: COL.coralD, line: 3.2, seed: 95, grain: 0, breaks: 0 });
  else if (face === 'wow') shape(ctx, ellipse(0, 4, 8, 11, 16), { fill: COL.coralD, line: 3.2, seed: 96, grain: 0, breaks: 0 });
  else if (face === 'focus') ink(ctx, [[-12, 2], [10, 0]], 3.4, { seed: 97 });
  else if (cat) ink(ctx, spline([[-16, -2], [-8, 6], [0, -1], [8, 6], [16, -2]], false, 4), 3.2, { seed: 98 });
  else ink(ctx, spline([[-14, -2], [0, 6], [14, -2]], false, 5), 3.4, { seed: 100 });
  ctx.restore();
}

// a head-only portrait (for medallions), centred on (0,0), about 260 units tall
export function drawPortrait(ctx, id, x, y, k = 1, face = 'happy', t = 0) {
  const m = MEMBERS[id];
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.translate(0, 470);
  const W = bw(m);
  shape(ctx, spline([[-W - 10, -330], [-W + 10, -400], [W - 10, -400], [W + 10, -330], [W + 20, -250], [-W - 20, -250]], true, 6), { fill: m.top, line: 4, seed: 170, grain: 0.3 });
  if (m.outfit === 'suit') { shape(ctx, [[-22, -402], [22, -402], [0, -340]], { fill: PAL.white, line: 2.8, seed: 171, grain: 0.1 }); shape(ctx, [[-6, -398], [6, -398], [9, -356], [0, -344], [-9, -356]], { fill: COL.coral, line: 2.4, seed: 172, grain: 0.1 }); }
  drawHead(ctx, m, { blink: 0 }, face, t);
  ctx.restore();
}

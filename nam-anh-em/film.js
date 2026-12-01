// "Năm anh em" — a Mid-century Cartoon set-up guide: how five friends ship one feature.
// One timeline drives picture, sound events and captions.
import { PAL, setClock, shape, ink, plane, text, fit, measure, star, sparkle, rays, dashed, arrow, paperFinish,
  ellipse, spline, rrect, rect, move, xform, subpath, pointAt, TAU, clamp, lerp, seg, ss, eo, eio, back, twos, hash } from './engine/toon.js';
import { COL, MEMBERS, ORDER, drawMember, drawPortrait, drawHand, reach } from './engine/cast.js';

const W = 1920, H = 1080;
export const BPM = 120, BEAT = 60 / BPM;
const F_SLAB = 'Slab', F_SCRIPT = 'Script', F_SANS = 'Sans';

// ------------------------------------------------------------------ the timeline
const STEPS = [
  { id: 'tu', title: 'Chốt kế hoạch', tag: 'Tú · cơ trưởng', ground: COL.blue, hit: 2.0 },
  { id: 'hoang', title: 'Dựng giao diện', tag: 'Hoàng · UI', ground: COL.avocado, hit: 2.0 },
  { id: 'duc', title: 'Nối API', tag: 'Đức · 200 OK', ground: COL.pink, hit: 2.0 },
  { id: 'hieu', title: 'Review từng dòng', tag: 'Hiếu · reviewer', ground: COL.mustard, hit: 2.0 },
  { id: 'tai', title: 'Bấm deploy', tag: 'Tài · deploy', ground: COL.teal, hit: 2.5 },
];
const S = [{ kind: 'hook', t0: 0, t1: 4 }, { kind: 'title', t0: 4, t1: 9 }];
STEPS.forEach((st, i) => S.push({ kind: 'step', i, t0: 9 + i * 5, t1: 14 + i * 5 }));
S.push({ kind: 'payoff', t0: 34, t1: 38 }, { kind: 'end', t0: 38, t1: 44 });
export const DUR = 44;
const V = [{ id: 'hook', t: 0.3 }, { id: 'title', t: 4.3 }, ...STEPS.map((_, i) => ({ id: 'step' + i, t: 9.4 + i * 5 })), { id: 'payoff', t: 34.4 }, { id: 'end', t: 38.6 }];
const TXT = {
  hook: 'Một tính năng mới vừa lên sóng.', title: 'Năm anh em. Năm bước. Một tính năng.',
  step0: 'Bước một. Tú chốt kế hoạch.', step1: 'Bước hai. Hoàng dựng giao diện.', step2: 'Bước ba. Đức nối API.',
  step3: 'Bước bốn. Hiếu review từng dòng.', step4: 'Bước năm. Tài bấm deploy.', payoff: 'Không ai làm một mình.', end: 'Năm anh em. Một đội.',
};
let DURS = {};
export function setup(durs) { DURS = durs || {}; buildEvents(); }
export const section = t => S.find(s => t >= s.t0 && t < s.t1) || S[S.length - 1];
export function subs() {
  return V.map((v, k) => {
    const d = DURS[v.id] ?? 2.5, nx = V[k + 1];
    let t1 = Math.max(v.t + d + 0.6, v.t + 1.8);
    if (nx) t1 = Math.min(t1, nx.t - 0.05);
    return { t0: v.t, t1, text: TXT[v.id] };
  });
}

// ------------------------------------------------------------------ helpers
const hx = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const mixc = (a, b, k) => { const A = hx(a), B = hx(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
const tint = (c, k) => mixc(c, '#FFFFFF', k), shade = (c, k) => mixc(c, '#2B2420', k);
function cam(ctx, c) { ctx.translate(W / 2, H / 2); ctx.scale(c.z, c.z); ctx.rotate(c.r || 0); ctx.translate(-c.cx, -c.cy); }
const w2s = (x, y, c) => { const dx = x - c.cx, dy = y - c.cy, co = Math.cos(c.r || 0), si = Math.sin(c.r || 0); return [W / 2 + c.z * (co * dx - si * dy), H / 2 + c.z * (si * dx + co * dy)]; };
function bg(ctx, col) { ctx.fillStyle = col; ctx.fillRect(-4000, -4000, 9920, 9080); }
const pop = (t, t0, d = 0.28) => back(seg(t, t0, t0 + d), 1.9);
const blinkAt = (u, ts) => ts.some(b => u > b && u < b + 0.13) ? 1 : 0;
// a pose track: keys [[time, value]], eased between keys
function track(keys, u, ease = eio) {
  if (u <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (u <= keys[i][0]) { const k = ease((u - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0])); const a = keys[i - 1][1], b = keys[i][1]; return Array.isArray(a) ? a.map((v, j) => lerp(v, b[j], k)) : lerp(a, b, k); }
  return keys[keys.length - 1][1];
}
// screen target -> local target for a member pose
const loc = (pose, p) => [(p[0] - pose.x) / pose.s, (p[1] - pose.y) / pose.s];

// a scene ground: one colour plane, a floor band, a horizon with gaps
function ground(ctx, col, fy = 790) {
  bg(ctx, tint(col, 0.42));
  plane(ctx, rect(-2000, fy, 6000, 2000), shade(col, 0.1));
  ink(ctx, [[-2000, fy], [-180, fy]], 4, { seed: 11, breaks: 0.2 });
  ink(ctx, [[-120, fy], [W * 0.55, fy]], 4, { seed: 12, breaks: 0.2 });
  ink(ctx, [[W * 0.55 + 70, fy], [6000, fy]], 4, { seed: 13, breaks: 0.2 });
}

// 1950s caption card
function subtitle(ctx, t) {
  const cue = subs().find(s => t >= s.t0 && t < s.t1); if (!cue) return;
  const a = Math.min(ss(seg(t, cue.t0, cue.t0 + 0.16)), 1 - ss(seg(t, cue.t1 - 0.16, cue.t1)));
  const f = fit(ctx, cue.text, `500 {px}px ${F_SANS}`, 40, 1300, 1, 28);
  const w = measure(ctx, f.lines[0], f.font) + 130, h = 78, x = W / 2 - w / 2, y = H - 56 - h;
  ctx.save(); ctx.globalAlpha = a; ctx.translate(0, (1 - a) * 10);
  shape(ctx, rrect(x, y, w, h, 14), { fill: COL.paper, line: 3.2, seed: 901, grain: 0.15, breaks: 0.08, off: [5, 5] });
  star(ctx, x + 32, y + h / 2, 14, { n: 8, inner: 0.4, fill: COL.coral, off: [0, 0], rot: t * 0.8 });
  star(ctx, x + w - 32, y + h / 2, 14, { n: 8, inner: 0.4, fill: COL.coral, off: [0, 0], rot: -t * 0.8 });
  text(ctx, f.lines[0], W / 2, y + h / 2 + f.px * 0.36, { font: f.font, fill: COL.ink, align: 'center' });
  ctx.restore();
}
// step header: ink disc with numeral, small caps line, slab title on a cream plate (slides in on twos)
function stepHeader(ctx, t, s, label, num) {
  const k = eo(seg(twos(t), s.t0 + 0.05, s.t0 + 0.45)); if (k <= 0) return;
  ctx.save(); ctx.translate(-(1 - k) * 640, 0);
  shape(ctx, ellipse(124, 128, 56, 56, 40), { fill: COL.ink, line: 0, seed: 700, grain: 0.1, off: [0, 0] });
  text(ctx, String(num), 124, 152, { font: `64px ${F_SLAB}`, fill: COL.paper, align: 'center' });
  text(ctx, `BƯỚC ${num} / 5`, 204, 100, { font: `600 24px ${F_SANS}`, fill: COL.ink, track: 6 });
  text(ctx, label, 202, 168, { font: `62px ${F_SLAB}`, fill: COL.ink, plate: COL.cream, off: [4, 4] });
  ctx.restore();
}
// detail tag: paper card with a star bullet, pops on its beat
function tag(ctx, t, t0, str, x, y) {
  const k = pop(t, t0); if (k <= 0) return null;
  const font = `500 36px ${F_SANS}`, w = measure(ctx, str, font) + 100, h = 70;
  ctx.save(); ctx.translate(x + w / 2, y + h / 2); ctx.scale(k, k); ctx.translate(-(x + w / 2), -(y + h / 2));
  shape(ctx, rrect(x, y, w, h, 14), { fill: COL.paper, line: 3.6, seed: 710, grain: 0.15, off: [6, 5] });
  star(ctx, x + 38, y + h / 2, 17, { n: 8, inner: 0.42, fill: COL.coral, off: [0, 0], rot: t * 0.6 });
  text(ctx, str, x + 68, y + h / 2 + 13, { font, fill: COL.ink });
  ctx.restore();
  return { x, y, w, h };
}
// the numbered medallion that stamps onto the outgoing subject
function medallionAt(ctx, t, tStamp, x, y, i, r = 100) {
  const k = pop(t, tStamp, 0.24); if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.rotate((1 - k) * 0.4);
  star(ctx, 0, 0, r * 1.2, { n: 16, inner: 0.84, fill: PAL.white, off: [0, 0], rot: i * 0.2 });
  shape(ctx, ellipse(0, 0, r, r, 64), { fill: STEPS[i].ground, line: 5, seed: 730 + i, grain: 0.3 });
  text(ctx, String(i + 1), 0, r * 0.38, { font: `${Math.round(r * 1.1)}px ${F_SLAB}`, fill: COL.ink, plate: PAL.white, off: [5, 5], align: 'center' });
  ctx.restore();
}
// round call-out with a dashed leader line, drawn at native scale
function callout(ctx, t, t0, cx, cy, r, inner, bgc, leader) {
  const k = back(seg(t, t0, t0 + 0.32), 1.5); if (k <= 0) return;
  const R = r * k;
  if (leader) { const a = Math.atan2(leader[1] - cy, leader[0] - cx); dashed(ctx, [[cx + Math.cos(a) * (R + 14), cy + Math.sin(a) * (R + 14)], leader], 4, 14, 10, -t * 40, COL.ink, clamp(k)); shape(ctx, ellipse(leader[0], leader[1], 9, 9, 12), { fill: COL.ink, line: 0, off: [0, 0], grain: 0 }); }
  shape(ctx, ellipse(cx, cy, R + 16, R + 16, 72), { fill: COL.paper, line: 4.5, seed: 720, grain: 0.15, breaks: 0.05 });
  ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.clip();
  ctx.fillStyle = bgc; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
  ctx.translate(cx, cy); ctx.scale(k, k); inner(ctx); ctx.restore();
  ink(ctx, ellipse(cx, cy, R, R, 72), 4, { closed: true, seed: 721, breaks: 0.1 });
}

// ------------------------------------------------------------------ the product: the feature, an app card (coral, the whole film)
function appCard(ctx, cx, cy, k = 1, o = {}) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k);
  const w = 560, h = 380;
  shape(ctx, rrect(-w / 2 + 14, -h / 2 + 14, w, h, 22), { fill: PAL.ink, line: 0, off: [0, 0], grain: 0, alpha: 0.18 });
  shape(ctx, rrect(-w / 2, -h / 2, w, h, 22), { fill: COL.cream, line: 4.5, seed: 400, grain: 0.2 });
  shape(ctx, [...rrect(-w / 2, -h / 2, w, 62, 22).slice(0, 12), [w / 2, -h / 2 + 62], [-w / 2, -h / 2 + 62]], { fill: COL.coral, line: 4, seed: 401, grain: 0.25 });
  [0, 1, 2].forEach(i => shape(ctx, ellipse(-w / 2 + 36 + i * 30, -h / 2 + 31, 9, 9, 12), { fill: [COL.cream, COL.mustardL, COL.tealL][i], line: 2.4, seed: 402 + i, grain: 0 }));
  // content: hero block, three lines, the button
  shape(ctx, rrect(-w / 2 + 40, -h / 2 + 96, 190, 150, 14), { fill: COL.tealL, line: 3.4, seed: 405, grain: 0.2 });
  sparkle(ctx, -w / 2 + 135, -h / 2 + 171, 34, { fill: PAL.white });
  [0, 1, 2].forEach(i => ink(ctx, [[-w / 2 + 262, -h / 2 + 116 + i * 40], [-w / 2 + 262 + [230, 190, 210][i], -h / 2 + 116 + i * 40]], 9, { seed: 406 + i, color: i ? COL.creamD : PAL.inkSoft, taper: false, wob: 0.05 }));
  if (o.slot === 'empty') dashed(ctx, [...rrect(-w / 2 + 262, h / 2 - 104, 200, 62, 31), [-w / 2 + 262 + 31, h / 2 - 104]], 4, 14, 10, 0, COL.ink);
  else shape(ctx, rrect(-w / 2 + 262, h / 2 - 104, 200, 62, 31), { fill: COL.coral, line: 3.6, seed: 409, grain: 0.2 });
  if (o.slot !== 'empty') ink(ctx, [[-w / 2 + 312, h / 2 - 73], [-w / 2 + 412, h / 2 - 73]], 5, { seed: 410, color: PAL.white, taper: false });
  ctx.restore();
}
function liveStamp(ctx, t, t0, x, y) {
  const k = pop(t, t0, 0.22); if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.16); ctx.scale(lerp(1.6, 1, clamp(k)), lerp(1.6, 1, clamp(k))); ctx.globalAlpha = clamp(k * 1.4);
  ink(ctx, rrect(-118, -48, 236, 96, 16), 7, { closed: true, color: COL.tealD, seed: 420, breaks: 0.22 });
  text(ctx, 'LIVE', 0, 26, { font: `72px ${F_SLAB}`, fill: COL.tealD, align: 'center', track: 6 });
  ctx.restore();
}

// ------------------------------------------------------------------ HOOK (0-4): the finished thing first
function sceneHook(ctx, t, s) {
  const u = t - s.t0, c = { cx: 960, cy: 500, z: lerp(1, 1.05, ss(u / 4)), r: 0 };
  ctx.save(); cam(ctx, c);
  ground(ctx, COL.mustard, 800);
  const kr = eo(seg(u, 0, 0.6));
  rays(ctx, 960, 470, 30, 1100 * kr, tint(COL.mustard, 0.7), { rot: u * 0.08, alpha: 0.55 });
  star(ctx, 960, 470, 380 * pop(t, 0.05, 0.4), { n: 18, inner: 0.82, fill: PAL.white, rot: u * 0.05, off: [0, 0] });
  const kc = pop(t, 0.1, 0.36);
  if (kc > 0) appCard(ctx, 960, 470, kc);
  liveStamp(ctx, t, 1.5, 1150, 300);
  if (u > 1.5) { [[640, 250, 30], [1330, 640, 24], [700, 700, 18], [1290, 180, 20]].forEach(([x, y, r], i) => sparkle(ctx, x, y, r * pop(t, 1.55 + i * 0.12), { fill: i % 2 ? COL.coral : PAL.white, rot: twos(u) * 0.3 })); }
  ctx.restore();
  return { focus: w2s(960, 470, c) };
}

// ------------------------------------------------------------------ TITLE (4-9): the five, one per beat
const NAMES_Y = 760;
function sceneTitle(ctx, t, s) {
  const u = t - s.t0, c = { cx: 960, cy: 540, z: 1, r: 0 };
  bg(ctx, COL.paper);
  plane(ctx, rect(0, 900, W, 200), COL.creamD);
  ink(ctx, [[-10, 900], [W + 10, 900]], 3.5, { seed: 30, breaks: 0.15 });
  for (let x = 40; x < W; x += 120) sparkle(ctx, x, 950, 9, { fill: tint(COL.ink, 0.5) });
  const kt = pop(t, s.t0 + 0.05, 0.3);
  if (kt > 0) {
    ctx.save(); ctx.translate(W / 2, 200); ctx.scale(kt, kt); ctx.translate(-W / 2, -200);
    const kw = clamp(seg(t, s.t0 + 0.1, s.t0 + 0.7));   // the script writes on left -> right
    ctx.save(); ctx.beginPath(); ctx.rect(W / 2 - 400, 40, 800 * kw, 160); ctx.clip();
    text(ctx, 'Năm anh em', W / 2, 150, { font: `86px ${F_SCRIPT}`, fill: COL.coral, align: 'center', rot: -0.03 });
    ctx.restore();
    text(ctx, 'ĐỘI FE', W / 2, 290, { font: `120px ${F_SLAB}`, fill: COL.ink, plate: COL.mustard, off: [6, 5], align: 'center' });
    text(ctx, '5 BƯỚC · 1 TÍNH NĂNG', W / 2, 352, { font: `600 30px ${F_SANS}`, fill: COL.ink, align: 'center', track: 9 });
    ctx.restore();
  }
  const R = 110;
  ORDER.forEach((id, i) => {
    const cx = 960 + (i - 2) * 330, cy = 560, k = pop(t, s.t0 + 1.0 + i * BEAT, 0.28);
    if (k <= 0) return;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k);
    star(ctx, 0, 0, R * 1.2, { n: 16, inner: 0.84, fill: PAL.white, off: [0, 0], rot: i * 0.3 + u * 0.05 });
    shape(ctx, ellipse(0, 0, R, R, 64), { fill: STEPS[i].ground, line: 4.5, seed: 300 + i, grain: 0.3 });
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, R - 3, 0, TAU); ctx.clip();
    drawPortrait(ctx, id, 0, 30, 0.62, blinkAt(u, [2.6 + i * 0.3]) ? 'neutral' : 'happy', t);
    ctx.restore();
    ink(ctx, ellipse(0, 0, R, R, 64), 4.5, { closed: true, seed: 310 + i, breaks: 0.1 });
    shape(ctx, ellipse(-R * 0.74, -R * 0.74, 26, 26, 24), { fill: COL.ink, line: 0, off: [0, 0], grain: 0 });
    text(ctx, String(i + 1), -R * 0.74, -R * 0.74 + 12, { font: `34px ${F_SLAB}`, fill: COL.paper, align: 'center' });
    ctx.restore();
    ctx.save(); ctx.globalAlpha = clamp(k);
    text(ctx, MEMBERS[id].name, cx, NAMES_Y, { font: `600 40px ${F_SANS}`, fill: COL.ink, align: 'center' });
    ctx.restore();
  });
  return { focus: [960 - 2 * 330, 560] };
}

// ------------------------------------------------------------------ STEPS
const CH = { x: 700, y: 900, s: 1.08 };
function sceneStep(ctx, t, s) {
  const st = STEPS[s.i], u = t - s.t0, ut = twos(u);
  let c = { cx: 960, cy: 540, z: lerp(1, 1.04, ss(u / 5)), r: 0 };
  if (s.i === 2) c.cx = 960 + 90 * ss(seg(u, 2.3, 3.6));            // pan along the signal rings
  if (s.i === 3) c.cy = 540 + 30 * Math.sin(Math.PI * seg(u, 1.6, 3.4)); // tilt with the pen
  if (s.i === 4) c.z = u < 2.0 ? lerp(1, 1.06, ss(u / 2)) : u < 2.5 ? 1.06 : lerp(1.06, 1.12, eo(seg(u, 2.5, 2.9)));  // dead still before the press
  ctx.save(); cam(ctx, c);
  ground(ctx, st.ground);
  const r = [actTu, actHoang, actDuc, actHieu, actTai][s.i](ctx, t, s, u, ut, st);
  ctx.restore();
  // screen-space layer: header and tag
  stepHeader(ctx, t, s, st.title, s.i + 1);
  tag(ctx, t, s.t0 + st.hit, st.tag, TAG_POS[0], TAG_POS[1]);
  return { focus: w2s(r.focus[0], r.focus[1], c), btn: r.btn ? w2s(r.btn[0], r.btn[1], c) : null };
}
const TAG_POS = [1240, 84];

function memberPose(id, u, armF, handF, face, extra = {}) {
  return { x: CH.x, y: CH.y, s: CH.s, armF, handF, face, blink: blinkAt(u, [0.9, 3.7]), look: [5, 0], ...extra };
}
// hand path: screen keys -> arm angles via IK, on twos
function armTo(id, pose, keysScreen, u, bend = 1) {
  const p = track(keysScreen, twos(u));
  return reach(MEMBERS[id], 'F', loc(pose, p), bend);
}

// 1. Tú stamps the plan
function actTu(ctx, t, s, u, ut, st) {
  // easel + plan board
  const BX = 905, BY = 300, BW = 470, BH = 400;
  ink(ctx, [[BX + 80, BY + BH], [BX + 40, 790]], 9, { seed: 500 }); ink(ctx, [[BX + BW - 80, BY + BH], [BX + BW - 40, 790]], 9, { seed: 501 });
  shape(ctx, rect(BX, BY, BW, BH), { fill: COL.cream, line: 4.5, seed: 502, grain: 0.25, shade: [{ pts: rect(BX + BW - 40, BY, 40, BH), color: COL.creamD }] });
  text(ctx, 'KẾ HOẠCH', BX + BW / 2 + 20, BY + 62, { font: `40px ${F_SLAB}`, fill: COL.ink, align: 'center', plate: COL.mustardL, off: [3, 3] });
  [[BX + 150, BY + 110, COL.mustardL], [BX + 290, BY + 110, COL.tealL], [BX + 150, BY + 240, COL.pink], [BX + 290, BY + 240, COL.mustardL]].forEach(([x, y, f], i) => {
    shape(ctx, rect(x, y, 110, 100), { fill: f, line: 3.2, seed: 503 + i, grain: 0.2 });
    ink(ctx, [[x + 16, y + 34], [x + 90, y + 34]], 4, { seed: 510 + i, color: PAL.inkSoft, taper: false });
    ink(ctx, [[x + 16, y + 60], [x + 70, y + 60]], 4, { seed: 520 + i, color: PAL.inkSoft, taper: false });
  });
  const hit = st.hit, SP = [BX + 70, BY + 250];
  // the OK mark lands on the hit
  const km = seg(u, hit, hit + 0.06);
  if (km > 0) { ctx.save(); ctx.translate(SP[0] + 4, SP[1]); ctx.rotate(-0.2); ctx.globalAlpha = 0.9;
    ink(ctx, ellipse(0, 0, 44, 44, 40), 6, { closed: true, color: COL.coral, seed: 530, breaks: 0.25 });
    text(ctx, 'OK', 0, 13, { font: `36px ${F_SLAB}`, fill: COL.coral, align: 'center' }); ctx.restore(); }
  const pose = memberPose('tu', u, null, 'grip', u > hit && u < hit + 1.5 ? 'happy' : u > 1 && u < hit ? 'focus' : 'neutral');
  // anticipation: pull the stamp back, thrust onto the board, recoil, lift away
  const keys = [[0, [820, 690]], [0.8, [820, 690]], [1.3, [830, 520]], [1.8, [800, 500]], [hit, [SP[0] - 56, SP[1]]], [hit + 0.15, [SP[0] - 68, SP[1]]], [hit + 0.5, [SP[0] - 62, SP[1]]], [hit + 1.2, [860, 600]], [5, [860, 600]]];
  pose.armF = armTo('tu', pose, keys, u);
  pose.prop = { hand: 'F', draw: (g, J) => stampProp(g, J) };
  pose.armB = { a1: 1.9, a2: 0.9 }; pose.handB = 'flat';   // hand on hip
  drawMember(ctx, 'tu', pose, t);
  if (u > hit && u < hit + 0.5) [[SP[0], SP[1] - 70], [SP[0] + 70, SP[1] - 40], [SP[0] + 60, SP[1] + 60]].forEach(([x, y], i) => sparkle(ctx, x, y, 22 * (1 - seg(u, hit, hit + 0.5)), { fill: COL.coral }));
  return { focus: [BX + BW / 2, BY + BH / 2] };
}
function stampProp(g, J) {
  // wooden handle in the fist, rubber block ahead of the knuckles
  const a = J.a2, x = J.ha[0] + Math.cos(a) * 22, y = J.ha[1] + Math.sin(a) * 22;
  g.save(); g.translate(x, y); g.rotate(a);
  shape(g, rrect(4, -12, 34, 24, 6), { fill: COL.brown, line: 3, seed: 540, grain: 0.3 });
  shape(g, rect(36, -26, 18, 52), { fill: COL.coral, line: 3, seed: 541, grain: 0.2 });
  g.restore();
}

// 2. Hoàng slots a button block into the layout
function actHoang(ctx, t, s, u, ut, st) {
  const hit = st.hit, SX = 1010, SY = 560;
  // the screen on a stand
  ink(ctx, [[1180, 720], [1180, 790]], 14, { seed: 550 });
  shape(ctx, rrect(1090, 780, 180, 20, 8), { fill: COL.ink, line: 0, off: [0, 0], grain: 0.1 });
  ctx.save(); appCard(ctx, 1170, 500, 1.0, { slot: u < hit ? 'empty' : 'full' }); ctx.restore();
  const pose = memberPose('hoang', u, null, 'grip', u > hit && u < hit + 1.6 ? 'happy' : u > 0.9 && u < hit ? 'focus' : 'neutral');
  const keys = [[0, [830, 700]], [0.9, [830, 700]], [1.4, [850, 600]], [1.8, [SX - 90, SY - 30]], [hit, [SX - 40, SY + 6]], [hit + 0.2, [SX - 52, SY + 8]], [hit + 0.6, [SX - 70, SY + 30]], [hit + 1.3, [850, 690]], [5, [850, 690]]];
  pose.armF = armTo('hoang', pose, keys, u);
  if (u < hit) pose.prop = { hand: 'F', draw: (g, J) => { const a = J.a2, x = J.ha[0] + Math.cos(a) * 40, y = J.ha[1] + Math.sin(a) * 40;
    shape(g, rrect(x - 30, y - 31, 200, 62, 31), { fill: COL.coral, line: 3.6, seed: 560, grain: 0.2 }); ink(g, [[x + 20, y], [x + 120, y]], 5, { seed: 561, color: PAL.white, taper: false }); } };
  else pose.handF = 'flat';
  pose.armB = { a1: 1.75, a2: 1.6 };
  drawMember(ctx, 'hoang', pose, t);
  if (u > hit && u < hit + 0.6) { const k = seg(u, hit, hit + 0.6); star(ctx, 1110, 646, 120 * eo(k), { n: 12, inner: 0.5, fill: COL.mustardL, alpha: 1 - k, off: [0, 0] }); }
  return { focus: [1170, 500] };
}

// 3. Đức plugs the API cable in; signal rings run to the server
function actDuc(ctx, t, s, u, ut, st) {
  const hit = st.hit, SK = [985, 520];
  // a wall panel with the socket, a cable to a little server box
  shape(ctx, rrect(SK[0] - 10, SK[1] - 80, 150, 160, 18), { fill: COL.cream, line: 4, seed: 600, grain: 0.2 });
  text(ctx, 'API', SK[0] + 65, SK[1] - 34, { font: `34px ${F_SLAB}`, fill: COL.ink, align: 'center', plate: COL.tealL, off: [3, 3] });
  shape(ctx, rrect(SK[0] + 20, SK[1] - 10, 90, 56, 12), { fill: COL.ink, line: 0, off: [0, 0], grain: 0.1 });
  [0, 1].forEach(i => shape(ctx, rrect(SK[0] + 44 + i * 30, SK[1] + 6, 12, 24, 4), { fill: COL.chromeD, line: 0, off: [0, 0], grain: 0 }));
  const wire = spline([[SK[0] + 140, SK[1]], [1280, 560], [1400, 470], [1520, 520]], false, 10);
  ink(ctx, wire, 8, { seed: 601, taper: false });
  // server
  shape(ctx, rrect(1500, 380, 220, 300, 18), { fill: COL.navy, line: 4.5, seed: 602, grain: 0.3, shade: [{ pts: rect(1680, 370, 60, 320), color: COL.navyD }] });
  const on = u > hit + 0.9;
  [0, 1, 2].forEach(i => { ink(ctx, [[1530, 440 + i * 80], [1640, 440 + i * 80]], 6, { seed: 603 + i, color: COL.blueD, taper: false });
    shape(ctx, ellipse(1680, 440 + i * 80, 11, 11, 14), { fill: on && u > hit + 0.9 + i * 0.25 ? COL.mustard : PAL.inkSoft, line: 2.6, seed: 606 + i, grain: 0 }); });
  // rings travel along the wire after the plug goes in
  if (u > hit) for (let k = 0; k < 3; k++) { const q = (u - hit - k * 0.25) / 0.9; if (q > 0 && q < 1) { const p = pointAt(wire, q); ink(ctx, ellipse(p.x, p.y, 20 + 10 * Math.sin(q * Math.PI), 20 + 10 * Math.sin(q * Math.PI), 24), 4, { closed: true, color: COL.tealD, seed: 610 + k, breaks: 0.3 }); } }
  const pose = memberPose('duc', u, null, 'grip', u > hit + 0.9 ? 'happy' : u > 0.9 && u < hit ? 'focus' : 'neutral');
  const P = [SK[0] + 56, SK[1] + 18];
  const keys = [[0, [810, 700]], [0.9, [810, 700]], [1.5, [P[0] - 120, P[1] - 30]], [1.85, [P[0] - 110, P[1]]], [hit, [P[0] - 52, P[1]]], [hit + 0.15, [P[0] - 56, P[1]]], [hit + 0.9, [P[0] - 56, P[1]]], [hit + 1.6, [830, 680]], [5, [830, 680]]];
  pose.armF = armTo('duc', pose, keys, u);
  const J = { x: 0 };
  // the plug + cable from the hand down to the floor
  const hp = track(keys, ut);
  const plugAt = u < hit + 0.9 ? [hp[0] + 34, hp[1]] : P;
  const cable = spline([[plugAt[0] - 10, plugAt[1] + 6], [plugAt[0] - 70, plugAt[1] + 120], [760, 760], [560, 790], [300, 795]], false, 10);
  ink(ctx, cable, 8, { seed: 620, taper: false });
  shape(ctx, rrect(plugAt[0] - 26, plugAt[1] - 20, 48, 40, 8), { fill: COL.cream, line: 3.4, seed: 621, grain: 0.15 });
  pose.armB = { a1: 1.8, a2: 1.62 };
  drawMember(ctx, 'duc', pose, t);
  if (u > hit && u < hit + 0.4) [[P[0] + 60, P[1] - 60], [P[0] + 80, P[1] + 50]].forEach(([x, y]) => sparkle(ctx, x, y, 22 * (1 - seg(u, hit, hit + 0.4)), { fill: PAL.white }));
  return { focus: [1610, 530] };
}

// 4. Hiếu adjusts his glasses, then ticks three lines on the beat
function actHieu(ctx, t, s, u, ut, st) {
  const hit = st.hit, LX = 905, LY = 340;
  // a lectern with a code sheet
  shape(ctx, [[LX + 70, LY + 330], [LX + 240, LY + 330], [LX + 220, 790], [LX + 90, 790]], { fill: COL.brown, line: 4, seed: 650, grain: 0.3 });
  shape(ctx, [[LX - 20, LY], [LX + 330, LY - 20], [LX + 350, LY + 340], [LX, LY + 350]], { fill: COL.cream, line: 4.5, seed: 651, grain: 0.2 });
  const rows = [LY + 90, LY + 175, LY + 260];
  rows.forEach((y, i) => {
    shape(ctx, rrect(LX + 30, y - 22, 44, 44, 8), { fill: PAL.white, line: 3.4, seed: 652 + i, grain: 0 });
    ink(ctx, [[LX + 100, y - 4], [LX + 100 + [200, 160, 180][i], y - 8]], 8, { seed: 655 + i, color: [COL.coral, COL.tealD, COL.mustardD][i], taper: false, wob: 0.05 });
    ink(ctx, [[LX + 100, y + 16], [LX + 100 + [130, 190, 100][i], y + 12]], 5, { seed: 658 + i, color: COL.creamD, taper: false });
    const tk = seg(u, hit + i * BEAT, hit + i * BEAT + 0.12);
    if (tk > 0) ink(ctx, [[LX + 38, y], [LX + 50, y + 14], [LX + 80, y - 30]], 7, { seed: 661 + i, color: COL.tealD, upto: tk, taper: true });
  });
  const pose = memberPose('hieu', u, null, 'grip', u > hit + 1.2 ? 'happy' : u > 0.4 ? 'focus' : 'neutral');
  const tick = i => [[hit + i * BEAT - 0.18, [LX + 40, rows[i] - 30]], [hit + i * BEAT, [LX + 52, rows[i] + 8]], [hit + i * BEAT + 0.12, [LX + 74, rows[i] - 26]]];
  const keys = [[0, [800, 700]], [1.3, [800, 700]], [1.7, [LX + 30, rows[0] - 40]], ...tick(0), ...tick(1), ...tick(2), [hit + 1.6, [820, 690]], [5, [820, 690]]];
  pose.armF = armTo('hieu', pose, keys, u);
  pose.prop = { hand: 'F', draw: (g, J) => { const a = J.a2 + 0.5, x = J.ha[0] + Math.cos(J.a2) * 20, y = J.ha[1] + Math.sin(J.a2) * 20;
    g.save(); g.translate(x, y); g.rotate(a); shape(g, rrect(-12, -6, 64, 12, 5), { fill: COL.coral, line: 3, seed: 670, grain: 0.1 }); shape(g, [[52, -6], [70, 0], [52, 6]], { fill: COL.cream, line: 2.6, seed: 671, grain: 0 }); g.restore(); } };
  // back hand pushes the glasses up the nose (0.4-1.2)
  const gk = Math.sin(Math.PI * clamp(seg(ut, 0.4, 1.2)));
  pose.armB = { a1: lerp(1.78, -0.9, gk), a2: lerp(1.64, -0.1, gk) }; pose.handB = gk > 0.5 ? 'point' : 'open';
  drawMember(ctx, 'hieu', pose, t);
  if (u > 0.85 && u < 1.35) { const k = seg(u, 0.85, 1.35); sparkle(ctx, CH.x + 30 * CH.s, CH.y - 520 * CH.s, 30 * Math.sin(Math.PI * k), { fill: PAL.white, rot: k }); }
  // call-out: the third tick, large
  callout(ctx, t, s.t0 + hit + 2 * BEAT + 0.2, 1500, 330, 120, g => {
    g.translate(-30, 20); shape(g, rrect(-60, -60, 120, 120, 16), { fill: PAL.white, line: 5, seed: 680, grain: 0 });
    ink(g, [[-36, 0], [-8, 30], [52, -50]], 14, { seed: 681, color: COL.tealD, upto: clamp(seg(u, hit + 2 * BEAT + 0.2, hit + 2 * BEAT + 0.5)) });
  }, tint(COL.mustard, 0.6), [LX + 60, rows[2] - 10]);
  return { focus: [LX + 160, LY + 170] };
}

// 5. Tài: hand up, a beat of silence, press
function actTai(ctx, t, s, u, ut, st) {
  const hit = st.hit, BXc = 1010, BYt = 600;
  // pedestal + big button
  const press = u < hit ? 0 : u < hit + 0.5 ? 1 : 1 - eo(seg(u, hit + 0.5, hit + 0.8)) * 0.4;
  if (u > hit) { const k = seg(u, hit, hit + 0.5); rays(ctx, BXc, BYt, 30, 900 * eo(k), tint(COL.mustard, 0.5), { rot: u * 0.1, alpha: 0.6 }); }
  shape(ctx, [[BXc - 120, BYt + 40], [BXc + 120, BYt + 40], [BXc + 100, 790], [BXc - 100, 790]], { fill: COL.cream, line: 4.5, seed: 700, grain: 0.25, shade: [{ pts: rect(BXc + 50, BYt, 80, 200), color: COL.creamD }] });
  shape(ctx, ellipse(BXc, BYt + 40, 130, 36, 40), { fill: COL.chrome, line: 4, seed: 701, grain: 0.1 });
  const by = BYt + 10 + press * 16;
  shape(ctx, [...ellipse(BXc, by + 22, 96, 28, 30, 0, Math.PI), ...ellipse(BXc, by - 8, 96, 28, 30, Math.PI, 0)], { fill: COL.coralD, line: 4, seed: 702, grain: 0.2 });
  shape(ctx, ellipse(BXc, by - 8, 96, 28, 40), { fill: COL.coral, line: 4, seed: 703, grain: 0.2 });
  text(ctx, 'DEPLOY', BXc, BYt + 150, { font: `44px ${F_SLAB}`, fill: COL.ink, align: 'center', plate: COL.coral, off: [3, 3] });
  const pose = memberPose('tai', u, null, 'point', u > hit + 0.4 ? 'happy' : u > 1.6 ? 'wow' : u > 0.9 ? 'focus' : 'neutral');
  const top = [BXc - 30, by - 16];
  const keys = [[0, [810, 700]], [0.9, [810, 700]], [1.5, [900, 380]], [hit - 0.12, [920, 370]], [hit, [top[0] - 48, top[1] - 6]], [hit + 0.5, [top[0] - 48, top[1] - 6]], [hit + 0.8, [920, 460]], [hit + 1.4, [830, 690]], [5, [830, 690]]];
  pose.armF = armTo('tai', pose, keys, u, u < hit - 0.1 && u > 1.3 ? -1 : 1);
  pose.handF = u > 0.9 ? 'point' : 'open';
  pose.armB = { a1: 1.8, a2: 1.6 };
  drawMember(ctx, 'tai', pose, t);
  if (u > hit && u < hit + 0.7) [[BXc - 160, BYt - 140], [BXc + 170, BYt - 110], [BXc + 40, BYt - 220]].forEach(([x, y], i) => sparkle(ctx, x, y, 30 * Math.sin(Math.PI * seg(u, hit, hit + 0.7)), { fill: i ? PAL.white : COL.coral }));
  return { focus: [BXc, BYt], btn: [BXc, by - 8] };
}

// ------------------------------------------------------------------ PAYOFF (34-38): five stations, one route, one pattern
const STN = [[300, 690], [660, 370], [960, 700], [1260, 370], [1620, 690]];
let ROUTE = null;
function route() {
  if (ROUTE) return ROUTE;
  const pts = [];
  for (let i = 0; i < 4; i++) {
    const [ax, ay] = STN[i], [bx, by] = STN[i + 1];
    const mx = (ax + bx) / 2, my = (ay + by) / 2, dir = i % 2 ? 1 : -1;
    const seg = spline([[ax, ay], [lerp(ax, mx, 0.6), lerp(ay, my, 0.6) + dir * 60], [mx, my], [mx + 34, my - 30], [mx + 4, my - 56], [mx - 26, my - 24], [mx + 10, my + 8], [lerp(mx, bx, 0.4), lerp(my, by, 0.4) - dir * 60], [bx, by]], false, 10);
    pts.push(...(i ? seg.slice(1) : seg));
  }
  ROUTE = pts; return pts;
}
function scenePayoff(ctx, t, s) {
  const u = t - s.t0, k = eio(seg(u, 0, 3.0));
  const c = { cx: lerp(STN[4][0], 960, k), cy: lerp(STN[4][1], 540, k), z: lerp(3.2, 1, k), r: lerp(-0.1, 0, k) };
  ctx.save(); cam(ctx, c);
  bg(ctx, COL.paper);
  // polka dots + a faint grid of sparkles: the textile ground
  for (let y = -200; y < 1300; y += 90) for (let x = -200; x < 2200; x += 90) { const o = (Math.floor(y / 90) % 2) * 45; shape(ctx, ellipse(x + o, y, 6, 6, 8), { fill: COL.creamD, line: 0, off: [0, 0], grain: 0 }); }
  const P = route(), du = clamp(seg(u, 0.5, 2.5));
  const echo = [[COL.mustard, 0, 22], [COL.teal, 0, -22], [COL.coral, 0, 0]];
  echo.forEach(([col, dx, dy], j) => { if (j < 2) ink(ctx, move(subpath(P, du), dx, dy), 10, { color: tint(col, 0.2), seed: 800 + j, taper: false, wob: 0.15 }); });
  dashed(ctx, P, 6, 18, 12, 0, COL.ink, du);
  STN.forEach(([x, y], i) => {
    const kk = pop(t, s.t0 + (i === 4 ? 0 : 0.5 + i * 0.5), 0.26); if (kk <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.scale(kk, kk);
    star(ctx, 0, 0, 132, { n: 16, inner: 0.84, fill: PAL.white, off: [0, 0], rot: i * 0.3 });
    shape(ctx, ellipse(0, 0, 110, 110, 64), { fill: STEPS[i].ground, line: 4.5, seed: 820 + i, grain: 0.3 });
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 107, 0, TAU); ctx.clip(); drawPortrait(ctx, ORDER[i], 0, 30, 0.62, 'happy', t); ctx.restore();
    ink(ctx, ellipse(0, 0, 110, 110, 64), 4.5, { closed: true, seed: 830 + i, breaks: 0.1 });
    shape(ctx, ellipse(-80, -80, 26, 26, 24), { fill: COL.ink, line: 0, off: [0, 0], grain: 0 });
    text(ctx, String(i + 1), -80, -68, { font: `34px ${F_SLAB}`, fill: COL.paper, align: 'center' });
    ctx.restore();
  });
  // the five chords: a sparkle on each station as the route reaches it
  STN.forEach(([x, y], i) => { const tt = s.t0 + 0.5 + i * 0.5; if (t > tt && t < tt + 0.5) sparkle(ctx, x + 120, y - 110, 34 * Math.sin(Math.PI * seg(t, tt, tt + 0.5)), { fill: COL.coral }); });
  ctx.restore();
  return {};
}

// ------------------------------------------------------------------ END (38-44): the five in a row, held; iris-out
const ROW = ORDER.map((id, i) => ({ id, x: 960 + (i - 2) * 340 }));
function sceneEndRow(ctx, t, s) {
  const u = t - s.t0;
  bg(ctx, COL.paper);
  plane(ctx, rect(0, 800, W, 300), tint(COL.mustard, 0.35));
  ink(ctx, [[-10, 800], [W * 0.4, 800]], 4, { seed: 900, breaks: 0.15 }); ink(ctx, [[W * 0.4 + 60, 800], [W + 10, 800]], 4, { seed: 901, breaks: 0.15 });
  rays(ctx, 960, 760, 30, 1400, tint(COL.mustard, 0.55), { rot: 0.05, alpha: 0.35 });
  const kt = pop(t, s.t0 + 0.4, 0.3);
  if (kt > 0) {
    ctx.save(); ctx.translate(W / 2, 150); ctx.scale(kt, kt); ctx.translate(-W / 2, -150);
    text(ctx, 'Năm anh em', W / 2, 130, { font: `96px ${F_SCRIPT}`, fill: COL.coral, align: 'center', rot: -0.03 });
    text(ctx, 'ĐỘI FE', W / 2, 250, { font: `100px ${F_SLAB}`, fill: COL.ink, plate: COL.mustard, off: [6, 5], align: 'center' });
    ctx.restore();
  }
  ROW.forEach((r, i) => {
    const k = pop(t, s.t0 + 0.2 + i * 0.12, 0.26); if (k <= 0) return;
    const wave = u > 1.2 && u < 2.6 && i === Math.floor((u - 1.2) / 0.28) % 5;
    const pose = { x: r.x, y: 905 + (1 - k) * 40, s: 0.66, face: 'happy', blink: blinkAt(u, [3.1 + i * 0.37]), look: [0, 0],
      armF: wave ? { a1: -0.5, a2: -1.3 } : { a1: 1.36, a2: 1.5 }, handF: wave ? 'open' : 'open', armB: { a1: 1.78, a2: 1.64 } };
    ctx.save(); ctx.globalAlpha = clamp(k); drawMember(ctx, r.id, pose, t); ctx.restore();
  });
}
function sceneEnd(ctx, t, s) {
  const close = eio(seg(t, 43.0, 43.8));
  sceneEndRow(ctx, Math.min(t, 43.0), s);
  if (close > 0) {
    const r = lerp(1300, 0, close), cx = 960, cy = 620;
    ctx.save(); ctx.fillStyle = COL.ink; ctx.beginPath(); ctx.rect(-10, -10, W + 20, H + 20); if (r > 0.5) ctx.arc(cx, cy, r, 0, TAU, true); ctx.fill(); ctx.restore();
    if (r > 0.5) ink(ctx, ellipse(cx, cy, r, r, 80), 5, { closed: true, color: COL.paper, seed: 950 });
  }
  return {};
}

// ------------------------------------------------------------------ renderer + transitions
function drawSection(ctx, t, s) {
  ctx.save(); let r = {};
  if (s.kind === 'hook') r = sceneHook(ctx, t, s);
  else if (s.kind === 'title') r = sceneTitle(ctx, t, s);
  else if (s.kind === 'step') r = sceneStep(ctx, t, s);
  else if (s.kind === 'payoff') r = scenePayoff(ctx, t, s);
  else r = sceneEnd(ctx, t, s);
  ctx.restore(); return r || {};
}
export function renderFilm(ctx, t, Q) {
  setClock(t);
  const idx = S.indexOf(section(t)), s = S[idx], nx = S[idx + 1], pv = S[idx - 1];
  ctx.save();
  // the medallion stamps on the outgoing scene one beat before a step: [t1 - 0.5, t1 - 0.25)
  const stampNext = nx && nx.kind === 'step' && t >= s.t1 - BEAT ? nx : null;
  const irisOut = nx && nx.kind === 'step' && t >= nx.t0 - BEAT * 0.5 ? nx : null;
  const irisIn = s.kind === 'step' && pv && pv.kind !== 'hook' && t < s.t0 + BEAT * 0.4 ? s : null;
  const pressIris = s.kind === 'payoff' && t < s.t0 + 0.3;
  const wipeUp = s.kind === 'title' && t < s.t0 + 0.3, wipeSide = s.kind === 'end' && t < s.t0 + 0.3;
  if (irisOut || irisIn) {
    const inc = irisOut || irisIn, prev = S[S.indexOf(inc) - 1];
    const k = eio(seg(t, inc.t0 - BEAT * 0.5, inc.t0 + BEAT * 0.4));
    const f = drawSection(ctx, Math.min(t, inc.t0 - 1e-3), prev).focus || [W / 2, H / 2];
    medallionAt(ctx, t, inc.t0 - BEAT, f[0], f[1], inc.i);
    const cx = lerp(f[0], W / 2, k), cy = lerp(f[1], H / 2, k), r = lerp(100, 1250, k * k);
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.clip(); drawSection(ctx, Math.max(t, inc.t0 + 1e-3), inc); ctx.restore();
    ink(ctx, ellipse(cx, cy, r, r, 90), 7, { closed: true, seed: 960 });
    if (k < 0.5) { ctx.save(); ctx.globalAlpha = 1 - k * 2; ctx.translate(cx, cy); ctx.scale(1 + k * 3, 1 + k * 3);
      text(ctx, String(inc.i + 1), 0, 100 * 0.38, { font: `110px ${F_SLAB}`, fill: COL.ink, plate: PAL.white, off: [5, 5], align: 'center' }); ctx.restore(); }
  } else if (stampNext) {
    const f = drawSection(ctx, t, s).focus || [W / 2, H / 2];
    medallionAt(ctx, t, stampNext.t0 - BEAT, f[0], f[1], stampNext.i);
  } else if (pressIris) {
    const f = drawSection(ctx, pv.t1 - 1e-3, pv).btn || [W / 2, H / 2];
    const k = eio(seg(t, s.t0, s.t0 + 0.3));
    const cx = lerp(f[0], W / 2, k), cy = lerp(f[1], H / 2, k), r = lerp(60, 1250, k * k);
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.clip(); drawSection(ctx, t, s); ctx.restore();
    ink(ctx, ellipse(cx, cy, r, r, 90), 7, { closed: true, seed: 961 });
  } else if (wipeUp || wipeSide) {
    const k = eio(seg(t, s.t0, s.t0 + 0.3));
    drawSection(ctx, pv.t1 - 1e-3, pv);
    ctx.save(); ctx.beginPath(); if (wipeUp) ctx.rect(0, H * (1 - k), W, H); else ctx.rect(W * (1 - k), 0, W, H); ctx.clip(); drawSection(ctx, t, s); ctx.restore();
    if (wipeUp) ink(ctx, [[-10, H * (1 - k)], [W + 10, H * (1 - k)]], 6, { seed: 963 }); else ink(ctx, [[W * (1 - k), -10], [W * (1 - k), H + 10]], 6, { seed: 962 });
  } else drawSection(ctx, t, s);
  ctx.restore();
  paperFinish(ctx, W, H, 1);
  if (!(Q && Q.has('nosubs'))) subtitle(ctx, t);
}

// every text the viewer should read, for readcheck
export function texts(t) {
  const s = section(t), out = [];
  const until = s.kind === 'step' && s.i === 4 ? s.t1 : s.t1 - BEAT * 0.5;
  if (s.kind === 'title' && t > s.t0 + 0.7 && t < until) {
    out.push({ id: 'kick', text: 'Năm anh em', x0: 560, y0: 60, x1: 1360, y1: 180 }, { id: 'fe', text: 'ĐỘI FE', x0: 700, y0: 180, x1: 1220, y1: 300 }, { id: 'sub', text: '5 BƯỚC · 1 TÍNH NĂNG', x0: 600, y0: 320, x1: 1320, y1: 360 });
    ORDER.forEach((id, i) => { if (t > s.t0 + 1.0 + i * BEAT + 0.28) out.push({ id: 'n' + i, text: MEMBERS[id].name, x0: 960 + (i - 2) * 330 - 80, y0: 720, x1: 960 + (i - 2) * 330 + 80, y1: 770 }); });
  }
  if (s.kind === 'step' && t > s.t0 + 0.45 && t < until) {
    const st = STEPS[s.i];
    out.push({ id: 'h' + s.i, text: st.title, x0: 200, y0: 110, x1: 900, y1: 180 }, { id: 'hs' + s.i, text: `BƯỚC ${s.i + 1} / 5`, x0: 200, y0: 76, x1: 420, y1: 104 });
    if (t > s.t0 + st.hit + 0.28) out.push({ id: 'tag' + s.i, text: st.tag, x0: 1240, y0: 84, x1: 1700, y1: 154 });
  }
  if (s.kind === 'end' && t > s.t0 + 0.7 && t < 43.0) out.push({ id: 'e1', text: 'Năm anh em', x0: 560, y0: 40, x1: 1360, y1: 150 }, { id: 'e2', text: 'ĐỘI FE', x0: 700, y0: 160, x1: 1220, y1: 260 });
  return out;
}

// ------------------------------------------------------------------ sound events (the same times the picture uses)
let EVS = [];
export const events = () => EVS;
const ev = (t, type, o = {}) => EVS.push({ t: +t.toFixed(4), type, ...o });
function buildEvents() {
  EVS = [];
  V.forEach(v => ev(v.t, 'vo', { id: v.id }));
  ev(0.1, 'pop', { gain: 0.7 }); ev(1.5, 'stamp', { gain: 1 });
  ev(4.0, 'paper_swish', {});
  ORDER.forEach((_, i) => ev(4 + 1.0 + i * BEAT, 'pop', { gain: 0.7, n: i }));
  S.forEach(s => {
    if (s.kind !== 'step') return;
    const st = STEPS[s.i], h = s.t0 + st.hit;
    ev(s.t0 - BEAT, 'stamp', { gain: 0.8 }); ev(s.t0 - BEAT * 0.5, 'iris', { dur: 0.45 }); ev(s.t0 + 0.05, 'slide', {});
    ev(h, 'pop', { gain: 0.5 });   // the tag
    if (s.i === 0) { ev(s.t0 + 1.3, 'whoosh', { dur: 0.3, gain: 0.4 }); ev(h, 'rubber_stamp', {}); }
    if (s.i === 1) { ev(s.t0 + 1.4, 'whoosh', { dur: 0.3, gain: 0.4 }); ev(h, 'plastic_click', {}); ev(h + 0.05, 'ding', { gain: 0.4 }); }
    if (s.i === 2) { ev(h, 'plug_click', {}); [0, 1, 2].forEach(k => ev(h + 0.9 + k * 0.25, 'beep', { n: k })); }
    if (s.i === 3) { ev(s.t0 + 0.85, 'glint', {}); [0, 1, 2].forEach(k => ev(h + k * BEAT, 'tick', { n: k })); ev(h + 2 * BEAT + 0.2, 'pop', { gain: 0.5 }); }
    if (s.i === 4) { ev(s.t0 + 1.5, 'whoosh', { dur: 0.3, gain: 0.4 }); ev(h - 0.5, 'silence', { dur: 0.5 }); ev(h, 'click_big', {}); }
  });
  ev(34.0, 'iris', { dur: 0.3 });
  [0, 1, 2, 3, 4].forEach(i => ev(34.5 + i * 0.5, 'zone', { n: i }));
  ev(38.0, 'paper_swish', { gain: 0.7 }); ev(38.4, 'stamp', { gain: 0.7 });
  ev(42.9, 'iris', { dur: 0.9 });
  EVS.sort((a, b) => a.t - b.t);
}

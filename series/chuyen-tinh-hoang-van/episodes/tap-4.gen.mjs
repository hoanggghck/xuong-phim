// "Chuyện tình Hoàng & Vân", Tập 4: Đèn xanh.
// Usage: node series/chuyen-tinh-hoang-van/episodes/tap-4.gen.mjs
import {
  loadAudio, T, A, popK, springIn, screenK, actions, inSet, rect, INK, circle, heart, tint, poly, W, H, ellipse, text,
  pottedPlant, cafeChair, mark, newSet, cloud, sofa, castIn, musicBed, cut, fadeK, expr, cue, r2, cycle, sfx, hold, bar, CAM,
  shake, card, sparkle, cam, narrateK, clockFace, mix, rnd, scooter, group, tree, say, writeFilm,
} from '../kit/index.mjs';
import { tickBox, steam, sweat, flame, helmet } from '../kit/assets/effects.mjs';
import * as nhaHoang from '../kit/places/nha-hoang.mjs';
import { DIN, kitchen, COOK, TOP, PAN } from '../kit/places/nha-hoang.mjs';
import { park, leaves, benchPair, BEN } from '../kit/assets/gia-dinh-park.mjs';
import { chatPhone } from '../kit/assets/phone-chat.mjs';
import {
  sky, scroll, scooterRide, bitexco, cityHall, inkO, bus, deckY, stars, opera, streetLamp, notreDame, postOffice, BUS, riders,
  wind, towers, majestic, flyHair, landmark81,
} from '../kit/assets/saigon.mjs';

import { truck, phuMyWide, phuMyDeck, villa, terrace, drink, hairClip, starWide, starDeck } from '../kit/assets/quan-7.mjs';

const EPISODE = 'tap-4';
// A closed hand, with no arm: (x, y) is its middle.
const fist = (x, y, s, skin, o) => {
  rect(x - 25 * s, y - 21 * s, 50 * s, 44 * s, skin, { r: 17 * s, ink: true, ...o });
  for (const q of [-8, 2, 12]) rect(x + q * s, y - 10 * s, 3 * s, 15 * s, '#8a5a42', { r: 1.5, ...o });
  ellipse(x - 12 * s, y + 8 * s, 13 * s, 8 * s, skin, { ink: true, stroke: INK, lw: 1.8, ...o });
};
loadAudio(EPISODE, {
  'Lần đầu tiên trổ tài trước mặt Vân.': 'n01',
  'Hoàng đã chuẩn bị rất kỹ.': 'n02',
  'Vân không chê câu nào.': 'n03',
  'Chính vì không chê câu nào': 'n04',
  'nên Hoàng mới thấy… thua.': 'n05',
  'Hoàng tin chắc: đèn đã xanh.': 'n06',
  'Tại Vân đau lưng.': 'v01',
  'Ừ, đau lưng thì phải dựa.': 'h01',
  '2/5 là sinh nhật Vân đó.': 'v02',
  'Vụ làm người yêu đó…': 'v03',
  'Vân đồng ý.': 'v04',
  'Nhưng mà từ giờ phải xưng anh – em.': 'v05',
  'Không gọi tên nữa.': 'v06',
  'Ừ… e-em.': 'h02',
  'Hoàng lên kế hoạch tỏ tình hai lần.': 'n07',
  'Cuối cùng, người nói ra lại là Vân.': 'n08',
  'Bla bla bla…': 'h03',
  'Ừa, bla bla!': 'v07',
  'Bla bla, rồi bla bla…': 'h04',
  'Thiệt hả?': 'v08',
  'Thiệt. Bla bla bla!': 'h05',
  'Hoàng muốn giới thiệu Vân với mấy anh chị em họ.': 'n09',
  'Chưa chính thức gì đâu nha.': 'n10',
  'Hơn một tiếng chạy xe, người muốn rã rời.': 'n11',
  'Lần này, Vân là người nắm tay trước.': 'n12',
  'Cả nhà ơi, đây là Vân!': 'h06',
  'Dạ, em chào anh chị!': 'v09',
  'Cậu ơi, mua kẹp tóc đi!': 'k01',
  'Lấy cậu hai cái!': 'h07',
});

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

// ---------- the traffic light in the corner (running gag) ----------
// Changes are noted as [time, state]; the light is drawn over every shot once the camera path is known.
const LIGHT = [];
const light = (state, at = T) => LIGHT.push([at, state]);
const drawLights = (end) => {
  if (!LIGHT.length) return;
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
  const one = (x, y, z, k, state, when) => {
    const X = (px) => x + (px - 640) / z, Y = (py) => y + (py - 360) / z, o = { depth: 95000, when }, cx = 1216, cy = 92;
    const R = (dx, dy, w, h, f, r, q) => rect(X(cx + dx * k), Y(cy + dy * k), (w * k) / z, (h * k) / z, f, { r: (r * k) / z, ...o, ...q });
    const ink = { ink: true, stroke: INK, lw: 2.5 / z };
    R(-5, 58, 10, 34, '#5a6270', 2, ink); R(-28, -66, 56, 130, '#3a4250', 16, ink);
    if (state === 'heart') {
      for (const dy of [-42, -1, 40]) circle(X(cx), Y(cy + dy * k), (14 * k) / z, '#2a303c', { ...o });
      circle(X(cx), Y(cy + 2 * k), (60 * k) / z, '#ff6a9a', { opacity: 0.3, ...o }); heart(X(cx), Y(cy + 2 * k), (40 * k) / z, '#ff4a7a', { ...o, ...ink }); circle(X(cx - 15 * k), Y(cy - 12 * k), (6 * k) / z, '#ffffff', { opacity: 0.85, ...o });
      return;
    }
    for (const [n, dy, f] of [['red', -42, '#ff4a44'], ['yellow', -1, '#ffd23f'], ['green', 40, '#4fe07a']]) {
      const on = n === state;
      if (on) circle(X(cx), Y(cy + dy * k), (27 * k) / z, f, { opacity: 0.35, ...o });
      circle(X(cx), Y(cy + dy * k), (16 * k) / z, on ? f : tint(f, 0.72), { ...o, ...ink });
      if (on) circle(X(cx - 5 * k), Y(cy + (dy - 5) * k), (4.5 * k) / z, '#ffffff', { opacity: 0.8, ...o });
    }
  };
  LIGHT.forEach(([t0, state], i) => {
    const t1 = LIGHT[i + 1]?.[0] ?? end;
    // A bounce on every change
    const steps = [...[0.4, 1.0, 1.5, 1.35, 1.15].map((k, n) => [t0 + n * 0.06, t0 + (n + 1) * 0.06, i && n === 0 ? 1 : k]), [t0 + 0.3, t1, 1]];
    for (const [a, b, k] of steps) for (const [p, q, x, y, z] of wins) { const s = Math.max(a, p), e = Math.min(b, q); if (e - s > 0.004) one(x, y, z, k, state, [[s, e]]); }
  });
};

// ======================= SETS =======================
// Meat colours (slice, streak): pork first, beef from scene 7 on.
let meat = ['#b0683e', '#f0cfa0'];
const chunk = (x, y, s, o, deg = 0) => {
  const a = (deg * Math.PI) / 180, P = (pts) => pts.map(([u, v]) => [x + (u * Math.cos(a) - v * Math.sin(a)) * s, y + (u * Math.sin(a) + v * Math.cos(a)) * s]);
  poly(P([[-20, -10], [16, -13], [22, 4], [-16, 10]]), meat[0], { ink: true, stroke: INK, lw: 1.6 * Math.min(1.4, s), ...o });
  poly(P([[-18, -2], [19, -6], [20, 0], [-17, 4]]), meat[1], o);
};

const dining = (S) => {
  const oy = S.oy;
  // Hoàng's dining room at dusk; nobody else home
  nhaHoang.diningRoom(S, { dusk: true });
  text(565, oy + 254, '(về Bắc rồi)', 18, '#a8774e');
  // Pendant lamp with a pool of light
  for (const [r, op] of [[330, 0.14], [230, 0.16]]) circle(640, oy + 350, r, '#fff3c4', { opacity: op });
  rect(638, oy - 40, 4, 130, '#6b5a4a'); poly([[574, oy + 150], [706, oy + 150], [672, oy + 88], [608, oy + 88]], '#e0645a', { ink: true });
  cafeChair(DIN.h, oy + 600, 1.35, 1, 540); cafeChair(DIN.v, oy + 600, 1.35, -1, 540);
  // Table: legs, edge band, top
  for (const x of [470, 786]) rect(x, oy + 500, 24, 150, '#8a5a36', { ink: true, depth: 598 });
  rect(436, oy + DIN.top + 18, 408, 34, '#9a6438', { r: 8, ink: true, depth: 600 }); ellipse(640, oy + DIN.top + 14, 206, 30, '#c98f5e', { ink: true, depth: 601 }); ellipse(590, oy + DIN.top + 8, 110, 10, '#dcae7e', { depth: 601 });
  // Dish of pork, two rice bowls
  ellipse(640, oy + DIN.top + 12, 84, 17, '#ffffff', { ink: true, depth: 602 }); ellipse(640, oy + DIN.top + 9, 64, 11, '#efe3d4', { depth: 602 });
  [[0, -18], [-20, -8], [18, -8], [-36, 4], [36, 3], [0, 6]].forEach(([dx, dy], i) => chunk(640 + dx, oy + DIN.top + dy - 2, 0.95, { depth: 603 + i * 0.1 }));
  for (const x of [520, 760]) { poly([[x - 34, oy + DIN.top - 14], [x + 34, oy + DIN.top - 14], [x + 18, oy + DIN.top + 18], [x - 18, oy + DIN.top + 18]], '#9fc9e6', { ink: true, depth: 604 }); ellipse(x, oy + DIN.top - 14, 34, 9, '#ffffff', { ink: true, depth: 604 }); poly(Array.from({ length: 11 }, (_, i) => { const a = Math.PI * (i / 10); return [x - Math.cos(a) * 28, oy + DIN.top - 14 - Math.sin(a) * 17]; }), '#ffffff', { ink: true, stroke: '#b8b0a4', lw: 1.5, depth: 604 }); }
};

// ======================= Hồi 1 — Bữa cơm đầu tiên =======================
// Cảnh 1 — Mở đầu (0:00–0:08): the last jump of episode 3, frozen, then the title.
mark('c1');
{
  const S = newSet('jump4'), oy = S.oy, J = 0.5, K = 1.0, W0 = 2.4, end = 8;
  rect(-40, oy - 40, W + 80, H + 80, '#f4ecdc'); rect(-40, oy + 610, W + 80, 150, '#dcc3a0'); rect(-40, oy + 598, W + 80, 12, '#cbb08a');
  for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2, at = (q) => [640 + Math.sin(q) * 1200, oy + 330 - Math.cos(q) * 1200]; poly([[640, oy + 330], at(a), at(a + 0.22)], '#ffe14d', { opacity: 0.4, when: [[K, 99]] }); }
  rect(120, oy + 90, 200, 150, '#cfe9f7', { r: 6, ink: true }); cloud(190, oy + 150, 0.6, '#ffffff'); rect(216, oy + 90, 8, 150, '#ffffff');
  sofa(360, 920, oy + 480, oy + 620, '#e0a05a', 500);
  const h = castIn(S, 'hHome', { x: 640, y: 536, scale: 2.0, facing: 'right', expression: 'surprised', shadow: false });
  musicBed('m_main', 0.16);
  cut(S, 640, 380, 1.12);
  fadeK('#000000', 1, 0, 0, 0.4, 99000);
  A(h, 'sit', { duration: 0.5 }, 0);
  A(h, 'hooray', { duration: 20 }, J - 0.1); expr(h, 'happy', J);
  A(h, 'move', { to: { x: 630, y: oy + 548 }, duration: 0.12, easing: 'easeOut' }, J); A(h, 'move', { to: { x: 640, y: oy + 440 }, duration: 0.3, easing: 'easeOut' }, J + 0.12);
  cue('s_shutter', K, 0.8);
  for (let i = 0; i < 8; i++) screenK(-20, -20, W + 40, H + 40, '#ffffff', [[K + i * 0.04, K + (i + 1) * 0.04]], { depth: 78500, opacity: r2(0.9 - i * 0.11) });
  for (const [x, y, w, hh] of [[-20, -20, W + 40, 40], [-20, 700, W + 40, 60], [-20, -20, 40, H + 40], [1260, -20, 60, H + 40]]) screenK(x, y, w, hh, '#ffffff', [[K, W0 + 0.8]], { depth: 78000 });
  fadeK('#fff6ec', 0, 1, W0, 0.7, 79000);
  screenK(-20, -20, W + 40, H + 40, '#fff6ec', [[W0 + 0.7, end + 1]], { depth: 79000 });
  // Road stripes run under the title
  const t = W0 + 0.8;
  screenK(-20, 560, W + 40, 120, '#6a7280', [[t, end]], { depth: 79010 });
  for (let k = 0; k < 4; k++) for (let i = -1; i < 9; i++) screenK(i * 160 + 160 - k * 40, 612, 90, 14, '#ffffff', cycle(t, end, 0.1, 4, k), { depth: 79011, r: 4 });
  springIn(t + 0.1, end, (k, when) => {
    const R = (px, py, w, hh, fill, o = {}) => screenK(620 + (px - w / 2) * k, 310 + (py - hh / 2) * k, w * k, hh * k, fill, when, { ...o, r: (o.r ?? 0) * k, depth: 79990 });
    R(0, 0, 1010, 340, '#ffffff', { r: 40, ink: true });
    popK('CHUYỆN TÌNH HOÀNG VÂN', 620, 310 - 96 * k, 70 * k, '#e0645a', when, { olw: 0.1 });
    R(0, 0, 180, 54, '#f2994a', { r: 27 });
    popK('TẬP 4', 620, 310 + 1 * k, 36 * k, '#ffffff', when, { outline: '#c06a2a', olw: 4 });
    popK('ĐÈN XANH', 620, 310 + 98 * k, 88 * k, '#2fa860', when, { olw: 0.1 });
  });
  sfx('s_ting', t + 0.1, 0.6);
  // The light blinks awake, on red
  const L = t + 1.6;
  light('off', L); light('red', L + 0.6);
  cue('s_pop', L, 0.5); cue('s_ting', L + 0.6, 0.5);
  hold(end);
}

// Cảnh 2 — Vào bếp (0:08–0:28)
mark('c2');
{
  const S = newSet('kitchen4'), oy = S.oy, t0 = T;
  kitchen(S, { stove: true });
  const h0 = castIn(S, 'hHome', { idSuffix: 'a', x: COOK.x, y: COOK.y, scale: 2.1, facing: 'right', expression: 'fierce' });
  const h = castIn(S, 'hChef', { idSuffix: 'b', x: COOK.x, y: COOK.y, scale: 2.1, facing: 'right', expression: 'fierce', visible: false });
  const hs = castIn(S, 'hChef', { idSuffix: 'c', x: 560, y: COOK.y, scale: 2.1, facing: 'right', expression: 'happy', holding: 'spatula', visible: false });
  cut(S, COOK.x + 60, 380, 1.35);
  fadeK('#ffffff', 1, 0, t0, 0.35, 99000);
  // Apron on
  A(h0, 'gesture', { duration: 0.8 }, t0 + 0.1);
  const AP = t0 + 0.9;
  for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; circle(COOK.x + Math.sin(a) * 90, oy + 490 + Math.cos(a) * 60, 34, '#ffffff', { ink: true, depth: 2000, when: [[AP - 0.1, AP + 0.12]] }); circle(COOK.x + Math.sin(a) * 120, oy + 490 + Math.cos(a) * 80, 20, '#ffffff', { ink: true, depth: 2000, when: [[AP + 0.12, AP + 0.26]] }); }
  SHOW(h, AP); HIDE(h0, AP + 0.05); cue('s_pop', AP, 0.6);
  popK('thắt tạp dề!', 860, 250, 40, '#e0702a', [[AP, AP + 0.9]], { olw: 8 });
  // Sleeves: quick flicks at both hands
  const SL = AP + 1.0;
  A(h, 'tremble', { duration: 0.5 }, SL);
  popK('xắn tay áo!', 860, 250, 40, '#e0702a', [[SL, SL + 0.9]], { olw: 8 });
  for (const dx of [-84, 84]) for (let i = 0; i < 3; i++) bar(COOK.x + dx + (dx > 0 ? 12 : -12), oy + 470 - i * 14, 22, 5, dx > 0 ? 70 - i * 20 : -70 + i * 20, '#e0702a', { depth: 2000, when: cycle(SL, SL + 0.9, 0.12, 2, 0) });
  // CHEF MODE: the switch flips
  const M = t0 + 2.9, ME = t0 + 6.2, bx = CAM.x, by = CAM.y, Z = CAM.z;
  for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2, at = (r, q) => [bx + (Math.sin(q) * r) / Z, by + (30 - Math.cos(q) * r) / Z]; poly([at(340, a), at(860, a + 0.07), at(860, a - 0.07)], '#ff9a3a', { opacity: 0.7, depth: 540, when: cycle(M, ME, 0.12, 2, i % 2) }); }
  A(h, 'crossArms', { duration: ME - M }, M);
  slam('CHẾ ĐỘ ĐẦU BẾP:', 500, 110, 66, '#ffffff', M, ME, '#b8481a', 16);
  const tg = (on, when) => {
    screenK(830, 66, 190, 88, on ? '#3fb56a' : '#9aa3b0', when, { r: 44, ink: true, depth: 79990 });
    circle(bx + ((on ? 976 : 874) - 640) / Z, by + (110 - 360) / Z, 36 / Z, '#ffffff', { ink: true, depth: 79991, when });
    popK(on ? 'ON' : 'OFF', on ? 890 : 954, 111, 36, '#ffffff', when, { olw: 0.1 });
  };
  tg(false, [[M + 0.3, M + 0.9]]); tg(true, [[M + 0.9, ME]]);
  cue('s_drum', M, 0.9); cue('s_bulb', M + 0.9, 0.8); shake(M + 0.1); shake(M + 0.95, 8);
  hold(6.2);

  // The board and the checklist
  const p0 = T, ST = [p0 + 0.7, p0 + 3.0, p0 + 5.1], DONE = [p0 + 2.5, p0 + 4.7, p0 + 6.7], PE = p0 + 7.3;
  const c = card((x, y) => {
    const at = (pts) => pts.map(([a, b]) => [x + a, y + b]);
    rect(x - 20, y - 20, W + 40, H + 40, '#f7f3ea');
    for (let i = 0; i < 8; i++) rect(x, y + i * 96, W, 3, '#ece4d4');
    // Board
    rect(x + 60, y + 210, 740, 420, '#a8703e', { r: 46, ink: true }); rect(x + 60, y + 196, 740, 420, '#d9a066', { r: 46, ink: true });
    for (let i = 0; i < 5; i++) rect(x + 110, y + 260 + i * 70, 620 - (i % 2) * 120, 4, '#c48a50', { r: 2 });
    circle(x + 748, y + 250, 18, '#f7f3ea', { ink: true });
    // Pork: meat, fat stripes, rind
    poly(at([[210, 340], [300, 296], [520, 290], [640, 330], [662, 430], [610, 516], [420, 536], [240, 512], [196, 430]]), '#f2a0a0', { ink: true, lw: 3, stroke: INK, depth: 1 });
    poly(at([[214, 350], [300, 310], [520, 304], [636, 342], [642, 372], [520, 338], [300, 344], [208, 386]]), '#fff1e6', { depth: 2 });
    poly(at([[200, 430], [420, 416], [658, 420], [656, 448], [420, 446], [204, 462]]), '#fbd6cc', { depth: 2 });
    poly(at([[232, 500], [420, 520], [612, 502], [606, 516], [420, 536], [240, 512]]), '#c9764e', { ink: true, stroke: INK, lw: 1.5, depth: 2 });
    for (const [a, b] of [[290, 396], [470, 384], [580, 396], [330, 486], [520, 480]]) ellipse(x + a, y + b, 22, 5, '#e68a8c', { depth: 2 });
    // Checklist clipboard
    rect(x + 850, y + 190, 360, 460, '#8a5a36', { r: 20, ink: true }); rect(x + 870, y + 220, 320, 410, '#fffdf5', { r: 6, ink: true }); rect(x + 960, y + 170, 140, 50, '#9aa3b0', { r: 12, ink: true });
    text(x + 1030, y + 262, 'KHỬ MÙI HÔI', 34, '#c0504a'); rect(x + 900, y + 288, 260, 4, '#e0c9b0');
    ['rửa bằng rượu', 'chà gừng', 'rửa lại'].forEach((l, i) => {
      const ly = y + 352 + i * 96;
      rect(x + 884, ly - 36, 292, 72, '#ffd23f', { r: 12, opacity: 0.3, depth: 2.5, when: [[ST[i], DONE[i]]] });
      tickBox(x + 914, ly, 1.35, { depth: 3 }, [[DONE[i], 9999]]);
      text(x + 954, ly + 1, l, 32, '#3b3b48', { align: 'left', depth: 3 });
      springIn(DONE[i], DONE[i] + 0.6, (k, when) => sparkle(x + 940, ly - 24, 22 * k, '#ffe14d', { ink: true, depth: 8, when }));
    });
    // 1: rice wine
    const bw = [[ST[0], DONE[0]]];
    const rot = (px, py, deg, pts) => { const a = (deg * Math.PI) / 180; return pts.map(([u, v]) => [px + u * Math.cos(a) - v * Math.sin(a), py + u * Math.sin(a) + v * Math.cos(a)]); };
    const bot = [[-34, 90], [-34, -20], [-14, -56], [-14, -100], [14, -100], [14, -56], [34, -20], [34, 90]];
    poly(rot(x + 250, y + 150, 118, bot), '#7fb58a', { ink: true, depth: 30, when: bw }); poly(rot(x + 250, y + 150, 118, [[-34, 60], [-34, -10], [34, -10], [34, 60]]), '#fff6dc', { ink: true, stroke: INK, lw: 1.5, depth: 31, when: bw });
    text(x + 230, y + 140, 'RƯỢU', 22, '#c0504a', { depth: 32, when: bw }); circle(x + 146, y + 92, 34, '#f2c9a0', { ink: true, depth: 33, when: bw });
    for (let k = 0; k < 2; k++) {
      const w = cycle(ST[0] + 0.15, DONE[0] - 0.1, 0.1, 2, k);
      poly(at([[328, 190], [352, 194], [372 + k * 8, 330], [380, 420], [350 - k * 8, 420], [352, 330]]), '#e8f3c0', { ink: true, stroke: '#a8c070', lw: 2, depth: 28, when: w });
      for (let i = 0; i < 6; i++) circle(x + 320 + i * 20, y + 408 - ((i + k) % 3) * 16, 7, '#f4fbd8', { ink: true, stroke: '#a8c070', lw: 1.5, depth: 29, when: w });
    }
    // 2: ginger, back and forth
    for (let k = 0; k < 6; k++) {
      const gx = x + 310 + [0, 70, 150, 220, 150, 70][k], gy = y + 400 + [0, -14, 4, 14, 24, 14][k], o = { depth: 30, when: cycle(ST[1], DONE[1], 0.09, 6, k) };
      poly([[-56, -6], [-34, -28], [-8, -20], [6, -44], [26, -38], [24, -16], [56, -12], [58, 14], [20, 28], [-30, 26]].map(([a, b]) => [gx + a, gy + b]), '#e0b46a', { ink: true, ...o });
      for (const a of [-24, 2, 28]) bar(gx + a, gy + 10, 18, 2.5, 20, '#a87a34', o);
      ellipse(gx + 50, gy + 2, 10, 14, '#f9e08a', { ink: true, stroke: INK, lw: 1.5, ...o }); circle(gx - 10, gy - 42, 40, '#f2c9a0', { ink: true, depth: 31, when: o.when });
    }
    for (let k = 0; k < 2; k++) for (let i = 0; i < 4; i++) bar(x + 250 + i * 110 + k * 30, y + 568, 50, 6, 90, '#fff3d8', { depth: 30, when: cycle(ST[1], DONE[1], 0.12, 2, k) });
    // 3: water
    for (let k = 0; k < 3; k++) {
      const w = cycle(ST[2], DONE[2], 0.1, 3, k);
      for (let i = 0; i < 9; i++) bar(x + 270 + i * 38, y + 40 + ((i * 37 + k * 60) % 120), 180, 12, 180, '#8fd0f0', { depth: 28, opacity: 0.85, when: w });
      for (let i = 0; i < 10; i++) circle(x + 230 + i * 46, y + 330 + ((i * 53 + k * 40) % 150), 9, '#d4f0fc', { ink: true, stroke: '#6ab0d8', lw: 1.5, depth: 29, when: w });
    }
    for (const [i, l] of ['ừng ực…', 'chà chà chà!', 'xả sạch!'].entries()) for (const k of [0, 1]) text(x + 540, y + 100 + k * 8, l, 54, ['#8a9a3a', '#c98a2a', '#3f8fc0'][i], { depth: 40, outline: '#ffffff', olw: 10, when: cycle(ST[i], DONE[i], 0.2, 2, k) });
    for (let i = 0; i < 6; i++) sparkle(x + 230 + i * 82, y + 300 + (i % 2) * 180, 24, '#fff3a8', { ink: true, depth: 40, when: cycle(DONE[2], PE, 0.16, 2, i % 2) });
  });
  cam(c.x, c.y, 1);
  DONE.forEach((d) => cue('s_ting', d, 0.5));
  hold(7.3);

  // Into the pan
  inSet(S); cut(S, 700, 400, 1.3);
  const f0 = T, FE = f0 + 8, PY = oy + TOP - 40, SPOT = [[-60, 0], [-24, 5], [14, -3], [52, 4], [-40, -7], [30, 8]];
  HIDE(h, f0 - 0.02); SHOW(hs, f0 - 0.02);
  // Meat slides in, then keeps hopping
  for (let n = 0; n < 8; n++) SPOT.forEach(([dx, dy], i) => chunk(PAN.x + dx, PY + dy - (1 - n / 8) * (150 + i * 20), 0.95, { depth: 606 + i * 0.1, when: [[f0 + 0.2 + n * 0.04, f0 + 0.2 + (n + 1) * 0.04]] }, n * 40));
  const hop = f0 + 0.52;
  SPOT.forEach(([dx, dy], i) => { for (let k = 0; k < 8; k++) { const u = k / 8, up = i % 2 ? Math.sin(u * Math.PI) * 78 : Math.sin(((u + 0.5) % 1) * Math.PI) * 60; chunk(PAN.x + dx + (u - 0.5) * 14, PY + dy - up, 0.95, { depth: 606 + i * 0.1, when: cycle(hop, FE, 0.09, 8, k) }, u * 360); } });
  steam(PAN.x - 40, PY - 60, f0 + 0.6, FE); steam(PAN.x + 50, PY - 70, f0 + 0.6, FE);
  for (let k = 0; k < 2; k++) for (let i = 0; i < 6; i++) circle(PAN.x - 100 + i * 40, PY - 30 - ((i + k) % 3) * 22, 4.5, '#ffd23f', { ink: true, stroke: '#c98a2a', lw: 1, depth: 630, when: cycle(f0 + 0.5, FE, 0.13, 2, k) });
  for (let k = 0; k < 2; k++) popK('xèo xèo xèo', 1010, 250 + k * 14, 50, '#e0702a', cycle(f0 + 0.6, f0 + 3.4, 0.2, 2, k), { olw: 10 });
  cue('s_sizzle', f0 + 0.4, 0.5, { loop: true, len: 6.0 });
  for (let n = 0; n < 7; n++) A(hs, 'move', { to: { x: n % 2 ? 572 : 596 }, duration: 0.35, easing: 'easeInOut' }, f0 + 0.4 + n * 0.36);
  A(hs, 'gesture', { duration: 2.8 }, f0 + 0.4);
  narrateK(['"Lần đầu tiên trổ tài trước mặt Vân.'], f0 + 0.3, [2.9]);
  hold(3.4);
  // A wink for the camera
  cut(S, 620, 350, 2.1);
  const w0 = T;
  narrateK(['Hoàng đã chuẩn bị rất kỹ."'], w0 + 0.1, [2.6]);
  expr(hs, 'wink', w0 + 0.3); A(hs, 'nod', { duration: 0.7 }, w0 + 0.3);
  springIn(w0 + 0.5, w0 + 1.6, (k, when) => { sparkle(690, oy + 330, 40 * k, '#ffe14d', { ink: true, depth: 3000, when }); sparkle(730, oy + 294, 20 * k, '#fff6c2', { ink: true, depth: 3000, when }); });
  popK('TING!', 950, 190, 62, '#ffb02e', [[w0 + 0.5, w0 + 1.6]], { outline: '#7a4a1a', olw: 12 });
  cue('s_ting', w0 + 0.5, 0.9);
  hold(3.1);
}

// Cảnh 3 — Mùi lạ (0:28–0:42)
mark('c3');
{
  const S = newSet('kitchenSmell'), oy = S.oy, t0 = T, PY = oy + TOP - 40;
  kitchen(S, { stove: true });
  [[-60, 0], [-24, 5], [14, -3], [52, 4], [-40, -7], [30, 8]].forEach(([dx, dy], i) => chunk(PAN.x + dx, PY + dy, 0.95, { depth: 606 + i * 0.1 }));
  const hm = castIn(S, 'hChef', { idSuffix: 'm', x: 590, y: COOK.y, scale: 2.1, facing: 'right', expression: 'happy', holding: 'meat' });
  const h = castIn(S, 'hChef', { idSuffix: 'n', x: 590, y: COOK.y, scale: 2.1, facing: 'right', expression: 'happy', holding: 'barechopsticks', visible: false });
  musicBed('m_fail', 0.18);
  cut(S, 640, 340, 1.7);
  // A taste
  A(hm, 'eat', { duration: 1.3 }, t0 + 0.4);
  const B = t0 + 1.3;
  SHOW(h, B); HIDE(hm, B + 0.05); A(h, 'eat', { duration: 0.8 }, B - 0.4);
  popK('nhai nhai…', 940, 200, 44, '#e0702a', cycle(B, B + 1.5, 0.35, 2, 0), { olw: 9 });
  for (let n = 0; n < 2; n++) A(h, 'nod', { duration: 0.7 }, B + n * 0.72);
  // …and everything stops
  const F = B + 1.6;
  expr(h, 'surprised', F);
  screenK(-20, -20, W + 40, H + 40, '#6a4a8a', [[F, t0 + 4.6]], { depth: 540, opacity: 0.55 });
  for (let i = 0; i < 7; i++) screenK(80 + i * 46, -10, 5, 150 + (i % 3) * 60, '#3a2a5a', [[F, t0 + 4.6]], { depth: 541, opacity: 0.8 });
  slam('KHỰNG.', 930, 190, 74, '#d9c4ff', F, t0 + 4.6);
  cue('s_drum', F, 0.9); shake(F);
  hold(4.6);
  // The purple smoke
  cut(S, 700, 350, 1.35);
  const s0 = T, SE = s0 + 2.8;
  expr(h, 'scared', s0);
  for (const [grow, d] of [[4, 640], [0, 641]]) for (let k = 0; k < 6; k++) for (let n = 0; n < 30; n++) {
    const m = n / 2, q = m + k / 6, x = PAN.x + 10 + Math.sin(q * 0.75 - k * 0.5) * (14 + m * 4.5), y = PY - 8 - m * 21;
    circle(x - (grow ? 0 : 2), y - (grow ? 0 : 2), 18 + Math.sin(m * 0.5) * 5 + grow, grow ? '#5a3a86' : n % 3 ? '#a67fd6' : '#bd9be6', { depth: d, when: cycle(s0 + 0.15 + m * 0.07, SE, 0.1, 6, k) });
  }
  for (let k = 0; k < 2; k++) popK('hôi…', 1010, 250 - k * 10, 38, '#8a5ac0', cycle(s0 + 0.9, SE, 0.35, 2, k), { olw: 8 });
  for (let k = 0; k < 2; k++) popK('hôi…', 600, 100 - k * 10, 28, '#8a5ac0', cycle(s0 + 1.3, SE, 0.4, 2, k), { olw: 7 });
  A(h, 'tremble', { duration: 2.4 }, s0 + 0.3); cue('s_tense', s0 + 0.3, 0.5);
  hold(2.8);
  // The checklist says otherwise
  cut(S, 760, 350, 1.35);
  const l0 = T, LE = l0 + 2.8;
  expr(h, 'thinking', l0);
  springIn(l0 + 0.1, LE, (k, when) => {
    const w = 400 * k, hh = 340 * k, z = CAM.z, X = (px) => CAM.x + (px - 640) / z, Y = (py) => CAM.y + (py - 360) / z;
    screenK(900 - w / 2, 370 - hh / 2, w, hh, '#fffdf5', when, { r: 14 * k, ink: true, depth: 79990 });
    popK('KHỬ MÙI HÔI', 900, 370 - 115 * k, 36 * k, '#c0504a', when, { olw: 0.1 });
    ['rượu', 'gừng', 'rửa lại'].forEach((l, i) => { const ly = 370 + (-40 + i * 78) * k; tickBox(X(900 - 110 * k), Y(ly), (1.3 * k) / z, { depth: 79992, when }, when); popK(l, 900 + 30 * k, ly, 38 * k, '#3b3b48', when, { olw: 0.1 }); });
  });
  for (const [i, [x, y, s]] of [[300, 120, 70], [420, 70, 50], [190, 200, 44]].entries()) springIn(l0 + 0.7 + i * 0.35, LE, (k, when) => popK('?', x, y, s * k, '#4a7bd0', when, { olw: 10 }));
  A(h, 'think', { duration: 2.0 }, l0 + 0.4);
  hold(2.8);
  // Ding dong
  cut(S, 640, 340, 1.15);
  const d0 = T;
  expr(h, 'surprised', d0); A(h, 'startle', { duration: 0.8 }, d0);
  slam('KÍNH COONG!', 720, 130, 86, '#ffe14d', d0 + 0.05, d0 + 1.8, '#8a1410', 18);
  cue('s_doorbell', d0, 0.9); shake(d0 + 0.1, 8);
  expr(h, 'scared', d0 + 0.8); A(h, 'turn', { facing: 'left' }, d0 + 0.6); A(h, 'turn', { facing: 'right' }, d0 + 1.2);
  hold(1.8);
  const c0 = T;
  const c = card((x, y) => {
    rect(x - 20, y - 20, W + 40, H + 40, '#ffd9cf');
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, at = (q) => [x + 640 + Math.sin(q) * 740, y + 330 - Math.cos(q) * 740]; poly([[x + 640, y + 330], at(a), at(a + 0.2)], '#ffc2b4'); }
    // Shakes as it ticks
    for (let k = 0; k < 2; k++) clockFace(x + 636 + k * 8, y + 310, 220, 6, 0, { when: cycle(c0, c0 + 5, 0.08, 2, k), hand: '#e0304a' });
    text(x + 728, y + 310, '18:00', 46, '#e0304a');
    text(x + 640, y + 620, 'KHÔNG KỊP LÀM LẠI NỮA!', 66, '#ffffff', { outline: '#a8201a', olw: 14, when: [[c0 + 0.5, 9999]] });
  });
  cam(c.x, c.y, 1.0); cam(c.x, c.y, 1.1, 1.9, 'easeInOut', c0 + 0.02);
  cue('s_tick', c0, 0.8); cue('s_drum', c0 + 0.5, 0.8);
  hold(2.0);
}

// Cảnh 4 — Bữa cơm (0:42–1:02): the poker face
mark('c4');
{
  const S = newSet('dinner1'), oy = S.oy, t0 = T;
  dining(S);
  const h = castIn(S, 'hHome', { x: DIN.h, y: DIN.y, scale: 2.0, facing: 'right', expression: 'scared' });
  const o = { x: DIN.v, y: DIN.y, scale: 1.75, facing: 'left', expression: 'neutral' };
  const v = castIn(S, 'vDin', { idSuffix: 'p', ...o, holding: 'barechopsticks' });
  const vm = castIn(S, 'vDin', { idSuffix: 'q', ...o, holding: 'meat', visible: false });
  for (const c of [h, v, vm]) A(c, 'sit', { duration: 24 }, t0);
  // One bite: the piece flies from the dish to her chopsticks, then up to her mouth
  const bite = (a) => {
    for (let n = 0; n < 8; n++) { const u = n / 7; chunk(640 + u * 136, oy + DIN.top - 14 - Math.sin(u * 2.2) * 40, 0.9, { depth: 700, when: [[a + n * 0.06, a + (n + 1) * 0.06]] }); }
    SHOW(vm, a + 0.45); HIDE(v, a + 0.5); SHOW(v, a + 1.15); HIDE(vm, a + 1.2);
    A(vm, 'eat', { duration: 0.85 }, a + 0.5); A(v, 'eat', { duration: 0.75 }, a + 0.7);
  };
  cut(S, 640, 370, 1.1);
  fadeK('#ffffff', 1, 0, t0, 0.35, 99000);
  popK('(im lặng)', 640, 250, 32, '#a8774e', [[t0 + 0.4, t0 + 1.6]], { olw: 7 });
  bite(t0 + 1.7);
  cue('s_tick', t0 + 0.4, 0.4, { loop: true, len: 4 });
  for (let k = 0; k < 2; k++) popK('nhai', 820, 220 - k * 8, 34, '#8f78c4', cycle(t0 + 3.0, t0 + 4.4, 0.25, 2, k), { olw: 8 });
  for (let n = 0; n < 2; n++) A(v, 'nod', { duration: 0.6 }, t0 + 3.0 + n * 0.7);
  hold(4.5);
  // Him: staring, dripping
  cut(S, DIN.h + 20, 360, 1.9);
  const a0 = T, HX = DIN.h, HY = oy + 340;
  cam(CAM.x, CAM.y - 10, 2.7, 4.6, 'linear', a0 + 0.05);
  expr(h, 'surprised', a0);
  A(h, 'tremble', { duration: 4.5 }, a0 + 0.3);
  for (let i = 0; i < 9; i++) for (let k = 0; k < 5; k++) sweat(HX + [-66, -58, -40, 66, 74, -72, 60, 50, -50][i], HY + [-50, 0, 44, -56, 4, 30, 44, 78, 84][i] + k * 13, 0.8 + (i % 3) * 0.2, { depth: 3000, when: cycle(a0 + 0.3 + i * 0.12, a0 + 4.7, 0.09, 5, k) });
  for (let k = 0; k < 2; k++) for (let i = 0; i < 4; i++) bar(HX + 92, HY - 34 + i * 13, 70 + ((i + k) % 2) * 26, 4, 90, '#e0302a', { depth: 3000, when: cycle(a0 + 0.4, a0 + 4.7, 0.12, 2, k) });
  text(HX + 128, HY - 62, 'thịch', 24, '#e0304a', { depth: 3001, outline: '#ffffff', olw: 5, when: cycle(a0 + 0.6, a0 + 4.7, 0.5, 2, 0) });
  text(HX + 130, HY + 34, 'sao? sao? sao?', 18, '#4a7bd0', { depth: 3001, outline: '#ffffff', olw: 4, when: [[a0 + 1.6, a0 + 4.7]] });
  cue('s_tense', a0 + 0.2, 0.5);
  hold(4.7);
  // Her: nothing. Absolutely nothing.
  cut(S, DIN.v - 30, 385, 2.5);
  const b0 = T, BE = b0 + 5.8;
  for (let n = 0; n < 5; n++) A(v, 'nod', { duration: 0.75 }, b0 + 0.3 + n * 1.05);
  for (let k = 0; k < 2; k++) popK('nhai… nhai…', 270, 300 - k * 8, 34, '#8f78c4', cycle(b0 + 0.2, b0 + 2.2, 0.3, 2, k), { olw: 8 });
  pill('poker face: MAX', 710, 60, 340, 36, '#3f6296', b0 + 1.4, BE);
  cue('s_ting', b0 + 1.4, 0.6);
  // Her feelings, as a monitor sees them
  {
    const z = CAM.z, X = (px) => CAM.x + (px - 640) / z, Y = (py) => CAM.y + (py - 360) / z, g0 = b0 + 2.3, when = [[g0, BE]];
    screenK(60, 420, 380, 190, '#1c2a24', when, { r: 18, ink: true, depth: 79990 });
    popK('CẢM XÚC CỦA VÂN', 250, 452, 26, '#8fd8a8', when, { olw: 0.1 });
    for (let i = 0; i < 4; i++) screenK(80, 484 + i * 28, 340, 1.5, '#2e4a3c', when, { depth: 79991 });
    for (let n = 0; n < 17; n++) screenK(80 + n * 20, 528, 20, 4, '#6dff9a', [[g0 + 0.15 + n * 0.12, BE]], { depth: 79992 });
    for (let n = 0; n < 17; n++) circle(X(100 + n * 20), Y(530), 7 / z, '#d8ffe4', { depth: 79993, when: [[g0 + 0.15 + n * 0.12, n === 16 ? BE : g0 + 0.15 + (n + 1) * 0.12]] });
    popK('0.00', 375, 586, 28, '#6dff9a', [[g0 + 0.6, BE]], { olw: 0.1 });
    cue('s_flat', g0 + 0.2, 0.4);
  }
  hold(5.8);
  // She just keeps eating
  cut(S, 640, 370, 1.2);
  const e0 = T;
  expr(h, 'scared', e0); A(h, 'tremble', { duration: 5 }, e0);
  bite(e0 + 0.3); bite(e0 + 2.2);
  for (let i = 0; i < 2; i++) sweat(DIN.h + 66 + i * 12, oy + 320 + i * 30, 1.3, { depth: 3000, when: cycle(e0, e0 + 5, 0.25, 2, i) });
  popK('gắp tiếp.', 860, 180, 36, '#8f78c4', [[e0 + 0.4, e0 + 2.1]], { olw: 8 }); popK('ăn tiếp.', 860, 180, 36, '#8f78c4', [[e0 + 2.3, e0 + 3.8]], { olw: 8 });
  pill('không nói một lời', 640, 300, 320, 30, '#6b5a4a', e0 + 3.6, e0 + 5);
  hold(5);
}

// Cảnh 5 — Sau bữa (1:02–1:12): one man, one sink, one cloud
mark('c5');
{
  const S = newSet('sink4'), oy = S.oy, t0 = T, end = t0 + 10.2, HX = 560;
  kitchen(S, { night: true, sink: true });
  const h = castIn(S, 'hHome', { x: HX, y: COOK.y, scale: 2.1, facing: 'right', expression: 'sad' });
  rect(-40, oy - 40, W + 80, H + 80, '#1e2a4a', { opacity: 0.38, depth: 540 });
  // Plates: a stack to wash, one in hand, suds
  for (let i = 0; i < 4; i++) ellipse(960, oy + TOP - 6 - i * 11, 62, 12, '#ffffff', { ink: true, depth: 604 });
  for (let k = 0; k < 2; k++) {
    const o = { depth: 604, when: cycle(t0, end, 0.22, 2, k) };
    ellipse(HX + 92, oy + 478 + k * 4, 40, 34, '#ffffff', { ink: true, ...o }); ellipse(HX + 92, oy + 478 + k * 4, 26, 21, '#e6eef5', o);
    circle(HX + 110 - k * 20, oy + 464 + k * 10, 13, '#ffe14d', { ink: true, depth: 605, when: o.when }); circle(HX + 100 - k * 20, oy + 474 + k * 10, 16, '#f2c9a0', { ink: true, depth: 606, when: o.when });
  }
  for (let i = 0; i < 9; i++) circle(HX + 50 + i * 24, oy + TOP - 4 - (i % 3) * 9, 13 + (i % 2) * 5, '#f4fbff', { ink: true, stroke: '#9ac0d8', lw: 1.5, depth: 607 });
  bar(698, oy + TOP - 92, 78, 9, 180, '#8fd0f0', { depth: 603 });
  // Cloud and rain, only over him
  const CY = oy + 190, puffs = [[-112, 10, 46], [-56, -22, 58], [10, -34, 64], [74, -14, 54], [120, 14, 42], [0, 18, 60], [-60, 20, 50], [64, 22, 50]];
  for (let k = 0; k < 4; k++) {
    const dx = [0, 5, 0, -5][k], when = cycle(t0, end, 0.4, 4, k);
    for (const [x, y, r] of puffs) circle(HX + 10 + x + dx, CY + y, r + 3, INK, { depth: 900, when });
    for (const [x, y, r] of puffs) circle(HX + 10 + x + dx, CY + y, r, '#6a7080', { depth: 901, when });
    for (const [x, y, r] of puffs.slice(0, 5)) circle(HX + 4 + x + dx, CY + y - 8, r * 0.66, '#838a9a', { depth: 902, when });
  }
  for (let k = 0; k < 4; k++) for (let i = 0; i < 26; i++) bar(HX - 110 + ((i * 47) % 244), CY + 60 + ((i * 71 + k * 46) % 184), 26, 4, 186, '#9ad0f2', { depth: 890, when: cycle(t0, end, 0.08, 4, k) });
  for (let i = 0; i < 5; i++) poly([[-8, 0], [-12, -9], [-3, -4], [0, -13], [3, -4], [12, -9], [8, 0]].map(([a, b]) => [HX - 80 + i * 44 + a, oy + TOP + 4 + b]), '#9ad0f2', { depth: 891, when: cycle(t0, end, 0.16, 2, i % 2) });
  cut(S, 620, 350, 1.2);
  fadeK('#000000', 1, 0, t0, 0.4, 99000);
  cue('s_rain', t0, 0.4, { loop: true, len: 10 });
  popK('kỳ… cọ… kỳ… cọ…', 1000, 300, 30, '#bcd8f0', [[t0 + 0.4, t0 + 1.6]], { outline: '#1e2a4a', olw: 7 });
  const FA = t0 + 1.7, st = (k, when) => {
    rect(885 - 215 * k, oy + 300 - 80 * k, 430 * k, 160 * k, '#fff3f0', { r: 18 * k, ink: true, stroke: '#d9302a', lw: 8 * k, depth: 5000, when });
    text(885, oy + 300 - 36 * k, 'LẦN ĐẦU TRỔ TÀI:', 42 * k, '#d9302a', { depth: 5001, when }); text(885, oy + 300 + 30 * k, 'FAILED', 74 * k, '#d9302a', { depth: 5001, when });
  };
  [1.9, 1.4, 1.1, 0.95].forEach((k, i) => st(k, [[FA + i * 0.05, FA + (i + 1) * 0.05]])); st(1, [[FA + 0.2, end]]);
  cue('s_fail', FA, 0.8); shake(FA + 0.15, 6);
  A(h, 'shakeHead', { duration: 0.8 }, t0 + 2.6);
  narrateK(['"Vân không chê câu nào.', 'Chính vì không chê câu nào', 'nên Hoàng mới thấy… thua."'], t0 + 3.3, [2.0, 2.0, 2.4]);
  A(h, 'shakeHead', { duration: 0.8 }, t0 + 7.8);
  hold(10.2);
}

// ======================= Hồi 2 — Phục thù =======================
// Rays and a ring around the corner light, to point at a change.
const lightFlash = (t, fill, dur = 1.2) => {
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, z = CAM.z; for (const k of [0, 1]) bar(CAM.x + (1216 + Math.sin(a) * (84 + k * 14) - 640) / z, CAM.y + (92 - Math.cos(a) * (84 + k * 14) - 360) / z, 26 / z, 8 / z, (i / 12) * 360, fill, { ink: true, stroke: INK, lw: 1.5 / z, depth: 94000, when: cycle(t, t + dur, 0.14, 2, k) }); }
};

// Cảnh 6 — Đề xuất bất ngờ (1:12–1:28)
mark('c6');
{
  const S = newSet('chat6'), oy = S.oy, t0 = T;
  nhaHoang.sofaCorner(S);
  const h = castIn(S, 'hHome', { x: 340, y: 536, scale: 2.0, facing: 'right', expression: 'sad' });
  A(h, 'sit', { duration: 20 }, t0);
  const ph = chatPhone(oy);
  musicBed('m_main', 0.16);
  cut(S);
  fadeK('#000000', 1, 0, t0, 0.35, 99000);
  popK('(vài hôm sau)', 400, 262, 30, '#8a7a5a', [[t0 + 0.3, t0 + 1.8]], { olw: 7 });
  ph.type('Cuối tuần đi chơi không Vân?', t0 + 0.5, 1.4, t0 + 2.1);
  ph.bubble('H', ['Cuối tuần đi chơi', 'không Vân?'], 116, t0 + 2.1);
  expr(h, 'neutral', t0 + 2.1);
  ph.typing(t0 + 2.8, t0 + 4.6, 222);
  ph.bubble('V', ['Hay về nhà Hoàng', 'ăn cơm đi?'], 222, t0 + 4.6);
  expr(h, 'surprised', t0 + 5.0); A(h, 'startle', { duration: 0.6 }, t0 + 5.0); cue('s_ting', t0 + 4.6, 0.8);
  hold(6.2);
  // Phone right up to his nose
  const N = newSet('nose6'), ny = N.oy, n0 = T, NE = n0 + 9.9;
  rect(-40, ny - 40, W + 80, H + 80, '#ffe6c4');
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, at = (q) => [430 + Math.sin(q) * 1300, ny + 420 - Math.cos(q) * 1300]; poly([[430, ny + 420], at(a), at(a + 0.2)], '#ffd9a0', { when: [[n0, NE]] }); }
  const c = castIn(N, 'hHome', { idSuffix: 'n', x: 330, y: 900, scale: 4.4, facing: 'right', expression: 'surprised', shadow: false });
  A(c, 'tremble', { duration: 1.6 }, n0 + 0.1);
  poly([[500, ny + 330], [566, ny + 318], [596, ny + 560], [530, ny + 572]], '#2b2d33', { ink: true, lw: 4, stroke: INK, depth: 950 }); poly([[500, ny + 330], [512, ny + 328], [542, ny + 570], [530, ny + 572]], '#9fd8ff', { depth: 951 });
  circle(584, ny + 520, 40, '#f2c9a0', { ink: true, lw: 4, stroke: INK, depth: 952 });
  poly([[500, ny + 340], [420, ny + 400], [430, ny + 520], [530, ny + 566]], '#bfe6ff', { opacity: 0.35, depth: 949 });
  cut(N);
  hold(1.6);
  // The thought
  const w0 = T, tb = [[690, 120, 80], [800, 84, 88], [930, 84, 88], [1020, 130, 76], [1030, 220, 72], [940, 270, 82], [810, 274, 84], [700, 224, 78]], tw = [[w0, NE]];
  for (const [x, y, r] of [[570, 296, 13], [606, 272, 19]]) circle(x, ny + y, r, '#ffffff', { ink: true, depth: 3000, when: tw });
  for (const [x, y, r] of tb) circle(x, ny + y, r + 2.5, INK, { depth: 3000, when: tw });
  for (const [x, y, r] of tb) circle(x, ny + y, r, '#ffffff', { depth: 3001, when: tw });
  rect(690, ny + 90, 340, 200, '#ffffff', { depth: 3001, when: tw });
  text(860, ny + 140, 'Ăn thịt heo hôi xong…', 34, '#3b3b48', { depth: 3002, when: tw });
  // The plate he remembers, still smoking
  ellipse(860, ny + 226, 78, 16, '#ffffff', { ink: true, depth: 3002, when: [[w0, w0 + 1.8]] });
  [[-26, -4], [4, -8], [30, -2]].forEach(([a, b]) => chunk(860 + a, ny + 216 + b, 0.9, { depth: 3003, when: [[w0, w0 + 1.8]] }));
  for (let k = 0; k < 3; k++) for (let n = 0; n < 4; n++) circle(860 + Math.sin(n + k * 2) * 12 - 30, ny + 206 - n * 11 - k * 3, 8 - n, '#a67fd6', { depth: 3004, when: cycle(w0, w0 + 1.8, 0.12, 3, k) });
  [2, 1.4, 0.95].forEach((k, i) => text(860, ny + 222, 'mà vẫn muốn quay lại?!', 38 * k, '#e0302a', { depth: 3005, when: [[w0 + 1.8 + i * 0.05, w0 + 1.85 + i * 0.05]] }));
  text(860, ny + 222, 'mà vẫn muốn quay lại?!', 38, '#e0302a', { depth: 3005, when: [[w0 + 1.95, NE]] });
  cue('s_drum', w0 + 1.8, 0.7);
  popK('(bố mẹ Hoàng vẫn đang ở ngoài Bắc)', 1000, 682, 26, '#8a6a4a', [[w0 + 2.6, NE]], { olw: 7 });
  expr(c, 'scared', w0 + 2.0); expr(c, 'thinking', w0 + 3.2);
  // Red turns to yellow
  const Y = w0 + 4.4;
  light('yellow', Y); lightFlash(Y, '#ffd23f', 2.2); cue('s_ting', Y, 0.9);
  expr(c, 'happy', Y + 0.5); A(c, 'nod', { duration: 2.2 }, Y + 0.7);
  hold(8.2);
}

// Cảnh 7 — Thịt bò (1:28–1:48): the cooking anime
mark('c7');
{
  meat = ['#7a3f28', '#c98a5a'];
  const S = newSet('revenge'), oy = S.oy, t0 = T, PY = oy + TOP - 40;
  kitchen(S, { stove: true });
  const h = castIn(S, 'hChef2', { x: COOK.x, y: COOK.y, scale: 2.1, facing: 'right', expression: 'fierce' });
  const hs = castIn(S, 'hChef2', { idSuffix: 's', x: 575, y: COOK.y, scale: 2.1, facing: 'right', expression: 'fierce', holding: 'spatula', visible: false });
  musicBed('m_epic', 0.24);
  // 7a: fire in his eyes
  const A1 = t0 + 4.4;
  rect(-40, oy - 40, W + 80, H + 80, '#3a0f14', { depth: 530, opacity: 0.75, when: [[t0, t0 + 11.4]] });
  for (let k = 0; k < 2; k++) for (let i = 0; i < 11; i++) flame(60 + i * 118, oy + 620, 2.5 + ((i * 7) % 3) * 0.5, i + k, { depth: 531, when: cycle(t0 + 0.4, t0 + 11.4, 0.1, 2, k), opacity: 0.9 });
  cut(S, COOK.x + 30, 360, 2.3);
  fadeK('#ffffff', 1, 0, t0, 0.3, 99000);
  for (let k = 0; k < 2; k++) for (const [dx, dy] of [[15, -198], [55, -196]]) flame(COOK.x + dx, oy + COOK.y + dy, 0.28, k, { depth: 3000, when: cycle(t0 + 0.6, A1, 0.09, 2, k) });
  A(h, 'tremble', { duration: 1.2 }, t0 + 0.4); A(h, 'crossArms', { duration: 3 }, t0 + 1.4);
  slam('PHỤC THÙ', 640, 585, 150, '#ffe14d', t0 + 1.2, A1, '#8a1410', 24);
  cue('s_drum', t0 + 1.2, 1); shake(t0 + 1.3, 9);
  hold(4.4);
  // 7b: the knife
  const k0 = T;
  const cK = card((x, y) => {
    rect(x - 20, y - 20, W + 40, H + 40, '#5a1418');
    for (let k = 0; k < 2; k++) for (let i = 0; i < 26; i++) rect(x - 20, y + 10 + i * 28, W + 40, 4 + ((i + k) % 3) * 4, '#8a2a24', { when: cycle(k0, k0 + 3, 0.08, 2, (i + k) % 2) });
    // Beef block sliding apart into slices
    const cuts = [0.35, 0.7, 1.05, 1.4];
    for (let i = 0; i < 5; i++) {
      const px = (gap) => x + 330 + i * 130 + gap * (i - 2);
      const slice = (gap, when) => { poly([[px(gap), y + 250], [px(gap) + 124, y + 236], [px(gap) + 130, y + 480], [px(gap) + 4, y + 500]], '#b8323a', { ink: true, lw: 4, stroke: INK, depth: 2, when }); for (const [a, b, r] of [[30, 60, 16], [78, 120, 20], [46, 190, 14]]) ellipse(px(gap) + a, y + 250 + b, r, r * 0.34, '#f2b8b0', { depth: 3, when }); };
      cuts.forEach((d, n) => slice(n * 9, [[n ? k0 + cuts[n - 1] : k0, k0 + d]])); slice(40, [[k0 + 1.4, 9999]]);
    }
    cuts.forEach((d, n) => {
      const sx = x + 455 + n * 130, when = [[k0 + d - 0.06, k0 + d + 0.14]];
      poly([[sx - 60, y + 90], [sx - 40, y + 86], [sx + 30, y + 640], [sx + 16, y + 644]], '#ffffff', { depth: 8, when });
      for (const a of [-50, 0, 50]) sparkle(sx + a, y + 300 + a * 1.6, 26, '#ffe9a0', { depth: 9, when });
      cue('s_pop', k0 + d, 0.5);
    });
    for (const [n, d] of cuts.entries()) text(x + 230 + n * 260, y + 160 + (n % 2) * 440, 'XOẸT!', 64, '#ffe14d', { outline: '#3a0808', olw: 12, depth: 10, when: [[k0 + d, k0 + d + 0.4]] });
  });
  cam(cK.x, cK.y, 1);
  hold(1.9);
  // 7c: the pan explodes into fire
  inSet(S); cut(S, 690, 370, 1.4);
  const f0 = T, FE = f0 + 4.6;
  SHOW(hs, f0 - 0.05); HIDE(h, f0);
  for (let k = 0; k < 2; k++) for (let i = 0; i < 5; i++) flame(PAN.x - 84 + i * 42, PY + 12, 1.5 + (i === 2 ? 1.2 : i % 2 ? 0.7 : 0), i + k, { depth: 605, when: cycle(f0 + 0.3, FE, 0.09, 2, k) });
  for (let i = 0; i < 6; i++) for (let k = 0; k < 8; k++) { const u = k / 8, q = (u + i * 0.17) % 1; chunk(PAN.x - 70 + i * 28, PY - Math.sin(q * Math.PI) * (120 + (i % 3) * 40), 1.0, { depth: 612, when: cycle(f0 + 0.3, FE, 0.08, 8, k) }, q * 360); }
  for (let k = 0; k < 3; k++) for (let i = 0; i < 14; i++) circle(PAN.x - 150 + ((i * 61) % 310), PY - ((i * 47 + k * 40) % 300), 4 + (i % 3), '#ffe14d', { depth: 640, when: cycle(f0 + 0.3, FE, 0.09, 3, k) });
  for (let k = 0; k < 2; k++) for (let i = 0; i < 22; i++) { const a = (i / 22) * Math.PI * 2, at = (r, q) => [PAN.x + Math.sin(q) * r, PY - 60 - Math.cos(q) * r]; poly([at(360, a), at(1100, a + 0.05), at(1100, a - 0.05)], '#ffd9a0', { opacity: 0.5, depth: 532, when: cycle(f0 + 0.3, FE, 0.1, 2, (i + k) % 2) }); }
  slam('PHỪNG!!!', 330, 150, 92, '#ffb02e', f0 + 0.3, f0 + 1.6, '#5a0f0a', 16);
  A(hs, 'gesture', { duration: 4.2 }, f0 + 0.3);
  for (let n = 0; n < 10; n++) A(hs, 'move', { to: { x: n % 2 ? 572 : 596 }, duration: 0.2, easing: 'easeInOut' }, f0 + 0.4 + n * 0.4);
  shake(f0 + 0.35, 10); cue('s_whoosh', f0 + 0.3, 0.8); cue('s_sizzle', f0 + 0.4, 0.5, { loop: true, len: 4 });
  hold(4.5);
  // 7d: slow motion
  const s0 = T, SD = 4.4;
  const steak = (cx, cy, s, u, o) => {
    // One turn about its long axis: the face narrows to the edge and opens again
    const c0 = Math.cos(u * Math.PI * 2), k = Math.max(0.16, Math.abs(c0)), P = (pts, dy = 0) => pts.map(([a, b]) => [cx + a * s, cy + (b * k + dy) * s]);
    const ol = [[-150, -10], [-110, -70], [-20, -86], [70, -74], [140, -40], [150, 20], [100, 66], [10, 82], [-90, 70], [-140, 36]];
    poly(P(ol, 26), '#6a2f1e', { ink: true, lw: 4, stroke: INK, ...o }); poly(P(ol), c0 > 0 ? '#9a4a2c' : '#c4654a', { ink: true, lw: 4, stroke: INK, ...o });
    for (const a of [-80, -20, 40, 100]) poly(P([[a - 10, -50], [a + 4, -52], [a - 14, 50], [a - 28, 52]]), '#5a2416', o);
    poly(P([[-120, -30], [-80, -58], [-60, -50], [-104, -20]]), '#f2c9a0', { ...o, opacity: 0.7 });
  };
  const cS = card((x, y) => {
    rect(x - 20, y - 20, W + 40, H + 40, '#2a1230');
    for (const [r, op] of [[520, 0.16], [400, 0.2], [280, 0.26], [170, 0.35]]) circle(x + 640, y + 330, r, '#ff9a3a', { opacity: op });
    for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2, at = (q) => [x + 640 + Math.sin(q) * 735, y + 330 - Math.cos(q) * 735]; poly([[x + 640, y + 330], at(a), at(a + 0.12)], '#ffe0a0', { opacity: 0.25 }); }
    const NF = 66;
    for (let n = 0; n < NF; n++) { const u = n / (NF - 1), up = Math.sin(u * Math.PI); steak(x + 560 + u * 160, y + 560 - up * 320, 1.0, u * 1.5, { depth: 5, when: [[s0 + (n * SD) / NF, s0 + ((n + 1) * SD) / NF]] }); }
    // Oil drops hang in the air
    for (let i = 0; i < 16; i++) for (let k = 0; k < 11; k++) { const px = x + 250 + ((i * 137) % 800), py = y + 620 - ((i * 83) % 300) - k * 9; ellipse(px, py, 8 + (i % 3) * 2, 11 + (i % 3) * 3, '#ffd23f', { ink: true, stroke: '#a8701a', lw: 1.5, depth: 6, when: [[s0 + k * 0.4, s0 + (k + 1) * 0.4]] }); }
    // Pan edge and its fire below
    for (let k = 0; k < 2; k++) for (let i = 0; i < 7; i++) flame(x + 370 + i * 90, y + 690, 1.1, i + k, { depth: 3, when: cycle(s0, s0 + 5, 0.22, 2, k) });
    ellipse(x + 640, y + 716, 430, 44, '#23262e', { ink: true, lw: 4, stroke: INK, depth: 8 });
    text(x + 210, y + 90, 'S L O W   M O T I O N', 30, '#ffe9c0', { depth: 9 });
    rect(x, y, W, 46, '#000000', { depth: 10 }); rect(x, y + 674, W, 60, '#000000', { depth: 10 });
  });
  cam(cS.x, cS.y, 1); cam(cS.x, cS.y, 1.08, SD - 0.1, 'linear', s0 + 0.04);
  cue('s_whoosh', s0, 0.6); cue('s_dream', s0 + 0.2, 0.5);
  hold(SD);
  // 7e: served
  const p0 = T, PD = 4.8;
  const cP = card((x, y) => {
    rect(x - 20, y - 20, W + 40, H + 40, '#fff1c9');
    for (let k = 0; k < 8; k++) for (let i = 0; i < 12; i++) { const a = ((i + k / 8) / 12) * Math.PI * 2, at = (q) => [x + 640 + Math.sin(q) * 735, y + 380 - Math.cos(q) * 735]; poly([[x + 640, y + 380], at(a), at(a + 0.26)], '#ffd86a', { when: cycle(p0, p0 + PD, 0.1, 8, k) }); }
    rect(x - 20, y + 520, W + 40, 220, '#c98f5e', { ink: true }); rect(x - 20, y + 530, W + 40, 8, '#dcae7e');
    // The plate comes down and lands
    const plate = (dy, when) => {
      const o = { depth: 5, when }, cy = y + 520 + dy;
      ellipse(x + 640, cy + 14, 330, 62, '#e6ddd0', { ink: true, lw: 4, stroke: INK, ...o }); ellipse(x + 640, cy, 330, 60, '#ffffff', { ink: true, lw: 4, stroke: INK, ...o }); ellipse(x + 640, cy - 2, 260, 44, '#f4ede2', o);
      for (const [a, b] of [[-190, -10], [-160, 14], [190, -12], [170, 12]]) { ellipse(x + 640 + a, cy + b - 6, 34, 18, '#6fb35f', { ink: true, ...o }); ellipse(x + 640 + a + 12, cy + b - 14, 22, 13, '#8fcf7a', { ink: true, stroke: INK, lw: 1.5, ...o }); }
      [[-100, -24], [-30, -34], [44, -32], [108, -22], [-66, -4], [10, -8], [78, -2], [-20, -62], [40, -58]].forEach(([a, b]) => chunk(x + 640 + a, cy + b, 2.5, o));
      for (const [a, b] of [[-124, -36], [-40, -74], [56, -70], [118, -34]]) { ellipse(x + 640 + a, cy + b, 12, 5, '#fff0d0', o); }
      for (const [a, b] of [[-60, -20], [20, -24], [70, -44], [-10, -76]]) rect(x + 640 + a, cy + b, 16, 6, '#4a9a52', { r: 3, ...o });
    };
    [-420, -300, -170, -60, 12, -6].forEach((dy, n) => plate(dy, [[p0 + n * 0.06, p0 + (n + 1) * 0.06]])); plate(0, [[p0 + 0.36, 9999]]);
    for (let i = 0; i < 14; i++) sparkle(x + 250 + ((i * 197) % 790), y + 150 + ((i * 89) % 330), 18 + (i % 4) * 9, i % 3 ? '#ffffff' : '#ffe14d', { ink: true, depth: 8, when: cycle(p0 + 0.4, p0 + PD, 0.18, 3, i % 3) });
    for (let k = 0; k < 4; k++) for (const sx of [520, 640, 760]) for (let n = 0; n < 4; n++) circle(x + sx + Math.sin(n + k / 4 + sx) * 16, y + 400 - n * 46 - k * 11, 16 + n * 4, '#ffffff', { opacity: 0.55 - n * 0.1, depth: 7, when: cycle(p0 + 0.4, p0 + PD, 0.13, 4, k) });
    springIn(p0 + 0.6, p0 + PD, (k, when) => text(x + 600, y + 110, 'BÒ XÀO PHỤC THÙ', 78 * k, '#c0301f', { depth: 12, outline: '#ffffff', olw: 14, when }));
    springIn(p0 + 1.2, p0 + PD, (k, when) => { for (let i = 0; i < 5; i++) sparkle(x + 480 + i * 60, y + 180, 26 * k, '#ffb02e', { ink: true, depth: 12, when }); });
  });
  cam(cP.x, cP.y, 1);
  cue('s_drum', p0 + 0.3, 1); cue('s_ting', p0 + 0.6, 0.9); shake(p0 + 0.32, 8);
  hold(PD);
}

// Cảnh 8 — Vân ăn (1:48–2:00)
mark('c8');
{
  const S = newSet('dinner2'), oy = S.oy, t0 = T;
  dining(S);
  const h = castIn(S, 'hHome2', { x: DIN.h, y: DIN.y, scale: 2.0, facing: 'right', expression: 'scared' });
  const o = { x: DIN.v, y: DIN.y, scale: 1.75, facing: 'left', expression: 'neutral' };
  const v = castIn(S, 'vDin2', { idSuffix: 'p', ...o, holding: 'barechopsticks' });
  const vm = castIn(S, 'vDin2', { idSuffix: 'q', ...o, holding: 'meat', visible: false });
  for (const c of [h, v, vm]) A(c, 'sit', { duration: 16 }, t0);
  const bite = (a) => {
    for (let n = 0; n < 8; n++) { const u = n / 7; chunk(640 + u * 136, oy + DIN.top - 14 - Math.sin(u * 2.2) * 40, 0.9, { depth: 700, when: [[a + n * 0.05, a + (n + 1) * 0.05]] }); }
    SHOW(vm, a + 0.38); HIDE(v, a + 0.43); SHOW(v, a + 0.95); HIDE(vm, a + 1.0);
    A(vm, 'eat', { duration: 0.8 }, a + 0.4); A(v, 'eat', { duration: 0.7 }, a + 0.5);
  };
  musicBed('m_main', 0.16);
  cut(S, 640, 370, 1.15);
  fadeK('#ffffff', 1, 0, t0, 0.3, 99000);
  A(h, 'tremble', { duration: 2 }, t0 + 0.2);
  bite(t0 + 0.5);
  hold(1.8);
  // Her eyes light up
  cut(S, DIN.v - 30, 385, 2.5);
  const b0 = T;
  for (const c of [v, vm]) expr(c, 'surprised', b0 + 0.8);
  A(v, 'startle', { duration: 0.5 }, b0 + 0.8);
  for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2, at = (r, q) => [DIN.v - 20 + Math.sin(q) * r, oy + 385 - Math.cos(q) * r]; poly([at(110, a), at(420, a + 0.06), at(420, a - 0.06)], '#fff3a8', { opacity: 0.75, depth: 539, when: cycle(b0 + 0.8, b0 + 2.8, 0.12, 2, i % 2) }); }
  // Stars in both lenses
  for (const dx of [-12, -45]) springIn(b0 + 0.85, b0 + 2.8, (k, when) => sparkle(DIN.v + dx, oy + DIN.y - 160, 12 * k, '#ffd23f', { ink: true, stroke: INK, lw: 1, depth: 3000, when }));
  for (let i = 0; i < 7; i++) sparkle(DIN.v - 170 + i * 52, oy + 280 + (i % 3) * 20, 12, '#ffe14d', { ink: true, stroke: INK, lw: 1.2, depth: 3000, when: cycle(b0 + 0.9, b0 + 2.8, 0.16, 2, i % 2) });
  popK('!!!', 300, 220, 90, '#ff9a2a', [[b0 + 0.8, b0 + 2.0]], { olw: 12 }); cue('s_ting', b0 + 0.8, 1);
  hold(2.8);
  // Second, third
  cut(S, 690, 380, 1.5);
  const m0 = T;
  for (const c of [v, vm]) expr(c, 'happy', m0);
  expr(h, 'surprised', m0);
  bite(m0 + 0.2); bite(m0 + 1.4);
  popK('miếng thứ hai', 900, 150, 40, '#d9708f', [[m0 + 0.3, m0 + 1.3]], { olw: 9 }); popK('miếng thứ ba!', 900, 150, 48, '#d9708f', [[m0 + 1.5, m0 + 2.6]], { olw: 9 });
  hold(2.6);
  // Under the table
  const y0 = T;
  const c = card((x, y) => {
    rect(x - 20, y - 20, W + 40, H + 40, '#e6c9a4'); rect(x - 20, y + 470, W + 40, 280, '#b98a5e');
    rect(x + 150, y - 20, 1150, 150, '#9a6438', { ink: true, lw: 4, stroke: INK, depth: 20 }); rect(x + 150, y + 96, 1150, 14, '#7a4a28', { depth: 21 });
    rect(x + 950, y + 130, 70, 620, '#8a5a36', { ink: true, lw: 4, stroke: INK, depth: 19 });
    // His body from the chest down
    poly([[x + 210, y + 100], [x + 190, y + 480], [x + 230, y + 560], [x + 500, y + 560], [x + 540, y + 480], [x + 520, y + 100]], '#e8a05a', { ink: true, lw: 5, stroke: INK, depth: 5 });
    poly([[x + 196, y + 500], [x + 230, y + 560], [x + 500, y + 560], [x + 536, y + 500]], '#3f6296', { ink: true, lw: 5, stroke: INK, depth: 6 });
    poly([[x + 210, y + 110], [x + 194, y + 490], [x + 250, y + 490], [x + 262, y + 110]], '#cf8a48', { depth: 6 });
    for (let k = 0; k < 2; k++) {
      const when = cycle(y0 + 0.5, y0 + 3, 0.07, 2, k), fx = x + 620 + k * 8, fy = y + 350 - k * 8;
      circle(fx, fy, 84, '#f2c9a0', { ink: true, lw: 5, stroke: INK, depth: 30, when });
      for (let i = 0; i < 4; i++) rect(fx - 62 + i * 30, fy - 54, 28, 56, '#f2c9a0', { r: 13, ink: true, lw: 3.5, stroke: INK, depth: 31, when });
      rect(fx - 30, fy + 6, 76, 30, '#f2c9a0', { r: 14, ink: true, lw: 3.5, stroke: INK, depth: 32, when });
      if (k) for (let i = 0; i < 9; i++) bar(fx + Math.sin(-1.6 + i * 0.4) * 110, fy - Math.cos(-1.6 + i * 0.4) * 110, 40, 8, ((-1.6 + i * 0.4) * 180) / Math.PI, '#e0302a', { depth: 29, when });
    }
    circle(x + 600, y + 300, 70, '#f2c9a0', { ink: true, lw: 5, stroke: INK, depth: 30, when: [[y0, y0 + 0.5]] });
    [2, 1.3, 0.95].forEach((k, i) => text(x + 900, y + 300, 'YES!', 120 * k, '#ffe14d', { outline: '#c0301f', olw: 18, depth: 40, when: [[y0 + 0.5 + i * 0.05, y0 + 0.55 + i * 0.05]] }));
    text(x + 900, y + 300, 'YES!', 120, '#ffe14d', { outline: '#c0301f', olw: 18, depth: 40, when: [[y0 + 0.65, 9999]] });
  });
  cam(c.x, c.y, 1);
  cue('s_drum', y0 + 0.5, 0.7);
  hold(2.0);
  // Verdict
  inSet(S); cut(S, 640, 370, 1.15);
  const z0 = T, ZE = z0 + 2.8;
  expr(h, 'happy', z0); A(h, 'nod', { duration: 1.2 }, z0 + 0.3); A(v, 'nod', { duration: 1.2 }, z0 + 0.5);
  [1.9, 1.3, 0.95].forEach((k, i) => { const when = [[z0 + 0.3 + i * 0.06, z0 + 0.36 + i * 0.06]]; screenK(600 - 330 * k, 200 - 80 * k, 660 * k, 160 * k, '#f1fff4', when, { r: 18 * k, ink: true, depth: 79990 }); popK('THÀNH CÔNG', 600, 200 + 30 * k, 74 * k, '#2fa860', when, { olw: 0.1 }); });
  { const when = [[z0 + 0.48, ZE]]; screenK(270, 120, 660, 160, '#2fa860', when, { r: 18, ink: true, depth: 79990 }); screenK(278, 128, 644, 144, '#f1fff4', when, { r: 12, depth: 79990 }); popK('PHỤC THÙ:', 600, 162, 42, '#2fa860', when, { olw: 0.1 }); popK('THÀNH CÔNG', 600, 228, 74, '#2fa860', when, { olw: 0.1 }); }
  cue('s_drum', z0 + 0.3, 0.9); shake(z0 + 0.45, 6);
  for (let i = 0; i < 40; i++) for (let k = 0; k < 10; k++) screenK(60 + ((i * 97) % 1160), -60 + ((i * 53) % 260) + k * 62, 12, 18, ['#ffd23f', '#f28fb1', '#4fa3d1', '#5aa64a'][i % 4], [[z0 + 0.4 + k * 0.24, z0 + 0.4 + (k + 1) * 0.24]], { depth: 78000, r: 3 });
  hold(2.8);
}

// Cảnh 9 — Cái ôm (2:00–2:20)
mark('c9');
{
  const S = newSet('hug9'), oy = S.oy, t0 = T, end = t0 + 20;
  for (let i = 0; i < 12; i++) rect(-40, oy - 40 + i * 48, W + 80, 49, mix('#1b2048', '#5a4f8a', i / 11));
  for (let i = 0; i < 34; i++) circle(rnd(i) * 1280, oy + 10 + rnd(i + 60) * 200, 2, '#fff4c2');
  circle(250, oy + 100, 34, '#fff4c2');
  rect(-40, oy + 540, W + 80, 220, '#454862'); rect(-40, oy + 520, W + 80, 22, '#6a6d86');
  // The street slides by: houses, warm lamps, lane marks
  for (let k = 0; k < 4; k++) {
    const when = cycle(t0, end, 0.1, 4, k);
    for (let x = -320 - k * 30; x < 1400; x += 120) { rect(x, oy + 350, 110, 170, '#2c3060', { when }); rect(x + 18, oy + 376, 24, 28, '#ffe2a0', { opacity: 0.75, when }); rect(x + 66, oy + 430, 24, 28, '#565c90', { when }); }
    for (let x = -420 - k * 105; x < 1500; x += 420) { rect(x + 200, oy + 220, 8, 310, '#161a36', { when }); rect(x + 170, oy + 216, 40, 9, '#161a36', { r: 4, when }); circle(x + 180, oy + 230, 30, '#ffe27a', { opacity: 0.25, when }); circle(x + 180, oy + 230, 12, '#ffe27a', { when }); poly([[x + 170, oy + 236], [x + 192, oy + 236], [x + 300, oy + 620], [x + 60, oy + 620]], '#ffd98a', { opacity: 0.2, when }); }
    for (let x = -200 - k * 40; x < 1400; x += 160) rect(x, oy + 650, 70, 8, '#d9dbe6', { when });
    // Breeze
    for (let i = 0; i < 6; i++) rect(1200 - ((i * 233 + k * 60) % 1200), oy + 260 + ((i * 71) % 220), 90, 3, '#ffffff', { opacity: 0.25, r: 2, when });
  }
  const HX = 490, VX = 408;
  const h = castIn(S, 'hRide', { x: HX, y: 600, scale: 1.5, facing: 'right', expression: 'happy' });
  const v = castIn(S, 'vDin2', { x: VX, y: 597, scale: 1.2, facing: 'right', expression: 'neutral', depthShift: 8 });
  for (const c of [h, v]) A(c, 'sit', { duration: 24 }, t0);
  poly([[622, oy + 528], [1150, oy + 600], [1150, oy + 690], [622, oy + 552]], '#fff4b8', { opacity: 0.3, depth: 560 });
  // Bike and helmets; during the wobble they jump between offsets together with the riders
  const HUG = t0 + 4.2, W0 = t0 + 8.0, WE = t0 + 11.4, OFF = [[0, 0], [5, -5], [0, 0], [-6, -2]], STEP = 0.1;
  OFF.forEach(([dx, dy], k) => {
    const wob = cycle(W0, WE, STEP, 4, k), when = k === 0 ? [[0, W0], ...wob, [WE, 9999]] : wob;
    scooter(HX - 10 + dx, oy + 600 + dy, 1.35, { depth: 606, color: '#d9413a', when });
    helmet(VX + 4 + dx, oy + 480 + dy, 1.15, '#ff9fbf', { depth: 605.5, when }); helmet(HX + 6 + dx, oy + 452 + dy, 1.42, '#4a7bd0', { depth: 602, when });
  });
  for (let n = 0; W0 + n * STEP < WE; n++) { const [dx, dy] = OFF[n % 4]; for (const [c, x, y] of [[h, HX, 600], [v, VX, 597]]) A(c, 'move', { to: { x: x + dx, y: oy + y + dy }, duration: 0.01, easing: 'linear' }, W0 + n * STEP); }
  for (const [c, x, y] of [[h, HX, 600], [v, VX, 597]]) A(c, 'move', { to: { x, y: oy + y }, duration: 0.01, easing: 'linear' }, WE);
  A(v, 'hug', { duration: 24 }, HUG);
  // 9a: the road home
  cut(S, 560, 400, 1.15);
  fadeK('#000000', 1, 0, t0, 0.5, 99000);
  musicBed('m_love', 0.22); sfx('s_scooter', 0, 0.25, { loop: true, len: 20 });
  expr(v, 'thinking', t0 + 2.2);
  hold(3.6);
  // 9b: slowly, two hands
  cut(S, 470, 520, 2.5);
  expr(v, 'happy', HUG + 1.2);
  musicBed('m_love', 0.3, HUG);
  for (let k = 0; k < 2; k++) popK('từ từ…', 250, 190 - k * 8, 36, '#ffd3e2', cycle(HUG + 0.2, HUG + 2.2, 0.4, 2, k), { outline: '#4a2a5a', olw: 8 });
  springIn(HUG + 2.4, T + 4.4, (k, when) => heart(HX - 46, oy + 408, 13 * k, '#ff6a8a', { depth: 900, when, stroke: INK, lw: 1.5 }));
  hold(4.4);
  // 9c: stiff as a board
  cut(S, 500, 500, 2.3);
  const c0 = T;
  expr(h, 'surprised', c0);
  popK('!!!', 860, 130, 100, '#ffe14d', [[c0 + 0.1, c0 + 1.2]], { outline: '#4a2a1a', olw: 14 });
  popK('cứng đơ', 900, 220, 44, '#ffffff', [[c0 + 0.5, c0 + 2.0]], { outline: '#4a2a5a', olw: 10 });
  cue('s_drum', c0, 0.8);
  hold(2.0);
  cut(S, 560, 420, 1.3);
  const w0 = T;
  for (let k = 0; k < 2; k++) popK('lảo đảo… lảo đảo…', 860, 300 + k * 10, 38, '#ffe9c0', cycle(w0 + 0.1, WE, 0.2, 2, k), { outline: '#4a2a5a', olw: 9 });
  // Hearts leave his head in one long line behind the bike
  const HE = end;
  for (let n = 0; n < 11; n++) for (let k = 0; k < 6; k++) {
    const q = n + k / 6, x = HX - 30 - q * 62, y = oy + 410 - 26 * Math.sin(q * 0.9) - q * 7;
    heart(x, y, 10 + Math.min(q, 5) * 1.8, n % 2 ? '#ff6a8a' : '#ff9ab4', { depth: 900, stroke: INK, lw: 1.5, when: cycle(w0 + 0.2, HE, 0.08, 6, k).filter(([a]) => a >= w0 + 0.2 + n * 0.48 - 0.01) });
  }
  expr(h, 'scared', w0 + 0.2); expr(h, 'surprised', w0 + 1.4);
  hold(2.6);
  // 9d: the light ahead
  cut(S, 640, 380, 1.1);
  const g0 = T, G = g0 + 2.6, LX = (t) => { const u = Math.min(1, (t - g0) / 2.4), e = 1 - (1 - u) ** 2; return 1500 - 560 * e - Math.max(0, t - G - 1.2) * 60; };
  const NF = Math.round((end - g0) * 15);
  for (let n = 0; n < NF; n++) {
    const t = g0 + n / 15, x = LX(t), when = [[t, t + 1 / 15]], d = { depth: 540, when };
    const on = t >= G ? 2 : 0;
    rect(x - 8, oy + 180, 16, 370, '#2a2f45', { ink: true, ...d }); rect(x - 26, oy + 536, 52, 14, '#2a2f45', { r: 4, ink: true, ...d });
    rect(x - 46, oy + 60, 92, 236, '#3a4250', { r: 24, ink: true, lw: 3, stroke: INK, ...d });
    ['#ff4a44', '#ffd23f', '#4fe07a'].forEach((f, i) => { const cy = oy + 104 + i * 74; if (i === on) circle(x, cy, 62, f, { opacity: 0.3, ...d }); circle(x, cy, 30, i === on ? f : tint(f, 0.72), { ink: true, ...d }); if (i === on) circle(x - 9, cy - 9, 8, '#ffffff', { opacity: 0.8, ...d }); });
  }
  light('green', G); cue('s_bulb', G, 0.9); cue('s_ting', G + 0.1, 1);
  // Everything goes green for a moment
  for (let i = 0; i < 10; i++) screenK(-20, -20, W + 40, H + 40, '#4fe07a', [[G + i * 0.06, G + (i + 1) * 0.06]], { depth: 70000, opacity: r2(0.4 - i * 0.04) });
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; for (const k of [0, 1]) bar(940 + Math.sin(a) * (90 + k * 16), oy + 252 - Math.cos(a) * (90 + k * 16), 44, 9, (i / 16) * 360, '#b8ffc8', { depth: 538, when: cycle(G, G + 1.2, 0.14, 2, k) }); }
  slam('TING!', 1010, 330, 64, '#7dff9a', G + 0.1, G + 1.2, '#1a4a2a', 12);
  lightFlash(G, '#4fe07a', 2.4);
  expr(h, 'happy', G + 0.6); A(h, 'nod', { duration: 1.5 }, G + 1.4);
  narrateK(['"Hoàng tin chắc: đèn đã xanh."'], G + 1.6, [2.8]);
  fadeK('#000000', 0, 1, end - 0.5, 0.5, 99500);
  hold(end - g0);
}

// ======================= Hồi 3 — Xe buýt 2 tầng =======================

// ---------- landmarks; (x, y) is the middle of the base, s the scale ----------



// Cảnh 10 — "Tại đau lưng" (2:20–2:35)
mark('c10');
{
  const S = newSet('ride10'), oy = S.oy, t0 = T, dur = 15;
  sky(S, '#8fd0f5', '#ffe2b0');
  circle(1060, oy + 150, 60, '#fff1b0'); cloud(300, oy + 110, 1.1, '#ffffff'); cloud(760, oy + 80, 0.8, '#ffffff');
  rect(-60, oy + 540, W + 120, 240, '#8f97a3'); rect(-60, oy + 516, W + 120, 28, '#d9d2c4');
  group(scroll(t0, dur, -2600), () => { for (let i = 0; i < 24; i++) { const x = -60 + i * 170, hh = 180 + rnd(i) * 120; rect(x, oy + 516 - hh, 150, hh, ['#f6d58a', '#f7b9c9', '#a8d8c8', '#f2c4a0'][i % 4], { ink: true }); for (let r = 0; r < 3; r++) for (const c of [22, 88]) rect(x + c, oy + 534 - hh + r * 54, 38, 34, '#ffffff', { r: 4, ink: true, stroke: INK, lw: 1.4 }); rect(x + 10, oy + 470, 130, 14, '#e0645a', { r: 4, ink: true }); } });
  group(scroll(t0, dur, -5200), () => { for (let i = 0; i < 18; i++) tree(80 + i * 370, oy + 536, 1.0, '#79bf6a'); });
  group(scroll(t0, dur, -7200), () => { for (let i = 0; i < 54; i++) rect(i * 160, oy + 650, 76, 9, '#ffffff'); });
  const [h, v] = scooterRide(S, 'a', ['hBus', 'vBus']);
  musicBed('m_main', 0.16); sfx('s_scooter', 0, 0.22, { loop: true, len: 14.6 });
  cut(S, 560, 400, 1.15);
  fadeK('#000000', 1, 0, t0, 0.4, 99000);
  pill('Tuần sau', 300, 90, 200, 34, '#e0702a', t0 + 0.3, t0 + 3.4);
  const HUG = t0 + 1.6;
  A(v, 'hug', { duration: 24 }, HUG);
  expr(h, 'surprised', HUG + 1.4);
  popK('lại ôm!', 760, 300, 44, '#e0304a', [[HUG + 1.2, t0 + 3.6]], { olw: 10 }); cue('s_pop', HUG + 1.2, 0.5);
  hold(3.6);
  // Deadpan
  cut(S, 470, 470, 1.9);
  say(v, 'Tại Vân đau lưng.', 2.4, { at: T + 0.3 });
  hold(3.2);
  expr(h, 'neutral', T);
  say(h, 'Ừ, đau lưng thì phải dựa.', 2.6, { at: T + 0.3 });
  A(h, 'nod', { duration: 2.0 }, T + 0.6);
  hold(3.4);
  // Inside: fireworks
  cut(S, 620, 400, 1.2);
  const f0 = T, FE = f0 + 4.8, tw = [[f0, FE]];
  const tb = [[720, 190, 84], [810, 130, 92], [930, 110, 96], [1040, 160, 88], [1060, 260, 80], [960, 310, 88], [830, 310, 88], [730, 270, 78]].map(([x, y, q]) => [x - 80, y + 20, q]);
  for (const [x, y, r] of [[530, 412, 10], [556, 384, 14], [580, 350, 20]]) circle(x, oy + y, r, '#ffffff', { ink: true, depth: 3000, when: tw });
  for (const [x, y, r] of tb) circle(x, oy + y, r + 2.5, INK, { depth: 3000, when: tw });
  for (const [x, y, r] of tb) circle(x, oy + y, r, '#1e2450', { depth: 3001, when: tw });
  rect(640, oy + 170, 340, 190, '#1e2450', { depth: 3001, when: tw });
  [[790, 190, '#ff6a8a'], [960, 160, '#ffe14d'], [1040, 260, '#7dff9a'], [860, 290, '#6ac8ff'], [740, 270, '#ff9a3a'], [920, 250, '#d99aff']].forEach(([x, y, f], i) => {
    for (let k = 0; k < 6; k++) { const when = cycle(f0 + 0.1 + (i % 3) * 0.17, FE, 0.1, 6, k); if (k === 5) continue; for (let a = 0; a < 12; a++) { const q = (a / 12) * Math.PI * 2, r = 12 + k * 12; circle(x - 80 + Math.sin(q) * r, oy + y + 20 - Math.cos(q) * r, 8 - k * 0.8, a % 2 ? f : '#ffffff', { depth: 3002, when }); } }
  });
  for (let k = 0; k < 2; k++) popK('BÙM! CHÍU! BÙM!', 800, 325 + k * 8, 34, '#ffe9a0', cycle(f0 + 0.3, FE, 0.25, 2, k), { outline: '#4a1a4a', olw: 8 });
  cue('s_firework', f0, 0.7);
  popK('(đau lưng thật hay không thì không ai biết)', 900, 682, 26, '#ffffff', [[f0 + 1.2, FE]], { outline: '#4a4a5a', olw: 7 });
  A(h, 'nod', { duration: 1.4 }, f0 + 0.6);
  hold(4.8);
}

// Cảnh 11 — Xe buýt 2 tầng qua cầu Ba Son (2:35–3:10)
mark('c11');
// 11a: Nguyễn Huệ at dusk
{
  const S = newSet('nguyenHue'), oy = S.oy, t0 = T, D = 620, bx = 800, by = 656, bs = 0.95;
  sky(S, '#6a4a9a', '#ffb06a', 480);
  for (const [x, y, w] of [[120, 120, 260], [560, 70, 320], [900, 170, 240]]) rect(x, oy + y, w, 16, '#ff9a8a', { r: 8, opacity: 0.5 });
  circle(560, oy + 440, 70, '#ffe08a');
  for (const [x, w, hh, f] of [[-60, 90, 300, '#b88a9a'], [430, 70, 180, '#c99a8a'], [500, 84, 240, '#b88a9a'], [1090, 120, 320, '#a87a9a'], [1200, 120, 260, '#b88a9a'], [700, 90, 200, '#c99a8a'], [590, 100, 160, '#b88a9a']]) { rect(x, oy + 480 - hh, w, hh, f, { ink: true, stroke: '#6a4a6a', lw: 1.4 }); for (let r = 0; r < hh / 34 - 1; r++) for (let c = 0; c < w / 28 - 1; c++) rect(x + 10 + c * 28, oy + 490 - hh + r * 34, 14, 18, (r + c) % 3 ? '#8a6a8a' : '#ffe0a0'); }
  bitexco(980, oy + 480, 0.72, false); cityHall(230, oy + 480, 0.92, true);
  // Promenade with its stone strips and flower beds
  rect(-60, oy + 478, W + 120, 300, '#d9b8a8'); for (let i = 0; i < 9; i++) poly([[300 + (i - 4) * 46, oy + 480], [312 + (i - 4) * 46, oy + 480], [312 + (i - 4) * 260, oy + 760], [270 + (i - 4) * 260, oy + 760]], '#c9a494');
  rect(-60, oy + 640, W + 120, 140, '#7a7488'); rect(-60, oy + 634, W + 120, 8, '#e8dcd0');
  for (const x of [40, 420]) { rect(x, oy + 560, 110, 26, '#a87a5a', { r: 6, ink: true }); for (let i = 0; i < 8; i++) circle(x + 10 + i * 13, oy + 556 - (i % 2) * 8, 10, ['#ff9ab4', '#ffe14d', '#ff6a5a'][i % 3], inkO); }
  // Strollers
  for (let i = 0; i < 9; i++) { const right = i % 2, x = right ? -40 + i * 60 : 150 + i * 62, y = oy + 520 + (i % 3) * 16, k = 0.8 + (i % 3) * 0.14, f = ['#4fa3d1', '#f28fb1', '#5aa64a', '#f2994a', '#9b6bd6'][i % 5]; group({ drift: { at: r2(t0), for: 6, dx: right ? 190 : -170, dy: 0, easing: 'linear' } }, () => { rect(x - 13 * k, y - 34 * k, 26 * k, 36 * k, f, { r: 9, ...inkO }); circle(x, y - 48 * k, 16 * k, '#f2c9a0', inkO); ellipse(x, y - 57 * k, 16 * k, 8 * k, ['#2b1e19', '#5a3a2a'][i % 2], inkO); }); }
  bus(bx, oy + by, bs, 1, D, { stairs: true });
  // Bus-stop sign
  rect(400, oy + 520, 8, 140, '#5a6270', { ...inkO, depth: 400 }); rect(340, oy + 470, 130, 64, '#2f6db5', { r: 8, ink: true, depth: 400 }); text(405, oy + 490, 'XE BUÝT', 20, '#ffffff', { depth: 401 }); text(405, oy + 514, '2 TẦNG', 24, '#ffe14d', { depth: 401 });
  const dy = oy + deckY(by, bs);
  const v = castIn(S, 'vBus', { x: 190, y: 668, scale: 0.95, facing: 'right', expression: 'happy' });
  const h = castIn(S, 'hBus', { x: 90, y: 668, scale: 1.1, facing: 'right', expression: 'happy' });
  for (const [c, d, end] of [[v, 0, 1045], [h, 0.35, 955]]) {
    A(c, 'run', { to: { x: 520, y: oy + 668 }, duration: 1.2 }, t0 + 0.2 + d); A(c, 'move', { to: { x: 594, y: dy }, duration: 0.8, easing: 'linear' }, t0 + 1.4 + d);
    A(c, 'run', { to: { x: end, y: dy }, duration: 1.0 }, t0 + 2.2 + d); A(c, 'cheer', { duration: 1.2 }, t0 + 3.5 + d / 2);
  }
  popK('hàng ghế đầu!', 985, 235, 34, '#ffffff', [[t0 + 3.6, t0 + 5]], { outline: '#a8221c', olw: 9 });
  cut(S);
  pill('18:00 · phố đi bộ Nguyễn Huệ', 320, 60, 480, 30, '#8a3a5a', t0 + 0.3, t0 + 3.2);
  fadeK('#000000', 1, 0, t0, 0.35, 99000);
  musicBed('m_love', 0.2); sfx('s_crowd', 0, 0.3, { loop: true, len: 5 });
  hold(5);
}
// 11b: the centre, lights coming on
{
  const S = newSet('centre'), oy = S.oy, t0 = T, dur = 6, g = oy + 600;
  sky(S, '#3a3478', '#c07a9a', 600); stars(S, 14, 140);
  // The far row slides slower than the landmarks; both ease to a near stop at the cathedral
  group(scroll(t0, 4.0, -500, 'easeInOut'), () => { for (let i = 0; i < 16; i++) { const x = -40 + i * 130, hh = 150 + rnd(i + 2) * 150; rect(x, g - hh, 116, hh, mix('#4a3f7a', '#6a5590', rnd(i)), { ink: true, stroke: '#2a2350', lw: 1.2 }); for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) rect(x + 16 + c * 32, g - hh + 16 + r * 36, 16, 20, '#6a5a9a'); for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) if (rnd(i * 9 + r * 3 + c) > 0.4) rect(x + 16 + c * 32, g - hh + 16 + r * 36, 16, 20, '#ffe27a', { when: [[t0 + rnd(i * 5 + r + c) * 3, 9999]] }); } });
  group(scroll(t0, 4.0, -1500, 'easeInOut'), () => {
    opera(820, g, 1.5, true); for (let i = 0; i < 3; i++) streetLamp(60 + i * 480, g, 320, t0 + 0.4 + i * 0.4);
    notreDame(1770, g, 1.1, true); postOffice(2590, g, 1.5, true);
    for (const x of [1550, 2150]) streetLamp(x, g, 300, t0 + 1.8);
    for (const a of [1650, 1890]) poly([[a, g], [a - 30, g - 420], [a + 50, g - 420]], '#fff0b0', { opacity: 0.22, when: [[t0 + 2.4, 9999]] });
    for (const x of [420, 1200, 1430]) tree(x, g + 10, 1.5, '#3f7a52');
  });
  rect(-60, g - 4, W + 120, 200, '#4a4660'); rect(-60, g - 10, W + 120, 8, '#7a7490');
  const D = 900; bus(BUS.x, oy + BUS.y, BUS.s, 1, D, { night: true });
  const [h, v] = riders(S, 1, 'b');
  // Branches brush past overhead, in front of everything
  for (let n = 0; n < 5; n++) group({ drift: { at: r2(t0 - 0.2 + n * 1.0), for: 1.5, dx: -2100, dy: 0, easing: 'linear' } }, () => { for (let i = 0; i < 16; i++) { const x = 1420 + (i % 8) * 44, y = oy - 20 + Math.floor(i / 8) * 46 + (i % 3) * 16; ellipse(x, y, 34, 22, i % 2 ? '#2f6a44' : '#3f8558', { ink: true, stroke: '#1a3a28', lw: 2, depth: 4000 }); } bar(1380, oy - 10, 380, 14, 94, '#5a3a2a', { ink: true, depth: 3999 }); });
  cut(S); wind(S, t0, t0 + dur, 4);
  A(h, 'wave', { duration: 1.6 }, t0 + 0.5); A(v, 'gesture', { duration: 1.6 }, t0 + 0.8);
  expr(v, 'surprised', t0 + 2.4); A(h, 'wave', { duration: 1.4 }, t0 + 3.0);
  popK('Nhà hát Thành phố', 960, 70, 26, '#ffffff', [[t0 + 0.3, t0 + 2.0]], { outline: '#2a2350', olw: 7 });
  popK('Nhà thờ Đức Bà · Bưu điện', 930, 70, 26, '#ffffff', [[t0 + 2.4, t0 + dur]], { outline: '#2a2350', olw: 7 });
  // Vân takes pictures
  const vx = BUS.x + 235 * BUS.s, vy = oy + deckY(BUS.y, BUS.s) - 100;
  group({ when: [[t0 + 3.2, t0 + 5.6]] }, () => { rect(vx + 40, vy - 26, 30, 54, '#2b2d33', { r: 6, ink: true, depth: 1200 }); rect(vx + 44, vy - 20, 22, 42, '#9fd8ff', { r: 3, depth: 1201 }); circle(vx + 54, vy + 28, 11, '#fde4d4', { ink: true, depth: 1202 }); });
  for (const t of [3.8, 4.7]) { popK('tách!', 985, 200, 40, '#ffe14d', [[t0 + t, t0 + t + 0.5]], { outline: '#4a2a1a', olw: 9 }); for (let i = 0; i < 4; i++) screenK(-20, -20, W + 40, H + 40, '#ffffff', [[t0 + t + i * 0.04, t0 + t + (i + 1) * 0.04]], { depth: 70000, opacity: r2(0.5 - i * 0.12) }); cue('s_shutter', t0 + t, 0.6); }
  expr(v, 'happy', t0 + 4.2);
  hold(dur);
}
// 11c: the riverside
{
  const S = newSet('riverside'), oy = S.oy, t0 = T, dur = 4, g = oy + 600;
  sky(S, '#231f5a', '#6a4f90', 600); stars(S, 30, 220);
  group(scroll(t0, dur, -260), () => towers(900, 2000, oy + 470, 3, 240));
  group(scroll(t0, dur, -1300), () => {
    majestic(560, g, 1.2); tree(900, g, 1.5, '#2f6a48');
    // Bạch Đằng wharf: railing, boat, sign
    rect(940, oy + 470, 2200, 140, '#27365e'); for (let i = 0; i < 46; i++) rect(960 + ((i * 173) % 1700), oy + 484 + ((i * 37) % 100), 60, 4, i % 3 ? '#ffd98a' : '#8fb0ff', { r: 2, opacity: 0.55 });
    for (const bx of [1300, 1860]) { poly([[bx - 120, oy + 540], [bx + 130, oy + 540], [bx + 96, oy + 580], [bx - 100, oy + 580]], '#f2efe6', { ink: true }); rect(bx - 70, oy + 500, 140, 40, '#ffe9a8', { r: 6, ink: true }); for (let i = 0; i < 4; i++) rect(bx - 60 + i * 32, oy + 508, 22, 20, '#e08a4a', inkO); }
    rect(1060, g - 250, 250, 60, '#2f6db5', { r: 8, ink: true }); rect(1110, g - 190, 8, 190, '#5a6270', inkO); rect(1250, g - 190, 8, 190, '#5a6270', inkO); text(1185, g - 219, 'BẾN BẠCH ĐẰNG', 28, '#ffffff');
    for (let i = 0; i < 6; i++) streetLamp(420 + i * 330, g, 300, 0);
  });
  rect(-60, g - 4, W + 120, 200, '#3a3858'); rect(-60, g - 10, W + 120, 8, '#6a6888');
  group(scroll(t0, dur, -2000), () => { for (let i = 0; i < 40; i++) { rect(i * 90, g - 46, 8, 44, '#8a90a8', inkO); rect(i * 90, g - 46, 90, 6, '#aab0c4'); } });
  bus(BUS.x, oy + BUS.y, BUS.s, 1, 900, { night: true });
  const [h, v] = riders(S, 1, 'c');
  const vx = BUS.x + 235 * BUS.s, vy = oy + deckY(BUS.y, BUS.s) - 112;
  flyHair(S, vx - 22, vy, t0 + 0.6, t0 + dur); wind(S, t0 + 0.4, t0 + dur, 12);
  cut(S);
  for (let k = 0; k < 2; k++) popK('vù vù', 1010, 180 + k * 10, 38, '#d4ecff', cycle(t0 + 1.0, t0 + dur, 0.25, 2, k), { outline: '#1d2248', olw: 9 });
  popK('đường Tôn Đức Thắng', 300, 70, 26, '#ffffff', [[t0 + 0.3, t0 + 2.6]], { outline: '#2a2350', olw: 7 });
  A(v, 'wave', { duration: 2.4 }, t0 + 1.2); expr(h, 'happy', t0);
  cue('s_wind', t0, 0.4, { loop: true, len: 14 });
  hold(dur);
}
// 11d: Ba Son bridge
const GLOW = ['#ff6a8a', '#ffb04a', '#ffe14d', '#7dff9a', '#6ac8ff', '#c08aff'];
{
  const S = newSet('baSonDeck'), oy = S.oy, t0 = T, dur = 4.2, g = oy + 600;
  sky(S, '#0d1030', '#2c2a66', 520); stars(S, 50, 300);
  rect(-60, oy + 470, W + 120, 140, '#0e1330'); for (let i = 0; i < 50; i++) for (let k = 0; k < 2; k++) rect((i * 97) % 1280 + k * 12, oy + 482 + ((i * 41) % 110), 50, 3, ['#ffd98a', ...GLOW][i % 7], { r: 2, opacity: 0.5, when: cycle(t0, t0 + dur, 0.2, 2, k) });
  group(scroll(t0, dur, -90), () => { towers(-40, 900, oy + 476, 21, 130); landmark81(980, oy + 476, 0.66); towers(1060, 1500, oy + 476, 60, 150); });
  // Cables slide past; every one keeps its own colour and the lit beads run along them
  group(scroll(t0, dur, -1900), () => {
    for (let i = 0; i < 24; i++) { const x0 = -200 + i * 150; bar(x0, g - 20, 1000, 7, 34, '#e8ecff', { opacity: 0.9 }); for (let k = 0; k < 6; k++) bar(x0, g - 20, 1000, 4, 34, GLOW[(i + k) % 6], { when: cycle(t0, t0 + dur, 0.16, 6, k) }); for (let k = 0; k < 4; k++) for (let n = 0; n < 8; n++) { const q = (n + k / 4) * 120; circle(x0 + Math.sin(0.593) * q, g - 20 - Math.cos(0.593) * q, 6, '#ffffff', { when: cycle(t0, t0 + dur, 0.08, 4, k) }); } }
    for (let i = 0; i < 40; i++) { rect(-200 + i * 100, g - 52, 10, 52, '#9aa3c4', inkO); rect(-200 + i * 100, g - 56, 100, 8, '#c4cae0'); }
  });
  rect(-60, g - 4, W + 120, 200, '#33365a'); rect(-60, g - 10, W + 120, 8, '#8a90b8');
  bus(BUS.x, oy + BUS.y, BUS.s, 1, 900, { night: true });
  const [h, v] = riders(S, 1, 'd');
  const vx = BUS.x + 235 * BUS.s, vy = oy + deckY(BUS.y, BUS.s) - 112;
  flyHair(S, vx - 22, vy, t0, t0 + dur); wind(S, t0, t0 + dur, 14);
  cut(S, 640, 360, 1); cut(S, 700, 320, 1.2);
  A(v, 'wave', { duration: 4 }, t0); A(h, 'cheer', { duration: 2.6 }, t0 + 1.2);
  for (let k = 0; k < 2; k++) popK('haha', 620, 210 - k * 10, 34, '#ffffff', cycle(t0 + 0.8, t0 + dur, 0.3, 2, k), { outline: '#1d2248', olw: 8 });
  for (let k = 0; k < 2; k++) popK('hihi', 1010, 250 - k * 10, 34, '#ffd3e2', cycle(t0 + 1.1, t0 + dur, 0.3, 2, k), { outline: '#1d2248', olw: 8 });
  musicBed('m_love', 0.34);
  hold(dur);
}
{
  const S = newSet('baSonWide'), oy = S.oy, t0 = T, dur = 5.8;
  sky(S, '#0a0d2a', '#34306e', 470); stars(S, 70, 260); circle(170, oy + 110, 34, '#fff4c2');
  towers(-40, 430, oy + 440, 8, 150); landmark81(330, oy + 440, 0.72); towers(1000, 1330, oy + 440, 33, 110);
  // River with coloured streaks under the bridge
  rect(-60, oy + 436, W + 120, 340, '#0c1230');
  for (let i = 0; i < 34; i++) for (let k = 0; k < 6; k++) { const x = 40 + i * 37, when = cycle(t0, t0 + dur, 0.18, 6, k); for (let n = 0; n < 4; n++) rect(x - 5 + ((n + k) % 2) * 5, oy + 530 + n * 50 + (i % 3) * 12, 9, 40, GLOW[(i + k) % 6], { r: 5, opacity: r2(0.6 - n * 0.12), when }); }
  for (let i = 0; i < 30; i++) rect((i * 131) % 1280, oy + 450 + ((i * 47) % 60), 44, 3, '#ffd98a', { r: 2, opacity: 0.5 });
  // Deck and piers
  for (const x of [240, 520, 1120]) poly([[x - 16, oy + 500], [x + 16, oy + 500], [x + 22, oy + 590], [x - 22, oy + 590]], '#4a5078', { ink: true });
  poly([[-60, oy + 478], [1340, oy + 478], [1340, oy + 506], [-60, oy + 506]], '#7a82ac', { ink: true, depth: 500 }); rect(-60, oy + 476, 1400, 6, '#e8ecff', { depth: 500 });
  for (let i = 0; i < 46; i++) circle(-30 + i * 30, oy + 496, 4, '#ffe9a0', { depth: 501 });
  // The leaning pylon: a tall curved blade; cables fan from it to both sides
  const top = [880, 70], at = (u) => [780 + 100 * u ** 1.5, 500 - 430 * u];
  for (let i = 0; i < 18; i++) { const [px, py] = at(0.3 + 0.68 * (i / 17)), dx = 716 - i * 40; const L = (x, y) => { const len = Math.hypot(x - px, y - py), deg = (Math.atan2(x - px, py - y) * 180) / Math.PI; return [len, deg]; }; const [len, deg] = L(dx, 480); bar(px, oy + py, len, 4, deg, '#c4cce8'); for (let k = 0; k < 6; k++) bar(px, oy + py, len, 3, deg, GLOW[(i + 6 - k) % 6], { when: cycle(t0, t0 + dur, 0.18, 6, k) }); if (i % 2) { const [l2, d2] = L(880 + i * 24, 480); bar(px, oy + py, l2, 3.5, d2, '#c4cce8'); for (let k = 0; k < 6; k++) bar(px, oy + py, l2, 3, d2, GLOW[(i + k) % 6], { when: cycle(t0, t0 + dur, 0.18, 6, k) }); } }
  poly([[764, oy + 560], [768, oy + 470], ...Array.from({ length: 9 }, (_, i) => { const [x, y] = at(i / 8); return [x - 13 + i * 0.9, oy + y]; }), [top[0] + 4, oy + top[1] - 12], ...Array.from({ length: 9 }, (_, i) => { const [x, y] = at(1 - i / 8); return [x + 8 + i * 0.9, oy + y]; }), [802, oy + 560]], '#eef1ff', { ink: true, lw: 2.5, stroke: INK });
  for (let i = 0; i < 12; i++) { const [x, y] = at(i / 11); for (let k = 0; k < 2; k++) circle(x, oy + y, 5, k ? '#ffe14d' : '#ff9ab4', { when: cycle(t0, t0 + dur, 0.3, 2, (i + k) % 2) }); }
  // Cars, and one tiny red bus
  for (const [a, f, sp] of [[0, '#4fa3d1', 1300], [420, '#f2f2f2', 1100], [900, '#ffd23f', 1250]]) group(scroll(t0 - 2, 8, -sp), () => { rect(a + 300, oy + 462, 34, 16, f, { r: 5, ...inkO, depth: 498 }); });
  const K = 0.2, bx = 120;
  group(scroll(t0, dur, 760), () => { bus(bx, oy + 482, K, 1, 505, { night: true }); });
  for (const [base, a, k] of [['hBus', 130, 0.3], ['vBus', 225, 0.26]]) { const c = castIn(S, base, { idSuffix: 'w', x: bx + a * K, y: 482 - 236 * K, scale: k, facing: 'right', expression: 'happy', shadow: false }); A(c, 'move', { to: { x: bx + a * K + 760 }, duration: dur, easing: 'linear' }, t0); }
  cut(S, 560, 380, 1.18); cam(640, oy + 360, 1.0, dur, 'easeInOut', t0 + 0.05);
  text(930, oy + 630, 'CẦU BA SON', 44, '#ffffff', { depth: 8000, outline: '#1d2248', olw: 9, when: [[t0 + 1.0, t0 + dur]] });
  hold(dur);
}
// 11e: from Thủ Thiêm, the skyline across the water
{
  const S = newSet('thuThiem'), oy = S.oy, t0 = T, dur = 4, TURN = t0 + 1.7;
  sky(S, '#0d1030', '#4a3f80', 470); stars(S, 50, 220);
  towers(-40, 1330, oy + 440, 101, 190, '#232c58'); towers(80, 560, oy + 440, 140, 270); towers(720, 1000, oy + 440, 171, 250); bitexco(640, oy + 440, 0.62, true);
  // The bridge behind
  const px = 1130; for (let i = 0; i < 10; i++) for (let k = 0; k < 6; k++) { const x = px - 40 - i * 18, y = oy + 420, sx = px + 10, sy = oy + 240 + (9 - i) * 8; bar(sx, sy, Math.hypot(x - sx, y - sy), 2.5, (Math.atan2(x - sx, sy - y) * 180) / Math.PI, GLOW[(i + k) % 6], { when: cycle(t0, t0 + dur, 0.2, 6, k) }); }
  poly([[px - 12, oy + 440], [px + 8, oy + 225], [px + 16, oy + 225], [px + 8, oy + 440]], '#eef1ff', { ink: true }); rect(900, oy + 418, 440, 12, '#8a92bc', { ink: true });
  rect(-60, oy + 440, W + 120, 170, '#0f1636'); for (let i = 0; i < 60; i++) for (let k = 0; k < 2; k++) rect((i * 83) % 1290 + k * 8, oy + 452 + ((i * 29) % 110), 18 + (i % 3) * 14, 4, ['#ffe27a', '#ffd98a', '#a8d8ff', '#ff9ab4'][i % 4], { r: 2, opacity: 0.6, when: cycle(t0, t0 + dur, 0.22, 2, k) });
  for (let i = 0; i < 10; i++) rect(612 + (i % 2) * 8, oy + 452 + i * 14, 56 - i * 3, 7, '#5a8ad0', { r: 3, opacity: 0.6 });
  rect(-60, oy + 590, W + 120, 190, '#3a3d5c'); rect(-60, oy + 584, W + 120, 10, '#7a80a8'); for (let i = 0; i < 20; i++) rect(-40 + i * 74, oy + 552, 6, 34, '#8a90b8', inkO); rect(-60, oy + 548, W + 120, 6, '#aab0d0');
  for (let i = 0; i < 10; i++) rect(i * 140, oy + 668, 70, 8, '#d9dbe6');
  const K = 0.55, A0 = 250, B0 = 700, Y = 650;
  group({ when: [[t0, TURN]], ...scroll(t0, TURN - t0, B0 - A0, 'easeOut') }, () => bus(A0, oy + Y, K, 1, 900, { night: true }));
  group({ when: [[TURN, t0 + dur]], ...scroll(TURN, t0 + dur - TURN, -430, 'easeIn') }, () => bus(B0, oy + Y, K, -1, 900, { night: true }));
  for (const [base, a, k] of [['hBus', 130, 0.7], ['vBus', 225, 0.6]]) {
    const dir = { idSuffix: 't', y: Y - 236 * K, scale: k, expression: 'happy', shadow: false };
    const c = castIn(S, base, { ...dir, x: A0 + a * K, facing: 'right' });
    A(c, 'move', { to: { x: B0 + a * K }, duration: r2(TURN - t0), easing: 'easeOut' }, t0);
    HIDE(c, TURN - 0.01);
    const c2 = castIn(S, base, { ...dir, idSuffix: 'u', x: B0 - a * K, facing: 'left', visible: false });
    SHOW(c2, TURN - 0.02); A(c2, 'move', { to: { x: B0 - a * K - 430 }, duration: r2(t0 + dur - TURN), easing: 'easeIn' }, TURN);
  }
  cut(S);
  popK('quay đầu', 1010, 480, 40, '#ffe9a0', [[TURN, TURN + 1.0]], { outline: '#1d2248', olw: 9 });
  popK('Thủ Thiêm', 220, 70, 30, '#ffffff', [[t0 + 0.2, t0 + 2.2]], { outline: '#1d2248', olw: 8 });
  musicBed('m_love', 0.22);
  hold(dur);
}
// 11f: past her school (the bus now drives left)
{
  const S = newSet('ueh'), oy = S.oy, t0 = T, dur = 4, g = oy + 600;
  sky(S, '#14153c', '#4a3f78', 600); stars(S, 24, 200);
  group(scroll(t0, 2.6, 760, 'easeOut'), () => {
    // Campus block, gate and sign
    const x = -240; rect(x - 360, g - 500, 760, 500, '#e8c98a', { ink: true }); rect(x - 372, g - 512, 784, 18, '#fff6dc', { ink: true });
    for (let r = 0; r < 5; r++) for (let c = 0; c < 10; c++) rect(x - 330 + c * 72, g - 478 + r * 76, 46, 46, (r * 3 + c) % 4 ? '#ffe9a0' : '#7a86a8', { r: 3, ...inkO });
    for (const a of [-250, 250]) { rect(x + a - 34, g - 250, 68, 250, '#f6efe0', { ink: true }); rect(x + a - 42, g - 262, 84, 16, '#c0504a', { ink: true }); }
    rect(x - 300, g - 470, 600, 92, '#0f6a6a', { r: 10, ink: true }); rect(x - 308, g - 478, 616, 108, '#7dfff0', { r: 14, opacity: 0.22 });
    text(x - 210, g - 424, 'UEH', 62, '#ffffff', { outline: '#f2802a', olw: 8 }); text(x + 80, g - 438, 'ĐẠI HỌC KINH TẾ', 32, '#ffffff'); text(x + 80, g - 402, 'TP. HỒ CHÍ MINH', 27, '#ffe9a0');
    for (let i = 0; i < 14; i++) rect(x - 208 + i * 30, g - 150, 7, 150, '#3a4a6a', inkO); rect(x - 216, g - 154, 432, 8, '#3a4a6a', inkO);
    for (const a of [-480, 480, 760]) tree(x + a, g + 8, 1.4, '#2f6a48'); for (const a of [-420, 420]) streetLamp(x + a, g, 300, 0);
    for (let i = 0; i < 6; i++) { const bx = x + 560 + i * 150, hh = 220 + rnd(i) * 120; rect(bx, g - hh, 136, hh, '#3a3a72', { ink: true, stroke: '#1d1d48', lw: 1.4 }); for (let r = 0; r < 4; r++) rect(bx + 24 + (r % 2) * 50, g - hh + 24 + r * 44, 30, 24, '#ffe27a'); }
  });
  rect(-60, g - 4, W + 120, 200, '#3a3858'); rect(-60, g - 10, W + 120, 8, '#6a6888');
  const D = 900, bx = 700; bus(bx, oy + BUS.y, BUS.s, -1, D, { night: true });
  const y = deckY(BUS.y, BUS.s), hx = bx - 130 * BUS.s, vx = bx - 235 * BUS.s;
  const h = castIn(S, 'hBus', { idSuffix: 'f', x: hx, y, scale: 1.45, facing: 'left', expression: 'neutral', shadow: false });
  const v = castIn(S, 'vBus', { idSuffix: 'f', x: vx, y: y + 6, scale: 1.25, facing: 'left', expression: 'happy', shadow: false });
  A(v, 'startle', { duration: 0.5 }, t0 + 0.7); A(v, 'move', { to: { x: vx, y: oy + y - 46 }, duration: 0.25, easing: 'backOut' }, t0 + 0.8); A(v, 'wave', { duration: 1.6 }, t0 + 0.9); expr(v, 'surprised', t0 + 0.7); expr(v, 'happy', t0 + 1.2);
  for (let i = 0; i < 3; i++) bar(vx - 70 - i * 4, oy + y - 190 + i * 20, 30, 6, -70 - i * 16, '#ffe14d', { depth: 3000, when: cycle(t0 + 0.9, t0 + 2.2, 0.14, 2, 0) });
  cut(S);
  popK('!!!', vx - 90, 130, 60, '#ffe14d', [[t0 + 0.75, t0 + 1.4]], { outline: '#4a2a1a', olw: 10 }); cue('s_pop', t0 + 0.75, 0.6);
  A(v, 'turn', { facing: 'right' }, t0 + 2.2); A(v, 'cheer', { duration: 1.4 }, t0 + 2.4);
  expr(h, 'surprised', t0 + 1.3); expr(h, 'happy', t0 + 2.2); A(h, 'nod', { duration: 1.6 }, t0 + 2.3);
  popK('gật gù', 860, 330, 34, '#ffffff', [[t0 + 2.4, t0 + dur]], { outline: '#1d2248', olw: 8 });
  popK('(trường của Vân)', 1110, 682, 28, '#ffffff', [[t0 + 1.0, t0 + dur]], { outline: '#1d2248', olw: 8 });
  hold(dur);
}
// 11g: up and away
{
  const t0 = T, dur = 2;
  const c = card((x, y) => {
    rect(x - 60, y - 60, W + 120, H + 120, '#1c2148');
    for (let r = -1; r < 9; r++) for (let q = -1; q < 13; q++) { const bx = x + q * 112 + (r % 2) * 20, by = y + r * 96, main = q === 6; if (main) continue; rect(bx, by, 92, 74, mix('#2a3262', '#3c4680', rnd(r * 13 + q)), { r: 6, ink: true, stroke: '#121638', lw: 1.5 }); for (let n = 0; n < 5; n++) if (rnd(r * 31 + q * 7 + n) > 0.35) rect(bx + 10 + (n % 3) * 26, by + 12 + Math.floor(n / 3) * 28, 14, 14, rnd(r + q + n) > 0.5 ? '#ffe27a' : '#8fb0ff', { opacity: 0.85 }); if (rnd(r * 5 + q) > 0.7) { circle(bx + 70, by + 52, 18, '#2f6a48', inkO); } }
    // The avenue back to the centre
    poly([[x + 560, y - 60], [x + 720, y - 60], [x + 760, y + 800], [x + 520, y + 800]], '#4a4d74', { ink: true, stroke: '#121638', lw: 2 });
    for (let i = 0; i < 14; i++) rect(x + 635, y - 40 + i * 60, 10, 30, '#e8e8f4'); for (let i = 0; i < 10; i++) for (const s of [-1, 1]) { circle(x + 640 + s * (86 + i * 3), y - 20 + i * 84, 16, '#ffe27a', { opacity: 0.35 }); circle(x + 640 + s * (86 + i * 3), y - 20 + i * 84, 6, '#ffe9a0'); }
    // The bus from above
    group({ drift: { at: r2(t0), for: dur + 0.2, dx: 0, dy: -190, easing: 'linear' } }, () => {
      rect(x + 662, y + 420, 44, 104, '#d9342c', { r: 8, ink: true, depth: 10 }); rect(x + 668, y + 430, 32, 84, '#a8221c', { r: 5, depth: 11 });
      for (let i = 0; i < 4; i++) for (const a of [0, 17]) rect(x + 670 + a, y + 456 + i * 14, 11, 8, '#f2c24a', { r: 2, depth: 12 });
      circle(x + 675, y + 442, 6, '#b8864a', { ...inkO, lw: 1, depth: 13 }); circle(x + 692, y + 442, 6, '#2b1e19', { ...inkO, lw: 1, depth: 13 });
      for (const a of [668, 700]) poly([[x + a - 3, y + 420], [x + a + 3, y + 420], [x + a + 16, y + 330], [x + a - 16, y + 330]], '#fff4b8', { opacity: 0.35, depth: 9 });
    });
  });
  cam(c.x + 40, c.y + 60, 2.6); cam(c.x, c.y, 1.0, dur - 0.05, 'easeInOut', t0 + 0.02);
  hold(dur);
}

// Cảnh 12 — Udon
mark('c12');
{
  // 12a: the udon shop
  const S = newSet('udon'), oy = S.oy, t0 = T, dur = 5.4, end = t0 + dur;
  rect(-60, oy - 60, W + 120, H + 120, '#f3dcb8'); for (let i = 0; i < 9; i++) rect(i * 160 - 20, oy - 60, 8, 560, '#b98a5a'); rect(-60, oy + 500, W + 120, 300, '#8a5a38'); rect(-60, oy + 488, W + 120, 14, '#6a4226');
  // Noren, lanterns, menu slips
  rect(200, oy + 40, 880, 14, '#6a4226', { r: 6, ink: true });
  ['う', 'ど', 'ん'].forEach((l, i) => { const x = 330 + i * 220; poly([[x, oy + 54], [x + 190, oy + 54], [x + 184, oy + 176], [x + 6, oy + 176]], '#2f4f8a', { ink: true }); circle(x + 95, oy + 116, 44, '#ffffff'); text(x + 95, oy + 118, l, 54, '#2f4f8a'); });
  for (const x of [190, 1030]) { for (const [r, op] of [[120, 0.12], [80, 0.16]]) circle(x, oy + 150, r, '#ffb04a', { opacity: op }); rect(x - 2, oy - 60, 4, 150, '#4a2a1a'); ellipse(x, oy + 150, 48, 58, '#e8483a', { ink: true }); for (const a of [-30, 0, 30]) rect(x - 46, oy + 150 + a, 92, 3, '#b8302a'); text(x, oy + 151, 'UDON', 20, '#ffffff'); }
  for (let i = 0; i < 5; i++) { rect(300 + i * 150, oy + 210, 60, 110, '#fff6e0', { ink: true, stroke: INK, lw: 1.5 }); rect(316 + i * 150, oy + 226, 28, 6, '#c0504a'); for (let n = 0; n < 4; n++) rect(326 + i * 150, oy + 244 + n * 18, 8, 12, '#4a3a2a'); }
  const h = castIn(S, 'hBus', { idSuffix: 'ud', x: 420, y: 570, scale: 1.8, facing: 'right', holding: 'barechopsticks', expression: 'happy' });
  const v = castIn(S, 'vBus', { idSuffix: 'ud', x: 860, y: 570, scale: 1.55, facing: 'left', holding: 'barechopsticks', expression: 'happy' });
  for (const c of [h, v]) A(c, 'sit', { duration: 8 }, t0);
  rect(200, oy + 512, 880, 28, '#c98f5e', { r: 8, ink: true, depth: 700 }); rect(260, oy + 540, 28, 160, '#8a5a36', { ink: true, depth: 699 }); rect(992, oy + 540, 28, 160, '#8a5a36', { ink: true, depth: 699 });
  const bowls = [[536, h], [756, v]];
  for (const [x] of bowls) {
    poly([[x - 68, oy + 450], [x + 68, oy + 450], [x + 38, oy + 514], [x - 38, oy + 514]], '#3a3f52', { ink: true, depth: 703 }); rect(x - 62, oy + 466, 124, 6, '#e0504a', { depth: 703 });
    ellipse(x, oy + 450, 68, 15, '#d9a860', { ink: true, depth: 704 }); for (let i = 0; i < 5; i++) ellipse(x - 30 + i * 15, oy + 448 + (i % 2) * 4, 20, 4, '#fff6e0', { ink: true, stroke: '#c9b48a', lw: 1.2, depth: 705 });
    circle(x + 34, oy + 446, 10, '#ffffff', { ...inkO, depth: 706 }); circle(x + 34, oy + 446, 4, '#f28fb1', { depth: 706 }); for (const a of [-20, -8, 6]) circle(x + a, oy + 445, 3.5, '#5aa64a', { depth: 706 });
    for (let k = 0; k < 4; k++) for (let n = 0; n < 5; n++) circle(x + Math.sin((n + k / 4) * 1.9 + x) * 14, oy + 420 - n * 42 - k * 10, 14 + n * 4, '#ffffff', { opacity: r2(0.5 - n * 0.08), depth: 720, when: cycle(t0, end, 0.13, 4, k) });
  }
  // Slurp: noodles from bowl to mouth
  for (const [x, mx, my, a] of [[536, 462, 408, 0.8], [756, 826, 430, 1.6]]) for (const r of [0, 2.2]) for (let k = 0; k < 2; k++) for (let n = 0; n < 4; n++) { const w = k ? 5 : -5, px = mx + n * 5 * Math.sign(x - mx); const when = cycle(t0 + a + r, Math.min(end, t0 + a + r + 1.3), 0.08, 2, k); bar(x - 12 + n * 8, oy + 446, Math.hypot(px + w - (x - 12 + n * 8), my - 446), 5, (Math.atan2(px + w - (x - 12 + n * 8), 446 - my) * 180) / Math.PI, '#fff6e0', { ink: true, stroke: '#b8a070', lw: 1, depth: 710, when }); }
  cut(S, 640, 400, 1.38);
  for (const [i, [px, py, a]] of [[330, 250, 0.9], [960, 260, 1.7], [340, 250, 3.1], [950, 260, 3.9]].entries()) for (let k = 0; k < 2; k++) popK(i % 2 ? 'xì xụp' : 'sụp sụp sụp', px, py - k * 8, 40, '#c0602a', cycle(t0 + a, Math.min(end, t0 + a + 1.2), 0.2, 2, k), { olw: 9 });
  for (const c of [h, v]) { A(c, 'nod', { duration: 0.8 }, t0 + (c === h ? 1.0 : 1.8)); A(c, 'nod', { duration: 0.8 }, t0 + (c === h ? 3.2 : 4.0)); }
  cue('s_slurp', t0 + 0.9, 0.6); cue('s_slurp', t0 + 3.1, 0.6);
  musicBed('m_main', 0.16);
  fadeK('#000000', 1, 0, t0, 0.35, 99000);
  fadeK('#000000', 0, 1, end - 0.35, 0.35, 99500);
  hold(dur);
}
// ======================= Quận 7 =======================
// Cảnh 13 — Lên quận 7: the plan on a map, the long ride, Phu My bridge
mark('c13');
{
  // 13a: the plan. Hoàng's home lies between Vân's and District 7, so he doubles back past it
  const t0 = T, dur = 14.4, end = t0 + dur;
  // Screen units: east to the right, as on the real map
  const out = [[850, 280], [700, 340], [560, 330], [400, 360], [262, 350], [212, 290], [220, 200]];
  const back = out.slice().reverse().map(([x, y], i, l) => (i === 0 || i === l.length - 1 ? [x, y] : [x + (i < 3 ? 14 : 0), y + 14]));
  const south = [[850, 280], [900, 350], [880, 430], [770, 520], [660, 560], [560, 570]];
  const legs = [[out, '#f2802a', t0 + 2.6, 0.4], [back, '#f07a9a', t0 + 5.9, 0.4], [south, '#e0304a', t0 + 9.6, 0.4]];
  const PASS = t0 + 8.3;
  const c = card((x, y) => {
    rect(x - 60, y - 60, W + 120, H + 120, '#f6ecd2');
    for (let i = 0; i < 7; i++) bar(x - 80, y + 60 + i * 110, 1460, 14, i % 2 ? 86 : 94, '#fffaf0');
    for (let i = 0; i < 10; i++) bar(x - 40 + i * 140, y + 780, 900, i % 3 ? 8 : 20, i % 2 ? 4 : -3, '#fffaf0');
    for (let i = 0; i < 26; i++) rect(x + ((i * 211) % 1240), y + ((i * 137) % 680), 44, 34, i % 4 ? '#eadcb8' : '#c4e0a8', { r: 6 });
    // Saigon River, and the smaller Vam Thuat the iron bridge crosses
    const water = (pts, w) => pts.slice(1).forEach(([bx, by], n) => { const [ax, ay] = pts[n]; bar(x + ax, y + ay, Math.hypot(bx - ax, by - ay), w, (Math.atan2(bx - ax, ay - by) * 180) / Math.PI, '#9fd3ea'); circle(x + bx, y + by, w / 2, '#9fd3ea'); });
    water([[500, -60], [470, 120], [530, 230], [560, 340], [640, 420], [740, 470], [775, 530], [720, 620], [760, 780]], 54);
    water([[520, 220], [400, 270], [300, 260], [200, 295], [80, 270], [-60, 310]], 28);
    // Little bridges where the road crosses
    const br = (bx, by, a) => { bar(x + bx - Math.sin((a * Math.PI) / 180) * 34, y + by + Math.cos((a * Math.PI) / 180) * 34, 68, 30, a, '#8a94a3', { depth: 4 }); bar(x + bx - Math.sin((a * Math.PI) / 180) * 34, y + by + Math.cos((a * Math.PI) / 180) * 34, 68, 22, a, '#e8ecf2', { depth: 4.5 }); };
    br(215, 293, 0); br(560, 335, 88); br(770, 520, 230);
    for (const [pts, fill, at, d] of legs) pts.slice(1).forEach(([bx, by], n) => {
      const [ax, ay] = pts[n];
      bar(x + ax, y + ay, Math.hypot(bx - ax, by - ay), 10, (Math.atan2(bx - ax, ay - by) * 180) / Math.PI, fill, { depth: 5, when: [[at + n * d, 9999]] });
      circle(x + bx, y + by, 5, fill, { depth: 6, when: [[at + n * d + d, 9999]] });
    });
    const pin = (px, py, fill, name, name2, at, dx, dy) => springIn(at, 9999, (k, when) => {
      poly([[x + px - 22 * k, y + py - 44 * k], [x + px + 22 * k, y + py - 44 * k], [x + px, y + py]], fill, { ink: true, depth: 20, when });
      circle(x + px, y + py - 54 * k, 27 * k, fill, { ink: true, depth: 20, when });
      circle(x + px, y + py - 54 * k, 12 * k, '#ffffff', { depth: 21, when });
      text(x + px + dx, y + py + dy, name, 32 * k, '#3b3b48', { depth: 22, when, outline: '#ffffff', olw: 8 });
      text(x + px + dx, y + py + dy + 32, name2, 22 * k, '#6a6a7a', { depth: 22, when, outline: '#ffffff', olw: 6 });
    });
    pin(850, 280, '#4a7bd0', 'nhà Hoàng', 'Tây Hòa, quận 9 cũ', t0 + 0.4, 160, -56);
    pin(220, 200, '#f07a9a', 'nhà Vân', 'Vườn Lài, quận 12', t0 + 1.0, 150, -56);
    pin(560, 570, '#3fa35a', 'QUẬN 7', '', t0 + 1.6, -120, -20);
    for (const [px, py, l, at] of [[120, 345, 'cầu sắt', t0 + 4.2], [300, 402, 'Nguyễn Thái Sơn', t0 + 4.0], [1030, 400, 'đường Đỗ Xuân Hợp', t0 + 9.8], [900, 560, 'cầu Phú Mỹ', t0 + 10.6]]) text(x + px, y + py, l, 26, '#2f6a8a', { depth: 22, outline: '#ffffff', olw: 7, when: [[at, 9999]] });
    // The scooter hops along the route
    const ico = (px, py, when) => {
      circle(x + px, y + py - 30, 30, '#ffffff', { ink: true, depth: 30, when });
      for (const a of [-13, 14]) circle(x + px + a, y + py - 20, 7, '#2b2d33', { depth: 31, when });
      poly([[x + px - 20, y + py - 36], [x + px + 2, y + py - 36], [x + px + 8, y + py - 46], [x + px + 14, y + py - 46], [x + px + 18, y + py - 24], [x + px - 20, y + py - 24]], '#d9413a', { ink: true, lw: 1.5, stroke: INK, depth: 31, when });
    };
    const stops = [[t0 + 2.0, 850, 280]];
    for (const [pts, , at, d] of legs) pts.slice(1).forEach(([bx, by], n) => { const [ax, ay] = pts[n]; for (let i = 1; i <= 4; i++) stops.push([at + n * d + (d * i) / 4, ax + ((bx - ax) * i) / 4, ay + ((by - ay) * i) / 4]); });
    stops.forEach(([at, px, py], i) => ico(px, py, [[at, stops[i + 1]?.[0] ?? 9999]]));
  });
  cam(c.x, c.y, 1);
  fadeK('#000000', 1, 0, t0, 0.35, 99000);
  pill('Vài hôm sau · kế hoạch: lên quận 7', 640, 50, 640, 32, '#e0702a', t0 + 0.2, end);
  const step = (l, a, b, fill) => pill(l, 740, 114, 500, 28, fill, a, b);
  step('1. Hoàng qua đón Vân', t0 + 2.4, t0 + 5.7, '#e0702a');
  step('2. Vòng ngược lại ngang nhà Hoàng', t0 + 5.7, t0 + 9.4, '#d0507a');
  step('3. Rồi mới xuống quận 7', t0 + 9.4, end, '#e0304a');
  popK('ủa, về lại chỗ cũ?!', 1050, 340, 40, '#ffe14d', [[PASS, PASS + 1.4]], { outline: '#4a2a1a', olw: 10 });
  cue('s_boing', PASS, 0.6);
  narrateK(['"Hoàng muốn giới thiệu Vân với mấy anh chị em họ."'], t0 + 1.0, [3.4]);
  narrateK(['"Chưa chính thức gì đâu nha."'], t0 + 4.8, [2.4]);
  for (const at of [0.4, 1.0, 1.6]) cue('s_pop', t0 + at, 0.5);
  pill('tổng cộng hơn 1 TIẾNG', 1010, 640, 400, 34, '#e0304a', t0 + 12.2, end);
  cue('s_ting', t0 + 12.2, 0.6);
  hold(dur);
}
// The clock label on the ride shots
const rideClock = (line, a, b) => pill(line, 170, 60, 270, 30, '#3a5a8a', a, b);
{
  // 13b: back over the iron bridge with Vân, both fresh
  const S = newSet('q7a'), oy = S.oy, t0 = T, dur = 3.8;
  sky(S, '#8fd0f5', '#ffe9c4');
  rect(-60, oy + 400, W + 120, 150, '#7fb8c8');
  group(scroll(t0, dur, -300), () => { towers(-40, 1800, oy + 404, 33, 110, '#a9bccb'); });
  rect(-60, oy + 540, W + 120, 240, '#7d7f88');
  rect(-60, oy + 524, W + 120, 20, '#5a6a5c');
  // Steel truss sliding past
  group(scroll(t0, dur, -2600), () => {
    rect(-80, oy + 110, 4400, 22, '#6f8a74', { ink: true });
    rect(-80, oy + 500, 4400, 18, '#6f8a74', { ink: true });
    for (let i = 0; i < 17; i++) {
      const x = -60 + i * 260;
      for (const [a, b] of [[0, 260], [260, 0]]) bar(x + a, oy + 508, Math.hypot(260, 376), 14, (Math.atan2(b - a, 376) * 180) / Math.PI, '#7f9a84', { ink: true });
      rect(x - 9, oy + 120, 18, 392, '#5f7a64', { ink: true });
    }
    for (let i = 0; i < 42; i++) rect(-60 + i * 104, oy + 552, 4, 220, '#6a6c75');
  });
  const [, v] = scooterRide(S, 'q7a', ['hQ7', 'vQ7']);
  expr(v, 'happy', t0);
  cut(S, 560, 400, 1.15);
  sfx('s_scooter', 0, 0.22, { loop: true, len: 17 });
  rideClock('phút thứ 25', t0 + 0.1, t0 + dur);
  popK('CẦU SẮT', 980, 655, 60, '#ffffff', [[t0 + 0.4, t0 + dur]], { outline: '#3a5a44', olw: 12 });
  for (let k = 0; k < 2; k++) popK('la la la~', 860, 210 - k * 10, 44, '#ffffff', cycle(t0 + 0.4, t0 + dur, 0.3, 2, k), { outline: '#2a6a9a', olw: 10 });
  A(v, 'hug', { duration: 24 }, t0 + 0.2);
  hold(dur);
}
{
  // 13b2: past Hoàng's own home again
  const S = newSet('q7b'), oy = S.oy, t0 = T, dur = 4.2;
  sky(S, '#8fd0f5', '#ffe4b8');
  rect(-60, oy + 540, W + 120, 240, '#8f97a3');
  rect(-60, oy + 516, W + 120, 28, '#d9d2c4');
  group(scroll(t0, dur, -1500), () => {
    for (let i = 0; i < 18; i++) {
      const x = -60 + i * 170, hh = 170 + rnd(i + 3) * 120, home = i === 9 || i === 10;
      if (home) continue;
      rect(x, oy + 516 - hh, 150, hh, ['#a8d8c8', '#f6d58a', '#f2c4a0', '#c9b8e8'][i % 4], { ink: true });
      for (let r = 0; r < 3; r++) for (const q of [22, 88]) rect(x + q, oy + 534 - hh + r * 54, 38, 34, '#ffffff', { r: 4, ink: true, stroke: INK, lw: 1.4 });
    }
    // The house itself
    nhaHoang.facade(1480, oy + 516, { label: 'NHÀ HOÀNG' });
  });
  group(scroll(t0, dur, -4200), () => { for (let i = 0; i < 36; i++) rect(i * 160, oy + 650, 76, 9, '#ffffff'); });
  const [h, v] = scooterRide(S, 'q7b', ['hQ7', 'vQ7']);
  A(v, 'hug', { duration: 24 }, t0 - 1);
  expr(h, 'happy', t0); expr(h, 'surprised', t0 + 1.4); expr(h, 'sad', t0 + 2.8);
  expr(v, 'happy', t0); expr(v, 'surprised', t0 + 1.8);
  cut(S, 640, 380, 1.05);
  rideClock('phút thứ 45', t0 + 0.1, t0 + dur);
  popK('ủa, nhà mình nè…', 900, 170, 44, '#ffffff', [[t0 + 1.4, t0 + 2.8]], { outline: '#3a5a8a', olw: 10 });
  popK('mới được nửa đường', 900, 170, 44, '#ffe14d', [[t0 + 2.8, t0 + dur]], { outline: '#4a2a1a', olw: 10 });
  popK('ĐƯỜNG ĐỖ XUÂN HỢP →', 930, 655, 46, '#ffffff', [[t0 + 2.0, t0 + dur]], { outline: '#4a5a6a', olw: 11 });
  cue('s_boing', t0 + 1.4, 0.6);
  hold(dur);
}
{
  // 13c: the whole bridge, the scooter tiny
  const S = newSet('phuMyW'), oy = S.oy, t0 = T, dur = 4.6;
  phuMyWide(S);
  for (const [a, f, sp] of [[-300, '#4fa3d1', 1200], [-760, '#f2994a', 1500]]) group(scroll(t0, dur, sp), () => truck(a + 400, oy + 402, 0.32, f, { depth: 498 }));
  group(scroll(t0, dur, 620), () => {
    scooter(330, oy + 396, 0.42, { depth: 506, color: '#d9413a' });
    helmet(335, oy + 345, 0.44, '#4a7bd0', { depth: 507 });
    helmet(309, oy + 354, 0.36, '#ff9fbf', { depth: 507 });
  });
  for (const [base, x, k] of [['vQ7', 308, 0.37], ['hQ7', 333, 0.45]]) {
    const c = castIn(S, base, { idSuffix: 'pm', x, y: 396, scale: k, facing: 'right', expression: 'happy', shadow: false });
    A(c, 'sit', { duration: 10 }, t0);
    A(c, 'move', { to: { x: x + 620, y: oy + 396 }, duration: dur, easing: 'linear' }, t0);
  }
  cut(S, 520, 400, 1.4);
  cam(640, oy + 360, 1.0, dur - 0.8, 'easeInOut', t0 + 0.1);
  popK('CẦU PHÚ MỸ', 640, 655, 60, '#ffffff', [[t0 + 0.9, t0 + dur]], { outline: '#1d4868', olw: 12 });
  rideClock('phút thứ 65', t0 + 0.1, t0 + dur);
  hold(dur);
}
{
  // 13d: on the deck, wind and container trucks
  const S = newSet('phuMyD'), oy = S.oy, t0 = T, dur = 5.6, TR = t0 + 1.6;
  phuMyDeck(S, t0, dur);
  const [h, v] = scooterRide(S, 'q7d', ['hQ7', 'vQ7']);
  expr(v, 'surprised', t0);
  wind(S, t0, t0 + dur, 16);
  group({ when: [[TR, TR + 2.0]], drift: { at: r2(TR), for: 1.9, dx: 2500, dy: 0, easing: 'linear' } }, () => truck(-420, oy + 776, 2.0, '#3f8fb8', { depth: 2000 }));
  for (let k = 0; k < 2; k++) popK('BRỪMMMM', 640, 560 - k * 8, 70, '#ffe14d', cycle(TR + 0.3, TR + 1.6, 0.1, 2, k), { outline: '#4a2a1a', olw: 12 });
  cut(S, 560, 400, 1.15);
  shake(TR + 0.5, 10); shake(TR + 0.9, 8);
  cue('s_truck', TR + 0.2, 0.9);
  sfx('s_wind', 0, 0.5, { loop: true, len: dur });
  A(v, 'hug', { duration: 24 }, TR + 0.4);
  A(h, 'tremble', { duration: 1.2 }, TR + 0.4);
  expr(h, 'scared', TR + 0.4); expr(v, 'scared', TR + 0.4);
  expr(h, 'neutral', TR + 2.6); expr(v, 'neutral', TR + 2.6);
  rideClock('trên cầu Phú Mỹ', t0 + 0.1, t0 + dur);
  popK('gió quá trời gió', 900, 130, 36, '#ffffff', [[t0 + 0.3, TR]], { outline: '#1d4868', olw: 9 });
  popK('xe container…', 900, 130, 36, '#ffffff', [[TR + 1.4, t0 + dur]], { outline: '#1d4868', olw: 9 });
  hold(dur);
}
{
  // 13e: an hour in, both worn out
  const S = newSet('q7e'), oy = S.oy, t0 = T, dur = 6.4;
  sky(S, '#9fd0ea', '#ffd9a0');
  circle(1080, oy + 190, 60, '#ffe08a');
  rect(-60, oy + 540, W + 120, 240, '#8f97a3');
  rect(-60, oy + 516, W + 120, 28, '#d9d2c4');
  group(scroll(t0, dur, -1300), () => {
    for (let i = 0; i < 18; i++) {
      const x = -60 + i * 190, hh = 220 + rnd(i + 8) * 190;
      rect(x, oy + 516 - hh, 130, hh, mix('#c9d6e4', '#e8e0d4', rnd(i)), { ink: true });
      for (let r = 0; r < 5; r++) for (const q of [18, 74]) rect(x + q, oy + 536 - hh + r * 46, 38, 24, '#8fb8d0', { r: 3 });
    }
  });
  group(scroll(t0, dur, -3200), () => { for (let i = 0; i < 30; i++) rect(i * 160, oy + 650, 76, 9, '#ffffff'); });
  const [h, v] = scooterRide(S, 'q7e', ['hQ7', 'vQ7']);
  A(v, 'hug', { duration: 24 }, t0);
  expr(h, 'sad', t0); expr(v, 'sad', t0);
  A(h, 'tremble', { duration: 1.6 }, t0 + 0.6); A(h, 'tremble', { duration: 1.6 }, t0 + 3.0);
  // Souls leaving
  for (const [x, y, at] of [[510, 420, 1.4], [400, 450, 2.0]]) for (let k = 0; k < 2; k++) group({ when: cycle(t0 + at, t0 + dur, 0.4, 2, k), drift: { at: r2(t0 + at), for: 4, dx: -50, dy: -170, easing: 'easeOut' } }, () => {
    const w = k ? 5 : -5;
    poly([[x, oy + y], [x - 16, oy + y - 30], [x - 20, oy + y - 64], [x, oy + y - 84], [x + 20, oy + y - 64], [x + 12 + w, oy + y - 30], [x + 14 - w, oy + y - 10]], '#ffffff', { ink: true, opacity: 0.85, depth: 3000 });
    for (const e of [-7, 7]) circle(x + e, oy + y - 60, 3, INK, { depth: 3001 });
  });
  for (const [i, [x, y]] of [[560, 420], [455, 450], [585, 452]].entries()) for (let k = 0; k < 3; k++) sweat(x + k * 3, oy + y + k * 10, 0.9, { depth: 2900, when: cycle(t0 + 0.2 + i * 0.15, t0 + dur, 0.2, 3, k) });
  cut(S, 520, 430, 1.55);
  rideClock('phút thứ 80…', t0 + 0.1, t0 + dur);
  popK('ê mông…', 930, 210, 40, '#ffffff', [[t0 + 0.8, t0 + 2.8]], { outline: '#3a5a8a', olw: 9 });
  popK('mỏi lưng…', 250, 250, 40, '#ffffff', [[t0 + 1.8, t0 + 3.8]], { outline: '#a03a6a', olw: 9 });
  for (let k = 0; k < 2; k++) popK('RÃ RỜI', 980, 330 + k * 4, 96, '#ffe14d', cycle(t0 + 3.4, t0 + dur, 0.12, 2, k), { outline: '#8a3a10', olw: 16 });
  cue('s_fail', t0 + 3.4, 0.6);
  narrateK(['"Hơn một tiếng chạy xe, người muốn rã rời."'], t0 + 2.6, [3.4]);
  hold(dur);
}

// Cảnh 14 — Nhà chị Hiếu
mark('c14');
{
  // 14a: the villa
  const S = newSet('villa'), oy = S.oy, t0 = T, dur = 4.4;
  villa(S);
  for (const [base, x, y, s, to, d] of [['hQ7', -220, 664, 1.5, 480, 0], ['vQ7', -300, 670, 1.27, 340, 0.2]]) {
    const c = castIn(S, base, { idSuffix: 'vl', x, y, scale: s, facing: 'right', expression: 'sad' });
    A(c, 'walk', { to: { x: to, y: oy + y }, duration: 2.0 }, t0 + 0.2 + d);
    A(c, 'tremble', { duration: 0.6 }, t0 + 2.3 + d);
    expr(c, 'surprised', t0 + 2.7);
    expr(c, 'happy', t0 + 3.4);
  }
  for (let k = 0; k < 2; k++) popK('lảo đảo', 330, 400 - k * 8, 34, '#ffffff', cycle(t0 + 1.0, t0 + 2.6, 0.2, 2, k), { outline: '#4a6a3a', olw: 8 });
  popK('biệt thự luôn!', 420, 400, 42, '#ffe14d', [[t0 + 2.8, t0 + dur]], { outline: '#4a2a1a', olw: 11 });
  cut(S, 560, 420, 1.15);
  cam(640, oy + 360, 1.0, 2.2, 'easeInOut', t0 + 0.1);
  pill('Nhà chị Hiếu · Gamin Coffee', 640, 56, 440, 32, '#2f6a52', t0 + 0.4, t0 + dur);
  sfx('s_birds', 0, 0.4, { loop: true, len: 20 });
  hold(dur);
}
// The family round the table, reused for the shots below
const familyTable = (id) => {
  const S = newSet(id), F = {};
  terrace(S);
  // The bench they sit on
  rect(225, S.oy + 566, 750, 20, '#9a6a42', { r: 6, ink: true, depth: 690 });
  for (const x of [250, 590, 930]) rect(x, S.oy + 586, 20, 60, '#7a5232', { ink: true, depth: 689 });
  for (const [key, base, x, s, sit, face] of [['hieu', 'hieu', 130, 1.5, 0, 'right'], ['cuong', 'cuong', 290, 1.55, 1, 'right'], ['nhung', 'nhung', 420, 1.5, 1, 'right'], ['ngoc', 'ngoc', 550, 1.45, 1, 'right'], ['h', 'hQ7', 760, 1.65, 1, 'left'], ['v', 'vQ7', 910, 1.4, 1, 'left']]) {
    F[key] = castIn(S, base, { idSuffix: id, x, y: 575, scale: s, facing: face, expression: 'happy', shadow: false });
    if (sit) A(F[key], 'sit', { duration: 40 }, T);
  }
  return [S, F];
};
const CUPS = [[240, '#ffb04a'], [370, '#b8d86a'], [500, '#c98a5a'], [700, '#ff8a6a'], [860, '#ffb04a']];
{
  // 14b: introductions
  const [S, F] = familyTable('fam1'), oy = S.oy, t0 = T, dur = 10.2;
  F.be = castIn(S, 'beNhung', { idSuffix: 'fam1', x: 1140, y: 650, scale: 1.05, facing: 'left', expression: 'happy' });
  cut(S);
  for (const [name, sub2, x, y, at] of [['chị Nhung', 'chị họ', 420, 300, 0.4], ['anh Cường', 'chồng chị Nhung', 290, 235, 0.8], ['Ngọc', 'em chị Nhung', 552, 240, 1.2], ['chị Hiếu', 'chủ nhà', 120, 300, 1.6], ['bé 9 tuổi', 'con chị Nhung', 1140, 430, 2.0]]) springIn(t0 + at, t0 + 4.2, (k, when) => {
    screenK(x - 72 * k, y - 26 * k, 144 * k, 54 * k, '#ffffff', when, { r: 12 * k, ink: true, depth: 79990 });
    popK(name, x, y - 8 * k, 24 * k, '#e0702a', when, { outline: '#ffffff', olw: 2 });
    popK(sub2, x, y + 14 * k, 16 * k, '#5a5a6a', when, { outline: '#ffffff', olw: 2 });
  });
  for (let i = 0; i < 5; i++) cue('s_pop', t0 + 0.4 + i * 0.4, 0.4);
  A(F.h, 'gesture', { duration: 1.4 }, t0 + 4.3);
  say(F.h, 'Cả nhà ơi, đây là Vân!', 1.9, { at: t0 + 4.3 });
  A(F.v, 'nod', { duration: 1.2 }, t0 + 7.9);
  say(F.v, 'Dạ, em chào anh chị!', 1.9, { at: t0 + 7.9 });
  cue('s_ooh', t0 + 6.1, 0.8);
  for (const [c, d] of [[F.nhung, 0], [F.ngoc, 0.1], [F.cuong, 0.2], [F.hieu, 0.3]]) { expr(c, 'surprised', t0 + 5.8 + d); expr(c, 'wink', t0 + 7.2 + d); A(c, 'nod', { duration: 1.0 }, t0 + 8.8 + d); }
  for (let k = 0; k < 2; k++) popK('Ồ ồ ồ~~~', 340, 170 - k * 10, 54, '#ffe14d', cycle(t0 + 6.1, t0 + 7.7, 0.14, 2, k), { outline: '#8a3a10', olw: 11 });
  popK('(chưa chính thức, đừng hỏi)', 900, 690, 28, '#ffffff', [[t0 + 6.4, t0 + dur]], { outline: '#8a5a3a', olw: 8 });
  hold(dur);
}
{
  // 14c: drinks and small talk
  const [S, F] = familyTable('fam2'), oy = S.oy, t0 = T, dur = 5.4;
  cut(S, 600, 400, 1.08);
  A(F.hieu, 'gesture', { duration: 1.4 }, t0 + 0.2);
  popK('uống gì nè?', 190, 190, 36, '#ffffff', [[t0 + 0.2, t0 + 1.8]], { outline: '#2f6a86', olw: 9 });
  CUPS.forEach(([x, f], i) => { springIn(t0 + 1.0 + i * 0.18, 9999, (k, when) => drink(x, oy + 502, 0.95 * k, f, { depth: 720, when })); cue('s_pop', t0 + 1.0 + i * 0.18, 0.4); });
  for (const [c, line, x, y, at, f] of [[F.nhung, 'bla bla', 450, 190, 2.0, '#ffd3c4'], [F.h, 'bla bla bla', 730, 150, 2.6, '#cfe4ff'], [F.cuong, 'haha', 270, 170, 3.1, '#d6f0e0'], [F.v, 'dạ~', 980, 210, 3.5, '#ffd3e2'], [F.ngoc, 'hihi', 570, 200, 4.0, '#e4d6ff']]) {
    A(c, 'nod', { duration: 0.9 }, t0 + at);
    for (let k = 0; k < 2; k++) popK(line, x, y - k * 8, 36, f, cycle(t0 + at, Math.min(t0 + dur, t0 + at + 1.3), 0.2, 2, k), { outline: '#4a3a5a', olw: 9 });
  }
  sfx('s_crowd', 1.8, 0.7, { loop: true, len: 3.6 });
  hold(dur);
}
{
  // 14d: the girl sells hair clips
  const [S, F] = familyTable('fam3'), oy = S.oy, t0 = T, dur = 6.2;
  CUPS.forEach(([x, f]) => drink(x, oy + 502, 0.95, f, { depth: 720 }));
  const be = castIn(S, 'beNhung', { idSuffix: 'fam3', x: 1380, y: 650, scale: 1.15, facing: 'left', expression: 'happy' });
  A(be, 'run', { to: { x: 1115, y: oy + 650 }, duration: 0.8 }, t0 + 0.1);
  // Her tray
  group({ drift: { at: r2(t0 + 0.1), for: 0.8, dx: -265, dy: 0, easing: 'linear' } }, () => {
    rect(1255, oy + 602, 140, 14, '#b8845a', { r: 4, ink: true, depth: 900 });
    for (let i = 0; i < 4; i++) hairClip(1274 + i * 34, oy + 586, 0.6, ['#ff6a9a', '#7a8ae8', '#ffb04a', '#6ac48a'][i], { depth: 901 });
    rect(1278, oy + 616, 94, 36, '#fff3a0', { r: 5, ink: true, stroke: INK, lw: 1.5, depth: 902 });
    text(1325, oy + 635, 'KẸP TÓC', 20, '#d9502a', { depth: 903 });
  });
  cut(S, 850, 440, 1.28);
  A(F.h, 'turn', { facing: 'right' }, t0 + 0.9);
  A(F.v, 'turn', { facing: 'right' }, t0 + 1.0);
  say(be, 'Cậu ơi, mua kẹp tóc đi!', 2.0, { at: t0 + 1.1 });
  expr(F.h, 'surprised', t0 + 1.3); expr(F.h, 'happy', t0 + 3.0);
  say(F.h, 'Lấy cậu hai cái!', 1.8, { at: t0 + 3.4 });
  A(F.h, 'nod', { duration: 1.2 }, t0 + 3.4);
  expr(F.v, 'surprised', t0 + 3.8);
  A(be, 'nod', { duration: 1.0 }, t0 + 4.6);
  cue('s_ting', t0 + 4.4, 0.8);
  popK('chốt đơn!', 1040, 220, 48, '#ffe14d', [[t0 + 4.6, t0 + dur]], { outline: '#8a3a10', olw: 11 });
  hold(dur);
}
{
  // 14e: two clips for Vân
  const S = newSet('clips'), oy = S.oy, t0 = T, dur = 5.2, end = t0 + dur, K = 3.8, hy = oy + 860 - 138 * K;
  rect(-60, oy - 60, W + 120, H + 120, '#ffe3ec');
  for (let i = 0; i < 24; i++) heart(40 + (i % 6) * 240, oy + 60 + Math.floor(i / 6) * 190, 14, '#ffcfdd');
  const v = castIn(S, 'vQ7', { idSuffix: 'cl', x: 620, y: 860, scale: K, facing: 'right', expression: 'surprised', shadow: false });
  // The clips fly in and settle in her hair
  for (const [i, [x, y, f]] of [[500, 0, '#ff6a9a'], [530, 78, '#7a8ae8']].entries()) {
    const at = t0 + 0.9 + i * 0.9, yy = hy + 70 + y;
    for (let n = 0; n < 6; n++) hairClip(x - (5 - n) * 80, yy - Math.sin((n / 5) * Math.PI) * 120, 1.5, f, { depth: 3000, when: [[at - 0.3 + n * 0.05, at - 0.25 + n * 0.05]] });
    springIn(at, end + 1, (k, when) => hairClip(x, yy, 1.9 * k, f, { depth: 3000, when }));
    for (let k = 0; k < 2; k++) for (const [dx, dy] of [[-60, -40], [58, -46], [-50, 40]]) sparkle(x + dx, yy + dy, k ? 16 : 9, '#ffe14d', { ink: true, depth: 3001, when: cycle(at + 0.1, end, 0.2, 2, k) });
    cue('s_pop', at, 0.7); cue('s_ting', at + 0.1, 0.6);
  }
  expr(v, 'happy', t0 + 2.0);
  cue('s_giggle', t0 + 3.0, 0.8);
  cut(S, 640, 380, 1.0);
  popK('2 cái kẹp', 1000, 200, 60, '#f0407a', [[t0 + 2.0, end]], { outline: '#ffffff', olw: 12 });
  popK('xinh xỉu', 1020, 290, 76, '#ff6a9a', [[t0 + 2.7, end]], { outline: '#ffffff', olw: 14 });
  for (let k = 0; k < 2; k++) popK('(cả nhà: hí hí hí)', 240, 640 - k * 6, 30, '#a0607a', cycle(t0 + 3.0, end, 0.2, 2, k), { outline: '#ffffff', olw: 8 });
  fadeK('#000000', 0, 1, end - 0.4, 0.4, 99500);
  hold(dur);
}

// Cảnh 15 — Cầu Ánh Sao: she takes his hand
mark('c15');
// Clips stay in her hair on the walking shots
const walkClips = (x, y, s) => { for (const [dx, dy, f] of [[-24, 134, '#ff6a9a'], [-21, 115, '#7a8ae8']]) hairClip(x + dx * s, y - dy * s, 0.45 * s, f, { depth: 2000 }); };
{
  // 15a: the bridge over the lake
  const S = newSet('starW'), oy = S.oy, t0 = T, dur = 5;
  const y = starWide(S, t0, dur), N = 10, x0 = 330, dx = 260;
  for (const [base, off, k] of [['hQ7', 0, 0.6], ['vQ7', 62, 0.51]]) {
    const c = castIn(S, base, { idSuffix: 'sw', x: x0 + off, y: y(x0 + off) + 2, scale: k, facing: 'right', expression: 'happy', shadow: false });
    for (let n = 0; n < N; n++) { const x = x0 + off + (dx * (n + 1)) / N; A(c, 'walk', { to: { x, y: oy + y(x) + 2 }, duration: dur / N }, t0 + (dur * n) / N); }
  }
  cut(S, 500, 400, 1.35);
  cam(640, oy + 360, 1.0, dur - 1.0, 'easeInOut', t0 + 0.1);
  fadeK('#000000', 1, 0, t0, 0.4, 99000);
  musicBed('m_love', 0.6);
  popK('CẦU ÁNH SAO', 640, 655, 60, '#ffffff', [[t0 + 0.9, t0 + dur]], { outline: '#2a2370', olw: 12 });
  hold(dur);
}
{
  // 15b: walking side by side, she glances over
  const S = newSet('starD1'), oy = S.oy, t0 = T, dur = 4.4;
  starDeck(S, t0, dur, -60);
  const h = castIn(S, 'hQ7', { idSuffix: 's1', x: 370, y: 650, scale: 1.75, facing: 'right', expression: 'happy' });
  const v = castIn(S, 'vQ7', { idSuffix: 's1', x: 560, y: 656, scale: 1.48, facing: 'right', expression: 'happy' });
  A(h, 'walk', { to: { x: 690, y: oy + 650 }, duration: dur }, t0);
  A(v, 'walk', { to: { x: 880, y: oy + 656 }, duration: dur }, t0);
  group({ drift: { at: r2(t0), for: dur, dx: 320, dy: 0, easing: 'linear' } }, () => walkClips(560, oy + 656, 1.48));
  cut(S, 540, 410, 1.15);
  cam(740, oy + 410, 1.15, dur - 0.1, 'linear', t0 + 0.05);
  expr(v, 'thinking', t0 + 1.4);
  popK('…', 800, 200, 60, '#ffffff', [[t0 + 1.4, t0 + 2.6]], { outline: '#2a2370', olw: 10 });
  expr(v, 'wink', t0 + 2.8);
  popK('(liếc)', 840, 230, 34, '#ffd3e2', [[t0 + 2.8, t0 + dur]], { outline: '#2a2370', olw: 8 });
  hold(dur);
}
{
  // 15c: close on the hands (fists only)
  const t0 = T, dur = 4.2, GRAB = t0 + 2.3, end = t0 + dur;
  const c = card((x, y) => {
    for (let i = 0; i < 18; i++) rect(x - 60, y - 60 + i * 47, W + 120, 48, mix('#141a48', '#5a4684', i / 17));
    for (let i = 0; i < 60; i++) for (let k = 0; k < 2; k++) circle(x + ((i * 197) % 1280), y + ((i * 113) % 700), 4 + (i % 3) * 3, ['#ffe9a0', '#ff9ac8', '#8fd8ff'][i % 3], { opacity: k ? 0.5 : 0.25, when: cycle(t0, end, 0.3, 2, k) });
    const H0 = (hx, hy, when) => fist(x + hx, y + hy, 4.2, '#f2c9a0', { depth: 20, when }), V0 = (vx, vy, when) => fist(x + vx, y + vy, 3.5, '#fde4d4', { depth: 30, when });
    // Hers edges nearer, backs off, then takes his
    const path = [[0, 960], [0.5, 900], [0.9, 850], [1.2, 810], [1.45, 850], [1.7, 870], [1.95, 800], [2.15, 730]];
    path.forEach(([at, vx], i) => V0(vx, 370 + (i % 2) * 12, [[t0 + at, t0 + (path[i + 1]?.[0] ?? 2.3)]]));
    for (let k = 0; k < 2; k++) H0(480, 380 + k * 14, cycle(t0, GRAB, 0.35, 2, k));
    H0(540, 380, [[GRAB, 9999]]); V0(640, 385, [[GRAB, 9999]]);
    for (let i = 0; i < 20; i++) { const a = (i / 20) * Math.PI * 2; for (let k = 0; k < 2; k++) bar(x + 600 + Math.sin(a) * 240, y + 380 - Math.cos(a) * 200, 120 + (i % 2) * 60, 9, (a * 180) / Math.PI, '#fff3a0', { depth: 10, when: cycle(GRAB, end, 0.12, 2, (k + i) % 2) }); }
    for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; group({ when: [[GRAB, 9999]], drift: { at: r2(GRAB), for: 1.4, dx: Math.sin(a) * 260, dy: -Math.cos(a) * 180, easing: 'easeOut' } }, () => heart(x + 600, y + 370, 22 + (i % 3) * 6, i % 2 ? '#ff6a9a' : '#ff9ab4', { depth: 8 })); }
  });
  cam(c.x - 30, c.y, 1.1);
  for (let k = 0; k < 2; k++) popK('thình thịch', 260, 160 - k * 8, 46, '#ffb4c8', cycle(t0 + 0.3, GRAB, 0.25, 2, k), { outline: '#2a2350', olw: 10 });
  slam('NẮM!', 900, 170, 130, '#ffe14d', GRAB, end, '#a03a5a', 20);
  cue('s_heart', t0 + 0.1, 0.8); cue('s_drum', GRAB, 0.8); cue('s_ting', GRAB + 0.1, 1);
  shake(GRAB + 0.1, 9);
  hold(dur);
}
{
  // 15d: pheeeeê
  const S = newSet('phe'), oy = S.oy, t0 = T, dur = 6.0, end = t0 + dur;
  for (let i = 0; i < 18; i++) for (let k = 0; k < 2; k++) { const a = (i / 18) * Math.PI * 2, at = (q) => [640 + Math.sin(q) * 1100, oy + 400 - Math.cos(q) * 1100]; poly([[640, oy + 400], at(a), at(a + 0.36)], ['#ffb4d0', '#ffd98a', '#c9a8f2'][(i + k) % 3], { when: cycle(t0, end, 0.5, 2, k) }); }
  for (let i = 0; i < 16; i++) group({ drift: { at: r2(t0 - rnd(i) * 3), for: 3, dx: i % 2 ? 60 : -60, dy: -860, easing: 'linear', loop: true } }, () => heart(40 + i * 82, oy + 800, 16 + (i % 4) * 8, i % 2 ? '#ff5a8a' : '#ffffff', { opacity: 0.85 }));
  const h = castIn(S, 'hQ7', { idSuffix: 'ph', x: 580, y: 760, scale: 2.7, facing: 'right', expression: 'surprised', shadow: false });
  A(h, 'tremble', { duration: 0.9 }, t0);
  expr(h, 'happy', t0 + 1.0);
  A(h, 'move', { to: { x: 580, y: oy + 660 }, duration: 3.4, easing: 'easeInOut' }, t0 + 1.0);
  cut(S);
  // The word grows longer and longer
  for (let n = 0; n < 12; n++) popK('PH' + 'Ê'.repeat(n + 1), 640, 110, 104, '#f0407a', [[t0 + 1.0 + n * 0.28, n === 11 ? end : t0 + 1.28 + n * 0.28]], { outline: '#ffffff', olw: 18 });
  popK('(hồn bay khỏi quận 7)', 1000, 560, 34, '#8a3a6a', [[t0 + 2.4, end]], { outline: '#ffffff', olw: 8 });
  cue('s_dream', t0 + 0.8, 0.7);
  musicBed('m_love', 0.5);
  narrateK(['"Lần này, Vân là người nắm tay trước."'], t0 + 1.6, [3.2]);
  hold(dur);
}
{
  // 15e: hand in hand; he floats along like a balloon
  const S = newSet('starD2'), oy = S.oy, t0 = T, dur = 4.4;
  starDeck(S, t0, dur, -60);
  const h = castIn(S, 'hQ7', { idSuffix: 's2', x: 370, y: 600, scale: 1.75, facing: 'right', expression: 'happy', shadow: false, hideHand: 'front' });
  const v = castIn(S, 'vQ7', { idSuffix: 's2', x: 528, y: 656, scale: 1.48, facing: 'right', expression: 'happy', hideHand: 'back' });
  A(v, 'walk', { to: { x: 848, y: oy + 656 }, duration: dur }, t0);
  for (let n = 0; n < 5; n++) A(h, 'move', { to: { x: 370 + 64 * (n + 1), y: oy + (n % 2 ? 602 : 580) }, duration: 0.88, easing: 'linear' }, t0 + n * 0.88);
  // Joined hands between them, in place of his front hand and her back one
  group({ drift: { at: r2(t0), for: dur, dx: 320, dy: 0, easing: 'linear' } }, () => {
    circle(445, oy + 566, 14, '#f2c9a0', { ink: true, depth: 1500 });
    circle(458, oy + 568, 12, '#fde4d4', { ink: true, depth: 1501 });
  });
  group({ drift: { at: r2(t0), for: dur, dx: 320, dy: 0, easing: 'linear' } }, () => walkClips(528, oy + 656, 1.48));
  for (let i = 0; i < 8; i++) group({ when: [[t0, t0 + dur]], drift: { at: r2(t0 - i * 0.3), for: 2.4, dx: -200 - i * 10, dy: -260, easing: 'linear', loop: true } }, () => heart(480, oy + 420, 10 + (i % 3) * 5, i % 2 ? '#ff6a9a' : '#ff9ab4', { depth: 3000 }));
  cut(S, 540, 410, 1.15);
  cam(740, oy + 390, 1.15, dur - 0.1, 'linear', t0 + 0.05);
  popK('(đang bay)', 300, 640, 34, '#ffffff', [[t0 + 1.0, t0 + dur]], { outline: '#2a2370', olw: 8 });
  fadeK('#000000', 0, 1, t0 + dur - 0.4, 0.4, 99500);
  hold(dur);
}

// Cảnh 16 — Ngày 2/5
mark('c16');
{
  // 16a: the ride home
  const S = newSet('ride12'), oy = S.oy, t0 = T, dur = 5.4;
  sky(S, '#14183c', '#4a4080'); stars(S, 30, 200); circle(1030, oy + 110, 32, '#fff4c2');
  rect(-60, oy + 540, W + 120, 240, '#454862'); rect(-60, oy + 520, W + 120, 22, '#6a6d86');
  group(scroll(t0, dur, -900), () => { for (let i = 0; i < 20; i++) { rect(-40 + i * 120, oy + 350, 110, 170, '#2c3060'); rect(-22 + i * 120, oy + 376, 24, 28, '#ffe2a0', { opacity: 0.75 }); rect(26 + i * 120, oy + 430, 24, 28, '#565c90'); } });
  group(scroll(t0, dur, -2200), () => { for (let i = 0; i < 9; i++) streetLamp(140 + i * 420, oy + 530, 310, 0); });
  group(scroll(t0, dur, -2900), () => { for (let i = 0; i < 28; i++) rect(i * 160, oy + 650, 76, 8, '#d9dbe6'); });
  const [h, v] = scooterRide(S, 'b', ['hQ7', 'vQ7']);
  A(v, 'hug', { duration: 24 }, t0 - 3);
  cut(S, 520, 430, 1.6);
  fadeK('#000000', 1, 0, t0, 0.3, 99000);
  sfx('s_scooter', 0, 0.22, { loop: true, len: dur });
  say(v, '2/5 là sinh nhật Vân đó.', 2.8, { at: t0 + 0.9 });
  musicBed('m_main', 0.16);
  popK('(nói như tiện miệng)', 250, 500, 26, '#ffd3e2', [[t0 + 2.2, t0 + 4.0]], { outline: '#1d2248', olw: 7 });
  expr(h, 'surprised', t0 + 3.9);
  popK('!!!', 660, 130, 80, '#ffe14d', [[t0 + 4.0, t0 + dur]], { outline: '#4a2a1a', olw: 12 }); cue('s_pop', t0 + 4.0, 0.7);
  hold(dur);
}
{
  // 16b: calendars for eyes
  const S = newSet('calEyes'), oy = S.oy, t0 = T, dur = 7.2, end = t0 + dur;
  rect(-60, oy - 60, W + 120, H + 120, '#ffd9c4');
  for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2, at = (q) => [600 + Math.sin(q) * 1100, oy + 400 - Math.cos(q) * 1100]; for (let k = 0; k < 2; k++) poly([[600, oy + 400], at(a + k * 0.17), at(a + 0.17 + k * 0.17)], k ? '#ffc4a8' : '#ffe6d4', { when: cycle(t0, end, 0.18, 2, 0).map(([p, q]) => [p, q]).concat(cycle(t0, end, 0.18, 2, 1)) }); }
  const HX = 520, HY = 850, K = 4.6;
  const h = castIn(S, 'hQ7', { idSuffix: 'cal', x: HX, y: HY, scale: K, facing: 'right', expression: 'surprised', shadow: false });
  A(h, 'tremble', { duration: 1.0 }, t0); A(h, 'tremble', { duration: 2 }, t0 + 2.0);
  // Helmet stays on
  helmet(HX + 8, oy + HY - 116 * K, 1.0 * K, '#4a7bd0', { depth: 970 });
  const lens = [[HX - 14, 0], [HX + 118, 0]], LY = oy + HY - 100 * K;
  const C0 = t0 + 0.6, calendar = (x, y, w, k, when, ringAt) => {
    const ww = w * k, hh = ww * 1.08, o = { when, depth: 3000 };
    rect(x - ww / 2, y - hh / 2, ww, hh, '#ffffff', { r: 8 * k, ink: true, lw: 3, stroke: INK, ...o }); rect(x - ww / 2, y - hh / 2, ww, hh * 0.26, '#e0402a', { r: 8 * k, ink: true, lw: 3, stroke: INK, ...o });
    text(x, y - hh * 0.36, 'THÁNG 5', ww * 0.16, '#ffffff', o);
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const n = r * 4 + c + 1; text(x - ww * 0.34 + c * ww * 0.225, y - hh * 0.1 + r * hh * 0.2, String(n), ww * (n === 2 ? 0.19 : 0.12), n === 2 ? '#e0302a' : '#6a6a7a', o); }
    if (ringAt) { const N = 14, cx = x - ww * 0.115, cy = y - hh * 0.1, rr = ww * 0.13; for (let i = 0; i < N; i++) { const a = (i / N) * Math.PI * 2; circle(cx + Math.sin(a) * rr, cy - Math.cos(a) * rr, ww * 0.022, '#e0302a', { depth: 3001, when: [[ringAt + i * 0.03, end]] }); } }
  };
  for (const [i, [x]] of lens.entries()) { springIn(C0 + i * 0.08, C0 + 0.9, (k, when) => calendar(x, LY, 122, k, when)); calendar(x, LY, 122, 1, [[C0 + 0.9, end]], C0 + 1.0); }
  cue('s_ting', C0, 0.8); cue('s_pop', C0 + 1.0, 0.6);
  cut(S, 640, 480, 1.05);
  // Big 2/5
  springIn(t0 + 1.5, end, (k, when) => { rect(1000 - 130 * k, oy + 300 - 130 * k, 260 * k, 270 * k, '#ffffff', { r: 18, ink: true, depth: 3100, when }); rect(1000 - 130 * k, oy + 300 - 130 * k, 260 * k, 74 * k, '#e0402a', { r: 18, ink: true, depth: 3101, when }); text(1000, oy + 300 - 92 * k, 'SINH NHẬT VÂN', 25 * k, '#ffffff', { depth: 3102, when }); text(1000, oy + 300 + 42 * k, '2/5', 110 * k, '#e0302a', { depth: 3102, when }); });
  const M = t0 + 3.0;
  screenK(-20, 520, W + 40, 200, '#3a1030', [[M, end]], { depth: 79000, opacity: 0.75 });
  slam('TỎ TÌNH LẦN 2', 640, 575, 92, '#ffe14d', M, end, '#8a1410', 18);
  slam('CHỐT NGÀY', 640, 665, 70, '#ffffff', M + 0.8, end, '#8a1410', 16);
  cue('s_drum', M, 1); cue('s_drum', M + 0.8, 0.9); shake(M + 0.1, 9); shake(M + 0.9, 9);
  expr(h, 'fierce', M + 0.2);
  fadeK('#000000', 0, 1, end - 0.5, 0.5, 99500);
  hold(dur);
}

// ======================= Hồi 4 — Đèn xanh =======================

// Cảnh 17 — Không hẹn mà gặp (3:28–3:38)
mark('c17');
{
  // 17a: today's calendar leaf
  const S = newSet('leaf13'), oy = S.oy, t0 = T, dur = 2.2, end = t0 + dur;
  rect(-60, oy - 60, W + 120, H + 120, '#fdf0dc'); for (let i = 0; i < 12; i++) rect(i * 120 - 20, oy - 60, 4, H + 120, '#f5e2c4');
  rect(410, oy + 90, 460, 520, '#c9a27a', { r: 18, ink: true }); circle(640, oy + 108, 11, '#8a94a3', { ink: true });
  for (let i = 3; i >= 0; i--) rect(440 + i * 3, oy + 140 + i * 4, 400, 440, '#ffffff', { r: 6, ink: true, stroke: INK, lw: 1.6 });
  // Yesterday's leaf tears off
  text(640, oy + 200, 'HÔM NAY', 62, '#e0402a'); rect(470, oy + 246, 340, 4, '#f0b8a8');
  springIn(t0 + 0.75, 9999, (k, when) => { text(640, oy + 390, 'KHÔNG HẸN', 58 * k, '#3b3b48', { when }); });
  text(640, oy + 520, '(chưa tới 2/5)', 30, '#8a8a9a');
  group({ drift: { at: r2(t0 + 0.35), for: 0.8, dx: 420, dy: 640, easing: 'easeIn' }, when: [[t0, t0 + 1.2]] }, () => { rect(440, oy + 140, 400, 440, '#ffffff', { r: 6, ink: true }); text(640, oy + 200, 'HÔM QUA', 62, '#9a9aaa'); text(640, oy + 390, 'CHỐT NGÀY!', 62, '#e0402a'); });
  cut(S, 640, 360, 1.15); musicBed('m_main', 0.16); cue('s_paper', t0 + 0.35, 0.6);
  fadeK('#000000', 1, 0, t0, 0.35, 99000);
  pill('Hôm sau', 190, 80, 190, 34, '#e0702a', t0 + 0.2, end);
  hold(dur);
}
{
  // 17b: slides at home, then the phone
  const S = newSet('desk13'), oy = S.oy, t0 = T, PH = t0 + 2.9, UP = t0 + 5.8, dur = 7.8, end = t0 + dur;
  rect(-60, oy - 60, W + 120, H + 120, '#e7edf6'); rect(-60, oy + 560, W + 120, 220, '#b8c4d6'); rect(-60, oy + 548, W + 120, 12, '#a3b1c6');
  rect(60, oy + 80, 220, 190, '#ffffff', { r: 8, ink: true }); rect(72, oy + 92, 196, 166, '#bfe6fb'); cloud(150, oy + 170, 0.6, '#ffffff'); rect(166, oy + 92, 8, 166, '#ffffff');
  pottedPlant(120, oy + 560, 1.1);
  const h = castIn(S, 'hHome', { idSuffix: '13', x: 420, y: 590, scale: 1.8, facing: 'right', expression: 'fierce' });
  A(h, 'sit', { duration: r2(UP - t0) }, t0);
  // Desk
  rect(230, oy + 512, 620, 28, '#c98f5e', { r: 8, ink: true, depth: 700 }); for (const x of [260, 790]) rect(x, oy + 540, 28, 170, '#a06f42', { ink: true, depth: 699 });
  rect(530, oy + 494, 190, 18, '#9aa3b0', { r: 5, ink: true, depth: 702 });
  const open = [[0, UP]], shut = [[UP, 9999]];
  poly([[702, oy + 496], [722, oy + 496], [776, oy + 346], [760, oy + 342]], '#2a2f3a', { ink: true, depth: 703, when: open }); poly([[700, oy + 492], [752, oy + 350], [762, oy + 346], [710, oy + 494]], '#9fd8ff', { depth: 704, when: open });
  rect(528, oy + 480, 194, 15, '#2a2f3a', { r: 5, ink: true, depth: 703, when: shut });
  // What is on the screen
  const tw = [[t0 + 0.3, UP]];
  
  rect(716, oy + 36, 400, 290, '#2a2f3a', { r: 16, ink: true, depth: 801, when: tw }); rect(732, oy + 52, 368, 258, '#fff8fb', { depth: 802, when: tw }); rect(732, oy + 52, 368, 58, '#e0304a', { depth: 803, when: tw });
  text(916, oy + 83, 'OPERATION 2/5', 36, '#ffffff', { depth: 804, when: tw });
  [['1. Bánh kem 2 tầng', '#f28fb1'], ['2. Nến xếp hình tim', '#f2994a'], ['3. Lời thoại (bản 14)', '#4a90d9'], ['4. Dự phòng: bỏ chạy', '#5aa64a']].forEach(([l, f], i) => { const w = [[t0 + 0.7 + i * 0.5, UP]]; heart(762, oy + 146 + i * 46, 10, f, { depth: 804, when: w }); text(786, oy + 146 + i * 46, l, 27, '#3b3b48', { align: 'left', depth: 804, when: w }); });
  // Typing hands
  for (let k = 0; k < 2; k++) for (const x of [560, 600]) circle(x, oy + 488 - ((x > 570) === !!k ? 8 : 0), 15, '#f2c9a0', { ink: true, depth: 705, when: cycle(t0, PH, 0.12, 2, k) });
  cue('s_typing', t0 + 0.2, 0.4, { loop: true, len: 2.5 });
  cut(S);
  // Phone on the desk
  for (let k = 0; k < 2; k++) rect(296 + k * 8, oy + 498, 84, 14, '#2b2d33', { r: 5, ink: true, depth: 705, when: k ? cycle(PH, PH + 1.2, 0.06, 2, 1) : [[0, PH], ...cycle(PH, PH + 1.2, 0.06, 2, 0), [PH + 1.2, 9999]] });
  for (let k = 0; k < 2; k++) popK('rè rè', 180, 420 - k * 8, 40, '#4a6a9a', cycle(PH, PH + 1.2, 0.15, 2, k), { olw: 9 });
  cue('s_vibrate', PH, 0.8); expr(h, 'surprised', PH + 0.4);
  const bx = 110, by = 110;
  springIn(PH + 0.6, UP + 0.2, (k, when) => { rect(bx + 290 - 290 * k, oy + by + 60 - 60 * k, 580 * k, 130 * k, '#ffd3e2', { r: 24, ink: true, depth: 900, when }); poly([[bx + 250, oy + by + 124], [bx + 310, oy + by + 124], [bx + 280, oy + by + 168]], '#ffd3e2', { depth: 901, when }); text(bx + 290, oy + by + 34, 'Vân', 26 * k, '#c0507a', { depth: 902, when }); text(bx + 290, oy + by + 72, 'Bạn Vân bể kèo rồi.', 34 * k, '#2f2f3a', { depth: 902, when }); text(bx + 290, oy + by + 108, 'Đi công viên không?', 34 * k, '#2f2f3a', { depth: 902, when }); });
  cue('s_bubble', PH + 0.6, 0.6);
  // Up and out
  A(h, 'jump', { duration: 0.6 }, UP - 0.1); expr(h, 'happy', UP - 0.1);
  popK('BỘP!', 660, 330, 110, '#ffe14d', [[UP, UP + 0.9]], { outline: '#8a3a10', olw: 18 }); cue('s_slam', UP, 1);
  for (let i = 0; i < 8; i++) { const a = -0.2 - i * 0.36; group({ drift: { at: r2(UP), for: 0.4, dx: Math.cos(a) * 120, dy: Math.sin(a) * 70, easing: 'easeOut' }, when: [[UP, UP + 0.5]] }, () => circle(625, oy + 486, 12, '#ffffff', { ink: true, stroke: '#9aa3b0', lw: 1.5, depth: 720 })); }
  shake(UP + 0.03, 8);
  A(h, 'run', { to: { x: 1500, y: oy + 590 }, duration: 0.8 }, UP + 0.75); popK('vèo!', 980, 420, 56, '#4a90d9', [[UP + 1.1, end]], { olw: 10 }); cue('s_whoosh', UP + 0.8, 0.7);
  hold(dur);
}


// Cảnh 18 — Vân đồng ý (3:38–3:56)
mark('c18');
{
  const S = newSet('park14'), oy = S.oy, t0 = T, G0 = t0 + 2.4, G1 = t0 + 7.6;
  park(S, G0, G1, false, BEN.v - 36); leaves(S, t0 + 3, t0 + 14);
  const [h, v] = benchPair(S, '14');
  cut(S); musicBed('m_main', 0.1);
  fadeK('#ffffff', 1, 0, t0, 0.4, 99000);
  // Sunset: cicadas
  for (let k = 0; k < 2; k++) popK('ve ve ve ve', 690, 110 - k * 6, 36, '#ffffff', cycle(t0 + 0.4, G0 + 0.6, 0.12, 2, k), { outline: '#3a6a3a', olw: 8 });
  cue('s_cicada', t0 + 0.2, 0.4, { loop: true, len: 14 });
  expr(h, 'happy', t0); expr(v, 'happy', t0);
  pill('17:00 · công viên Gia Định', 640, 640, 480, 30, '#8a3a5a', t0 + 0.4, G0 + 0.4);
  // They chat from the moment they sit down until night has fallen
  for (const [c, line, at, d, move] of [[h, 'Bla bla bla…', 0.4, 1.1, 'gesture'], [v, 'Ừa, bla bla!', 1.6, 1.1, 'nod'], [h, 'Bla bla, rồi bla bla…', 3.1, 1.3, 'gesture'], [v, 'Thiệt hả?', 5.4, 0.9, 'nod'], [h, 'Thiệt. Bla bla bla!', 6.45, 1.1, 'nod']]) { A(c, move, { duration: 1.0 }, t0 + at); say(c, line, d, { at: t0 + at }); }
  for (let k = 0; k < 3; k++) popK('trời tối dần' + '.'.repeat(k + 1), 640, 655, 28, '#ffe9c0', cycle(G0 + 1.0, G1, 0.4, 3, k), { outline: '#2a2350', olw: 8 });
  hold(8.2);
  // Closer, still chatting
  cut(S, 635, 420, 1.55);
  A(v, 'turn', { facing: 'left' }, T); expr(v, 'happy', T); expr(h, 'happy', T);
  A(h, 'gesture', { duration: 1.0 }, T + 0.1); popK('haha', 400, 170, 36, '#ffffff', [[T + 0.15, T + 0.95]], { outline: '#2a2350', olw: 9 });
  A(v, 'nod', { duration: 0.9 }, T + 1.0); say(v, 'Ừa, bla bla!', 1.4, { at: T + 1.05 }); cue('v07', T + 1.05);
  expr(h, 'neutral', T + 2.5); A(v, 'turn', { facing: 'right' }, T + 2.5);
  hold(2.6);
  // Vân, close
  cut(S, 760, 420, 1.9);
  const C = T;
  expr(v, 'thinking', C);
  popK('…', 640, 170, 90, '#ffffff', [[C + 0.1, C + 0.7]], { outline: '#8a5a2a', olw: 10 });
  A(v, 'turn', { facing: 'left' }, C + 0.7);
  expr(v, 'happy', C + 0.9);
  say(v, 'Vụ làm người yêu đó…', 1.8, { at: C + 0.8 });
  say(v, 'Vân đồng ý.', 2.0, { at: C + 3.1 });
  for (const x of [-34, 6]) ellipse(BEN.v + x - 8, oy + 424, 12, 6, '#ff8aa0', { opacity: 0.75, depth: 1200, when: [[C + 3.0, C + 20]] });
  musicBed('m_love', 0.22, C + 2.9); cue('s_ting', C + 3.1, 0.5);
  hold(5.1);
  // Hoàng freezes
  cut(S, 500, 420, 2.1);
  const F = T;
  expr(h, 'surprised', F);
  rect(-60, oy - 60, W + 120, H + 120, '#8fa8c8', { opacity: 0.45, depth: 2600, when: [[F + 0.2, F + 1.5]] });
  popK('ĐỨNG HÌNH', 960, 250, 72, '#cfeaff', [[F + 0.35, F + 1.5]], { outline: '#24466a', olw: 16 }); cue('s_freeze', F + 0.2, 0.8);
  hold(1.5);
  // The plan falls apart
  {
    const P = T, BOOM = P + 0.7, dur = 2.0, N = 12, M = 14, q = 30;
    const c = card((x, y) => {
      rect(x - 40, y - 40, W + 80, H + 80, '#1e2440'); for (let i = 0; i < 30; i++) rect(x + rnd(i) * 1280, y + rnd(i + 50) * 720, 6, 6, '#3a4470');
      const fx = x + 640 - (N * q) / 2, fy = y + 360 - (M * q) / 2, pre = [[0, BOOM]];
      rect(fx, fy, N * q, M * q, '#ffffff', { ink: true, lw: 4, when: pre }); rect(fx, fy, N * q, 90, '#e0304a', { when: pre }); poly([[fx + N * q - 70, fy], [fx + N * q, fy + 70], [fx + N * q - 70, fy + 70]], '#ffd3da', { ink: true, when: pre });
      text(x + 640, y + 330, 'OPERATION', 52, '#3b3b48', { when: pre }); text(x + 640, y + 410, '2/5', 88, '#e0304a', { when: pre }); text(x + 640, y + 500, '.pptx', 34, '#8a8a9a', { when: pre });
      for (let k = 0; k < 2; k++) rect(fx + (k ? 8 : -8), fy + 180, N * q, 14, '#7dfff0', { opacity: 0.8, when: cycle(P + 0.4, BOOM, 0.06, 2, k) });
      for (let r = 0; r < M; r++) for (let col = 0; col < N; col++) {
        const a = Math.atan2(r - M / 2 + 0.5, col - N / 2 + 0.5), v2 = 160 + rnd(r * 17 + col) * 380, f = r < 3 ? '#e0304a' : (r * 5 + col * 3) % 7 === 0 ? '#3b3b48' : (r * 3 + col) % 9 === 0 ? '#ffd3da' : '#ffffff';
        group({ when: [[BOOM, P + dur + 0.1]], drift: { at: r2(BOOM), for: 1.4, dx: r2(Math.cos(a) * v2), dy: r2(Math.sin(a) * v2 * 0.7 + 90), easing: 'easeOut' } }, () => rect(fx + col * q, fy + r * q, q - 1, q - 1, f));
      }
    });
    cam(c.x, c.y, 1);
    popK('RẮC!', 640, 120, 100, '#ffe14d', [[BOOM, BOOM + 0.8]], { outline: '#8a3a10', olw: 18 }); cue('s_crash', BOOM, 1); shake(BOOM, 10);
    hold(dur);
  }
  {
    const P = T, dur = 2.1, end = P + dur;
    const c = card((x, y) => { for (let k = 0; k < 2; k++) for (let i = 0; i < 24; i++) { const p = (z) => { const a = (z / 24) * Math.PI * 2; return [x + 640 + Math.sin(a) * 733, y + 360 - Math.cos(a) * 733]; }; poly([[x + 640, y + 360], p(i), p(i + 1)], (i + k) % 2 ? '#e0304a' : '#ffd23f', { when: cycle(P, end, 0.14, 2, k) }); } });
    cam(c.x, c.y, 1);
    slam('PLOT TWIST!', 640, 340, 150, '#ffffff', P + 0.05, end, '#2b1a3a', 26); cue('s_drum', P + 0.05, 1); shake(P + 0.15, 12);
    slam('(người nói ra lại là Vân)', 640, 470, 42, '#ffe9a0', P + 0.7, end, '#2b1a3a', 12);
    hold(dur);
  }
}

// Cảnh 19 — Anh – em (3:56–4:10)
mark('c19');
{
  const S = newSet('park15'), oy = S.oy, t0 = T;
  park(S, 0, 0, true, 686); leaves(S, t0, t0 + 16);
  const [h, v] = benchPair(S, '15', 720);
  expr(h, 'surprised', t0); expr(v, 'happy', t0);
  cut(S, 690, 420, 1.7); musicBed('m_love', 0.2);
  // One finger up
  springIn(t0 + 0.2, t0 + 5.2, (k, when) => {
    const o = { ink: true, depth: 1301, when };
    rect(646 - 10, oy + 394 + 40 - 40 * k, 19, 46 * k, '#fde4d4', { r: 9, ...o });
    fist(646, oy + 446, 1.05 * k, '#fde4d4', { depth: 1302, when });
  });
  say(v, 'Nhưng mà từ giờ phải xưng anh – em.', 2.8, { at: t0 + 0.3 });
  say(v, 'Không gọi tên nữa.', 1.8, { at: t0 + 3.3 });
  for (let k = 0; k < 2; k++) bar(618 + (k ? 34 : -34), oy + 340, 22, 5, k ? 40 : -40, '#ffe14d', { depth: 1303, when: cycle(t0 + 0.6, t0 + 5.2, 0.4, 2, 0) });
  hold(5.2);
  // Name board
  {
    const P = T, dur = 3.6;
    const c = card((x, y) => {
      rect(x - 60, y - 60, W + 120, H + 120, '#ffe3ec'); for (let i = 0; i < 24; i++) heart(x + 40 + (i % 6) * 240, y + 60 + Math.floor(i / 6) * 190, 14, '#ffcfdd');
      const strike = (cx, cy, w, t) => { for (let i = 0; i < 6; i++) bar(x + cx - w / 2, y + cy + 20, (w * (i + 1)) / 6, 16, 84, '#e0304a', { ink: true, depth: 20, when: [[t + i * 0.04, i === 5 ? 9999 : t + (i + 1) * 0.04]] }); cue('s_swipe', t, 0.8); };
      text(x + 320, y + 190, 'CHỊ', 120, '#8a8a9a', { outline: '#ffffff', olw: 12, depth: 10 }); text(x + 320, y + 285, '(tập 1)', 28, '#b08a9a', { depth: 10 });
      text(x + 960, y + 190, 'VÂN', 120, '#8a8a9a', { outline: '#ffffff', olw: 12, depth: 10 }); text(x + 960, y + 285, '(tập 2, 3)', 28, '#b08a9a', { depth: 10 });
      strike(320, 190, 280, P + 0.5); strike(960, 190, 320, P + 1.1);
      springIn(P + 1.8, 9999, (k, when) => { text(x + 640, y + 490, 'EM', 330 * k, '#f0407a', { outline: '#ffffff', olw: 26, depth: 30, when }); });
      for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; group({ when: [[P + 1.9, 9999]], drift: { at: r2(P + 1.9), for: 0.6, dx: Math.sin(a) * 160, dy: -Math.cos(a) * 60, easing: 'easeOut' } }, () => heart(x + 640 + Math.sin(a) * 260, y + 480 - Math.cos(a) * 130, 18, i % 2 ? '#ff6a9a' : '#ffb04a', { depth: 25 })); }
    });
    cam(c.x, c.y, 1); cue('s_ting', P + 1.8, 0.9);
    hold(dur);
  }
  // Hoàng blushes; Vân hides a smile
  inSet(S); cut(S, 600, 420, 1.75);
  const B = T;
  expr(h, 'scared', B);
  for (const [x, rx] of [[BEN.h - 12, 15], [BEN.h + 58, 9]]) ellipse(x, oy + 408, rx, 10, '#ff5a5a', { opacity: 0.7, depth: 1200, when: [[B, 9999]] });
  for (let k = 0; k < 2; k++) { const when = cycle(B + 0.1, B + 5.2, 0.16, 2, k), hx = 458 + k * 10, hy = oy + 338 - k * 5; fist(hx, hy, 0.95, '#f2c9a0', { depth: 1250, when }); }
  for (let k = 0; k < 2; k++) popK('gãi gãi', 250, 200 - k * 8, 34, '#ffffff', cycle(B + 0.2, B + 2.0, 0.2, 2, k), { outline: '#8a4a2a', olw: 8 });
  for (let k = 0; k < 3; k++) circle(BEN.h - 40 + k * 34, oy + 316 - k * 6, 12, '#ffffff', { opacity: 0.8, depth: 1200, when: cycle(B, B + 4, 0.3, 3, k) });
  say(h, 'Ừ… e-em.', 2.2, { at: B + 0.4 });
  A(v, 'turn', { facing: 'right' }, B + 2.4); expr(v, 'happy', B + 2.4);
  for (const x of [6, 40]) ellipse(720 + x, oy + 424, 12, 6, '#ff8aa0', { opacity: 0.75, depth: 1200, when: [[B + 2.5, 9999]] });
  popK('hi hi', 980, 190, 36, '#ffd3e2', [[B + 2.8, B + 5.2]], { outline: '#a03a6a', olw: 9 });
  popK('(giấu cười)', 1010, 620, 28, '#ffffff', [[B + 2.9, B + 5.2]], { outline: '#8a4a2a', olw: 8 });
  hold(5.2);
}

// Cảnh 20 — Đèn hoá trái tim (4:10–4:23)
mark('c20');
{
  const S = newSet('park16'), oy = S.oy, t0 = T, HEART = t0 + 1.6;
  park(S, 0, 0, true); leaves(S, t0, t0 + 16, 10);
  const [h, v] = benchPair(S, '16', 720);
  expr(h, 'happy', t0); expr(v, 'happy', t0);
  cut(S, 640, 400, 1.35); cam(640, oy + 360, 1.0, 2.1, 'easeInOut', t0 + 0.2);
  // She scoots closer
  A(v, 'move', { to: { x: 610 }, duration: 1.4, easing: 'easeInOut' }, t0 + 4.2);
  light('heart', HEART); cue('s_ting', HEART, 1);
  for (let i = 0; i < 9; i++) group({ when: [[t0 + 5.6, 9999]], drift: { at: r2(t0 + 5.6 + (i % 3) * 0.9), for: 2.7, dx: (i % 2 ? 40 : -40), dy: -260, easing: 'linear', loop: true } }, () => heart(470 + i * 24, oy + 320, 10 + (i % 3) * 4, i % 2 ? '#ff6a9a' : '#ff9ab4', { depth: 3000, opacity: 0.85 }));
  musicBed('m_love', 0.3);
  narrateK(['"Hoàng lên kế hoạch tỏ tình hai lần.', 'Cuối cùng, người nói ra lại là Vân."'], t0 + 2.4, [2.8, 2.9]);
  hold(6.8);
  // Hold the frame, then the title
  cut(S);
  slam('Còn tiếp…', 640, 170, 96, '#ffffff', T + 1.8, T + 6.2, '#a03a5a', 18); cue('s_ting', T + 1.8, 0.8);
  fadeK('#000000', 0, 1, T + 5.2, 0.9, 99500, 14);
  hold(6.2);
}

drawLights(T + 0.3);
writeFilm(EPISODE, { title: 'Tập 4: Đèn xanh', outScale: 1.5 });

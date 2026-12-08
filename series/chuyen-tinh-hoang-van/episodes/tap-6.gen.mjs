// "Chuyện tình Hoàng & Vân", Tập 6: Nón đôi và tin nhắn đã gửi.
// Usage: node series/chuyen-tinh-hoang-van/episodes/tap-6.gen.mjs
import {
  loadAudio, T, A, popK, springIn, screenK, inSet, rect, INK, circle, heart, tint, poly, W, H, ellipse, text,
  pottedPlant, newSet, cloud, castIn, musicBed, cut, fadeK, expr, cue, r2, cycle, sfx, hold, bar, CAM, shake, card,
  sparkle, cam, narrateK, rnd, group, tree, say, writeFilm, keep, setCur, vanRoom, VBED, VOICE, thoughtFrame, bed, hoangRoom, HROOM,
  mark, scooter, DUR, actions,
} from '../kit/index.mjs';
import { sweat, line, helmet, anger } from '../kit/assets/effects.mjs';
import { sky, scroll, scooterRide } from '../kit/assets/saigon.mjs';
import * as nhaHoang from '../kit/places/nha-hoang.mjs';
import { DOORX, SEAT, KITCHEN, HB } from '../kit/places/nha-hoang.mjs';

const EPISODE = 'tap-6';
loadAudio(EPISODE, {
  'Có một kỳ thi còn căng hơn thi đại học.': 'n01',
  'Đó là lần đầu gặp bố mẹ người yêu.': 'n02',
  'Kỳ thi khó nhất, hóa ra lại là bữa ăn ngon nhất.': 'n03',
  'Cuối tuần này em về nhà anh, ra mắt bố mẹ nha.': 'h01',
  'Bố ơi, đừng kể nữa mà!': 'h02',
  'Dạ con chào cô chú…': 'v01',
  'Dạ con tên Vân…': 'v02',
  'Dạ con làm kế toán…': 'v03',
  'Dạ con biết rửa chén…': 'v16',
  'D-dạ… con chào cô chú ạ!': 'v04',
  'Ngon quá cô ơi!': 'v05',
  'Đi mua nón đôi không em?': 'h03',
  'Cặp này!': 'h04',
  'Vân hả con? Vô nhà đi con, ngoài đó nắng quá!': 'm01',
  'Mẹ nấu từ sáng, con ăn thử coi vừa miệng không.': 'm02',
  // Act 3
  'Yêu nhau, hiểu nhau, nón cũng đã đội chung.': 'n04',
  'Nhưng yêu nhau đâu có nghĩa là không giận.': 'n05',
  'Đôi khi chỉ một câu nhắn tin thôi cũng đủ thành bão.': 'n06',
  'Sốt thì sốt, nhưng không cho người yêu biết.': 'n07',
  'Sĩ diện đàn ông mà.': 'n08',
  'Người đang sốt thì không nên suy nghĩ.': 'n09',
  'Tiếc là Hoàng không biết điều đó.': 'n10',
  'Anh ổn mà, đang nghỉ ngơi thôi.': 'h05',
  'Hay là em thích tự đi, chỉ sợ mình buồn nên mới để mình chở?': 'h06',
  'Em thích tự đi làm thì lần sau anh không chở nữa.': 'h07',
  'Em chán rồi?': 'h08',
  'Mình lỡ lời à?': 'h09',
  'Hay em muốn dừng?': 'h10',
  'Em đi làm chưa?': 'h11',
  'Em ăn sáng chưa?': 'h12',
  'Em không trả lời, anh lo quá…': 'h13',
  'Mà anh… đang sốt.': 'h14',
  'Hôm nay anh sao rồi?': 'v07',
  'Mai em có việc, em tự đi làm nha anh.': 'v08',
  'Anh làm gì vậy?': 'v09',
  'Em bận quá nên quên trả lời!': 'v10',
  'Em vẫn muốn anh chở mà.': 'v11',
  'Ốm mà không nói em!': 'v12',
  'Uống thuốc chưa?': 'v13',
  // Act 4
  'Lần giận thứ hai còn oái oăm hơn.': 'n11',
  'Lần này không ai nói sai câu nào cả.': 'n12',
  'Một người nhắn mà không ai nhận.': 'n13',
  'Một người chờ mà nhất quyết không hỏi.': 'n14',
  'Trưa nay em ăn gì vậy?': 'h15',
  'Em bận lắm hả?': 'h16',
  'Vân giận chuyện gì?': 'h17',
  'Vân chán mình rồi?': 'h18',
  'Vân mất điện thoại?': 'h19',
  'Em ơi, có chuyện gì vậy em?': 'h20',
  'Không nhắn thì thôi. Em không thèm hỏi trước đâu.': 'v14',
  'Chuyện gì là chuyện gì? Mấy ngày nay anh có nhắn em đâu?': 'v15',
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
const XS = (px) => CAM.x + (px - 640) / CAM.z, YS = (py) => CAM.y + (py - 360) / CAM.z;
const polyS = keep((pts, fill, o) => { setCur(0); poly(pts.map(([a, b]) => [XS(a), YS(b)]), fill, o); });
// Speech-style bubble with no voice (chatter), in screen space.
const chat = (line, px, py, a, b, fill = '#ffffff', size = 28) => springIn(a, b, (k, when) => {
  const w = (line.length * size * 0.54 + 44) * k, hh = size * 1.95 * k;
  polyS([[px - 12 * k, py + hh / 2 - 4], [px + 12 * k, py + hh / 2 - 4], [px - 6 * k, py + hh / 2 + 20 * k]], fill, { depth: 79989, when });
  screenK(px - w / 2, py - hh / 2, w, hh, fill, when, { r: 26 * k, ink: true, depth: 79990 });
  popK(line, px, py + 1, size * k, '#2f2f3a', when, { olw: 0.1 });
});
// Small five-petal flower, (x, y) its middle.
const flower = (x, y, r, fill, o = {}) => {
  for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; circle(x + Math.sin(a) * r * 0.62, y - Math.cos(a) * r * 0.62, r * 0.5, fill, { ink: true, stroke: INK, lw: 1.2, ...o }); }
  circle(x, y, r * 0.34, '#ffd23f', { ink: true, stroke: INK, lw: 1, ...o, depth: (o.depth ?? 0) + 0.1 });
};
// Blush on both cheeks.
const blush = (xs, y, when, depth = 3000) => xs.forEach((x) => ellipse(x, y, 11, 6, '#ff7a90', { opacity: 0.75, depth, when }));

// ---------- "Ngày yêu": the love-days heart in the top-left corner, all episode long ----------
// States: ok, pulse (beats), glow (one notch brighter), crack (counter blinks), crack? (with a blinking '?'),
// band (cracked heart with a plaster). drawLove() lays it under every shot once the timeline is done.
const LOVE = [];
const loveAt = (state, at = T, count) => LOVE.push([r2(at), state, count]);
const LOVE_OFF = []; // [a, b] spans with a full-screen phone over that corner
const POLA = { at: Infinity }; // from then on the small polaroid of scene 9 sits next to the heart
const drawLove = (end) => {
  const D = 98500, cams = actions.filter((a) => a.do === 'camera').sort((p, q) => p.at - q.at);
  const cuts = [...new Set([0, end, POLA.at, ...cams.map((c) => c.at), ...LOVE.map((e) => e[0]), ...LOVE_OFF.flat()])].filter((t) => t >= 0 && t <= end).sort((p, q) => p - q);
  for (let i = 0; i < cuts.length - 1; i++) {
    const a = cuts[i], b = cuts[i + 1];
    if (b - a < 0.005 || LOVE_OFF.some(([p, q]) => a >= p && b <= q)) continue;
    const cm = cams.filter((c) => c.at <= a + 1e-6).pop();
    if (!cm || a < cm.at + cm.duration - 0.01) continue; // the camera is moving: skip
    const st = LOVE.filter((e) => e[0] <= a + 1e-6).pop()?.[1] ?? 'ok';
    const z = cm.to.zoom, X = (px) => cm.to.x + (px - 640) / z, Y = (py) => cm.to.y + (py - 360) / z, when = [[r2(a), r2(b)]];
    const cracked = st === 'crack' || st === 'crack?' || st === 'band';
    setCur(0);
    if (st === 'glow') { circle(X(52), Y(62), 44 / z, '#fff3a0', { opacity: 0.7, depth: D - 1, when }); for (const [sx, sy] of [[18, 26], [88, 40], [30, 100]]) sparkle(X(sx), Y(sy), 9 / z, '#ffe14d', { ink: true, depth: D + 2, when }); }
    if (st === 'pulse') [24, 29].forEach((s, k) => heart(X(52), Y(64), s / z, '#ff6a8a', { depth: D, when: cycle(a, b, 0.35, 2, k) }));
    else heart(X(52), Y(64), (st === 'glow' ? 29 : 26) / z, cracked ? '#e8848f' : '#ff6a8a', { depth: D, when });
    if (cracked) { const pts = [[48, 40], [57, 54], [46, 66], [56, 80]]; for (let j = 0; j < 3; j++) line(X(pts[j][0]), Y(pts[j][1]), X(pts[j + 1][0]), Y(pts[j + 1][1]), 3.5 / z, '#5a2030', { depth: D + 1, when }); }
    if (st === 'band') { const len = 50, dx = Math.sin(Math.PI / 3) * len / 2, dy = -Math.cos(Math.PI / 3) * len / 2; bar(X(52) - dx / z, Y(62) - dy / z, len / z, 16 / z, 60, '#f2c79a', { ink: true, depth: D + 2, when }); for (const q of [-5, 5]) circle(X(52 + q), Y(62 - q * 0.6), 1.8 / z, '#c8946a', { depth: D + 3, when }); }
    if (st === 'crack?') text(X(84), Y(34), '?', 30 / z, '#ffe14d', { depth: D + 2, when: cycle(a, b, 0.4, 2, 0), outline: '#2a2350', olw: 6 / z });
    if (a >= POLA.at) {
      rect(X(168), Y(34), 48 / z, 56 / z, '#ffffff', { r: 3 / z, ink: true, depth: D, when });
      rect(X(173), Y(39), 38 / z, 36 / z, '#8fd0f5', { depth: D + 0.1, when });
      for (const hx of [184, 200]) circle(X(hx), Y(66), 6 / z, COR, { ink: true, depth: D + 0.2, when });
    }
  }
};

// ---------- phone screen: one chat app, drawn in screen space over the current shot ----------
// app: { name, color } — no real logos, just a coloured chat-bubble icon and the app's name in small type.
const APPS = { sms: { name: 'Tin nhắn', color: '#3fb56a' }, messenger: { name: 'Messenger', color: '#8a5ae0' }, zalo: { name: 'Zalo', color: '#2a7ae0' } };
const appIcon = (x, y, s, app, o) => {
  rect(x - 26 * s, y - 26 * s, 52 * s, 52 * s, app.color, { r: 14 * s, ink: true, ...o });
  ellipse(x, y - 3 * s, 16 * s, 12 * s, '#ffffff', o);
  poly([[x - 8 * s, y + 5 * s], [x - 12 * s, y + 14 * s], [x + 1 * s, y + 7 * s]], '#ffffff', o);
};
const phoneScreen = (px, py, pw, ph, a, b, { app = APPS.sms, title = 'Hoàng' } = {}) => {
  const when = [[a, b]], D = 79100;
  screenK(px, py, pw, ph, '#2b2d33', when, { r: 40, ink: true, depth: D });
  screenK(px + 14, py + 16, pw - 28, ph - 32, '#f4f7fb', when, { r: 28, depth: D + 1 });
  screenK(px + 14, py + 16, pw - 28, 74, app.color, when, { r: 28, depth: D + 2 });
  screenK(px + 14, py + 60, pw - 28, 30, app.color, when, { depth: D + 2 });
  popK(title, px + pw / 2, py + 52, 26, '#ffffff', when, { olw: 0.1 });
  popK(app.name, px + pw / 2, py + 80, 15, tint(app.color, -0.6), when, { olw: 0.1 });
  return {
    // side 'L' (the other person) or 'R' (me); status is the small line under it, e.g. 'Đã gửi'.
    bubble(side, lines, y, t, until = b, status) {
      const size = 22, lh = 30, bw = Math.max(...lines.map((l) => l.length)) * 11.6 + 36, bh = lines.length * lh + 20, left = side === 'L';
      const bx = left ? px + 32 : px + pw - 32 - bw, by = py + y;
      springIn(t, until, (k, w) => {
        const ww = bw * k, hh = bh * k, x = left ? bx : bx + bw - ww;
        screenK(x, by, ww, hh, left ? '#e6e9f0' : app.color, w, { r: 18 * k, ink: true, depth: D + 5 });
        if (k > 0.9) lines.forEach((l, i) => popK(l, x + ww / 2, by + (24 + i * lh) * k, size * k, left ? '#2f2f3a' : '#ffffff', w, { olw: 0.1 }));
      });
      // 'Đã gửi' with the hollow circle of a message that never arrived
      if (status) { popK(status, bx + bw - 30, by + bh + 16, 15, '#8a94a8', [[t + 0.4, until]], { olw: 0.1 }); circS(bx + bw - 66, by + bh + 16, 6, '#ffffff', { ink: true, stroke: '#8a94a8', lw: 1.5, depth: D + 6, when: [[t + 0.4, until]] }); }
      cue('s_bubble', t, 0.5);
    },
  };
};

// ======================= SETS =======================
// The ride to Hoàng's house: sky, scrolling houses, trees and lane marks.
const rideSet = (S, t0, dur) => {
  const oy = S.oy;
  sky(S, '#8fd0f5', '#fff1d8', 560);
  cloud(300, oy + 110, 1.0, '#ffffff'); cloud(980, oy + 80, 0.8, '#ffffff');
  group(scroll(t0, dur, -2600), () => { for (let i = 0; i < 24; i++) { const x = -60 + i * 170, hh = 180 + rnd(i) * 120; rect(x, oy + 556 - hh, 150, hh, ['#f6d58a', '#f7b9c9', '#a8d8c8', '#f2c4a0'][i % 4], { ink: true }); for (let r = 0; r < 3; r++) for (const c of [22, 88]) rect(x + c, oy + 574 - hh + r * 54, 38, 34, '#ffffff', { r: 4, ink: true, stroke: INK, lw: 1.4 }); rect(x + 10, oy + 510, 130, 14, '#e0645a', { r: 4, ink: true }); } });
  group(scroll(t0, dur, -5200), () => { for (let i = 0; i < 18; i++) tree(80 + i * 370, oy + 566, 1.0, '#79bf6a'); });
  rect(-60, oy + 566, W + 120, 200, '#8f97a3'); rect(-60, oy + 560, W + 120, 10, '#c9ccd2');
  group(scroll(t0, dur, -7200), () => { for (let i = 0; i < 54; i++) rect(i * 160, oy + 690, 76, 9, '#ffffff'); });
};
// Bowl of hủ tiếu bò kho seen from the side; (x, y) is the middle of the rim.
const bowlSide = (x, y, s, o = {}) => {
  poly([[x - 40 * s, y], [x + 40 * s, y], [x + 24 * s, y + 28 * s], [x - 24 * s, y + 28 * s]], '#ffffff', { ink: true, ...o });
  rect(x - 28 * s, y + 8 * s, 56 * s, 5 * s, '#4a7bd0', o);
  ellipse(x, y, 40 * s, 9 * s, '#e0703a', { ink: true, ...o });
  for (const q of [-16, 4, 20]) ellipse(x + q * s, y - 2 * s, 7 * s, 3 * s, '#8a3a1e', o);
  ellipse(x - 6 * s, y + 1 * s, 6 * s, 2.5 * s, '#f2994a', o); ellipse(x + 12 * s, y - 3 * s, 5 * s, 2 * s, '#3f9a52', o);
};
const teaSet = (x, y, o = {}) => {
  ellipse(x, y - 34, 40, 34, '#e8e4d8', { ink: true, ...o }); rect(x - 14, y - 76, 28, 12, '#e8e4d8', { r: 5, ink: true, ...o });
  bar(x + 34, y - 46, 36, 9, 60, '#e8e4d8', { ink: true, ...o }); poly([[x - 38, y - 52], [x - 62, y - 30], [x - 58, y - 26], [x - 36, y - 40]], '#e8e4d8', { ink: true, ...o });
  ellipse(x, y - 34, 26, 8, '#6fb5a0', o);
  for (const dx of [-90, 80, 150, -160]) { poly([[x + dx - 14, y - 24], [x + dx + 14, y - 24], [x + dx + 10, y], [x + dx - 10, y]], '#e8e4d8', { ink: true, ...o }); ellipse(x + dx, y - 24, 14, 4, '#c98a3a', o); }
};

// ======================= Hồi 1 — Ra mắt =======================
// Cảnh 1 — Mở đầu (0:00–0:08): the last frame of episode 5, then the title.
mark('c1');
{
  const S = newSet('vroom1'), oy = S.oy, TT = 3.4, end = 8.2;
  vanRoom(S, { dark: true });
  const v = castIn(S, 'vBday', { idSuffix: '1', x: VBED.x, y: VBED.y, scale: 1.4, facing: 'left', expression: 'surprised' });
  A(v, 'sit', { duration: 10 }, 0);
  rect(-60, oy - 60, W + 120, H + 120, '#1a1e4a', { opacity: 0.25, depth: 2500 });
  circle(VBED.x - 98, oy + 400, 120, '#cfe3fb', { opacity: 0.14, depth: 2602 });
  musicBed('m_love', 0.2, 0);
  loveAt('pulse', 0, 128);
  cut(S, VBED.x - 140, 380, 1.5);
  fadeK('#000000', 1, 0, 0, 0.5, 99000);
  const ph = phoneScreen(90, 150, 420, 380, 0, TT);
  ph.bubble('L', ['Cuối tuần này em về nhà anh,', 'ra mắt bố mẹ nha.'], 140, 0.3, TT);
  voice('Cuối tuần này em về nhà anh, ra mắt bố mẹ nha.', 0.3);
  springIn(1.2, TT, (k, when) => { sparkle(VBED.x - 70, oy + 448, 30 * k, '#ffe14d', { ink: true, depth: 2700, when }); sparkle(VBED.x - 50, oy + 430, 14 * k, '#ffffff', { ink: true, depth: 2700, when }); });
  popK('love', 1010, 560, 42, '#ffd970', [[1.3, TT]], { outline: '#6a4a10', olw: 8 }); cue('s_ting', 1.2, 0.9);
  popK('!!', 1010, 170, 80, '#ffe14d', [[0.8, TT]], { outline: '#2a2350', olw: 12 });
  // Title
  fadeK('#fff6ec', 0, 1, TT, 0.6, 79000);
  screenK(-20, -20, W + 40, H + 40, '#fff6ec', [[TT + 0.6, end + 1]], { depth: 79000 });
  for (let i = 0; i < 14; i++) group({ when: [[TT + 0.6, end]], drift: { at: r2(TT - rnd(i) * 3), for: 3.2, dx: 0, dy: -820, easing: 'linear', loop: true } }, () => heart(XS(50 + i * 90), YS(780), 12 + (i % 3) * 6, i % 2 ? '#ffc2d4' : '#ffe0a8', { depth: 79001 }));
  const t = TT + 0.8;
  springIn(t, end, (k, when) => {
    const R = (px, py, w, hh, fill, o = {}) => screenK(640 + (px - w / 2) * k, 330 + (py - hh / 2) * k, w * k, hh * k, fill, when, { ...o, r: (o.r ?? 0) * k, depth: 79990 });
    R(0, 0, 1100, 380, '#ffffff', { r: 40, ink: true });
    popK('CHUYỆN TÌNH HOÀNG VÂN', 640, 330 - 112 * k, 66 * k, '#e0645a', when, { olw: 0.1 });
    R(0, -14, 180, 54, '#f2994a', { r: 27 });
    popK('TẬP 6', 640, 330 - 13 * k, 36 * k, '#ffffff', when, { outline: '#c06a2a', olw: 4 });
    popK('NÓN ĐÔI', 640, 330 + 66 * k, 62 * k, '#f2804a', when, { outline: '#fff3c4', olw: 8 });
    popK('VÀ TIN NHẮN ĐÃ GỬI', 640, 330 + 128 * k, 50 * k, '#8a5ae0', when, { outline: '#efe6ff', olw: 7 });
  });
  sfx('s_ting', t, 0.6);
  musicBed('m_main', 0.16, TT + 0.6);
  fadeK('#ffffff', 0, 1, end - 0.3, 0.3, 99500, 6);
  hold(end);
}

// Cảnh 2 — Trên đường về nhà Hoàng (0:08–0:25)
mark('c2');
{
  const S = newSet('ride2'), oy = S.oy, t0 = T, d = 21.2;
  loveAt('ok', t0);
  rideSet(S, t0, d);
  const [h, v] = scooterRide(S, '2', ['hMeet', 'vMeet']);
  expr(h, 'happy', t0); expr(v, 'scared', t0);
  // Vân hugs the gift bag on her lap
  rect(394, oy + 526, 50, 52, '#e0645a', { r: 6, ink: true, depth: 609 }); rect(394, oy + 526, 50, 11, '#c0402a', { r: 4, depth: 609.1 });
  for (const k of [-1, 1]) bar(419 + k * 11, oy + 526, 18, 4, k * 20, '#c0402a', { depth: 609.1 });
  heart(419, oy + 556, 11, '#ffd23f', { depth: 609.2 });
  cut(S, 520, 400, 1.35);
  fadeK('#ffffff', 1, 0, t0, 0.3, 99000);
  cue('s_scooter', t0, 0.25, { len: d }); cue('s_traffic', t0, 0.15, { len: d });
  pill('Cuối tuần', 640, 80, 200, 30, '#e0702a', t0 + 0.2, t0 + 2.4);
  // Hoàng hums, Vân sits bolt upright and sweats
  for (let k = 0; k < 2; k++) popK('♪ la la la~', 760, 300 - k * 6, 34, '#4a7bd0', cycle(t0 + 0.4, t0 + 2.6, 0.35, 2, k), { olw: 8 });
  for (let k = 0; k < 3; k++) sweat(374 - (k % 2) * 8, oy + 476 + k * 14, 1.0, { depth: 3000, when: cycle(t0 + 0.5, t0 + d, 0.3, 3, k) });
  popK('(cứng đơ)', 300, 640, 30, '#3b3b48', [[t0 + 1.0, t0 + 5.5]], { olw: 7 });
  // A faint chibi soul drifting up out of Vân's head
  for (let k = 0; k < 2; k++) group({ when: [[t0 + 1.2, t0 + d]], drift: { at: r2(t0 + 1.2 + k * 1.6), for: 3.2, dx: 24, dy: -240, easing: 'linear', loop: true } }, () => {
    const gx = 404, gy = oy + 430;
    ellipse(gx, gy + 18, 15, 22, '#ffffff', { opacity: 0.5, depth: 3002 });
    circle(gx, gy - 6, 16, '#ffffff', { opacity: 0.6, depth: 3002.1 });
    for (const ex of [-6, 6]) circle(gx + ex, gy - 7, 2.2, '#6a6a80', { opacity: 0.7, depth: 3002.2 });
  });
  hold(2.6);
  // Close on Vân rehearsing
  cut(S, 420, 430, 2.2);
  A(v, 'tremble', { duration: 9.5 }, T); expr(v, 'neutral', T);
  say(v, 'Dạ con chào cô chú…', Math.max(2.2, DUR.v01 ?? 0), { at: T + 0.1 }); hold(Math.max(2.4, (DUR.v01 ?? 0) + 0.3));
  say(v, 'Dạ con tên Vân…', Math.max(2.0, DUR.v02 ?? 0), { at: T }); hold(Math.max(2.2, (DUR.v02 ?? 0) + 0.2));
  say(v, 'Dạ con làm kế toán…', Math.max(2.2, DUR.v03 ?? 0), { at: T }); hold(Math.max(2.4, (DUR.v03 ?? 0) + 0.2));
  say(v, 'Dạ con biết rửa chén…', Math.max(2.2, DUR.v16 ?? 0), { at: T }); hold(Math.max(2.6, (DUR.v16 ?? 0) + 0.3));
  // Narrator, wide
  cut(S, 640, 380, 1.1);
  expr(v, 'scared', T);
  narrateK(['"Có một kỳ thi còn căng hơn thi đại học.', 'Đó là lần đầu gặp bố mẹ người yêu."'], T + 0.2, [3.0, 3.2]);
  hold(Math.max(6.7, t0 + d - T));
}

// Cảnh 3 — Vân tưởng tượng (0:25–0:40): a thought bubble filling the screen, an interrogation room.
mark('c3');
{
  const S = newSet('room3'), oy = S.oy, t0 = T, d = 15, BUP = t0 + d - 1.0;
  rect(-40, oy - 40, W + 80, H + 80, '#1c1a24');
  for (let i = 0; i < 8; i++) rect(-40 + i * 170, oy, 4, 600, '#26232f');
  rect(-40, oy + 600, W + 80, 160, '#2a2733');
  // Hanging lamp and its light cone on Vân's chair
  const LX = 360;
  rect(LX - 2, oy - 40, 4, 170, '#555');
  poly([[LX - 60, oy + 180], [LX + 60, oy + 180], [LX + 30, oy + 130], [LX - 30, oy + 130]], '#3a3a44', { ink: true });
  circle(LX, oy + 182, 14, '#fff4c2');
  poly([[LX - 50, oy + 182], [LX + 50, oy + 182], [LX + 210, oy + 640], [LX - 210, oy + 640]], '#fff1a8', { opacity: 0.22 });
  ellipse(LX, oy + 640, 210, 30, '#fff1a8', { opacity: 0.25 });
  // Stool
  rect(LX - 50, oy + 556, 100, 16, '#6a6470', { r: 6, ink: true, depth: 640 });
  for (const k of [-1, 1]) rect(LX + k * 36 - 5, oy + 572, 10, 68, '#4a4450', { depth: 639 });
  // Desk with stacks of files
  const dd = { depth: 700 };
  rect(640, oy + 500, 640, 22, '#4a3a30', { r: 6, ink: true, ...dd }); rect(660, oy + 522, 600, 200, '#3a2c24', { ink: true, ...dd });
  for (const [x, n] of [[720, 6], [1180, 8]]) for (let i = 0; i < n; i++) { rect(x - 50 + (i % 2) * 6, oy + 488 - i * 16, 100, 16, i % 2 ? '#e8d8a8' : '#f2e6c0', { r: 2, ink: true, depth: 701 + i * 0.01 }); }
  for (const x of [720, 1180]) text(x, oy + 482 - 6 * 16 + (x > 900 ? -32 : 0), 'HỒ SƠ', 18, '#a8402a', { depth: 702 });
  const dad = castIn(S, 'boSpy', { x: 860, y: SEAT.y, scale: 1.6, facing: 'left', expression: 'fierce', shadow: false });
  const mom = castIn(S, 'meSpy', { x: 1040, y: SEAT.y, scale: 1.55, facing: 'left', expression: 'fierce', shadow: false });
  for (const c of [dad, mom]) A(c, 'sit', { duration: d }, t0);
  // Vân shrinks: four copies, each smaller than the last
  const sizes = [1.45, 1.12, 0.82, 0.55], step = 2.6, v0 = t0 + 3.2;
  const vs = sizes.map((s, i) => castIn(S, 'vanSpy', { idSuffix: `3${i}`, x: LX, y: 556 + 18 * s, scale: s, facing: 'right', expression: 'scared', visible: i === 0, shadow: false }));
  vs.forEach((c, i) => { A(c, 'sit', { duration: d }, t0); A(c, 'tremble', { duration: d }, t0 + 0.5); if (i) { SHOW(c, v0 + (i - 1) * step); HIDE(vs[i - 1], v0 + (i - 1) * step); } });
  thoughtFrame(oy, [[t0, BUP + 0.2]]);
  cut(S);
  fadeK('#ffffff', 1, 0, t0, 0.4, 99000);
  musicBed('m_drum', 0.2, t0);
  cue('s_dream', t0, 0.6); cue('s_tense', t0 + 0.8, 0.5);
  popK('(Vân tưởng tượng)', 640, 80, 30, '#ffffff', [[t0 + 0.3, t0 + 3]], { outline: '#2a2350', olw: 7 });
  // Questions flying in, faster and faster
  const Q = [['Quê ở đâu?', 820, 230], ['Làm ở đâu?', 1060, 190], ['Biết nấu ăn không?', 560, 160], ['Khi nào cưới?', 900, 120], ['Lương bao nhiêu?', 560, 270], ['Nhà mấy anh em?', 820, 300], ['Bao giờ có cháu?', 560, 380]];
  Q.forEach(([q, x, y], i) => { const a = t0 + 1.2 + i * (i < 3 ? 1.6 : 0.8); chat(q, x, y, a, BUP, i % 2 ? '#fff1c9' : '#ffffff', 30); cue('s_pop', a, 0.5); if (i % 2) cue('s_slam', a, 0.25); });
  for (const c of [dad, mom]) A(c, 'gesture', { duration: 1 }, t0 + 1.2);
  // Dad slams a thick file onto the desk
  for (let i = 0; i < 5; i++) rect(950 - 60 + (i % 2) * 4, oy + 488 - i * 10, 120, 10, i % 2 ? '#e8d8a8' : '#d9b46a', { r: 2, ink: true, depth: 703 + i * 0.01, when: [[t0 + 0.8, BUP + 0.2]] });
  text(952, oy + 462, 'HỒ SƠ VÂN', 15, '#a8402a', { depth: 704, when: [[t0 + 0.8, BUP + 0.2]] });
  popK('RẦM!', 950, 440, 56, '#ffffff', [[t0 + 0.8, t0 + 1.8]], { outline: '#a8402a', olw: 10 });
  cue('s_slam', t0 + 0.8, 0.7); shake(t0 + 0.85, 6);
  // Her face going green
  vs.forEach((c, i) => { const s = sizes[i], a = i ? v0 + (i - 1) * step : t0 + 2.0, b = i < sizes.length - 1 ? v0 + i * step : BUP; circle(LX + 4 * s, oy + 556 + 18 * s - 96 * s, 26 * s, '#6fd06a', { opacity: 0.4, depth: 3000, when: [[a, b]] }); });
  A(dad, 'gesture', { duration: 1 }, t0 + 5.0); A(mom, 'gesture', { duration: 1 }, t0 + 7.4);
  for (let k = 0; k < 2; k++) popK('teo… teo…', 360, 650 - k * 6, 32, '#ffe14d', cycle(v0, BUP, 0.3, 2, k), { outline: '#2a2350', olw: 7 });
  shake(t0 + 9.5, 4); shake(t0 + 11.5, 5);
  // Pop!
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; springIn(BUP, BUP + 0.6, (k, when) => circle(640 + Math.sin(a) * 380 * k, oy + 360 - Math.cos(a) * 260 * k, 90 * k, '#ffffff', { ink: true, depth: 7000, when })); }
  screenK(-20, -20, W + 40, H + 40, '#ffffff', [[BUP + 0.35, BUP + 1.0]], { depth: 79500 });
  slam('BỤP!', 640, 360, 150, '#ff6a9a', BUP + 0.1, BUP + 1.0, '#ffffff', 18);
  cue('s_pop', BUP, 1); cue('s_whoosh', BUP + 0.1, 0.6);
  hold(d);
}

// Cảnh 4 — Thực tế (0:40–1:00)
mark('c4');
{
  const S = newSet('front4'), oy = S.oy, t0 = T, d = 20;
  nhaHoang.front(S);
  // Warm sunlight spilling out of the open door
  for (let k = 0; k < 3; k++) poly([[DOORX - 130 + k * 30, oy + 390], [DOORX + 110 - k * 30, oy + 390], [DOORX + 260 - k * 40, oy + 720], [DOORX - 290 + k * 40, oy + 720]], '#fff1b0', { opacity: 0.16, depth: 1 });
  const dad = castIn(S, 'boHome', { idSuffix: '4', x: DOORX - 60, y: 612, scale: 1.55, facing: 'left', expression: 'happy' });
  const mom = castIn(S, 'meHome', { idSuffix: '4', x: DOORX + 60, y: 614, scale: 1.52, facing: 'left', expression: 'happy' });
  const h = castIn(S, 'hMeet', { idSuffix: '4', x: -120, y: 650, scale: 1.6, facing: 'right', expression: 'happy' });
  const v = castIn(S, 'vMeet', { idSuffix: '4', x: -220, y: 652, scale: 1.36, facing: 'right', expression: 'scared' });
  cut(S); fadeK('#ffffff', 1, 0, t0, 0.5, 99000);
  musicBed('m_love', 0.18, t0);
  pill('Nhà Hoàng', 640, 690, 200, 28, '#c8604a', t0 + 0.4, t0 + 3);
  A(h, 'walk', { to: { x: 430, y: oy + 650 }, duration: 2.4 }, t0 + 0.2);
  A(v, 'walk', { to: { x: 300, y: oy + 652 }, duration: 2.6 }, t0 + 0.2);
  // Gift bag in Vân's hand
  group({ when: [[t0, t0 + 14.4]], drift: { at: r2(t0 + 0.2), for: 2.6, dx: 520, dy: 0, easing: 'linear' } }, () => { rect(-222 + 28, oy + 540, 44, 48, '#e0645a', { r: 5, ink: true, depth: 660 }); heart(-222 + 50, oy + 566, 10, '#ffd23f', { depth: 660.1 }); });
  // Mom waves from the door, everyone beams
  A(mom, 'wave', { duration: 1.8 }, t0 + 1.6); A(dad, 'nod', { duration: 1.2 }, t0 + 2.0);
  for (let i = 0; i < 6; i++) sparkle(DOORX - 120 + i * 48, oy + 300 + (i % 2) * 40, 12, '#ffe14d', { ink: true, depth: 3000, when: cycle(t0 + 1.4, t0 + 6, 0.25, 2, i % 2) });
  popK('(cười tươi rói)', DOORX, 250, 30, '#c8604a', [[t0 + 1.8, t0 + 4.4]], { olw: 7 });
  hold(3.0);
  cut(S, 560, 400, 1.35);
  say(mom, 'Vân hả con? Vô nhà đi con, ngoài đó nắng quá!', Math.max(3.0, (DUR.m01 ?? 0) + 0.2), { at: T + 0.1 });
  A(mom, 'wave', { duration: 1.2 }, T + 0.1);
  hold(Math.max(3.2, (DUR.m01 ?? 0) + 0.5));
  // The rehearsed lines fly out of Vân's head
  cut(S, 360, 430, 2.0);
  const f0 = T;
  expr(v, 'surprised', f0); A(v, 'startle', { duration: 0.6 }, f0);
  // The rehearsal notes blow away like scraps of paper
  ['Dạ con chào cô chú…', 'Dạ con tên Vân…', 'Dạ con làm kế toán…', 'Dạ con biết rửa chén…'].forEach((l, i) => {
    const a = f0 + 0.4 + i * 0.25, w = [[a, f0 + 2.8]];
    group({ when: w, drift: { at: r2(a), for: 2.0, dx: -300 + i * 170, dy: -330 - (i % 2) * 60, easing: 'easeIn' } }, () => {
      screenK(420 - 150, 238 + i * 46, 300, 40, '#fffdf2', w, { r: 4, ink: true, depth: 79980 });
      popK(l, 420, 260 + i * 46, 24, '#7a5a8a', w, { olw: 0.1 });
    });
  });
  cue('s_wind', f0 + 0.4, 0.5);
  popK('bay mất…', 640, 620, 36, '#3b3b48', [[f0 + 1.0, f0 + 3.0]], { olw: 8 });
  cue('s_whoosh', f0 + 0.4, 0.5); cue('s_freeze', f0 + 0.2, 0.5);
  hold(3.2);
  // She bows, stammering; everyone laughs warmly
  cut(S, 560, 400, 1.35);
  const b0 = T;
  A(v, 'nod', { duration: 1.4 }, b0);
  say(v, 'D-dạ… con chào cô chú ạ!', Math.max(2.6, (DUR.v04 ?? 0) + 0.2), { at: b0 + 0.1 });
  blush([292, 316], oy + 462, [[b0, t0 + d]]);
  hold(2.8);
  const c0 = T;
  for (const c of [mom, dad]) { expr(c, 'happy', c0); A(c, 'cheer', { duration: 1.2 }, c0 + 0.1); }
  expr(v, 'happy', c0 + 0.6); expr(h, 'wink', c0 + 0.4);
  A(mom, 'gesture', { duration: 1.2 }, c0 + 1.2);
  chat('Ngoan quá!', 760, 230, c0 + 0.3, t0 + d); cue('s_giggle', c0 + 0.3, 0.5);
  A(h, 'walk', { to: { x: DOORX - 200, y: oy + 650 }, duration: 2.4 }, c0 + 2.4);
  A(v, 'walk', { to: { x: DOORX - 290, y: oy + 652 }, duration: 2.4 }, c0 + 2.4);
  fadeK('#ffffff', 0, 1, t0 + d - 0.4, 0.4, 99500, 6);
  hold(t0 + d - c0);
}

// Cảnh 5 — Hủ tiếu bò kho (1:00–1:20)
mark('c5');
const room = newSet('home5');
const C5 = T, C6END = C5 + 37.4;
nhaHoang.dining(room, C5, C6END + 1);
const seat = (base, x, s, facing) => castIn(room, base, { idSuffix: '5', x, y: SEAT.y, scale: s, facing, expression: 'happy', shadow: false });
const dad5 = seat('boHome', SEAT.dad, 1.7, 'right');
const v5 = seat('vMeet', SEAT.van, 1.5, 'left');
const h5 = seat('hMeet', SEAT.hoang, 1.75, 'left');
const mom5 = castIn(room, 'meHome', { idSuffix: '5', x: KITCHEN, y: 612, scale: 1.62, facing: 'left', expression: 'happy' });
const mom5s = castIn(room, 'meHome', { idSuffix: '5s', x: SEAT.mom, y: SEAT.y, scale: 1.62, facing: 'right', expression: 'happy', shadow: false, visible: false });
for (const c of [dad5, v5, h5, mom5s]) A(c, 'sit', { duration: 40 }, C5);
{
  const S = room, oy = S.oy, t0 = T, d = 22.4, IN = t0 + 0.4, AT = t0 + 3.4;
  cut(S); fadeK('#ffffff', 1, 0, t0, 0.4, 99000);
  pill('Bữa trưa ở nhà Hoàng', 640, 80, 340, 28, '#a8743e', t0 + 0.3, t0 + 3);
  // Mom carries the big bowl from the kitchen
  A(mom5, 'walk', { to: { x: 640, y: oy + 612 }, duration: AT - IN }, IN);
  group({ when: [[IN, AT + 0.6]], drift: { at: r2(IN), for: r2(AT - IN), dx: 640 - KITCHEN, dy: 0, easing: 'linear' } }, () => bowlSide(KITCHEN - 70, oy + 470, 1.4, { depth: 690 }));
  for (const x of [SEAT.dad + 90, SEAT.mom + 90, SEAT.van - 90, SEAT.hoang - 90]) bowlSide(x, oy + 496, 1.0, { depth: 702, when: [[AT + 0.6, C6END - 14]] });
  HIDE(mom5, AT + 0.6); SHOW(mom5s, AT + 0.6);
  cue('s_ooh', AT, 0.3);
  hold(AT + 0.8 - t0);
  // The bowl, close
  const p0 = T, pend = p0 + 5.4;
  const c = card((x, y) => {
    rect(x - 20, y - 20, W + 40, H + 40, '#f6e3c4'); circle(x + 640, y + 420, 360, '#ffe9c0');
    ellipse(x + 640, y + 560, 380, 60, '#8a5a36');
    // Bowl: rim, broth, beef, carrots, basil, noodles
    poly([[x + 340, y + 360], [x + 940, y + 360], [x + 820, y + 560], [x + 460, y + 560]], '#ffffff', { ink: true, lw: 3 });
    for (let i = 0; i < 9; i++) rect(x + 420 + i * 50, y + 430, 30, 10, '#4a7bd0', { r: 4 });
    ellipse(x + 640, y + 360, 300, 70, '#ffffff', { ink: true, lw: 3 });
    ellipse(x + 640, y + 364, 276, 58, '#e0703a');
    ellipse(x + 600, y + 352, 120, 20, '#f2994a', { opacity: 0.6 });
    for (let i = 0; i < 7; i++) bar(x + 460 + i * 52, y + 380, 60, 6, 70 + (i % 3) * 8, '#f6ecd0');
    for (const [a, b] of [[-140, -10], [-60, 10], [30, -14], [110, 6], [-10, 22], [170, -6]]) { rect(x + 640 + a - 34, y + 360 + b - 16, 68, 32, '#8a3a1e', { r: 10, ink: true }); rect(x + 640 + a - 26, y + 360 + b - 10, 30, 6, '#b05a32', { r: 3 }); }
    for (const [a, b] of [[-100, 18], [70, 20], [150, -18], [-170, 4]]) circle(x + 640 + a, y + 360 + b, 15, '#f2994a', { ink: true });
    for (const [a, b, r] of [[-30, -24, 0], [60, -30, 40], [-200, -10, -30], [200, 10, 20]]) for (let k = 0; k < 3; k++) { const q = ((r + k * 50) * Math.PI) / 180; ellipse(x + 640 + a + Math.sin(q) * 12, y + 360 + b - Math.cos(q) * 8, 14, 7, '#3f9a52', { ink: true, stroke: '#2a6a3a', lw: 1.2 }); }
    for (let k = 0; k < 4; k++) for (let n = 0; n < 5; n++) circle(x + 640 + Math.sin(n * 1.9 + k) * 40 + (n % 2 ? 60 : -60), y + 290 - n * 46 - k * 12, 16 + n * 5, '#ffffff', { opacity: r2(0.55 - n * 0.09), when: cycle(p0, pend, 0.14, 4, k) });
    for (let i = 0; i < 6; i++) sparkle(x + 360 + i * 110, y + 200 + (i % 2) * 70, 14, '#fff4c2', { ink: true, when: cycle(p0, pend, 0.22, 2, i % 2) });
    text(x + 640, y + 650, 'HỦ TIẾU BÒ KHO', 56, '#c0402a', { outline: '#ffffff', olw: 9 });
  });
  cam(c.x, c.y, 1); cam(c.x, c.y, 1.08, 5.3, 'linear', p0 + 0.02);
  cue('s_sizzle', p0, 0.3, { len: 5 }); cue('s_ting', p0 + 0.3, 0.6);
  hold(pend - p0);
  // Mom invites, Vân tastes
  inSet(S); cut(S, 620, 400, 1.3);
  const m0 = T;
  A(mom5s, 'gesture', { duration: 1.4 }, m0 + 0.1);
  say(mom5s, 'Mẹ nấu từ sáng, con ăn thử coi vừa miệng không.', 3.6, { at: m0 + 0.1 });
  hold(3.8);
  cut(S, SEAT.van + 40, 400, 2.0);
  const e0 = T;
  A(v5, 'eat', { duration: 1.6 }, e0 + 0.1); cue('s_slurp', e0 + 0.4, 0.7);
  expr(v5, 'surprised', e0 + 1.4); expr(v5, 'happy', e0 + 2.0);
  for (const ex of [SEAT.van - 22, SEAT.van + 8]) springIn(e0 + 1.6, e0 + 6, (k, when) => sparkle(ex, oy + 420, 12 * k, '#ffe14d', { ink: true, depth: 3000, when }));
  [[-90, 300, '#ff9ab4'], [-60, 250, '#ffd23f'], [0, 228, '#ffffff'], [60, 252, '#9fd0e8'], [90, 300, '#ff9ab4'], [-110, 360, '#b8e0a0'], [110, 360, '#ffd23f']].forEach(([dx, y, f], i) => springIn(e0 + 2.0 + i * 0.12, e0 + 6, (k, when) => flower(SEAT.van + dx, oy + y + 50, 18 * k, f, { depth: 3001, when })));
  cue('s_ting', e0 + 2.0, 0.8); cue('s_pop', e0 + 2.3, 0.4);
  say(v5, 'Ngon quá cô ơi!', 2.0, { at: e0 + 3.0 });
  hold(5.4);
  // A soft halo behind Hoàng's mom
  cut(S, SEAT.mom, 400, 1.8);
  const a0 = T;
  expr(mom5s, 'happy', a0);
  springIn(a0 + 0.1, a0 + 2.4, (k, when) => { circle(SEAT.mom, oy + 400, 150 * k, '#fff3b8', { opacity: 0.5, depth: 300, when }); circle(SEAT.mom, oy + 400, 104 * k, '#fffbe0', { opacity: 0.6, depth: 300.1, when }); });
  for (let i = 0; i < 6; i++) sparkle(SEAT.mom - 130 + i * 52, oy + 300 + (i % 2) * 60, 12, '#ffe14d', { ink: true, depth: 3000, when: cycle(a0 + 0.3, a0 + 2.4, 0.22, 2, i % 2) });
  cue('s_ooh', a0 + 0.2, 0.35); cue('s_ting', a0 + 0.2, 0.5);
  hold(2.4);
  cut(S, (SEAT.van + SEAT.hoang) / 2, 400, 1.7);
  const s0 = T;
  expr(h5, 'wink', s0); popK('(cười tủm tỉm)', 1000, 170, 30, '#4a7bd0', [[s0 + 0.2, s0 + 2.6]], { olw: 7 });
  hold(t0 + d - s0);
}

// Cảnh 6 — Nói chuyện vui vẻ (1:20–1:35)
mark('c6');
{
  const S = room, oy = S.oy, t0 = T, d = 15;
  cut(S, 640, 380, 1.1);
  pill('Uống trà', 640, 80, 180, 28, '#5a8a6a', t0 + 0.2, t0 + 2.4);
  teaSet(640, oy + 506, { depth: 705, when: [[t0, 9999]] });
  // Dad tells how timid little Hoàng was
  A(dad5, 'gesture', { duration: 3 }, t0 + 0.4);
  // An old photo album open in Dad's hands
  const alb = [[t0 + 0.3, t0 + 4.6]];
  rect(SEAT.dad + 20, oy + 440, 110, 70, '#8a4a3a', { r: 6, ink: true, depth: 3000, when: alb });
  for (const ax of [SEAT.dad + 26, SEAT.dad + 77]) { rect(ax, oy + 446, 48, 58, '#fffaf0', { r: 3, depth: 3000.1, when: alb }); rect(ax + 8, oy + 454, 32, 26, '#a8d8c8', { depth: 3000.2, when: alb }); }
  chat('Hồi nhỏ thằng Hoàng nhát lắm…', 300, 220, t0 + 0.4, t0 + 4.6, '#ffffff', 26); cue('s_pop', t0 + 0.4, 0.4);
  chat('…làm gì cũng sợ, toàn phải nhờ bố mẹ!', 310, 300, t0 + 2.0, t0 + 4.6, '#fff1c9', 26); cue('s_pop', t0 + 2.0, 0.4);
  A(mom5s, 'cheer', { duration: 1.4 }, t0 + 2.4); cue('s_giggle', t0 + 2.4, 0.6);
  hold(4.6);
  // Hoàng red, begging; Vân covers a giggle
  cut(S, (SEAT.van + SEAT.hoang) / 2, 400, 1.6);
  const r0 = T;
  expr(h5, 'scared', r0); A(h5, 'shakeHead', { duration: 1.6 }, r0);
  blush([SEAT.hoang - 26, SEAT.hoang + 6], oy + 418, [[r0, t0 + d]], 3000);
  for (let k = 0; k < 3; k++) circle(SEAT.hoang - 10 + k * 16, oy + 250 - k * 22, 10 + k * 4, '#ffffff', { opacity: 0.7, depth: 3000, when: cycle(r0, r0 + 3, 0.2, 3, k) });
  say(h5, 'Bố ơi, đừng kể nữa mà!', 2.2, { at: r0 + 0.1 });
  A(v5, 'cheer', { duration: 1.6 }, r0 + 0.4); cue('s_giggle', r0 + 0.5, 0.6);
  popK('(che miệng cười)', 700, 620, 28, '#7a5a8a', [[r0 + 0.5, r0 + 3]], { olw: 7 });
  hold(2.8);
  // She winks at him
  cut(S, SEAT.van, 400, 2.1);
  const w0 = T;
  expr(v5, 'wink', w0 + 0.2);
  springIn(w0 + 0.3, w0 + 2.2, (k, when) => heart(SEAT.van + 70, oy + 360, 18 * k, '#ff6a9a', { depth: 3000, when })); cue('s_ting', w0 + 0.3, 0.5);
  hold(2.2);
  cut(S, 640, 380, 1.1);
  for (const c of [dad5, mom5s, v5, h5]) expr(c, 'happy', T);
  narrateK(['"Kỳ thi khó nhất, hóa ra lại là bữa ăn ngon nhất."'], T + 0.2, [3.6]);
  loveAt('glow', T + 0.2, 129);
  hold(t0 + d - T);
}

// ======================= Hồi 2 — Nón đôi =======================
// A helmet worn by someone standing (or sitting) at x whose feet are at `feet` (set-relative), scale s.
const COR = '#ff8f78';
const headTop = (feet, s) => feet - 137.5 * s;
const wear = (oy, x, feet, s, color, o = {}) => {
  const k = 0.95 * s, y = oy + feet - 107 * s - 6, d = { ...o, depth: (o.depth ?? feet + 1) };
  if (o.ears) for (const q of [-1, 1]) { poly([[x + q * 12 * k, y - 26 * k], [x + q * 34 * k, y - 50 * k], [x + q * 30 * k, y - 14 * k]], color, { ink: true, ...d }); poly([[x + q * 18 * k, y - 24 * k], [x + q * 30 * k, y - 40 * k], [x + q * 27 * k, y - 18 * k]], '#ffb6c8', d); }
  helmet(x, y, k, color, d);
  if (o.lime) { for (const q of [-18, 0, 18]) bar(x + q * k, y, 28 * k, 2.5 * k, q * 1.6, '#e8f6a0', { ...d, depth: d.depth + 0.1 }); ellipse(x + 8 * k, y - 34 * k, 10 * k, 5 * k, '#3f8a3a', { ink: true, ...d, depth: d.depth + 0.1 }); }
  if (o.scratch) for (const [a, b, l] of [[-16, -20, 14], [6, -14, 18], [-4, -26, 10], [16, -8, 12]]) bar(x + a * k, y + b * k, l * k, 2 * k, 60, '#dfe8ff', { ...d, depth: d.depth + 0.1 });
  if (o.sticker) heart(x + 14 * k, y - 14 * k, 7 * k, '#ffffff', { ...d, depth: d.depth + 0.1 });
};

// Helmet shop: walls of helmets on shelves, a sign, a big mirror on the right.
const MIR = { x0: 740, x1: 1200, top: 96, bot: 616 };
const helmetShop = (S) => {
  const oy = S.oy;
  rect(-40, oy - 40, W + 80, H + 80, '#fff4e0');
  rect(180, oy + 14, 420, 56, '#d9413a', { r: 12, ink: true }); text(390, oy + 44, 'NÓN BẢO HIỂM', 34, '#ffffff', { outline: '#8a1a14', olw: 4 });
  const cols = ['#ff6a5a', '#ffd23f', '#4a7bd0', '#5aa64a', '#ffffff', '#2b2d33', '#ff9fbf', '#9b6bd6', '#3fb8c8', '#f2994a'];
  for (let r = 0; r < 3; r++) {
    const y = oy + 190 + r * 130;
    rect(20, y, 690, 14, '#b07a48', { ink: true });
    for (let c = 0; c < 9; c++) helmet(60 + c * 74, y, 0.9, cols[(r * 3 + c * 7) % cols.length]);
  }
  // Mirror
  rect(MIR.x0 - 16, oy + MIR.top - 16, MIR.x1 - MIR.x0 + 32, MIR.bot - MIR.top + 16, '#a8743e', { r: 16, ink: true });
  rect(MIR.x0, oy + MIR.top, MIR.x1 - MIR.x0, MIR.bot - MIR.top, '#dcebf5', { r: 8 });
  rect(MIR.x0, oy + 500, MIR.x1 - MIR.x0, MIR.bot - 500, '#c9d9e4');
  poly([[MIR.x0 + 30, oy + 140], [MIR.x0 + 70, oy + 140], [MIR.x0 + 20, oy + 230]], '#ffffff', { opacity: 0.7 });
  rect(-40, oy + 616, W + 80, 150, '#e8d2b0'); for (let i = 0; i < 12; i++) rect(i * 120 - 40, oy + 616, 3, 150, '#d4bb94');
  rect(-40, oy + 610, W + 80, 8, '#cdb28a');
};

// Cảnh 7 — Ý tưởng (1:35–1:55)
mark('c7');
{
  const S = newSet('front7'), oy = S.oy, t0 = T, d = 20;
  loveAt('ok', t0);
  nhaHoang.front(S);
  const dad = castIn(S, 'boHome', { idSuffix: '7', x: DOORX - 60, y: 612, scale: 1.55, facing: 'left', expression: 'happy' });
  const mom = castIn(S, 'meHome', { idSuffix: '7', x: DOORX + 60, y: 614, scale: 1.52, facing: 'left', expression: 'happy' });
  const h = castIn(S, 'hMeet', { idSuffix: '7', x: 470, y: 650, scale: 1.6, facing: 'right', expression: 'happy' });
  const v = castIn(S, 'vMeet', { idSuffix: '7', x: 370, y: 652, scale: 1.36, facing: 'right', expression: 'happy' });
  // The scooter parked on the left, the two old helmets resting on its seat
  scooter(110, oy + 640, 1.2, { depth: 680, color: '#d9413a' });
  helmet(30, oy + 632, 1.1, '#4a7bd0', { depth: 682 });
  for (const [a, b, l] of [[-18, -22, 16], [6, -30, 20], [16, -14, 12]]) bar(30 + a, oy + 632 + b, l, 3, 60, '#dfe8ff', { depth: 683 });
  helmet(130, oy + 632, 1.0, '#ff9fbf', { depth: 682 });
  cut(S); fadeK('#ffffff', 1, 0, t0, 0.4, 99000);
  musicBed('m_main', 0.16, t0);
  A(v, 'nod', { duration: 1.2 }, t0 + 0.4); A(h, 'wave', { duration: 1.6 }, t0 + 0.6);
  A(mom, 'wave', { duration: 2.2 }, t0 + 0.5); A(dad, 'wave', { duration: 1.6 }, t0 + 0.8);
  chat('Về cẩn thận nha!', 760, 260, t0 + 0.6, t0 + 3.4); chat('Dạ, con chào cô chú!', 330, 300, t0 + 1.4, t0 + 3.4);
  hold(3.6);
  // Hoàng looks at the two old helmets
  cut(S, 300, 460, 1.8);
  const l0 = T;
  for (const c of [h, v]) A(c, 'turn', { facing: 'left' }, l0);
  expr(h, 'thinking', l0 + 0.2); A(h, 'think', { duration: 2 }, l0 + 0.3);
  popK('(nhìn nhìn…)', 420, 170, 32, '#3b3b48', [[l0 + 0.3, l0 + 2.4]], { olw: 7 });
  hold(2.4);
  const c0 = T, cend = c0 + 5.6;
  const c = card((x, y) => {
    rect(x - 20, y - 20, W + 40, H + 40, '#e7edf6');
    for (const [cx, col, cap, o] of [[x + 380, '#4a7bd0', 'nón của Hoàng: trầy xước', { scratch: true }], [x + 900, '#ff9fbf', 'nón của Vân: không cùng kiểu', {}]]) {
      ellipse(cx, y + 520, 200, 26, '#c9d2de');
      if (o.scratch) {
        helmet(cx, y + 470, 5.2, col);
        for (const [a, b, l] of [[-90, -110, 70], [20, -80, 90], [-30, -140, 50], [80, -40, 60], [-120, -40, 40]]) bar(cx + a, y + 470 + b, l, 8, 60, '#dfe8ff');
      } else {
        // A different kind: a cap-style helmet with a visor and a strap
        poly([...Array.from({ length: 13 }, (_, i) => { const a = Math.PI * (i / 12); return [cx - Math.cos(a) * 160, y + 470 - Math.sin(a) * 150]; })], col, { ink: true, lw: 3 });
        poly([[cx + 120, y + 470], [cx + 280, y + 480], [cx + 270, y + 500], [cx + 110, y + 494]], tint(col, 0.2), { ink: true, lw: 3 });
        for (let i = 0; i < 6; i++) circle(cx - 100 + i * 40, y + 400 - (i % 2) * 30, 10, '#ffffff', { opacity: 0.8 });
      }
      text(cx, y + 610, cap, 36, '#3b3b48', { outline: '#ffffff', olw: 7 });
    }
    text(x + 640, y + 110, 'Hai cái nón cũ', 52, '#c0504a', { outline: '#ffffff', olw: 9 });
    text(x + 640, y + 330, '≠', 120, '#e0302a', { outline: '#ffffff', olw: 10, when: [[c0 + 2.6, cend]] });
  });
  cam(c.x, c.y, 1);
  cue('s_pop', c0 + 0.2, 0.4); cue('s_fail', c0 + 2.6, 0.4);
  hold(cend - c0);
  inSet(S); cut(S, 370, 430, 1.7);
  const q0 = T;
  expr(h, 'happy', q0); A(h, 'gesture', { duration: 1.2 }, q0 + 0.1);
  for (const c of [h, v]) A(c, 'turn', { facing: 'right' }, q0);
  A(h, 'turn', { facing: 'left' }, q0 + 0.05);
  say(h, 'Đi mua nón đôi không em?', 2.6, { at: q0 + 0.1 });
  hold(2.8);
  const n0 = T;
  expr(v, 'happy', n0); A(v, 'nod', { duration: 0.6 }, n0 + 0.1); A(v, 'jump', { duration: 0.6 }, n0 + 0.7);
  slam('GẬT CÁI RỤP!', 640, 160, 76, '#ffe14d', n0 + 0.2, n0 + 2.6, '#8a1410', 16); cue('s_drum', n0 + 0.2, 0.7);
  for (let i = 0; i < 4; i++) sparkle(300 + i * 30, oy + 380 + (i % 2) * 20, 10, '#ffffff', { ink: true, depth: 3000, when: cycle(n0 + 0.4, n0 + 2.6, 0.2, 2, i % 2) });
  hold(t0 + d - n0);
}

// Cảnh 8 — Thử nón (1:55–2:20)
mark('c8');
const shop = newSet('shop8');
helmetShop(shop);
const SH = { h: 560, v: 450, y: 650, hs: 1.6, vs: 1.36, rh: 960, rv: 1060, ry: 612, rhs: 1.3, rvs: 1.1 };
const h8 = castIn(shop, 'hMeet', { idSuffix: '8', x: -100, y: SH.y, scale: SH.hs, facing: 'right', expression: 'happy' });
const v8 = castIn(shop, 'vMeet', { idSuffix: '8', x: -200, y: SH.y + 2, scale: SH.vs, facing: 'right', expression: 'happy' });
const hr8 = castIn(shop, 'hMeet', { idSuffix: '8r', x: SH.rh, y: SH.ry, scale: SH.rhs, facing: 'left', expression: 'happy', shadow: false, visible: false });
const vr8 = castIn(shop, 'vMeet', { idSuffix: '8r', x: SH.rv, y: SH.ry + 2, scale: SH.rvs, facing: 'left', expression: 'happy', shadow: false, visible: false });
const girl = castIn(shop, 'shopGirl', { x: 150, y: 640, scale: 1.4, facing: 'right', expression: 'happy' });
// A pair of helmets on the two of them and on their reflections, during [a, b].
const pair = (a, b, hc, vc, o = {}) => {
  const when = [[a, b]], oy = shop.oy;
  if (hc) { wear(oy, SH.h, SH.y, SH.hs, hc, { ...o, when }); wear(oy, SH.rh, SH.ry, SH.rhs, hc, { ...o, when }); }
  if (vc) { wear(oy, SH.v, SH.y + 2, SH.vs, vc, { ...o, ears: false, when }); wear(oy, SH.rv, SH.ry + 2, SH.rvs, vc, { ...o, ears: false, when }); }
};
{
  const S = shop, oy = S.oy, t0 = T, d = 25;
  cut(S); fadeK('#ffffff', 1, 0, t0, 0.4, 99000);
  musicBed('m_guitar', 0.2, t0); // one 30 s take carries the whole shop visit, no loop seam
  pill('Tiệm nón bảo hiểm', 640, 690, 320, 28, '#d9413a', t0 + 0.3, t0 + 3);
  A(h8, 'walk', { to: { x: SH.h, y: oy + SH.y }, duration: 2.2 }, t0 + 0.2);
  A(v8, 'walk', { to: { x: SH.v, y: oy + SH.y + 2 }, duration: 2.4 }, t0 + 0.2);
  SHOW(hr8, t0 + 2.4); SHOW(vr8, t0 + 2.6);
  A(girl, 'wave', { duration: 1.2 }, t0 + 0.8); chat('Dạ mời anh chị!', 230, 300, t0 + 0.8, t0 + 2.8); cue('s_doorbell', t0 + 0.2, 0.5);
  hold(3.0);
  // Three pairs, each with a verdict
  const P = 4.6, p0 = T;
  const verdict = (i, word, sub, col) => {
    const a = p0 + i * P;
    slam(word, 640, 140, 70, col, a + 1.6, a + P, '#2a2350', 14); cue('s_drum', a + 1.6, 0.6);
    if (sub) popK(sub, 640, 220, 30, '#3b3b48', [[a + 1.9, a + P]], { olw: 7 });
    cue('s_pop', a + 0.1, 0.6); cue('s_whoosh', a, 0.3);
  };
  // 1. Black: like a delivery rider
  pair(p0, p0 + P, '#2b2d33', '#2b2d33');
  for (const [x, s, dd] of [[SH.h - 70, 1, 640], [SH.v - 60, 0.85, 640]]) { rect(x - 46 * s, oy + 430, 70 * s, 86 * s, '#3fa86a', { r: 6, ink: true, depth: dd, when: [[p0 + 0.6, p0 + P]] }); text(x - 11 * s, oy + 474, 'GIAO', 14 * s, '#ffffff', { depth: dd + 0.1, when: [[p0 + 0.6, p0 + P]] }); }
  for (const c of [h8, v8, hr8, vr8]) expr(c, 'fierce', p0 + 0.2);
  verdict(0, 'Nghiêm túc quá.', '(trông như đi giao hàng)', '#ffffff');
  // 2. Cat ears: Hoàng only; Vân doubles up laughing
  const p1 = p0 + P;
  pair(p1, p1 + P, '#ffd6e2', null, { ears: true });
  for (const c of [h8, hr8]) expr(c, 'sad', p1 + 0.2);
  popK('(mặt bất lực)', 720, 300, 30, '#3b3b48', [[p1 + 0.4, p1 + P]], { olw: 7 });
  for (const c of [v8, vr8]) { expr(c, 'happy', p1 + 0.4); A(c, 'tremble', { duration: 2.4 }, p1 + 0.5); }
  for (let k = 0; k < 2; k++) popK('ha ha ha!', 380, 330 - k * 6, 36, '#e0508a', cycle(p1 + 0.5, p1 + 3, 0.25, 2, k), { olw: 8 });
  cue('s_giggle', p1 + 0.5, 0.7);
  verdict(1, 'Không.', null, '#ff6a8a');
  // 3. Lime green: two limes
  const p2 = p1 + P;
  pair(p2, p2 + P, '#7ac943', '#7ac943', { lime: true });
  for (const c of [h8, v8, hr8, vr8]) expr(c, 'surprised', p2 + 0.2);
  springIn(p2 + 2.0, p2 + P, (k, when) => { for (const px of [1000, 1100]) { ellipse(XS(px), YS(300), 34 * k / CAM.z, 26 * k / CAM.z, '#9ad84a', { ink: true, depth: 79980, when }); } });
  verdict(2, 'Hai trái chanh.', null, '#c6f06a');
  hold(3 * P);
  // The shop girl brings another pile, a tired but bright smile
  cut(S, 260, 420, 1.5);
  const g0 = T;
  for (const c of [h8, v8, hr8, vr8]) expr(c, 'happy', g0);
  A(girl, 'walk', { to: { x: 280, y: oy + 640 }, duration: 1.2 }, g0);
  group({ when: [[g0, g0 + 5]], drift: { at: r2(g0), for: 1.2, dx: 130, dy: 0, easing: 'linear' } }, () => { for (let i = 0; i < 10; i++) helmet(196, oy + 520 - i * 26, 0.85, ['#ff6a5a', '#ffd23f', '#4a7bd0', '#9b6bd6', '#3fb8c8', COR][i % 6], { depth: 700 + i * 0.1 }); });
  for (let k = 0; k < 2; k++) sweat(320 + k * 14, oy + 370 + k * 18, 1.2, { depth: 3000, when: cycle(g0 + 1, g0 + 5, 0.3, 2, k) });
  popK('(cười mệt nhưng vẫn tươi)', 260, 620, 28, '#3a7a7a', [[g0 + 1.2, g0 + 4.8]], { olw: 7 });
  chat('Còn nhiều lắm nè anh chị!', 300, 200, g0 + 1.4, g0 + 4.8); cue('s_pop', g0 + 1.4, 0.4);
  hold(t0 + d - g0);
}

// Cảnh 9 — Chốt cặp cam hồng (2:20–2:35)
mark('c9');
{
  const S = shop, oy = S.oy, t0 = T;
  cut(S, 760, 380, 1.1);
  A(v8, 'gesture', { duration: 1 }, t0 + 0.2); expr(v8, 'surprised', t0 + 0.2);
  popK('cam hồng!', 640, 140, 44, COR, [[t0 + 0.4, t0 + 1.6]], { outline: '#ffffff', olw: 9 });
  cue('s_ting', t0 + 0.4, 0.6);
  const W0 = t0 + 1.4, W1 = t0 + 7.2;
  springIn(W0, W1, (k, when) => { wear(oy, SH.h, SH.y, SH.hs * k, COR, { sticker: true, when }); wear(oy, SH.v, SH.y + 2, SH.vs * k, COR, { sticker: true, when }); wear(oy, SH.rh, SH.ry, SH.rhs * k, COR, { sticker: true, when }); wear(oy, SH.rv, SH.ry + 2, SH.rvs * k, COR, { sticker: true, when }); });
  // Move them close together
  A(v8, 'walk', { to: { x: SH.v + 40, y: oy + SH.y + 2 }, duration: 0.5 }, W0);
  for (const c of [h8, v8, hr8, vr8]) expr(c, 'happy', W0 + 0.2);
  // Sun rays and sparkles over the mirror
  for (let k = 0; k < 2; k++) for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2 + k * 0.2, at = (q) => [1010 + Math.sin(q) * 700, oy + 380 - Math.cos(q) * 700]; poly([[1010, oy + 380], at(a), at(a + 0.1)], '#fff3b0', { opacity: 0.25, depth: 50, when: cycle(W0 + 0.3, W1, 0.25, 2, k) }); }
  for (let i = 0; i < 10; i++) sparkle(780 + rnd(i + 40) * 400, oy + 140 + rnd(i + 41) * 300, 14, '#ffffff', { ink: true, depth: 3000, when: cycle(W0 + 0.3, W1, 0.2, 2, i % 2) });
  cue('s_ooh', W0 + 0.3, 0.5); cue('s_ting', W0 + 0.6, 0.9);
  say(h8, 'Cặp này!', 1.6, { at: W0 + 1.6 }); say(v8, 'Cặp này!', 1.6, { at: W0 + 1.6 });
  if (DUR.v06) cue('v06', W0 + 1.6);
  slam('CHỐT!', 640, 130, 110, '#ffe14d', W0 + 3.4, W1, '#8a3a10', 18); cue('s_drum', W0 + 3.4, 1); shake(W0 + 3.45, 7);
  musicBed('m_love', 0.18, W0 + 3.4); // the love theme takes over on the pick and runs on into the ride
  A(girl, 'cheer', { duration: 1.4 }, W0 + 3.5); cue('s_clap', W0 + 3.5, 0.6);
  hold(W1 - t0);
  // Off they ride, two coral helmets in the traffic
  const S2 = newSet('ride9'), oy2 = S2.oy, r0 = T, rd = 7.6;
  rideSet(S2, r0, rd);
  // Other riders behind, in plain helmets
  for (const [x0, col, sp] of [[-200, '#2b2d33', 900], [1300, '#9aa3b0', -700], [200, '#ffffff', 500]]) group({ drift: { at: r2(r0), for: rd, dx: sp, dy: 0, easing: 'linear' } }, () => { scooter(x0, oy2 + 560, 0.8, { depth: 540, color: '#8a94a3' }); helmet(x0 - 10, oy2 + 470, 0.85, col, { depth: 541 }); circle(x0 - 10, oy2 + 492, 18, '#e9b98f', { ink: true, depth: 540.5 }); rect(x0 - 32, oy2 + 506, 44, 54, '#6b7a9a', { r: 8, ink: true, depth: 540.4 }); });
  const [h, v] = scooterRide(S2, '9', ['hMeet', 'vMeet'], 490, [COR, COR]);
  A(v, 'hug', { duration: rd }, r0);
  for (const [x, y, s] of [[412, 480, 1.15], [496, 452, 1.42]]) heart(x + 14 * s, oy2 + y - 14 * s, 7 * s, '#ffffff', { depth: 606.5 });
  cut(S2, 560, 400, 1.2);
  cue('s_scooter', r0, 0.3, { len: rd }); cue('s_traffic', r0, 0.2, { len: rd });

  popK('nổi bật giữa dòng xe~', 880, 200, 36, COR, [[r0 + 0.8, r0 + 4.6]], { outline: '#ffffff', olw: 8 });
  // Freeze: a shutter flash and the frame turns into a photo
  const F = r0 + 4.8;
  screenK(-20, -20, W + 40, H + 40, '#ffffff', [[F, F + 0.15]], { depth: 99000 }); cue('s_shutter', F, 0.9);
  springIn(F + 0.15, r0 + rd, (k, when) => {
    const m = 40 * k;
    screenK(-20, -20, W + 40, m + 20, '#ffffff', when, { depth: 98000 }); screenK(-20, H - m - 70 * k, W + 40, m + 90, '#ffffff', when, { depth: 98000 });
    screenK(-20, -20, m + 20, H + 40, '#ffffff', when, { depth: 98000 }); screenK(W - m, -20, m + 20, H + 40, '#ffffff', when, { depth: 98000 });
  });
  popK('Nón đôi · ngày đầu tiên', 640, 664, 34, '#c0504a', [[F + 0.5, r0 + rd]], { olw: 0.1 });
  // The photo flies off as a small polaroid and sticks next to the heart in the corner
  const PF = F + 1.3;
  group({ when: [[PF, PF + 0.6]], drift: { at: r2(PF), for: 0.6, dx: (180 - 640) / CAM.z, dy: (62 - 360) / CAM.z, easing: 'easeIn' } }, () => {
    screenK(640 - 120, 360 - 140, 240, 280, '#ffffff', [[PF, PF + 0.6]], { r: 6, ink: true, depth: 99100 });
    screenK(640 - 100, 360 - 120, 200, 190, '#8fd0f5', [[PF, PF + 0.6]], { depth: 99101 });
    for (const dx of [-30, 30]) screenK(640 + dx - 22, 360 - 40, 44, 44, COR, [[PF, PF + 0.6]], { r: 22, ink: true, depth: 99102 });
  });
  POLA.at = r2(PF + 0.6); cue('s_whoosh', PF, 0.4); cue('s_pop', PF + 0.6, 0.6);
  fadeK('#000000', 0, 1, r0 + rd - 0.4, 0.4, 99500, 6);
  hold(rd);
}

// ======================= Hồi 3 — Sự cố thứ nhất: Cơn sốt =======================
const circS = keep((x, y, r, fill, o) => { setCur(0); circle(XS(x), YS(y), r / CAM.z, fill, o); });
// A thought cloud in screen space: a line of text, bumpy edge, small puffs trailing toward `tail` [x, y].
const thinkK = (line, px, py, a, b, tail, size = 30) => springIn(a, b, (k, when) => {
  const w = (line.length * size * 0.54 + 60) * k, hh = size * 2.3 * k, n = Math.max(3, Math.round(w / 90));
  for (let i = 0; i < n; i++) for (const sy of [-1, 1]) circS(px - w / 2 + (i + 0.5) * (w / n), py + sy * (hh / 2 - 6 * k), hh * 0.4, '#ffffff', { ink: true, depth: 79988, when });
  for (const sx of [-1, 1]) circS(px + sx * (w / 2 - 4 * k), py, hh * 0.5, '#ffffff', { ink: true, depth: 79988, when });
  screenK(px - w / 2, py - hh / 2, w, hh, '#ffffff', when, { r: hh / 2, depth: 79989 });
  if (tail) [[0.45, 11], [0.75, 7]].forEach(([f, r]) => circS(px + (tail[0] - px) * f, py + hh / 2 + (tail[1] - py - hh / 2) * f, r * k, '#ffffff', { ink: true, depth: 79988, when }));
  popK(line, px, py + 1, size * k, '#3b3b48', when, { olw: 0.1 });
});
// A thumbs-up badge in screen space.
const likeS = (px, py, s, when, d = 79200) => {
  circS(px, py, 24 * s, '#3b62c4', { ink: true, depth: d, when });
  screenK(px - 13 * s, py - 3 * s, 8 * s, 15 * s, '#ffffff', when, { r: 2 * s, depth: d + 1 });
  screenK(px - 3 * s, py - 5 * s, 15 * s, 17 * s, '#ffffff', when, { r: 4 * s, depth: d + 1 });
  screenK(px - 1 * s, py - 16 * s, 7 * s, 14 * s, '#ffffff', when, { r: 3 * s, depth: d + 1 });
};
// Heat shimmer: wavy lines rising off a hot head at (x, top).
const heatWaves = (x, top, a, b, s = 1, d = 3000) => {
  for (let k = 0; k < 2; k++) for (let j = -1; j <= 1; j++) for (let i = 0; i < 4; i++) bar(x + j * 30 * s + (i % 2 ? 6 : -6) * s * (k ? -1 : 1), top - 16 * s - i * 14 * s, 15 * s, 3.5 * s, (i % 2 ? 35 : -35) * (k ? -1 : 1), '#ff8a5a', { depth: d, when: cycle(a, b, 0.18, 2, k) });
};
const APP_FB = { name: 'Facebook', color: '#3b62c4' };

const HEAD = { x: 835, y: 390 }; // his head's middle when sitting up in bed
const VHEAD = { x: 380, y: 470 }; // Vân's head at her desk (desk centre 420)
const clockHands = (oy, h, m, when) => {
  bar(540, oy + 150, 24, 5, ((h % 12) + m / 60) * 30, '#3a3a3a', { depth: 5, when });
  bar(540, oy + 150, 34, 3.5, m * 6, '#e0645a', { depth: 5, when });
};
// Sick look on Hoàng: flushed face, wet towel, thermometer in his mouth.
const sickFace = (oy, when, o = {}) => {
  const x = HEAD.x, y = oy + HEAD.y;
  circle(x, y + 8, 44, '#ff5a4a', { opacity: 0.22, depth: 3000, when });
  blush([x - 26, x + 22], y + 20, when, 3001);
  rect(x - 46, y - 46, 88, 24, '#cfe9ff', { r: 8, ink: true, depth: 3002, when }); for (let i = 0; i < 3; i++) rect(x - 34 + i * 26, y - 44, 4, 20, '#9fcbef', { depth: 3003, when });
  if (o.thermo !== false) { bar(x - 22, y + 30, 52, 6, -62, '#ffffff', { depth: 3004, when, ink: true }); circle(x - 22, y + 30, 6, '#e0302a', { depth: 3005, when }); }
};

// Vân's desk at the office in Thảo Điền: paper piles, a spreadsheet on the monitor, the phone face down.
const vanDesk = (S, cx, o = {}) => {
  const oy = S.oy, x0 = o.x0 ?? 0, x1 = o.x1 ?? W, d = 570;
  rect(x0, oy, x1 - x0, H, '#eef2f7');
  rect(x0, oy + 560, x1 - x0, 160, '#c9ced8'); rect(x0, oy + 548, x1 - x0, 12, '#b3bac6');
  // Window onto the trees of Thảo Điền
  rect(cx - 250, oy + 70, 220, 170, '#bfe3ff', { r: 6, ink: true }); circle(cx - 190, oy + 220, 50, '#79bf6a'); circle(cx - 110, oy + 230, 40, '#6fae62'); rect(cx - 144, oy + 70, 6, 170, '#ffffff');
  rect(cx + 60, oy + 90, 190, 60, '#2f7a4a', { r: 8, ink: true }); text(cx + 155, oy + 112, 'KẾ TOÁN', 22, '#ffffff'); text(cx + 155, oy + 136, 'Thảo Điền', 15, '#d8f0dc');
  // Desk in front of her (she sits, feet at y 560); everything on it rests on top Y
  const Y = oy + 500;
  rect(cx - 280, Y, 560, 20, '#e6e9ee', { ink: true, depth: d });
  rect(cx - 262, Y + 20, 16, 42, '#8a94a3', { depth: d }); rect(cx + 246, Y + 20, 16, 42, '#8a94a3', { depth: d });
  // Monitor with a spreadsheet
  rect(cx + 70, Y - 152, 190, 130, '#2b2d33', { r: 6, ink: true, depth: d + 1 }); rect(cx + 78, Y - 144, 174, 114, '#ffffff', { depth: d + 2 });
  for (let r = 0; r < 7; r++) for (let c = 0; c < 5; c++) rect(cx + 80 + c * 34, Y - 142 + r * 16, 32, 14, r === 0 ? '#3fb56a' : (r + c) % 3 ? '#eaf6ee' : '#cfeedd', { depth: d + 3 });
  rect(cx + 158, Y - 22, 14, 22, '#2b2d33', { depth: d + 1 });
  rect(cx + 70, Y - 12, 120, 10, '#3a3d44', { r: 3, depth: d + 1 }); // keyboard
  // Paper piles
  for (const [px, n] of [[cx - 230, 14], [cx - 160, 9], [cx + 230, 11]]) for (let i = 0; i < n; i++) rect(px - 30 + ((i * 7) % 9) - 4, Y - 12 - i * 12, 64, 12, i % 2 ? '#ffffff' : '#f3f1ea', { ink: true, depth: d + 1 });
  // Mug
  rect(cx + 196, Y - 34, 24, 30, '#f2a0a8', { r: 4, ink: true, depth: d + 1 });
  if (o.phone !== false) rect(cx - 10, Y - 12, 64, 12, '#2b2d33', { r: 4, ink: true, depth: d + 2, when: o.phone });
};
const VDESK = (S, id, cx, o = {}) => {
  const v = castIn(S, 'vanWork', { idSuffix: id, x: cx - 40, y: 560, scale: 1.4, facing: 'right', expression: o.expression ?? 'neutral' });
  A(v, 'sit', { duration: 40 }, T);
  return v;
};
// Spinning "click clack" while she types.
const typing = (v, x, y, a, b) => {
  for (let t = a; t < b - 0.6; t += 0.7) A(v, 'gesture', { duration: 0.6 }, t);
  for (let k = 0; k < 2; k++) popK(k ? 'lạch cạch' : 'tạch tạch', x + k * 30, y - k * 30, 26, '#4a5668', cycle(a, b, 0.3, 2, k), { olw: 6 });
  cue('s_typing', a, 0.35, { loop: true, len: b - a });
};

// Cảnh 10 — Cầu nối (2:35–2:50): the two coral helmets hanging side by side, the light going dim.
mark('c10');
{
  const S = newSet('hooks10'), oy = S.oy, t0 = T, d = 15;
  rect(0, oy, W, H, '#f3e6cf');
  for (let i = 0; i < 9; i++) rect(i * 150, oy, 4, 560, '#e6d4b6');
  rect(0, oy + 560, W, 160, '#c9a77c'); rect(0, oy + 552, W, 10, '#a8774e');
  // Sun patch from a window, sliding as the day goes
  for (let k = 0; k < 6; k++) poly([[150 + k * 40, oy + 80], [420 + k * 40, oy + 80], [520 + k * 60, oy + 560], [250 + k * 60, oy + 560]], '#fff6d8', { opacity: 0.5, when: [[t0 + (k * d) / 6, t0 + ((k + 1) * d) / 6]] });
  // A wooden rack with two hooks, the helmets hanging from their straps
  rect(420, oy + 230, 440, 34, '#a8774e', { r: 6, ink: true });
  for (const hx of [540, 740]) {
    rect(hx - 6, oy + 258, 12, 28, '#6b4a2e', { r: 4, ink: true });
    line(hx - 30, oy + 380, hx, oy + 286, 4, '#3a3a3a'); line(hx + 30, oy + 380, hx, oy + 286, 4, '#3a3a3a');
    helmet(hx, oy + 420, 2.4, COR); heart(hx + 30, oy + 380, 16, '#ffffff', { ink: true, stroke: INK, lw: 1.5 });
  }
  pottedPlant(1080, oy + 560, 1.2);
  cut(S, 640, 330, 1.25);
  fadeK('#000000', 1, 0, t0, 0.4, 99000);
  musicBed('m_piano', 0.16, t0);
  fadeK('#2a2f4a', 0, 0.35, t0 + 2, 9, 78000, 10);
  screenK(-20, -20, W + 40, H + 40, '#2a2f4a', [[t0 + 11, t0 + d]], { depth: 78000, opacity: 0.35 });
  narrateK(['"Yêu nhau, hiểu nhau, nón cũng đã đội chung.', 'Nhưng yêu nhau đâu có nghĩa là không giận.', 'Đôi khi chỉ một câu nhắn tin thôi cũng đủ thành bão."'], t0 + 1.2, [3.6, 4.0, 4.8]);
  fadeK('#000000', 0, 1, t0 + d - 0.5, 0.5, 99500, 6);
  hold(d);
}

// Cảnh 11 — Chủ nhật, Hoàng ốm (2:50–3:05)
mark('c11');
const S11 = newSet('sick11'); nhaHoang.bedroomSick(S11);
const hSick = castIn(S11, 'hHome', { idSuffix: 's', x: HB.x, y: HB.y, scale: HB.s, facing: 'left', expression: 'sad' });
A(hSick, 'sit', { duration: 200 }, T);
{
  const S = S11, oy = S.oy, t0 = T, d = 15, h = hSick;
  clockHands(oy, 10, 0, [[t0, t0 + d]]);
  cut(S, 640, 360, 1.0);
  fadeK('#000000', 1, 0, t0, 0.4, 99000);
  pill('Chủ nhật', 640, 70, 200, 30, '#4a6fb0', t0 + 0.3, t0 + 2.6);
  loveAt('ok', t0, 136);
  sickFace(oy, [[t0, t0 + 8.0]]); sickFace(oy, [[t0 + 8.0, t0 + d]], { thermo: false });
  heatWaves(HEAD.x, oy + HEAD.y - 50, t0, t0 + d);
  popK('38.5°', 1010, 250, 34, '#e0302a', [[t0 + 0.6, t0 + 3]], { olw: 7 });
  hold(3);
  cut(S, 700, 380, 1.5);
  const p0 = T, pe = p0 + 7.2;
  cue('s_vibrate', p0, 0.6);
  const ph = phoneScreen(90, 150, 420, 380, p0, pe, { app: APPS.messenger, title: 'Vân' });
  ph.bubble('L', ['Hôm nay anh sao rồi?'], 120, p0 + 0.3, pe); voice('Hôm nay anh sao rồi?', p0 + 0.3);
  popK('đang gõ…', 300, 470, 20, '#8a94a8', [[p0 + 1.6, p0 + 3.2]], { olw: 0.1 });
  A(h, 'tremble', { duration: 1.4 }, p0 + 1.8); popK('(run tay gõ…)', 1010, 180, 28, '#3b3b48', [[p0 + 1.8, p0 + 3.2]], { olw: 7 });
  ph.bubble('R', ['Anh ổn mà,', 'đang nghỉ ngơi thôi.'], 190, p0 + 3.2, pe); voice('Anh ổn mà, đang nghỉ ngơi thôi.', p0 + 3.2);
  expr(h, 'happy', p0 + 3.2); expr(h, 'sad', p0 + 4.6);
  popK('(cười cho có)', 1010, 180, 28, '#3b3b48', [[p0 + 3.4, p0 + 4.8]], { olw: 7 });
  // Then the cough
  popK('KHỤ KHỤ!', 1000, 170, 56, '#ffffff', [[p0 + 5.0, pe]], { outline: '#4a5668', olw: 10 }); cue('s_cough', p0 + 5.0, 0.8); shake(p0 + 5.0, 6); shake(p0 + 5.8, 5);
  A(h, 'tremble', { duration: 1.4 }, p0 + 5.0);
  // The thermometer drops out of his mouth onto the blanket
  group({ when: [[p0 + 5.0, t0 + d]], drift: { at: r2(p0 + 5.0), for: 0.5, dx: -10, dy: 120, easing: 'easeIn' } }, () => { bar(HEAD.x - 22, oy + HEAD.y + 30, 52, 6, -100, '#ffffff', { depth: 3004, ink: true }); circle(HEAD.x - 22, oy + HEAD.y + 30, 6, '#e0302a', { depth: 3005 }); });
  popK('(rớt luôn nhiệt kế)', 1000, 250, 26, '#3b3b48', [[p0 + 5.5, pe]], { olw: 7 }); cue('s_boing', p0 + 5.5, 0.3);
  hold(pe - p0);
  cut(S, 640, 360, 1.0);
  narrateK(['"Sốt thì sốt, nhưng không cho người yêu biết.', 'Sĩ diện đàn ông mà."'], T + 0.2, [3.0, 2.2]);
  hold(Math.max(t0 + d - T, 5.6));
}

// Cảnh 12 — Tin nhắn của Vân (3:05–3:20)
mark('c12');
{
  const S = S11, oy = S.oy, t0 = T, h = hSick;
  clockHands(oy, 4, 0, [[t0, t0 + 4.2]]);
  sickFace(oy, [[t0, t0 + 4.2]]);
  cut(S, 700, 380, 1.5);
  cue('s_vibrate', t0, 0.6);
  const ph = phoneScreen(90, 150, 420, 380, t0, t0 + 4.2, { app: APPS.messenger, title: 'Vân' });
  ph.bubble('L', ['Mai em có việc,', 'em tự đi làm nha anh.'], 120, t0 + 0.3); voice('Mai em có việc, em tự đi làm nha anh.', t0 + 0.3);
  expr(h, 'thinking', t0 + 2.2); A(h, 'think', { duration: 2 }, t0 + 2.2);
  popK('…?', 1000, 200, 60, '#3b3b48', [[t0 + 2.4, t0 + 4.2]], { olw: 9 });
  hold(4.2);
  // His thought: Vân alone at a crossroads, beaming on her own scooter
  const T1 = newSet('think12a'), oy1 = T1.oy, a = T, ae = a + 4.0;
  rect(0, oy1, W, H, '#eaf3ff');
  for (let i = 0; i < 7; i++) rect(80 + i * 170, oy1 + 300 - (i % 3) * 60, 140, 260 + (i % 3) * 60, ['#f6d58a', '#f7b9c9', '#a8d8c8'][i % 3], { ink: true });
  rect(0, oy1 + 560, W, 160, '#8f97a3'); rect(0, oy1 + 554, W, 10, '#c9ccd2');
  for (let i = 0; i < 9; i++) rect(300 + i * 80, oy1 + 650, 50, 60, '#ffffff', { opacity: 0.85 });
  rect(1040, oy1 + 260, 12, 300, '#3a3d44', { ink: true }); rect(1010, oy1 + 150, 72, 130, '#2b2d33', { r: 10, ink: true });
  for (const [k, c] of [[0, '#5a2a2a'], [1, '#5a4a2a'], [2, '#3fe07a']]) circle(1046, oy1 + 180 + k * 38, 14, c, { ink: true });
  const vA = castIn(T1, 'vL0', { idSuffix: '12a', x: 640, y: 600, scale: 1.3, facing: 'right', expression: 'happy' });
  A(vA, 'sit', { duration: 6 }, a);
  scooter(632, oy1 + 600, 1.17, { depth: 606, color: '#f2a0a8' }); helmet(645, oy1 + 472, 1.23, COR, { depth: 602 });
  for (let i = 0; i < 8; i++) sparkle(500 + rnd(i + 3) * 300, oy1 + 300 + rnd(i + 4) * 160, 12, '#ffe14d', { ink: true, depth: 3000, when: cycle(a, ae, 0.2, 2, i % 2) });
  for (let i = 0; i < 4; i++) rect(380 - i * 30, oy1 + 470 + i * 30, 120, 6, '#ffffff', { r: 3, when: cycle(a, ae, 0.15, 2, i % 2) });
  thoughtFrame(oy1, [[a, ae]]);
  cut(T1);
  popK('Tự do~!', 640, 120, 64, '#f2804a', [[a + 0.4, ae]], { outline: '#ffffff', olw: 10 }); cue('s_dream', a, 0.6);
  pill('em tự chạy xe', 640, 230, 300, 28, '#3b3b48', a + 0.8, ae);
  hold(4.0);
  // …while riding pillion she only smiles politely
  const T2 = newSet('think12b'), oy2 = T2.oy, b = T, be = b + 3.6;
  rect(0, oy2, W, H, '#f3ead8');
  for (let i = 0; i < 7; i++) rect(80 + i * 170, oy2 + 300 - (i % 3) * 60, 140, 260 + (i % 3) * 60, ['#e8dcc0', '#e0d0b4', '#d8ccb0'][i % 3], { ink: true });
  rect(0, oy2 + 560, W, 160, '#a8a29a');
  const [hB, vB] = scooterRide(T2, '12b', ['hMeet', 'vMeet'], 640, [COR, COR]);
  expr(vB, 'neutral', b); expr(hB, 'happy', b);
  for (let k = 0; k < 3; k++) sweat(500, oy2 + 470 + k * 16, 1.1, { depth: 3000, when: cycle(b, be, 0.3, 3, k) });
  thoughtFrame(oy2, [[b, be]]);
  cut(T2);
  pill('trước giờ…', 640, 110, 240, 30, '#8a6a4a', b + 0.2, be);
  popK('(cười gượng)', 420, 330, 34, '#3b3b48', [[b + 0.8, be]], { olw: 8 });
  hold(3.6);
  // Back to him
  cut(S, 760, 380, 1.4);
  const c = T, ce = Math.max(t0 + 15, c + 0.3 + (DUR.h06 ?? 0) + 0.5);
  clockHands(oy, 4, 0, [[c, ce]]); sickFace(oy, [[c, ce]]);
  expr(h, 'sad', c);
  thinkK('Hay là em thích tự đi,', 470, 90, c + 0.3, ce, null);
  thinkK('chỉ sợ mình buồn nên mới để mình chở?', 560, 210, c + 1.6, ce, [730, 320], 28);
  voice('Hay là em thích tự đi, chỉ sợ mình buồn nên mới để mình chở?', c + 0.3);
  hold(ce - c);
}

// Cảnh 13 — Câu nhắn hiểu lầm (3:20–3:35)
mark('c13');
{
  const S = S11, oy = S.oy, t0 = T, h = hSick, he = t0 + 4.6;
  clockHands(oy, 4, 30, [[t0, he]]); sickFace(oy, [[t0, he]], { thermo: false });
  cut(S, 700, 380, 1.5);
  expr(h, 'angry', t0);
  // Steam off his head
  for (let k = 0; k < 3; k++) for (let i = 0; i < 3; i++) circle(HEAD.x - 30 + i * 30, oy + HEAD.y - 70 - k * 26, 16 - k * 3, '#ffffff', { ink: true, stroke: '#b8c4d6', lw: 1.5, depth: 3006, when: cycle(t0, he, 0.15, 3, (k + i) % 3) });
  const ph = phoneScreen(90, 150, 420, 380, t0, he, { app: APPS.messenger, title: 'Vân' });
  ph.bubble('L', ['Mai em có việc,', 'em tự đi làm nha anh.'], 110, t0, he);
  popK('đang gõ…', 300, 470, 20, '#8a94a8', [[t0 + 0.3, t0 + 1.6]], { olw: 0.1 });
  ph.bubble('R', ['Em thích tự đi làm thì', 'lần sau anh không chở nữa.'], 200, t0 + 1.6, he); voice('Em thích tự đi làm thì lần sau anh không chở nữa.', t0 + 1.6);
  popK('GỬI.', 1010, 190, 60, '#ffffff', [[t0 + 2.2, he]], { outline: '#4a5668', olw: 10 }); cue('s_swipe', t0 + 2.2, 0.6);
  hold(he - t0);
  // Her side, that evening
  const S2 = newSet('vroom13'), oy2 = S2.oy, v0 = T, ve = t0 + 15;
  vanRoom(S2, { dark: true });
  const v = castIn(S2, 'vBday', { idSuffix: '13', x: VBED.x, y: VBED.y, scale: 1.4, facing: 'left', expression: 'neutral' });
  A(v, 'sit', { duration: 12 }, v0);
  rect(-60, oy2 - 60, W + 120, H + 120, '#1a1e4a', { opacity: 0.2, depth: 2500 });
  cut(S2, VBED.x - 140, 380, 1.5);
  cue('s_notify', v0, 0.6);
  const ph2 = phoneScreen(90, 150, 420, 380, v0, v0 + 2.0, { app: APPS.messenger, title: 'Hoàng' });
  ph2.bubble('L', ['Em thích tự đi làm thì', 'lần sau anh không chở nữa.'], 150, v0 + 0.2, v0 + 2.0);
  expr(v, 'surprised', v0 + 1.0); A(v, 'startle', { duration: 0.6 }, v0 + 1.0);
  // The line blown up, shaking
  const z0 = v0 + 2.0, z1 = z0 + 2.4;
  screenK(-20, -20, W + 40, H + 40, '#1a1e4a', [[z0, z1]], { depth: 79000, opacity: 0.55 });
  for (let k = 0; k < 2; k++) {
    popK('Em thích tự đi làm thì', 640 + (k ? 7 : -7), 290 + (k ? -4 : 4), 60, '#ffffff', cycle(z0, z1, 0.06, 2, k), { outline: '#c0304a', olw: 10 });
    popK('LẦN SAU ANH KHÔNG CHỞ NỮA.', 640 + (k ? -7 : 7), 400 + (k ? 4 : -4), 64, '#ffe14d', cycle(z0, z1, 0.06, 2, k), { outline: '#c0304a', olw: 11 });
  }
  cue('s_tense', z0, 0.7);
  hold(z1 - v0);
  // Her thought: Hoàng running off, the scooter lifted over his head
  const F = newSet('flee13'), oyf = F.oy, f0 = T, fe = f0 + 3.0;
  rect(0, oyf, W, H, '#fde9ef'); rect(0, oyf + 560, W, 160, '#d8c8c0');
  const hf = castIn(F, 'hMeet', { idSuffix: '13f', x: 260, y: 600, scale: 1.4, facing: 'right', expression: 'scared' });
  A(hf, 'run', { to: { x: 1500, y: oyf + 600 }, duration: 3.0 }, f0);
  group({ drift: { at: r2(f0), for: 3.0, dx: 1240, dy: 0, easing: 'linear' } }, () => { scooter(250, oyf + 362, 1.0, { depth: 3000, color: '#d9413a' }); for (let i = 0; i < 3; i++) circle(150 - i * 40, oyf + 590, 20 - i * 4, '#ffffff', { ink: true, stroke: '#b8a8a0', lw: 1.5, depth: 590 }); });
  thoughtFrame(oyf, [[f0, fe]]);
  cut(F);
  popK('(chạy mất dép!)', 640, 140, 46, '#c0304a', [[f0 + 0.3, fe]], { outline: '#ffffff', olw: 9 }); cue('s_whoosh', f0 + 0.2, 0.7);
  hold(3.0);
  // Back: puffed cheeks, the phone face down on the pillow
  cut(S2, VBED.x - 60, 380, 1.6);
  const g = T;
  expr(v, 'angry', g); A(v, 'crossArms', { duration: ve - g }, g + 0.3); A(v, 'turn', { facing: 'right' }, g + 0.5);
  loveAt('crack', g + 0.6);
  blush([VBED.x - 40, VBED.x + 10], oy2 + 400, [[g, ve]], 3001);
  rect(1004, oy2 + 470, 58, 12, '#2b2d33', { r: 4, ink: true, depth: 2601, when: [[g + 0.3, ve]] }); cue('s_flat', g + 0.3, 0.5);
  slam('DỖI', 640, 150, 130, '#ff8fb0', g + 0.6, ve, '#7a1a3a', 18); cue('s_slam', g + 0.6, 0.7); shake(g + 0.65, 6);
  hold(ve - g);
}

// Cảnh 14 — Hoàng trong cơn sốt (3:35–3:55): spinning thoughts, a thermometer shooting up, the screen wobbling.
mark('c14');
{
  const S = S11, oy = S.oy, t0 = T, d = 20, h = hSick, he = t0 + 12.4;
  clockHands(oy, 11, 0, [[t0, t0 + d]]); sickFace(oy, [[t0, t0 + d]], { thermo: false });
  heatWaves(HEAD.x, oy + HEAD.y - 50, t0, t0 + d);
  expr(h, 'surprised', t0);
  cut(S, HEAD.x - 60, 330, 1.7);
  musicBed('m_tired', 0.16, t0);
  const Q = ['Em chán rồi?', 'Mình lỡ lời à?', 'Hay em muốn dừng?'];
  Q.forEach((q, i) => { thinkK(q, 420 + i * 40, 150 + i * 120, t0 + 0.4 + i * 1.7, t0 + 2.1 + i * 1.7, [700, 300], 34); voice(q, t0 + 0.4 + i * 1.7); });
  // Then all three orbit his head, faster and faster
  const a = t0 + 5.6, cx = 680, cy = 400;
  let t = a, step = 0.5, j = 0;
  while (t < he) {
    const e = Math.min(he, t + step);
    Q.forEach((q, i) => { const ang = j * 0.8 + (i * Math.PI * 2) / 3; popK(q, cx + Math.cos(ang) * 280, cy + Math.sin(ang) * 210, 34, '#3b3b48', [[t, e]], { olw: 8 }); });
    t = e; step = Math.max(0.07, step * 0.86); j++;
  }
  cue('s_dream', a, 0.5); cue('s_tense', a + 3, 0.6);
  // Fever wobble: wavy orange bands and a red pulse
  for (let k = 0; k < 2; k++) for (let i = 0; i < 9; i++) screenK(-20, i * 90 + k * 45 - 20, W + 40, 40, '#ff8a5a', cycle(a, he, 0.16, 2, k), { depth: 78000, opacity: 0.12 });
  screenK(-20, -20, W + 40, H + 40, '#ff3a2a', cycle(a + 2, he, 0.3, 2, 0), { depth: 78001, opacity: 0.12 });
  for (let s = 0; s < 5; s++) shake(a + 1 + s * 1.3, 4);
  // The thermometer gauge shoots up
  screenK(1150, 120, 44, 460, '#ffffff', [[a, he]], { r: 22, ink: true, depth: 79000 });
  circS(1172, 600, 40, '#e0302a', { ink: true, depth: 79001, when: [[a, he]] });
  const lv = [[480, '38°'], [400, '39°'], [320, '39.5°'], [240, '40°'], [140, '40.5°!!']];
  lv.forEach(([top, lab], i) => {
    const w = [[a + i * 1.3, i === lv.length - 1 ? he : a + (i + 1) * 1.3]];
    screenK(1160, top, 24, 600 - top, '#e0302a', w, { r: 12, depth: 79002 });
    popK(lab, 1080, top + 10, 34, '#e0302a', w, { olw: 8 });
  });
  cue('s_ting', a + 5.2, 0.5);
  hold(he - t0);
  // Wide, still dizzy, the narrator
  cut(S, 640, 360, 1.0);
  expr(h, 'sad', T);
  narrateK(['"Người đang sốt thì không nên suy nghĩ.', 'Tiếc là Hoàng không biết điều đó."'], T + 0.3, [3.2, 3.4]);
  hold(t0 + d - T);
}

// Cảnh 15 — Thứ hai, không hồi âm (3:55–4:10): split screen.
mark('c15');
{
  const S = newSet('split15'), oy = S.oy, t0 = T, d = 15;
  // Left: his room
  rect(0, oy, 640, H, '#dfe7f1'); rect(0, oy + 560, 640, 160, '#b9c4d4'); rect(0, oy + 548, 640, 12, '#a3b1c6');
  bed(300, 590, oy + 496, 525, { duvetColor: '#9fc3e8', wood: '#a8774e' });
  const h = castIn(S, 'hHome', { idSuffix: '15', x: 440, y: 520, scale: 1.45, facing: 'left', expression: 'scared' });
  A(h, 'sit', { duration: d }, t0);
  // Right: her desk
  vanDesk(S, 960, { x0: 640, x1: 1280 });
  const v = VDESK(S, '15', 960, { expression: 'fierce' });
  rect(636, oy - 20, 10, H + 40, '#ffffff', { ink: true, depth: 5000 });
  cut(S);
  fadeK('#000000', 1, 0, t0, 0.3, 99000);
  pill('Thứ hai', 640, 50, 180, 28, '#4a6fb0', t0 + 0.2, t0 + 2.6);
  musicBed('m_tired', 0.14, t0);
  const ph = phoneScreen(24, 110, 300, 360, t0 + 0.5, t0 + d, { app: APPS.messenger, title: 'Vân' });
  ph.bubble('R', ['Em đi làm chưa?'], 110, t0 + 0.8); voice('Em đi làm chưa?', t0 + 0.8);
  ph.bubble('R', ['Em ăn sáng chưa?'], 180, t0 + 3.2); voice('Em ăn sáng chưa?', t0 + 3.2);
  popK('(không có trả lời)', 174, 430, 20, '#8a94a8', [[t0 + 5.2, t0 + d]], { olw: 0.1 });
  // His face drains, sweat pours
  const pale = [[t0 + 5.4, t0 + d]];
  circle(432, oy + 382, 44, '#8fb0e0', { opacity: 0.35, depth: 3000, when: pale });
  for (let k = 0; k < 4; k++) sweat(396 + (k % 2) * 70, oy + 356 + k * 14, 1.2, { depth: 3001, when: cycle(t0 + 5.4, t0 + d, 0.25, 4, k) });
  A(h, 'tremble', { duration: d - 6 }, t0 + 5.6);
  slam('LO SỐT VÓ', 320, 560, 72, '#ffffff', t0 + 6.4, t0 + d, '#3a4a8a', 14); cue('s_slam', t0 + 6.4, 0.6);
  // Her side: buried in work, the phone face down
  typing(v, 1060, 250, t0 + 0.4, t0 + d);
  popK('(điện thoại úp)', 880, 640, 22, '#4a5668', [[t0 + 7.6, t0 + d]], { olw: 6 });
  hold(d);
}

// Cảnh 16 — Spam like (4:10–4:30)
mark('c16');
{
  const S = S11, oy = S.oy, t0 = T, h = hSick;
  const all = [[t0, t0 + 6.6]];
  clockHands(oy, 12, 0, all); sickFace(oy, all, { thermo: false });
  cut(S, 640, 360, 1.0);
  musicBed('m_main', 0.16, t0);
  pill('12 giờ trưa', 640, 70, 220, 30, '#e0702a', t0 + 0.2, t0 + 2.0);
  circle(540, oy + 150, 60, '#ffe14d', { opacity: 0.35, depth: 4, when: [[t0 + 0.2, t0 + 2.0]] }); cue('s_tick', t0 + 0.2, 0.6);
  expr(h, 'fierce', t0 + 1.2); A(h, 'cheer', { duration: 1 }, t0 + 1.3);
  popK('Quyết rồi!', 1010, 180, 46, '#ffe14d', [[t0 + 1.3, t0 + 2.4]], { outline: '#2a2350', olw: 9 });
  hold(2.4);
  // His phone: her profile, liking everything
  cut(S, 747, 380, 1.2);
  const p0 = T, pe = p0 + 4.2;
  LOVE_OFF.push([p0, pe]);
  const P = { x: 40, y: 40, w: 520, h: 640 };
  phoneScreen(P.x, P.y, P.w, P.h, p0, pe, { app: APP_FB, title: 'Vân' });
  const pages = [['Năm ngoái', 'Hai năm trước', 'Ba năm trước'], ['Ảnh đại diện', 'Thời sinh viên', 'Tận năm nhất!']];
  pages.forEach((caps, pg) => {
    const pa = p0 + 0.3 + pg * 1.9, pb = pg ? pe : pa + 1.9;
    caps.forEach((cap, i) => {
      const y = P.y + 120 + i * 170, w = [[pa, pb]], press = pa + 0.35 + i * 0.45;
      screenK(P.x + 40, y, 200, 140, ['#a8d8c8', '#f7b9c9', '#f6d58a'][(i + pg) % 3], w, { r: 10, ink: true, depth: 79102 });
      circS(P.x + 110, y + 60, 22, '#ffffff', { depth: 79103, when: w }); screenK(P.x + 80, y + 86, 100, 40, '#ffffff', w, { r: 18, depth: 79103 });
      popK(cap, P.x + 370, y + 40, 24, '#2f2f3a', w, { olw: 0.1 });
      screenK(P.x + 300, y + 80, 140, 40, '#e6e9f0', [[pa, press]], { r: 20, depth: 79102 });
      popK('Thích', P.x + 370, y + 101, 20, '#4a5668', [[pa, press]], { olw: 0.1 });
      screenK(P.x + 300, y + 80, 140, 40, '#3b62c4', [[press, pb]], { r: 20, depth: 79102 });
      popK('Đã thích', P.x + 370, y + 101, 20, '#ffffff', [[press, pb]], { olw: 0.1 });
      cue('s_pop', press, 0.4);
      // Thumbs fly off like fireworks
      for (let n = 0; n < 5; n++) { const ang = (n / 5) * Math.PI * 2 + i; group({ when: [[press, press + 0.8]], drift: { at: r2(press), for: 0.8, dx: (Math.cos(ang) * 220) / CAM.z, dy: (Math.sin(ang) * 160 - 120) / CAM.z, easing: 'easeOut' } }, () => likeS(P.x + 370, y + 100, 0.8, [[press, press + 0.8]], 79300)); }
    });
  });
  expr(h, 'fierce', p0);
  for (let k = 0; k < 2; k++) popK('LIKE! LIKE! LIKE!', 900, 170 - k * 6, 40, '#3b62c4', cycle(p0 + 0.3, pe, 0.2, 2, k), { outline: '#ffffff', olw: 9 });
  // His fingertip smoking from all that tapping
  for (let k = 0; k < 3; k++) for (let n = 0; n < 3; n++) circS(640 + n * 16, 600 - n * 26 - k * 8, 12 + n * 4, '#eef1f7', { ink: true, depth: 79400, when: cycle(p0 + 1.6, pe, 0.15, 3, (k + n) % 3) });
  popK('(ngón tay bốc khói)', 720, 660, 26, '#3b3b48', [[p0 + 1.6, pe]], { olw: 7 });
  hold(pe - p0);
  // Her desk: the phone hopping on the table
  const D = newSet('desk16'), oyd = D.oy, q0 = T, qe = q0 + 23.4;
  vanDesk(D, 420, { phone: false });
  const v = VDESK(D, '16', 420, { expression: 'neutral' });
  cut(D, 640, 360, 1.0);
  typing(v, 520, 230, q0, q0 + 0.8);
  const jump = q0 + 0.6, flip = jump + 2.6;
  // The phone buzzes so hard it walks across the desk
  group({ drift: { at: r2(jump), for: r2(flip - jump), dx: -90, dy: 0, easing: 'linear' } }, () => {
    for (let k = 0; k < 2; k++) rect(410, oyd + 488 - (k ? 16 : 0), 64, 12, '#2b2d33', { r: 4, ink: true, depth: 573, when: cycle(jump, flip, 0.08, 2, k) });
    for (let k = 0; k < 2; k++) for (const sx of [-1, 1]) bar(442 + sx * 52, oyd + 478, 18, 3, sx * 70, '#4a5668', { depth: 574, when: cycle(jump, flip, 0.08, 2, k) });
  });
  // …and knocks the pen cup over
  const hit = jump + 1.6;
  rect(330, oyd + 462, 26, 38, '#7ab0d8', { r: 4, ink: true, depth: 572, when: [[q0, hit]] });
  for (const [dx, deg, col] of [[6, -10, '#e0302a'], [13, 4, '#2a7ae0'], [20, 14, '#3a3a3a']]) bar(330 + dx, oyd + 464, 26, 3, deg, col, { depth: 571.9, when: [[q0, hit]] });
  rect(318, oyd + 474, 38, 26, '#7ab0d8', { r: 4, ink: true, depth: 572, when: [[hit, qe]] });
  for (const [x, deg, col] of [[292, -80, '#e0302a'], [306, -100, '#2a7ae0'], [280, -70, '#3a3a3a']]) bar(x, oyd + 494, 26, 3, deg, col, { depth: 572.1, when: [[hit, qe]] });
  cue('s_crash', hit, 0.35); popK('loảng xoảng!', 280, 560, 30, '#4a5668', [[hit, hit + 1.0]], { olw: 7 });
  cue('s_vibrate', jump, 0.8, { len: 2.6 });
  for (let k = 0; k < 2; k++) popK('rrrr rrrr', 442 + k * 8, 620, 30, '#4a5668', cycle(jump, flip, 0.12, 2, k), { olw: 7 });
  expr(v, 'surprised', jump + 0.6); A(v, 'startle', { duration: 0.6 }, jump + 0.6);
  // She turns it over: the notifications pour in
  cut(D, 560, 360, 1.15);
  const N = { x: 700, y: 40, w: 520, h: 640 };
  phoneScreen(N.x, N.y, N.w, N.h, flip, flip + 3.8, { app: APP_FB, title: 'Thông báo' });
  for (let i = 0; i < 7; i++) {
    const t = flip + 0.2 + i * 0.22, w = [[t, flip + 3.8]], y = N.y + 110 + i * 70;
    screenK(N.x + 28, y, N.w - 56, 58, '#ffffff', w, { r: 14, ink: true, depth: 79102 });
    likeS(N.x + 66, y + 29, 0.7, w, 79103);
    popK('Hoàng đã thích ảnh của bạn', N.x + 290, y + 30, 21, '#2f2f3a', w, { olw: 0.1 });
    cue('s_notify', t, 0.3);
  }
  slam('× 37', 960, 610, 110, '#ffe14d', flip + 1.9, flip + 3.8, '#3b62c4', 16); cue('s_drum', flip + 1.9, 0.8);
  expr(v, 'surprised', flip);
  expr(v, 'happy', flip + 2.4); A(v, 'cheer', { duration: 1 }, flip + 2.4);
  popK('phì cười!', 300, 170, 44, '#ff8fb0', [[flip + 2.4, flip + 3.8]], { outline: '#ffffff', olw: 9 }); cue('s_giggle', flip + 2.4, 0.7);
  // The chat that clears it all up (her phone: she is on the right)
  const c0 = flip + 3.8, ce = qe;
  const ph = phoneScreen(N.x, N.y, N.w, N.h, c0, ce, { app: APPS.messenger, title: 'Hoàng' });
  const lines = [
    ['R', 'Anh làm gì vậy?', 0.2], ['L', 'Em không trả lời, anh lo quá…', 1.6], ['R', 'Em bận quá nên quên trả lời!', 4.4],
    ['R', 'Em vẫn muốn anh chở mà.', 7.0], ['L', 'Mà anh… đang sốt.', 9.3], ['R', 'Ốm mà không nói em!', 11.9], ['R', 'Uống thuốc chưa?', 13.8],
  ];
  lines.forEach(([side, l, dt], i) => { ph.bubble(side, [l], 110 + i * 70, c0 + dt); voice(l, c0 + dt); });
  expr(v, 'happy', c0); expr(v, 'sad', c0 + 1.6); expr(v, 'happy', c0 + 4.4);
  expr(v, 'surprised', c0 + 9.3); A(v, 'startle', { duration: 0.6 }, c0 + 9.3);
  expr(v, 'angry', c0 + 11.9); A(v, 'gesture', { duration: 1.2 }, c0 + 11.9);
  const ang = [[c0 + 11.9, c0 + 13.8]];
  anger(VHEAD.x + 40, oyd + VHEAD.y - 40, 1.3, { depth: 3010, when: ang });
  popK('Ốm mà không nói em!!', 300, 160, 40, '#e0302a', ang, { outline: '#ffffff', olw: 9 }); shake(c0 + 11.95, 5); cue('s_slam', c0 + 11.9, 0.5);
  expr(v, 'sad', c0 + 13.8);
  popK('(lo lắng)', 300, 170, 32, '#3b3b48', [[c0 + 14.0, ce]], { olw: 7 });
  hold(ce - q0);
  // Him, sheepish, swallowing the pill
  cut(S, 760, 380, 1.4);
  const z = T, ze = z + 3.2;
  loveAt('band', z + 0.4); loveAt('ok', z + 2.4, 137);
  clockHands(oy, 12, 30, [[z, ze]]); sickFace(oy, [[z, ze]], { thermo: false });
  expr(h, 'happy', z); A(h, 'eat', { duration: 1.4 }, z + 0.3);
  chat('Dạ… uống liền đây!', 760, 170, z + 0.3, ze);
  for (let i = 0; i < 5; i++) heart(1010 + (i % 3) * 44, oy + 330 - i * 28, 10, '#ff8fb0', { depth: 3010, when: [[z + 0.6 + i * 0.2, ze]] });
  fadeK('#000000', 0, 1, ze - 0.5, 0.5, 99500, 6);
  hold(ze - z);
}

// ======================= Hồi 4 — Sự cố thứ hai: Tin nhắn đã gửi =======================
// A wall calendar showing the day.
const calendar = (oy, day, o = {}) => {
  rect(680, oy + 110, 130, 130, '#ffffff', { r: 8, ink: true, ...o });
  rect(680, oy + 110, 130, 36, '#e0503a', { r: 8, ink: true, ...o });
  text(745, oy + 134, 'LỊCH', 18, '#ffffff', o);
  text(745, oy + 202, day, 30, '#3b3b48', o);
};
// Hoàng at his desk at noon; the clock spins through `spin`.
const deskNoon = (name, day, t0, d, spin) => {
  const S = newSet(name), oy = S.oy;
  hoangRoom(S, { flicker: spin });
  calendar(oy, day);
  const h = castIn(S, 'hHome', { idSuffix: name, x: HROOM.x, y: HROOM.y, scale: 1.7, facing: 'right', expression: 'happy' });
  A(h, 'sit', { duration: d }, t0);
  return { S, oy, h };
};
// The small "Đã gửi" under a bubble, ringed so it reads.
const sentMark = (x, y, a, b) => screenK(x - 44, y - 14, 88, 28, '#ffe14d', [[a, b]], { r: 14, depth: 79106, opacity: 0.7 });
// A laughing face in screen space.
const laughS = (px, py, s, when, d = 79300) => {
  circS(px, py, 30 * s, '#ffd23f', { ink: true, depth: d, when });
  popK('^  ^', px, py - 8 * s, 26 * s, '#3b2a20', when, { olw: 0.1 });
  screenK(px - 14 * s, py + 4 * s, 28 * s, 14 * s, '#8a2a2a', when, { r: 7 * s, depth: d + 1 });
  for (const sx of [-1, 1]) circS(px + sx * 30 * s, py - 2 * s, 7 * s, '#8fd0f0', { ink: true, depth: d + 2, when });
};
const appIconS = keep((px, py, s, app, o) => { setCur(0); appIcon(XS(px), YS(py), s / CAM.z, app, o); });
const OTHER_APPS = [['Ảnh', '#f2a03a'], ['Lịch', '#e0503a'], ['Nhạc', '#e05a9a'], ['Bản đồ', '#3fb56a'], ['Ghi chú', '#f2c94c'], ['Camera', '#6a7a96']];

// Cảnh 17 — Thứ hai, 12 giờ trưa (4:30–4:45)
mark('c17');
{
  const t0 = T, d = 16, SP = [t0 + 8.2, t0 + 11.4];
  const { S, h } = deskNoon('noon17', 'THỨ HAI', t0, d, SP);
  cut(S, 620, 380, 1.25);
  fadeK('#000000', 1, 0, t0, 0.4, 99000);
  musicBed('m_tired', 0.14, t0);
  pill('Thứ hai · 12 giờ trưa', 640, 60, 340, 28, '#4a6fb0', t0 + 0.2, t0 + 3.0);
  popK('Vài tuần sau…', 1120, 44, 30, '#5a4a7a', [[t0 + 0.2, t0 + 4.0]], { outline: '#ffffff', olw: 8 });
  loveAt('ok', t0, 158);
  narrateK(['"Lần giận thứ hai còn oái oăm hơn."'], t0 + 0.3, [2.9]);
  narrateK(['"Lần này không ai nói sai câu nào cả."'], t0 + 4.9, [3.2]);
  const p0 = t0 + 2.4, pe = SP[0];
  const ph = phoneScreen(800, 110, 420, 420, p0, pe, { app: APPS.messenger, title: 'Vân' });
  ph.bubble('R', ['Trưa nay em ăn gì vậy?'], 110, p0 + 0.6, pe, 'Đã gửi'); voice('Trưa nay em ăn gì vậy?', p0 + 0.6);
  sentMark(1158, 286, p0 + 1.0, pe);
  // Phone down: he waits while the clock races
  expr(h, 'neutral', SP[0]);
  popK('(chờ…)', 300, 220, 34, '#3b3b48', [[SP[0] + 0.2, SP[1]]], { olw: 7 });
  cue('s_tick', SP[0], 0.5, { loop: true, len: SP[1] - SP[0] });
  // Still nothing
  const q0 = SP[1], qe = t0 + d;
  const ph2 = phoneScreen(800, 110, 420, 420, q0, qe, { app: APPS.messenger, title: 'Vân' });
  ph2.bubble('R', ['Trưa nay em ăn gì vậy?'], 110, q0, qe, 'Đã gửi');
  sentMark(1158, 286, q0, qe);
  popK('(không có hồi âm)', 1010, 470, 22, '#8a94a8', [[q0 + 0.6, qe]], { olw: 0.1 });
  expr(h, 'sad', q0 + 0.8);
  popK('…', 470, 200, 70, '#3b3b48', [[q0 + 1.0, qe]], { olw: 8 });
  hold(d);
}

// Cảnh 18 — Thứ ba, đúng 12 giờ trưa (4:45–5:00): the same frame, only the calendar changes.
mark('c18');
{
  const t0 = T, d = 15, SP = [t0 + 5.0, t0 + 8.6];
  const { S, h } = deskNoon('noon18', 'THỨ BA', t0, d, SP);
  cut(S, 620, 380, 1.25);
  pill('Thứ ba · 12 giờ trưa', 640, 60, 330, 28, '#4a6fb0', t0 + 0.2, t0 + 3.0);
  // The calendar flips
  springIn(t0 + 0.3, t0 + 2.4, (k, when) => { rect(745 - 70 * k, S.oy + 175 - 71 * k, 140 * k, 142 * k, '#ffe14d', { r: 10, opacity: 0.45, depth: 1, when }); });
  cue('s_paper', t0 + 0.3, 0.6);
  const p0 = t0 + 1.0, pe = SP[0];
  const ph = phoneScreen(800, 110, 420, 420, p0, pe, { app: APPS.messenger, title: 'Vân' });
  ph.bubble('R', ['Trưa nay em ăn gì vậy?'], 110, p0, pe, 'Đã gửi');
  popK('Hôm qua', 1010, 210, 16, '#8a94a8', [[p0, pe]], { olw: 0.1 });
  ph.bubble('R', ['Em bận lắm hả?'], 250, p0 + 1.2, pe, 'Đã gửi'); voice('Em bận lắm hả?', p0 + 1.2);
  sentMark(1158, 426, p0 + 1.6, pe);
  expr(h, 'neutral', SP[0]);
  cue('s_tick', SP[0], 0.5, { loop: true, len: SP[1] - SP[0] });
  popK('(chờ…)', 300, 220, 34, '#3b3b48', [[SP[0] + 0.2, SP[1]]], { olw: 7 });
  // Nothing again: a question mark blinks over him
  const q0 = SP[1], qe = t0 + d;
  const ph2 = phoneScreen(800, 110, 420, 420, q0, qe, { app: APPS.messenger, title: 'Vân' });
  ph2.bubble('R', ['Trưa nay em ăn gì vậy?'], 110, q0, qe, 'Đã gửi');
  ph2.bubble('R', ['Em bận lắm hả?'], 250, q0, qe, 'Đã gửi');
  sentMark(1158, 426, q0, qe);
  popK('(lại không có hồi âm)', 1010, 470, 22, '#8a94a8', [[q0 + 0.4, qe]], { olw: 0.1 });
  expr(h, 'sad', q0 + 0.6); A(h, 'think', { duration: 2 }, q0 + 1.2);
  popK('?', 300, 260, 110, '#ffe14d', cycle(q0 + 1.0, qe, 0.4, 2, 0), { outline: '#2a2350', olw: 12 });
  cue('s_tense', q0 + 1.0, 0.5);
  loveAt('crack?', q0 + 1.0);
  hold(d);
}

// Cảnh 19 — Hoàng điều tra (5:00–5:20): a detective's corkboard and red string.
mark('c19');
{
  const S = newSet('board19'), oy = S.oy, t0 = T, d = 20;
  rect(0, oy, W, H, '#3a3448'); rect(0, oy + 600, W, 120, '#2a2434'); rect(0, oy + 592, W, 10, '#4a4258');
  // Desk lamp glow
  circle(640, oy + 300, 420, '#fff3c4', { opacity: 0.12 });
  // Corkboard
  rect(380, oy + 60, 820, 460, '#8a5a36', { r: 10, ink: true });
  rect(400, oy + 80, 780, 420, '#c8935a');
  for (let i = 0; i < 40; i++) circle(410 + rnd(i) * 760, oy + 90 + rnd(i + 3) * 400, 3, '#a8784a');
  // Vân's photo in the middle
  const PX = 790, PY = 300;
  rect(PX - 80, oy + PY - 110, 160, 210, '#ffffff', { ink: true });
  rect(PX - 68, oy + PY - 98, 136, 150, '#fde9ef');
  text(PX, oy + PY + 80, 'VÂN', 22, '#3b3b48');
  castIn(S, 'vMeet', { idSuffix: '19p', x: PX, y: PY + 52, scale: 0.62, facing: 'right', expression: 'happy', shadow: false });
  circle(PX, oy + PY - 108, 9, '#e0302a', { ink: true, depth: 700 });
  // Three hypotheses on notes, joined by red string
  const notes = [[530, 150, 'Vân giận chuyện gì?'], [1050, 150, 'Vân mất điện thoại?'], [1040, 430, 'Vân chán mình rồi?']];
  notes.forEach(([nx, ny, label], i) => {
    const a = t0 + 1.2 + i * 1.8, when = [[a, t0 + d]];
    line(PX, oy + PY - 108, nx, oy + ny, 4, '#d0202a', { depth: 690, when });
    rect(nx - 110, oy + ny - 40, 220, 80, '#fff3a0', { r: 4, ink: true, depth: 695, when });
    text(nx, oy + ny + 8, label, 22, '#3b3b48', { depth: 696, when });
    circle(nx, oy + ny - 40, 8, '#e0302a', { ink: true, depth: 697, when });
    cue('s_paper', a, 0.5);
  });
  const h = castIn(S, 'hHome', { idSuffix: '19', x: 220, y: 640, scale: 1.7, facing: 'right', expression: 'thinking' });
  cut(S, 640, 360, 1.0);
  fadeK('#000000', 1, 0, t0, 0.3, 99000);
  musicBed('m_drum', 0.16, t0);
  pill('Thứ ba · tối', 640, 40, 220, 26, '#5a4a7a', t0 + 0.2, t0 + 2.6);
  A(h, 'think', { duration: 3 }, t0 + 0.5);
  notes.forEach(([, , label], i) => { const a = t0 + 1.2 + i * 1.8; A(h, 'gesture', { duration: 1.2 }, a); voice(label, a); });
  popK('ĐIỀU TRA', 220, 160, 50, '#ffe14d', [[t0 + 0.4, t0 + 6.6]], { outline: '#2a2350', olw: 10 });
  hold(7.4);
  // Wednesday: still silence, he clutches his head, eyes spinning
  const w0 = T, we = t0 + d;
  pill('Thứ tư', 640, 40, 180, 26, '#5a4a7a', w0, w0 + 2.4); cue('s_paper', w0, 0.5);
  cut(S, 380, 380, 1.5);
  expr(h, 'scared', w0 + 0.4); A(h, 'coverEars', { duration: we - w0 - 0.6 }, w0 + 0.4);
  // Spiral eyes sit on the glasses lenses (screen coords measured from the close-up still).
  for (let k = 0; k < 2; k++) for (const lx of [360, 401]) popK('@', lx, 497, k ? 30 : 26, '#3b3b48', cycle(w0 + 0.6, we, 0.15, 2, k), { olw: 4 });
  for (let i = 0; i < 5; i++) popK('?', 280 + i * 120, 150 + (i % 2) * 60, 60, '#ffe14d', cycle(w0 + 0.8 + i * 0.2, we, 0.3, 2, i % 2), { outline: '#2a2350', olw: 10 });
  popK('(vẫn im lặng…)', 900, 640, 34, '#ffffff', [[w0 + 1.0, we]], { outline: '#2a2350', olw: 8 });
  cue('s_dream', w0 + 0.6, 0.5);
  fadeK('#000000', 0, 1, we - 0.4, 0.4, 99500, 6);
  hold(we - w0);
}

// Cảnh 20 — Phía bên kia (5:20–5:35): Vân waits too, and will not ask.
mark('c20');
{
  const D = newSet('desk20'), oy = D.oy, t0 = T, d = 15;
  vanDesk(D, 420, { phone: false });
  const v = VDESK(D, '20', 420, { expression: 'neutral' });
  cut(D, 560, 360, 1.15);
  fadeK('#000000', 1, 0, t0, 0.3, 99000);
  musicBed('m_main', 0.14, t0);
  typing(v, 520, 230, t0, t0 + 1.4);
  // She glances at her phone: nothing from him
  const g0 = t0 + 1.6, ge = t0 + 5.0;
  const ph = phoneScreen(700, 60, 460, 480, g0, ge, { app: APPS.messenger, title: 'Hoàng' });
  popK('(không có tin nhắn mới)', 930, 320, 24, '#8a94a8', [[g0 + 0.3, ge]], { olw: 0.1 });
  expr(v, 'surprised', g0 + 0.4); expr(v, 'angry', g0 + 2.0);
  popK('hứ!', 330, 190, 48, '#ff8fb0', [[g0 + 2.0, ge]], { outline: '#ffffff', olw: 9 }); cue('s_pop', g0 + 2.0, 0.5);
  hold(ge - t0);
  // The throne
  const S = newSet('throne20'), oy2 = S.oy, r0 = T, re = Math.max(t0 + d, r0 + 11.4);
  rect(0, oy2, W, H, '#ffd6e4');
  for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; poly([[640, oy2 + 360], [640 + Math.sin(a) * 480, oy2 + 360 - Math.cos(a) * 480], [640 + Math.sin(a + 0.12) * 480, oy2 + 360 - Math.cos(a + 0.12) * 480]], '#ffe9f0', { opacity: 0.8 }); }
  rect(0, oy2 + 600, W, 120, '#e8a8c0');
  // A chibi golden throne: tall back with a velvet panel and three gems, a cushion in front
  rect(520, oy2 + 170, 240, 430, '#f2c94c', { r: 60, ink: true });
  rect(550, oy2 + 210, 180, 320, '#d9415a', { r: 40, ink: true });
  for (const [gx, gy] of [[580, 180], [640, 160], [700, 180]]) circle(gx, oy2 + gy, 16, ['#5ab8f0', '#e0302a', '#5ab8f0'][(gx / 60) % 3 | 0], { ink: true });
  for (const sx of [-1, 1]) rect(640 + sx * 150 - 30, oy2 + 430, 60, 170, '#f2c94c', { r: 20, ink: true, depth: 700 });
  rect(500, oy2 + 560, 280, 50, '#d9415a', { r: 18, ink: true, depth: 699 });
  const vt = castIn(S, 'vanWork', { idSuffix: '20t', x: 640, y: 600, scale: 1.6, facing: 'right', expression: 'fierce' });
  A(vt, 'sit', { duration: 20 }, r0);
  cut(S, 640, 360, 1.0);
  A(vt, 'turn', { facing: 'left' }, r0 + 0.5); A(vt, 'turn', { facing: 'right' }, r0 + 0.8);
  A(vt, 'crossArms', { duration: re - r0 - 1 }, r0 + 1.0);
  popK('(hất tóc~)', 640, 120, 36, '#a03a5a', [[r0 + 0.4, r0 + 1.8]], { outline: '#ffffff', olw: 8 }); cue('s_swipe', r0 + 0.5, 0.6);
  for (let i = 0; i < 12; i++) sparkle(420 + rnd(i + 60) * 440, oy2 + 140 + rnd(i + 61) * 380, 14, i % 2 ? '#ffffff' : '#ffe14d', { ink: true, depth: 3000, when: cycle(r0, re, 0.25, 2, i % 2) });
  thinkK('Không nhắn thì thôi. Em không thèm hỏi trước đâu.', 640, 90, r0 + 1.6, r0 + 5.4, [700, 220], 28);
  voice('Không nhắn thì thôi. Em không thèm hỏi trước đâu.', r0 + 1.6);
  slam('CÓ GIÁ LẮM', 640, 640, 92, '#ffe14d', r0 + 3.0, r0 + 5.4, '#a03a5a', 16); cue('s_ting', r0 + 3.0, 0.9); cue('s_slam', r0 + 3.0, 0.5);
  hold(5.4);
  // Narrator over a split: him by his phone, her on her throne
  narrateK(['"Một người nhắn mà không ai nhận.', 'Một người chờ mà nhất quyết không hỏi."'], T + 0.2, [2.6, 3.0]);
  hold(re - T);
}

// Cảnh 21 — Thứ tư, buổi tối: chuyển sang Zalo (5:35–5:50)
mark('c21');
{
  const S = newSet('night21'), oy = S.oy, t0 = T, d = 15;
  hoangRoom(S);
  calendar(oy, 'THỨ TƯ');
  rect(-60, oy - 60, W + 120, H + 120, '#1a1e4a', { opacity: 0.35, depth: 2500 });
  rect(840, oy + 90, 300, 220, '#25305a', { depth: 1 });
  const h = castIn(S, 'hHome', { idSuffix: '21', x: HROOM.x, y: HROOM.y, scale: 1.7, facing: 'right', expression: 'neutral' });
  A(h, 'sit', { duration: d }, t0);
  cut(S, 620, 380, 1.25);
  fadeK('#000000', 1, 0, t0, 0.4, 99000);
  pill('Thứ tư · buổi tối', 640, 60, 280, 28, '#3a4a8a', t0 + 0.2, t0 + 2.6);
  // A deep breath
  expr(h, 'fierce', t0 + 0.6); A(h, 'nod', { duration: 1.4 }, t0 + 0.6);
  popK('hííít… thở ra…', 420, 210, 36, '#ffffff', [[t0 + 0.6, t0 + 2.6]], { outline: '#2a2350', olw: 8 }); cue('s_wind', t0 + 0.6, 0.4);
  const z0 = t0 + 2.8;
  const ph = phoneScreen(780, 70, 460, 560, z0, t0 + d, { app: APPS.zalo, title: 'Vân' });
  ph.bubble('R', ['Em ơi, có chuyện gì vậy em?'], 110, z0 + 0.6); voice('Em ơi, có chuyện gì vậy em?', z0 + 0.6);
  // Under a second, she answers
  const r = z0 + 2.4;
  ph.bubble('L', ['Chuyện gì là chuyện gì?', 'Mấy ngày nay anh', 'có nhắn em đâu?'], 190, r); voice('Chuyện gì là chuyện gì? Mấy ngày nay anh có nhắn em đâu?', z0 + 4.2);
  pill('< 1 giây', 1010, 400, 150, 22, '#2a7ae0', r, r + 3);
  // He freezes
  const F = z0 + 7.7;
  expr(h, 'surprised', F);
  screenK(-20, -20, W + 40, H + 40, '#8fa8c8', [[F, t0 + d]], { depth: 78000, opacity: 0.35 });
  slam('!', 452, 170, 150, '#ffe14d', F, t0 + d, '#c0302a', 18);
  slam('ĐƠ…', 230, 340, 90, '#ffffff', F + 0.3, t0 + d, '#2a2350', 16); cue('s_freeze', F, 0.8);
  hold(d);
}

// Cảnh 22 — Sự thật và kết (5:50–6:10)
mark('c22');
{
  const S = newSet('shots22'), oy = S.oy, t0 = T;
  rect(0, oy, W, H, '#eef3fb');
  for (let i = 0; i < 20; i++) circle(rnd(i + 80) * 1280, oy + rnd(i + 81) * 720, 4, '#d6e2f2');
  cut(S);
  fadeK('#000000', 1, 0, t0, 0.3, 99000);
  musicBed('m_main', 0.16, t0);
  // Two screenshots side by side
  const s0 = t0 + 0.3, se = t0 + 5.4;
  popK('Ảnh chụp của Hoàng', 360, 70, 30, '#3b3b48', [[s0, se]], { olw: 6 });
  popK('Ảnh chụp của Vân', 950, 70, 30, '#3b3b48', [[s0 + 0.8, se]], { olw: 6 });
  const L = phoneScreen(120, 100, 420, 520, s0, se, { app: APPS.messenger, title: 'Vân' });
  L.bubble('R', ['Trưa nay em ăn gì vậy?'], 110, s0 + 0.2, se, 'Đã gửi');
  L.bubble('R', ['Em bận lắm hả?'], 220, s0 + 0.4, se, 'Đã gửi');
  const R = phoneScreen(740, 100, 420, 520, s0 + 0.8, se, { app: APPS.messenger, title: 'Hoàng' });
  popK('(trống trơn)', 950, 360, 30, '#8a94a8', [[s0 + 1.2, se]], { olw: 0.1 });
  cue('s_shutter', s0, 0.6); cue('s_shutter', s0 + 0.8, 0.6);
  slam('MESSENGER BỊ LỖI!', 640, 660, 64, '#ffffff', s0 + 2.0, se, '#8a5ae0', 14); cue('s_fail', s0 + 2.0, 0.6); shake(s0 + 2.05, 6);
  hold(se - t0);
  // Both send the laughing face
  const S2 = newSet('laugh22'), oy2 = S2.oy, l0 = T, le = l0 + 3.6;
  rect(0, oy2, 640, H, '#dfe7f1'); rect(640, oy2, 640, H, '#fde9ef');
  rect(0, oy2 + 600, W, 120, '#c9ced8'); rect(636, oy2 - 20, 10, H + 40, '#ffffff', { ink: true, depth: 5000 });
  const hl = castIn(S2, 'hHome', { idSuffix: '22', x: 320, y: 620, scale: 1.6, facing: 'right', expression: 'happy' });
  const vl = castIn(S2, 'vBday', { idSuffix: '22', x: 960, y: 620, scale: 1.4, facing: 'left', expression: 'happy' });
  cut(S2);
  A(hl, 'cheer', { duration: 1.4 }, l0 + 0.3); A(vl, 'cheer', { duration: 1.4 }, l0 + 0.5);
  springIn(l0 + 0.3, le, (k, when) => laughS(470, 220, 1.6 * k, when));
  springIn(l0 + 0.5, le, (k, when) => laughS(810, 220, 1.6 * k, when));
  popK('cười bò!', 640, 420, 50, '#f2804a', [[l0 + 0.9, le]], { outline: '#ffffff', olw: 9 });
  cue('s_giggle', l0 + 0.3, 0.8); cue('s_bubble', l0 + 0.3, 0.5); cue('s_bubble', l0 + 0.5, 0.5);
  hold(le - l0);
  // His home screen: the purple app into the bin, the blue app pinned on top
  const S3 = newSet('home22'), oy3 = S3.oy, h0 = T, he = h0 + 6.4;
  rect(0, oy3, W, H, '#2a2f4a');
  cut(S3);
  const P = { x: 440, y: 30, w: 400, h: 660 }, when = [[h0, he]];
  screenK(P.x, P.y, P.w, P.h, '#2b2d33', when, { r: 44, ink: true, depth: 79000 });
  screenK(P.x + 16, P.y + 18, P.w - 32, P.h - 36, '#cfe3fb', when, { r: 30, depth: 79001 });
  const slot = (i) => [P.x + 90 + (i % 3) * 110, P.y + 230 + Math.floor(i / 3) * 120];
  // Pinned row on top (empty for now)
  screenK(P.x + 40, P.y + 50, P.w - 80, 110, '#ffffff', when, { r: 24, depth: 79002, opacity: 0.6 });
  popK('Ghim', P.x + 80, P.y + 70, 16, '#4a5668', when, { olw: 0.1 });
  OTHER_APPS.forEach(([name, col], i) => { const [x, y] = slot(i + (i >= 1 ? 1 : 0) + (i >= 3 ? 1 : 0)); appIconS(x, y, 1.1, { color: col }, { depth: 79003, when }); popK(name, x, y + 44, 15, '#2f2f3a', when, { olw: 0.1 }); });
  // Messenger icon (slot 1) is dragged to the bin
  const [mx, my] = slot(1), BIN = [P.x + P.w / 2, P.y + P.h - 70];
  const d0 = h0 + 0.8, d1 = d0 + 1.2;
  appIconS(mx, my, 1.1, APPS.messenger, { depth: 79010, when: [[h0, d0]] }); popK('Messenger', mx, my + 44, 15, '#2f2f3a', [[h0, d0]], { olw: 0.1 });
  group({ when: [[d0, d1]], drift: { at: r2(d0), for: 1.2, dx: XS(BIN[0]) - XS(mx), dy: YS(BIN[1] - 10) - YS(my), easing: 'easeIn' } }, () => appIconS(mx, my, 1.1, APPS.messenger, { depth: 79010, when: [[d0, d1]] }));
  // The bin
  screenK(BIN[0] - 40, BIN[1] - 40, 80, 76, '#8a94a8', [[h0 + 0.5, he]], { r: 8, ink: true, depth: 79020 });
  screenK(BIN[0] - 48, BIN[1] - 52, 96, 14, '#6a7488', [[h0 + 0.5, d1]], { r: 4, ink: true, depth: 79021 });
  screenK(BIN[0] - 48, BIN[1] - 62, 96, 14, '#6a7488', [[d1, he]], { r: 4, ink: true, depth: 79021 });
  for (let i = 0; i < 3; i++) screenK(BIN[0] - 22 + i * 20, BIN[1] - 28, 5, 52, '#6a7488', [[h0 + 0.5, he]], { depth: 79021 });
  cue('s_whoosh', d0, 0.6); cue('s_crash', d1, 0.5); shake(d1, 4);
  // Zalo (slot 4) moves up into the pinned row
  const [zx, zy] = slot(4), Z = [P.x + P.w / 2, P.y + 105];
  const z0 = d1 + 0.4, z1 = z0 + 1.0;
  appIconS(zx, zy, 1.1, APPS.zalo, { depth: 79010, when: [[h0, z0]] }); popK('Zalo', zx, zy + 44, 15, '#2f2f3a', [[h0, z0]], { olw: 0.1 });
  group({ when: [[z0, z1]], drift: { at: r2(z0), for: 1.0, dx: XS(Z[0]) - XS(zx), dy: YS(Z[1]) - YS(zy), easing: 'backOut' } }, () => appIconS(zx, zy, 1.1, APPS.zalo, { depth: 79010, when: [[z0, z1]] }));
  appIconS(Z[0], Z[1], 1.5, APPS.zalo, { depth: 79010, when: [[z1, he]] }); popK('Zalo', Z[0], Z[1] + 52, 18, '#2f2f3a', [[z1, he]], { olw: 0.1 });
  circS(Z[0] + 34, Z[1] - 34, 10, '#e0302a', { ink: true, depth: 79012, when: [[z1, he]] });
  cue('s_ting', z1, 0.8);
  slam('ĐỔI APP', 220, 280, 76, '#ffe14d', z1 + 0.3, he, '#2a7ae0', 14);
  popK('VẤN ĐỀ', 1060, 250, 50, '#ffffff', [[z1 + 0.7, he]], { outline: '#2a7ae0', olw: 10 });
  popK('ĐÃ ĐƯỢC', 1060, 320, 50, '#ffffff', [[z1 + 0.7, he]], { outline: '#2a7ae0', olw: 10 });
  popK('GIẢI QUYẾT', 1060, 390, 50, '#ffffff', [[z1 + 0.7, he]], { outline: '#2a7ae0', olw: 10 });
  cue('s_drum', z1 + 0.3, 0.8);
  loveAt('band', z1 + 0.7);
  hold(he - h0);
  // Last frame: the two coral helmets, two phones side by side, both on the blue chat app
  const S4 = newSet('end22'), oy4 = S4.oy, e0 = T, ee = e0 + 6.0;
  loveAt('ok', e0 + 0.4, 159);
  rect(0, oy4, W, H, '#f3e6cf');
  for (let i = 0; i < 9; i++) rect(i * 150, oy4, 4, 560, '#e6d4b6');
  rect(0, oy4 + 560, W, 160, '#c9a77c'); rect(0, oy4 + 552, W, 10, '#a8774e');
  rect(420, oy4 + 120, 440, 34, '#a8774e', { r: 6, ink: true });
  for (const hx of [540, 740]) {
    rect(hx - 6, oy4 + 148, 12, 28, '#6b4a2e', { r: 4, ink: true });
    line(hx - 30, oy4 + 270, hx, oy4 + 176, 4, '#3a3a3a'); line(hx + 30, oy4 + 270, hx, oy4 + 176, 4, '#3a3a3a');
    helmet(hx, oy4 + 310, 2.4, COR); heart(hx + 30, oy4 + 270, 16, '#ffffff', { ink: true, stroke: INK, lw: 1.5 });
  }
  // A small shelf with the two phones
  rect(440, oy4 + 470, 400, 22, '#a8774e', { r: 4, ink: true });
  for (const [px, who] of [[560, 'Vân'], [720, 'Hoàng']]) {
    rect(px - 55, oy4 + 330, 110, 140, '#2b2d33', { r: 14, ink: true });
    rect(px - 47, oy4 + 340, 94, 120, '#f4f7fb', { r: 8 });
    rect(px - 47, oy4 + 340, 94, 26, '#2a7ae0', { r: 8 }); text(px, oy4 + 357, who, 13, '#ffffff');
    rect(px - 40, oy4 + 376, 56, 16, '#e6e9f0', { r: 8 }); rect(px - 16, oy4 + 400, 56, 16, '#2a7ae0', { r: 8 });
    heart(px, oy4 + 438, 8, '#ff8fb0');
  }
  pottedPlant(1080, oy4 + 560, 1.2);
  cut(S4, 640, 330, 1.25);
  for (let i = 0; i < 6; i++) heart(470 + i * 70, oy4 + 90 - (i % 2) * 20, 9, '#ff8fb0', { depth: 3000, when: [[e0 + 0.5 + i * 0.2, ee]] });
  musicBed('m_love', 0.18, e0);
  slam('Còn tiếp…', 640, 600, 84, '#ffffff', e0 + 2.0, ee, '#a03a5a', 16); cue('s_ting', e0 + 2.0, 0.8);
  fadeK('#000000', 0, 1, ee - 1.4, 1.2, 99500, 14);
  hold(ee - e0);
}

drawLove(T);
writeFilm(EPISODE, { title: 'Tập 6: Nón đôi và tin nhắn đã gửi', outScale: 1.5 });

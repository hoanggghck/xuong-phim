// "Chuyện tình Hoàng & Vân", Tập 3: Để Vân suy nghĩ.
// Usage: node series/chuyen-tinh-hoang-van/episodes/tap-3.gen.mjs
import {
  loadAudio, mark, newSet, mirrorRoom, castIn, MIRROR, musicBed, cut, CAM, fadeK, poly, cycle, text, sfx, shake, sparkle, INK, A,
  screenK, W, H, springIn, popK, circle, narrateK, hold, inSet, T, rect, codeLines, bar, ellipse, heart, cue, expr, cam, card,
  actions, r2, cloud, tree, scooter, mix, say, rnd, thoughtFrame, cafeChair, cafeTable, cafeRoom, woodSofa, tint, sofa, vanRoom,
  VBED, writeFilm,
} from '../kit/index.mjs';
import { line, cross, stroke, check, helmet, sweat, anger, puff } from '../kit/assets/effects.mjs';
import {
  kite, KINDS, KITE, kitePark, park, families, sitSet, SEATS, miniKite,
} from '../kit/assets/kite-park.mjs';
import { flowerPot, bulb, mosquitoes, bigMosquito } from '../kit/assets/night-gate.mjs';

const EPISODE = 'tap-3';
// Clips are recorded after the picture is approved; until then every line keeps its default length.
loadAudio(EPISODE, {
  'Quyết định thì dễ.': 'n01',
  'Nói ra mới khó.': 'n02',
  'Không hoa. Không bánh. Không quà.': 'n03',
  'Chỉ có trời, gió… và một câu nói.': 'n04',
  'Là ngại? Là chưa đủ cảm xúc?': 'n05',
  'Hay là… run?': 'n06',
  'Đến giờ Hoàng cũng không chắc.': 'n07',
  'Vân này…': 'h02',
  '…Diều đẹp ha.': 'h03',
  'Mình đi dạo chút nha.': 'h04',
  'Hả?': 'a01',
  'Hoàng thích Vân lắm.': 'h06',
  'Vân làm bạn gái Hoàng nhé.': 'h07',
  'Để Vân suy nghĩ.': 'a02',
  'Tức. Không trả lời.': 'a03',
  'Bố mẹ về Bắc ít hôm nha con.': 'm01',
  'Con bug khó nhất đời lập trình viên:': 'n10',
  'mọi thứ đều chạy, chỉ có kết quả là không pass.': 'n11',
  'Hoàng bị trừ điểm vì chọn sai chỗ tỏ tình.': 'n08',
  'Dù chỗ đẹp nhất là do chính Hoàng chọn.': 'n09',
});


// ---------- kites ----------

// ======================= Hồi 1 — Kế hoạch =======================
// Cảnh 1 — Mở đầu (0:00–0:08): the last beat of episode 2, then the title.
mark('c1');
{
  const S = newSet('mirror3'), oy = S.oy, Z = 2.6, end = 8.2;
  mirrorRoom(S);
  const me = castIn(S, 'hoang', { idSuffix: 'mr', x: MIRROR.me, y: 600, scale: 1.8, facing: 'right', expression: 'fierce' });
  castIn(S, 'hoang', { idSuffix: 'mrr', x: MIRROR.x + 200, y: 560, scale: 1.45, facing: 'left', expression: 'fierce' });
  musicBed('m_main', 0.16);
  cut(S, 572, 420, Z);
  const bx = CAM.x, by = CAM.y, gx = MIRROR.me + 30, gy = oy + 600 - 177;
  fadeK('#000000', 1, 0, 0, 0.5, 99000);
  // Speed lines and the two slams of episode 2; they sit below the wash, so they fade under it
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2, at = (r, q) => [bx + (Math.sin(q) * r) / Z, by - (Math.cos(q) * r) / Z];
    poly([at(330, a), at(800, a + 0.07), at(800, a - 0.07)], '#d9302a', { opacity: 0.6, depth: 4000, when: cycle(0.1, 3.0, 0.12, 2, i % 2) });
  }
  const word = (line, py, size, fill, when) => text(bx, by + (py - 360) / Z, line, size / Z, fill, { depth: 70000, when, outline: '#8a1410', olw: 18 / Z });
  const slam = (line, py, size, fill, a) => {
    [2.6, 1.8, 1.25, 0.94, 1.04].forEach((k, i) => word(line, py, size * k, fill, [[a + i * 0.05, a + (i + 1) * 0.05]]));
    word(line, py, size, fill, [[a + 0.25, 3.1]]);
  };
  slam('QUYẾT ĐỊNH:', 120, 88, '#ffffff', 0.4); slam('TỎ TÌNH', 590, 180, '#ffe14d', 0.95);
  sfx('s_drum', 0.4, 0.9); sfx('s_drum', 0.95, 1);
  shake(0.52); shake(1.07);
  sparkle(gx + 22, gy - 8, 22, '#fff6c2', { ink: true, stroke: INK, lw: 1.2, depth: 3001, when: [[1.6, 1.75], [1.8, 1.9]] });
  A(me, 'tremble', { duration: 1.0 }, 1.9);
  // Wash out, then the title
  fadeK('#fff6ec', 0, 1, 2.4, 0.7, 79000);
  screenK(-20, -20, W + 40, H + 40, '#fff6ec', [[3.1, end + 1]], { depth: 79000 });
  // A few kites bob behind the title
  for (let i = 0; i < 9; i++) for (let k = 0; k < 4; k++) {
    const px = 80 + ((i * 139) % 1130), py = i % 2 ? 60 + (i % 3) * 20 : 520 + (i % 3) * 8, d = [0, 6, 10, 6][k];
    kite(bx + (px - 640) / Z, by + (py + d - 360) / Z, (0.5 + (i % 3) * 0.12) / Z, KINDS[(i * 2 + 1) % 7], KITE[i % 8], { depth: 79010, when: cycle(3.1, end, 0.25, 4, k) });
  }
  springIn(3.2, end, (k, when) => {
    const R = (px, py, w, hh, fill, o = {}) => screenK(640 + (px - w / 2) * k, 320 + (py - hh / 2) * k, w * k, hh * k, fill, when, { ...o, r: (o.r ?? 0) * k, depth: 79990 });
    R(0, 0, 1040, 330, '#ffffff', { r: 40, ink: true });
    popK('CHUYỆN TÌNH HOÀNG VÂN', 640, 320 - 92 * k, 72 * k, '#e0645a', when, { olw: 0.1 });
    R(0, 2, 180, 54, '#f2994a', { r: 27 });
    popK('TẬP 3', 640, 320 + 3 * k, 36 * k, '#ffffff', when, { outline: '#c06a2a', olw: 4 });
    popK('ĐỂ VÂN SUY NGHĨ', 600, 320 + 96 * k, 70 * k, '#c0607a', when, { olw: 0.1 });
  });
  // Three patient dots, as in "đang soạn tin…"
  for (let i = 0; i < 3; i++) for (let k = 0; k < 3; k++) circle(bx + (960 + i * 34 - 640) / Z, by + (432 - (k === i ? 10 : 0) - 360) / Z, 9 / Z, k === i ? '#c0607a' : '#e8b8c6', { depth: 80001, when: cycle(3.6, end, 0.25, 3, k) });
  sfx('s_ting', 3.2, 0.6);
  narrateK(['"Quyết định thì dễ.', 'Nói ra mới khó."'], 4.0, [1.9, 2.1]);
  hold(end);
  inSet(S);
}

// Cảnh 2 — Họp lên kế hoạch (0:08–0:30): a one-man sprint meeting.
mark('c2');
{
  const S = newSet('plan'), oy = S.oy, t0 = T;
  // Night room
  rect(-40, oy - 40, W + 80, H + 80, '#e7edf6'); rect(-40, oy + 610, W + 80, 150, '#b8c4d6'); rect(-40, oy + 598, W + 80, 12, '#a3b1c6');
  rect(30, oy + 250, 100, 150, '#ffffff', { r: 8, ink: true }); rect(38, oy + 258, 84, 134, '#3a4a7a'); circle(98, oy + 292, 14, '#fff4c2');
  for (const [x, y] of [[58, 280], [70, 340], [104, 360]]) circle(x, oy + y, 2.5, '#fff4c2');
  // Whiteboard
  rect(478, oy + 34, 782, 560, '#a8b2c0', { r: 14 }); rect(470, oy + 24, 782, 560, '#ffffff', { r: 14, ink: true });
  rect(470, oy + 24, 782, 78, '#3f6296', { r: 14, ink: true }); rect(472, oy + 80, 778, 21, '#3f6296'); rect(470, oy + 101, 782, 3, INK);
  text(766, oy + 64, 'OPERATION: TỎ TÌNH', 46, '#ffe14d', { outline: '#22385c', olw: 6 });
  rect(1070, oy + 42, 160, 42, '#e0504a', { r: 20, ink: true }); text(1150, oy + 64, 'SPRINT 1/1', 24, '#ffffff');
  rect(720, oy + 584, 280, 12, '#8a94a3', { r: 4, ink: true });
  for (const [x, c] of [[760, '#e0302a'], [830, '#3f6296'], [900, '#3fb56a']]) rect(x, oy + 574, 50, 10, c, { r: 4, ink: true, stroke: INK, lw: 1.4 });
  // The planner, his desk and his laptop
  rect(130, oy + 400, 22, 210, '#56637a', { r: 6, ink: true });
  const h = castIn(S, 'hoang', { x: 210, y: 590, scale: 1.95, facing: 'right', expression: 'fierce', outfit: 'plain', colors: { shirt: '#8fc1a9' } });
  A(h, 'sit', { duration: 60 }, t0);
  rect(30, oy + 536, 430, 22, '#c9a77c', { ink: true, depth: 620 }); for (const x of [50, 424]) rect(x, oy + 558, 18, 110, '#8e6b45', { ink: true, depth: 619 });
  poly([[316, oy + 536], [452, oy + 536], [444, oy + 526], [324, oy + 526]], '#9aa3b0', { ink: true, depth: 621 });
  rect(326, oy + 436, 118, 90, '#2a2f3a', { r: 6, ink: true, depth: 621 }); codeLines(333, oy + 443, 104, 76, { depth: 622 });
  rect(66, oy + 500, 32, 36, '#ffffff', { r: 4, ink: true, depth: 621 }); rect(66, oy + 506, 32, 8, '#8a5a3a', { depth: 622 });

  // Idea notes; each draws itself around (x, y) at scale k.
  const note = (cx, cy, w, hh, k, fill, o) => {
    rect(cx - (w / 2) * k + 6, cy - (hh / 2) * k + 8, w * k, hh * k, '#d5dae3', { r: 10 * k, ...o });
    rect(cx - (w / 2) * k, cy - (hh / 2) * k, w * k, hh * k, fill, { r: 10 * k, ink: true, ...o });
    circle(cx, cy - (hh / 2) * k, 9 * k, '#e0504a', { ink: true, ...o });
  };
  const ideas = [
    { x: 606, y: 222, w: 224, h: 186, fill: '#ffe3ea', name: 'bó hoa', why: 'sến!', draw: (x, y, k, o) => {
      for (const d of [-22, -10, 0, 10, 22]) bar(x, y + 40 * k, 62 * k, 5 * k, d * 1.3, '#4a9a52', o);
      poly([[x - 34 * k, y - 4 * k], [x + 34 * k, y - 4 * k], [x + 12 * k, y + 52 * k], [x - 12 * k, y + 52 * k]], '#f3d9b0', { ink: true, ...o });
      for (const [a, b] of [[-32, -16], [0, -10], [32, -16], [-16, -36], [16, -36], [0, -56]]) { circle(x + a * k, y + b * k, 17 * k, '#e0304a', { ink: true, ...o }); circle(x + a * k, y + b * k, 9 * k, '#b81f38', o); circle(x + (a - 2) * k, y + (b - 2) * k, 4 * k, '#f2707f', o); }
      rect(x - 16 * k, y + 22 * k, 32 * k, 10 * k, '#f28fb1', { r: 4 * k, ink: true, ...o });
    } },
    { x: 861, y: 222, w: 224, h: 186, fill: '#fff3cf', name: 'bánh kem', why: 'nóng là chảy', draw: (x, y, k, o) => {
      ellipse(x, y + 44 * k, 66 * k, 12 * k, '#dfe6ee', { ink: true, ...o });
      rect(x - 52 * k, y - 4 * k, 104 * k, 46 * k, '#f7c8d4', { r: 8 * k, ink: true, ...o }); rect(x - 34 * k, y - 40 * k, 68 * k, 38 * k, '#ffffff', { r: 8 * k, ink: true, ...o });
      for (let i = 0; i < 6; i++) circle(x + (-44 + i * 17.6) * k, y - 2 * k, 9 * k, '#ffffff', o);
      for (let i = 0; i < 4; i++) circle(x + (-26 + i * 17) * k, y - 38 * k, 8 * k, '#f28fb1', o);
      for (const d of [-16, 0, 16]) { rect(x + (d - 3) * k, y - 66 * k, 6 * k, 26 * k, '#4fa3d1', { ink: true, stroke: INK, lw: 1.2, ...o }); ellipse(x + d * k, y - 73 * k, 4 * k, 8 * k, '#ffb02e', { ink: true, stroke: INK, lw: 1, ...o }); }
      heart(x, y + 22 * k, 11 * k, '#e0504a', o);
    } },
    { x: 1116, y: 222, w: 224, h: 186, fill: '#dff3ea', name: 'hộp quà', why: 'áp lực quá', draw: (x, y, k, o) => {
      rect(x - 50 * k, y - 20 * k, 100 * k, 70 * k, '#4fa3d1', { r: 5 * k, ink: true, ...o }); rect(x - 58 * k, y - 34 * k, 116 * k, 24 * k, '#6fb8e0', { r: 5 * k, ink: true, ...o });
      rect(x - 10 * k, y - 34 * k, 20 * k, 84 * k, '#ffd23f', { ink: true, ...o });
      for (const d of [-1, 1]) poly([[x, y - 34 * k], [x + d * 42 * k, y - 66 * k], [x + d * 50 * k, y - 40 * k]], '#ffd23f', { ink: true, ...o });
      circle(x, y - 38 * k, 9 * k, '#f2b84a', { ink: true, ...o });
    } },
    { x: 861, y: 452, w: 734, h: 226, fill: '#f0e6ff', name: 'tỏ tình giữa đám đông vỗ tay', big: true, draw: (x, y, k, o) => {
      const man = (px, py, s, shirt, hair, up) => {
        const ink = { ink: true, stroke: INK, lw: 1.6, ...o };
        if (up) for (const d of [-1, 1]) { bar(x + (px + d * 10 * s) * k, y + (py + 16 * s) * k, 34 * s * k, 8 * s * k, d * 34, '#f2c9a0', ink); }
        ellipse(x + px * k, y + (py + 22 * s) * k, 17 * s * k, 24 * s * k, shirt, ink);
        circle(x + px * k, y + (py - 10 * s) * k, 17 * s * k, '#f2c9a0', ink); ellipse(x + px * k, y + (py - 20 * s) * k, 17 * s * k, 9 * s * k, hair, ink);
        for (const d of [-6, 6]) circle(x + (px + d * s) * k, y + (py - 8 * s) * k, 2.2 * s * k, INK, o);
        ellipse(x + px * k, y + (py - 1 * s) * k, 4 * s * k, 2.4 * s * k, '#b8483a', o);
      };
      for (let i = 0; i < 13; i++) if (Math.abs(i - 6) > 1.5) man(-318 + i * 53, -42 - (i % 2) * 12, 0.85, KITE[i % 8], ['#2b1e19', '#6b4226', '#b8864a'][i % 3], true);
      for (let i = 0; i < 10; i++) if (i < 3 || i > 6) man(-300 + i * 66.6, 26, 0.95, KITE[(i * 3 + 2) % 8], ['#3b2a20', '#1f1a17'][i % 2], true);
      ellipse(x, y + 58 * k, 110 * k, 14 * k, '#e0645a', o);
      man(-46, 20, 1.15, '#d9413a', '#b8864a', false); man(50, 4, 1.15, '#f7b9c9', '#2b1e19', false);
      heart(x + 2 * k, y - 48 * k, 22 * k, '#e0304a', o);
    } },
  ];
  const STAY = t0 + 999, IN = [1.2, 2.7, 4.2, 5.7], HIT = [2.0, 3.5, 5.0, 6.9];
  ideas.forEach((d, i) => {
    const t = t0 + IN[i], cy = oy + d.y, hit = t0 + HIT[i];
    // Fly in from the right on an arc, then settle
    const N = 9;
    for (let n = 0; n <= N; n++) {
      const f = n / N, e = 1 - (1 - f) ** 3, x = 1500 + (d.x - 1500) * e - (n === N - 1 ? 10 : 0), y = cy - Math.sin(f * Math.PI) * 90, k = n === N ? 1 : 0.7 + 0.34 * e;
      const o = { when: [[t + n * 0.04, n === N ? STAY : t + (n + 1) * 0.04]], depth: 700 + i };
      note(x, y, d.w, d.h, k, d.fill, o); d.draw(x, y - 8 * k, k, o);
      text(x, y + (d.h / 2 - 20) * k, d.name, 23 * k, '#3b3b48', o);
    }
    cue('s_bubble', t + 0.1, 0.5);
    expr(h, 'happy', t + 0.3); expr(h, d.big ? 'scared' : 'thinking', hit - 0.35);
    if (d.big) return;
    cross(d.x, cy - 8, 88, 66, 13, hit, STAY, { depth: 720 });
    cue('s_pop', hit, 0.4); A(h, 'shakeHead', { duration: 0.7 }, hit);
    springIn(hit + 0.45, hit + 1.3, (k, when) => text(d.x, cy - 8, d.why, 40 * k, '#e0302a', { depth: 730, when, outline: '#ffffff', olw: 10 }));
  });
  cut(S);
  fadeK('#ffffff', 1, 0, t0, 0.35, 99000);
  sfx('s_typing', 0, 0.3, { loop: true, len: 1.4 });
  popK('họp sprint: 1 thành viên', 235, 215, 28, '#3f6296', [[t0 + 0.4, t0 + 1.7]], { olw: 6 });
  A(h, 'gesture', { duration: 1.2 }, t0 + 0.2);
  // The crowd claps, until the biggest cross of the night
  for (const [px, py, k] of [[560, 390, 0], [1170, 384, 1], [720, 372, 1], [1010, 376, 0]]) popK('bốp', px, py, 30, '#e0702a', cycle(t0 + 6.0, t0 + 6.9, 0.18, 2, k), { olw: 6 });
  cue('s_clap', t0 + 6.0, 0.6); cue('s_clap', t0 + 6.4, 0.6);
  const bh = t0 + HIT[3], th0 = t0 + 8.5;
  A(h, 'startle', { duration: 0.7 }, bh - 0.3);
  stroke(520, oy + 356, 1204, oy + 552, 30, '#e0302a', bh, STAY, { depth: 725 }, 0.14);
  stroke(1204, oy + 356, 520, oy + 552, 30, '#e0302a', bh + 0.24, STAY, { depth: 725 }, 0.14);
  shake(bh + 0.14, 8); shake(bh + 0.5, 12);
  [2.2, 1.5, 1.1, 0.95].forEach((k, i) => popK('TOANG!!!', 861, 452, 120 * k, '#ffe14d', [[bh + 0.7 + i * 0.05, bh + 0.75 + i * 0.05]], { outline: '#8a1410', olw: 18 }));
  popK('TOANG!!!', 861, 452, 120, '#ffe14d', [[bh + 0.9, th0]], { outline: '#8a1410', olw: 18 });
  cue('s_pop', bh, 0.6); cue('s_drum', bh + 0.7, 0.9);
  // Why: the thought bubble
  const th = t0 + 8.7, te = t0 + 12.2, tw = [[th, te]];
  expr(h, 'thinking', th);
  cam(442, oy + 250, 1.44, 0.4, 'easeInOut', th - 0.2);
  for (const [x, y, r] of [[252, 302, 7], [262, 278, 11]]) circle(x, oy + y, r, '#ffffff', { ink: true, depth: 3000, when: tw });
  const tb = [[90, 140, 62], [160, 94, 66], [260, 84, 70], [360, 104, 64], [402, 152, 58], [340, 196, 58], [230, 204, 60], [130, 190, 60]];
  for (const [x, y, r] of tb) circle(x, oy + y, r + 2.5, INK, { depth: 3000, when: tw });
  for (const [x, y, r] of tb) circle(x, oy + y, r, '#ffffff', { depth: 3001, when: tw });
  rect(90, oy + 90, 310, 120, '#ffffff', { depth: 3001, when: tw });
  ['Vân không thích', 'phô trương chỗ đông người.'].forEach((l, i) => text(246, oy + 100 + i * 36, l, 27, '#3b3b48', { depth: 3002, when: tw }));
  text(246, oy + 190, 'Làm lố là toang.', 33, '#e0302a', { depth: 3002, when: [[th + 1.4, te]] });
  A(h, 'nod', { duration: 1.2 }, th + 2.0);
  cue('h01', th + 0.2);
  hold(12.2);
  // Light bulb
  expr(h, 'surprised'); A(h, 'startle', { duration: 0.5 });
  springIn(T + 0.1, T + 1.2, (k, when) => {
    const bxx = 230, byy = oy + 190;
    circle(bxx, byy + 10, 74 * k, '#fff3a8', { opacity: 0.6, depth: 3000, when });
    rect(bxx - 15 * k, byy + 28 * k, 30 * k, 24 * k, '#9aa3b0', { r: 5, ink: true, depth: 3001, when });
    circle(bxx, byy, 36 * k, '#ffe14d', { ink: true, depth: 3001, when });
    for (let i = 0; i < 7; i++) { const q = -1.5 + i * 0.5; bar(bxx + Math.sin(q) * 48 * k, byy - Math.cos(q) * 48 * k, 20 * k, 6 * k, (q * 180) / Math.PI, '#f2b84a', { depth: 3001, when }); }
  });
  sfx('s_bulb', 0.1, 0.7);
  hold(1.2);

  // The search, full screen
  const s0 = T, typeEnd = s0 + 1.9, open = s0 + 2.6, tick = s0 + 3.9;
  const c = card((x, y) => {
    rect(x, y, W, H, '#eef2f7');
    rect(x, y, W, 64, '#2a2f3a'); for (const [a, f] of [[36, '#e0504a'], [66, '#f2c94c'], [96, '#5aa64a']]) circle(x + a, y + 32, 10, f);
    rect(x + 150, y + 12, 420, 54, '#eef2f7', { r: 12 }); text(x + 180, y + 40, 'Tìm chỗ tỏ tình (không lố)', 22, '#4a5668', { align: 'left' });
    rect(x + 130, y + 92, 1020, 76, '#ffffff', { r: 38, ink: true });
    circle(x + 1098, y + 126, 15, '#4a7bd0'); circle(x + 1098, y + 126, 9, '#ffffff'); bar(x + 1107, y + 136, 18, 6, 135, '#4a7bd0');
    const q = 'global city quận 9 thả diều', step = 1.5 / q.length;
    for (let i = 1; i <= q.length; i++) text(x + 176, y + 131, `${q.slice(0, i)}|`, 36, '#2f2f3a', { align: 'left', when: [[s0 + 0.2 + (i - 1) * step, i === q.length ? typeEnd : s0 + 0.2 + i * step]] });
    text(x + 176, y + 131, q, 36, '#2f2f3a', { align: 'left', when: [[typeEnd, 9999]] });
    // Result rows, then the picture blooms over them
    ['Bãi thả diều City Park', 'Chiều lộng gió, trời đầy diều', 'Đi chơi cuối tuần', 'Ngắm hoàng hôn'].forEach((l, i) => {
      const when = [[typeEnd + 0.1 + i * 0.08, open + 0.28]], ry = y + 196 + i * 124;
      rect(x + 130, ry, 1020, 108, '#ffffff', { r: 16, ink: true, stroke: '#c5cedb', lw: 1.5, when });
      rect(x + 146, ry + 14, 120, 80, ['#bfe8ff', '#d8f0ff', '#e8f3dc', '#ffd9a0'][i], { r: 8, when });
      kite(x + 206, ry + 50, 0.5, ['fish', 'diamond', 'bird', 'octopus'][i], KITE[i * 2], { when });
      text(x + 290, ry + 40, l, 28, '#3f6296', { align: 'left', when }); rect(x + 290, ry + 66, 520 - i * 60, 12, '#dfe5ee', { r: 6, when });
    });
    [0.35, 0.7, 0.95, 1.02].forEach((k, i) => {
      const w = 1020 * k, hh = 506 * k, when = [[open + i * 0.07, i === 3 ? 9999 : open + (i + 1) * 0.07]];
      rect(x + 640 - w / 2 - 8, y + 445 - hh / 2 - 8, w + 16, hh + 16, '#ffffff', { r: 16, ink: true, when }); rect(x + 640 - w / 2, y + 445 - hh / 2, w, hh, '#bfe8ff', { when });
    });
    kitePark(x + 130, y + 192, 1020, 506, 1, { when: [[open + 0.28, 9999]] });
    springIn(tick, 9999, (k, when) => { circle(x + 640, y + 430, 130 * k, '#ffffff', { opacity: 0.8, when }); check(x + 640, y + 430, 2.6 * k, { when }); });
  });
  cam(c.x, c.y, 1);
  sfx('s_typing', 0.2, 0.5, { loop: true, len: 1.6 }); sfx('s_bubble', 2.0, 0.4); sfx('s_dream', 2.6, 0.6); sfx('s_ting', 3.9, 0.8);
  // Slow push into the sky while he takes it in
  actions.push({ do: 'camera', to: { x: r2(c.x), y: r2(c.y + 38), zoom: 1.12 }, duration: 1.1, easing: 'easeInOut', at: r2(open + 0.5) });
  hold(4.9);

  // Back at the board: one green card over a field of red
  inSet(S); cut(S);
  const f0 = T, fEnd = f0 + 5.9;
  expr(h, 'happy', f0 - 0.1); A(h, 'cheer', { duration: 1.0 }, f0 + 0.6);
  springIn(f0 + 0.2, fEnd + 1, (k, when) => {
    const o = { when, depth: 800 }, w = 560 * k, hh = 340 * k, x = 861, y = oy + 350;
    rect(x - w / 2 - 6, y - hh / 2 + 4, w + 28, hh + 28, '#8a94a3', { r: 18, opacity: 0.5, ...o });
    rect(x - w / 2 - 14, y - hh / 2 - 14, w + 28, hh + 28, '#e2f7e6', { r: 18, ink: true, stroke: '#2f8a4a', lw: 5, ...o });
    if (k === 1) kitePark(x - w / 2, y - hh / 2, w, hh - 64, 0.55, o); else rect(x - w / 2, y - hh / 2, w, hh - 64 * k, '#bfe8ff', o);
    text(x, y + hh / 2 - 26 * k, 'BÃI THẢ DIỀU GLOBAL CITY', 33 * k, '#2f6d3c', o);
    check(x + w / 2 - 4, y - hh / 2 + 4, 1.25 * k, o);
  });
  for (let i = 0; i < 8; i++) sparkle(550 + i * 88, oy + (i % 2 ? 140 : 558), 16, '#ffe14d', { ink: true, stroke: INK, lw: 1.4, depth: 810, when: cycle(f0 + 0.6, f0 + 2.4, 0.3, 2, i % 2) });
  sfx('s_pop', 0.2, 0.6); sfx('s_ting', 0.5, 0.6);
  narrateK(['"Không hoa. Không bánh. Không quà.', 'Chỉ có trời, gió… và một câu nói."'], f0 + 0.6, [2.3, 2.7]);
  // The confidence wobbles on the last words
  expr(h, 'scared', f0 + 4.1); A(h, 'tremble', { duration: 1.6 }, f0 + 4.1);
  for (let i = 0; i < 3; i++) { const dy = oy + 320 + i * 32; poly([[314, dy - 14], [322, dy + 2], [314, dy + 10], [306, dy + 2]], '#8fd0f0', { ink: true, depth: 3000, when: cycle(f0 + 4.2, fEnd, 0.15, 3, i) }); }
  popK('ực…', 350, 270, 44, '#5a8ab0', [[f0 + 4.4, fEnd]], { olw: 7 });
  fadeK('#000000', 0, 1, fEnd - 0.5, 0.5, 99000);
  hold(5.9);
}

// ======================= Hồi 2 — Global City =======================
// Failure counter in the top right corner of the current framing, stamped at `t` when fresh.
const hud = (label, n, t, until, fresh = false) => {
  const plate = (k, when) => { screenK(1095 - 135 * k, 66 - 36 * k, 270 * k, 72 * k, '#2b2233', when, { r: 16 * k, ink: true, depth: 79995 }); popK(label, 1061, 67, 42 * k, '#ff6b5a', when, { outline: '#1a1420', olw: 5 }); popK(`×${n}`, 1167, 67, 46 * k, '#ffe14d', when, { outline: '#1a1420', olw: 5 }); };
  if (!fresh) { plate(1, [[t, until]]); return; }
  [2.4, 1.6, 1.1, 0.92].forEach((k, i) => plate(k, [[t + i * 0.05, t + (i + 1) * 0.05]]));
  plate(1, [[t + 0.2, until]]);
  cue('s_drum', t, 0.6);
};

// Cảnh 3 — Tới bãi diều (0:30–0:48)
mark('c3');
{
  // 3a: past the brand-new townhouses, every one the same
  const S = newSet('sohoRide'), oy = S.oy, t0 = T, dur = 3.8, end = t0 + dur;
  rect(-40, oy - 40, W + 80, H + 80, '#bfe8ff'); cloud(220, oy + 90, 1.0, '#ffffff'); cloud(860, oy + 70, 1.2, '#ffffff');
  rect(-40, oy + 540, W + 80, 220, '#8f97a3'); rect(-40, oy + 500, W + 80, 44, '#e3dccf'); rect(-40, oy + 536, W + 80, 8, '#c9bfae');
  for (let k = 0; k < 4; k++) {
    const when = cycle(t0, end, 0.08, 4, k);
    for (let x = -240 - k * 40; x < 1300; x += 160) {
      rect(x, oy + 210, 160, 290, '#f6e7d0', { ink: true, when }); rect(x - 2, oy + 200, 164, 16, '#d9a878', { ink: true, when });
      for (const r of [0, 1]) for (const c of [18, 90]) rect(x + c, oy + 236 + r * 84, 52, 58, '#9cc4d6', { r: 4, ink: true, when });
      rect(x + 14, oy + 402, 132, 98, '#7fa8b8', { ink: true, when }); rect(x + 10, oy + 388, 140, 18, '#e0645a', { r: 4, ink: true, when }); rect(x + 76, oy + 406, 6, 94, '#f6e7d0', { when });
    }
    for (let x = -200 - k * 80; x < 1500; x += 320) tree(x + 120, oy + 530, 1.0, '#79bf6a', { when });
    for (let x = -200 - k * 40; x < 1400; x += 160) rect(x, oy + 640, 70, 9, '#ffffff', { when });
  }
  const h = castIn(S, 'hD', { idSuffix: 'ride', x: 440, y: 600, scale: 1.5, facing: 'right', expression: 'happy' });
  const v = castIn(S, 'vD', { idSuffix: 'ride', x: 350, y: 597, scale: 1.2, facing: 'right', expression: 'happy' });
  for (const c of [h, v]) A(c, 'sit', { duration: 8 }, t0);
  scooter(430, oy + 600, 1.35, { depth: 606, color: '#d9413a' });
  helmet(354, oy + 480, 1.15, '#ff9fbf', { depth: 598.5 }); helmet(446, oy + 452, 1.42, '#4a7bd0', { depth: 602 });
  for (let i = 0; i < 3; i++) for (let k = 0; k < 2; k++) circle(262 - i * 44 - k * 14, oy + 640 - i * 6, 13 + i * 5, '#ffffff', { opacity: 0.7, depth: 560, when: cycle(t0, end, 0.15, 2, k) });
  cut(S, 560, 400, 1.12);
  fadeK('#000000', 1, 0, t0, 0.5, 99000);
  musicBed('m_main', 0.18); sfx('s_scooter', 0, 0.35, { loop: true, len: dur });
  popK('GLOBAL CITY', 900, 110, 56, '#e0645a', [[t0 + 0.8, end]], { olw: 10 });
  hold(dur);
}
const S_W = newSet('parkWide');
{
  // 3b: the frame opens up on the whole sky
  const S = S_W, oy = S.oy, t0 = T, dur = 6.4;
  park(S, 'day', { kites: [t0, t0 + 16] });
  families(S, [[190, 545, 1.0, '#e0645a'], [520, 520, 0.8, '#4fa3d1'], [1080, 540, 1.0, '#f2c94c'], [800, 505, 0.6, '#9b6bd6'], [330, 500, 0.5, '#5aa64a']]);
  cut(S, 640, 190, 2.2);
  actions.push({ do: 'camera', to: { x: 640, y: r2(oy + 360), zoom: 1 }, duration: 2.6, easing: 'easeInOut', at: r2(t0 + 0.6) });
  // Two kids running with their kites
  [['kidK0', 1400, -200, 640, 1.6, 3.4, '#e0504a', 'diamond'], ['kidK1', -160, 1500, 690, 2.4, 3.6, '#4fa3d1', 'fish']].forEach(([b, x0, x1, y, at, d, c, kind]) => {
    const k = castIn(S, b, { x: x0, y, scale: 1.0, facing: x1 < x0 ? 'left' : 'right', expression: 'happy' });
    A(k, 'run', { to: x1, duration: d }, t0 + at);
    for (let n = 0; n < d / 0.1; n++) {
      const when = [[t0 + at + n * 0.1, t0 + at + (n + 1) * 0.1]], px = x0 + ((x1 - x0) * (n + 0.5) * 0.1) / d, dir = x1 < x0 ? 1 : -1, kx = px + dir * 130, ky = oy + y - 210 + Math.sin(n * 0.7) * 12;
      line(px, oy + y - 55, kx, ky, 2, '#ffffff', { depth: y - 1, when }); kite(kx, ky, 0.6, kind, c, { depth: y, when });
    }
  });
  const shout = (l, x, y, c, w) => text(x, oy + y, l, 34, c, { depth: 4000, when: [w], outline: '#ffffff', olw: 7 });
  shout('úiiii', 1000, 470, '#e0702a', [t0 + 2.3, t0 + 3.4]); shout('giật dây đi!', 380, 560, '#3f6296', [t0 + 3.2, t0 + 4.4]);
  sfx('s_dream', 0.5, 0.5); sfx('s_birds', 2.5, 0.4);
  // They walk in and pick their spot
  const h = castIn(S, 'hD', { idSuffix: 'in', x: -160, y: 610, scale: 1.3, facing: 'right', expression: 'happy' });
  const v = castIn(S, 'vD', { idSuffix: 'in', x: -60, y: 610, scale: 1.04, facing: 'right', expression: 'happy' });
  A(h, 'walk', { to: 590, duration: 3.4 }, t0 + 3.0); A(v, 'walk', { to: 690, duration: 3.4 }, t0 + 3.0);
  hold(dur + 0.6);
}
const TWO = [640, 450, 1.35];
const day = sitSet('sitDay', 'day', { kites: [T, T + 40] });
{
  // 3d: her eyes on the sky, his on her
  const { S, oy, h, v } = day, t0 = T;
  for (const c of [h, v]) A(c, 'sit', { duration: 60 }, t0);
  cut(S, ...TWO);
  hold(1.4);
  cut(S, 740, 430, 2.2);
  for (let i = 0; i < 4; i++) sparkle([764, 806, 712, 790][i], oy + [452, 470, 480, 440][i], [13, 10, 9, 8][i], '#ffd35a', { ink: true, stroke: INK, lw: 1.2, depth: 4000, when: cycle(T + 0.2, T + 2.2, 0.22, 2, i % 2) });
  expr(v, 'surprised'); expr(v, 'happy', T + 0.9);
  popK('oaaaa…', 880, 190, 48, '#c0607a', [[T + 0.3, T + 2.1]]);
  sfx('s_ting', 0.2, 0.4);
  hold(2.1);
  cut(S, 560, 430, 1.9);
  A(h, 'nod', { duration: 1.6 }, T + 0.6); expr(h, 'wink', T + 0.9); expr(h, 'happy', T + 1.9);
  springIn(T + 0.9, T + 2.9, (k, when) => { screenK(880 - 210 * k, 140 - 44 * k, 420 * k, 88 * k, '#ffffff', when, { r: 22 * k, ink: true, depth: 79990 }); popK('địa điểm: chuẩn', 850, 141, 38 * k, '#2f6d3c', when, { olw: 0.1 }); if (k === 1) { const z = CAM.z; check(CAM.x + (1046 - 640) / z, CAM.y + (140 - 360) / z, 0.8 / z, { depth: 80001, when }); } });
  sfx('s_ting', 0.9, 0.6);
  hold(2.9);
}

// Cảnh 4 — Ngắm diều (0:48–1:05)
mark('c4');
{
  const { S, oy, h, v } = day;
  // Pointing: each bubble holds the kite they mean
  cut(S, ...TWO);
  const point = (bx, tx, c, kind, color, at, d) => {
    springIn(T + at, T + at + d, (k, when) => {
      poly([[bx - 14 * k, oy + 330], [bx + 14 * k, oy + 330], [tx, oy + 380]], '#ffffff', { ink: true, depth: 4000, when });
      rect(bx - 84 * k, oy + 276 - 64 * k, 168 * k, 122 * k, '#ffffff', { r: 30 * k, ink: true, depth: 4001, when });
      kite(bx - (kind === 'dragon' ? -44 : 0), oy + 268, (kind === 'dragon' ? 0.62 : 0.8) * k, kind, color, { depth: 4002, when });
    });
    A(c, 'wave', { duration: 1.2 }, T + at); cue('s_bubble', T + at, 0.4);
  };
  point(790, 764, v, 'octopus', '#f28fb1', 0.2, 1.9); point(470, 500, h, 'dragon', '#5aa64a', 2.0, 1.9);
  A(h, 'nod', { duration: 1 }, T + 0.8); A(v, 'cheer', { duration: 0.8 }, T + 2.6);
  popK('ha ha', 650, 250, 34, '#e0702a', [[T + 2.9, T + 3.9]]);
  hold(4.1);
  // Close sky: two kites side by side
  const K = newSet('twin'), ko = K.oy, t0 = T, d = 6.0, N = 60;
  for (let i = 0; i < 16; i++) rect(-40, ko - 40 + i * 50, W + 80, 51, mix('#7cc4f0', '#e2f5ff', i / 15));
  for (let k = 0; k < 8; k++) { const when = cycle(t0, t0 + d, 0.16, 8, k); for (let i = 0; i < 4; i++) cloud(((i * 400 - k * 50 + 400) % 1600) - 150, ko + 130 + (i % 3) * 170, 1.0 + (i % 2) * 0.3, '#ffffff', { when }); }
  for (let n = 0; n < N; n++) {
    const a = t0 + (n * d) / N, when = [[a, n === N - 1 ? t0 + d : a + d / N]], f = n / N;
    const near = f < 0.5 ? f / 0.5 : 1, rise = f > 0.55 ? ((f - 0.55) / 0.45) ** 1.5 * 330 : 0, sp = 200 - near * 78, wob = Math.sin(n * 0.45) * 10;
    const pts = [[640 - sp, 330 - rise + wob], [640 + sp, 330 - rise - wob]];
    // Strings lean in until they touch
    const mx = 640, my = 540 - rise * 0.6, gap = (1 - near) * 200;
    pts.forEach(([x, y], i) => { const s = i ? 1 : -1; line(x, ko + y + 10, mx + s * gap, ko + my, 2.5, '#5a6b7a', { when }); line(mx + s * gap, ko + my, mx + s * (230 - near * 340), ko + 780, 2.5, '#5a6b7a', { when }); });
    kite(pts[0][0], ko + pts[0][1], 1.9, 'diamond', '#4fa3d1', { when }); kite(pts[1][0], ko + pts[1][1], 1.5, 'diamond', '#f28fb1', { when });
    if (f >= 0.5 && f < 0.62) sparkle(mx, ko + my, 34 + (n % 2) * 18, '#ffe14d', { ink: true, when });
    if (f > 0.6) for (let q = 0; q < 3; q++) heart(640 + (q - 1) * 70, ko + 500 - ((n * 7 + q * 60) % 260), 13 + q * 3, '#f2a0b8', { when });
  }
  cut(K);
  sfx('s_ting', d * 0.5, 0.7);
  hold(d);
  // He saw it. Now? ...not now.
  cut(S, 520, 440, 2.1);
  const gx = SEATS.hx + 34, gy = oy + SEATS.y - 178;
  expr(h, 'surprised'); expr(h, 'fierce', T + 1.0); A(h, 'cheer', { duration: 0.9 }, T + 1.2);
  popK('hítttt…', 320, 180, 46, '#5a8ab0', [[T + 0.5, T + 1.5]]);
  for (let k = 0; k < 8; k++) { const dx = -36 + k * 11; poly([[gx + dx, gy - 12], [gx + dx + 9, gy - 12], [gx + dx + 1, gy + 12], [gx + dx - 8, gy + 12]], '#ffffff', { opacity: 0.85, depth: 4000, when: [[T + 1.4 + k * 0.05, T + 1.45 + k * 0.05]] }); }
  sparkle(gx + 24, gy - 8, 24, '#fff6c2', { ink: true, stroke: INK, lw: 1.2, depth: 4001, when: [[T + 1.8, T + 2.1]] });
  sfx('s_ting', 1.8, 0.7);
  popK('TỚI LUÔN!', 880, 160, 62, '#e0302a', [[T + 1.8, T + 2.8]], { olw: 11 });
  expr(h, 'sad', T + 3.0); A(h, 'tremble', { duration: 1 }, T + 3.0);
  popK('…thôi, chưa phải lúc', 800, 90, 46, '#3f4f86', [[T + 3.1, T + 4.8]], { olw: 8 });
  sfx('s_fail', 3.0, 0.4);
  hold(4.8);
}

// Cảnh 5 — Hoàng hôn (1:05–1:25)
mark('c5');
const sunset = sitSet('sitSunset', 'sunset', { kites: [T, T + 60] });
{
  // 5a: the whole sky goes pink
  const W2 = newSet('parkSunset'), t0 = T, dur = 3.2;
  park(W2, 'sunset', { kites: [t0, t0 + dur] });
  // Their two backs, small, in the middle of it all
  const a = castIn(W2, 'hD', { x: 590, y: 600, scale: 1.1, facing: 'right' }), b = castIn(W2, 'vD', { x: 690, y: 600, scale: 0.88, facing: 'right' });
  for (const c of [a, b]) { A(c, 'sit', { duration: 6 }, t0); A(c, 'turn', { facing: 'away' }, t0); }
  cut(W2, 640, 360, 1);
  actions.push({ do: 'camera', to: { x: 680, y: r2(W2.oy + 400), zoom: 1.25 }, duration: dur, easing: 'easeInOut', at: r2(t0) });
  rect(-40, W2.oy - 40, W + 80, H + 80, '#ff9a5a', { depth: 5500, opacity: 0.16 });
  fadeK('#ffe2c2', 1, 0, t0, 0.6, 99000);
  musicBed('m_love', 0.22);
  hold(dur);

  const { S, oy, h, v } = sunset, s0 = T;
  rect(-40, oy - 40, W + 80, H + 80, '#ff8a4a', { depth: 5500, opacity: 0.17 });
  for (const c of [h, v]) A(c, 'sit', { duration: 60 }, s0);
  // Imaginary petals orbit him until the needle scratch, then drop to the grass
  const SCRATCH = s0 + 2.8 + 1.8 + 1.5 + 2.6 + 1.5, STEP = 0.12, P = 22;
  const petal = (x, y, q, o) => poly([[x + Math.cos(q) * 13, y + Math.sin(q) * 13], [x + Math.cos(q + 1.6) * 7, y + Math.sin(q + 1.6) * 7], [x - Math.cos(q) * 13, y - Math.sin(q) * 13], [x + Math.cos(q - 1.6) * 7, y + Math.sin(q - 1.6) * 7]], '#ff8fb1', { ink: true, stroke: '#d9607f', lw: 1, ...o });
  const orbit = (i, t) => { const q = i * 0.9 + t * 1.1; return [SEATS.hx + 10 + Math.cos(q) * (110 + (i % 4) * 34), oy + 410 + Math.sin(q) * (70 + (i % 5) * 22)]; };
  const n1 = Math.ceil((SCRATCH - s0) / STEP);
  for (let i = 0; i < P; i++) {
    for (let n = Math.floor(i / 2); n < n1; n++) { const [x, y] = orbit(i, n * STEP); petal(x, y, n * 0.4 + i, { depth: i % 2 ? 4000 : 500, when: [[s0 + n * STEP, Math.min(SCRATCH, s0 + (n + 1) * STEP)]] }); }
    const [x0, y0] = orbit(i, n1 * STEP), land = oy + 600 + (i % 6) * 9, M = 12 + (i % 5) * 2;
    for (let n = 0; n <= M; n++) { const f = n / M, x = x0 + Math.sin(n * 0.9 + i) * 16, y = y0 + (land - y0) * f; petal(x, y, n === M ? i : n * 0.5 + i, { depth: 4000, when: [[SCRATCH + 0.1 + n * 0.1, n === M ? SCRATCH + 40 : SCRATCH + 0.1 + (n + 1) * 0.1]] }); }
  }
  // Glow on him
  cut(S, ...TWO);
  expr(h, 'thinking');
  popK('hít… thở…', 300, 130, 40, '#c0607a', [[T + 0.8, T + 2.4]]);
  expr(h, 'happy', T + 1.8);
  hold(2.8);
  say(h, 'Vân này…', 1.6);
  hold(1.8);
  cut(S, 750, 440, 2.3);
  A(v, 'turn', { facing: 'left' }, T + 0.1); expr(v, 'surprised', T + 0.1);
  say(v, 'Hả?', 1.2, { at: T + 0.2 });
  hold(1.5);
  // Two whole seconds of nothing
  cut(S, 520, 440, 2.5);
  expr(h, 'surprised'); expr(h, 'scared', T + 0.6); A(h, 'tremble', { duration: 1.9 }, T + 0.7);
  for (let i = 0; i < 5; i++) sweat([446, 596, 462, 606, 440][i], oy + [400, 404, 366, 440, 440][i], 0.8, { depth: 4100, when: cycle(T + 0.6, T + 2.6, 0.2, 3, i % 3) });
  for (let i = 0; i < 3; i++) popK(['.', '. .', '. . .'][i], 1000, 150, 90, '#ffffff', [[T + 0.5 + i * 0.7, T + (i === 2 ? 2.6 : 1.2 + i * 0.7)]], { outline: '#8a3a4a', olw: 12 });
  sfx('s_tick', 0.2, 0.6, { loop: true, len: 2.4 });
  hold(2.6);
  cut(S, 560, 440, 1.7);
  expr(h, 'happy');
  say(h, '…Diều đẹp ha.', 1.5);
  hold(1.5);
  // Scratch
  const f0 = T;
  musicBed(null);
  sfx('s_fail', 0, 1);
  cut(S, ...TWO);
  shake(f0, 9);
  popK('RẸT!', 640, 170, 110, '#ffffff', [[f0, f0 + 0.8]], { outline: '#e0302a', olw: 16 });
  fadeK('#3a3f5a', 0.35, 0.18, f0, 0.8, 70000, 5);
  screenK(-20, -20, W + 40, H + 40, '#3a3f5a', [[f0 + 0.8, f0 + 12]], { depth: 70000, opacity: 0.18 });
  expr(h, 'sad', f0 + 0.2); expr(v, 'neutral', f0 + 0.2); expr(v, 'thinking', f0 + 1.4);
  A(v, 'turn', { facing: 'right' }, f0 + 2.0);
  popK('…?', 860, 230, 54, '#ffffff', [[f0 + 1.2, f0 + 2.6]], { outline: '#8a3a4a', olw: 9 });
  hold(2.6);
  const n0 = T;
  const nEnd = narrateK(['"Là ngại? Là chưa đủ cảm xúc?', 'Hay là… run?', 'Đến giờ Hoàng cũng không chắc."'], n0, [2.6, 1.9, 2.4]);
  expr(h, 'thinking', n0); expr(h, 'scared', n0 + 2.6); expr(h, 'sad', n0 + 4.6); A(h, 'tremble', { duration: 1.6 }, n0 + 2.7); A(h, 'shakeHead', { duration: 1.2 }, n0 + 4.8);
  expr(v, 'happy', n0 + 1);
  hold(nEnd - n0 + 0.2);
  hud('FAIL', 1, f0 + 0.9, T, true);
}

// Cảnh 6 — Trời tối (1:25–1:35)
mark('c6');
{
  const night = sitSet('sitNight', 'night', {}), { S, oy, h, v } = night, t0 = T, UP = t0 + 3.6;
  musicBed('m_tired', 0.14);
  // Kites reeled in, one after another
  for (let i = 0; i < 16; i++) {
    const x0 = 80 + ((i * 0.618) % 1) * 1120, y0 = 60 + rnd(i + 31) * 220, a = t0 + (i % 6) * 0.35, N = 16;
    for (let n = 0; n < N; n++) { const f = (n / N) ** 1.4; kite(x0 - f * 70, oy + y0 + f * (440 - y0), 0.55 - f * 0.25, KINDS[i % 7], mix(KITE[(i * 3) % 8], '#232a55', 0.35), { when: [[n ? a + n * 0.12 : 0, a + (n + 1) * 0.12]] }); }
  }
  // Street lamps come on one by one
  [[150, 0.8], [430, 1.2], [880, 1.6], [1150, 2.0]].forEach(([x, d]) => {
    rect(x - 4, oy + 300, 8, 150, '#1d2238', { ink: true }); rect(x - 16, oy + 292, 32, 12, '#1d2238', { r: 5 }); circle(x, oy + 308, 11, '#5a5f7a', { ink: true });
    const when = [[t0 + d, 9999]];
    circle(x, oy + 308, 12, '#ffe27a', { ink: true, when }); circle(x, oy + 308, 60, '#ffe9a0', { opacity: 0.22, when }); poly([[x - 14, oy + 312], [x + 14, oy + 312], [x + 80, oy + 470], [x - 80, oy + 470]], '#ffe9a0', { opacity: 0.16, when });
    cue('s_pop', t0 + d, 0.3);
  });
  rect(-40, oy - 40, W + 80, H + 80, '#1d2248', { depth: 5500, opacity: 0.2 });
  for (const c of [h, v]) A(c, 'sit', { duration: UP - t0 }, t0);
  expr(h, 'sad', t0);
  cut(S, ...TWO);
  fadeK('#232a55', 1, 0, t0, 0.6, 99000);
  popK('lại thêm một buổi hoàng hôn trôi qua…', 560, 130, 30, '#dfe3ff', [[t0 + 1.0, UP - 0.2]], { outline: '#1d2248', olw: 7 });
  A(h, 'jump', { duration: 0.6 }, UP); expr(h, 'happy', UP + 0.1); A(v, 'jump', { duration: 0.5 }, UP + 3.2);
  A(v, 'turn', { facing: 'left' }, UP + 0.5);
  hold(3.6);
  A(h, 'tremble', { duration: 1.0 }, T + 0.6); A(h, 'gesture', { duration: 1.0 }, T + 0.6);
  popK('phủi phủi', 360, 560, 36, '#ffffff', cycle(T + 0.6, T + 1.6, 0.25, 2, 0), { outline: '#3a3f6a', olw: 7 });
  for (let i = 0; i < 6; i++) for (let k = 0; k < 2; k++) circle(450 + i * 28 + k * 8, oy + 590 + (i % 3) * 14 + k * 6, 6, '#b8c08a', { opacity: 0.8, depth: 4000, when: cycle(T + 0.6, T + 1.6, 0.12, 2, k) });
  say(h, 'Mình đi dạo chút nha.', 2.0, { at: T + 1.2 });
  expr(v, 'happy', T + 1.6); A(v, 'nod', { duration: 1.0 }, T + 2.4);
  hold(3.6);
  A(h, 'walk', { to: 1150, duration: 3.6 }); A(v, 'turn', { facing: 'right' }); A(v, 'walk', { to: 1330, duration: 3.6 }, T + 0.05);
  hold(2.4);
  hud('FAIL', 1, t0 + 0.4, UP + 2.4); hud('FAIL', 2, UP + 2.4, T, true);
}

// Cảnh 7 — Đi bộ (1:35–1:55): a treadmill street; the steps get slower and slower
mark('c7');
{
  const S = newSet('sohoNight'), oy = S.oy, t0 = T, SHOTS = [3.8, 4.4, 2.6, 4.4, 2.6], STOP = t0 + SHOTS.reduce((a, b) => a + b, 0);
  // Frame boundaries: a step every 0.1s, then 0.15, then 0.24
  const fr = []; for (let t = t0; t < STOP;) { const d = t - t0 < 10.8 ? 0.1 : t - t0 < 15 ? 0.15 : 0.24; fr.push([t, Math.min(STOP, t + d)]); t += d; }
  const phase = (n, k) => fr.filter((_, i) => i % n === k).concat((fr.length - 1) % n === k ? [[STOP, STOP + 30]] : []);
  for (let i = 0; i < 10; i++) rect(-40, oy - 40 + i * 30, W + 80, 31, mix('#1d2248', '#4a4a7e', i / 9));
  for (let i = 0; i < 24; i++) circle(rnd(i) * 1280, oy + 10 + rnd(i + 60) * 120, 2, '#fff4c2');
  rect(-40, oy + 500, W + 80, 260, '#8a8494'); rect(-40, oy + 500, W + 80, 10, '#5f5a6e'); rect(-40, oy + 690, W + 80, 70, '#4a4a5e'); rect(-40, oy + 684, W + 80, 8, '#b8b2c0');
  for (let k = 0; k < 8; k++) {
    const when = phase(8, k), dx = -k * 20;
    for (let x = -160 + dx; x < 1300; x += 160) {
      rect(x, oy + 150, 160, 350, '#6b6288', { ink: true, stroke: '#2a2a4a', lw: 2, when }); rect(x - 2, oy + 142, 164, 14, '#4f4770', { ink: true, stroke: '#2a2a4a', lw: 2, when });
      for (const r of [0, 1]) for (const c of [20, 90]) rect(x + c, oy + 180 + r * 96, 50, 64, (r + c / 10) % 2 ? '#ffe2a0' : '#3f3a5e', { r: 4, ink: true, stroke: '#2a2a4a', lw: 1.6, when });
      rect(x + 14, oy + 386, 132, 114, '#ffd98a', { ink: true, stroke: '#2a2a4a', lw: 2, when }); rect(x + 10, oy + 372, 140, 18, '#8a4a5a', { r: 4, ink: true, stroke: '#2a2a4a', lw: 2, when }); rect(x + 77, oy + 390, 6, 110, '#6b6288', { when });
      rect(x, oy + 596, 3, 88, '#767082', { when });
    }
  }
  for (let k = 0; k < 16; k++) for (let x = -160 - k * 20; x < 1500; x += 320) tree(x + 60, oy + 520, 0.95, '#4a7a62', { when: phase(16, k) });
  for (let k = 0; k < 32; k++) {
    const when = phase(32, k), dx = -k * 20;
    for (let x = -320 + dx; x < 1700; x += 640) { rect(x + 200, oy + 230, 9, 320, '#1d2238', { ink: true, when }); rect(x + 184, oy + 222, 41, 12, '#1d2238', { r: 5, when }); circle(x + 204, oy + 240, 14, '#ffe27a', { ink: true, when }); circle(x + 204, oy + 240, 80, '#ffe9a0', { opacity: 0.18, when }); ellipse(x + 204, oy + 600, 170, 40, '#ffe9a0', { opacity: 0.2, when }); }
    // Shadows swing as each lamp goes by
    const lamp = (((204 + dx) % 640) + 640) % 640;
    for (const [px, s] of [[500, 2.0], [740, 1.6]]) { const rel = ((px - lamp + 320 + 640) % 640) - 320, len = rel * 0.75; poly([[px - 34 * s, oy + 618], [px + 34 * s, oy + 618], [px + 24 * s + len, oy + 672], [px - 24 * s + len, oy + 672]], '#1d2238', { opacity: 0.35, when }); }
  }
  const h = castIn(S, 'hD', { idSuffix: 'st', x: 500, y: 620, scale: 2.0, facing: 'right', expression: 'neutral' });
  const v = castIn(S, 'vD', { idSuffix: 'st', x: 740, y: 620, scale: 1.6, facing: 'right', expression: 'neutral' });
  // Step bounce in place, in time with the street
  for (const [c, off] of [[h, 0], [v, 0.1]]) for (let t = t0 + off; t < STOP - 0.2;) { const d = t - t0 < 10.8 ? 0.24 : t - t0 < 15 ? 0.36 : 0.5; A(c, 'move', { to: { y: oy + 608 }, duration: d / 2, easing: 'easeOut' }, t); A(c, 'move', { to: { y: oy + 620 }, duration: d / 2, easing: 'easeIn' }, t + d / 2); t += d; }
  rect(-40, oy - 40, W + 80, H + 80, '#1d2248', { depth: 5500, opacity: 0.12 });
  const beat = (a, b, gap) => { // the heart punching out of his jacket
    for (const [k, s] of [[0, 20], [1, 46], [2, 30]]) { const when = cycle(a, b, gap / 3, 3, k); heart(545, oy + 530, s, '#e0304a', { depth: 4000, when }); if (k === 1) for (const q of [-0.5, 0.1, 0.7]) bar(560 + Math.cos(q) * 50, oy + 526 + Math.sin(q) * 50, 20, 5, 90 + (q * 180) / Math.PI, '#e0304a', { depth: 4000, when }); }
    for (let t = a; t < b; t += gap) cue('s_drum', t, 0.35);
  };
  // a: wide
  cut(S, 640, 360, 1);
  fadeK('#000000', 1, 0, t0, 0.4, 99000);
  musicBed('m_drum', 0.2);
  hud('FAIL', 2, T, T + SHOTS[0]);
  hold(SHOTS[0]);
  // b and d: he opens his mouth, and scratches his head instead
  const attempt = (i) => {
    const d = SHOTS[i === 1 ? 1 : 3], a = T;
    cut(S, 600, 470, 1.75);
    beat(a, a + d, i === 1 ? 0.6 : 0.42);
    expr(h, 'scared', a); expr(h, 'fierce', a + 0.8); A(h, 'gesture', { duration: 1.3 }, a + 0.8);
    popK('V…', 560, 150, 60, '#ffffff', [[a + 1.2, a + 2.1]], { outline: '#3a3f6a', olw: 10 });
    expr(h, 'sad', a + 2.1); A(h, 'wave', { duration: 1.5 }, a + 2.3);
    popK('gãi gãi', 300, 200, 40, '#dfe3ff', cycle(a + 2.3, a + 3.8, 0.25, 2, 0), { outline: '#3a3f6a', olw: 8 });
    for (const [k, px, py] of [[0, 250, 420], [1, 270, 470]]) popK('thình thịch', px, py, 36, '#ff8fa3', cycle(a, a + d, 0.3, 2, k), { outline: '#3a1a2a', olw: 8 });
    hud('FAIL', 2, a, a + d);
    hold(d);
  };
  attempt(1);
  // c: she has noticed
  cut(S, 720, 500, 2.3);
  A(v, 'turn', { facing: 'left' }, T + 0.5); A(v, 'turn', { facing: 'right' }, T + 1.6);
  popK('liếc', 960, 230, 42, '#ffd3e2', [[T + 0.5, T + 1.6]], { outline: '#5a2f4a', olw: 8 });
  hud('FAIL', 2, T, T + SHOTS[2]);
  hold(SHOTS[2]);
  attempt(2);
  // e: her steps slow down
  cut(S, 720, 500, 2.0);
  A(v, 'turn', { facing: 'left' }, T + 0.6); A(v, 'turn', { facing: 'right' }, T + 1.5);
  popK('bước…  chậm…  lại…', 640, 180, 40, '#ffd3e2', [[T + 0.3, T + 2.5]], { outline: '#5a2f4a', olw: 8 });
  hud('FAIL', 2, T, T + SHOTS[4]);
  hold(SHOTS[4]);
  // f: the end of the street, nothing said
  cut(S, 640, 400, 1.15);
  const e0 = T;
  musicBed(null);
  A(v, 'turn', { facing: 'left' }, e0 + 0.3); expr(h, 'happy', e0 + 0.2); expr(h, 'sad', e0 + 1.6);
  popK('…mình về ha?', 440, 190, 38, '#dfe3ff', [[e0 + 0.6, e0 + 2.2]], { outline: '#3a3f6a', olw: 8 });
  hud('FAIL', 2, e0, e0 + 1.4); hud('FAIL', 3, e0 + 1.4, e0 + 3.4, true);
  sfx('s_fail', 1.4, 0.5);
  fadeK('#000000', 0, 1, e0 + 2.9, 0.5, 99000);
  hold(3.4);
}

// ======================= Hồi 3 — Trước cổng nhà Vân =======================
// Wide counter plate for "ĐỂ SUY NGHĨ".
const hudThink = (n, t, until, fresh = false) => {
  const plate = (k, when) => { screenK(1030 - 210 * k, 66 - 36 * k, 420 * k, 72 * k, '#2b2350', when, { r: 16 * k, ink: true, depth: 79995 }); popK('ĐỂ SUY NGHĨ', 990, 67, 40 * k, '#ffd3e2', when, { outline: '#1a1430', olw: 5 }); popK(`×${n}`, 1184, 67, 46 * k, '#ffe14d', when, { outline: '#1a1430', olw: 5 }); };
  if (!fresh) { plate(1, [[t, until]]); return; }
  [2.4, 1.6, 1.1, 0.92].forEach((k, i) => plate(k, [[t + i * 0.05, t + (i + 1) * 0.05]]));
  plate(1, [[t + 0.2, until]]);
  cue('s_drum', t, 0.6);
};

// Cảnh 8 — Chở về (1:55–2:05)
mark('c8');
{
  const S = newSet('rideHome'), oy = S.oy, t0 = T, dur = 10.2, end = t0 + dur;
  for (let i = 0; i < 12; i++) rect(-40, oy - 40 + i * 48, W + 80, 49, mix('#151a38', '#3f4276', i / 11));
  for (let i = 0; i < 30; i++) circle(rnd(i) * 1280, oy + 10 + rnd(i + 60) * 180, 2, '#fff4c2');
  circle(1080, oy + 110, 36, '#fff4c2');
  rect(-40, oy + 540, W + 80, 220, '#3a3d52'); rect(-40, oy + 520, W + 80, 22, '#5a5d72');
  for (let k = 0; k < 4; k++) {
    const when = cycle(t0, end, 0.09, 4, k);
    for (let x = -320 - k * 30; x < 1400; x += 120) { rect(x, oy + 350, 110, 170, '#262b50', { when }); rect(x + 18, oy + 376, 24, 28, '#ffe2a0', { opacity: 0.7, when }); rect(x + 66, oy + 430, 24, 28, '#4a4f78', { when }); }
    for (let x = -420 - k * 105; x < 1500; x += 420) { rect(x + 200, oy + 220, 8, 310, '#12162c', { when }); rect(x + 170, oy + 216, 40, 9, '#12162c', { r: 4, when }); circle(x + 180, oy + 230, 11, '#ffe27a', { when }); poly([[x + 170, oy + 236], [x + 192, oy + 236], [x + 280, oy + 620], [x + 80, oy + 620]], '#ffe9a0', { opacity: 0.12, when }); }
    for (let x = -200 - k * 40; x < 1400; x += 160) rect(x, oy + 650, 70, 8, '#c9ccd8', { when });
  }
  const h = castIn(S, 'hD', { idSuffix: 'rh', x: 480, y: 600, scale: 1.5, facing: 'right', expression: 'scared' });
  const v = castIn(S, 'vD', { idSuffix: 'rh', x: 390, y: 597, scale: 1.2, facing: 'right', expression: 'neutral' });
  for (const c of [h, v]) A(c, 'sit', { duration: 14 }, t0);
  poly([[612, oy + 528], [1150, oy + 600], [1150, oy + 690], [612, oy + 552]], '#fff4b8', { opacity: 0.3, depth: 560 });
  scooter(470, oy + 600, 1.35, { depth: 606, color: '#d9413a' });
  helmet(394, oy + 480, 1.15, '#ff9fbf', { depth: 598.5 }); helmet(486, oy + 452, 1.42, '#4a7bd0', { depth: 602 });
  rect(-40, oy - 40, W + 80, H + 80, '#151a38', { depth: 5500, opacity: 0.18 });
  cut(S, 560, 400, 1.15);
  fadeK('#000000', 1, 0, t0, 0.5, 99000);
  sfx('s_scooter', 0, 0.3, { loop: true, len: dur }); musicBed('m_tired', 0.12);
  hud('FAIL', 3, T, T + 3.0);
  popK('…', 345, 330, 60, '#dfe3ff', [[T + 0.8, T + 2.8]], { outline: '#1d2248', olw: 9 });
  hold(3.0);
  // Muttering, each bubble smaller than the one before
  cut(S, 560, 420, 1.75);
  const m0 = T;
  cue('h05', m0 + 0.3);
  A(h, 'tremble', { duration: 4.4 }, m0);
  [[740, 372, 0.95, 0.3], [640, 296, 0.7, 1.5], [548, 262, 0.5, 2.6], [474, 246, 0.36, 3.4], [420, 240, 0.25, 4.0]].forEach(([x, y, k, d], i) => springIn(m0 + d, m0 + 5.2, (g, when) => {
    const q = k * g;
    ellipse(x, oy + y, 92 * q, 42 * q, '#ffffff', { ink: true, depth: 60000, when }); if (i === 0) poly([[x - 60 * q, oy + y + 24 * q], [x - 30 * q, oy + y + 36 * q], [x - 100 * q, oy + y + 62 * q]], '#ffffff', { depth: 60001, when });
    text(x, oy + y + 2, 'Nói đi…', 40 * q, '#3b3b48', { depth: 60002, when });
  }));
  hud('FAIL', 3, m0, m0 + 5.2);
  hold(5.2);
  cut(S, 410, 470, 2.6);
  expr(v, 'thinking'); popK('…', 400, 270, 90, '#dfe3ff', [[T + 0.4, T + 2.0]], { outline: '#1d2248', olw: 10 });
  hud('FAIL', 3, T, T + 2.0);
  hold(2.0);
}

// Cảnh 9 — Câu tỏ tình (2:05–2:30)
mark('c9');
{
  const S = newSet('gate9'), oy = S.oy, t0 = T, LAST = t0 + 45, G = { x0: 800, x1: 1010 };
  // Everything the sunset was not: grey lane, stained wall, tangled wires, a bin
  for (let i = 0; i < 12; i++) rect(-40, oy - 40 + i * 54, W + 80, 55, mix('#14172e', '#34375a', i / 11));
  for (const [x, w, hh] of [[-40, 210, 300], [190, 190, 240]]) { rect(x, oy + 570 - hh, w, hh, '#262a48', { ink: true, stroke: '#14172e', lw: 2 }); for (let r = 0; r < 3; r++) rect(x + 40 + (r % 2) * 70, oy + 600 - hh + r * 70, 34, 34, r === 1 ? '#8a7a4a' : '#1b1f38'); }
  for (const s of [0, 14, 30]) for (let i = 0; i < 12; i++) line(i * 56, oy + 96 + s + Math.sin((i / 12) * Math.PI) * 34, (i + 1) * 56, oy + 96 + s + Math.sin(((i + 1) / 12) * Math.PI) * 34, 2.5, '#0c0e1c');
  rect(420, oy + 60, 14, 510, '#3a3a48', { ink: true }); rect(396, oy + 90, 62, 12, '#3a3a48', { ink: true });
  // House behind, then the wall
  rect(650, oy + 70, 680, 400, '#5a5570', { ink: true }); poly([[610, oy + 80], [980, oy - 60], [1360, oy + 80]], '#4a3a48', { ink: true });
  rect(1090, oy + 150, 110, 100, '#2a2d48', { ink: true }); rect(690, oy + 150, 90, 100, '#2a2d48', { ink: true });
  rect(560, oy + 300, 250, 290, '#6b6878', { ink: true }); rect(1010, oy + 300, 320, 290, '#6b6878', { ink: true });
  for (const [x, y, a, b] of [[600, 380, 40, 60], [740, 520, 34, 40], [1080, 360, 60, 50], [1210, 520, 50, 36]]) ellipse(x, oy + y, a, b, '#5c5a6a', {});
  for (const [x, y] of [[640, 470], [1140, 470], [1250, 400]]) { rect(x, oy + y, 36, 14, '#7c7988', { r: 2 }); rect(x + 20, oy + y + 18, 36, 14, '#7c7988', { r: 2 }); }
  // Inside the gate
  rect(G.x0, oy + 300, G.x1 - G.x0, 290, '#6a6884'); rect(G.x0 + 60, oy + 350, 90, 220, '#3a2a2a', { ink: true });
  rect(-40, oy + 586, W + 80, 180, '#4a4a58'); rect(-40, oy + 580, W + 80, 10, '#32323e');
  for (const [x, w] of [[180, 120], [560, 180], [1020, 150]]) ellipse(x, oy + 665, w / 2, 9, '#3f3f4c');
  // Gate posts and leaves. open / ajar / closed
  for (const x of [G.x0 - 26, G.x1 - 4]) { rect(x, oy + 260, 30, 330, '#7c7888', { ink: true }); rect(x - 5, oy + 250, 40, 16, '#8c8898', { r: 3, ink: true }); }
  const leaf = (x, w, when) => { rect(x, oy + 320, w, 12, '#16181d', { ink: true, depth: 596, when }); rect(x, oy + 560, w, 12, '#16181d', { ink: true, depth: 596, when }); rect(x, oy + 440, w, 8, '#16181d', { ink: true, depth: 596, when }); const n = Math.max(2, Math.round(w / 18)); for (let i = 0; i <= n; i++) rect(x + (i * (w - 8)) / n, oy + 310, 8, 270, '#24272e', { r: 4, ink: true, stroke: INK, lw: 1.6, depth: 596.5, when }); };
  const half = (G.x1 - G.x0 - 26) / 2 + 11, gate = (w, when) => { leaf(G.x0 + 4, w, when); leaf(G.x1 - 4 - w, w, when); };
  for (const x of [744, 1062]) flowerPot(x, oy + 606);
  // Bin
  poly([[470, oy + 530], [540, oy + 530], [532, oy + 610], [478, oy + 610]], '#4a6a5a', { ink: true }); rect(464, oy + 518, 82, 14, '#3f5a4c', { r: 4, ink: true });
  bulb(905, oy + 236, 400, t0, LAST); rect(902, oy + 190, 70, 6, '#1d2238');
  mosquitoes(905, oy + 262, 5, 70, t0, LAST); mosquitoes(420, oy + 420, 2, 60, t0, LAST);
  rect(-40, oy - 40, W + 80, H + 80, '#10142c', { depth: 5500, opacity: 0.07 });
  const h = castIn(S, 'hD', { idSuffix: 'g9', x: 330, y: 625, scale: 1.7, facing: 'right', expression: 'neutral' });
  const v = castIn(S, 'vD', { idSuffix: 'g9', x: 560, y: 630, scale: 1.36, facing: 'left', expression: 'neutral' });
  scooter(190, oy + 600, 1.2, { depth: 606, color: '#d9413a' });
  cut(S, 560, 410, 1.2);
  fadeK('#000000', 1, 0, t0, 0.4, 99000);
  musicBed(null); sfx('s_tick', 0, 0.12, { loop: true, len: 6 });
  hud('FAIL', 3, t0, t0 + 4.4);
  popK('vo ve… vo ve…', 900, 110, 30, '#b8bcd8', cycle(t0 + 0.6, t0 + 4.2, 0.5, 2, 0), { outline: '#14172e', olw: 6 });
  popK('chập chờn', 1080, 250, 28, '#ffe27a', cycle(t0 + 0.8, t0 + 4.2, 0.35, 2, 1), { outline: '#14172e', olw: 6 });
  // She hands back the helmet
  const HX = 384, HY = oy + 560;
  [508, 486, 462, 436, 408, HX].forEach((x, i, l) => helmet(x, HY - 8 + i * 1.6, 1.1, '#ff9fbf', { depth: 4000, when: [[i ? t0 + 1.3 + i * 0.08 : t0, i === l.length - 1 ? LAST : t0 + 1.3 + (i + 1) * 0.08]] }));
  A(v, 'gesture', { duration: 1.2 }, t0 + 0.8); A(h, 'gesture', { duration: 1.0 }, t0 + 1.6);
  A(v, 'nod', { duration: 0.8 }, t0 + 2.0);
  A(v, 'walk', { to: { x: 800, y: oy + 628 }, duration: 2.2 }, t0 + 2.9);
  expr(h, 'sad', t0 + 2.9);
  hold(4.4);
  // It builds up, and up
  cut(S, 360, 480, 2.2);
  const b0 = T;
  expr(h, 'scared', b0); expr(h, 'fierce', b0 + 1.2); A(h, 'tremble', { duration: 2.2 }, b0);
  for (const [k, s] of [[0, 18], [1, 46], [2, 30]]) heart(368, oy + 545, s, '#e0304a', { depth: 3900, when: cycle(b0, b0 + 2.2, 0.1, 3, k) });
  for (let i = 0; i < 8; i++) { const when = [[b0 + 0.2 + i * 0.22, b0 + 2.2]]; popK('NÓI ĐI!', [200, 1010, 260, 960, 160, 1060, 320, 900][i], [200, 260, 400, 480, 560, 620, 130, 380][i], 30 + i * 6, '#ffe14d', when, { outline: '#8a1410', olw: 9 }); }
  for (let i = 0; i < 6; i++) cue('s_drum', b0 + i * 0.36, 0.3 + i * 0.1);
  hud('FAIL', 3, b0, b0 + 2.2);
  hold(2.2);
  // Out it comes; the counter breaks
  cut(S, 560, 430, 1.5);
  const c0 = T;
  shake(c0, 8);
  expr(h, 'surprised', c0); A(h, 'startle', { duration: 0.6 }, c0); A(v, 'startle', { duration: 0.6 }, c0 + 0.5); expr(v, 'surprised', c0 + 0.5);
  for (let i = 0; i < 18; i++) { const z = CAM.z, a = (i / 18) * Math.PI * 2, at = (r, q) => [330 + (Math.sin(q) * r) / z, oy + 450 - (Math.cos(q) * r) / z]; poly([at(260, a), at(900, a + 0.05), at(900, a - 0.05)], '#ffe14d', { opacity: 0.35, depth: 3800, when: cycle(c0, c0 + 1.0, 0.1, 2, i % 2) }); }
  hud('FAIL', 3, c0, c0 + 0.35);
  for (let i = 0; i < 9; i++) for (let n = 0; n < 9; n++) { const px = 980 + (i % 5) * 52 + (i - 4) * n * 7, py = 50 + Math.floor(i / 5) * 34 + n * n * 5 + n * 4, q = n * 0.5 + i, when = [[c0 + 0.35 + n * 0.07, c0 + 0.42 + n * 0.07]], z = CAM.z, P = (u, w) => [CAM.x + (px + u * Math.cos(q) - w * Math.sin(q) - 640) / z, CAM.y + (py + u * Math.sin(q) + w * Math.cos(q) - 360) / z]; poly([P(-24, -14), P(18, -20), P(26, 12), P(-10, 18)], i % 3 ? '#2b2233' : '#ff6b5a', { ink: true, depth: 79990, when }); }
  cue('s_tense', c0 + 0.35, 0.4);
  say(h, 'Hoàng thích Vân lắm.', 2.1, { at: c0 + 0.5 });
  hold(2.8);
  say(h, 'Vân làm bạn gái Hoàng nhé.', 2.4);
  expr(h, 'happy'); A(h, 'gesture', { duration: 1.6 });
  hold(2.6);
  // Frozen. The clock, and one slow mosquito
  cut(S, 600, 420, 1.15);
  const f0 = T, FZ = 5.0;
  expr(h, 'scared', f0); expr(v, 'neutral', f0 + 0.2);
  fadeK('#5a6080', 0, 0.3, f0, 0.4, 70000, 4); screenK(-20, -20, W + 40, H + 40, '#5a6080', [[f0 + 0.4, f0 + FZ]], { depth: 70000, opacity: 0.3 });
  for (let i = 0; i < 5; i++) popK(i % 2 ? 'tắc' : 'tích', i % 2 ? 1060 : 220, 190 + i * 8, 44 + i * 18, '#ffffff', [[f0 + 0.3 + i * 0.9, f0 + 1.0 + i * 0.9]], { outline: '#2b2d44', olw: 9 });
  for (let i = 0; i < 5; i++) cue('s_tick', f0 + 0.3 + i * 0.9, 0.5 + i * 0.12);
  { const z = CAM.z, N = 50; for (let n = 0; n < N; n++) { const f = n / N, px = -120 + f * 1500, py = 330 + Math.sin(f * 9) * 70; bigMosquito(CAM.x + (px - 640) / z, CAM.y + (py - 360) / z, 1.35 / z, n % 2, { depth: 75000, when: [[f0 + 0.2 + (n * (FZ - 0.4)) / N, f0 + 0.2 + ((n + 1) * (FZ - 0.4)) / N]] }); } }
  popK('vo………… ve…………', 560, 660, 34, '#dfe3ff', [[f0 + 0.8, f0 + FZ - 0.4]], { outline: '#2b2d44', olw: 7 });
  hold(FZ);
  // Her answer
  cut(S, 800, 500, 2.3);
  A(v, 'turn', { facing: 'left' }, T + 0.7); expr(v, 'thinking', T + 0.7);
  hold(2.0);
  say(v, 'Để Vân suy nghĩ.', 2.2); expr(v, 'neutral', T);
  hold(2.5);
  // In she goes
  cut(S, 620, 420, 1.2);
  const g0 = T;
  gate(26, [[0, g0 + 1.9]]);
  [44, 62, 82].forEach((w, i) => gate(w, [[g0 + 1.9 + i * 0.1, g0 + 2.0 + i * 0.1]])); gate(half, [[g0 + 2.2, 9999]]);
  A(v, 'walk', { to: { x: 905, y: oy + 592 }, duration: 1.2 }, g0 + 0.1); A(v, 'turn', { facing: 'away' }, g0 + 1.3); A(v, 'disappear', { duration: 0.4 }, g0 + 1.5);
  expr(h, 'surprised', g0); expr(h, 'sad', g0 + 2.4);
  popK('CẠCH.', 960, 180, 74, '#ffffff', [[g0 + 2.2, g0 + 3.2]], { outline: '#14172e', olw: 12 });
  cue('s_drum', g0 + 2.2, 0.9);
  hold(3.2);
  shake(g0 + 2.2, 5);
  // Alone under the bulb, helmet in hand
  cut(S, 420, 450, 1.55);
  const z0 = T;
  popK('…', 480, 120, 90, '#dfe3ff', [[z0 + 0.5, z0 + 3.6]], { outline: '#14172e', olw: 12 });
  mosquitoes(350, oy + 430, 3, 70, z0, z0 + 4);
  A(h, 'nod', { duration: 1.0 }, z0 + 1.6);
  hold(3.6);
  hudThink(1, z0 + 1.0, T, true);
  inSet(S);
}

// Cảnh 10 — Bên kia cánh cổng (2:30–2:45)
mark('c10');
{
  // The gate seen edge-on: street on the left, yard on the right
  const S = newSet('bothSides'), oy = S.oy, t0 = T, LAST = t0 + 40;
  for (let i = 0; i < 12; i++) rect(-40, oy - 40 + i * 54, W + 80, 55, mix('#14172e', '#34375a', i / 11));
  rect(-40, oy + 570, 690, 200, '#4a4a58'); rect(650, oy + 570, 700, 200, '#6b5a58');
  rect(700, oy + 130, 640, 440, '#8a7f98', { ink: true }); poly([[660, oy + 140], [1000, oy + 10], [1360, oy + 140]], '#6a4a58', { ink: true });
  rect(1060, oy + 290, 140, 280, '#8a5a3a', { ink: true }); circle(1178, oy + 440, 7, '#f2c94c', { ink: true });
  rect(760, oy + 210, 160, 120, '#ffe2a0', { r: 4, ink: true }); rect(836, oy + 210, 8, 120, '#ffffff');
  tree(1250, oy + 590, 1.0, '#4a7a62');
  for (const x of [486, 558]) flowerPot(x, oy + 592, { depth: 592 });
  for (let i = 0; i < 3; i++) rect(60 + i * 150, oy + 330 + (i % 2) * 40, 120, 240, '#262a48', { ink: true, stroke: '#14172e', lw: 2 });
  rect(606, oy + 230, 44, 350, '#7c7888', { ink: true }); rect(598, oy + 218, 60, 18, '#8c8898', { r: 3, ink: true }); rect(612, oy + 300, 10, 270, '#24272e', { r: 4, ink: true });
  rect(560, oy + 200, 60, 6, '#1d2238'); bulb(560, oy + 236, 360, t0, LAST); mosquitoes(540, oy + 262, 4, 60, t0, LAST);
  scooter(170, oy + 590, 1.1, { depth: 596, color: '#d9413a' });
  const h = castIn(S, 'hD', { idSuffix: 'bs', x: 355, y: 620, scale: 1.75, facing: 'right', expression: 'sad' });
  helmet(409, oy + 560, 1.1, '#ff9fbf', { depth: 4000 });
  const v = castIn(S, 'vD', { idSuffix: 'bs', x: 704, y: 622, scale: 1.4, facing: 'right', expression: 'neutral' });
  rect(-40, oy - 40, W + 80, H + 80, '#10142c', { depth: 5500, opacity: 0.14 });
  cut(S, 700, 470, 1.8);
  hudThink(1, t0, t0 + 1.3);
  expr(v, 'thinking', t0 + 0.5); A(v, 'tremble', { duration: 1.2 }, t0 + 1.0); expr(v, 'angry', t0 + 1.2);
  // The thought swells until it is the whole frame
  const z = CAM.z, bx = CAM.x, by = CAM.y, P = (px, py) => [bx + (px - 640) / z, by + (py - 360) / z];
  for (const [px, py, r, a] of [[690, 280, 10, 0.6], [730, 240, 16, 0.9]]) { const [x, y] = P(px, py); circle(x, y, r / z, '#ffffff', { ink: true, depth: 60000, when: [[t0 + a, t0 + 3]] }); }
  for (let n = 0; n < 10; n++) { const R = 50 + n * n * 11, when = [[t0 + 1.3 + n * 0.09, n === 9 ? t0 + 3 : t0 + 1.39 + n * 0.09]], [x, y] = P(820 - n * 18, 180 + n * 18); circle(x, y, (R + 4) / z, INK, { depth: 60000, when }); for (let q = 0; q < 10; q++) circle(x + (Math.cos(q * 0.628) * R * 0.8) / z, y + (Math.sin(q * 0.628) * R * 0.8) / z, (R * 0.34) / z, '#ffffff', { ink: true, depth: 60000, when }); circle(x, y, R / z, '#ffffff', { depth: 60001, when }); }
  sfx('s_tense', 1.3, 0.5);
  hold(2.3);

  // Inside her head: what it could have been, and what it was
  const B = newSet('split10'), o2 = B.oy, s0 = T, dur = 5.6, end = s0 + dur;
  for (let i = 0; i < 14; i++) rect(0, o2 + i * 32, 640, 33, mix('#e8708a', '#ffc46b', i / 13));
  for (const [r, op] of [[140, 0.25], [100, 0.4]]) circle(440, o2 + 380, r, '#fff0a8', { opacity: op }); circle(440, o2 + 380, 70, '#ffe27a');
  for (let i = 0; i < 10; i++) rect(i * 64, o2 + 400 - (i % 3) * 9, 64, 60 + (i % 3) * 9, '#b87a72', { ink: true, stroke: '#7a4a52', lw: 1.2 });
  rect(0, o2 + 448, 640, 280, '#93a352'); for (let i = 0; i < 24; i++) ellipse(30 + rnd(i) * 580, o2 + 470 + rnd(i + 40) * 220, 22, 4, '#a3b160');
  for (let i = 0; i < 46; i++) { const kx = 30 + rnd(i + 11) * 580, ky = o2 + 170 + rnd(i + 101) * 190; for (const k of [0, 1]) miniKite(kx, ky + k * 7, 0.5 + rnd(i) * 0.8, '#5a2f4a', { when: cycle(s0, end, 0.3, 2, (k + i) % 2) }); }
  const a1 = castIn(B, 'hD', { idSuffix: 'sp', x: 250, y: 640, scale: 1.5, facing: 'right' }), a2 = castIn(B, 'vD', { idSuffix: 'sp', x: 390, y: 640, scale: 1.2, facing: 'left' });
  for (const c of [a1, a2]) { A(c, 'sit', { duration: 12 }, s0); A(c, 'turn', { facing: 'away' }, s0); }
  for (let i = 0; i < 26; i++) for (let k = 0; k < 10; k++) { const x = 20 + ((rnd(i) * 640 + k * 22) % 600), y = o2 + ((rnd(i + 70) * 700 + k * 70) % 700), q = k * 0.6 + i; poly([[x + Math.cos(q) * 13, y + Math.sin(q) * 13], [x + Math.cos(q + 1.6) * 7, y + Math.sin(q + 1.6) * 7], [x - Math.cos(q) * 13, y - Math.sin(q) * 13], [x + Math.cos(q - 1.6) * 7, y + Math.sin(q - 1.6) * 7]], '#ff8fb1', { ink: true, stroke: '#d9607f', lw: 1, depth: 4000, when: cycle(s0, end, 0.1, 10, k) }); }
  heart(320, o2 + 400, 24, '#ff6b8a', { depth: 4001, when: cycle(s0, end, 0.6, 2, 0) }); heart(320, o2 + 400, 29, '#ff6b8a', { depth: 4001, when: cycle(s0, end, 0.6, 2, 1) });
  // Right: the lane
  rect(640, o2, 640, H, '#23263f'); rect(640, o2 + 300, 640, 290, '#5c5a6a', { ink: true }); rect(640, o2 + 580, 640, 140, '#40404e');
  for (const [x, y, a, b] of [[720, 420, 40, 60], [1220, 360, 40, 50]]) ellipse(x, o2 + y, a, b, '#504e5e', {});
  rect(800, o2 + 280, 200, 305, '#6a6884', { ink: true }); for (let i = 0; i < 9; i++) rect(806 + i * 23, o2 + 300, 8, 280, '#24272e', { r: 4, ink: true, stroke: INK, lw: 1.6 }); for (const y of [320, 430, 560]) rect(800, o2 + y, 200, 10, '#16181d', { ink: true });
  for (const x of [756, 1040]) flowerPot(x, o2 + 600);
  bulb(900, o2 + 215, 360, s0, end); mosquitoes(900, o2 + 240, 7, 110, s0, end); mosquitoes(1080, o2 + 420, 4, 80, s0, end);
  for (const k of [0, 1]) bigMosquito(740, o2 + 250 + k * 8, 0.9, k, { depth: 4000, when: cycle(s0, end, 0.12, 2, k) });
  const vv = castIn(B, 'vD', { idSuffix: 'spA', x: 1110, y: 840, scale: 3.0, facing: 'left', expression: 'angry' });
  A(vv, 'tremble', { duration: dur }, s0 + 1.8);
  for (const [k, s] of [[0, 1.25], [1, 1.5]]) anger(1172, o2 + 508, s, { depth: 4500, when: cycle(s0 + 1.8, end, 0.2, 2, k) });
  rect(634, o2, 12, H, '#ffffff', { depth: 5000 });
  thoughtFrame(o2, [[s0, end]]);
  cut(B);
  fadeK('#ffffff', 1, 0, s0, 0.3, 99000);
  const jt = [cycle(s0 + 1.6, end, 0.07, 2, 0), cycle(s0 + 1.6, end, 0.07, 2, 1)];
  popK('ở ĐÂY nè!', 320, 120, 44, '#ffffff', [[s0 + 0.5, s0 + 1.6]], { outline: '#8a2f4a', olw: 10 });
  [-4, 4].forEach((d, k) => { popK('NÃY GIỜ ĐẸP VẬY', 345 + d, 118, 48, '#ffe14d', jt[k], { outline: '#a01830', olw: 13 }); popK('MÀ KHÔNG NÓI!!!', 345 - d, 180, 55, '#ffe14d', jt[k], { outline: '#a01830', olw: 14 }); });
  popK('còn đây là…', 1000, 110, 36, '#b8bcd8', [[s0 + 2.4, end]], { outline: '#14172e', olw: 8 });
  shake(s0 + 1.6, 8);
  sfx('s_dream', 0.2, 0.5); sfx('s_boss', 1.6, 0.4); sfx('s_drum', 1.6, 0.8);
  // Romantic phrase (cut from m_love) under the whole thought, gone when she snaps back
  cue('m_flash', s0, 0.6);
  hold(dur);

  // Arms folded, cheeks out
  inSet(S); cut(S, 720, 480, 2.1);
  const p0 = T;
  expr(v, 'angry', p0 - 0.1); A(v, 'crossArms', { duration: 14 }, p0 - 0.2);
  const CH = { x: 704, y: oy + 622 };
  const cheeks = (a, b) => { for (const [k, r] of [[0, 1], [1, 1.12]]) { const when = cycle(a, b, 0.5, 2, k); ellipse(CH.x - 6, CH.y - 118, 14 * r, 13 * r, '#fde4d4', { ink: true, stroke: '#d9a394', lw: 1.4, depth: 4000, when }); ellipse(CH.x - 6, CH.y - 116, 10 * r, 8 * r, '#f7a8a0', { opacity: 0.8, depth: 4001, when }); }
  // Forearms folded across the chest
  for (const [a, b, k] of [[-24, 18, 0], [24, -18, 1]]) { const y0 = CH.y - 58, y1 = CH.y - 76, d = { depth: 4000 + k, when: [[p0, AEND]] }; line(CH.x + a, y0, CH.x + b, y1, 17, INK, d); line(CH.x + a, y0, CH.x + b, y1, 13, '#ffd9e4', d); circle(CH.x + b, y1, 9, '#fde4d4', { ink: true, ...d }); } };
  const AEND = p0 + 10.5;
  cheeks(p0, AEND);
  for (const [k, s] of [[0, 0.5], [1, 0.6]]) anger(CH.x - 18, CH.y - 168, s, { depth: 4100, when: cycle(p0, AEND, 0.25, 2, k) });
  for (const n of [0, 1, 2]) for (const d of [-1, 1]) puff(CH.x + 12 + d * (50 + n * 14), CH.y - 170 - n * 10, 0.5 + n * 0.16, { depth: 4100, when: cycle(p0 + 0.2, AEND, 0.2, 5, n) });
  say(v, 'Tức. Không trả lời.', 2.2, { at: p0 + 0.2 });
  sfx('s_ff', 0.2, 0.2);
  hold(2.8);
  // Pull back: both sides of one wall
  cut(S, 560, 420, 1.3);
  const w0 = T;
  musicBed('m_tired', 0.12);
  hudThink(1, w0, w0 + 7.4);
  springIn(w0 + 0.8, w0 + 7.4, (k, when) => { screenK(230 - 150 * k, 150 - 62 * k, 300 * k, 124 * k, '#ffffff', when, { r: 18 * k, ink: true, depth: 79990 }); popK('địa điểm tỏ tình', 230, 150 - 30 * k, 27 * k, '#3b3b48', when, { olw: 0.1 }); popK('−100 điểm', 230, 150 + 22 * k, 46 * k, '#e0302a', when, { olw: 0.1 }); });
  sfx('s_fail', 0.8, 0.4);
  A(h, 'shakeHead', { duration: 1.4 }, w0 + 1.0); expr(h, 'thinking', w0 + 3.6); expr(h, 'sad', w0 + 5.2);
  popK('?', 335, 290, 60, '#ffffff', [[w0 + 3.6, w0 + 5.2]], { outline: '#14172e', olw: 10 });
  const nEnd = narrateK(['"Hoàng bị trừ điểm vì chọn sai chỗ tỏ tình.', 'Dù chỗ đẹp nhất là do chính Hoàng chọn."'], w0 + 0.4, [3.1, 3.2]);
  fadeK('#000000', 0, 1, w0 + 6.9, 0.5, 99000);
  hold(Math.max(7.4, nEnd - w0 + 0.6));
}

// ======================= Hồi 4 — Để Vân suy nghĩ =======================
const SHOW = (c, at = T) => A(c, 'appear', { duration: 0.02 }, at);
const HIDE = (c, at = T) => A(c, 'disappear', { duration: 0.02 }, at);

// Cảnh 11 — Vòng lặp (2:45–3:05)
mark('c11');
{
  const G4 = newSet('gateLoop'), gy = G4.oy, g0 = T, GEND = T + 60;
  for (let i = 0; i < 12; i++) rect(-40, gy - 40 + i * 54, W + 80, 55, mix('#14172e', '#34375a', i / 11));
  for (const [x, w, hh] of [[-40, 250, 300], [230, 220, 240]]) { rect(x, gy + 570 - hh, w, hh, '#262a48', { ink: true, stroke: '#14172e', lw: 2 }); rect(x + 60, gy + 600 - hh, 34, 34, '#8a7a4a'); }
  rect(650, gy + 70, 680, 400, '#5a5570', { ink: true });
  rect(560, gy + 300, 250, 290, '#6b6878', { ink: true }); rect(1010, gy + 300, 320, 290, '#6b6878', { ink: true });
  for (const [x, y, a, b] of [[610, 390, 36, 54], [1100, 370, 56, 46]]) ellipse(x, gy + y, a, b, '#5c5a6a', {});
  rect(800, gy + 300, 210, 290, '#6a6884'); rect(860, gy + 350, 90, 220, '#3a2a2a', { ink: true });
  rect(-40, gy + 586, W + 80, 180, '#4a4a58'); rect(-40, gy + 580, W + 80, 10, '#32323e');
  for (const x of [774, 1006]) { rect(x, gy + 260, 30, 330, '#7c7888', { ink: true }); rect(x - 5, gy + 250, 40, 16, '#8c8898', { r: 3, ink: true }); }
  for (const x of [744, 1062]) flowerPot(x, gy + 606);
  rect(902, gy + 190, 70, 6, '#1d2238'); bulb(905, gy + 236, 400, g0, GEND); mosquitoes(905, gy + 262, 4, 70, g0, GEND);
  const leaf = (x, w, when) => { for (const y of [320, 440, 560]) rect(x, gy + y, w, 12, '#16181d', { ink: true, depth: 596, when }); const n = Math.max(2, Math.round(w / 18)); for (let i = 0; i <= n; i++) rect(x + (i * (w - 8)) / n, gy + 310, 8, 270, '#24272e', { r: 4, ink: true, stroke: INK, lw: 1.6, depth: 596.5, when }); };
  const gate = (w, when) => { leaf(804, w, when); leaf(1006 - w, w, when); };
  // One visit: he asks (heart + ?), she answers, the gate shuts, the counter jumps
  const visit = (i, n, d) => {
    const a = T, k = d / 3.6, shut = a + 2.5 * k;
    const h = castIn(G4, `hM${i}`, { idSuffix: `g${n}`, x: 520, y: 628, scale: 1.7, facing: 'right', expression: 'happy', visible: false });
    const v = castIn(G4, `vM${i}`, { idSuffix: `g${n}`, x: 730, y: 630, scale: 1.36, facing: 'left', expression: 'neutral', visible: false });
    SHOW(h, a - 0.01); SHOW(v, a - 0.01); HIDE(h, a + d + 0.05);
    cut(G4, 720, 430, 1.3);
    springIn(a + 0.25 * k, a + 1.2 * k, (q, when) => {
      ellipse(560, gy + 380, 86 * q, 50 * q, '#ffffff', { ink: true, depth: 60000, when }); poly([[530, gy + 380 + 40 * q], [556, gy + 380 + 46 * q], [530, gy + 380 + 72 * q]], '#ffffff', { depth: 60001, when });
      heart(532, gy + 380, 24 * q, '#e0504a', { depth: 60002, when }); text(592, gy + 382, '?', 62 * q, '#3b3b48', { depth: 60002, when });
    });
    A(h, 'gesture', { duration: 0.9 * k }, a + 0.2 * k);
    if (n === 2) say(v, 'Để Vân suy nghĩ.', 1.1, { at: a + 1.2 * k });
    else { A(v, 'say', { text: 'Để Vân suy nghĩ.', duration: 1.1 * k }, a + 1.1 * k); }
    cue('a02', a + 1.1 * k, n === 2 ? 1 : 0.8);
    A(v, 'walk', { to: { x: 905, y: gy + 594 }, duration: 0.5 * k }, a + 1.9 * k); HIDE(v, shut - 0.06 * k);
    gate(26, [[a, shut]]); gate(64, [[shut, shut + 0.08]]); gate(101, [[shut + 0.08, a + d + 0.05]]);
    expr(h, 'sad', shut); cue('s_drum', shut + 0.08, 0.7);
    if (n > 2) hudThink(n - 1, a, shut + 0.15);
    else hudThink(1, a, shut + 0.15);
    hudThink(n, shut + 0.15, a + d + 0.04, true);
    hold(d);
  };
  // Eatery and café, then the phone
  const E = newSet('eatery'), ey = E.oy;
  rect(0, ey, W, H, '#fbe6c8'); rect(0, ey + 470, W, 250, '#c9906a'); rect(0, ey + 456, W, 14, '#a8714e');
  for (let i = 0; i < 5; i++) { rect(120 + i * 230, ey + 70, 130, 90, '#ffffff', { r: 6, ink: true }); ellipse(185 + i * 230, ey + 122, 36, 16, ['#f2c94c', '#e0645a', '#8fcf8a', '#f2994a', '#c98b5a'][i], { ink: true }); }
  for (const x of [320, 960]) { circle(x, ey + 230, 34, '#e0504a', { ink: true }); rect(x - 20, ey + 192, 40, 8, '#f2c94c', { ink: true }); rect(x - 20, ey + 260, 40, 8, '#f2c94c', { ink: true }); rect(x - 2, ey, 4, 192, '#6b4a3a'); }
  cafeChair(470, ey + 640, 1.3, 1, 550); cafeChair(810, ey + 640, 1.3, -1, 550); cafeTable(640, ey + 640, 1.2, 660);
  for (const x of [570, 710]) { poly([[x - 36, ey + 462], [x + 36, ey + 462], [x + 22, ey + 490], [x - 22, ey + 490]], '#ffffff', { ink: true, depth: 662 }); ellipse(x, ey + 462, 36, 9, '#f2c94c', { ink: true, depth: 663 }); for (const k of [0, 1, 2]) for (const q of [0, 1]) circle(x - 14 + k * 14, ey + 436 - q * 14, 5, '#ffffff', { opacity: 0.7, depth: 664, when: cycle(T, T + 30, 0.25, 2, (k + q) % 2) }); }
  const eh = castIn(E, 'hM0', { idSuffix: 'e', x: 470, y: 560, scale: 1.6, facing: 'right', expression: 'happy' }), ev = castIn(E, 'vM0', { idSuffix: 'e', x: 810, y: 560, scale: 1.3, facing: 'left', expression: 'happy' });
  const C = newSet('cafeLoop'), cy = C.oy;
  cafeRoom(C); cafeChair(470, cy + 640, 1.3, 1, 550); cafeChair(810, cy + 640, 1.3, -1, 550); cafeTable(640, cy + 640, 1.25, 660, { cups: true });
  const pairs = [[eh, ev]];
  for (const i of [1, 2]) pairs.push([castIn(C, `hM${i}`, { idSuffix: 'c', x: 470, y: 560, scale: 1.6, facing: 'right', expression: 'happy', visible: i === 1 }), castIn(C, `vM${i}`, { idSuffix: 'c', x: 810, y: 560, scale: 1.3, facing: 'left', expression: 'happy', visible: i === 1 })]);
  for (const p of pairs) for (const c of p) A(c, 'sit', { duration: 60 }, T);
  const date = (S, p, d) => {
    cut(S, 640, 430, 1.35); inSet(S);
    A(p[1], 'gesture', { duration: d * 0.6 }, T + 0.1); A(p[0], 'nod', { duration: d * 0.7 }, T + 0.2); A(p[0], 'cheer', { duration: 0.5 }, T + d * 0.6);
    heart(640, S.oy + 330, 18, '#f2a0b8', { depth: 4000, when: [[T + d * 0.45, T + d]] }); heart(672, S.oy + 300, 12, '#f2a0b8', { depth: 4000, when: [[T + d * 0.6, T + d]] });
    hold(d);
  };
  // Wordless message bubbles, back and forth
  const chat = (d, n) => {
    const a = T;
    const c = card((x, y) => {
      rect(x, y, W, H, '#fdeef3');
      rect(x + 410, y + 24, 460, 672, '#2b2d33', { r: 46, ink: true }); rect(x + 426, y + 42, 428, 636, '#f4f7fb', { r: 32 }); rect(x + 426, y + 42, 428, 74, '#ffd3e2', { r: 32 });
      circle(x + 480, y + 80, 24, '#ffffff', { ink: true }); heart(x + 480, y + 81, 12, '#f2a0b8');
      for (let i = 0; i < n; i++) {
        const left = i % 2, w = [250, 190, 280, 150, 230, 200, 260][i % 7], by = y + 136 + i * (530 / n), hh = 530 / n - 14;
        springIn(a + (i * d * 0.85) / n, 9999, (k, when) => { const bx = left ? x + 446 : x + 834 - w * k; rect(bx, by, w * k, hh * k, left ? '#ffd3e2' : '#cfe3fb', { r: 18 * k, ink: true, when }); if (k > 0.9) { rect(bx + 20, by + hh * 0.3, (w - 40) * k, 8, '#8a94a8', { r: 4, when }); rect(bx + 20, by + hh * 0.58, (w - 90) * k, 8, '#8a94a8', { r: 4, when }); } });
      }
    });
    for (let i = 0; i < n; i++) cue('s_bubble', a + (i * d * 0.85) / n, 0.4);
    cam(c.x, c.y, 1);
    hold(d);
  };
  musicBed('m_main', 0.18);
  date(E, pairs[0], 3.4);
  chat(2.8, 6); visit(0, 2, 5.4);
  date(C, pairs[1], 3.0);
  HIDE(pairs[1][0]); HIDE(pairs[1][1]); SHOW(pairs[2][0]); SHOW(pairs[2][1]);
  chat(2.4, 6); visit(1, 3, 4.8);
  date(C, pairs[2], 3.0); chat(2.4, 7); visit(2, 4, 5.0);
}

// Cảnh 12 — Ban công (3:05–3:30)
mark('c12');
{
  const S = newSet('balcony'), oy = S.oy, t0 = T;
  for (let i = 0; i < 16; i++) rect(-40, oy - 40 + i * 42, W + 80, 43, mix('#131735', '#4a4a80', i / 15));
  for (let i = 0; i < 46; i++) circle(rnd(i) * 1280, oy + 10 + rnd(i + 60) * 330, 1.4 + (i % 3) * 0.7, '#fff4c2', i % 3 ? {} : { when: cycle(t0, t0 + 60, 0.8, 2, i % 2) });
  // City
  for (let i = 0; i < 15; i++) { const hh = 110 + rnd(i + 5) * 170, x = -20 + i * 88; rect(x, oy + 540 - hh, 84, hh + 60, i % 2 ? '#262b55' : '#20244a', { ink: true, stroke: '#171a38', lw: 2 }); for (let r = 0; r < Math.floor(hh / 34); r++) for (const c of [14, 46]) if (rnd(i * 9 + r * 3 + c) > 0.45) rect(x + c, oy + 556 - hh + r * 34, 20, 16, rnd(i + r + c) > 0.5 ? '#ffe2a0' : '#8a86b0'); }
  // Narrow balcony (about 1 x 5 m) seen from the room: the rail is right behind the chair
  rect(330, oy + 596, 620, 76, '#8a7f8c', {}); rect(330, oy + 590, 620, 10, '#6b6272');
  for (let i = 1; i < 7; i++) rect(330 + i * 88, oy + 600, 2, 70, '#7a6f7e');
  rect(330, oy + 400, 620, 14, '#3a3a4c', { ink: true }); for (let i = 0; i < 14; i++) rect(340 + i * 46, oy + 414, 7, 180, '#3a3a4c', { ink: true, stroke: INK, lw: 1.4 });
  // Side walls, ceiling and the room floor frame it; he comes out from behind the left one
  for (const [x, w, ix] of [[-40, 370, 330], [950, 370, 920]]) { rect(ix, oy - 40, 30, 712, '#8f8290', { ink: true, depth: 5000 }); rect(x, oy - 40, w, 800, '#b8a8b0', { ink: true, depth: 5001 }); }
  rect(-40, oy + 668, W + 80, 92, '#a5795a', { depth: 5002 }); rect(330, oy + 664, 620, 12, '#6b5a6a', { ink: true, depth: 5003 });
  rect(330, oy - 40, 620, 60, '#a89aa4', { ink: true, depth: 5002 });
  const plasticChair = (x, y, s, o) => {
    const c = '#e0504a', d = '#b83a36';
    poly([[x - 46 * s, y - 120 * s], [x - 30 * s, y - 124 * s], [x - 22 * s, y - 52 * s], [x - 40 * s, y - 52 * s]], c, { ink: true, ...o });
    for (const [a, b] of [[-38, -46], [38, 44], [-22, -18], [24, 20]]) poly([[x + a * s - 5 * s, y - 50 * s], [x + a * s + 5 * s, y - 50 * s], [x + b * s + 4 * s, y], [x + b * s - 4 * s, y]], Math.abs(a) > 30 ? c : d, { ink: true, ...o });
    rect(x - 48 * s, y - 60 * s, 96 * s, 14 * s, c, { r: 5 * s, ink: true, ...o });
  };
  const X = 640, Y = 620, SIT = t0 + 3.4;
  const h = castIn(S, 'hHome', { x: 250, y: Y + 6, scale: 1.9, facing: 'right', expression: 'sad' });
  A(h, 'walk', { to: X, duration: 2.4 }, t0 + 0.3);
  // The chair rides in front of him, then goes down and he sits
  for (let n = 0; n < 24; n++) { const x = 250 + ((X - 250) * (n + 0.5)) / 24; plasticChair(x + 30, oy + Y + 14 - (n % 4 < 2 ? 6 : 0), 1.0, { depth: Y + 20, when: [[t0 + 0.3 + n * 0.1, t0 + 0.4 + n * 0.1]] }); }
  plasticChair(X, oy + Y + 30, 1.25, { depth: Y - 5, when: [[t0 + 2.7, 9999]] });
  cue('s_pop', t0 + 2.7, 0.5);
  A(h, 'move', { to: { y: oy + Y - 34 }, duration: 0.25, easing: 'easeIn' }, t0 + 3.1); A(h, 'sit', { duration: 90 }, SIT);
  A(h, 'turn', { facing: 'right' }, SIT);
  // Moon: crescent to full and back, one phase per night
  const MX = 800, MY = oy + 190, R = 74;
  const moon = (f, side, when) => {
    const pts = [];
    for (let i = 0; i <= 16; i++) { const a = -Math.PI / 2 + (Math.PI * i) / 16; pts.push([MX + side * Math.cos(a) * R, MY + Math.sin(a) * R]); }
    for (let i = 16; i >= 0; i--) { const a = -Math.PI / 2 + (Math.PI * i) / 16; pts.push([MX + side * Math.cos(a) * R * (1 - 2 * f), MY + Math.sin(a) * R]); }
    circle(MX, MY, R + 30, '#fff4c2', { opacity: 0.06 + f * 0.12, when }); circle(MX, MY, R, '#1d2248', { opacity: 0.7, when });
    poly(pts, '#fff2bf', { when });
    if (f > 0.6) for (const [dx, dy, r] of [[-24, -18, 12], [18, 22, 16], [26, -26, 8]]) circle(MX + dx, MY + dy, r, '#f0dc9a', { when });
  };
  const PH = [[0.12, 1], [0.35, 1], [0.6, 1], [0.85, 1], [1, 1], [0.85, -1], [0.6, -1], [0.35, -1], [0.12, -1]], P0 = t0 + 4.0, PD = 0.55, PEND = P0 + PH.length * PD;
  PH.forEach(([f, side], i) => moon(f, side, [[i ? P0 + i * PD : 0, i === PH.length - 1 ? 9999 : P0 + (i + 1) * PD]]));
  for (let i = 1; i < PH.length; i++) { rect(-40, oy - 40, W + 80, H + 80, '#0c0f28', { depth: 5600, opacity: 0.45, when: [[P0 + i * PD - 0.06, P0 + i * PD + 0.04]] }); cue('s_tick', P0 + i * PD, 0.3); }
  rect(-40, oy - 40, W + 80, H + 80, '#131735', { depth: 5500, opacity: 0.12 });
  cut(S);
  fadeK('#000000', 1, 0, t0, 0.5, 99000);
  musicBed('m_guitar', 0.2);
  hold(4.0);
  cut(S, 640, 390, 1.15);
  hold(PH.length * PD);
  // Question marks circling, three thoughts in turn
  cut(S, 700, 420, 1.45);
  const q0 = T, QD = 8.9;
  expr(h, 'thinking', q0);
  const N = Math.round(QD / 0.12);
  for (let n = 0; n < N; n++) for (let i = 0; i < 6; i++) { const a = i * 1.047 + n * 0.16, x = X + 8 + Math.cos(a) * (130 + (i % 2) * 20), y = oy + 345 + Math.sin(a) * 36; text(x, y, '?', 40 + (i % 3) * 8, ['#ffe14d', '#8fd0f0', '#ffb3c7'][i % 3], { depth: Math.sin(a) > 0 ? 4000 : 500, when: [[q0 + n * 0.12, q0 + (n + 1) * 0.12]], outline: '#131735', olw: 6 }); }
  [['Không đồng ý…', 'mà vẫn đi chơi?'], ['Vẫn hỏi han,', 'vẫn quan tâm?'], ['Ý đồ là gì???']].forEach((ls, i) => {
    const a = q0 + 0.2 + i * 3.1, b = i === 2 ? q0 + QD : a + 3.05;
    springIn(a, b, (k, when) => {
      const big = ls.length === 1, w = 330 * k, hh = (big ? 90 : 124) * k;
      screenK(980 - w / 2, 190 - hh / 2, w, hh, '#ffffff', when, { r: 30 * k, ink: true, depth: 79990 });
      ls.forEach((l, j) => popK(l, 980, 190 + (big ? 0 : (j - 0.5) * 46 * k), (big ? 44 : 36) * k, big ? '#e0302a' : '#3b3b48', when, { olw: 0.1 }));
    });
    for (const [px, py, r] of [[800, 262, 12], [776, 288, 8]]) { const z = CAM.z; circle(CAM.x + (px - 640) / z, CAM.y + (py - 360) / z, r / z, '#ffffff', { ink: true, depth: 79990, when: [[a, b]] }); }
    cue(`h${['08', '09', '10'][i]}`, a + 0.1);
  });
  expr(h, 'scared', q0 + 6.4); A(h, 'coverEars', { duration: 2.2 }, q0 + 6.4);
  hold(QD);
  // The debug diagram
  const d0 = T;
  const c = card((x, y) => {
    rect(x, y, W, H, '#8a6a4e'); for (let i = 0; i < 9; i++) rect(x, y + i * 84, W, 3, '#7a5c42');
    poly([[x + 96, y + 60], [x + 1190, y + 36], [x + 1204, y + 660], [x + 110, y + 684]], '#6b4f38', { opacity: 0.5 });
    poly([[x + 84, y + 46], [x + 1180, y + 24], [x + 1194, y + 646], [x + 98, y + 668]], '#fffdf3', { ink: true });
    for (let i = 0; i < 13; i++) poly([[x + 90, y + 100 + i * 44], [x + 1186, y + 78 + i * 44], [x + 1186, y + 80 + i * 44], [x + 90, y + 102 + i * 44]], '#cfe0ee');
    const box = (bx, by, w, label, ok, t) => springIn(t, 9999, (k, when) => {
      rect(x + bx - (w / 2) * k, y + by - 50 * k, w * k, 100 * k, ok === null ? '#fff3a8' : ok ? '#e2f7e6' : '#ffe0dc', { r: 18 * k, ink: true, stroke: '#3f4f6f', lw: 3, when });
      text(x + bx - (ok === null ? 0 : 30 * k), y + by + 2, label, (ok === null ? 60 : 36) * k, '#2f3b52', { when });
      const ix = x + bx + w / 2 - 46;
      if (ok === true && k === 1) check(ix, y + by, 0.72, { when });
      if (ok === false && k === 1) { rect(ix - 25, y + by - 25, 50, 50, '#e0302a', { r: 10, ink: true, when }); for (const d of [45, -45]) { const s = d > 0 ? -1 : 1; bar(ix + s * 14, y + by + 14, 40, 8, d, '#ffffff', { when }); } }
    });
    const arrow = (ax, ay, bx, by, t) => { stroke(x + ax, y + ay, x + bx, y + by, 5, '#3f4f6f', t, 9999); const q = Math.atan2(by - ay, bx - ax), p = (r, o) => [x + bx + Math.cos(q + o) * r, y + by + Math.sin(q + o) * r]; poly([p(16, 0), p(16, 2.4), p(16, -2.4)], '#3f4f6f', { when: [[t + 0.16, 9999]] }); };
    box(290, 180, 250, 'đi chơi', true, d0 + 0.3); arrow(425, 180, 490, 180, d0 + 0.8);
    box(640, 180, 260, 'nhắn tin', true, d0 + 1.0); arrow(780, 180, 845, 180, d0 + 1.5);
    box(1000, 180, 270, 'quan tâm', true, d0 + 1.7); arrow(1000, 245, 900, 365, d0 + 2.2);
    box(800, 430, 380, 'làm người yêu', false, d0 + 2.5); arrow(600, 430, 500, 430, d0 + 3.2);
    box(380, 430, 190, '???', null, d0 + 3.4);
    // Pencil, moving to each box as it is drawn
    [[300, 250, 0, 0.9], [650, 250, 0.9, 1.6], [1010, 250, 1.6, 2.4], [820, 500, 2.4, 3.3], [400, 500, 3.3, 999]].forEach(([px, py, a, b]) => { const when = [[d0 + a, d0 + b]]; bar(x + px, y + py, 190, 22, 38, '#f2b84a', { ink: true, when }); bar(x + px + 117, y + py - 150, 26, 22, 38, '#f28fb1', { ink: true, when }); poly([[x + px - 10, y + py - 8], [x + px + 10, y + py + 8], [x + px - 16, y + py + 22]], '#f6d9b0', { ink: true, when }); });
  });
  cam(c.x, c.y, 1);
  for (const a of [0.3, 1.0, 1.7]) cue('s_pop', d0 + a, 0.4); cue('s_fail', d0 + 2.6, 0.4);
  narrateK(['"Con bug khó nhất đời lập trình viên:'], d0 + 1.6, [2.9]);
  hold(4.6);
  inSet(S); cut(S, 640, 390, 1.15);
  const z0 = T;
  expr(h, 'sad', z0 - 0.1);
  const zEnd = narrateK(['mọi thứ đều chạy, chỉ có kết quả là không pass."'], z0 + 0.1, [3.6]);
  fadeK('#000000', 0, 1, z0 + 3.7, 0.5, 99000);
  hold(Math.max(4.2, zEnd - z0 + 0.4));
}

// Cảnh 13 — Bước ngoặt (3:30–3:45)
mark('c13');
{
  const S = newSet('living'), oy = S.oy, t0 = T, SHUT = t0 + 6.6;
  rect(0, oy, W, H, '#f4ecdc'); rect(0, oy + 560, W, 160, '#dcc3a0'); rect(0, oy + 548, W, 12, '#cbb08a');
  for (let i = 0; i < 9; i++) rect(i * 150 - 30, oy + 560, 2, 160, '#cfb48e');
  rect(150, oy + 120, 180, 130, '#ffffff', { r: 4, ink: true }); heart(240, oy + 186, 28, '#f2a0b8');
  rect(480, oy + 100, 230, 170, '#cfe9f7', { r: 6, ink: true }); cloud(560, oy + 170, 0.7, '#ffffff'); rect(592, oy + 100, 8, 170, '#ffffff');
  woodSofa(60, 500, oy + 436, oy + 560, '#e0a05a', 566);
  // Front door: open on the bright lane, then shut
  rect(930, oy + 150, 220, 410, '#8a5a36', { ink: true }); rect(948, oy + 168, 184, 392, '#dff2ff'); rect(948, oy + 470, 184, 90, '#c9bfae'); tree(1060, oy + 480, 0.9, '#79bf6a');
  const open = [[0, SHUT]], shut = [[SHUT, 9999]];
  poly([[1132, oy + 168], [1220, oy + 130], [1220, oy + 600], [1132, oy + 560]], '#b9814e', { ink: true, when: open });
  rect(948, oy + 168, 184, 392, '#b9814e', { ink: true, depth: 561, when: shut }); rect(968, oy + 192, 144, 150, '#a8713f', { r: 4, ink: true, depth: 561, when: shut }); rect(968, oy + 370, 144, 160, '#a8713f', { r: 4, ink: true, depth: 561, when: shut }); circle(964, oy + 372, 7, '#f2c94c', { ink: true, depth: 561.5, when: shut });
  const h = castIn(S, 'hHome', { idSuffix: 'lv', x: 520, y: 630, scale: 1.8, facing: 'right', expression: 'neutral' });
  const me = castIn(S, 'meH', { idSuffix: 'lv', x: 780, y: 622, scale: 1.65, facing: 'left', expression: 'happy' });
  const bo = castIn(S, 'boH', { idSuffix: 'lv', x: 910, y: 616, scale: 1.75, facing: 'left', expression: 'neutral' });
  const bag = (x, y, c, o) => { rect(x - 26, y - 98, 8, 34, '#4a4f5a', o); rect(x + 18, y - 98, 8, 34, '#4a4f5a', o); rect(x - 28, y - 102, 56, 8, '#4a4f5a', { r: 4, ...o }); rect(x - 36, y - 70, 72, 66, c, { r: 10, ink: true, ...o }); for (const d of [-14, 14]) rect(x + d - 3, y - 66, 6, 58, tint(c, 0.2), o); for (const d of [-22, 22]) circle(x + d, y, 7, '#2b2d33', { ink: true, ...o }); };
  const LEAVE = t0 + 4.4;
  // Suitcases follow their owners out
  [[846, 630, 1010, 600, '#e0645a', LEAVE + 0.2], [980, 626, 1060, 600, '#4f7fb5', LEAVE]].forEach(([x0, y0, x1, y1, c, a]) => {
    bag(x0, oy + y0, c, { depth: 640, when: [[0, a]] });
    for (let n = 0; n < 15; n++) { const f = (n + 0.5) / 15; bag(x0 + (x1 - x0) * f, oy + y0 + (y1 - y0) * f, c, { depth: 640, when: [[a + n * 0.1, a + (n + 1) * 0.1]] }); }
  });
  cut(S);
  fadeK('#000000', 1, 0, t0, 0.5, 99000);
  musicBed('m_main', 0.15);
  A(me, 'wave', { duration: 1.6 }, t0 + 0.8); A(bo, 'nod', { duration: 1.4 }, t0 + 1.6);
  say(me, 'Bố mẹ về Bắc ít hôm nha con.', 2.6, { at: t0 + 0.8 });
  A(h, 'nod', { duration: 1.0 }, t0 + 2.6); A(h, 'wave', { duration: 2.0 }, t0 + 4.2); expr(h, 'happy', t0 + 2.6);
  hold(4.4);
  A(bo, 'turn', { facing: 'right' }); A(bo, 'walk', { to: { x: 1040, y: oy + 580 }, duration: 1.3 }, T + 0.05); HIDE(bo, T + 1.4);
  A(me, 'turn', { facing: 'right' }, T + 0.2); A(me, 'walk', { to: { x: 1020, y: oy + 580 }, duration: 1.6 }, T + 0.25); HIDE(me, T + 1.9);
  hold(2.2);
  // The door shuts; nobody else
  cue('s_drum', SHUT, 0.9); shake(SHUT, 4); musicBed(null);
  hold(0.6);
  expr(h, 'neutral', T); A(h, 'turn', { facing: 'away' }, T);
  cut(S);
  sfx('s_tick', 0.2, 0.3, { loop: true, len: 2.2 });
  hold(2.4);
  // Slowly round, and the glasses catch the light
  cut(S, 530, 470, 1.5);
  const z0 = T;
  actions.push({ do: 'camera', to: { x: 545, y: r2(oy + 460), zoom: 2.4 }, duration: 2.6, easing: 'easeInOut', at: r2(z0) });
  A(h, 'turn', { facing: 'left' }, z0 + 1.1); A(h, 'turn', { facing: 'right' }, z0 + 2.2); expr(h, 'fierce', z0 + 2.2);
  const gx = 520 + 31, gy = oy + 630 - 177;
  for (let k = 0; k < 8; k++) { const dx = -34 + k * 10; poly([[gx + dx, gy - 11], [gx + dx + 9, gy - 11], [gx + dx + 1, gy + 11], [gx + dx - 8, gy + 11]], '#ffffff', { opacity: 0.9, depth: 4000, when: [[z0 + 2.8 + k * 0.05, z0 + 2.85 + k * 0.05]] }); }
  for (const [a, s] of [[3.2, 14], [3.28, 30], [3.36, 24], [3.44, 34], [3.56, 14]]) sparkle(gx + 22, gy - 8, s, '#fff6c2', { ink: true, stroke: INK, lw: 1.2, depth: 4001, when: [[z0 + a, z0 + a + 0.1]] });
  cue('s_ting', z0 + 3.2, 0.9);
  hold(4.4);
}

// Cảnh 14 — Kết (3:45–4:05)
mark('c14');
{
  // His side: the sofa and the big phone
  const S = newSet('chat3'), oy = S.oy, t0 = T;
  rect(-40, oy - 40, W + 80, H + 80, '#f4ecdc'); rect(-40, oy + 610, W + 80, 150, '#dcc3a0'); rect(-40, oy + 598, W + 80, 12, '#cbb08a');
  rect(90, oy + 80, 200, 150, '#cfe9f7', { r: 6, ink: true }); cloud(160, oy + 140, 0.6, '#ffffff'); rect(186, oy + 80, 8, 150, '#ffffff');
  sofa(60, 620, oy + 480, oy + 620, '#e0a05a', 500);
  const h = castIn(S, 'hHome', { idSuffix: 'ch', x: 340, y: 536, scale: 2.0, facing: 'right', expression: 'fierce' });
  // Phone
  const px = 720, py = 24, pw = 470, ph = 672, PH = { depth: 20000 };
  rect(px, oy + py, pw, ph, '#2b2d33', { r: 46, ink: true, ...PH }); rect(px + 16, oy + py + 18, pw - 32, ph - 36, '#f4f7fb', { r: 32, depth: 20001 });
  rect(px + 16, oy + py + 18, pw - 32, 76, '#ffd3e2', { r: 32, depth: 20002 }); rect(px + 16, oy + py + 60, pw - 32, 34, '#ffd3e2', { depth: 20002 });
  circle(px + 70, oy + py + 56, 25, '#ffffff', { ink: true, stroke: INK, lw: 1.4, depth: 20003 }); heart(px + 70, oy + py + 57, 12, '#f2a0b8', { depth: 20004 });
  text(px + 108, oy + py + 56, 'Vân', 27, '#3b3b48', { align: 'left', depth: 20003 });
  const iy = oy + py + ph - 78;
  rect(px + 34, iy, pw - 68, 46, '#ffffff', { r: 23, ink: true, stroke: '#b8c4d6', lw: 1.5, depth: 20003 });
  const bubble = (side, lines, y, t) => {
    const size = 22, lh = 29, bw = Math.max(...lines.map((l) => l.length)) * 11.2 + 40, bh = lines.length * lh + 22, left = side === 'V', bx = left ? px + 34 : px + pw - 34 - bw, by = oy + py + y;
    springIn(t, 9999, (k, when) => {
      const w = bw * k, hh = bh * k, x = left ? bx : bx + bw - w, yy = by + bh - hh;
      rect(x, yy, w, hh, left ? '#ffd3e2' : '#cfe3fb', { r: 20 * k, ink: true, stroke: INK, lw: 1.5, depth: 20005, when });
      if (k > 0.9) lines.forEach((l, i) => text(x + 20 * k, yy + (25 + i * lh) * k, l, size * k, '#2f2f3a', { align: 'left', depth: 20006, when }));
    });
    cue('s_bubble', t, 0.5);
  };
  const type = (msg, t, d, until) => {
    const shown = (i) => (i > 26 ? `…${msg.slice(i - 25, i)}` : msg.slice(0, i));
    for (let i = 1; i <= msg.length; i++) text(px + 54, iy + 24, shown(i), 19, '#2f2f3a', { align: 'left', depth: 20004, when: [[t + ((i - 1) * d) / msg.length, i === msg.length ? until : t + (i * d) / msg.length]] });
    cue('s_typing', t, 0.4, { loop: true, len: d });
  };
  const typing = (a, b, y) => {
    const by = oy + py + y;
    rect(px + 34, by, 104, 48, '#ffd3e2', { r: 24, ink: true, stroke: INK, lw: 1.5, depth: 20005, when: [[a, b]] });
    for (let k = 0; k < 3; k++) { const x = px + 62 + k * 24; circle(x, by + 26, 6.5, '#c98aa0', { depth: 20006, when: [...cycle(a, b, 0.13, 3, (k + 1) % 3), ...cycle(a, b, 0.13, 3, (k + 2) % 3)] }); circle(x, by + 18, 6.5, '#c0607a', { depth: 20006, when: cycle(a, b, 0.13, 3, k) }); }
    text(px + 150, by + 25, 'đang soạn tin…', 17, '#8a6a7a', { align: 'left', depth: 20006, when: cycle(a, b, 0.4, 2, 0) });
    cue('s_tick', a, 0.4, { loop: true, len: b - a });
  };
  // Her side: the bed, a pillow to hide behind, and a thought
  const V = newSet('vanChat'), vy = V.oy;
  vanRoom(V);
  const v = castIn(V, 'van', { idSuffix: 'vc', x: VBED.x, y: VBED.y, scale: 1.55, facing: 'left', expression: 'scared' });
  A(v, 'sit', { duration: 60 }, t0);
  rect(786, vy + 428, 108, 74, '#ffffff', { r: 26, ink: true, depth: 700 }); rect(800, vy + 440, 80, 48, '#ffe3ec', { r: 18, depth: 701 });
  for (const x of [790, 888]) circle(x, vy + 470, 15, '#fde4d4', { ink: true, depth: 702 });
  const tb = [[150, 110, 70], [260, 84, 76], [390, 80, 78], [510, 104, 72], [580, 180, 70], [550, 270, 70], [430, 310, 74], [290, 312, 74], [160, 270, 72], [104, 190, 68], [360, 322, 78]];
  for (const [x, y, r] of tb) circle(x, vy + y, r + 2.5, INK, { depth: 10 });
  for (const [x, y, r] of tb) circle(x, vy + y, r, '#fff8ee', { depth: 11 });
  rect(120, vy + 90, 450, 220, '#fff8ee', { depth: 12 }); rect(200, vy + 250, 330, 112, '#fff8ee', { r: 50, depth: 12 });
  for (const [x, y, r] of [[680, 330, 17], [730, 352, 11]]) circle(x, vy + y, r, '#ffffff', { ink: true, depth: 13 });
  // Dining chairs and table inside the thought
  for (const x of [250, 430]) { rect(x - 44, vy + 120, 88, 130, '#b07a48', { r: 10, ink: true, depth: 14 }); rect(x - 32, vy + 134, 64, 70, '#c99a66', { r: 6, depth: 14 }); }
  const mom = castIn(V, 'meH', { idSuffix: 'vc', x: 250, y: 290, scale: 1.2, facing: 'right', expression: 'fierce', shadow: false, visible: true });
  const dad = castIn(V, 'boH', { idSuffix: 'vc', x: 430, y: 290, scale: 1.25, facing: 'right', expression: 'fierce', shadow: false, visible: true });
  ellipse(340, vy + 296, 220, 28, '#c98f5e', { ink: true, depth: 300 }); rect(324, vy + 312, 32, 50, '#9a6a3e', { ink: true, depth: 299 });
  for (const x of [230, 340, 450]) { ellipse(x, vy + 290, 34, 9, '#ffffff', { ink: true, depth: 301 }); ellipse(x, vy + 286, 20, 6, ['#f2c94c', '#8fcf8a', '#e0645a'][[230, 340, 450].indexOf(x)], { ink: true, stroke: INK, lw: 1.4, depth: 302 }); }

  // a: he asks
  cut(S);
  fadeK('#ffffff', 1, 0, t0, 0.3, 99000);
  A(h, 'sit', { duration: 23 }, t0); A(h, 'tremble', { duration: 1.5 }, t0 + 0.3);
  musicBed('m_main', 0.16);
  type('Cuối tuần qua nhà Hoàng ăn cơm không?', t0 + 0.3, 1.4, t0 + 1.9);
  bubble('H', ['Cuối tuần qua nhà Hoàng', 'ăn cơm không?'], 112, t0 + 1.9);
  expr(h, 'happy', t0 + 1.9); expr(h, 'scared', t0 + 3.2); A(h, 'tremble', { duration: 2.6 }, t0 + 3.2);
  typing(t0 + 2.6, t0 + 5.8, 206);
  for (let i = 0; i < 4; i++) sweat([256, 428, 246, 436][i], oy + [350, 356, 396, 402][i], 1.0, { depth: 4100, when: cycle(t0 + 3.4, t0 + 5.8, 0.2, 3, i % 3) });
  bubble('V', ['Bố mẹ Hoàng có ở nhà', 'không? Vân ngại lắm…'], 206, t0 + 5.8);
  expr(h, 'surprised', t0 + 5.9);
  hold(7.6);
  // b: what she sees
  cut(V, 560, 320, 1.1);
  const b0 = T;
  const blush = (a, b) => { ellipse(VBED.x - 10, vy + 388, 44, 34, '#ff5a5a', { opacity: 0.32, depth: 690, when: [[a, b]] }); for (const dx of [-34, 14]) ellipse(VBED.x + dx, vy + 406, 13, 8, '#ff4a5a', { opacity: 0.6, depth: 691, when: [[a, b]] }); };
  blush(b0, b0 + 3.6);
  A(v, 'tremble', { duration: 3.4 }, b0 + 0.1);
  for (let k = 0; k < 2; k++) sweat(898, vy + 372 + k * 8, 2.0, { depth: 4100, when: cycle(b0 + 0.2, b0 + 3.6, 0.35, 2, k) });
  sfx('s_tense', 0.2, 0.4);
  hold(1.8);
  cut(V, 340, 210, 1.9);
  // The stare
  for (const x of [250, 430]) for (let k = 0; k < 2; k++) for (let i = 0; i < 3; i++) bar(x + 46, vy + 168 + i * 12, 34, 4, 90, '#e0302a', { depth: 310, when: cycle(T, T + 1.8, 0.16, 2, k).filter(() => (i + k) % 2 === 0 || i === 1) });
  hold(1.8);
  // c: he answers fast
  cut(S);
  const c0 = T;
  A(h, 'tremble', { duration: 1.2 }, c0); expr(h, 'fierce', c0);
  type('Không có ai đâu, bố mẹ Hoàng về quê rồi.', c0 + 0.1, 0.9, c0 + 1.1);
  bubble('H', ['Không có ai đâu,', 'bố mẹ Hoàng về quê rồi.'], 304, c0 + 1.1);
  expr(h, 'happy', c0 + 1.3);
  hold(2.2);
  // d: rubbed out
  cut(V, 560, 320, 1.1);
  const e0 = T, ER = e0 + 0.5;
  for (let n = 0; n < 12; n++) { const x = 190 + n * 27, y = 190 + (n % 2 ? 60 : -60), when = [[ER + n * 0.08, ER + (n + 1) * 0.08]]; poly([[x - 34, vy + y - 18], [x + 26, vy + y - 34], [x + 36, vy + y + 8], [x - 24, vy + y + 24]], '#f28fb1', { ink: true, depth: 320, when }); for (let q = 0; q < 4; q++) circle(x - 30 - q * 14, vy + y + 20 + (q % 2) * 12, 5, '#e6d9cc', { depth: 319, when }); }
  HIDE(mom, ER + 0.4); HIDE(dad, ER + 0.85);
  cue('s_pop', ER, 0.5);
  blush(e0, e0 + 0.9);
  expr(v, 'surprised', ER + 0.5); expr(v, 'thinking', ER + 1.3); expr(v, 'happy', ER + 1.9);
  hold(2.8);
  // e: the wait, then the word
  cut(S);
  const f0 = T;
  expr(h, 'scared', f0); A(h, 'tremble', { duration: 2.4 }, f0);
  typing(f0 + 0.1, f0 + 2.4, 398);
  bubble('V', ['Ok.'], 398, f0 + 2.4);
  cue('s_ting', f0 + 2.4, 0.9);
  expr(h, 'surprised', f0 + 2.5);
  hold(3.2);
  // f: up he goes, and the picture stops
  const J = T, TOP = J + 0.42;
  cut(S, 400, 360, 1.25);
  expr(h, 'happy', J);
  A(h, 'hooray', { duration: 20 }, J - 0.1);
  A(h, 'move', { to: { x: 340, y: oy + 552 }, duration: 0.14, easing: 'easeOut' }, J); A(h, 'move', { to: { x: 380, y: oy + 452 }, duration: 0.28, easing: 'easeOut' }, J + 0.14);
  hold(0.5);
  // Freeze: the same room without the phone, rays behind, a photo edge
  const F = newSet('freeze'), fy = F.oy, K0 = T, KE = K0 + 60;
  rect(-40, fy - 40, W + 80, H + 80, '#f4ecdc'); rect(-40, fy + 610, W + 80, 150, '#dcc3a0'); rect(-40, fy + 598, W + 80, 12, '#cbb08a');
  for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; poly([[370, fy + 300], [370 + Math.sin(a) * 1100, fy + 300 - Math.cos(a) * 1100], [370 + Math.sin(a + 0.22) * 1100, fy + 300 - Math.cos(a + 0.22) * 1100]], '#ffe14d', { opacity: 0.35, when: [[K0, KE]] }); }
  sofa(60, 620, fy + 480, fy + 620, '#e0a05a', 370);
  const hf = castIn(F, 'hHome', { idSuffix: 'fz', x: 370, y: 460, scale: 2.0, facing: 'right', expression: 'happy', shadow: false });
  A(hf, 'hooray', { duration: 20 }, K0 - 0.1);
  cut(F, 520, 380, 1.15);
  musicBed(null); cue('s_shutter', K0, 0.8); musicBed('m_love', 0.2);
  fadeK('#ffffff', 1, 0, K0, 0.35, 99000);
  screenK(-20, -20, W + 40, 40, '#ffffff', [[K0, KE]], { depth: 78000 }); screenK(-20, 700, W + 40, 60, '#ffffff', [[K0, KE]], { depth: 78000 }); screenK(-20, -20, 40, H + 40, '#ffffff', [[K0, KE]], { depth: 78000 }); screenK(1260, -20, 60, H + 40, '#ffffff', [[K0, KE]], { depth: 78000 });
  const slamIn = (l, x, y, size, fill, a) => { [2.0, 1.4, 1.1, 0.95].forEach((k, i) => popK(l, x, y, size * k, fill, [[a + i * 0.05, a + (i + 1) * 0.05]], { outline: '#2b2350', olw: 12 })); popK(l, x, y, size, fill, [[a + 0.2, KE]], { outline: '#2b2350', olw: 12 }); };
  screenK(650, 130, 560, 330, '#4a3d8a', [[K0 + 0.7, KE]], { r: 34, ink: true, depth: 79990 });
  slamIn('Còn tiếp…', 930, 200, 62, '#ffffff', K0 + 0.8);
  slamIn('Tập 4:', 930, 290, 56, '#ffd3e2', K0 + 1.6);
  slamIn('ĐÈN XANH', 930, 380, 92, '#7dff9a', K0 + 1.9);
  cue('s_drum', K0 + 1.9, 0.9);
  fadeK('#000000', 0, 1, K0 + 5.2, 0.8, 99500);
  screenK(-20, -20, W + 40, H + 40, '#000000', [[K0 + 6.0, KE]], { depth: 99500 });
  hold(6.2);
}

writeFilm(EPISODE, { title: 'Tập 3: Để Vân suy nghĩ', outScale: 1.5 });

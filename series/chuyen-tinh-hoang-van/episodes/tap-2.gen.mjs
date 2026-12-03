// "Chuyện tình Hoàng & Vân", Tập 2: Buổi hẹn đầu tiên.
// Usage: node series/chuyen-tinh-hoang-van/episodes/tap-2.gen.mjs
import {
  loadAudio, screenRect, W, H, mark, newSet, cafeRoom, cafeChair, cafeTable, castIn, HS, VS, musicBed, sfx, cut, A, springIn, pop,
  heart, narrate, hold, T, rect, circle, text, ellipse, INK, scooter, cycle, expr, poly, cue, card, showCard, keep, thoughtFrame,
  screenK, popK, italianRoom, inSet, clockFace, streetScroll, burst, bar, jitter, subK, sparkle, pottedPlant, pinkSet, say,
  vanRoom, cloud, blobs, tree, bush, phone, BASE, narrateK, actions, r2, CAM, sets, mirrorRoom, MIRROR, writeFilm,
} from '../kit/index.mjs';
import { drop, GREY, SEPIA } from '../kit/assets/effects.mjs';
import { glass, pastaPlate } from '../kit/assets/food-and-kitchen.mjs';
import { hills, hamlet, bandaid, zilla } from '../kit/assets/trips.mjs';

const EPISODE = 'tap-2';
loadAudio(EPISODE, {
  'Lần trước, hai bà mẹ đã làm xong phần việc của mình.': 'n01',
  'Lần này… đến lượt hai đứa tự lo.': 'n02',
  'Tháng Ba ở Sài Gòn nóng như lò.': 'n03',
  'Hoàng tới sớm 10 phút, và nhìn ra cửa chắc cũng… 40 lần.': 'n04',
  'Hôm đó Hoàng rút ra một bài học:': 'n05',
  'tuyệt đối đừng đánh giá Vân qua chiều cao.': 'n06',
  'Hẹn 4 giờ. Về lúc hơn 8 giờ.': 'n07',
  'Pasta thì hết từ lâu, chuyện thì chưa.': 'n08',
  'Sau đó, Hoàng và Vân đi hẹn hò thêm vài lần nữa.': 'n15',
  'Hoàng dẫn Vân đi gặp hội bạn,': 'n09',
  'để Vân biết mình chơi với những người như thế nào.': 'n10',
  'Lần đầu tiên Hoàng thấy một Vân khác hẳn.': 'n11',
  'Không phải thủ lĩnh, không phải chị kế toán bận rộn —': 'n12',
  'mà là cô em gái được cõng đi mua bánh.': 'n13',
  'Vân ơi, đây nè!': 'h01',
  'Vân về cẩn thận nha!': 'h02',
  'Công việc của Vân á…': 'a01',
  'Ủa, tới rồi hả?': 'a02',
  'Bye Hoàng!': 'a03',
  'Anh trai Vân giờ ở Hàn Quốc rồi…': 'a04',
});

// Fade steps: fill the current frame with `fill`, opacity going from a to b over [t, t + dur].
const fade = (fill, a, b, t, dur, depth = 79000, steps = 10) => {
  for (let i = 0; i < steps; i++) {
    const op = Math.round((a + ((b - a) * (i + 1)) / steps) * 100) / 100;
    if (op > 0) screenRect(-20, -20, W + 40, H + 40, fill, [[t + (dur * i) / steps, t + (dur * (i + 1)) / steps]], { depth, opacity: op });
  }
};

// ---------------- Hồi 1 — Chốt lịch ----------------
// Cảnh 1 — Mở đầu (0:00–0:08): the café chairs that opened episode 1, taken now.
mark('c1');
{
  const S = newSet('title');
  const fy = 640;
  cafeRoom(S);
  cafeChair(470, S.oy + fy, 1.3, 1, fy - 90);
  cafeChair(810, S.oy + fy, 1.3, -1, fy - 90);
  cafeTable(640, S.oy + fy, 1.25, fy + 20, { cups: true });
  const h = castIn(S, 'hoang', { x: 470, y: fy - 80, scale: HS, facing: 'right', expression: 'happy', visible: false });
  const v = castIn(S, 'van', { x: 810, y: fy - 80, scale: VS, facing: 'left', expression: 'happy', visible: false });
  musicBed('m_main', 0.16); sfx('s_cafe', 0, 0.22, { loop: true, len: 9 });
  cut(S, 640, 430, 1.25);
  fade('#000000', 1, 0, 0, 0.6, 99000);
  A(h, 'sit', { duration: 10 }, 0); A(v, 'sit', { duration: 10 }, 0);
  A(h, 'appear', { duration: 0.5 }, 0.8); A(v, 'appear', { duration: 0.5 }, 1.1);
  sfx('s_pop', 0.8, 0.4); sfx('s_pop', 1.1, 0.4);
  A(h, 'gesture', { duration: 1.6 }, 1.8); A(v, 'nod', { duration: 1.4 }, 2.2);
  // The picture softens behind the title
  fade('#fff6ec', 0, 0.45, 3.0, 0.6);
  screenRect(-20, -20, W + 40, H + 40, '#fff6ec', [[3.6, 9.1]], { depth: 79000, opacity: 0.45 });
  springIn(3.4, 9, (k, when) => {
    const R = (px, py, w, hh, fill, o = {}) => screenRect(640 + (px - w / 2) * k, 146 + (py - hh / 2) * k, w * k, hh * k, fill, when, { ...o, r: (o.r ?? 0) * k, depth: 79990 });
    R(0, 0, 1000, 230, '#ffffff', { r: 34, ink: true });
    pop('CHUYỆN TÌNH HOÀNG VÂN', 640, 146 - 60 * k, 66 * k, '#e0645a', when, { olw: 0.1 });
    R(0, 6, 160, 46, '#f2994a', { r: 25 });
    pop('TẬP 2', 640, 146 + 7 * k, 32 * k, '#ffffff', when, { outline: '#c06a2a', olw: 4 });
    pop('BUỔI HẸN ĐẦU TIÊN', 640, 146 + 72 * k, 50 * k, '#c0607a', when, { olw: 0.1 });
  });
  for (const [px, py, s, d] of [[146, 40, 26, 0.5], [1134, 44, 30, 0.6], [142, 254, 18, 0.7], [1138, 250, 20, 0.8]]) {
    heart(640 + (px - 640) / 1.25, S.oy + 430 + (py - 360) / 1.25, s / 1.25, '#f2a0b8', { depth: 80002, when: [[3.4 + d, 9]] });
  }
  narrate(['"Lần trước, hai bà mẹ đã làm xong phần việc của mình.', 'Lần này… đến lượt hai đứa tự lo."'], 1.6, [3.7, 3.5]);
  hold(9);
}

// Cảnh 2 — Hẹn lịch (0:08–0:20): Hoàng at home, the chat on a big phone beside him.
mark('c2');
{
  const S = newSet('chat'), oy = S.oy, t0 = T, END = t0 + 10.6;
  // Evening room
  rect(0, oy, W, H, '#e7edf6');
  rect(0, oy + 600, W, 120, '#b8c4d6');
  rect(0, oy + 588, W, 12, '#a3b1c6');
  rect(62, oy + 92, 236, 176, '#ffffff', { r: 8, ink: true });
  rect(70, oy + 100, 220, 160, '#3a4a7a');
  circle(232, oy + 142, 22, '#fff4c2');
  for (const [x, y] of [[100, 130], [150, 170], [190, 128], [120, 214], [250, 206]]) circle(x, oy + y, 2.5, '#fff4c2');
  rect(176, oy + 100, 8, 160, '#ffffff');
  rect(62, oy + 264, 236, 14, '#ffffff', { r: 3, ink: true });
  rect(470, oy + 110, 130, 150, '#ffffff', { r: 4, ink: true });
  text(535, oy + 160, 'DEADLINE', 19, '#d9413a');
  text(535, oy + 190, 'để mai tính', 17, '#4a5668');
  // Beanbag: back behind him, front lip over his base
  ellipse(344, oy + 575, 176, 60, '#e0a05a', { ink: true });
  ellipse(320, oy + 520, 150, 104, '#efb673', { ink: true });
  ellipse(350, oy + 592, 190, 44, '#f4c488', { ink: true, depth: 600 });
  ellipse(310, oy + 580, 100, 10, '#fad9a8', { depth: 601 });
  const h = castIn(S, 'hoang', { x: 350, y: 560, scale: 2.1, facing: 'right', expression: 'happy', outfit: 'plain', colors: { shirt: '#8fc1a9' } });
  A(h, 'sit', { duration: 12 });
  // His own little phone, held in front of him
  rect(436, oy + 462, 34, 58, '#2b2d33', { r: 7, ink: true, depth: 602 });
  rect(440, oy + 468, 26, 44, '#dff0ff', { r: 3, depth: 603 });

  // The big phone
  const px = 720, py = 24, pw = 470, ph = 672;
  rect(px, oy + py, pw, ph, '#2b2d33', { r: 46, ink: true, depth: 20000 });
  rect(px + 16, oy + py + 18, pw - 32, ph - 36, '#f4f7fb', { r: 32, depth: 20001 });
  rect(px + 16, oy + py + 18, pw - 32, 76, '#ffd3e2', { r: 32, depth: 20002 });
  rect(px + 16, oy + py + 60, pw - 32, 34, '#ffd3e2', { depth: 20002 });
  circle(px + 70, oy + py + 56, 25, '#ffffff', { ink: true, stroke: INK, lw: 1.4, depth: 20003 });
  heart(px + 70, oy + py + 57, 12, '#f2a0b8', { depth: 20004 });
  text(px + 108, oy + py + 48, 'Vân', 25, '#3b3b48', { align: 'left', depth: 20003 });
  circle(px + 114, oy + py + 76, 5, '#4fb286', { depth: 20003 });
  text(px + 126, oy + py + 76, 'Đang hoạt động', 14, '#8a6a7a', { align: 'left', depth: 20003 });
  // Input box
  const iy = oy + py + ph - 78;
  rect(px + 34, iy, pw - 68, 46, '#ffffff', { r: 23, ink: true, stroke: '#b8c4d6', lw: 1.5, depth: 20003 });
  text(px + 56, iy + 24, 'Nhắn tin…', 18, '#a9b3c2', { align: 'left', depth: 20004, when: [[t0, t0 + 2.35], [t0 + 3.5, END]] });

  const bubble = (side, lines, y, t, o = {}) => {
    const size = 21, lh = 28, bw = Math.max(...lines.map((l) => l.length)) * 10.8 + 38 + (o.bike ? 88 : 0), bh = lines.length * lh + 20;
    const left = side === 'V';
    const bx = left ? px + 34 : px + pw - 34 - bw, by = oy + py + y;
    const draw = (k, when) => {
      const ax = left ? bx : bx + bw, w = bw * k, hh = bh * k, x = left ? ax : ax - w, yy = by + bh - hh;
      rect(x, yy, w, hh, o.old ? '#e9edf3' : left ? '#ffd3e2' : '#cfe3fb', { r: 20 * k, ink: true, stroke: o.old ? '#b8c4d6' : INK, lw: 1.5, depth: 20005, when });
      if (k < 0.9) return;
      lines.forEach((l, i) => text(x + 19 * k, yy + (24 + i * lh) * k, l, size * k, o.old ? '#8a94a3' : '#2f2f3a', { align: 'left', depth: 20006, when }));
      if (o.bike) scooter(bx + bw - 46, by + bh / 2 - 4, 0.24, { depth: 20008, color: '#d9413a', when });
    };
    if (o.old) draw(1, [[0, 9999]]); else { springIn(t, 9999, draw); sfx('s_bubble', t - T, 0.5); }
  };
  cut(S);
  // Where episode 1 stopped
  bubble('H', ['Cuối tuần này đi ăn đồ Ý nha?'], 108, 0, { old: true });
  bubble('V', ['Ừ.'], 164, 0, { old: true });
  bubble('H', ['Thứ Bảy 4h chiều đi ăn', 'pasta nha?'], 228, t0 + 0.5);
  bubble('V', ['Ok.'], 318, t0 + 1.6);
  A(h, 'cheer', { duration: 0.7 }, t0 + 1.7);
  // He types fast
  const msg = 'Để Hoàng qua chở Vân nha!';
  for (let i = 1; i <= msg.length; i += 2) {
    const a = t0 + 2.35 + ((i - 1) / msg.length) * 0.95;
    text(px + 56, iy + 24, msg.slice(0, i + 1), 18, '#2f2f3a', { align: 'left', depth: 20004, when: [[a, i + 2 > msg.length ? t0 + 3.5 : a + (2 / msg.length) * 0.95]] });
  }
  A(h, 'tremble', { duration: 1.0 }, t0 + 2.35);
  sfx('s_typing', 2.35, 0.4, { loop: true, len: 1.0 });
  bubble('H', ['Để Hoàng qua chở', 'Vân nha!'], 384, t0 + 3.5, { bike: true });
  // "Đang soạn tin…" for ages: dots hop, Hoàng holds his breath
  const ty0 = t0 + 3.9, ty1 = t0 + 6.5;
  const by = oy + py + 474;
  rect(px + 34, by, 104, 48, '#ffd3e2', { r: 24, ink: true, stroke: INK, lw: 1.5, depth: 20005, when: [[ty0, ty1]] });
  for (let k = 0; k < 3; k++) {
    const x = px + 62 + k * 24;
    circle(x, by + 26, 6.5, '#c98aa0', { depth: 20006, when: [...cycle(ty0, ty1, 0.13, 3, (k + 1) % 3), ...cycle(ty0, ty1, 0.13, 3, (k + 2) % 3)] });
    circle(x, by + 18, 6.5, '#c0607a', { depth: 20006, when: cycle(ty0, ty1, 0.13, 3, k) });
  }
  text(px + 150, by + 25, 'Vân đang soạn tin…', 16, '#8a6a7a', { align: 'left', depth: 20006, when: cycle(ty0, ty1, 0.4, 2, 0) });
  sfx('s_tick', 3.9, 0.4, { loop: true, len: 2.6 });
  expr(h, 'scared', ty0 + 0.5);
  A(h, 'tremble', { duration: 1.6 }, ty0 + 0.8);
  // Beads of sweat popping off
  for (let i = 0; i < 4; i++) {
    const sx = 262 + (i % 2) * 200, sy = oy + 290 + i * 22;
    poly([[sx, sy - 14], [sx + 8, sy + 2], [sx, sy + 9], [sx - 8, sy + 2]], '#8fd0f0', { ink: true, depth: 30000, when: cycle(ty0 + 0.8, ty1, 0.2, 2, i % 2) });
  }
  // The answer
  bubble('V', ['Thôi, Vân tự đi.'], 474, ty1);
  sfx('s_scratch', 6.5, 0.4);
  expr(h, 'sad', ty1 + 0.15);
  A(h, 'move', { to: { y: oy + 580 }, duration: 0.35, easing: 'easeOut' }, ty1 + 0.15);
  pop('xìu…', 190, 340, 38, '#6b7fa8', [[ty1 + 0.4, ty1 + 1.3]], { olw: 6 });
  // Then talks himself round
  const th = t0 + 7.8;
  A(h, 'move', { to: { y: oy + 560 }, duration: 0.3, easing: 'backOut' }, th);
  expr(h, 'thinking', th);
  expr(h, 'happy', th + 0.8);
  A(h, 'nod', { duration: 1.6 }, th + 0.3);
  const tw = [[th + 0.1, END]];
  for (const [x, y, r] of [[408, 264, 7], [430, 236, 11]]) circle(x, oy + y, r, '#ffffff', { ink: true, depth: 30000, when: tw });
  const tb = [[420, 130, 44], [480, 104, 56], [560, 100, 60], [634, 124, 50], [590, 168, 46], [510, 176, 46], [446, 168, 40]];
  for (const [x, y, r] of tb) circle(x, oy + y, r + 2.5, INK, { depth: 30000, when: tw });
  for (const [x, y, r] of tb) circle(x, oy + y, r, '#ffffff', { depth: 30001, when: tw });
  rect(440, oy + 110, 180, 60, '#ffffff', { depth: 30001, when: tw });
  text(528, oy + 122, 'Buổi đầu mà,', 26, '#3b3b48', { depth: 30002, when: tw });
  text(528, oy + 156, 'hiểu hiểu.', 26, '#3b3b48', { depth: 30002, when: tw });
  cue('h04', th + 0.3);
  hold(10.6);
}
// The date goes on the calendar
{
  const t0 = T;
  const c = card((x, y) => {
    rect(x, y, W, H, '#fff0f4');
    for (let i = 0; i < 24; i++) circle(x + 40 + ((i * 211) % 1220), y + 30 + ((i * 137) % 670), 8 + (i % 3) * 5, '#ffd9e4');
    springIn(t0, 9999, (k, when) => {
      const X = (v) => x + 640 + v * k, Y = (v) => y + 372 + v * k;
      const R = (a, b, w, hh, fill, o = {}) => rect(X(a), Y(b), w * k, hh * k, fill, { ...o, r: (o.r ?? 0) * k, when });
      R(-326, -286, 680, 606, '#e6cbd4', { r: 24 });
      R(-340, -300, 680, 600, '#ffffff', { r: 24, ink: true });
      R(-340, -300, 680, 136, '#e0645a', { r: 24, ink: true });
      R(-339, -188, 678, 34, '#ffffff'); R(-340, -190, 680, 3, INK);
      for (const rx of [-200, 0, 200]) R(rx - 9, -334, 18, 66, '#9aa3b0', { r: 9, ink: true });
      text(X(0), Y(-228), 'THÁNG 3 / 2024', 46 * k, '#ffffff', { when });
      ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].forEach((d, i) => text(X(-276 + i * 92), Y(-150), d, 24 * k, i > 4 ? '#e0645a' : '#8a94a3', { when }));
      // 1/3/2024 was a Friday
      for (let d = 1; d <= 31; d++) { const n = d + 3; text(X(-276 + (n % 7) * 92), Y(-100 + Math.floor(n / 7) * 78), String(d), 32 * k, n % 7 > 4 ? '#e0645a' : '#3b3b48', { when }); }
    });
    // Red pen ring drawn around Saturday the 9th, then the note
    const rx = x + 640 + 184, ry = y + 372 - 22, N = 26;
    const p = (j) => { const a = -2.2 + (j / N) * Math.PI * 2.15, r = 1 + 0.06 * Math.sin(j * 0.5); return [rx + Math.cos(a) * 44 * r, ry + Math.sin(a) * 36 * r]; };
    for (let i = 0; i < N; i++) {
      const [ax, ay] = p(i), [bx, by] = p(i + 1);
      const l = Math.hypot(bx - ax, by - ay) || 1, nx = (-(by - ay) / l) * 3.5, ny = ((bx - ax) / l) * 3.5;
      const when = [[t0 + 0.5 + (i / N) * 0.45, 9999]];
      poly([[ax + nx, ay + ny], [bx + nx, by + ny], [bx - nx, by - ny], [ax - nx, ay - ny]], '#d9302a', { when });
      circle(bx, by, 3.5, '#d9302a', { when });
    }
    springIn(t0 + 1.0, 9999, (k, when) => {
      rect(x + 640 - 290 * k, y + 592 - 52 * k, 580 * k, 104 * k, '#fff3a8', { r: 14 * k, ink: true, when });
      text(x + 640, y + 594, '9/3/2024 — 16:00', 58 * k, '#d9302a', { when });
    });
    for (const [hx, hy, s] of [[180, 180, 30], [1100, 200, 34], [150, 540, 24], [1130, 520, 26]]) heart(x + hx, y + hy, s, '#f2a0b8', { when: [[t0 + 1.2, 9999]] });
  });
  sfx('s_pop', 0, 0.6); sfx('s_scratch', 0.5, 0.35); sfx('s_ting', 1.05, 0.6);
  showCard(c, 2.6);
}

// ======================= Hồi 2 — Quán pasta =======================
const fadeK = keep(fade);

const V_TRIP = { outfit: 'dress', colors: { shirt: '#f7b9c9', pants: '#e894ac' } };

// Story tint: a wash of colour over a flashback, plus the scalloped bubble border.
const story = (oy, t, dur, wash, opacity) => {
  rect(-20, oy - 20, W + 40, H + 40, wash, { depth: 5500, opacity, when: [[t, t + dur]] });
  thoughtFrame(oy, [[t, t + dur]]);
};
const tag = (line, t, dur, color) => {
  screenK(490, 66, 300, 52, '#ffffff', [[t, t + dur]], { r: 24, ink: true, depth: 79990 });
  popK(line, 640, 93, 26, color, [[t, t + dur]], { olw: 0.1 });
};

// The pasta place, seen from the side; used by every "back at the table" shot.
const S_P = newSet('pasta'), py0 = S_P.oy, SEAT = 566, FY = 640;
italianRoom(S_P);
const seatTable = (x, s, d) => {
  cafeTable(x, py0 + FY, s, d);
  const top = py0 + FY - 120 * s, w = 132 * s, hang = 64 * s;
  poly([[x - w, top - 6 * s], [x + w, top - 6 * s], [x + w + 10, top + hang], [x - w - 10, top + hang]], '#ffffff', { ink: true, depth: d + 1 });
  for (let c = 0; c < 10; c++) for (let r = 0; r < 3; r++) if ((c + r) % 2 === 0) rect(x - w - 8 + ((2 * w + 16) * c) / 10, top - 6 * s + (r * (hang + 6 * s)) / 3, (2 * w + 16) / 10, (hang + 6 * s) / 3, '#d9413a', { depth: d + 1 });
  ellipse(x, top - 8 * s, w, 20 * s, '#fff7f0', { ink: true, depth: d + 2 });
};
cafeChair(495, py0 + FY, 1.2, 1, FY - 90);
cafeChair(785, py0 + FY, 1.2, -1, FY - 90);
seatTable(640, 0.85, FY + 20);
const TOP = py0 + FY - 108;
// Two more tables at the back; their chairs get flipped up at closing time (scene 8 fills the windows in)
const backTable = (x) => {
  rect(x - 5, py0 + 440, 10, 76, '#4a4a58', { ink: true });
  ellipse(x, py0 + 518, 40, 7, '#3b3b48', { ink: true });
  ellipse(x, py0 + 438, 84, 12, '#d49a62', { ink: true });
};
const backChair = (x, dir, when) => {
  const y = py0 + 520;
  poly([[x - 4 - dir * 22, y - 100], [x + 4 - dir * 22, y - 100], [x + 4 - dir * 16, y], [x - 4 - dir * 16, y]], '#7a4a28', { ink: true, when });
  rect(x - 22, y - 46, 44, 10, '#efc27a', { r: 4, ink: true, when });
  rect(x + dir * 14 - 4, y - 38, 8, 38, '#7a4a28', { ink: true, when });
};
const flippedChair = (x, dir, when) => {
  const y = py0 + 428;
  rect(x - 22, y - 10, 44, 10, '#efc27a', { r: 4, ink: true, when });
  rect(x - dir * 16 - 4, y - 58, 8, 50, '#7a4a28', { ink: true, when });
  rect(x + dir * 14 - 4, y - 58, 8, 50, '#7a4a28', { ink: true, when });
};
const hP = castIn(S_P, 'hoangP', { x: 495, y: SEAT, scale: 1.4, facing: 'right', visible: false });
const hFork = castIn(S_P, 'hoangP', { idSuffix: 'fork', x: 495, y: SEAT, scale: 1.4, facing: 'right', visible: false, holding: 'fork' });
const vP = castIn(S_P, 'vanP', { x: 785, y: SEAT, scale: 1.12, facing: 'left', visible: false, expression: 'happy' });
const hStand = castIn(S_P, 'hoangP', { idSuffix: 'st', x: -120, y: 650, scale: 1.6, facing: 'right', visible: false });
const vStand = castIn(S_P, 'vanP', { idSuffix: 'st', x: 1400, y: 650, scale: 1.15, facing: 'left', visible: false, holding: 'bag', expression: 'happy' });
for (const c of [hP, hFork, vP]) A(c, 'sit', { duration: 600 }, 0);
const SHOW = (c, at = T) => A(c, 'appear', { duration: 0.05 }, at);
const HIDE = (c, at = T) => A(c, 'disappear', { duration: 0.05 }, at);
const atTable = (x = 640, y = 450, z = 1.6) => { inSet(S_P); cut(S_P, x, y, z); };
const wallClock = (h, m, when) => clockFace(905, py0 + 225, 46, h, m, { when });

// Cảnh 3 — Tới sớm (0:20–0:35)
mark('c3');
{
  // 3a: the road, the sun and the thermometer
  const S = newSet('hotRoad'), oy = S.oy, t0 = T, dur = 4.2, end = t0 + dur;
  streetScroll(oy, 0, W, oy + 560, t0, end, { sky: '#ffd98a' });
  for (const [r, op] of [[210, 0.2], [160, 0.3], [122, 0.4]]) circle(250, oy + 160, r, '#fff6c2', { opacity: op });
  for (let k = 0; k < 2; k++) burst(250, oy + 160, 132 + k * 10, '#ffb02e', { when: cycle(t0, end, 0.18, 2, k) });
  circle(250, oy + 160, 84, '#ffe27a', { ink: true });
  for (const dx of [-36, 36]) { rect(250 + dx - 30, oy + 132, 60, 34, '#1b1d22', { r: 14, ink: true }); bar(250 + dx - 14, oy + 156, 16, 4, 40, '#ffffff'); }
  rect(240, oy + 138, 20, 6, '#1b1d22');
  poly([[214, oy + 186], [286, oy + 186], [272, oy + 206], [250, oy + 212], [228, oy + 206]], '#ffffff', { ink: true });
  for (const dx of [-62, 62]) ellipse(250 + dx, oy + 184, 13, 8, '#ff9a7a');
  // Thermometer by the road, mercury climbing until it pops
  const tx = 1080, tb = oy + 520;
  rect(tx - 34, oy + 110, 68, 440, '#ffffff', { r: 34, ink: true });
  rect(tx - 12, oy + 140, 24, 330, '#f1e6e0', { r: 12 });
  for (let i = 0; i < 7; i++) rect(tx + 16, oy + 160 + i * 46, 14, 4, '#8a6a5a');
  for (let i = 0; i < 12; i++) rect(tx - 12, tb - 90 - i * 26, 24, 110 + i * 26, '#e0302a', { r: 12, when: [[t0 + 0.2 + i * 0.12, i === 11 ? 9999 : t0 + 0.2 + (i + 1) * 0.12]] });
  circle(tx, tb - 14, 30, '#e0302a', { ink: true });
  const shakeW = jitter(t0 + 1.7, end, 0.07);
  [-4, 4].forEach((dx, k) => popK('40°C!', 1080 + dx, 70, 54, '#d9302a', shakeW[k], { olw: 9 }));
  // Heat shimmer
  for (let i = 0; i < 9; i++) for (let k = 0; k < 2; k++) {
    const x = 30 + i * 145 + k * 20, y = oy + 420 + (i % 3) * 30;
    poly([[x, y], [x + 20, y - 8], [x + 40, y], [x + 60, y - 8], [x + 60, y - 4], [x + 40, y + 4], [x + 20, y - 4], [x, y + 4]], '#ffffff', { opacity: 0.5, when: cycle(t0, end, 0.25, 2, k) });
  }
  const h = castIn(S, 'hoangP', { idSuffix: 'bike', x: 600, y: 570, scale: 1.5, facing: 'right', expression: 'scared' });
  scooter(600, oy + 570, 1.3, { depth: 576, color: '#d9413a' });
  A(h, 'sit', { duration: 6 });
  // Sweat streaming back like exhaust
  for (let i = 0; i < 22; i++) {
    const p = i / 22;
    for (let k = 0; k < 3; k++) drop(540 - p * 330 - k * 20, oy + 400 + ((i * 47) % 90) - p * 30 + k * 6, 0.65 + ((i * 7) % 5) / 9, { depth: 700, when: cycle(t0, end, 0.08, 3, (k + i) % 3) });
  }
  for (let i = 0; i < 3; i++) for (let k = 0; k < 2; k++) circle(440 - i * 46 - k * 14, oy + 606 - i * 8, 16 + i * 6, '#ffffff', { opacity: 0.7, depth: 560, when: cycle(t0, end, 0.15, 2, k) });
  cut(S, 640, 360, 1);
  musicBed('m_main', 0.16); sfx('s_scooter', 0, 0.4, { loop: true, len: dur });
  subK('"Tháng Ba ở Sài Gòn nóng như lò.', T + 0.5, 3.4);
  hold(dur);
}
{
  // 3b: in the restaurant ten minutes early
  const t0 = T;
  wallClock(3, 50, [[0, t0 + 40]]);
  atTable(760, 300, 1.35);
  SHOW(hStand); expr(hStand, 'happy');
  A(hStand, 'walk', { to: 400, duration: 1.6 });
  screenK(850, 96, 170, 66, '#ffffff', [[t0 + 0.3, t0 + 2.2]], { r: 18, ink: true });
  popK('15:50', 935, 130, 46, '#d9413a', [[t0 + 0.3, t0 + 2.2]], { olw: 0.1 });
  sfx('s_tick', 0.2, 0.4, { loop: true, len: 2 });
  hold(1.0);
  cut(S_P, 560, 420, 1.35);
  hold(0.9);
  HIDE(hStand); SHOW(hP); expr(hP, 'scared');
  atTable(540, 440, 2.0);
  // Wiping sweat, then glasses and hair
  for (let i = 0; i < 6; i++) drop(462 + (i % 3) * 34, py0 + 396 + (i % 2) * 34, 0.8, { depth: 700, when: cycle(T, T + 1.1, 0.16, 3, i % 3) });
  A(hP, 'gesture', { duration: 1.1 });
  popK('lau lau', 420, 150, 34, '#5a9ac2', [[T + 0.1, T + 1.1]]);
  hold(1.1);
  expr(hP, 'happy'); A(hP, 'nod', { duration: 0.8 });
  sparkle(536, py0 + 424, 13, '#ffd35a', { ink: true, depth: 700, when: [[T + 0.3, T + 1.1]] });
  popK('chỉnh kính, chỉnh tóc ✦', 640, 150, 36, '#c0607a', [[T + 0.1, T + 1.1]]);
  sfx('s_ting', 0.3, 0.4);
  hold(1.2);
}
// 3c: the door. Three tings: two strangers, then Vân (scene 4)
const S_D = newSet('door'), dy = S_D.oy;
{
  const oy = dy;
  rect(0, oy, W, H, '#f3d2b3');
  rect(0, oy + 560, W, 160, '#b9825a');
  rect(0, oy + 546, W, 14, '#8e5a3a');
  rect(430, oy + 90, 420, 470, '#2f6d3c', { r: 8, ink: true });
  rect(456, oy + 116, 368, 444, '#ffe9b0');
  // Street in the glare outside
  rect(456, oy + 420, 368, 140, '#e3c79a');
  for (const [x, hh, c] of [[470, 190, '#f2c9a0'], [570, 240, '#e9b38a'], [700, 170, '#f6d58a']]) rect(x, oy + 420 - hh, 92, hh, c, { ink: true });
  circle(770, oy + 170, 34, '#fff7c2');
  rect(540, oy + 500, 200, 60, '#8e5a3a', { r: 6 });
  text(640, oy + 530, 'XIN CHÀO', 26, '#f6e7c8');
  rect(130, oy + 200, 200, 130, '#3c4a3e', { r: 8, ink: true });
  text(230, oy + 240, 'MENU', 26, '#ffffff'); text(230, oy + 275, 'pasta · pizza', 18, '#e6e6e1'); text(230, oy + 302, 'tiramisu', 18, '#e6e6e1');
  pottedPlant(1000, oy + 590, 1.5);
  rect(940, oy + 130, 220, 70, '#ffffff', { r: 16, ink: true });
  for (let i = 0; i < 3; i++) bar(970 + i * 60, oy + 200, 14, 4, 180, '#8fb5cf');
}
const ting = (t) => {
  // Bell on its bracket, swinging, with the sound word
  inSet(S_D);
  for (const [k, d] of [[0, -14], [1, 14]]) {
    const w = cycle(t, t + 1.0, 0.1, 2, k);
    poly([[640 + d - 24, dy + 132], [640 + d - 12, dy + 92], [640 + d + 12, dy + 92], [640 + d + 24, dy + 132]], '#f2c94c', { ink: true, depth: 2000, when: w });
    circle(640 + d, dy + 136, 7, '#a87a1e', { ink: true, depth: 2000, when: w });
  }
  popK('TING!', 800, 80, 56, '#e0702a', [[t, t + 0.9]], { olw: 9 });
  cue('s_ting', t, 0.8);
};
{
  const strangers = [castIn(S_D, 'guest1', { x: 640, y: 560, scale: 1.7, facing: 'right', visible: false }), castIn(S_D, 'guest2', { x: 640, y: 560, scale: 1.6, facing: 'left', visible: false })];
  strangers.forEach((g, i) => {
    cut(S_D, 640, 360, 1.1);
    ting(T);
    SHOW(g, T + 0.2);
    A(g, 'walk', { to: { x: i ? 250 : 1060, y: dy + 650 }, duration: 1.6 }, T + 0.35);
    hold(1.2);
    atTable(520, 440, 2.2);
    expr(hP, 'happy', T - 0.2); A(hP, 'startle', { duration: 0.5 });
    popK('!', 640, 120, 80, '#e0504a', [[T, T + 0.5]], { olw: 8 });
    expr(hP, i ? 'sad' : 'neutral', T + 0.65);
    popK(i ? 'lại người lạ…' : 'người lạ…', 660, 130, 38, '#6b7fa8', [[T + 0.65, T + 1.3]]);
    HIDE(g, T + 1);
    hold(1.3);
  });
  // Face down on the table
  atTable(560, 450, 1.8);
  A(hP, 'move', { to: { x: 535, y: py0 + SEAT + 60 }, duration: 0.3, easing: 'easeIn' });
  popK('gục…', 480, 170, 44, '#6b7fa8', [[T + 0.3, T + 5.1]]);
  subK('Hoàng tới sớm 10 phút, và nhìn ra cửa chắc cũng… 40 lần."', T, 5.1);
  sfx('s_boing', 0.2, 0.3);
  hold(5.2);
}

// Cảnh 4 — Vân tới (0:35–0:45)
mark('c4');
{
  const v = castIn(S_D, 'vanP', { x: 640, y: 560, scale: 1.45, facing: 'left', visible: false, holding: 'bag', expression: 'happy' });
  cut(S_D, 640, 360, 1.1);
  ting(T);
  SHOW(v, T + 0.3);
  A(v, 'walk', { to: { x: 560, y: dy + 620 }, duration: 1.4 }, T + 0.4);
  // Cool air from the air conditioner ruffles past her
  for (let i = 0; i < 7; i++) for (let k = 0; k < 4; k++) {
    const x = 900 - i * 70 - k * 46, y = dy + 260 + i * 42 + (k % 2) * 8;
    poly([[x, y], [x + 30, y - 6], [x + 62, y], [x + 94, y - 5], [x + 94, y - 1], [x + 62, y + 5], [x + 30, y], [x, y + 5]], '#ffffff', { opacity: 0.85, depth: 1500, when: cycle(T + 0.8, T + 2.6, 0.12, 4, k) });
  }
  for (let i = 0; i < 6; i++) sparkle(450 + i * 70, dy + 330 + (i % 3) * 70, 12, '#ffd35a', { ink: true, depth: 1501, when: cycle(T + 0.9, T + 2.6, 0.3, 2, i % 2) });
  sfx('s_dream', 0.8, 0.5);
  hold(2.6);
  // A pocket-size WOW
  const S = newSet('miniWow'); pinkSet(S);
  const h = castIn(S, 'hoangP', { idSuffix: 'wow', x: 640, y: 960, scale: 4.2, facing: 'right', expression: 'surprised' });
  cut(S);
  burst(960, S.oy + 210, 66, '#fff176', { depth: 4000 });
  springIn(T + 0.2, 99999, (k, when) => text(960, S.oy + 216, 'wow', 40 * k, '#e0304a', { depth: 4001, when, outline: '#ffffff', olw: 7 }));
  // Only a few petals bothered to come
  for (let i = 0; i < 4; i++) for (let n = 0; n < 14; n++) {
    const a = T + 0.2 + i * 0.18 + n * 0.13;
    ellipse(230 + i * 200 + Math.sin(n * 0.8 + i) * 24, S.oy + 60 + n * 40, 13, 8, '#ff8fb1', { ink: true, stroke: '#d9607f', lw: 1, depth: 4000, when: [[a, a + 0.13]] });
  }
  popK('(bản tiết kiệm)', 960, 310, 24, '#9b6b7a', [[T + 0.6, T + 2.1]]);
  A(h, 'tremble', { duration: 1.4 }, T + 0.3); expr(h, 'happy', T + 1.2);
  sfx('s_ting', 0.2, 0.4);
  hold(2.1);
  // Side by side
  inSet(S_P);
  HIDE(hP); SHOW(hStand); SHOW(vStand);
  A(hStand, 'move', { to: { x: 560, y: py0 + 690 }, duration: 0.05 }, T - 0.3);
  A(vStand, 'move', { to: { x: 1000, y: py0 + 690 }, duration: 0.05 }, T - 0.3);
  cut(S_P, 660, 520, 1.35);
  A(vStand, 'walk', { to: 730, duration: 1.1 });
  A(hStand, 'wave', { duration: 1.6 }); A(vStand, 'wave', { duration: 1.0 }, T + 1.2);
  say(hStand, 'Vân ơi, đây nè!', 1.4);
  // Height check
  const hw = [[T + 1.5, T + 3.1]];
  for (const [x, yy, l, c] of [[470, 690 - 218, '1m74', '#3f6296'], [800, 690 - 158, '1m52', '#a05ab8']]) {
    for (let i = 0; i < 9; i++) rect(x + (x > 600 ? -110 : 0) + i * 22, py0 + yy, 13, 4, c, { depth: 2000, when: hw });
    text(x + (x > 600 ? 140 : -50), py0 + yy, l, 30, c, { depth: 2000, when: hw, outline: '#ffffff', olw: 6 });
  }
  hold(2.6);
  // Seated, plates land
  HIDE(hStand); HIDE(vStand); SHOW(hP); SHOW(vP);
  A(hP, 'move', { to: { x: 495, y: py0 + SEAT }, duration: 0.05 }, T - 0.1);
  expr(hP, 'happy');
  atTable(640, 450, 1.7);
  A(vP, 'nod', { duration: 1.2 }, T + 0.5); A(hP, 'cheer', { duration: 0.7 }, T + 0.7);
  sfx('s_pop', 0.4, 0.5); sfx('s_pop', 0.7, 0.5);
}
const PLATES = [578, 702], plateT = T + 0.4;
hold(2.4);

// Cảnh 5 — Công việc của Vân (0:45–1:10)
mark('c5');
atTable(640, 450, 1.7);
expr(vP, 'sad');
say(vP, 'Công việc của Vân á…', 1.6, { gesture: true });
hold(1.8);
{
  // 5a: the desk that grows paper
  const S = newSet('office'), oy = S.oy, t0 = T, dur = 4.4;
  rect(0, oy, W, H, '#d5d9e0'); rect(0, oy + 560, W, 160, '#aab1bd'); rect(0, oy + 548, W, 12, '#959daa');
  rect(140, oy + 120, 300, 220, '#4a5468', { r: 4, ink: true });
  for (let i = 0; i < 8; i++) rect(160 + (i % 4) * 68, oy + 150 + Math.floor(i / 4) * 90, 40, 56, i === 2 || i === 5 ? '#f3e3a0' : '#2f3748');
  const v = castIn(S, 'vanWork', { x: 640, y: 570, scale: 1.6, facing: 'left', expression: 'sad' });
  A(v, 'sit', { duration: 6 }); A(v, 'tremble', { duration: 4 });
  rect(330, oy + 490, 620, 24, '#a5896a', { ink: true, depth: 600 });
  rect(350, oy + 514, 18, 100, '#84694c', { depth: 600 }); rect(912, oy + 514, 18, 100, '#84694c', { depth: 600 });
  // Stacks grow a folder at a time
  for (let s = 0; s < 4; s++) for (let n = 0; n < 13; n++) {
    const x = [350, 452, 740, 846][s] + ((n * 7) % 9) - 4, a = t0 + 0.15 + ((n * 4 + s) % 52) * 0.065;
    rect(x, oy + 474 - n * 17, 92, 16, ['#ffffff', '#f3ead2', '#e3e8f0'][(n + s) % 3], { r: 2, ink: true, stroke: '#4a4f5a', lw: 1.6, depth: 601, when: [[a, 9999]] });
  }
  for (let i = 0; i < 22; i++) { const a = t0 + i * 0.16, hh = 17 + i * 0.25; clockFace(960, oy + 200, 78, hh, (hh % 1) * 60, { when: [[a, i === 21 ? 9999 : a + 0.16]] }); }
  cut(S, 640, 360, 1);
  story(oy, t0, dur, GREY, 0.32);
  popK('22:00+', 960, 330, 56, '#e0504a', [[t0 + 3.0, t0 + dur]], { olw: 9 });
  musicBed('m_tired', 0.16); sfx('s_tick', 0, 0.4, { loop: true, len: dur }); sfx('s_typing', 0, 0.3, { loop: true, len: dur });
  hold(dur);
}
{
  // 5b: the empty road home
  const S = newSet('nightRoad'), oy = S.oy, t0 = T, dur = 3.0;
  streetScroll(oy, 0, W, oy + 560, t0, t0 + dur, { sky: '#2c3350' });
  rect(0, oy, W, 720, '#1d2238', { opacity: 0.55 });
  circle(1050, oy + 130, 40, '#f3ecc2');
  for (let k = 0; k < 4; k++) for (let i = -1; i < 4; i++) {
    const x = i * 420 + 420 - k * 105, w = cycle(t0, t0 + dur, 0.09, 4, k);
    rect(x, oy + 250, 8, 310, '#3b3f52', { when: w }); rect(x, oy + 246, 60, 8, '#3b3f52', { when: w });
    poly([[x + 44, oy + 256], [x + 74, oy + 256], [x + 130, oy + 560], [x - 10, oy + 560]], '#ffe9a0', { opacity: 0.25, when: w });
  }
  const v = castIn(S, 'vanWork', { x: 606, y: 570, scale: 1.2, facing: 'right', expression: 'sad' });
  A(v, 'sit', { duration: 4 });
  poly([[735, oy + 505], [1130, oy + 560], [1130, oy + 640], [735, oy + 525]], '#fff4b8', { opacity: 0.35, depth: 560 });
  scooter(600, oy + 570, 1.1, { depth: 576, color: '#d9413a' });
  cut(S, 640, 380, 1.05);
  story(oy, t0, dur, GREY, 0.18);
  sfx('s_scooter', 0, 0.3, { loop: true, len: dur });
  hold(dur);
}
{
  // 5c: home, flat out
  const S = newSet('flop'), t0 = T, dur = 2.8;
  vanRoom(S, { dark: true, blanketWhen: [[0, t0 + 1.2]], lump: [[t0 + 1.2, 9999]] });
  const v = castIn(S, 'vanWork', { x: 260, y: 640, scale: 1.4, facing: 'right', expression: 'sad' });
  A(v, 'walk', { to: 660, duration: 1.0 });
  A(v, 'disappear', { duration: 0.1 }, T + 1.1);
  cut(S, 700, 400, 1.15);
  story(S.oy, t0, dur, '#4a5068', 0.3);
  popK('PHỊCH', 800, 330, 56, '#6b5a8a', [[t0 + 1.2, t0 + 2.0]], { olw: 9 });
  for (let i = 0; i < 3; i++) popK('Z', 820 + i * 36, 330 - i * 34, 32 + i * 10, '#7a5a8a', cycle(t0 + 2.0 + i * 0.15, t0 + dur, 0.4, 2, 0), { olw: 5 });
  sfx('s_rumble', 1.2, 0.4);
  hold(dur);
}
{
  // 5d: weeks flying by, the toll adding up around her head
  const S = newSet('toll'), oy = S.oy, t0 = T, dur = 4.8;
  rect(0, oy, W, H, '#dfe3ea');
  for (let i = 0; i < 14; i++) bar(640, oy + 420, 900, 40, i * 25.7, '#d3d8e1', { when: [[t0, t0 + dur]] });
  // Calendar leaves
  rect(120, oy + 220, 240, 270, '#b9bfca', { r: 14 });
  for (let i = 0; i < 16; i++) {
    const a = t0 + i * 0.22, when = [[a, i === 15 ? 9999 : a + 0.22]];
    rect(110, oy + 205, 240, 270, '#ffffff', { r: 14, ink: true, when });
    rect(110, oy + 205, 240, 62, '#8a93a6', { r: 14, ink: true, when });
    text(230, oy + 236, `TUẦN ${i + 1}`, 30, '#ffffff', { when });
    text(230, oy + 340, '22:00', 56, '#4a5266', { when }); text(230, oy + 420, ['lại trễ', 'trễ nữa', 'vẫn trễ'][i % 3], 28, '#e0645a', { when });
    poly([[350, oy + 205], [420, oy + 160], [430, oy + 400], [350, oy + 475]], '#f3f5f9', { ink: true, opacity: 0.9, when: [[a, a + 0.09]] });
  }
  const v = castIn(S, 'vanWork', { x: 720, y: 690, scale: 2.4, facing: 'left', expression: 'sad' });
  A(v, 'tremble', { duration: 4.6 });
  expr(v, 'scared', t0 + 2.4);
  // Stress cloud
  springIn(t0 + 0.8, 99999, (k, when) => { cloud(720, oy + 190, 2.1 * k, '#4a4f5e', { depth: 4000, when }); text(720, oy + 192, 'stress', 38 * k, '#ffffff', { depth: 4001, when }); });
  for (let k = 0; k < 2; k++) poly([[740 + k * 14, oy + 250], [716 + k * 14, oy + 292], [738 + k * 14, oy + 292], [722 + k * 14, oy + 326], [764 + k * 14, oy + 278], [742 + k * 14, oy + 278], [758 + k * 14, oy + 250]], '#ffd23f', { ink: true, depth: 4002, when: cycle(t0 + 1.2, t0 + dur, 0.25, 4, k) });
  // Fever thermometer
  springIn(t0 + 1.8, 99999, (k, when) => {
    rect(950 - 16 * k, oy + 330 - 110 * k, 32 * k, 180 * k, '#ffffff', { r: 16 * k, ink: true, depth: 4000, when });
    rect(950 - 6 * k, oy + 330 - 70 * k, 12 * k, 130 * k, '#e0302a', { r: 6, depth: 4001, when });
    circle(950, oy + 330 + 66 * k, 24 * k, '#e0302a', { ink: true, depth: 4001, when });
    text(1030, oy + 300, '39°', 44 * k, '#e0302a', { depth: 4001, when, outline: '#ffffff', olw: 6 });
  });
  // Comb with hairs
  springIn(t0 + 2.9, 99999, (k, when) => {
    rect(1000, oy + 490, 180 * k, 26 * k, '#c98b5a', { r: 8, ink: true, depth: 4000, when });
    for (let i = 0; i < 10; i++) rect(1006 + i * 17 * k, oy + 514, 7 * k, 40 * k, '#c98b5a', { r: 2, ink: true, stroke: INK, lw: 1.2, depth: 4000, when });
    for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) circle(1020 + i * 26 + Math.sin(j * 1.3 + i) * 8, oy + 540 + j * 12, 2, '#2b1e19', { depth: 4001, when });
    text(1090, oy + 640, 'rụng tóc', 28 * k, '#6b5a4a', { depth: 4001, when, outline: '#ffffff', olw: 5 });
  });
  cut(S);
  story(oy, t0, dur, GREY, 0.16);
  for (const a of [0.8, 1.8, 2.9]) sfx('s_pop', a, 0.5);
  sfx('s_ff', 0, 0.4);
  hold(dur);
}
{
  // 5e: the boss, only a shape and two glinting lenses
  const S = newSet('boss'), oy = S.oy, t0 = T, dur = 3.6;
  rect(0, oy, W, H, '#5a6072');
  for (let i = 0; i < 12; i++) poly([[860, oy + 300], [860 + Math.sin(i * 0.524) * 1200, oy + 300 - Math.cos(i * 0.524) * 1200], [860 + Math.sin(i * 0.524 + 0.2) * 1200, oy + 300 - Math.cos(i * 0.524 + 0.2) * 1200]], '#525868', { when: [[t0, t0 + dur]] });
  rect(0, oy + 600, W, 120, '#3f4454');
  const body = [];
  for (let i = 0; i <= 20; i++) { const a = Math.PI * (i / 20); body.push([870 - Math.cos(a) * 270, oy + 560 - Math.sin(a) * 270]); }
  poly(body, '#23262f', { ink: true });
  blobs([[870, oy + 250, 128], [800, oy + 180, 70], [870, oy + 140, 80], [940, oy + 180, 70]], '#23262f');
  for (const x of [775, 875]) {
    rect(x, oy + 225, 82, 54, '#8e97ad', { r: 16, ink: true, stroke: '#0f1116', lw: 4 });
    poly([[x + 8, oy + 274], [x + 34, oy + 230], [x + 56, oy + 230], [x + 28, oy + 274]], '#ffffff', { opacity: 0.9, when: cycle(t0, t0 + dur, 0.5, 2, 0) });
  }
  rect(857, oy + 246, 18, 7, '#0f1116');
  sparkle(812, oy + 236, 44, '#ffffff', { depth: 3000, when: [[t0 + 0.5, t0 + 0.9], [t0 + 1.9, t0 + 2.4]] });
  rect(540, oy + 500, 700, 40, '#6b5138', { ink: true, depth: 620 }); rect(570, oy + 540, 640, 130, '#58422c', { ink: true, depth: 620 });
  const v = castIn(S, 'vanWork', { x: 240, y: 660, scale: 1.1, facing: 'right', expression: 'scared' });
  A(v, 'tremble', { duration: 4 });
  A(v, 'startle', { duration: 0.6 }, t0 + 1.2);
  // Files shoved across the desk
  const path = [880, 840, 780, 700, 640, 600];
  path.forEach((x, i) => { const a = t0 + 0.9 + i * 0.06, when = [[a, i === path.length - 1 ? 9999 : a + 0.06]]; for (let n = 0; n < 7; n++) rect(x + ((n * 5) % 8), oy + 482 - n * 18, 110, 17, n % 2 ? '#ffffff' : '#f3ead2', { r: 2, ink: true, depth: 630, when }); });
  cut(S);
  story(oy, t0, dur, GREY, 0.1);
  const j = jitter(t0 + 1.2, t0 + dur, 0.06);
  [-6, 6].forEach((d, k) => popK('"SỬA LẠI!"', 400 + d, 250 - d, 96, '#e0302a', j[k], { olw: 14 }));
  sfx('s_boss', 0.4, 0.9);
  hold(dur);
}
{
  // 5f: back at the table; the fork forgot to move
  const t0 = T;
  HIDE(hP, t0 - 0.05); SHOW(hFork, t0 - 0.05); expr(hFork, 'sad', t0 - 0.05);
  atTable(560, 440, 2.0);
  A(hFork, 'move', { to: { y: py0 + SEAT - 4 }, duration: 0.2 });
  popK('…', 520, 110, 70, '#6b7fa8', [[t0 + 0.4, t0 + 1.6]]);
  hold(1.8);
  // He slides his water over
  atTable(640, 450, 1.8);
  for (let i = 0; i < 12; i++) { const a = T + 0.4 + i * 0.07; glass(622 + i * 4.4, TOP + 2, 0.9, { depth: FY + 40, when: [[i ? a : T - 5, i === 11 ? T + 2.6 : a + 0.07]] }); }
  expr(vP, 'surprised', T + 1.3); expr(vP, 'happy', T + 1.9);
  popK('♥', 800, 170, 40, '#f2a0b8', [[T + 1.9, T + 2.6]]);
  hold(2.6);
  HIDE(hFork); SHOW(hP); expr(hP, 'happy');
}

// Cảnh 6 — Mê du lịch (1:10–1:35)
mark('c6');
{
  // 6a: the map of Vietnam, pins dropping in
  const t0 = T;
  musicBed('m_main', 0.18);
  const ll = (lon, lat) => [lon, lat];
  const VN = [[102.2, 22.4], [103.0, 22.5], [103.9, 22.6], [104.8, 22.9], [105.4, 23.3], [106.7, 22.8], [106.6, 22.0], [107.3, 21.6], [108.0, 21.5], [107.2, 20.9], [106.6, 20.3], [105.9, 19.6], [105.7, 18.9], [106.4, 18.0], [107.0, 17.1], [107.7, 16.5], [108.3, 16.1], [108.9, 15.2], [109.2, 14.0], [109.4, 12.8], [109.1, 11.7], [108.1, 10.9], [107.1, 10.4], [106.7, 9.8], [106.3, 9.4], [105.4, 8.8], [104.8, 8.6], [104.9, 9.8], [104.5, 10.4], [105.1, 10.9], [106.0, 11.1], [105.9, 11.7], [107.2, 12.2], [107.6, 13.4], [107.4, 14.7], [107.6, 15.4], [106.9, 16.2], [106.4, 16.8], [105.6, 17.7], [105.1, 18.6], [104.0, 19.3], [104.8, 19.8], [103.9, 20.7], [102.9, 21.2], [102.2, 22.0]].map(([a, b]) => ll(a, b));
  const c = card((x, y) => {
    const P = ([lon, lat]) => [x + 440 + (lon - 106) * 46, y + 690 - (lat - 8.2) * 43];
    rect(x, y, W, H, '#bfe6f5');
    for (let i = 0; i < 26; i++) { const wx = x + 30 + ((i * 227) % 1220), wy = y + 40 + ((i * 131) % 640); poly([[wx, wy], [wx + 14, wy - 6], [wx + 28, wy], [wx + 42, wy - 6], [wx + 42, wy - 3], [wx + 28, wy + 4], [wx + 14, wy - 2], [wx, wy + 4]], '#ffffff', { opacity: 0.7 }); }
    poly(VN.map(P), '#9fd58a', { ink: true });
    for (const [lon, lat] of [[104, 21.8], [105, 22.2], [103.4, 21.6], [106.6, 17.0], [107.9, 14.4], [108, 12.6], [108.3, 13.6]]) { const [a, b] = P([lon, lat]); poly([[a - 15, b + 9], [a, b - 15], [a + 15, b + 9]], '#6fae5f', { ink: true, stroke: '#4a8a44', lw: 1.2 }); }
    const isles = (lon, lat, name) => { const [a, b] = P([lon, lat]); for (let i = 0; i < 7; i++) ellipse(a + ((i * 37) % 90) - 45, b + ((i * 23) % 44) - 22, 7, 4, '#9fd58a', { ink: true, stroke: INK, lw: 1 }); text(a, b + 48, name, 19, '#3b6b8a'); };
    isles(112.0, 16.5, 'Hoàng Sa'); isles(113.6, 10.2, 'Trường Sa');
    // [lon, lat, name, label centre, leader line from the pin tip]
    const pins = [[103.9, 22.3, 'Sa Pa', 284, 50], [104.98, 22.82, 'Hà Giang', 466, 26], [104.7, 20.85, 'Mộc Châu', 236, 150, 296], [107.3, 21.1, 'Quảng Ninh', 590, 102], [106.3, 20.93, 'Hải Dương', 600, 152, 538], [105.9, 20.2, 'Ninh Bình', 580, 200, 522], [108.3, 14.6, 'Măng Đen', 670, 440, 616], [108.45, 11.94, 'Đà Lạt', 650, 500, 612]];
    pins.forEach((p, i) => {
      const [a, b] = P(p), t = t0 + 0.6 + i * 0.28, named = [[t + 0.2, 9999]];
      if (p[5]) poly([[a, b - 1], [x + p[5], y + p[4] - 1], [x + p[5], y + p[4] + 1], [a, b + 1]], '#5a6b7a', { when: named });
      text(x + p[3], y + p[4], p[2], 23, '#c0392b', { when: named, outline: '#ffffff', olw: 6 });
      [-60, -24, 6, 0].forEach((d, k) => {
        const when = [[t + k * 0.05, k === 3 ? 9999 : t + (k + 1) * 0.05]];
        poly([[a - 10, b + d - 26], [a + 10, b + d - 26], [a, b + d]], '#e0504a', { ink: true, stroke: INK, lw: 1.5, when });
        circle(a, b + d - 30, 13, '#e0504a', { ink: true, stroke: INK, lw: 1.5, when });
        circle(a, b + d - 30, 5, '#ffffff', { when });
      });
      sfx('s_bubble', t - T + 0.1, 0.35);
    });
    rect(x + 760, y + 80, 430, 130, '#ffffff', { r: 26, ink: true });
    text(x + 975, y + 124, 'VÂN ĐI CHƠI', 42, '#e0645a');
    text(x + 975, y + 176, 'có mặt ở khắp nơi!', 26, '#5a6b7a');
  });
  showCard(c, 4.0);
}
{
  // 6b: the fork in the road
  const S = newSet('fork'), oy = S.oy, t0 = T, dur = 7.2;
  hills(oy, 0, W, oy + 470);
  rect(0, oy + 468, W, 260, '#a9d58c');
  poly([[520, oy + 720], [760, oy + 720], [690, oy + 570], [1280, oy + 500], [1280, oy + 470], [640, oy + 540], [0, oy + 470], [0, oy + 500], [590, oy + 570]], '#e6cf9e', { ink: true });
  tree(80, oy + 500, 0.9); tree(1210, oy + 490, 0.8); bush(380, oy + 520, 0.6); bush(930, oy + 520, 0.6);
  // Cable line up to the right peak
  bar(1130, oy + 430, 700, 4, -62, '#3b3b48'); rect(1090, oy + 380, 90, 80, '#e9a37a', { r: 6, ink: true }); text(1135, oy + 420, 'GA', 24, '#ffffff');
  // Sign post
  rect(634, oy + 300, 14, 262, '#8a5a36', { ink: true, depth: 566 });
  poly([[620, oy + 320], [380, oy + 320], [340, oy + 354], [380, oy + 388], [620, oy + 388]], '#f2994a', { ink: true, depth: 567 });
  text(498, oy + 355, 'LEO NÚI', 36, '#ffffff', { depth: 568, outline: '#a8602a', olw: 5 });
  poly([[375, oy + 368], [390, oy + 338], [400, oy + 352], [406, oy + 344], [418, oy + 368]], '#ffffff', { ink: true, stroke: INK, lw: 1.4, depth: 568 });
  poly([[662, oy + 320], [920, oy + 320], [960, oy + 354], [920, oy + 388], [662, oy + 388]], '#4fa3d1', { ink: true, depth: 567 });
  text(776, oy + 355, 'CÁP TREO', 36, '#ffffff', { depth: 568, outline: '#2a6a94', olw: 5 });
  rect(878, oy + 346, 40, 26, '#ffffff', { r: 6, ink: true, stroke: INK, lw: 1.4, depth: 568 }); bar(898, oy + 346, 14, 3, 0, INK, { depth: 568 }); bar(880, oy + 334, 40, 3, 80, INK, { depth: 568 });
  const ids = [['hiker1', 500, 1.4], ['hiker2', 400, 1.35], ['van', 790, 1.2], ['cableGirl', 900, 1.35]].map(([b, x, s], i) => castIn(S, b, { x: 640 + (i - 1.5) * 60, y: 830, scale: s, facing: x < 640 ? 'left' : 'right', expression: 'happy', ...(b === 'van' ? V_TRIP : {}) }));
  [500, 400, 790, 900].forEach((x, i) => A(ids[i], 'walk', { to: { x, y: oy + 622 + (i % 2) * 16 }, duration: 1.4 }, t0));
  const [a, b, v, g] = ids;
  // "Let's go!" — sleeves up, off to the climb
  for (const c of [a, b]) { A(c, 'turn', { facing: 'left' }, t0 + 1.5); expr(c, 'fierce', t0 + 1.6); A(c, 'cheer', { duration: 1.2 }, t0 + 1.7); A(c, 'walk', { to: { x: -120, y: oy + 560 }, duration: 2.4 }, t0 + 3.0); }
  A(v, 'turn', { facing: 'right' }, t0 + 1.5); A(g, 'turn', { facing: 'left' }, t0 + 1.5);
  expr(v, 'neutral', t0 + 1.6); expr(g, 'neutral', t0 + 1.6);
  cut(S);
  story(oy, t0, dur, '#ffd98a', 0.14);
  tag('CHUYẾN LEO NÚI', t0, dur, '#c0702a');
  popK('XUNG PHONG!', 400, 450, 52, '#e0504a', [[t0 + 1.7, t0 + 3.0]], { olw: 9 });
  sfx('s_clap', 1.7, 0.5);
  hold(3.6);
  // The silent deal
  cut(S, 845, 560, 2.0);
  popK('…', 640, 110, 80, '#4a5668', [[T, T + 1.1]]);
  for (const c of [v, g]) A(c, 'nod', { duration: 1.1 }, T + 1.1);
  popK('gật.', 640, 120, 46, '#4fa3d1', [[T + 1.1, T + 2.0]]);
  hold(2.1);
  cut(S);
  for (const c of [v, g]) { A(c, 'turn', { facing: 'right' }); A(c, 'walk', { to: { x: c === v ? 1120 : 1230, y: oy + 560 }, duration: 1.5 }); expr(c, 'happy'); }
  hold(1.5);
}
{
  // 6c: split screen
  const S = newSet('split6'), oy = S.oy, t0 = T, dur = 6.2, end = t0 + dur;
  // Left: the slope
  rect(0, oy, 640, H, '#ffe0b8');
  circle(110, oy + 120, 50, '#ffd23f', { ink: true });
  poly([[0, oy + 720], [0, oy + 610], [140, oy + 560], [300, oy + 450], [420, oy + 380], [560, oy + 230], [640, oy + 180], [640, oy + 720]], '#b98a5e', { ink: true });
  for (let k = 0; k < 4; k++) for (let i = 0; i < 7; i++) {
    const p = ((i * 4 + (3 - k)) % 28) / 28, x = 620 - p * 600, y = oy + 250 + p * 430 + ((i * 53) % 60);
    if (x > 20) blobs([[x, y, 13], [x + 14, y + 4, 9]], '#9a7048', { when: cycle(t0, end, 0.16, 4, k) }, 2);
  }
  const c1 = castIn(S, 'hiker1', { x: 440, y: 430, scale: 1.45, facing: 'right', expression: 'scared' });
  const c2 = castIn(S, 'hiker2', { x: 240, y: 560, scale: 1.4, facing: 'right', expression: 'sad' });
  for (const [c, x, y] of [[c1, 440, 430], [c2, 240, 560]]) {
    A(c, 'tremble', { duration: dur }, t0);
    for (let n = 0; n < 5; n++) { A(c, 'move', { to: { x: x + 14, y: oy + y - 12 }, duration: 0.5, easing: 'easeOut' }, t0 + n * 1.2); A(c, 'move', { to: { x, y: oy + y }, duration: 0.6, easing: 'easeIn' }, t0 + n * 1.2 + 0.55); }
  }
  for (let i = 0; i < 26; i++) for (let k = 0; k < 3; k++) { const left = i % 2; drop((left ? 170 : 380) + ((i * 43) % 150), oy + (left ? 380 : 250) + ((i * 29) % 70) + k * 34, 0.7, { depth: 900, when: cycle(t0 + 0.4, end, 0.1, 3, (k + i) % 3) }); }
  // Right: the cabin, scenery sliding past
  rect(640, oy, 640, H, '#bfe8ff');
  for (let k = 0; k < 6; k++) {
    const w = cycle(t0, end, 0.2, 6, k), f = k / 6;
    for (let i = 0; i < 3; i++) { const x = 700 + ((i * 260 + (1 - f) * 260) % 560), y = oy + 130 + ((i * 71) % 100) + f * 60; if (x < 1210) cloud(x, y, 0.75, '#ffffff', { when: w }); }
    for (let i = 0; i < 4; i++) { const x = 650 + i * 190 - f * 190, y = oy + 610 + f * 20; if (x > 660 && x < 1240) poly([[Math.max(642, x - 90), oy + 720], [x, y], [Math.min(1280, x + 90), oy + 720]], '#7fb98a', { ink: true, when: w }); }
  }
  bar(642, oy + 250, 730, 5, 66, '#3b3b48');
  rect(942, oy + 110, 8, 120, '#3b3b48');
  rect(780, oy + 222, 340, 320, '#e0504a', { r: 40, ink: true });
  rect(806, oy + 250, 288, 190, '#e8f6ff', { r: 22, ink: true });
  const v = castIn(S, 'van', { x: 870, y: 462, scale: 1.15, facing: 'right', expression: 'happy', holding: 'boba', ...V_TRIP });
  const g = castIn(S, 'cableGirl', { x: 1020, y: 485, scale: 1.2, facing: 'left', expression: 'happy' });
  for (const c of [v, g]) A(c, 'sit', { duration: 8 }, t0);
  rect(782, oy + 440, 336, 100, '#e0504a', { r: 30, depth: 600 }); rect(782, oy + 436, 336, 10, '#b8382f', { depth: 601 });
  text(950, oy + 492, 'CÁP TREO', 30, '#ffffff', { depth: 602 });
  A(v, 'nod', { duration: 2 }, t0 + 0.8); A(g, 'gesture', { duration: 1.6 }, t0 + 2.4);
  phone(946, oy + 372, 26, 44, { depth: 603, when: [[t0 + 2.2, end]] });
  for (const a of [2.9, 4.2]) { sparkle(958, oy + 372, 70, '#ffffff', { ink: true, depth: 604, when: [[t0 + a, t0 + a + 0.15]] }); rect(806, oy + 250, 288, 190, '#ffffff', { opacity: 0.5, depth: 604, when: [[t0 + a, t0 + a + 0.1]] }); }
  rect(636, oy, 8, H, '#3b3b48', { depth: 5000 });
  cut(S);
  story(oy, t0, dur, '#ffd98a', 0.1);
  const j = jitter(t0 + 0.5, end, 0.1);
  [-3, 3].forEach((d, k) => popK('hộc… hộc…', 250 + d, 270, 48, '#b8482f', j[k], { olw: 8 }));
  popK('♪ la la la', 1120, 180, 38, '#3f8ab8', cycle(t0 + 0.8, end, 0.7, 2, 0));
  popK('tách!', 1130, 330, 36, '#e0702a', [[t0 + 2.9, t0 + 3.5], [t0 + 4.2, t0 + 4.8]]);
  popK('LEO NÚI', 200, 618, 40, '#ffffff', [[t0, end]], { outline: '#7a4a2a', olw: 8 });
  popK('CÁP TREO', 1080, 618, 40, '#ffffff', [[t0, end]], { outline: '#2a6a94', olw: 8 });
  hold(dur);
}
{
  // 6d: the summit
  const S = newSet('summit'), oy = S.oy, t0 = T, dur = 5.0;
  hills(oy, 0, W, oy + 560, { peaks: [[180, 420, 190, '#a9cfc4'], [1050, 520, 240, '#a9cfc4']] });
  for (const [x, y, k] of [[180, 170, 1.1], [620, 120, 0.9], [1060, 180, 1.2]]) cloud(x, oy + y, k, '#ffffff');
  poly([[0, oy + 720], [60, oy + 620], [260, oy + 530], [1280, oy + 520], [1280, oy + 720]], '#9ac07a', { ink: true });
  rect(1060, oy + 330, 10, 200, '#8a5a36', { ink: true }); poly([[1070, oy + 335], [1180, oy + 365], [1070, oy + 395]], '#d9302a', { ink: true }); text(1104, oy + 366, '★', 26, '#ffd23f');
  text(1065, oy + 560, 'ĐỈNH', 30, '#4a6b3a');
  blobs([[740, oy + 575, 56], [810, oy + 580, 48], [900, oy + 575, 54]], '#a9a79c');
  const v = castIn(S, 'van', { x: 760, y: 545, scale: 1.35, facing: 'left', expression: 'happy', holding: 'boba', ...V_TRIP });
  const g = castIn(S, 'cableGirl', { x: 900, y: 545, scale: 1.5, facing: 'left', expression: 'happy' });
  for (const c of [v, g]) A(c, 'sit', { duration: 8 }, t0);
  A(v, 'wave', { duration: 3.2 }, t0 + 1.6); A(g, 'wave', { duration: 3.0 }, t0 + 1.8);
  const c1 = castIn(S, 'hiker1', { x: 120, y: 900, scale: 1.5, facing: 'right', expression: 'scared' });
  const c2 = castIn(S, 'hiker2', { x: 20, y: 960, scale: 1.45, facing: 'right', expression: 'sad' });
  A(c1, 'move', { to: { x: 340, y: oy + 655 }, duration: 1.6, easing: 'easeOut' }, t0); A(c2, 'move', { to: { x: 210, y: oy + 690 }, duration: 1.9, easing: 'easeOut' }, t0);
  for (const c of [c1, c2]) A(c, 'tremble', { duration: 5 }, t0);
  expr(c1, 'surprised', t0 + 2.2); expr(c2, 'angry', t0 + 2.5);
  for (let i = 0; i < 10; i++) drop(200 + ((i * 37) % 200), oy + 440 + ((i * 23) % 80), 0.8, { depth: 1000, when: cycle(t0 + 1, t0 + dur, 0.14, 3, i % 3) });
  cut(S);
  story(oy, t0, dur, '#ffd98a', 0.14);
  hold(1.6);
  say(v, 'Ủa, tới rồi hả?', 2.2);
  popK('?!', 330, 360, 84, '#e0504a', [[T + 0.6, T + 2.4]], { olw: 10 });
  sfx('s_scratch', 0.6, 0.4);
  hold(3.4);
}
{
  // 6e: water everywhere
  const t0 = T;
  atTable(640, 450, 1.8);
  expr(hP, 'surprised'); expr(vP, 'happy');
  hold(0.5);
  expr(hP, 'happy'); A(hP, 'tremble', { duration: 2 });
  for (let i = 0; i < 30; i++) for (let k = 0; k < 4; k++) {
    const p = ((k + (i % 4)) % 4) / 4 + 0.1, x = 535 + p * (70 + ((i * 31) % 80)), y = py0 + 446 + ((i * 17) % 50) - 20 - p * 26 + p * p * 80;
    drop(x, y, 0.45 + (i % 3) * 0.15, { depth: 900, when: cycle(T, T + 0.9, 0.09, 4, k) });
  }
  popK('PHỤT!', 470, 110, 70, '#3f8ab8', [[T, T + 1.0]], { olw: 10 });
  popK('ha ha ha ha', 500, 130, 44, '#e0702a', [[T + 1.1, T + 2.2]]);
  A(vP, 'cheer', { duration: 1.0 }, T + 0.6);
  sfx('s_pop', 0, 0.7);
  hold(2.3);
}

// Cảnh 7 — Tuổi thơ "nghịch như quỷ" (1:35–2:00)
mark('c7');
const kids = [
  { build: 'regular', hair: 'spiky', outfit: 'plain', colors: { skin: '#e9b98f', hair: '#3b2a20', shirt: '#d9c29a', pants: '#8a6a4a' } },
  { build: 'round', hair: 'buzz', outfit: 'plain', colors: { skin: '#f2c9a0', hair: '#3b2a20', shirt: '#b8c79a', pants: '#6b5a42' } },
  { build: 'slim', hair: 'bob', outfit: 'dress', colors: { skin: '#f3cdb0', hair: '#4a3222', shirt: '#e0b09a', pants: '#b8806a' } },
  { build: 'chubby', hair: 'short', outfit: 'plain', colors: { skin: '#e0ac80', hair: '#2b1e19', shirt: '#a9b8c2', pants: '#5a6270' } },
  { build: 'regular', hair: 'tuft', outfit: 'overalls', colors: { skin: '#f0c39c', hair: '#3b2a20', shirt: '#e6d29a', pants: '#8a7a52' } },
];
kids.forEach((k, i) => { BASE[`kid${i}`] = k; });
{
  // 7a: the commander on her rock
  const S = newSet('gang'), oy = S.oy, t0 = T, dur = 4.8;
  hamlet(oy);
  tree(760, oy + 500, 1.0, '#a8b86a');
  blobs([[640, oy + 600, 92], [560, oy + 630, 64], [724, oy + 626, 70], [640, oy + 650, 90]], '#a89a82');
  ellipse(626, oy + 552, 40, 10, '#c2b49a');
  const v = castIn(S, 'vanKid', { x: 640, y: 530, scale: 1.2, facing: 'right', expression: 'fierce', holding: 'stick' });
  bandaid(634, oy + 520, { depth: 540 }); bandaid(652, oy + 514, { depth: 540 });
  A(v, 'cheer', { duration: 1.6 }, t0 + 0.5); A(v, 'wave', { duration: 2 }, t0 + 2.4);
  [[180, 600, 1.05], [320, 636, 1.1], [470, 655, 1.0], [850, 650, 1.1], [1060, 610, 1.05]].forEach(([x, y, s], i) => {
    const k = castIn(S, `kid${i}`, { idSuffix: 'a', x, y, scale: s * 0.95, facing: x < 640 ? 'right' : 'left', expression: 'happy' });
    A(k, 'cheer', { duration: 1.2 }, t0 + 1.2 + i * 0.1); A(k, 'jump', { duration: 0.8 }, t0 + 2.8 + i * 0.12);
  });
  cut(S, 640, 400, 1.08);
  story(oy, t0, dur, SEPIA, 0.22);
  tag('HỒI NHỎ…', t0, dur, '#8a5a2a');
  popK('XÔNG LÊN!', 640, 190, 72, '#c0482a', [[t0 + 2.4, t0 + 4.2]], { olw: 11 });
  popK('DẠ RÕ!!!', 250, 320, 40, '#8a5a2a', [[t0 + 2.9, t0 + 4.5]]);
  popK('DẠ RÕ!!!', 1040, 320, 40, '#8a5a2a', [[t0 + 3.0, t0 + 4.5]]);
  musicBed('m_kid', 0.18); sfx('s_clap', 2.8, 0.6);
  hold(dur);
}
{
  // 7b: up the tree
  const S = newSet('climb'), oy = S.oy, t0 = T, dur = 4.0;
  hamlet(oy);
  tree(640, oy + 640, 4.0, '#a8b86a');
  // The branch she ends up on
  poly([[660, oy + 330], [940, oy + 290], [960, oy + 302], [940, oy + 314], [660, oy + 372]], '#8a5a3a', { ink: true });
  blobs([[965, oy + 280, 34], [1000, oy + 300, 26], [940, oy + 270, 22]], '#a8b86a');
  const v = castIn(S, 'vanKid', { x: 250, y: 650, scale: 1.1, facing: 'right', expression: 'fierce' });
  A(v, 'run', { to: 590, duration: 0.8 }, t0);
  [[660, 520], [610, 440], [670, 370], [760, 335], [850, 322]].forEach(([x, y], i) => A(v, 'move', { to: { x, y: oy + y }, duration: 0.17, easing: 'easeOut' }, t0 + 0.85 + i * 0.19));
  A(v, 'sit', { duration: 3 }, t0 + 1.85); expr(v, 'happy', t0 + 1.85); A(v, 'wave', { duration: 1.5 }, t0 + 2.3);
  for (let i = 0; i < 10; i++) for (let n = 0; n < 6; n++) { const a = t0 + 1.0 + i * 0.1 + n * 0.16; ellipse(520 + ((i * 83) % 420), oy + 350 + ((i * 41) % 90) + n * 40, 9, 5, '#a8b86a', { ink: true, stroke: INK, lw: 1, depth: 2000, when: [[a, a + 0.16]] }); }
  cut(S, 660, 380, 1.0);
  story(oy, t0, dur, SEPIA, 0.22);
  popK('VỌT!', 430, 300, 66, '#c0482a', [[t0 + 0.9, t0 + 1.7]], { olw: 10 });
  popK('hí hí', 990, 170, 40, '#8a5a2a', [[t0 + 2.2, t0 + dur]]);
  sfx('s_boing', 0.9, 0.5);
  hold(dur);
}
{
  // 7c: the snake
  const S = newSet('snake'), oy = S.oy, t0 = T, dur = 8.4;
  hamlet(oy);
  bush(1180, oy + 560, 1.2, '#a8b86a'); bush(60, oy + 540, 1.0, '#a8b86a');
  const ks = [[250, 620, 'right'], [370, 660, 'right'], [480, 620, 'right'], [840, 650, 'left'], [960, 620, 'left']].map(([x, y, f], i) => castIn(S, `kid${i}`, { idSuffix: 'b', x, y, scale: 1.05, facing: f, expression: 'happy' }));
  const v = castIn(S, 'vanKid', { x: 1380, y: 690, scale: 1.45, facing: 'left', expression: 'happy', holding: 'snake' });
  cut(S, 640, 400, 1.08);
  story(oy, t0, dur, SEPIA, 0.2);
  A(v, 'walk', { to: 665, duration: 2.0 });
  popK('♪ tung tăng ♪', 900, 300, 40, '#8a5a2a', cycle(t0, t0 + 2.0, 0.5, 2, 0));
  hold(2.1);
  // Close: she swings it, delighted
  const S2 = newSet('snakeClose'), o2 = S2.oy, c0 = T;
  rect(0, o2, W, H, '#f6dfa8');
  for (let i = 0; i < 12; i++) poly([[620, o2 + 400], [620 + Math.sin(i * 0.524) * 1200, o2 + 400 - Math.cos(i * 0.524) * 1200], [620 + Math.sin(i * 0.524 + 0.22) * 1200, o2 + 400 - Math.cos(i * 0.524 + 0.22) * 1200]], '#fbeec8', { when: [[c0, c0 + 2.4]] });
  const vc = castIn(S2, 'vanKid', { idSuffix: 'c', x: 540, y: 720, scale: 3.6, facing: 'right', expression: 'happy', holding: 'snake' });
  A(vc, 'wave', { duration: 2.4 }, c0);
  cut(S2);
  story(o2, c0, 2.4, SEPIA, 0.12);
  popK('Coi nè coi nè!', 960, 160, 54, '#c0482a', [[c0 + 0.3, c0 + 2.4]], { olw: 9 });
  popK('lủng lẳng', 1010, 560, 34, '#4a8a3a', cycle(c0, c0 + 2.4, 0.4, 2, 0));
  popK('(hồi đó chưa biết sợ — đừng bắt chước)', 930, 600, 24, '#6b4a2a', [[c0, c0 + 2.4]], { olw: 4 });
  hold(2.4);
  // One frozen second, then chaos
  inSet(S);
  cut(S, 640, 400, 1.08);
  const f0 = T;
  ks.forEach((k) => { expr(k, 'surprised', f0 - 0.1); });
  for (const [x, y] of [[250, 620], [370, 660], [480, 620], [840, 650], [960, 620]]) text(x, oy + y - 175, '!', 54, '#e0302a', { depth: 2500, when: [[f0, f0 + 0.8]], outline: '#ffffff', olw: 8 });
  popK('(hồi đó chưa biết sợ — đừng bắt chước)', 930, 600, 24, '#6b4a2a', [[f0, f0 + 4.0]], { olw: 4 });
  ks.forEach((k, i) => { const a = f0 + 0.85 + (i % 3) * 0.08; expr(k, 'scared', a - 0.1); A(k, 'run', { to: { x: i < 3 ? -260 - i * 60 : 1500 + i * 50, y: oy + 600 + ((i * 47) % 100) }, duration: 1.5 }, a); });
  const j = jitter(f0 + 0.85, f0 + 2.7, 0.06);
  [-7, 7].forEach((d, k) => popK('ÁÁÁÁÁ!!!', 640 + d, 170 - d, 100, '#e0302a', j[k], { olw: 14 }));
  // Flip-flops take flight, dust behind
  for (let i = 0; i < 9; i++) for (let n = 0; n < 14; n++) {
    const a = f0 + 0.9 + (i % 4) * 0.09 + n * 0.09, dir = i < 5 ? -1 : 1, p = n / 13;
    const x = (i < 5 ? 250 + i * 60 : 800 + (i - 5) * 60) + dir * p * (90 + i * 22) * -0.7, y = oy + 610 - Math.sin(p * Math.PI) * (190 + ((i * 47) % 130)) + p * 40, when = [[a, n === 13 ? t0 + dur + 3 : a + 0.09]];
    const r = p * 9 + i, cs = Math.cos(r), sn = Math.sin(r), pt = (u, w) => [x + u * cs - w * sn, y + u * sn + w * cs];
    poly([pt(-17, -6), pt(-8, -9), pt(12, -8), pt(18, 0), pt(12, 8), pt(-8, 9), pt(-17, 6)], ['#4f9ad1', '#e0645a', '#5aa64a'][i % 3], { ink: true, stroke: INK, lw: 1.6, depth: 2000, when });
    poly([pt(-2, -7), pt(9, -1), pt(9, 1), pt(-2, 7), pt(4, 0)], '#ffffff', { depth: 2001, when });
  }
  for (let i = 0; i < 12; i++) for (let k = 0; k < 2; k++) circle((i < 6 ? 60 + i * 80 : 700 + (i - 6) * 90) + k * 12, oy + 640 + (i % 3) * 18, 18 + k * 5, '#f3e2b8', { opacity: 0.8, depth: 2200, when: cycle(f0 + 1.0, f0 + 2.6, 0.14, 2, k) });
  expr(v, 'surprised', f0 + 2.0); A(v, 'turn', { facing: 'right' }, f0 + 2.4); A(v, 'turn', { facing: 'left' }, f0 + 2.9);
  popK('Ủa?', 650, 330, 50, '#8a5a2a', [[f0 + 2.9, f0 + 3.9]]);
  // Extend the tint over the second half
  inSet(S); story(oy, t0 + dur - 0.01, 2, SEPIA, 0.2);
  sfx('s_rumble', 0.85, 0.5);
  hold(4.0);
}
{
  // 7d: tiny woman, giant legend
  const t0 = T, dur = 7.4;
  musicBed('m_main', 0.16);
  atTable(640, 420, 1.4);
  expr(hP, 'surprised', t0); expr(hP, 'scared', t0 + 1.6); expr(vP, 'happy', t0);
  A(vP, 'gesture', { duration: 2 }, t0);
  const tw = [[t0, t0 + dur]];
  // Vân's bubble with the commander in it
  for (const [x, y, r] of [[800, 384, 7], [820, 362, 11]]) circle(x, py0 + y, r, '#ffffff', { ink: true, depth: 100, when: tw });
  const bb = [[800, 250, 62], [870, 218, 74], [960, 216, 76], [1030, 258, 64], [970, 300, 64], [870, 302, 64]];
  for (const [x, y, r] of bb) circle(x, py0 + y, r + 3, INK, { depth: 100, when: tw });
  for (const [x, y, r] of bb) circle(x, py0 + y, r, '#f6e2b4', { depth: 101, when: tw });
  rect(800, py0 + 220, 230, 90, '#f6e2b4', { depth: 101, when: tw });
  blobs([[915, py0 + 338, 34], [880, py0 + 346, 24], [948, py0 + 346, 24]], '#a89a82', { depth: 102, when: tw });
  const mini = castIn(S_P, 'vanKid', { idSuffix: 'mini', x: 915, y: 322, scale: 0.95, facing: 'left', expression: 'fierce', holding: 'stick', visible: false });
  // The bubble's depths stay below the little commander's feet line (322) so it draws in front of it.
  SHOW(mini, t0); HIDE(mini, t0 + dur); A(mini, 'cheer', { duration: dur }, t0);
  // The bead of sweat
  const sweat = [[t0 + 1.6, t0 + dur]];
  drop(444, py0 + 405, 2.0, { depth: 3000, when: sweat });
  narrateK(['"Hôm đó Hoàng rút ra một bài học:', 'tuyệt đối đừng đánh giá Vân qua chiều cao."'], t0 + 0.8, [2.9, 3.4]);
  hold(dur);
  expr(hP, 'happy');
}

// Cảnh 8 — Thời gian trôi (2:00–2:12)
mark('c8');
{
  const t0 = T, spin = 4.6, end = t0 + 6.6;
  // Clock: from scene 3 it read 15:50; now it spins 16:00 -> 20:10
  wallClock(4, 0, [[plateT, t0]]);
  const N = 46;
  inSet(S_P);
  for (let i = 0; i <= N; i++) { const hh = 4 + (4.2 * i) / N, a = t0 + 0.3 + (spin * i) / N; wallClock(Math.floor(hh), (hh % 1) * 60, [[i ? a : t0, i === N ? 9999 : a + spin / N]]); }
  // Window light
  const arch = (fill, when, o = {}) => poly([...Array.from({ length: 13 }, (_, i) => { const a = Math.PI * (i / 12); return [640 - Math.cos(a) * 160, py0 + 260 - Math.sin(a) * 134]; }), [800, py0 + 384], [480, py0 + 384]], fill, { ink: true, when, ...o });
  const skyline = (c, lit, when) => {
    for (const [x, hh] of [[520, 110], [580, 150], [660, 90], [730, 130]]) rect(x, py0 + 384 - hh, 50, hh, c, { ink: true, when });
    for (const [x, y] of [[535, 300], [600, 270], [745, 290], [676, 320], [596, 330]]) rect(x, py0 + y, 14, 18, lit, { when });
    rect(634, py0 + 126, 12, 258, '#ffffff', { when });
  };
  const day = [[0, t0 + 1.7]], dusk = [[t0 + 1.7, t0 + 3.3]], night = [[t0 + 3.3, 9999]];
  arch('#bfe8ff', day); circle(560, py0 + 200, 26, '#ffd23f', { ink: true, when: day }); skyline('#e9b38a', '#fff6d8', day);
  arch('#f7a65a', dusk); circle(560, py0 + 330, 30, '#e0502a', { ink: true, when: dusk }); skyline('#b8684a', '#ffe27a', dusk);
  arch('#2c3560', night); circle(560, py0 + 190, 16, '#fff4c2', { when: night }); skyline('#3f4a78', '#ffe27a', night);
  for (const x of [506, 712]) { rect(x, py0 + 290, 6, 94, '#20263f', { when: night }); circle(x + 3, py0 + 286, 12, '#ffe9a0', { when: night }); circle(x + 3, py0 + 286, 26, '#ffe9a0', { opacity: 0.3, when: night }); }
  // Plates: full, then empty
  for (const x of PLATES) {
    springIn(plateT + (x > 640 ? 0.3 : 0), t0 + 0.9, (k, when) => pastaPlate(x, TOP - 2, 0.62 * k, { depth: FY + 30, when }));
    pastaPlate(x, TOP - 2, 0.62, { depth: FY + 30, empty: true, when: [[t0 + 0.9, 9999]] });
  }
  // Back tables and their chairs, going up one by one
  const flips = [[190, 0], [1090, 0.9], [190, 1.8], [1090, 2.7]];
  for (const x of [190, 1090]) backTable(x);
  flips.forEach(([x, d], i) => {
    const dir = i < 2 ? 1 : -1, cx = x - dir * 78, at = t0 + 0.9 + d;
    backChair(cx, dir, [[0, at]]);
    flippedChair(x - dir * 36, dir, [[at, 9999]]);
    cue('s_pop', at, 0.4);
  });
  const st = castIn(S_P, 'staff', { x: 60, y: 528, scale: 1.25, facing: 'right', visible: false });
  SHOW(st, t0 + 0.4); A(st, 'walk', { to: 120, duration: 0.5 }, t0 + 0.4);
  A(st, 'run', { to: 1000, duration: 0.75 }, t0 + 1.1); A(st, 'run', { to: 290, duration: 0.75 }, t0 + 1.95); A(st, 'run', { to: 1180, duration: 0.75 }, t0 + 2.85);
  expr(st, 'sad', t0 + 4.0); A(st, 'turn', { facing: 'left' }, t0 + 4.0);
  HIDE(st, end);
  cut(S_P);
  // Still talking, hands all over the place
  for (let n = 0; n < 4; n++) { A(vP, 'gesture', { duration: 0.8 }, t0 + n * 1.6); A(hP, 'gesture', { duration: 0.8 }, t0 + 0.8 + n * 1.6); }
  A(vP, 'cheer', { duration: 0.7 }, t0 + 3.0); A(hP, 'nod', { duration: 1.2 }, t0 + 4.4);
  popK('blah blah', 430, 350, 30, '#3f6296', cycle(t0, end, 0.5, 2, 0));
  popK('blah blah blah', 860, 370, 30, '#a05ab8', cycle(t0, end, 0.5, 2, 1));
  popK('16:00', 905, 310, 30, '#d9413a', [[t0, t0 + 1.0]]); popK('20:00+', 905, 310, 34, '#d9413a', [[t0 + 4.9, end]]);
  subK('"Hẹn 4 giờ. Về lúc hơn 8 giờ.', t0 + 2.4, 3.8);
  sfx('s_tick', 0, 0.4, { loop: true, len: spin }); sfx('s_ff', 0.2, 0.4);
  hold(6.6);
}
{
  // The parking lot, one scooter each
  const S = newSet('lot'), oy = S.oy, t0 = T, dur = 8.4;
  rect(0, oy, W, H, '#2c3560');
  circle(1120, oy + 110, 44, '#fff4c2');
  for (let i = 0; i < 20; i++) circle(40 + ((i * 233) % 1200), oy + 30 + ((i * 67) % 200), 2.5, '#fff4c2');
  rect(330, oy + 150, 620, 330, '#b9745a', { ink: true });
  rect(430, oy + 180, 420, 64, '#2f6d3c', { r: 12, ink: true }); text(640, oy + 214, 'PASTA PARADISE', 34, '#f6e7c8');
  rect(580, oy + 290, 120, 190, '#6b4226', { ink: true }); for (const x of [370, 760]) rect(x, oy + 290, 150, 110, '#ffe9a0', { r: 6, ink: true });
  rect(0, oy + 478, W, 250, '#5a6078');
  for (const x of [120, 1160]) { rect(x, oy + 190, 10, 300, '#20263f', { ink: true }); circle(x + 5, oy + 184, 20, '#ffe9a0', { ink: true }); poly([[x - 12, oy + 196], [x + 22, oy + 196], [x + 130, oy + 560], [x - 120, oy + 560]], '#ffe9a0', { opacity: 0.18 }); }
  for (const x of [300, 640, 980]) bar(x, oy + 700, 90, 6, 0, '#e6e8f0');
  const h = castIn(S, 'hoangP', { idSuffix: 'lot', x: 372, y: 610, scale: 1.5, facing: 'right', expression: 'happy' });
  const v = castIn(S, 'vanP', { idSuffix: 'lot', x: 890, y: 610, scale: 1.1, facing: 'left', expression: 'happy' });
  for (const c of [h, v]) A(c, 'sit', { duration: 10 }, t0);
  scooter(366, oy + 610, 1.25, { depth: 616, color: '#d9413a' });
  // Hers points the other way: mirrored by hand
  const s = 1.0, x = 896, fy = oy + 610, d = 616, col = '#d9413a';
  for (const wx of [80, -90]) { circle(x + wx * s, fy + 34 * s, 30 * s, '#2b2d33', { ink: true, depth: d - 2 }); circle(x + wx * s, fy + 34 * s, 12 * s, '#c9ccd2', { depth: d - 2 }); }
  poly([[x + 120 * s, fy - 4 * s], [x - 40 * s, fy - 4 * s], [x - 70 * s, fy + 30 * s], [x + 110 * s, fy + 30 * s]], col, { ink: true, depth: d - 1 });
  poly([[x - 36 * s, fy + 30 * s], [x - 54 * s, fy - 40 * s], [x - 70 * s, fy - 78 * s], [x - 100 * s, fy - 80 * s], [x - 104 * s, fy - 40 * s], [x - 112 * s, fy + 30 * s]], col, { ink: true, depth: d + 1 });
  rect(x - 112 * s, fy - 90 * s, 52 * s, 10 * s, '#2b2d33', { r: 4, depth: d + 1 }); circle(x - 112 * s, fy - 60 * s, 9 * s, '#fff4c2', { ink: true, depth: d + 1 });
  A(h, 'wave', { duration: 7.4 }, t0 + 0.4); A(v, 'wave', { duration: 7.0 }, t0 + 0.8);
  cut(S, 640, 420, 1.15);
  say(h, 'Vân về cẩn thận nha!', 1.8, { at: t0 + 0.4 }); say(v, 'Bye Hoàng!', 1.6, { at: t0 + 2.6 });
  subK('Pasta thì hết từ lâu, chuyện thì chưa."', t0 + 3.9, 3.9);
  for (const [hx, hy, hs, a] of [[600, 420, 12, 2.6], [640, 380, 16, 3.0], [690, 410, 12, 3.4]]) heart(hx, oy + hy, hs, '#f2a0b8', { depth: 2500, when: [[t0 + a, t0 + dur]] });
  fadeK('#000000', 0, 1, t0 + dur - 0.6, 0.6, 99000);
  hold(dur);
}

// ======================= Hồi 3 — Từ giờ Hoàng chở =======================

// Bridge (between scenes 8 and 9): a few more dates, three strolls in three outfits
mark('bridge');
{
  const S = newSet('strolls'), oy = S.oy, t0 = T, BEAT = 1.7, end = t0 + BEAT * 3;
  Object.assign(BASE, {
    hS0: { ...BASE.hoang, outfit: 'plain', colors: { ...BASE.hoang.colors, shirt: '#8fc98a' } },
    vS0: { ...BASE.van, outfit: 'dress', colors: { ...BASE.van.colors, shirt: '#ffc9d8', pants: '#f2a0b8' } },
    hS1: { ...BASE.hoang, outfit: 'plain', colors: { ...BASE.hoang.colors, shirt: '#f2e6c8' } },
    vS1: { ...BASE.van, colors: { ...BASE.van.colors, shirt: '#9fd0e8', pants: '#5a6a9a' } },
    hS2: { ...BASE.hoang, outfit: 'jacket', colors: { ...BASE.hoang.colors, shirt: '#5a6a9a' } },
    vS2: { ...BASE.van, outfit: 'dress', colors: { ...BASE.van.colors, shirt: '#d8b8f0', pants: '#b08ad8' } },
  });
  const looks = [
    { sky: '#cfeaff', far: '#bfe3b0', walk: '#f0dfc0' },
    { sky: '#ffc98a', far: '#d88a6a', walk: '#e8b08a' },
    { sky: '#2c3560', far: '#1f2748', walk: '#5a6078' },
  ];
  looks.forEach((L, i) => {
    const a = t0 + i * BEAT, when = [[a, i === 2 ? end : a + BEAT]];
    rect(0, oy, W, H, L.sky, { when });
    if (i === 0) { circle(1080, oy + 120, 54, '#ffe27a', { when }); for (const [x, y, k] of [[220, 120, 1.1], [640, 80, 0.8]]) cloud(x, oy + y, k, '#ffffff', { when }); rect(0, oy + 440, W, 140, L.far, { when }); for (const [x, k] of [[120, 1.5], [420, 1.2], [860, 1.4], [1180, 1.6]]) tree(x, oy + 570, k, '#79bf6a', { when }); }
    if (i === 1) { circle(900, oy + 400, 110, '#ff8a5a', { when }); rect(0, oy + 420, W, 160, '#7ab0c8', { when }); for (let n = 0; n < 8; n++) rect(800 + ((n * 37) % 160) - n * 4, oy + 436 + n * 17, 90 - n * 6, 5, '#ffd9a0', { r: 2, when }); for (let n = 0; n < 12; n++) rect(n * 110 + 20, oy + 520, 10, 60, '#8a5a4a', { ink: true, when }); rect(0, oy + 512, W, 12, '#8a5a4a', { ink: true, when }); }
    if (i === 2) {
      circle(1100, oy + 100, 40, '#fff4c2', { when }); for (let n = 0; n < 18; n++) circle(40 + ((n * 233) % 1200), oy + 30 + ((n * 67) % 170), 2.5, '#fff4c2', { when });
      for (let n = 0; n < 8; n++) { const h = 170 + ((n * 97) % 170); rect(n * 165 - 10, oy + 575 - h, 140, h, L.far, { when }); for (let r = 0; r < Math.floor(h / 48); r++) for (let c = 0; c < 3; c++) if ((n + r * 2 + c) % 3) rect(n * 165 + 10 + c * 40, oy + 590 - h + r * 46, 22, 26, '#ffe9a0', { r: 3, when }); }
      for (const x of [200, 1080]) { rect(x, oy + 300, 10, 290, '#20263f', { ink: true, when }); circle(x + 5, oy + 296, 22, '#ffe9a0', { ink: true, when }); }
    }
    rect(0, oy + 575, W, 150, L.walk, { when });
    const h = castIn(S, 'hS' + i, { x: 440, y: 615, scale: 1.6, facing: 'right', expression: 'happy', visible: false });
    const v = castIn(S, 'vS' + i, { x: 610, y: 615, scale: 1.36, facing: 'right', expression: 'happy', visible: false });
    for (const c of [h, v]) { SHOW(c, a); HIDE(c, a + BEAT - (i === 2 ? 0 : 0.01)); }
    A(h, 'walk', { to: 610, duration: BEAT }, a); A(v, 'walk', { to: 780, duration: BEAT }, a);
    for (const [hx, hy, hs, d] of [[560, 340, 12, 0.5], [620, 300, 17, 0.8], [690, 330, 12, 1.1]]) heart(hx, oy + hy, hs, '#f2a0b8', { depth: 2500, when: [[a + d, a + BEAT]] });
    cue('s_pop', a, 0.3);
  });
  cut(S, 640, 400, 1.12);
  fadeK('#000000', 1, 0, t0, 0.5, 99000);
  subK('Sau đó, Hoàng và Vân đi hẹn hò thêm vài lần nữa.', t0 + 0.5, 4.3);
  hold(BEAT * 3);
}

// Cảnh 9 — Lên level (2:12–2:18)
mark('c9');
{
  const S = newSet('gate'), oy = S.oy, t0 = T;
  musicBed('m_main', 0.18);
  rect(0, oy, W, H, '#cfeaff'); cloud(200, oy + 110, 1.1, '#ffffff'); cloud(560, oy + 80, 0.8, '#ffffff');
  rect(760, oy + 150, 480, 420, '#fde9ef', { ink: true }); poly([[720, oy + 156], [1000, oy + 40], [1280, oy + 156]], '#e0705a', { ink: true });
  rect(960, oy + 340, 120, 230, '#c98b5a', { ink: true }); circle(1062, oy + 456, 7, '#f2c94c', { ink: true });
  for (const x of [800, 1120]) { rect(x, oy + 220, 90, 90, '#bfe3ff', { r: 4, ink: true }); rect(x + 42, oy + 220, 6, 90, '#ffffff'); }
  text(1020, oy + 316, 'NHÀ VÂN', 22, '#c0607a');
  rect(0, oy + 566, W, 160, '#b9bec8'); rect(0, oy + 556, W, 14, '#d5d9e0');
  tree(90, oy + 570, 1.4); bush(660, oy + 566, 0.8); pottedPlant(1180, oy + 600, 1.0);
  const h = castIn(S, 'h9', { x: 440, y: 600, scale: 1.5, facing: 'right', expression: 'happy' });
  const v = castIn(S, 'v9', { x: 1020, y: 580, scale: 1.2, facing: 'left', expression: 'happy' });
  const vr = castIn(S, 'v9', { idSuffix: 'ride', x: 352, y: 597, scale: 1.2, facing: 'right', expression: 'happy', visible: false });
  A(h, 'sit', { duration: 12 }); A(vr, 'sit', { duration: 12 });
  scooter(430, oy + 600, 1.35, { depth: 606, color: '#d9413a' });
  const helmet = (x, y, s, o) => {
    poly([...Array.from({ length: 13 }, (_, i) => { const a = Math.PI * (i / 12); return [x - Math.cos(a) * 34 * s, y - Math.sin(a) * 32 * s]; }), [x + 34 * s, y + 6 * s], [x - 34 * s, y + 6 * s]], '#ff9fbf', { ink: true, ...o });
    rect(x - 36 * s, y - 2 * s, 72 * s, 9 * s, '#ffffff', { r: 4, ink: true, ...o });
    heart(x + 4 * s, y - 16 * s, 8 * s, '#ffffff', { ...o });
  };
  A(v, 'walk', { to: { x: 640, y: oy + 610 }, duration: 1.3 }, t0 + 0.1);
  A(h, 'gesture', { duration: 1.4 }, t0 + 0.8);
  helmet(516, oy + 500, 0.9, { depth: 2000, when: [[t0 + 0.2, t0 + 1.7]] });
  [530, 550, 575, 600].forEach((x, i) => helmet(x, oy + 498, 0.9, { depth: 2000, when: [[t0 + 1.7 + i * 0.08, i === 3 ? t0 + 2.5 : t0 + 1.78 + i * 0.08]] }));
  A(v, 'nod', { duration: 0.7 }, t0 + 1.9);
  HIDE(v, t0 + 2.5); SHOW(vr, t0 + 2.5);
  helmet(356, oy + 474, 1.12, { depth: 598.5, when: [[t0 + 2.5, 9999]] });
  expr(h, 'surprised', t0 + 2.5); expr(h, 'happy', t0 + 3.2); A(h, 'cheer', { duration: 1.2 }, t0 + 3.2);
  cut(S, 560, 400, 1.12);
  sfx('s_pop', 1.7, 0.5); sfx('s_ting', 3.0, 0.8);
  springIn(t0 + 3.0, t0 + 6.2, (k, when) => {
    screenK(640 - 440 * k, 150 - 84 * k, 880 * k, 168 * k, '#2b2350', when, { r: 18 * k, ink: true });
    screenK(640 - 428 * k, 150 - 72 * k, 856 * k, 144 * k, '#4a3d8a', when, { r: 12 * k });
    popK('LEVEL UP!', 640, 150 - 34 * k, 40 * k, '#ffe14d', when, { outline: '#2b2350', olw: 6 });
    popK('ĐƯỢC CHỞ', 590, 150 + 30 * k, 72 * k, '#ffffff', when, { outline: '#2b2350', olw: 8 });
    if (k === 1) { inSet(S); scooter(560 + 290 / 1.12, oy + 400 + (170 - 360) / 1.12, 0.42, { depth: 90000, color: '#ff6b5a', when }); }
  });
  // XP bar filling
  for (let i = 0; i < 10; i++) screenK(330 + i * 62, 246, 56, 18, i < 9 ? '#4fd18a' : '#ffe14d', [[t0 + 3.4 + i * 0.1, t0 + 6.2]], { r: 4, ink: true, depth: 79998 });
  for (let i = 0; i < 12; i++) sparkle(120 + ((i * 197) % 900), oy + 110 + ((i * 89) % 300), 16, '#ffe14d', { ink: true, depth: 78000, when: cycle(t0 + 3.2, t0 + 6.2, 0.3, 2, i % 2) });
  hold(6.2);
}

// Cảnh 10 — Đêm poker (2:18–2:38)
mark('c10');
{
  const S = newSet('poker'), oy = S.oy, t0 = T;
  rect(0, oy, W, H, '#4a3f5e'); rect(0, oy + 520, W, 200, '#3a3048');
  for (let i = 0; i < 13; i++) rect(i * 104, oy, 3, 520, '#443957');
  rect(80, oy + 70, 190, 120, '#2b2437', { r: 8, ink: true }); text(175, oy + 115, 'ĐÊM', 32, '#ffe27a'); text(175, oy + 158, 'POKER', 36, '#ff8fa3');
  rect(1000, oy + 70, 200, 130, '#1d2238', { r: 6, ink: true }); circle(1150, oy + 110, 18, '#fff4c2'); rect(1096, oy + 70, 6, 130, '#6b5a7a');
  // Lamp over the table and its cone
  rect(637, oy, 6, 70, '#2b2437'); poly([[560, oy + 112], [720, oy + 112], [676, oy + 66], [604, oy + 66]], '#3f9a6a', { ink: true });
  poly([[560, oy + 112], [720, oy + 112], [1180, oy + 560], [100, oy + 560]], '#ffe9a0', { opacity: 0.13 });
  const seats = [['pk0', 130, 560], ['pk1', 248, 528], ['pk2', 372, 506], ['h10', 510, 494], ['v10', 632, 494], ['pk3', 764, 500], ['pk6', 888, 506], ['pk4', 1016, 528], ['pk5', 1138, 560]];
  const ids = seats.map(([b, x, y]) => castIn(S, b, { x, y, scale: b === 'h10' ? 1.4 : b === 'v10' ? 1.19 : 1.28, facing: x < 570 ? 'right' : 'left', expression: 'happy' }));
  const [p0, p1, p2, h, v, p3, p6, p4, p5] = ids;
  for (const c of ids) A(c, 'sit', { duration: 30 });
  heart(189, oy + 380, 10, '#ff8fa3', { when: [[0, t0 + 7]] }); heart(1077, oy + 380, 10, '#ff8fa3', { when: [[0, t0 + 7]] });
  // Table
  ellipse(640, oy + 630, 600, 130, '#6b4226', { ink: true, depth: 900 });
  ellipse(640, oy + 618, 570, 116, '#2f8a5a', { ink: true, depth: 901 });
  ellipse(640, oy + 612, 430, 78, '#37986a', { depth: 901 });
  const chips = (x, y, n, c) => { for (let i = 0; i < n; i++) { ellipse(x, oy + y - i * 6, 18, 7, c, { ink: true, stroke: INK, lw: 1.4, depth: 903 }); ellipse(x, oy + y - i * 6, 10, 3.5, '#ffffff', { depth: 903 }); } };
  chips(580, 630, 5, '#e0504a'); chips(624, 640, 7, '#4a7bd0'); chips(668, 632, 4, '#f2c94c'); chips(706, 644, 3, '#e0504a');
  const pc = (x, y, o = {}) => { for (const d of [-9, 9]) poly([[x + d - 13, oy + y - 34 + d * 0.3], [x + d + 13, oy + y - 34 - d * 0.3], [x + d + 13, oy + y - d * 0.3], [x + d - 13, oy + y + d * 0.3]], o.fill ?? '#d9413a', { ink: true, stroke: INK, lw: 1.6, depth: 902, when: o.when }); };
  const spots = [[190, 612], [278, 590], [392, 572], [526, 566], null, [762, 570], [878, 574], [1000, 592], [1090, 612]];
  const FOLD = t0 + 16.0;
  spots.forEach((p, i) => { if (!p) return; pc(p[0], p[1], { when: [[0, i === 3 ? 9999 : FOLD + i * 0.06]] }); if (i !== 3) for (const d of [-16, 16]) poly([[p[0] + d - 20, oy + p[1] + 8], [p[0] + d + 14, oy + p[1] + 4], [p[0] + d + 20, oy + p[1] + 18], [p[0] + d - 14, oy + p[1] + 22]], '#d9413a', { ink: true, stroke: INK, lw: 1.6, depth: 902, when: [[FOLD + i * 0.06, 9999]] }); });
  // Meeting everyone
  cut(S, 640, 400, 1.06);
  sfx('s_cafe', 0, 0.2, { loop: true, len: 18 });
  A(h, 'gesture', { duration: 2 }, t0 + 0.4); A(v, 'wave', { duration: 1.4 }, t0 + 1.0);
  [p0, p1, p2, p3, p6, p4, p5].forEach((c, i) => A(c, 'wave', { duration: 1.4 }, t0 + 1.3 + i * 0.14));
  narrateK(['"Hoàng dẫn Vân đi gặp hội bạn,', 'để Vân biết mình chơi với những người như thế nào."'], t0 + 0.4, [2.6, 3.6]);
  hold(6.8);
  // Faces harden
  [p0, p2, p3, p4, p5].forEach((c) => expr(c, 'fierce')); expr(p1, 'thinking'); expr(p6, 'thinking'); expr(h, 'neutral'); expr(v, 'neutral');
  for (let i = 0; i < 16; i++) { const a = i * 0.393; poly([[640 + Math.sin(a) * 560, oy + 360 - Math.cos(a) * 330], [640 + Math.sin(a + 0.02) * 900, oy + 360 - Math.cos(a + 0.02) * 560], [640 + Math.sin(a - 0.03) * 900, oy + 360 - Math.cos(a - 0.03) * 560]], '#ffffff', { opacity: 0.6, depth: 5000, when: cycle(T, T + 2.2, 0.12, 2, i % 2) }); }
  popK('căng…', 640, 120, 60, '#ffe27a', [[T + 0.2, T + 2.0]], { outline: '#2b2437', olw: 9 });
  sfx('s_tick', 0, 0.5, { loop: true, len: 4.4 });
  hold(2.2);
  // The peek
  const k0 = T;
  showCard(card((x, y) => {
    rect(x, y, W, H, '#2f8a5a'); ellipse(x + 640, y + 420, 560, 260, '#37986a');
    const face = (cx, cy, rot, suit, col) => {
      const cs = Math.cos(rot), sn = Math.sin(rot), p = (u, w) => [cx + u * cs - w * sn, cy + u * sn + w * cs];
      poly([p(-110, -155), p(110, -155), p(110, 155), p(-110, 155)], '#ffffff', { ink: true });
      text(...p(-76, -110), 'A', 60, col); text(...p(-76, -55), suit, 46, col); text(...p(0, 24), suit, 150, col);
    };
    const suits = [['♥', '#d9302a'], ['♠', '#262626']];
    face(x + 520, y + 390, -0.16, ...suits[0]); face(x + 740, y + 380, 0.14, ...suits[1]);
    // His thumb lifting the corner, and the lid of the other hand dropping away
    for (let i = 0; i < 7; i++) {
      const when = [[k0 + (i ? 0.5 + i * 0.07 : 0), k0 + 0.57 + i * 0.07]], dy = i * i * 9;
      for (const [cx, cy, rot] of [[x + 520, y + 390, -0.16], [x + 740, y + 380, 0.14]]) {
        const cs = Math.cos(rot), sn = Math.sin(rot), p = (u, w) => [cx + u * cs - w * sn, cy + dy + u * sn + w * cs];
        poly([p(-112, -157), p(112, -157), p(112, 157), p(-112, 157)], '#d9413a', { ink: true, when });
        poly([p(-94, -139), p(94, -139), p(94, 139), p(-94, 139)], '#f2a09a', { when });
        for (let a = -1; a <= 1; a++) for (let b = -2; b <= 2; b++) poly([p(a * 56, b * 52 - 24), p(a * 56 + 24, b * 52), p(a * 56, b * 52 + 24), p(a * 56 - 24, b * 52)], '#d9413a', { when });
      }
    }
    for (const [a, b] of [[370, 600], [900, 596]]) circle(x + a, y + b, 60, '#f2c9a0', { ink: true });
    for (let i = 0; i < 8; i++) sparkle(x + 300 + i * 100, y + 120 + (i % 3) * 40, 26, '#ffe14d', { ink: true, when: cycle(k0 + 1.0, k0 + 2.2, 0.2, 2, i % 2) });
  }), 2.2);
  sfx('s_ting', -1.0, 0.7);
  // Hoàng leaks everything, Vân nothing
  inSet(S);
  cut(S, 571, 420, 2.5);
  const e0 = T;
  expr(h, 'surprised', e0 - 0.1); expr(v, 'neutral', e0 - 0.1);
  A(h, 'tremble', { duration: 4.2 }, e0 + 0.3); expr(h, 'happy', e0 + 1.2);
  for (const [dx, dy, s, k] of [[13, -137, 13, 0], [35, -137, 13, 1], [-40, -196, 11, 1], [60, -190, 12, 0]]) sparkle(510 + dx, oy + 494 + dy, s, '#ffe14d', { ink: true, stroke: INK, lw: 1.4, depth: 4000, when: cycle(e0 + 0.3, e0 + 4.4, 0.18, 2, k) });
  popK('lấp lánh lấp lánh', 400, 90, 36, '#ffe14d', cycle(e0 + 0.4, e0 + 4.4, 0.5, 2, 0), { outline: '#7a4a1a', olw: 7 });
  springIn(e0 + 1.6, e0 + 4.8, (k, when) => { screenK(860 - 150 * k, 150 - 30 * k, 300 * k, 60 * k, '#ffffff', when, { r: 16 * k, ink: true }); popK('poker face: MAX', 860, 151, 31 * k, '#3f6296', when, { olw: 0.1 }); });
  sfx('s_ting', 1.6, 0.5);
  hold(4.8);
  // Everyone folds
  cut(S, 640, 400, 1.06);
  [p0, p1, p2, p3, p6, p4, p5].forEach((c) => { expr(c, 'sad'); A(c, 'shakeHead', { duration: 1.2 }, T + 0.2); });
  expr(h, 'surprised', T + 0.5); expr(v, 'happy', T + 1.0);
  popK('ÚP!', 250, 220, 56, '#ff8fa3', [[T + 0.1, T + 2]], { outline: '#2b2437', olw: 9 }); popK('ÚP!', 1020, 220, 56, '#ff8fa3', [[T + 0.3, T + 2]], { outline: '#2b2437', olw: 9 }); popK('ÚP!', 820, 170, 48, '#ff8fa3', [[T + 0.5, T + 2]], { outline: '#2b2437', olw: 9 });
  sfx('s_clap', 0.1, 0.5);
  hold(2.6);
}

// Cảnh 11 — Cà phê tô tượng và dimsum (2:38–2:55)
mark('c11');
const bearStatue = (x, y, s, cols, o = {}) => {
  // Plaster bear: cols = [body, ears, belly, scarf]
  const c = (dx, dy, r, f) => circle(x + dx * s, y + dy * s, r * s, f, { ink: true, ...o });
  c(-15, -76, 9, cols[1]); c(15, -76, 9, cols[1]); c(-18, -6, 11, cols[1]); c(18, -6, 11, cols[1]);
  ellipse(x, y - 24 * s, 26 * s, 27 * s, cols[0], { ink: true, ...o }); ellipse(x, y - 20 * s, 15 * s, 16 * s, cols[2], o);
  c(0, -60, 23, cols[0]); rect(x - 20 * s, y - 44 * s, 40 * s, 9 * s, cols[3], { r: 4 * s, ink: true, ...o });
  for (const d of [-8, 8]) circle(x + d * s, y - 62 * s, 2.6 * s, INK, o);
  ellipse(x, y - 54 * s, 5 * s, 3.5 * s, '#6b4a3a', o);
};
const WHITE = ['#fbf8f2', '#fbf8f2', '#ffffff', '#fbf8f2'], BLUE = ['#9fc9ee', '#5f9ad0', '#ffffff', '#f2c94c'], PINK = ['#f7b9c9', '#e88aa6', '#ffffff', '#7ac0a0'];
{
  // They drink coffee and watch the other tables paint
  const S = newSet('paint'), oy = S.oy, t0 = T, dur = 5.8;
  rect(0, oy, W, H, '#eaf3e6'); rect(0, oy + 540, W, 180, '#d8b98f'); rect(0, oy + 528, W, 12, '#bd9a6e');
  rect(420, oy + 34, 440, 64, '#7aa98a', { r: 14, ink: true }); text(640, oy + 68, 'CÀ PHÊ TÔ TƯỢNG', 32, '#ffffff');
  for (const sx of [60, 900]) for (let r = 0; r < 2; r++) { rect(sx, oy + 200 + r * 100, 320, 12, '#b48a5e', { ink: true }); for (let i = 0; i < 5; i++) bearStatue(sx + 36 + i * 62, oy + 200 + r * 100, 0.58, [WHITE, PINK, WHITE, BLUE][(i + r) % 4]); }
  // Painters at the long table
  const painters = [['guest2', 690, 'right', '#e88aa6'], ['cableGirl', 880, 'left', '#5f9ad0'], ['pk4', 1010, 'right', '#f2c94c'], ['vanBe', 1180, 'left', '#7ac0a0']];
  painters.forEach(([b, x, facing, prop], i) => {
    const c = castIn(S, b, { idSuffix: 'pt', x, y: 520, scale: b === 'vanBe' ? 0.95 : 1.15, facing, holding: 'brush', expression: i % 2 ? 'happy' : 'neutral', hair: b === 'vanBe' ? 'bob' : BASE[b].hair, colors: { prop } });
    A(c, 'sit', { duration: 20 }); A(c, 'nod', { duration: 8 }, t0);
    for (let n = 0; n < 4; n++) A(c, 'gesture', { duration: 1.2 }, t0 + 0.2 + i * 0.3 + n * 2);
  });
  rect(610, oy + 486, 640, 22, '#c9986a', { r: 6, ink: true, depth: 560 }); for (const x of [640, 1196]) rect(x, oy + 508, 20, 90, '#9a6a3e', { ink: true, depth: 559 });
  const mixCols = (full, n) => full.map((c, i) => (i < n ? c : WHITE[i]));
  [[785, BLUE], [1098, PINK]].forEach(([x, full]) => { for (let n = 0; n <= 4; n++) { const a = t0 + n * 1.2; bearStatue(x, oy + 486, 0.95, mixCols(full, n), { depth: 561, when: [[n ? a : 0, n === 4 ? 9999 : a + 1.2]] }); } });
  for (const [x, c] of [[738, '#5f9ad0'], [832, '#f2c94c'], [1050, '#e88aa6'], [1144, '#7ac0a0']]) { rect(x - 9, oy + 468, 18, 18, '#ffffff', { r: 3, ink: true, depth: 562 }); rect(x - 7, oy + 468, 14, 6, c, { depth: 563 }); }
  for (const [x, w, c] of [[680, 10, '#5f9ad0'], [920, 13, '#e88aa6'], [1000, 8, '#f2c94c']]) ellipse(x, oy + 492, w, w * 0.4, c, { depth: 564, when: [[t0 + 1.6, 9999]] });
  // Their own table, in front
  const h = castIn(S, 'h11', { x: 210, y: 620, scale: 1.8, facing: 'right', holding: 'coffee', expression: 'happy' });
  const v = castIn(S, 'v11', { x: 430, y: 620, scale: 1.53, facing: 'right', holding: 'coffee', expression: 'happy' });
  for (const c of [h, v]) A(c, 'sit', { duration: 20 });
  A(h, 'nod', { duration: 1.2 }, t0 + 1.4); A(v, 'gesture', { duration: 1.4 }, t0 + 2.4); A(h, 'gesture', { duration: 1.2 }, t0 + 4.2); A(v, 'nod', { duration: 1.2 }, t0 + 4.4);
  cafeTable(320, oy + 737, 1.15, 700);
  ellipse(320, oy + 592, 34, 8, '#ffffff', { ink: true, depth: 702 }); poly([[298, oy + 588], [342, oy + 588], [336, oy + 568], [304, oy + 568]], '#f2c48a', { ink: true, depth: 703 }); ellipse(320, oy + 568, 16, 5, '#fff6dc', { ink: true, stroke: INK, lw: 1.5, depth: 704 });
  cut(S, 640, 360, 1.0);
  popK('tỉ mỉ…', 790, 330, 30, '#5f9ad0', cycle(t0 + 0.6, t0 + dur, 0.8, 2, 0)); popK('tỉ mỉ…', 1096, 340, 30, '#d9708f', cycle(t0 + 0.6, t0 + dur, 0.8, 2, 1));
  sfx('s_cafe', 0, 0.2, { loop: true, len: 8.4 });
  hold(dur);
  // Closer on the two of them, cups in hand
  inSet(S); cut(S, 330, 470, 1.75);
  A(v, 'nod', { duration: 1.4 }, T + 0.3); A(h, 'nod', { duration: 1.4 }, T + 0.8);
  popK('ngắm…', 330, 150, 40, '#5a8a5a', cycle(T + 0.3, T + 2.6, 0.7, 2, 0)); popK('ngắm…', 860, 190, 40, '#d9708f', cycle(T + 0.3, T + 2.6, 0.7, 2, 1));
  springIn(T + 0.9, T + 2.6, (k, when) => heart(318, oy + 370, 20 * k, '#f27a9a', { depth: 900, when }));
  hold(2.6);
}
{
  // Dimsum
  const S = newSet('dimsum'), oy = S.oy, t0 = T, dur = 7.4, end = t0 + dur;
  rect(0, oy, W, H, '#3a2a35'); rect(0, oy + 520, W, 200, '#2a1c22'); rect(0, oy + 506, W, 14, '#5a4030');
  for (const x of [40, 400, 750, 1110]) rect(x, oy + 130, 130, 340, '#42303c', { r: 4 });
  for (const x of [120, 1160]) { for (const [r, op] of [[190, 0.07], [130, 0.1], [84, 0.14]]) circle(x, oy + 112, r, '#ff9a4a', { opacity: op }); rect(x - 2, oy, 4, 70, '#1d1218'); ellipse(x, oy + 112, 50, 44, '#e0402a', { ink: true }); ellipse(x, oy + 112, 26, 40, '#ff8a4a'); rect(x - 22, oy + 66, 44, 10, '#ffd23f', { ink: true }); rect(x - 22, oy + 150, 44, 10, '#ffd23f', { ink: true }); }
  for (const [r, op] of [[330, 0.06], [230, 0.08], [140, 0.1]]) circle(640, oy + 440, r, '#ffcf7a', { opacity: op });
  rect(500, oy + 36, 280, 76, '#7a2018', { r: 10, ink: true }); text(640, oy + 75, 'DIMSUM', 42, '#ffd23f');
  for (const x of [270, 930]) { rect(x, oy + 180, 90, 250, '#5a3a28', { ink: true }); for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) rect(x + 10 + c * 38, oy + 196 + r * 58, 30, 44, '#1d2238', { ink: true, stroke: '#2a1c14', lw: 1.5 }); }
  const h = castIn(S, 'hoang', { idSuffix: 'ds', x: 430, y: 570, scale: 1.8, facing: 'right', holding: 'chopsticks', expression: 'happy', outfit: 'plain', colors: { shirt: '#f2a65a' } });
  const v = castIn(S, 'van', { idSuffix: 'ds', x: 850, y: 570, scale: 1.53, facing: 'left', holding: 'chopsticks', expression: 'happy', colors: { shirt: '#a8d8c8', pants: '#6fb5a0' } });
  for (const c of [h, v]) A(c, 'sit', { duration: 12 });
  rect(240, oy + 510, 800, 26, '#7a4a30', { r: 6, ink: true, depth: 700 }); rect(290, oy + 536, 24, 150, '#5a3422', { ink: true, depth: 699 }); rect(966, oy + 536, 24, 150, '#5a3422', { ink: true, depth: 699 });
  const basket = (x, y, s, kind) => {
    rect(x - 56 * s, y - 34 * s, 112 * s, 34 * s, '#d9a860', { r: 6, ink: true, depth: 702 }); rect(x - 56 * s, y - 20 * s, 112 * s, 5 * s, '#b3803e', { depth: 703 });
    ellipse(x, y - 34 * s, 56 * s, 12 * s, '#f0d49a', { ink: true, depth: 703 });
    if (kind === 'bao') for (const d of [-28, 28]) {
      // Steamed buns: tall and round, pleats meeting in a knot
      poly(Array.from({ length: 17 }, (_, i) => { const a = Math.PI * (i / 16); return [x + d * s - Math.cos(a) * 27 * s, y - 32 * s - Math.sin(a) * 36 * s]; }), '#fffaf0', { ink: true, depth: 704 });
      for (const q of [-40, -14, 14, 40]) bar(x + d * s, y - 66 * s, 15 * s, 1.8 * s, 180 + q, '#c9b48a', { depth: 705 });
      circle(x + d * s, y - 68 * s, 4.5 * s, '#fffaf0', { ink: true, stroke: INK, lw: 1.5, depth: 705 });
    }
    else for (const d of [-34, 0, 34]) {
      // Dumplings: a crescent with a crimped edge
      poly([...Array.from({ length: 13 }, (_, i) => { const a = Math.PI * (i / 12); return [x + d * s - Math.cos(a) * 21 * s, y - 34 * s - Math.sin(a) * 22 * s]; }), [x + d * s + 10 * s, y - 30 * s], [x + d * s - 10 * s, y - 30 * s]], '#f7ecc4', { ink: true, stroke: INK, lw: 1.8, depth: 704 });
      for (const q of [-50, -25, 0, 25, 50]) bar(x + d * s + Math.sin((q * Math.PI) / 180) * 12 * s, y - 34 * s - Math.cos((q * Math.PI) / 180) * 13 * s, 8 * s, 1.8 * s, q, '#b89a58', { depth: 705 });
    }
  };
  basket(535, oy + 510, 0.95, 'bao'); basket(645, oy + 510, 0.95, 'sui');
  // Teapot and two cups
  {
    const tx = 740, ty = oy + 510, o = { depth: 704 };
    poly([[tx + 24, ty - 30], [tx + 46, ty - 50], [tx + 50, ty - 46], [tx + 26, ty - 14]], '#8a5638', { ink: true, ...o });
    circle(tx - 30, ty - 24, 15, INK, o); circle(tx - 30, ty - 24, 10, '#3a2a35', o);
    ellipse(tx, ty - 24, 33, 25, '#8a5638', { ink: true, ...o }); ellipse(tx, ty - 46, 16, 5, '#6b4028', { ink: true, ...o }); circle(tx, ty - 53, 5, '#6b4028', { ink: true, ...o }); ellipse(tx - 10, ty - 32, 8, 5, '#b07a54', o);
    for (const cx of [468, 806]) { poly([[cx - 14, ty - 22], [cx + 14, ty - 22], [cx + 9, ty], [cx - 9, ty]], '#f2efe6', { ink: true, ...o }); ellipse(cx, ty - 22, 14, 4, '#c98f3e', { ink: true, stroke: INK, lw: 1.5, ...o }); }
  }
  // Steam
  for (const x of [535, 645, 740]) for (let k = 0; k < 4; k++) for (let n = 0; n < 4; n++) { const yy = oy + 420 - n * 46 - k * 11; circle(x + Math.sin((n + k / 4) * 2 + x) * 14, yy, 13 + n * 3, '#ffffff', { opacity: 0.32 - n * 0.06, depth: 720, when: cycle(t0, end, 0.14, 4, k) }); }
  for (let n = 0; n < 4; n++) { A(h, 'gesture', { duration: 0.8 }, t0 + n * 1.8); A(v, 'gesture', { duration: 0.8 }, t0 + 0.9 + n * 1.8); A(v, 'nod', { duration: 0.6 }, t0 + n * 1.8); A(h, 'nod', { duration: 0.6 }, t0 + 0.9 + n * 1.8); }
  cut(S, 640, 345, 1.1);
  // Speech bubbles piling on top of each other
  const lines = [[400, 'Hồi đó á…'], [860, 'Trời ơi thiệt hả!'], [520, 'Rồi sao nữa?'], [760, 'Haha đúng luôn!'], [440, 'Vân nè, hôm bữa…'], [850, 'Khoan, để Vân kể nốt!'], [620, 'blah blah blah'], [560, 'Ủa mà…'], [740, 'Há há há']];
  lines.forEach(([x, l], i) => {
    const a = t0 + 0.4 + i * 0.7, yy = 235 - (i % 4) * 52 + (i > 4 ? 20 : 0), w = l.length * 15 + 50, left = i % 2 === 0;
    springIn(a, end, (k, when) => {
      screenK(x - (w / 2) * k, yy - 34 * k, w * k, 68 * k, left ? '#e3effc' : '#ffe3ec', when, { r: 26 * k, ink: true, depth: 79000 + i * 2 });
      inSet(S); text(640 + (x - 640) / 1.1, oy + 345 + (yy - 360) / 1.1, l, (26 * k) / 1.1, '#3b3b48', { depth: 79001 + i * 2 - oy, when });
    });
    cue('s_bubble', a, 0.35);
  });
  // Both talk at once on purpose
  cue('h03', t0 + 0.4, 0.9); cue('a05', t0 + 0.9, 0.9);
  hold(dur);
}

// Cảnh 12 — Godzilla (2:55–3:15)
mark('c12');
{
  const t0 = T;
  musicBed('m_monster', 0.2);
  // 12a: the screen
  const S = newSet('screen'), oy = S.oy, d1 = 3.4, e1 = t0 + d1;
  rect(0, oy, W, H, '#14121c');
  rect(150, oy + 50, 980, 470, '#ff8a4a', { ink: true });
  for (let k = 0; k < 2; k++) rect(150, oy + 50, 980, 470, k ? '#ff6a3a' : '#ffae5a', { when: cycle(t0, e1, 0.12, 2, k) });
  circle(860, oy + 180, 70, '#ffe9a0', { opacity: 0.8 });
  [[170, 90, 180], [280, 70, 240], [370, 80, 150], [780, 90, 200], [890, 70, 260], [980, 110, 170]].forEach(([x, w, hh], i) => { rect(x, oy + 520 - hh, w, hh, '#4a2a3a'); for (let r = 0; r < 4; r++) rect(x + 12, oy + 540 - hh + r * 34, w - 24, 8, i % 2 ? '#ffd23f' : '#ff9a5a'); });
  for (const [k, dx] of [[0, -10], [1, 10]]) zilla(560 + dx, oy + 520, 1.75, '#232a35', { fin: '#4fb8e0', when: cycle(t0, e1, 0.3, 2, k) });
  // Atomic breath
  for (let k = 0; k < 3; k++) poly([[676, oy + 188], [1130, oy + 250 + k * 14], [1130, oy + 420 - k * 14], [676, oy + 206]], ['#8fe8ff', '#ffffff', '#5ac8f0'][k], { when: cycle(t0 + 1.4, e1, 0.08, 3, k) });
  for (let i = 0; i < 4; i++) burst(1000 + (i % 2) * 70, oy + 400 + i * 24, 50 + i * 8, '#ffe14d', { when: cycle(t0 + 1.5, e1, 0.16, 2, i % 2) });
  // Audience from behind
  for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) { const x = 60 + i * 150 + r * 70, y = oy + 600 + r * 80; blobs([[x, y, 42]], r ? '#08070c' : '#100e16', {}, 2); rect(x - 62, y + 30, 124, 120, r ? '#2a1018' : '#3a1620', { r: 20, ink: true }); }
  cut(S);
  const j = jitter(t0 + 1.4, e1, 0.06);
  [-8, 8].forEach((d, k) => popK('GRÀOOO!', 330 + d, 160 - d, 92, '#ffffff', j[k], { outline: '#d9302a', olw: 16 }));
  for (let n = 0; n < 24; n++) { const a = t0 + 1.4 + n * 0.08; actions.push({ do: 'camera', to: { x: 640 + (n % 2 ? 7 : -7), y: oy + 360 + (n % 3 ? 5 : -5), zoom: 1.02 }, duration: 0.001, easing: 'linear', at: r2(a) }); }
  sfx('s_rumble', 1.4, 0.8); sfx('s_roar', 1.4, 0.8);
  hold(d1);
  // 12b: the two of them in their seats
  const S2 = newSet('seats'), o2 = S2.oy, t1 = T, d2 = 6.0, e2 = t1 + d2;
  rect(0, o2, W, H, '#1a1626');
  for (let k = 0; k < 2; k++) rect(0, o2, W, H, k ? '#3a2430' : '#2a2c44', { when: cycle(t1, e2, 0.22, 2, k) });
  for (let i = 0; i < 8; i++) { const x = 70 + i * 165; blobs([[x, o2 + 260, 34]], '#0e0c14', {}, 2); rect(x - 52, o2 + 286, 104, 130, '#33131d', { r: 18, ink: true }); }
  for (const x of [150, 455, 825, 1130]) rect(x - 125, o2 + 350, 250, 330, '#8a2436', { r: 34, ink: true });
  const h = castIn(S2, 'h12', { x: 455, y: 640, scale: 2.0, facing: 'right', holding: 'popcorn', expression: 'happy' });
  const v = castIn(S2, 'v12', { x: 825, y: 640, scale: 1.7, facing: 'right', expression: 'scared' });
  A(h, 'sit', { duration: 8 }); A(v, 'sit', { duration: 90 }); A(v, 'tremble', { duration: 6 });
  for (let n = 0; n < 3; n++) A(h, 'cheer', { duration: 0.9 }, t1 + 0.6 + n * 1.8);
  expr(h, 'fierce', t1 + 2.4); expr(h, 'happy', t1 + 3.6);
  for (const x of [150, 640, 1130]) rect(x - (x === 640 ? 60 : 110), o2 + 590, x === 640 ? 120 : 220, 34, '#5a1a28', { r: 14, ink: true, depth: 800 });
  rect(0, o2 + 660, W, 70, '#0e0c14', { depth: 801 });
  for (const [x, k] of [[478, 0], [512, 1], [400, 1], [560, 0]]) sparkle(x, o2 + (x > 470 && x < 520 ? 445 : 370), 14, '#ffe14d', { ink: true, depth: 2000, when: cycle(t1, e2, 0.22, 2, k) });
  // Hands clapped over her ears; still there when the calendar looks back at this moment
  A(v, 'coverEars', { duration: 90 }, t1 + 0.02);
  cut(S2);
  for (let n = 0; n < 40; n++) { const a = t1 + 0.8 + n * 0.12; if (a < e2) actions.push({ do: 'camera', to: { x: 640 + (n % 2 ? 5 : -5), y: o2 + 360 + (n % 3 ? 4 : -4), zoom: 1.02 }, duration: 0.001, easing: 'linear', at: r2(a) }); }
  const words = [['ẦM!', 250, 150, 0.6], ['ẦM!', 1010, 130, 1.6], ['GRÀOOO!', 640, 110, 2.6], ['ẦM!', 1060, 270, 3.8], ['ẦM!', 200, 290, 4.6]];
  words.forEach(([w, x, y, a]) => { const jj = jitter(t1 + a, Math.min(e2, t1 + a + 1.4), 0.06); [-7, 7].forEach((d, k) => popK(w, x + d, y - d, w.length > 4 ? 110 : 88, '#ffe14d', jj[k], { outline: '#d9302a', olw: 14 })); cue('s_rumble', t1 + a, 0.6); });
  hold(d2);
  // 12c: the monster in both pairs of glasses
  const S3 = newSet('lenses'), o3 = S3.oy, t2 = T, d3 = 3.6, e3 = t2 + d3;
  rect(0, o3, 640, H, '#2a3a4a'); rect(640, o3, 640, H, '#4a2a3a');
  for (let k = 0; k < 2; k++) { rect(0, o3, 640, H, k ? '#34485c' : '#26364a', { when: cycle(t2, e3, 0.2, 2, k) }); rect(640, o3, 640, H, k ? '#5c3446' : '#48283a', { when: cycle(t2, e3, 0.2, 2, k) }); }
  const hc = castIn(S3, 'h12', { idSuffix: 'c', x: 300, y: 1060, scale: 6, facing: 'right', expression: 'happy' });
  const vc = castIn(S3, 'v12', { idSuffix: 'c', x: 930, y: 1060, scale: 6, facing: 'right', expression: 'scared' });
  HIDE(hc, e3); HIDE(vc, e3);
  A(vc, 'tremble', { duration: 4 });
  const lens = (cx, cy, w, hh, round) => {
    const o = { depth: 3000 };
    if (round) ellipse(cx, cy, w / 2, hh / 2, '#ffb05a', { ...o }); else rect(cx - w / 2, cy - hh / 2, w, hh, '#ffb05a', { r: 10, ...o });
    for (const [k, dx] of [[0, -3], [1, 3]]) zilla(cx + 8 + dx, cy + hh * 0.42, (hh * 0.8) / 235, '#1a2028', { depth: 3001, fin: '#4fb8e0', when: cycle(t2, e3, 0.2, 2, k) });
    poly([[cx - w * 0.36, cy - hh * 0.1], [cx - w * 0.2, cy - hh * 0.38], [cx - w * 0.08, cy - hh * 0.38], [cx - w * 0.26, cy - hh * 0.06]], '#ffffff', { opacity: 0.75, depth: 3002 });
  };
  for (const lx of [9.5, 25]) lens(300 + lx * 6, o3 + 1060 - 98.5 * 6, 66, 58, false);
  for (const lx of [8.8, 23.7]) lens(930 + lx * 6, o3 + 1060 - 98.5 * 6, 72, 72, true);
  A(vc, 'coverEars', { duration: 6 }, t2 + 0.02);
  rect(636, o3, 8, H, '#14121c', { depth: 5000 });
  cut(S3);
  popK('QUÁ ĐÃ!!!', 310, 120, 66, '#ffe14d', [[t2 + 0.3, e3]], { outline: '#26364a', olw: 10 });
  popK('ồn… quá…', 960, 120, 56, '#ffd3e2', [[t2 + 0.7, e3]], { outline: '#48283a', olw: 9 });
  hold(d3);
}
{
  // 12d: the lobby, half an hour more
  const S = newSet('lobby'), oy = S.oy, t0 = T, dur = 4.6;
  musicBed('m_main', 0.16);
  rect(0, oy, W, H, '#e6dff0'); rect(0, oy + 560, W, 160, '#8a7a9a'); rect(0, oy + 546, W, 14, '#6b5a7a');
  for (const [x, l] of [[90, 'RẠP 1'], [1030, 'RẠP 2']]) { rect(x, oy + 280, 160, 270, '#5a2a3a', { ink: true }); rect(x + 78, oy + 280, 4, 270, '#3a1620'); text(x + 80, oy + 255, l, 26, '#5a2a3a'); }
  rect(330, oy + 120, 170, 240, '#232a35', { r: 6, ink: true }); zilla(432, oy + 340, 0.44, '#4a5a6a', { fin: '#4fb8e0' }); text(415, oy + 150, 'GODZILLA', 24, '#ff8a4a');
  for (let i = 0; i <= 15; i++) clockFace(720, oy + 190, 66, 9, i * 2, { when: [[i ? t0 + 0.6 + i * 0.2 : 0, i === 15 ? 9999 : t0 + 0.8 + i * 0.2]] });
  rect(400, oy + 520, 480, 24, '#c94a5a', { r: 8, ink: true, depth: 560 }); rect(400, oy + 420, 480, 70, '#c94a5a', { r: 14, ink: true });
  for (const x of [430, 840]) rect(x, oy + 544, 14, 60, '#3b3b48', { ink: true, depth: 560 });
  const h = castIn(S, 'h12', { x: 540, y: 545, scale: 1.6, facing: 'right', expression: 'happy' }); const v = castIn(S, 'v12', { x: 740, y: 545, scale: 1.36, facing: 'left', expression: 'happy' });
  for (const c of [h, v]) A(c, 'sit', { duration: 8 });
  for (let n = 0; n < 3; n++) { A(h, 'gesture', { duration: 0.9 }, t0 + n * 1.6); A(v, 'gesture', { duration: 0.9 }, t0 + 0.8 + n * 1.6); }
  cut(S, 640, 380, 1.12);
  popK('+30 phút', 730, 290, 40, '#d9413a', [[t0 + 2.6, t0 + dur]], { olw: 8 });
  popK('blah blah', 440, 330, 30, '#3f9a6a', cycle(t0, t0 + dur, 0.5, 2, 0)); popK('blah blah', 870, 350, 30, '#d9708f', cycle(t0, t0 + dur, 0.5, 2, 1));
  sfx('s_tick', 0.6, 0.4, { loop: true, len: 3 });
  hold(dur);
}

// Cảnh 13 — Người anh (3:15–3:35)
mark('c13');
const S_W = newSet('western'), wy = S_W.oy;
{
  const oy = wy;
  rect(0, oy, W, H, '#f6dcb8'); rect(0, oy + 520, W, 200, '#a8553a'); rect(0, oy + 506, W, 14, '#8a3f2a');
  // Daylight window, menu board, pendant lamps, plants
  rect(470, oy + 150, 340, 200, '#cfeaff', { ink: true }); cloud(560, oy + 210, 0.5, '#ffffff'); cloud(720, oy + 240, 0.6, '#ffffff'); rect(470, oy + 320, 340, 30, '#a9d58c'); rect(637, oy + 150, 6, 200, '#ffffff'); rect(456, oy + 348, 368, 14, '#ffffff', { ink: true });
  rect(180, oy + 170, 170, 190, '#3f5a4a', { r: 6, ink: true }); text(265, oy + 205, 'MENU', 30, '#fff6dc'); for (let i = 0; i < 4; i++) { rect(204, oy + 238 + i * 28, 70 + (i % 2) * 16, 6, '#d8e6d8', { r: 3 }); rect(308, oy + 238 + i * 28, 22, 6, '#ffd98a', { r: 3 }); }
  rect(930, oy + 170, 170, 140, '#fff6dc', { r: 4, ink: true }); circle(1015, oy + 230, 42, '#ffffff', { ink: true }); ellipse(1010, oy + 230, 26, 16, '#8a4a30', { ink: true, stroke: INK, lw: 1.5 }); circle(1036, oy + 246, 7, '#5aa64a'); text(1015, oy + 290, 'MÓN TÂY', 18, '#8a3f2a');
  for (const x of [400, 880]) { rect(x - 2, oy, 4, 90, '#8a5a36'); poly([[x - 40, oy + 130], [x + 40, oy + 130], [x + 22, oy + 88], [x - 22, oy + 88]], '#f2a03d', { ink: true }); }
  pottedPlant(230, oy + 560, 1.2); pottedPlant(1070, oy + 560, 1.2);
  cafeChair(470, oy + 650, 1.3, 1, 560); cafeChair(810, oy + 650, 1.3, -1, 560);
  // Plain wooden table: two plates, two glasses, a little flower
  rect(470, oy + 526, 340, 22, '#c9844e', { r: 6, ink: true, depth: 671 }); for (const x of [490, 772]) rect(x, oy + 548, 18, 120, '#9a6038', { ink: true, depth: 670 });
  for (const x of [545, 735]) { ellipse(x, oy + 522, 44, 10, '#ffffff', { ink: true, depth: 672 }); ellipse(x - 4, oy + 517, 22, 8, '#8a4a30', { ink: true, stroke: INK, lw: 1.4, depth: 673 }); circle(x + 20, oy + 518, 5, '#5aa64a', { depth: 673 }); circle(x + 26, oy + 522, 4, '#f2994a', { depth: 673 }); }
  glass(604, oy + 527, 0.8, { depth: 674 }); glass(676, oy + 527, 0.8, { depth: 674 });
  rect(632, oy + 500, 16, 27, '#8fc9e8', { r: 4, ink: true, depth: 674 }); rect(639, oy + 474, 3, 28, '#5aa64a', { depth: 674 }); for (let i = 0; i < 5; i++) circle(640 + Math.sin(i * 1.257) * 9, oy + 470 - Math.cos(i * 1.257) * 9, 6, '#ff9fbf', { ink: true, stroke: INK, lw: 1.2, depth: 675 }); circle(640, oy + 470, 5, '#ffd23f', { depth: 676 });
}
const hW = castIn(S_W, 'hoang', { x: 470, y: 566, scale: 1.6, facing: 'right', expression: 'happy', outfit: 'plain', colors: { shirt: '#5aa0b8' } });
const vW = castIn(S_W, 'van', { x: 810, y: 566, scale: 1.36, facing: 'left', expression: 'happy', colors: { shirt: '#b84a6a', pants: '#8a2f4a' } });
for (const c of [hW, vW]) A(c, 'sit', { duration: 60 });
{
  musicBed('m_piano', 0.2);
  inSet(S_W); cut(S_W, 640, 420, 1.25);
  fadeK('#000000', 1, 0, T, 0.6, 99000);
  say(vW, 'Anh trai Vân giờ ở Hàn Quốc rồi…', 2.4, { at: T + 0.8 }); expr(vW, 'thinking', T + 2.0);
  A(hW, 'nod', { duration: 1.0 }, T + 1.8);
  hold(4.5);
  // 13a: the road to the bakery, warm gold
  const S = newSet('bakeryRoad'), oy = S.oy, t0 = T, dur = 6.6;
  const GOLD = '#ffb84a';
  rect(0, oy, W * 1.6, H, '#ffe9bd'); circle(980, oy + 170, 90, '#fff6d8'); circle(980, oy + 170, 150, '#fff6d8', { opacity: 0.4 });
  for (const [x, w] of [[40, 220], [420, 240], [800, 230], [1500, 260]]) { rect(x, oy + 290, w, 190, '#f2cf96', { ink: true }); poly([[x - 26, oy + 296], [x + w / 2, oy + 200], [x + w + 26, oy + 296]], '#d08a56', { ink: true }); rect(x + w / 2 - 26, oy + 370, 52, 110, '#a8703f', { ink: true }); rect(x + 22, oy + 336, 46, 46, '#fff6dc', { ink: true }); }
  rect(0, oy + 478, W * 1.6, 250, '#ecc88a'); poly([[0, oy + 560], [2048, oy + 540], [2048, oy + 690], [0, oy + 700]], '#f7dfae', { ink: true, stroke: '#d9b070', lw: 2 });
  for (let i = 0; i < 14; i++) bush(60 + i * 150, oy + 520, 0.4 + (i % 3) * 0.1, '#b8b860');
  tree(330, oy + 500, 1.0, '#c2b85a'); tree(710, oy + 500, 1.1, '#c2b85a');
  // Bakery
  rect(1110, oy + 230, 300, 260, '#fff0d0', { ink: true }); for (let i = 0; i < 6; i++) poly([[1090 + i * 57, oy + 270], [1147 + i * 57, oy + 270], [1147 + i * 57, oy + 320], [1118 + i * 57, oy + 334], [1090 + i * 57, oy + 320]], i % 2 ? '#ffffff' : '#e8705a', { ink: true });
  rect(1150, oy + 190, 220, 60, '#a8703f', { r: 8, ink: true }); text(1260, oy + 222, 'TIỆM BÁNH', 32, '#fff6dc');
  rect(1130, oy + 360, 150, 80, '#ffe9a0', { ink: true }); for (let i = 0; i < 4; i++) ellipse(1152 + i * 36, oy + 426, 15, 11, '#e0a050', { ink: true, stroke: INK, lw: 1.4 }); rect(1310, oy + 350, 70, 140, '#a8703f', { ink: true });
  const a = castIn(S, 'anhTeen', { x: 160, y: 640, scale: 1.7, facing: 'right', expression: 'happy' });
  const k = castIn(S, 'vanBe', { x: 99, y: 564, scale: 1.37, shadow: false, depthShift: 100, facing: 'right', expression: 'happy' });
  // The two move as one: she rides on his back, hands over his shoulders
  const at0 = t0 + 0.2, wd = 5.2;
  A(a, 'walk', { to: 1010, duration: wd }, at0); A(k, 'move', { to: { x: 949 }, duration: wd, easing: 'linear' }, at0);
  A(k, 'cheer', { duration: 1.6 }, t0 + 2.2);
  cut(S, 420, 400, 1.25);
  const px0 = CAM.x;
  actions.push({ do: 'camera', to: { x: 900, y: oy + 430, zoom: 1.25 }, duration: wd, easing: 'linear', at: r2(at0) }); void px0;
  rect(-20, oy - 20, 2100, H + 40, GOLD, { depth: 5500, opacity: 0.14, when: [[t0, t0 + dur]] });
  for (let i = 0; i < 26; i++) for (let n = 0; n < 2; n++) circle(60 + ((i * 173) % 1500), oy + 120 + ((i * 67) % 420) - n * 8, 4 + (i % 3) * 2, '#fff6c2', { opacity: 0.8, depth: 5600, when: cycle(t0, t0 + dur, 0.4, 2, (n + i) % 2) });
  for (const [n, x] of [[0, 380], [1, 520], [2, 660], [3, 800]]) text(x, oy + 330 - (n % 2) * 24, n % 2 ? '♪' : '♫', 40, '#c9803a', { depth: 5700, when: [[t0 + 1.0 + n * 1.0, t0 + 2.2 + n * 1.0]], outline: '#fff6dc', olw: 6 });
  hold(dur);
  // 13b: the bun
  const S2 = newSet('bun'), o2 = S2.oy, t1 = T;
  rect(0, o2, W, H, '#ffe2a8'); circle(640, o2 + 380, 360, '#fff3cf', { opacity: 0.8 }); circle(640, o2 + 380, 260, '#fffae8', { opacity: 0.8 });
  const a2 = castIn(S2, 'anhTeen', { x: 740, y: 820, scale: 3.6, facing: 'right', expression: 'happy' });
  const k2 = castIn(S2, 'vanBe', { x: 610, y: 660, scale: 2.9, shadow: false, depthShift: 200, facing: 'right', expression: 'happy', holding: 'bun' });
  A(k2, 'nod', { duration: 2.4 }, t1 + 0.4); A(a2, 'nod', { duration: 1.0 }, t1 + 1.4);
  cut(S2);
  rect(-20, o2 - 20, W + 40, H + 40, GOLD, { depth: 5500, opacity: 0.1 });
  for (let i = 0; i < 16; i++) sparkle(80 + ((i * 233) % 1140), o2 + 70 + ((i * 109) % 560), 12 + (i % 3) * 5, '#ffffff', { depth: 400, when: cycle(t1, t1 + 3.4, 0.4, 2, i % 2) });
  heart(470, o2 + 170, 26, '#ff9a8a', { depth: 5600, when: [[t1 + 1.0, t1 + 3.4]] });
  fadeK('#ffffff', 0, 1, t1 + 2.8, 0.6, 99000);
  hold(3.4);
  // 13c: the same brother now, a street in Korea, light snow
  const S3 = newSet('seoul'), o3 = S3.oy, t2 = T, dur3 = 4.4, e3 = t2 + dur3;
  rect(0, o3, W, H, '#3a4668'); rect(0, o3 + 540, W, 190, '#d5dcea');
  [[0, 250, 330, '#5a6688'], [250, 200, 400, '#4a5678'], [840, 210, 380, '#4f5b7e'], [1050, 240, 320, '#5a6688']].forEach(([x, w, hh, c], i) => { rect(x, o3 + 540 - hh, w, hh, c, { ink: true }); for (let r = 0; r < 4; r++) for (let q = 0; q < 3; q++) rect(x + 24 + q * 62, o3 + 560 - hh + r * 66, 34, 34, (q + r + i) % 3 ? '#ffe9a0' : '#3f4a68'); rect(x - 4, o3 + 530 - hh, w + 8, 14, '#f4f7fd', { r: 6, ink: true }); });
  for (const [x, y, w, l, c] of [[60, 330, 130, '카페', '#e0645a'], [300, 250, 110, '치킨', '#f2994a'], [880, 280, 130, '서점', '#4fa3d1'], [1090, 340, 130, '떡볶이', '#d9413a']]) { rect(x, o3 + y, w, 54, c, { r: 8, ink: true }); text(x + w / 2, o3 + y + 28, l, 30, '#ffffff'); }
  for (const x of [200, 1080]) { rect(x - 5, o3 + 240, 10, 330, '#20263f', { ink: true }); circle(x, o3 + 236, 18, '#ffe9a0', { ink: true }); circle(x, o3 + 236, 60, '#ffe9a0', { opacity: 0.18 }); }
  const an = castIn(S3, 'anhNay', { x: 640, y: 650, scale: 1.9, facing: 'right', expression: 'neutral' });
  A(an, 'turn', { facing: 'away' }, t2);
  for (let i = 0; i < 70; i++) for (let q = 0; q < 6; q++) { const fr = (n) => n - Math.floor(n), x = (fr(Math.sin(i * 12.9898) * 43758.5) * 1280 + q * 4) % 1280, y = o3 + ((fr(Math.sin(i * 78.233) * 12543.7) * 720 + q * 12) % 720); circle(x, y, 3 + (i % 3) * 1.6, '#ffffff', { depth: i % 2 ? 500 : 3000, opacity: 0.9, when: cycle(t2, e3, 0.1, 6, q) }); }
  cut(S3);
  fadeK('#ffffff', 1, 0, t2, 0.7, 99000);
  popK('HÀN QUỐC · bây giờ', 640, 110, 34, '#ffffff', [[t2 + 0.7, e3]], { outline: '#2a3450', olw: 8 });
  hold(dur3);
  // 13d: back at the table; he only looks
  inSet(S_W); cut(S_W, 520, 430, 2.0);
  expr(hW, 'thinking', T - 0.1); expr(vW, 'sad', T - 0.1);
  fadeK('#000000', 1, 0, T, 0.5, 99000);
  hold(1.8);
  inSet(S_W); cut(S_W, 640, 430, 1.35);
  expr(hW, 'neutral', T); expr(vW, 'happy', T + 7.4); expr(hW, 'happy', T + 8.6);
  narrateK(['"Lần đầu tiên Hoàng thấy một Vân khác hẳn.', 'Không phải thủ lĩnh, không phải chị kế toán bận rộn —', 'mà là cô em gái được cõng đi mua bánh."'], T + 0.2, [3.5, 3.9, 3.1]);
  hold(11.2);
  inSet(S_W);
}

// ======================= Hồi 4 — Quyết định =======================
// Cảnh 14 — Quyết định (3:35–3:50)
mark('c14');
{
  musicBed('m_drum', 0.22);
  // A tear-off calendar: one leaf per day, every stop flashes back to a moment we saw
  const L = { x: 640, y: 380, w: 420, h: 460 }, DAY = 0.11;
  let cx0 = 0, cy0 = 0;
  const c = card((x, y) => {
    cx0 = x; cy0 = y;
    rect(x, y, W, H, '#fbe3cf');
    for (let i = 0; i < 12; i++) circle(x + 640, y + 380, 620 - i * 50, i % 2 ? '#fbe3cf' : '#fff0dd');
    rect(x + L.x - L.w / 2 + 10, y + L.y - L.h / 2 + 14, L.w, L.h, '#d9b89a', { r: 12 });
    rect(x + L.x - L.w / 2, y + L.y - L.h / 2, L.w, L.h, '#ffffff', { r: 12, ink: true });
  });
  const X = cx0 + L.x, Y = cy0 + L.y;
  const page = (d, m, a, b) => {
    const when = [[a, b]];
    inSet({ oy: cy0 });
    rect(X - L.w / 2, Y - L.h / 2, L.w, 96, '#d9413a', { r: 12, ink: true, when });
    text(X, Y - L.h / 2 + 50, `THÁNG ${m} / 2024`, 42, '#ffffff', { when });
    text(X, Y + 50, String(d), 230, d === 9 ? '#d9302a' : '#3b3b48', { when });
    for (const dx of [-120, 120]) rect(X + dx - 9, Y - L.h / 2 - 20, 18, 44, '#8a8f9a', { r: 8, ink: true, when });
  };
  // A torn leaf sailing up to the right
  const leaf = (t) => {
    for (let k = 0; k < 4; k++) {
      const px = X + 230 + k * 85, py = Y - 190 - k * 60, s = 0.72 - k * 0.1, q = 0.3 + k * 0.22, cs = Math.cos(q), sn = Math.sin(q);
      const p = (u, v) => [px + (u * cs - v * sn) * s, py + (u * sn + v * cs) * s];
      const when = [[t + k * 0.045, t + (k + 1) * 0.045]];
      poly([p(-200, -190), p(200, -190), p(205, 185), p(-195, 190)], '#ffffff', { ink: true, when });
      poly([p(-198, -188), p(198, -188), p(198, -120), p(-198, -120)], '#d9413a', { when });
    }
  };
  const flip = (days, wait) => {
    inSet({ oy: cy0 });
    actions.push({ do: 'camera', to: { x: r2(c.x), y: r2(c.y), zoom: 1 }, duration: 0.001, easing: 'linear', at: r2(T) });
    days.forEach(([d, m], i) => page(d, m, T + i * DAY, i === days.length - 1 ? T + i * DAY + wait : T + (i + 1) * DAY));
    days.forEach((_, i) => { if (i) { leaf(T + i * DAY); cue('s_pop', T + i * DAY, 0.25); } });
    hold((days.length - 1) * DAY + wait);
  };
  const march = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => [a + i, 3]);
  // A remembered moment as a photo: white frame and a flash
  const photo = (S, x, y, z, line, color, dur = 0.95) => {
    inSet(S); cut(S, x, y, z);
    const when = [[T, T + dur]];
    for (const [px, py, w, h] of [[-10, -10, W + 20, 46], [-10, 640, W + 20, 100], [-10, -10, 46, H + 20], [1244, -10, 46, H + 20]]) screenK(px, py, w, h, '#ffffff', when);
    popK(line, 640, 680, 38, color, when, { olw: 0.1 });
    fadeK('#ffffff', 1, 0, T, 0.25, 79998, 5);
    sfx('s_shutter', 0, 0.5);
    hold(dur);
  };
  flip([[9, 3]], 0.9);
  SHOW(hP); SHOW(vP); expr(hP, 'happy'); expr(vP, 'happy'); A(hP, 'nod', { duration: 0.8 });
  photo(S_P, 640, 450, 1.6, 'pasta', '#d9413a');
  HIDE(hP); HIDE(vP);
  flip(march(10, 16), 0.15);
  photo(sets.poker, 571, 420, 1.7, 'poker', '#2f8a5a');
  flip(march(17, 23), 0.15);
  photo(sets.paint, 330, 440, 1.5, 'cà phê tô tượng', '#5f9ad0');
  flip(march(24, 31), 0.15);
  photo(sets.seats, 640, 500, 1.35, 'Godzilla', '#e0702a');
  flip([[1, 4], [2, 4], [3, 4], [4, 4], [5, 4], [6, 4]], 0.35);
}
{
  // The mirror of episode 1, without the wink
  const S = newSet('mirror2'), oy = S.oy;
  mirrorRoom(S);
  const me = castIn(S, 'hoang', { idSuffix: 'mr', x: MIRROR.me, y: 600, scale: 1.8, facing: 'right', expression: 'neutral' });
  const ref = castIn(S, 'hoang', { idSuffix: 'mrr', x: MIRROR.x + 200, y: 560, scale: 1.45, facing: 'left', expression: 'neutral' });
  cut(S, 700, 380, 1.05);
  for (const c of [me, ref]) { A(c, 'nod', { duration: 1.6 }, T + 0.3); expr(c, 'thinking', T + 0.2); expr(c, 'fierce', T + 2.1); A(c, 'cheer', { duration: 1.4 }, T + 2.2); }
  popK('hít…', 430, 250, 40, '#5a8ab0', [[T + 0.4, T + 1.2]]); popK('thở…', 430, 250, 40, '#5a8ab0', [[T + 1.3, T + 2.1]]);
  sfx('s_drum', 2.2, 0.7);
  hold(3.4);
  // Close: glasses catch the light
  const Z = 2.6;
  inSet(S); cut(S, 572, 420, Z);
  const t0 = T, gx = MIRROR.me + 17 * 1.8, gy = oy + 600 - 98.5 * 1.8;
  for (let k = 0; k < 8; k++) { const dx = -34 + k * 10; poly([[gx + dx, gy - 11], [gx + dx + 9, gy - 11], [gx + dx + 1, gy + 11], [gx + dx - 8, gy + 11]], '#ffffff', { opacity: 0.85, depth: 3000, when: [[t0 + 0.4 + k * 0.05, t0 + 0.45 + k * 0.05]] }); }
  for (const [a, s] of [[0.8, 12], [0.88, 24], [0.96, 18], [1.04, 9]]) sparkle(gx + 22, gy - 8, s, '#fff6c2', { ink: true, stroke: INK, lw: 1.2, depth: 3001, when: [[t0 + a, t0 + a + 0.08]] });
  sfx('s_ting', 0.8, 0.8);
  hold(1.5);
  // The words slam down
  const t1 = T, d1 = 3.0, e1 = t1 + d1, bx = CAM.x, by = CAM.y;
  for (let i = 0; i < 22; i++) { const a = (i / 22) * Math.PI * 2, k = 1 / Z, at = (r, q) => [bx + Math.sin(q) * r * k, by - Math.cos(q) * r * k]; poly([at(330, a), at(800, a + 0.07), at(800, a - 0.07)], '#d9302a', { opacity: 0.6, depth: 4000, when: cycle(t1 + 0.12, e1, 0.12, 2, i % 2) }); }
  const slam = (line, y, size, color, a, outline) => {
    [2.6, 1.8, 1.25, 0.94, 1.04].forEach((k, i) => popK(line, 640, y, size * k, color, [[a + i * 0.05, a + (i + 1) * 0.05]], { outline, olw: 18 }));
    popK(line, 640, y, size, color, [[a + 0.25, e1]], { outline, olw: 18 });
  };
  slam('QUYẾT ĐỊNH:', 120, 88, '#ffffff', t1 + 0.1, '#8a1410');
  slam('TỎ TÌNH', 590, 180, '#ffe14d', t1 + 0.75, '#8a1410');
  sfx('s_drum', 0.1, 0.9); sfx('s_drum', 0.75, 1);
  for (const b of [0.22, 0.87]) for (let i = 0; i < 8; i++) { const k = i === 7 ? 0 : 1 - i / 8; actions.push({ do: 'camera', to: { x: r2(bx + (i % 2 ? 5 : -5) * k), y: r2(by + (i % 3 ? 4 : -4) * k), zoom: Z }, duration: 0.001, easing: 'linear', at: r2(t1 + b + i * 0.04) }); }
  hold(d1);

  // Cảnh 15 — Kết (3:50–4:00): the iris closes on his face
  mark('c15');
  inSet(S);
  const t2 = T, cx = gx - 25, cy = gy + 8, o = { depth: 79000 - oy };
  const ring = (r, when) => {
    const R = r / Z;
    const hole = Array.from({ length: 49 }, (_, i) => { const a = Math.PI - (i / 48) * Math.PI * 2; return [cx + Math.cos(a) * R, cy + Math.sin(a) * R]; });
    poly([[cx - 900, cy], [cx - 900, cy - 440], [cx + 900, cy - 440], [cx + 900, cy + 440], [cx - 900, cy + 440], [cx - 900, cy], ...hole], '#14121c', { ...o, when });
  };
  const N = 48, SHUT = 2.0, HOLD = t2 + 5.2;
  for (let i = 0; i < N; i++) { const k = (i + 1) / N, e = 1 - (1 - k) ** 2; ring(820 - e * 600, [[t2 + (i * SHUT) / N, i === N - 1 ? HOLD : t2 + ((i + 1) * SHUT) / N]]); }
  for (let i = 0; i < 9; i++) ring(220 * (1 - (i + 1) / 9) + 0.5, [[HOLD + i * 0.05, HOLD + (i + 1) * 0.05]]);
  screenK(-20, -20, W + 40, H + 40, '#14121c', [[HOLD + 0.45, HOLD + 60]], { depth: 79500 });
  A(me, 'nod', { duration: 1.0 }, t2 + 2.4);
  const mixHex = (k) => '#' + [[255, 20], [246, 18], [220, 28]].map(([a, b]) => Math.round(b + (a - b) * k).toString(16).padStart(2, '0')).join('');
  const fadeText = (line, y, size, a, b) => {
    const st = { olw: 0.1, outline: '#14121c' };
    for (let i = 0; i < 8; i++) {
      popK(line, 640, y, size, mixHex((i + 1) / 8), [[a + i * 0.06, a + (i + 1) * 0.06]], st);
      if (b < 9000) popK(line, 640, y, size, mixHex(1 - (i + 1) / 8), [[b - 0.48 + i * 0.06, b - 0.48 + (i + 1) * 0.06]], st);
    }
    popK(line, 640, y, size, mixHex(1), [[a + 0.48, b < 9000 ? b - 0.48 : b]], st);
  };
  fadeText('Liệu lần này, Vân có gật đầu không?', 648, 46, t2 + 2.0, t2 + 6.4);
  cue('n14', t2 + 2.1);
  fadeText('Còn tiếp…', 360, 64, t2 + 6.8, 9999);
  hold(9.6);
}

writeFilm(EPISODE, { title: 'Tập 2: Buổi hẹn đầu tiên', outScale: 1.5 });

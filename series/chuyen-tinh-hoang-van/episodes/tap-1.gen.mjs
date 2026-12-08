// "Chuyện tình Hoàng & Vân", Tập 1: Mẹ dắt đi xem mắt.
// Usage: node series/chuyen-tinh-hoang-van/episodes/tap-1.gen.mjs
// Each location is a "set" stacked vertically in the world (y offset = index * GAP) with its own copies of the cast;
// the camera cuts between sets. Close-ups that are pure graphics (phone screens, map, chat) live on one card row.
// Narration is burned in as subtitles laid over the current shot.
import {
  A, actions, backdrop, bar, bed, book, burst, cafeChair, cafeRoom, cafeTable, calc, card, cardRow, castIn, circle,
  clip, clockFace, cloud, codeLines, cue, cut, cycle, ellipse, expr, H, heart, hoangRoom, hold, HROOM, HS, INK, inSet,
  italianRoom, italianTable, jitter, laptopIcon, loadAudio, loopSet, mark, MHS, MIRROR, mirrorRoom, musicBed, MVS,
  nameCard, narrate, newSet, pan, PANELS, phone, pinkSet, poly, pop, r2, rect, say, school, scooter, screenRect,
  setCam, sets, sfx, SHIRTS, showCard, sparkle, streetScroll, sub, T, text, thoughtFrame, tree, vanRoom, VBED, VOICE,
  voiced, VS, W, woodSofa, writeFilm,
} from '../kit/index.mjs';
import * as nhaHoang from '../kit/places/nha-hoang.mjs';
import * as nhaVan from '../kit/places/nha-van.mjs';

const EPISODE = 'tap-1';
// Voices: male = Hoàng + narrator, female = Vân, mom = both mothers.
loadAudio(EPISODE, {
  'Có những chuyện tình bắt đầu từ ánh mắt.': 'n01', 'Còn chuyện của chúng tôi… bắt đầu từ một ông chú mai mối.': 'n02',
  'Tết năm ấy, chú của Hoàng bị ốm, không đi chúc Tết được.': 'n15', 'Chú thím là chú thím của Hoàng… nhưng lại là anh chị họ của Vân.': 'n16',
  'Nên năm đó, Vân chở mẹ đi thăm anh chị.': 'n17', 'Vân vừa về được một lúc… thì Hoàng chở mẹ tới.': 'n18', 'Và thế là… chú nảy ra một ý!': 'n19',
  'Con chúc chú thím năm mới, chú mau khỏe nha!': 'h08', 'Chúc anh chị năm mới, anh mau khỏe nha!': 'a06',
  'Ông tính mai mối hai đứa hả? Hợp đó nha!': 't01',
  'Đây là Hoàng.': 'n03', 'Mấy năm liền, người yêu duy nhất của Hoàng là…': 'n04', '…công việc ổn định.': 'n05',
  'Còn đây là Vân. Hồi trẻ… mắt để trên trời.': 'n06', 'Có tuổi rồi thì mắt để… trên gối.': 'n07',
  'Sáng hôm ấy, Hoàng tự thấy mình chưa bao giờ bảnh như vậy.': 'n08', 'Còn Vân… thì phải được mẹ hỗ trợ khởi động.': 'n09',
  'Lúc đó Vân chưa chắc về Hoàng.': 'n10', 'Nhưng Vân rất chắc về… quãng đường đi làm.': 'n11',
  'Trưa hôm đó, Hoàng ngủ gật trên bàn…': 'n12', '…và mơ thấy hai đứa sẽ yêu nhau.': 'n13',
  'Dạ… chị làm ở đâu ạ?': 'h01', 'Vân làm ở khu nào?': 'h02', 'Ơ, gần nhà mình lắm, đi tầm 10 phút là tới!': 'h03',
  'Chào Vân…': 'h04', 'Chào Vân, mình là…': 'h05', 'Mới gặp xong nhắn liền… sợ làm phiền. Để tối.': 'h06',
  'Con nhắn rồi mà không thấy trả lời.': 'h07',
  'Nhuộm vàng chóe… trẻ trâu dữ vậy trời?': 'a01', 'Quận 2.': 'a02', 'Giờ này mới nhắn hả?': 'a03',
  'Vân ơi, dậy đi con!': 'm01', 'VÂN! Dậy!': 'm02', 'Dạ chào chị! Lần đầu gặp chị, hân hạnh quá!': 'm04', 'Gọi tên cho thoải mái đi con!': 'm05',
  'Sao rồi con?': 'm06', 'Để mẹ gọi chú thím!': 'm07', 'Ừ… ừ… để tui nói nó!': 'm08',
});
// ======================= BUILD THE SETS =======================
const S = {};
S.title = newSet('title'); cafeRoom(S.title);
// Two empty chairs facing each other at a table, used for the title and the ending.
const TABLE = { x: 640, y: 640 };
const titleTable = (set) => {
  inSet(set);
  cafeChair(470, set.oy + TABLE.y, 1.3, 1, TABLE.y - 90);
  cafeChair(810, set.oy + TABLE.y, 1.3, -1, TABLE.y - 90);
  cafeTable(TABLE.x, set.oy + TABLE.y, 1.25, TABLE.y + 20, { cups: true });
};
titleTable(S.title);
S.hroom = newSet('hroom');
// Scene 2 timing is fixed below; the flicker window and cup times are absolute.
const SC2 = 8;
hoangRoom(S.hroom, { flicker: [SC2 + 0.8, SC2 + 6.2], cups: [SC2 + 1.5, SC2 + 2.4, SC2 + 3.2, SC2 + 4.0, SC2 + 4.8, SC2 + 5.5] });
S.school = newSet('school'); school(S.school);
S.loop = newSet('loop');
S.vbedIcons = newSet('vbedIcons');
S.mirror = newSet('mirror'); mirrorRoom(S.mirror);
S.street = newSet('street');
S.split = newSet('split');
S.vroom = newSet('vroom');
S.cafe = newSet('cafe'); cafeRoom(S.cafe, { menu: true });
S.wowH = newSet('wowH'); pinkSet(S.wowH);
S.wowV = newSet('wowV'); pinkSet(S.wowV, { bg: '#ffe6ef' });
S.chi = newSet('chi');
S.hot = newSet('hot');
S.cool = newSet('cool');
S.wait = newSet('wait');
S.vbedNight = newSet('vbedNight');
S.hhome = newSet('hhome'); nhaHoang.living(S.hhome);
S.vhome = newSet('vhome'); nhaVan.living(S.vhome);
S.end = newSet('end'); italianRoom(S.end);
inSet(S.end);
cafeChair(505, S.end.oy + TABLE.y, 1.2, 1, TABLE.y - 90);
cafeChair(775, S.end.oy + TABLE.y, 1.2, -1, TABLE.y - 90);
italianTable(TABLE.x, S.end.oy + TABLE.y, 0.8, TABLE.y + 20);
// Graphic cards go on their own row, right below these sets.
cardRow();

// ======================= CAST PER SET =======================
const C = {};
C.h_hroom = castIn(S.hroom, 'hoang', { x: HROOM.x, y: HROOM.y, scale: 1.9, facing: 'right', expression: 'fierce', outfit: 'plain', colors: { shirt: '#8fa3b8' } });
C.v_school = castIn(S.school, 'vanYoung', { x: -80, y: 640, scale: 1.4, facing: 'right' });
C.b1_school = castIn(S.school, 'boy1', { x: 520, y: 600, scale: 1.5, facing: 'right' });
C.b2_school = castIn(S.school, 'boy2', { x: 820, y: 600, scale: 1.5, facing: 'left' });
C.loop = PANELS.map((p, i) => castIn(S.loop, 'van', { idSuffix: `${i}`, x: p.x + (i === 2 ? -40 : 0), y: i === 2 ? 470 : 540, scale: 1.25, visible: false, facing: i === 1 ? 'left' : 'right' }));
C.v_icons = castIn(S.vbedIcons, 'van', { x: VBED.x, y: VBED.y, scale: 1.6, facing: 'left', glasses: false, expression: 'neutral' });
// Mirror: three shirts, each with its reflection (facing back at him).
C.mirror = Object.entries(SHIRTS).map(([k, c]) => ({
  me: castIn(S.mirror, 'hoang', { idSuffix: `_${k}`, x: MIRROR.me, y: 600, scale: 1.8, facing: 'right', visible: k === 'blue', colors: { shirt: c } }),
  ref: castIn(S.mirror, 'hoang', { idSuffix: `_${k}_ref`, x: MIRROR.x + 200, y: 560, scale: 1.45, facing: 'left', visible: k === 'blue', colors: { shirt: c } }),
}));
const BIKE = { x: 640, y: 560 };
C.h_street = castIn(S.street, 'hoang', { x: BIKE.x + 10, y: BIKE.y, scale: 1.5, facing: 'right', expression: 'happy' });
C.m_street = castIn(S.street, 'meH', { x: BIKE.x - 90, y: BIKE.y - 2, scale: 1.42, facing: 'right', expression: 'happy' });
C.h_split = castIn(S.split, 'hoang', { x: 330, y: 520, scale: 1.0, facing: 'right', expression: 'happy' });
C.m_split = castIn(S.split, 'meH', { x: 270, y: 518, scale: 0.95, facing: 'right', expression: 'happy' });
C.v_vroom = castIn(S.vroom, 'van', { x: VBED.x, y: VBED.y, scale: 1.6, facing: 'left', glasses: false, visible: false });
C.v2_vroom = castIn(S.vroom, 'van', { idSuffix: '2', x: 400, y: 640, scale: 1.6, facing: 'left', glasses: false, visible: false });
C.v3_vroom = castIn(S.vroom, 'van', { idSuffix: '3', x: 400, y: 640, scale: 1.6, facing: 'left', visible: false, expression: 'surprised' });
C.mv_vroom = castIn(S.vroom, 'meV', { x: 330, y: 600, scale: 1.6, facing: 'right', visible: false });
C.mvBig_vroom = castIn(S.vroom, 'meV', { idSuffix: 'Big', x: 560, y: 700, scale: 3.2, facing: 'right', visible: false, expression: 'angry' });
// Café (main): Hoàng left, Vân right, moms' table on the right edge.
const CAFE = { y: 640, h: 430, v: 850, table: 640, momTable: 1110 };
C.h_cafe = castIn(S.cafe, 'hoang', { x: -150, y: CAFE.y, scale: HS, facing: 'right' });
C.mh_cafe = castIn(S.cafe, 'meH', { x: -260, y: CAFE.y, scale: MHS, facing: 'right' });
C.v_cafe = castIn(S.cafe, 'van', { x: 1430, y: CAFE.y, scale: VS, facing: 'left' });
C.mv_cafe = castIn(S.cafe, 'meV', { x: 1540, y: CAFE.y, scale: MVS, facing: 'left' });
C.h_wow = castIn(S.wowH, 'hoang', { x: 640, y: 1000, scale: 4.6, facing: 'right', expression: 'surprised' });
C.v_wow = castIn(S.wowV, 'van', { x: 640, y: 1040, scale: 5.4, facing: 'left', expression: 'happy' });
C.v_chi = castIn(S.chi, 'van', { x: 640, y: 1040, scale: 5.4, facing: 'left', expression: 'angry' });
C.v_hot = castIn(S.hot, 'van', { x: 644, y: 565, scale: 1.05, facing: 'right', expression: 'scared' });
C.v_cool = castIn(S.cool, 'van', { x: 640, y: 560, scale: 1.4, facing: 'right', expression: 'happy' });
C.h_wait = castIn(S.wait, 'hoang', { x: 300, y: 560, scale: 1.3, facing: 'right' });
C.v_wait = castIn(S.wait, 'van', { x: 1000, y: 540, scale: 1.3, facing: 'left', glasses: false });
C.v_night = castIn(S.vbedNight, 'van', { x: VBED.x, y: VBED.y, scale: 1.6, facing: 'left', glasses: false, expression: 'thinking' });
C.h_hhome = castIn(S.hhome, 'hoang', { x: 880, y: 640, scale: HS, facing: 'left', expression: 'sad' });
C.mh_hhome = castIn(S.hhome, 'meH', { x: 410, y: 470, scale: MHS, facing: 'right' });
C.bh_hhome = castIn(S.hhome, 'boH', { x: 250, y: 470, scale: MHS, facing: 'right' });
C.mv_vhome = castIn(S.vhome, 'meV', { x: 380, y: 640, scale: 1.3, facing: 'right' });
C.v_vhome = castIn(S.vhome, 'van', { x: 900, y: 640, scale: 1.3, facing: 'left', glasses: false });
C.h_end = castIn(S.end, 'hoang', { x: 505, y: TABLE.y - 74, scale: 1.4, facing: 'right', visible: false, expression: 'happy' });
C.v_end = castIn(S.end, 'van', { x: 775, y: TABLE.y - 74, scale: 1.19, facing: 'left', visible: false, expression: 'happy' });

// ---------------- Hồi 1 — Hai kẻ ế ----------------
// Cảnh 1 — Mở đầu (0:00–0:08)
mark('c1');
cut(S.title, 640, 380, 1.0);
musicBed('m_main', 0.16); sfx('s_cafe', 0, 0.22, { loop: true, len: 8 });
pan(S.title, 640, 420, 1.12, 7.5, 'linear');
setCam({ x: 640, y: S.title.oy + 380, z: 1 });
inSet(S.title);
screenRect(110, 100, 1060, 170, '#ffffff', [[1.0, 8]], { r: 30, ink: true, opacity: 0.92 });
pop('MỐI LƯƠNG DUYÊN TỪ VIỆC MAI MỐI', 640, 170, 50, '#e0645a', [[1.0, 8]], { outline: '#ffffff', olw: 10 });
heart(640, S.title.oy + 245, 22, '#f2a0b8', { depth: 80001, when: [[1.6, 8]] });
narrate(['"Có những chuyện tình bắt đầu từ ánh mắt.', 'Còn chuyện của chúng tôi… bắt đầu từ một ông chú mai mối."'], 2.6, [2.6, 2.8]);
hold(8);

// ---------------- Hồi 0 — Tết năm ấy: the matchmaking ----------------
// Hoàng's uncle (chú) is sick over Tết. Vân (his younger cousin) brings her mother to visit; right after they
// leave, Hoàng brings his mother. Chú puts two and two together. Chú never speaks: his idea is a thought bubble.
mark('c0');
{
  // Tết decorations
  const maiTree = (x, y, k) => {
    poly([[x - 30 * k, y - 60 * k], [x + 30 * k, y - 60 * k], [x + 22 * k, y], [x - 22 * k, y]], '#3f7fbf', { ink: true });
    rect(x - 34 * k, y - 68 * k, 68 * k, 12 * k, '#5b97d1', { r: 3, ink: true });
    for (const [a, l] of [[-28, 150], [-8, 190], [14, 170], [34, 130], [-48, 110]]) bar(x, y - 60 * k, l * k, 5 * k, a, '#6b4226');
    for (let i = 0; i < 34; i++) {
      const a = ((-50 + ((i * 37) % 90)) * Math.PI) / 180, r = (60 + ((i * 53) % 130)) * k;
      const fx = x + Math.sin(a) * r, fy = y - 60 * k - Math.cos(a) * r;
      circle(fx, fy, 7 * k, '#ffd23f', { ink: true, stroke: '#c98a00', lw: 0.8 });
      circle(fx, fy, 2.5 * k, '#e0702a');
    }
  };
  const lantern = (x, y, k) => {
    rect(x - 1.5, y - 80 * k, 3, 80 * k, '#6b4226');
    ellipse(x, y + 30 * k, 34 * k, 40 * k, '#e0302a', { ink: true });
    for (const dx of [-14, 0, 14]) rect(x + dx * k - 1.5 * k, y - 6 * k, 3 * k, 72 * k, '#b81e1a');
    rect(x - 16 * k, y - 12 * k, 32 * k, 8 * k, '#ffd23f', { ink: true });
    rect(x - 16 * k, y + 64 * k, 32 * k, 8 * k, '#ffd23f', { ink: true });
    for (const dx of [-6, 0, 6]) rect(x + dx * k - 1, y + 72 * k, 2, 24 * k, '#ffd23f');
  };
  const couplet = (x, y, words) => {
    rect(x - 48, y, 96, 60 + words.length * 56, '#d9302a', { ink: true });
    words.forEach((w, i) => text(x, y + 50 + i * 56, w, 18, '#ffd23f'));
  };

  // Chú thím's living room
  const S_TH = newSet('tetHome'), oy = S_TH.oy;
  rect(0, oy, W, H, '#fbe3c4');
  rect(0, oy + 560, W, 160, '#d9a877');
  rect(0, oy + 548, W, 12, '#b98a5a');
  for (let i = 0; i < 7; i++) rect(0, oy + 590 + i * 22, W, 2, '#c99a68');
  rect(400, oy + 34, 480, 70, '#d9302a', { r: 8, ink: true });
  text(640, oy + 70, 'CHÚC MỪNG NĂM MỚI', 30, '#ffd23f');
  couplet(330, oy + 140, ['AN', 'KHANG']);
  couplet(950, oy + 140, ['THỊNH', 'VƯỢNG']);
  lantern(200, oy + 90, 1); lantern(1080, oy + 90, 1);
  rect(40, oy + 250, 170, 300, '#a8703f', { ink: true });
  rect(56, oy + 266, 138, 284, '#3b2a20');
  woodSofa(520, 1000, oy + 436, oy + 560, '#e0504a', 570);
  // Side table with the five-fruit tray, the hoa mai in a pot
  rect(1062, oy + 470, 120, 14, '#8a5a36', { r: 4, ink: true, depth: 610 });
  rect(1072, oy + 484, 10, 120, '#6a4226', { depth: 610 });
  rect(1162, oy + 484, 10, 120, '#6a4226', { depth: 610 });
  ellipse(1122, oy + 466, 54, 10, '#f2c94c', { ink: true, depth: 611 });
  for (const [dx, c] of [[-24, '#f2994a'], [0, '#5aa64a'], [22, '#e0504a'], [-10, '#ffd23f'], [12, '#f2994a']]) circle(1122 + dx, oy + 450 - (dx === -10 || dx === 12 ? 12 : 0), 12, c, { ink: true, depth: 612 });
  maiTree(1215, oy + 600, 1.05);

  // Cast
  const chu = castIn(S_TH, 'chu', { x: 700, y: 470, scale: 1.5, facing: 'left', expression: 'sad' });
  const thim = castIn(S_TH, 'thim', { x: 860, y: 470, scale: 1.45, facing: 'left', expression: 'sad' });
  const vTH = castIn(S_TH, 'van', { x: -120, y: 640, scale: VS, facing: 'right', expression: 'happy' });
  const mvTH = castIn(S_TH, 'meV', { x: -240, y: 640, scale: MVS, facing: 'right', expression: 'happy' });
  const hTH = castIn(S_TH, 'hoang', { x: -120, y: 640, scale: HS, facing: 'right', expression: 'happy' });
  const mhTH = castIn(S_TH, 'meH', { x: -250, y: 640, scale: MHS, facing: 'right', expression: 'happy' });
  // Sick props on chú: an ice pack on the head and a thermometer
  const sickWhen = [[T, T + 60]];
  rect(672, oy + 280, 54, 14, '#8fd0f0', { r: 7, ink: true, depth: 80000, when: sickWhen });
  bar(736, oy + 330, 26, 4, 115, '#ffffff', { ink: true, stroke: INK, lw: 0.8, depth: 80000, when: sickWhen });
  circle(758, oy + 340, 3.5, '#e0504a', { depth: 80001, when: sickWhen });

  // The road there, Tết flags and lanterns over the scrolling street
  const S_TR = newSet('tetRoad'), ry = S_TR.oy;
  const roadA = T, roadB = T + 60;
  streetScroll(ry, 0, W, ry + 600, roadA - 1, roadB);
  for (let i = 0; i < 6; i++) {
    const x = 90 + i * 230;
    rect(x - 2, ry + 120, 4, 480, '#6b6b78');
    poly([[x + 2, ry + 120], [x + 70, ry + 135], [x + 2, ry + 165]], '#d9302a', { ink: true });
    text(x + 26, ry + 142, '★', 14, '#ffd23f');
  }
  for (let i = 0; i < 7; i++) lantern(60 + i * 200, ry + 40, 0.7);
  rect(0, ry + 34, W, 4, '#6b4226');
  const vR = castIn(S_TR, 'van', { x: 650, y: 560, scale: 1.15, facing: 'right', expression: 'happy', visible: false });
  const mvR = castIn(S_TR, 'meV', { x: 570, y: 558, scale: 1.12, facing: 'right', expression: 'happy', visible: false });
  const hR = castIn(S_TR, 'hoang', { x: 650, y: 560, scale: 1.4, facing: 'right', expression: 'happy', visible: false });
  const mhR = castIn(S_TR, 'meH', { x: 560, y: 558, scale: 1.3, facing: 'right', expression: 'happy', visible: false });

  // P1 — Tết, chú is sick
  inSet(S_TH);
  cut(S_TH, 760, 400, 1.15);
  musicBed('m_tet', 0.14);
  pop('TẾT NĂM ẤY', 470, 70, 40, '#d9302a', [[T, T + 3]], { olw: 8 });
  A(chu, 'sit', { duration: 60 }); A(thim, 'sit', { duration: 60 });
  A(chu, 'tremble', { duration: 9 });
  sfx('s_cough', 0.8, 0.5); sfx('s_cough', 3.4, 0.5);
  pop('khụ khụ…', 560, 250, 28, '#7a5a8a', [[T + 0.8, T + 2.0], [T + 3.4, T + 4.4]]);
  sub('"Tết năm ấy, chú của Hoàng bị ốm, không đi chúc Tết được."', T + 0.4, 4.0);
  hold(4.4);
  nameCard(['CHÚ & THÍM', 'Chú thím của Hoàng', '…và là anh chị họ của Vân'], T + 0.2, 5.2);
  sub('"Chú thím là chú thím của Hoàng… nhưng lại là anh chị họ của Vân."', T + 0.3, 4.8);
  hold(5.2);

  // P2 — Vân drives her mother over on the red scooter
  inSet(S_TR);
  const p2 = T;
  scooter(640, ry + 560, 1.1, { depth: 566, color: '#d9413a', when: [[p2 - 0.1, p2 + 6]] });
  cut(S_TR, 640, 400, 1.15);
  A(vR, 'appear', { duration: 0.05 }); A(mvR, 'appear', { duration: 0.05 });
  A(vR, 'sit', { duration: 6 }); A(mvR, 'sit', { duration: 6 });
  A(mvR, 'nod', { duration: 2 }, T + 1.2);
  sfx('s_scooter', 0, 0.4, { loop: true, len: 4.2 }); sfx('s_firecracker', 0.5, 0.3, { loop: true, len: 3.5 });
  sub('"Nên năm đó, Vân chở mẹ đi thăm anh chị."', T + 0.4, 3.4);
  hold(4.2);
  A(vR, 'disappear', { duration: 0.05 }); A(mvR, 'disappear', { duration: 0.05 });

  // P3 — the visit
  inSet(S_TH);
  cut(S_TH);
  A(vTH, 'walk', { to: 400, duration: 2.0 }); A(mvTH, 'walk', { to: 270, duration: 2.0 });
  expr(thim, 'happy', T + 1.0);
  hold(2.1);
  // Gift box held out, then set down
  const gift = (x, y, when) => {
    rect(x - 22, y - 18, 44, 36, '#d9302a', { r: 3, ink: true, depth: 80000, when });
    rect(x - 3, y - 18, 6, 36, '#ffd23f', { depth: 80001, when });
    rect(x - 22, y - 3, 44, 6, '#ffd23f', { depth: 80001, when });
  };
  gift(450, oy + 540, [[T, T + 2.8]]);
  gift(1100, oy + 440, [[T + 2.8, T + 60]]);
  A(vTH, 'gesture', { duration: 1.6 });
  say(vTH, 'Chúc anh chị năm mới, anh mau khỏe nha!', 2.4, { gesture: true });
  A(chu, 'nod', { duration: 1.4 }, T + 0.6);
  hold(2.6);
  A(mvTH, 'nod', { duration: 1.2 }); expr(chu, 'happy', T, 2);
  hold(1.2);
  A(vTH, 'wave', { duration: 1.2 }); A(mvTH, 'wave', { duration: 1.2 }); A(thim, 'wave', { duration: 1.2 });
  hold(1.2);
  A(vTH, 'walk', { to: -160, duration: 1.8 }); A(mvTH, 'walk', { to: -260, duration: 1.8 });
  hold(1.9);

  // P4 — not long after, Hoàng drives his mother over
  inSet(S_TR);
  const p4 = T;
  scooter(640, ry + 560, 1.3, { depth: 566, color: '#4a7bd0', when: [[p4 - 0.1, p4 + 6]] });
  cut(S_TR, 640, 400, 1.15);
  pop('MỘT LÚC SAU…', 640, 90, 40, '#3b3b48', [[T, T + 2]], { olw: 8 });
  A(hR, 'appear', { duration: 0.05 }); A(mhR, 'appear', { duration: 0.05 });
  A(hR, 'sit', { duration: 6 }); A(mhR, 'sit', { duration: 6 });
  sfx('s_scooter', 0, 0.4, { loop: true, len: 4.2 }); sfx('s_firecracker', 0.8, 0.3, { loop: true, len: 3 });
  sub('"Vân vừa về được một lúc… thì Hoàng chở mẹ tới."', T + 0.4, 3.6);
  hold(4.2);
  A(hR, 'disappear', { duration: 0.05 }); A(mhR, 'disappear', { duration: 0.05 });

  // P5 — Hoàng's visit; chú looks from the door to Hoàng and back
  inSet(S_TH);
  cut(S_TH);
  A(hTH, 'walk', { to: 410, duration: 2.0 }); A(mhTH, 'walk', { to: 270, duration: 2.0 });
  hold(2.1);
  say(hTH, 'Con chúc chú thím năm mới, chú mau khỏe nha!', 2.6, { gesture: true });
  A(chu, 'nod', { duration: 1.2 }, T + 0.4);
  hold(2.8);
  // He glances at the door Vân just left by, then back at Hoàng
  cut(S_TH, 620, 380, 1.6);
  expr(chu, 'thinking');
  pop('?', 600, 170, 60, '#3f6296', [[T + 0.2, T + 1.8]], { olw: 6 });
  A(chu, 'turn', { facing: 'right' }, T + 0.4); A(chu, 'turn', { facing: 'left' }, T + 1.2);
  hold(1.8);

  // P6 — the idea
  cut(S_TH, 760, 330, 2.0);
  expr(chu, 'happy');
  sfx('s_bulb', 0, 0.6);
  const idea = [[T, T + 3.6]];
  // Light bulb over chú's head
  circle(640, oy + 200, 26, '#fff3a0', { ink: true, depth: 90000, when: idea });
  rect(630, oy + 224, 20, 16, '#9aa3b0', { r: 3, ink: true, depth: 90000, when: idea });
  for (let i = 0; i < 8; i++) bar(640 + Math.sin(i * 0.785) * 36, oy + 200 - Math.cos(i * 0.785) * 36, 14, 3, i * 45, '#ffd23f', { depth: 90000, when: idea });
  pop('BÙM!', 700, 120, 60, '#e0504a', [[T, T + 1.2]], { olw: 8 });
  // Thought bubble: Hoàng and Vân with a heart between them
  for (const [x, y, r] of [[770, 280, 8], [792, 255, 13]]) circle(x, oy + y, r, '#ffffff', { ink: true, when: idea });
  for (const [x, y, r] of [[860, 200, 52], [930, 180, 60], [1000, 200, 52], [900, 238, 48], [970, 238, 48]]) circle(x, oy + y, r + 3, INK, { when: idea });
  for (const [x, y, r] of [[860, 200, 52], [930, 180, 60], [1000, 200, 52], [900, 238, 48], [970, 238, 48]]) circle(x, oy + y, r, '#ffffff', { when: idea });
  heart(930, oy + 175, 18, '#f2a0b8', { when: idea });
  const miniH = castIn(S_TH, 'hoang', { idSuffix: 'mini', x: 895, y: 268, scale: 0.42, facing: 'right', expression: 'happy', visible: false });
  const miniV = castIn(S_TH, 'van', { idSuffix: 'mini', x: 965, y: 268, scale: 0.36, facing: 'left', expression: 'happy', visible: false });
  // The bubble is plain backdrop (no depth), so the two little figures draw on top of it.
  for (const c of [miniH, miniV]) { A(c, 'appear', { duration: 0.2 }, T + 0.3); A(c, 'disappear', { duration: 0.2 }, T + 3.4); }
  sub('"Và thế là… chú nảy ra một ý!"', T + 0.3, 3.2);
  hold(3.6);
  // Thím reads his mind
  cut(S_TH, 790, 380, 1.5);
  expr(thim, 'happy');
  say(thim, 'Ông tính mai mối hai đứa hả? Hợp đó nha!', 2.8, { gesture: true });
  A(chu, 'nod', { duration: 1.6 }, T + 0.8);
  hold(3.0);
  musicBed('m_main', 0.16);
}

// Cảnh 2 — Giới thiệu Hoàng (0:08–0:22)
mark('c2');
cut(S.hroom, 700, 380, 1.15);
sfx('s_tick', 0.8, 0.35, { loop: true, len: 5.4 }); sfx('s_typing', 0.8, 0.3, { loop: true, len: 5.4 });
A(C.h_hroom, 'sit', { duration: 14 });
A(C.h_hroom, 'tremble', { duration: 5.2 }, T + 0.8);
pan(S.hroom, 640, 360, 1.0, 5.4, 'linear');
hold(6.2);
cut(S.hroom, 560, 400, 1.3);
sfx('s_bubble', 0.3, 0.6);
expr(C.h_hroom, 'happy');
nameCard(['HOÀNG', 'Lập trình viên · 1m74', 'Lý do ế: bận phát triển bản thân'], T + 0.3, 7.5);
narrate(['"Đây là Hoàng.', 'Mấy năm liền, người yêu duy nhất của Hoàng là…', '…công việc ổn định."'], T + 1.0, [1.8, 3.0, 2.4]);
A(C.h_hroom, 'nod', { duration: 1.4 }, T + 5.2);
hold(7.8);

// Cảnh 3 — Giới thiệu Vân (0:22–0:42)
mark('c3');
// 3a: back in school
cut(S.school, 640, 380, 1.05);
A(C.v_school, 'walk', { to: 1400, duration: 6.4 });
A(C.b1_school, 'wave', { duration: 1.6 }, T + 1.6); expr(C.b1_school, 'happy', T + 1.4);
A(C.b2_school, 'wave', { duration: 1.6 }, T + 1.6); expr(C.b2_school, 'happy', T + 1.4);
expr(C.b1_school, 'sad', T + 3.6); expr(C.b2_school, 'sad', T + 3.6);
A(C.b1_school, 'turn', { facing: 'right' }, T + 3.6);
const schoolT = T;
inSet(S.school);
// "Hứ!" floats above Vân as she passes the boys (camera is static here, so screen = world).
for (const a of [schoolT + 2.0, schoolT + 3.1]) text(-80 + (1480 / 6.4) * (a + 0.5 - schoolT), S.school.oy + 420, 'Hứ!', 34, '#c94a3a', { depth: 80000, when: [[a, a + 1.0]], outline: '#ffffff', olw: 6 });
cue('a05', schoolT + 2.0);
sub('"Còn đây là Vân. Hồi trẻ… mắt để trên trời."', T + 1.2, 4.6);
hold(6.4);
// 3b: the routine loop, three times, faster each time
const loopSteps = [];
{
  let t = T + 0.3;
  for (const step of [0.75, 0.5, 0.3]) for (let i = 0; i < 3; i++) { loopSteps.push([t, t + step, i]); t += step; }
}
loopSet(S.loop, T, loopSteps);
cut(S.loop);
for (const [a] of loopSteps) cue('s_bubble', a, 0.35);
for (const [a, b, i] of loopSteps) { A(C.loop[i], 'appear', { duration: 0.05 }, a); A(C.loop[i], 'disappear', { duration: 0.05 }, b - 0.05); }
A(C.loop[2], 'sit', { duration: 6 }, T);
hold(5.2);
// 3c: bed, invitations fly in, blanket over the head
cut(S.vbedIcons, 760, 380, 1.1);
for (let i = 0; i < 3; i++) sfx('s_bubble', 0.4 + i * 0.6, 0.5);
sfx('s_pop', 3.6, 0.5);
vanRoom(S.vbedIcons, { blanketWhen: [[0, 9999]], lump: [[T + 3.4, T + 9]] });
A(C.v_icons, 'sit', { duration: 9 });
A(C.v_icons, 'disappear', { duration: 0.2 }, T + 3.2);
{
  inSet(S.vbedIcons);
  const oy = S.vbedIcons.oy;
  const icons = [['SỰ KIỆN', 300, 150, '#f2c94c'], ['CÂU LẠC BỘ', 560, 110, '#a8d8c8'], ['APP HẸN HÒ', 420, 300, '#f7b9c9']];
  icons.forEach(([label, x, y, c], i) => {
    const a = T + 0.4 + i * 0.6;
    rect(x - 100, oy + y - 34, 200, 68, c, { r: 18, ink: true, depth: 80000, when: [[a, T + 9]] });
    text(x, oy + y, label, 24, '#3b3b48', { depth: 80001, when: [[a, T + 9]] });
    bar(x - 90, oy + y - 30, 200, 9, 110, '#e0504a', { depth: 80002, when: [[T + 3.6 + i * 0.25, T + 9]] });
  });
}
nameCard(['VÂN', 'Kế toán · 1m52', 'Lý do ế: hồi trẻ kén, bây giờ… lười'], T + 4.0, 4.8);
sub('"Có tuổi rồi thì mắt để… trên gối."', T + 4.6, 3.6);
hold(8.6);

// ---------------- Hồi 2 — Sáng hôm xem mắt ----------------
// Cảnh 4 — Nhà Hoàng (0:42–0:58)
mark('c4');
cut(S.mirror, 700, 380, 1.05);
{
  const [blue, green, red] = C.mirror;
  inSet(S.mirror);
  const oy = S.mirror.oy;
  const swap = (from, to, at) => { for (const k of ['me', 'ref']) { A(from[k], 'disappear', { duration: 0.15 }, at); A(to[k], 'appear', { duration: 0.15 }, at + 0.15); } };
  expr(blue.me, 'thinking', T + 0.4); expr(blue.ref, 'thinking', T + 0.4);
  A(blue.me, 'shakeHead', { duration: 1.2 }, T + 0.6); A(blue.ref, 'shakeHead', { duration: 1.2 }, T + 0.6);
  text(MIRROR.me, oy + 300, '✗', 60, '#e0504a', { depth: 80000, when: [[T + 1.2, T + 2.0]] });
  swap(blue, green, T + 2.0);
  expr(green.me, 'thinking', T + 2.2); expr(green.ref, 'thinking', T + 2.2);
  A(green.me, 'shakeHead', { duration: 1.2 }, T + 2.5); A(green.ref, 'shakeHead', { duration: 1.2 }, T + 2.5);
  text(MIRROR.me, oy + 300, '✗', 60, '#e0504a', { depth: 80000, when: [[T + 3.0, T + 3.8]] });
  swap(green, red, T + 3.8);
  expr(red.me, 'happy', T + 4.1); expr(red.ref, 'happy', T + 4.1);
  A(red.me, 'nod', { duration: 1.2 }, T + 4.3); A(red.ref, 'nod', { duration: 1.2 }, T + 4.3);
  text(MIRROR.me, oy + 300, '✓', 60, '#4fb286', { depth: 80000, when: [[T + 4.6, T + 5.6]] });
  sfx('s_ting', 4.6, 0.6);
  hold(5.6);
  // Hair, glasses, wink
  cut(S.mirror, 760, 400, 1.7);
  A(red.me, 'gesture', { duration: 1.4 }); A(red.ref, 'gesture', { duration: 1.4 });
  expr(red.me, 'wink', T + 1.4); expr(red.ref, 'wink', T + 1.4);
  for (const [x, y, s] of [[MIRROR.me + 30, 330, 16], [MIRROR.x + 230, 360, 12]]) sparkle(x, oy + y, s, '#ffd35a', { ink: true, depth: 80000, when: [[T + 1.3, T + 3.4]] });
  hold(1.4);
  pop('✦ Lịch sự ✦', 640, 160, 54, '#d9413a', [[T, T + 2.2]]);
  sfx('s_ting', 0, 0.6);
  hold(2.4);
}
// 4b: on the scooter with mom
inSet(S.street);
{
  const oy = S.street.oy, a = T, b = T + 8.2;
  streetScroll(oy, 0, W, oy + 600, a - 1, b + 1);
  scooter(BIKE.x, oy + BIKE.y, 1.3, { depth: BIKE.y + 6 });
  for (let i = 0; i < 6; i++) text(BIKE.x - 160 - i * 60, oy + 360 - (i % 2) * 40, i % 2 ? '♫' : '♪', 40, '#7a5a8a', { depth: 80000, when: cycle(a + 0.3 + i * 0.12, b, 0.5, 2, i % 2) });
  cut(S.street, 640, 400, 1.15);
  sfx('s_scooter', 0, 0.45, { loop: true, len: 7.6 }); sfx('s_birds', 0, 0.3, { loop: true, len: 7.6 });
  A(C.h_street, 'sit', { duration: 8.4 }); A(C.m_street, 'sit', { duration: 8.4 });
  A(C.h_street, 'nod', { duration: 6 }, T + 0.5);
  A(C.m_street, 'nod', { duration: 2 }, T + 3);
  sub('"Sáng hôm ấy, Hoàng tự thấy mình chưa bao giờ bảnh như vậy."', T + 1.0, 5.0);
  hold(7.6);
}

// Cảnh 5 — Nhà Vân, cùng lúc đó (0:58–1:15)
mark('c5');
inSet(S.split);
{
  const oy = S.split.oy, a = T, b = T + 3.6;
  streetScroll(oy, 0, 640, oy + 560, a - 1, b + 1);
  scooter(300, oy + 520, 0.85, { depth: 526 });
  rect(640, oy, 640, H, '#fde9ef');
  bed(740, 1150, oy + 440, 9999, { duvet: false, lump: [[0, 9999]], lumpX: 960 });
  text(990, oy + 330, 'z z z', 40, '#9b7bc4');
  rect(636, oy, 8, H, '#3b3b48');
  text(320, oy + 60, 'Hoàng', 30, '#3f6296', { outline: '#ffffff' });
  text(960, oy + 60, 'Vân', 30, '#d9608a', { outline: '#ffffff' });
  cut(S.split);
  sfx('s_scooter', 0, 0.3, { loop: true, len: 3.4 }); sfx('s_snore', 0.3, 0.6, { loop: true, len: 3.1 });
  A(C.h_split, 'sit', { duration: 4 }); A(C.m_split, 'sit', { duration: 4 });
  hold(3.4);
}
// 5b: Vân's room; three wake-up calls
vanRoom(S.vroom, { lump: [[T, T + 4.6]], blanketWhen: [[0, 9999]] });
cut(S.vroom, 640, 380, 1.0);
A(C.mv_vroom, 'appear', { duration: 0.3 }); A(C.mv_vroom, 'walk', { to: 620, duration: 1.0 }, T + 0.3);
hold(1.3);
say(C.mv_vroom, 'Vân ơi, dậy đi con!', 1.7, { gesture: true }); hold(1.8);
inSet(S.vroom);
cue('a04');
text(990, S.vroom.oy + 360, 'ừm…', 30, '#7a5a8a', { depth: 80000, when: [[T, T + 1.0]] }); hold(1.0);
expr(C.mv_vroom, 'angry');
say(C.mv_vroom, 'VÂN! Dậy!', 1.4, { gesture: true }); hold(1.4);
text(990, S.vroom.oy + 360, '(trở mình)', 26, '#7a5a8a', { depth: 80000, when: [[T, T + 1.0]] }); hold(1.0);
// Third time: mom puffs up to twice the size, smoke on the head, the frame shakes
A(C.mv_vroom, 'disappear', { duration: 0.05 }); A(C.mvBig_vroom, 'appear', { duration: 0.1 });
A(C.mvBig_vroom, 'tremble', { duration: 1.8 });
{
  const oy = S.vroom.oy, [j0, j1] = jitter(T, T + 1.8, 0.06);
  for (const [i, w] of [[0, j0], [1, j1]]) pop('DẬY NGAY!!!', 760 + i * 14, 200 + i * 8, 96, '#e0504a', w, { olw: 12 });
  cue('m03', T, 1); cue('s_drum', T, 0.9);
  for (let i = 0; i < 4; i++) cloud(260 + i * 60, oy + 40 + (i % 2) * 30, 0.5, '#9a9aa6', { depth: 80000, when: [[T, T + 1.9]] });
}
hold(1.9);
// Vân pops up like a spring
A(C.mvBig_vroom, 'disappear', { duration: 0.05 }); A(C.mv_vroom, 'appear', { duration: 0.05 });
A(C.v_vroom, 'appear', { duration: 0.05 }); A(C.v_vroom, 'jump', { duration: 0.6 }, T + 0.05); expr(C.v_vroom, 'surprised');
sfx('s_boing', 0.05, 0.6);
A(C.v_vroom, 'startle', { duration: 0.6 }, T + 0.05);
expr(C.mv_vroom, 'neutral', T);
hold(0.8);
A(C.v_vroom, 'disappear', { duration: 0.05 });
// 5c: fast-forward x4 at the vanity
{
  const t0 = T, steps = ['rửa mặt', 'kẻ mắt', 'đánh son', 'đeo kính'];
  A(C.v2_vroom, 'appear', { duration: 0.05 });
  cut(S.vroom, 520, 380, 1.25);
  pop('▶▶ x4', 1080, 80, 44, '#3b3b48', [[t0, t0 + 3.6]], { olw: 6 });
  cue('s_ff', t0, 0.5);
  steps.forEach((s, i) => {
    const a = t0 + 0.2 + i * 0.6;
    A(C.v2_vroom, 'move', { to: { x: 380 + (i % 2) * 60 }, duration: 0.25, easing: 'linear' }, a);
    A(C.v2_vroom, 'tremble', { duration: 0.5 }, a);
    pop(s, 300 + (i % 2) * 240, 180 + i * 50, 34, '#d9608a', [[a, a + 0.6]]);
  });
  A(C.v2_vroom, 'disappear', { duration: 0.05 }, t0 + 2.6); A(C.v3_vroom, 'appear', { duration: 0.05 }, t0 + 2.6);
  A(C.v3_vroom, 'run', { to: 100, duration: 0.8 }, t0 + 2.8);
  pop('(còn một chiếc giày chưa xỏ!)', 640, 560, 30, '#3b3b48', [[t0 + 2.8, t0 + 4.4]], { olw: 5 });
  sub('"Còn Vân… thì phải được mẹ hỗ trợ khởi động."', t0 + 0.4, 4.0);
  A(C.mv_vroom, 'shakeHead', { duration: 1.4 }, t0 + 3.2);
  hold(4.6);
}

// ---------------- Hồi 3 — Ở quán cà phê ----------------
// Café furniture (two tables), built now that the cast is placed.
inSet(S.cafe);
cafeTable(CAFE.table, S.cafe.oy + CAFE.y, 1.15, CAFE.y + 20, { cups: true });
cafeTable(CAFE.momTable, S.cafe.oy + 600, 0.9, 520);
cafeChair(CAFE.h - 10, S.cafe.oy + CAFE.y, 1.15, 1, CAFE.y - 80);
cafeChair(CAFE.v + 10, S.cafe.oy + CAFE.y, 1.15, -1, CAFE.y - 80);
// Cảnh 6 — Hai bà mẹ (1:15–1:22)
mark('c6');
sfx('s_cafe', 0, 0.2, { loop: true, len: 8 });
cut(S.cafe);
A(C.mh_cafe, 'walk', { to: 560, duration: 2.2 }); A(C.h_cafe, 'walk', { to: CAFE.h, duration: 2.2 });
A(C.mv_cafe, 'walk', { to: 720, duration: 2.2 }); A(C.v_cafe, 'walk', { to: CAFE.v, duration: 2.2 });
hold(2.2);
// First time they meet: a polite bow each, then introductions.
expr(C.mh_cafe, 'happy'); expr(C.mv_cafe, 'happy');
A(C.mh_cafe, 'nod', { duration: 1.2 }); A(C.mv_cafe, 'nod', { duration: 1.2 });
hold(1.0);
say(C.mh_cafe, 'Dạ chào chị! Lần đầu gặp chị, hân hạnh quá!', 2.2, { gesture: true });
hold(2.2);
A(C.mv_cafe, 'say', { text: 'Dạ, chào chị! Hân hạnh!', duration: 1.6 });
hold(1.8);
// Off to the next table together, already chatting
A(C.mh_cafe, 'walk', { to: 1040, duration: 2.0 }); A(C.mv_cafe, 'walk', { to: 1180, duration: 2.0 });
A(C.mv_cafe, 'say', { text: 'blah blah ♥', duration: 1.6 }, T + 0.4);
hold(2.2);
A(C.mh_cafe, 'turn', { facing: 'left' });
expr(C.h_cafe, 'neutral'); expr(C.v_cafe, 'neutral');
hold(0.4);

// Cảnh 7 — Khoảnh khắc "WOW" (1:22–1:34)
mark('c7');
inSet(S.wowH);
{
  const oy = S.wowH.oy, t0 = T;
  cut(S.wowH, 640, 360, 1);
  musicBed('m_love', 0.22); sfx('s_ting', 0.6, 0.5); sfx('s_ting', 2.0, 0.8);
  for (let i = 0; i < 14; i++) heart(80 + ((i * 263) % 1120), oy + 60 + ((i * 151) % 600), 14 + (i % 3) * 6, '#ff7aa2', { when: [[t0, t0 + 6.5]] });
  for (let i = 0; i < 10; i++) ellipse(100 + ((i * 331) % 1100), oy + 80 + ((i * 97) % 560), 10, 6, '#ffffff', { opacity: 0.9, when: cycle(t0, t0 + 6.5, 0.4, 2, i % 2) });
  // Glasses glint, then heart eyes over the lenses
  sparkle(760, oy + 500, 50, '#ffffff', { ink: true, depth: 90000, when: [[t0 + 0.6, t0 + 1.4]] });
  for (const dx of [12, 108]) heart(640 + dx, oy + 552, 40, '#e0304a', { depth: 90000, when: [[t0 + 1.4, t0 + 6.2]] });
  burst(640, oy + 120, 120, '#fff176', { depth: 89999, when: [[t0 + 2.0, t0 + 4.8]] });
  text(640, oy + 132, 'WOW', 110, '#e0304a', { depth: 90000, when: [[t0 + 2.0, t0 + 4.8]], outline: '#ffffff', olw: 12 });
  text(1080, oy + 220, 'ting~', 40, '#9b6bd6', { depth: 90000, when: [[t0 + 2.1, t0 + 3.4]], outline: '#ffffff' });
  A(C.h_wow, 'tremble', { duration: 4 }, t0 + 1.4);
  hold(5.6);
}
// Vân, the way Hoàng sees her
inSet(S.wowV);
{
  const oy = S.wowV.oy, t0 = T;
  cut(S.wowV);
  circle(640, oy + 340, 330, '#fff6c9', { opacity: 0.55 });
  circle(640, oy + 340, 250, '#ffffff', { opacity: 0.45 });
  for (let i = 0; i < 12; i++) sparkle(640 + Math.sin(i * 0.52) * 400, oy + 340 - Math.cos(i * 0.52) * 300, 14 + (i % 3) * 6, '#ffd35a', { ink: true, when: cycle(t0, t0 + 4, 0.35, 2, i % 2) });
  for (let i = 0; i < 10; i++) ellipse(120 + ((i * 211) % 1040), oy + 60 + ((i * 173) % 600), 12, 7, '#ff9fbf', { when: [[t0, t0 + 4]] });
  for (const dx of [-120, 110]) ellipse(640 + dx, oy + 470, 34, 18, '#ff8fab', { opacity: 0.6, depth: 90000, when: [[t0, t0 + 4]] });
  A(C.v_wow, 'nod', { duration: 2.4 }, t0 + 0.6);
  hold(4.0);
}
// Pop! back to normal
cut(S.cafe, 640, 420, 1.6);
inSet(S.cafe);
pop('BỤP!', 640, 140, 72, '#3b3b48', [[T, T + 0.9]], { olw: 8 });
musicBed('m_main', 0.16); sfx('s_pop', 0, 0.8);
A(C.h_cafe, 'startle', { duration: 0.7 }); expr(C.h_cafe, 'surprised', T, 0.8);
A(C.h_cafe, 'gesture', { duration: 1.2 }, T + 0.8);
hold(2.2);
// Vân's side: she clocks the dyed blond hair and is not impressed.
cut(S.cafe, 440, 450, 2.6);
expr(C.h_cafe, 'happy');
pop('▼', 615, 235, 56, '#e0504a', [[T + 0.2, T + 1.8]], { olw: 6 });
pop('TÓC VÀNG HOE?!', 640, 150, 56, '#e0504a', [[T + 0.2, T + 1.8]], { olw: 8 });
sfx('s_bubble', 0.2, 0.6);
hold(1.8);
cut(S.cafe, 850, 470, 2.0);
expr(C.v_cafe, 'thinking');
A(C.v_cafe, 'shakeHead', { duration: 1.4 }, T + 0.3);
say(C.v_cafe, '(Nhuộm vàng chóe… trẻ trâu dữ vậy trời?)', 2.8);
hold(3.0);
expr(C.v_cafe, 'neutral');

// Cảnh 8 — Câu hỏi "chết người" (1:34–1:50)
mark('c8');
sfx('s_cafe', 0, 0.2, { loop: true, len: 3 });
cut(S.cafe, 640, 420, 1.45);
expr(C.h_cafe, 'happy');
say(C.h_cafe, 'Dạ… chị làm ở đâu ạ?', 2.6, { gesture: true }); hold(2.8);
// Freeze, then the "CHỊ???" close-up
inSet(S.chi);
{
  const oy = S.chi.oy, t0 = T;
  rect(0, oy, W, H, '#2a2333');
  for (let i = 0; i < 18; i++) bar(640, oy + 360, 900, 30, i * 20, '#3b2f48');
  text(640, oy + 170, 'CHỊ???', 170, '#e0504a', { when: [[t0 + 0.3, t0 + 5.2]], outline: '#ffffff', olw: 12 });
  cut(S.chi);
  musicBed(null); sfx('s_boss', 0, 0.8);
  A(C.v_chi, 'tremble', { duration: 1.4 }, t0 + 0.3);
  text(1250, oy + 680, '(Vân hơn Hoàng đúng 1 tuổi)', 24, '#ffffff', { align: 'right', when: [[t0 + 1.4, t0 + 5.2]] });
  hold(5.2);
}
cut(S.cafe, 820, 380, 1.15);
musicBed('m_main', 0.16); sfx('s_cafe', 0, 0.2, { loop: true, len: 6 });
expr(C.mh_cafe, 'happy');
say(C.mh_cafe, 'Gọi tên cho thoải mái đi con!', 2.6, { gesture: true });
A(C.mh_cafe, 'turn', { facing: 'left' });
expr(C.h_cafe, 'scared', T + 0.2);
expr(C.v_cafe, 'angry', T);
hold(2.8);
cut(S.cafe, 640, 420, 1.45);
A(C.h_cafe, 'nod', { duration: 1.4 });
pop('hì hì…', 470, 200, 34, '#3f6296', [[T, T + 1.6]]);
expr(C.v_cafe, 'sad', T + 1.0);
hold(2.6);

// Cảnh 9 — Làm quen (1:50–2:02)
mark('c9');
sfx('s_cafe', 0, 0.2, { loop: true, len: 10 });
cut(S.cafe, 640, 420, 1.3);
const SEAT_Y = S.cafe.oy + CAFE.y - 70;
A(C.h_cafe, 'move', { to: { x: CAFE.h - 10, y: SEAT_Y }, duration: 0.4 });
A(C.v_cafe, 'move', { to: { x: CAFE.v + 10, y: SEAT_Y }, duration: 0.4 });
const sitFrom = T + 0.3;
expr(C.v_cafe, 'neutral', T + 0.4);
hold(0.8);
{
  const oy = S.cafe.oy, when = [[T, T + 9.5]];
  inSet(S.cafe);
  calc(CAFE.v - 40, oy + 330, 1.1, { depth: 80000, when });
  book(CAFE.v + 50, oy + 330, 1.1, { depth: 80000, when });
  laptopIcon(CAFE.h - 10, oy + 300, 1.2, { depth: 80000, when });
}
hold(0.8);
say(C.h_cafe, 'Vân làm ở khu nào?', 2.0, { gesture: true }); hold(2.2);
say(C.v_cafe, 'Quận 2.', 1.4); hold(1.6);
expr(C.h_cafe, 'surprised', T, 1.0);
say(C.h_cafe, 'Ơ, gần nhà mình lắm, đi tầm 10 phút là tới!', 3.0, { gesture: true }); hold(3.2);
// Map pop-up
sfx('s_bubble', 0.1, 0.6);
showCard(card((x, y) => {
  rect(x, y, W, H, '#e9f3e1');
  for (let i = 0; i < 8; i++) rect(x + i * 170, y, 18, H, '#ffffff');
  for (let i = 0; i < 5; i++) rect(x, y + 60 + i * 150, W, 18, '#ffffff');
  rect(x + 900, y + 80, 260, 160, '#bfe3ff', { r: 30 });
  text(x + 1030, y + 160, 'sông Sài Gòn', 22, '#5a8ab0');
  poly([[x + 420, y + 420], [x + 560, y + 360], [x + 700, y + 380], [x + 820, y + 320], [x + 820, y + 334], [x + 700, y + 394], [x + 560, y + 374], [x + 420, y + 434]], '#f2994a', { ink: true });
  circle(x + 420, y + 427, 26, '#3f6296', { ink: true });
  circle(x + 820, y + 327, 26, '#e894ac', { ink: true });
  text(x + 420, y + 490, 'nhà Hoàng', 26, '#3f6296');
  text(x + 820, y + 270, 'cty Vân · Q.2', 26, '#c0607a');
  rect(x + 560, y + 230, 140, 70, '#ffffff', { r: 16, ink: true });
  text(x + 630, y + 266, "10'", 44, '#e0504a');
}), 2.6);

// Cảnh 10 — Trong đầu Vân (2:02–2:20)
mark('c10');
inSet(S.hot);
{
  // Flashback: Vân on her small red scooter, stuck in a rush-hour jam under a blazing sun.
  const oy = S.hot.oy, t0 = T, dur = 7;
  rect(0, oy, W, H, '#ffb24a');
  rect(0, oy + 180, W, 260, '#ffc768');
  // Blazing sun: glow rings, pulsing rays, hot core
  const sx = 1100, sy = oy + 130;
  for (const [r, op] of [[230, 0.18], [170, 0.28], [125, 0.4]]) circle(sx, sy, r, '#fff1a0', { opacity: op });
  for (let k = 0; k < 2; k++) burst(sx, sy, 150, k ? '#ffd23f' : '#ffe066', { when: cycle(t0, t0 + dur, 0.18, 2, k) });
  circle(sx, sy, 84, '#fff7c2', { ink: true });
  circle(sx - 20, sy - 20, 30, '#ffffff', { opacity: 0.6 });
  // Shophouses with signs and power lines
  const shops = ['#e9a37a', '#f6d58a', '#a8d8c8', '#f7b9c9', '#c9b8e8', '#e9a37a', '#9fd0e8'];
  shops.forEach((c, i) => {
    const x = i * 190 - 30, h = 170 + ((i * 53) % 70);
    rect(x, oy + 440 - h, 180, h, c, { ink: true });
    rect(x + 20, oy + 440 - h + 20, 140, 30, ['#d9413a', '#3f6296', '#3f9a52'][i % 3], { r: 4, ink: true });
    for (let r = 0; r < 2; r++) rect(x + 30 + r * 70, oy + 440 - h + 70, 50, 40, '#ffffff', { r: 3, opacity: 0.8 });
  });
  for (const y of [oy + 210, oy + 226]) bar(0, y, 1300, 2.5, 90, '#3b3b48');
  // Heat shimmer over the road
  for (let i = 0; i < 8; i++) for (let k = 0; k < 2; k++) {
    const x = 60 + i * 160 + k * 20, y = oy + 300 + (i % 3) * 40;
    poly([[x, y], [x + 20, y - 8], [x + 40, y], [x + 60, y - 8], [x + 60, y - 4], [x + 40, y + 4], [x + 20, y - 4], [x, y + 4]], '#ffffff', { opacity: 0.45, when: cycle(t0, t0 + dur, 0.25, 2, k) });
  }
  rect(0, oy + 440, W, 280, '#8f97a3');
  for (let i = 0; i < 8; i++) rect(40 + i * 170, oy + 600, 80, 8, '#ffffff', { opacity: 0.7 });
  // Traffic: three rows of riders on scooters, packed tight. Vân in the middle row.
  const ROWS = [
    { y: 470, s: 0.9, xs: [-20, 100, 220, 340, 460, 580, 700, 820, 940, 1060, 1180, 1300] },
    { y: 565, s: 1.05, xs: [40, 200, 360, 920, 1080, 1240] },
    { y: 680, s: 1.3, xs: [60, 270, 1010, 1220] },
  ];
  const looks = [
    { hair: 'short', hat: 'cap', colors: { shirt: '#4a7bd0', hat: '#e0504a' } },
    { hair: 'bun', colors: { shirt: '#f2994a', hair: '#3b2a20' } },
    { hair: 'spiky', hat: 'cap', colors: { shirt: '#5aa64a', hat: '#2f3b52' } },
    { hair: 'long', colors: { shirt: '#9b6bd6' } },
    { hair: 'buzz', hat: 'cap', colors: { shirt: '#6b7a8f', hat: '#f2c94c' } },
    { hair: 'side', colors: { shirt: '#e86fa0' } },
  ];
  const moods = ['angry', 'sad', 'scared', 'angry', 'fierce', 'sad'];
  const bikeCols = ['#4a7bd0', '#3b3b48', '#ffffff', '#5aa64a', '#f2c94c', '#9aa3b0'];
  let n = 0;
  for (const row of ROWS) for (const x of row.xs) {
    const look = looks[n % looks.length];
    scooter(x, oy + row.y, row.s * 0.82, { depth: row.y + 6, color: bikeCols[n % bikeCols.length] });
    const id = castIn(S.hot, 'boy1', { idSuffix: `r${n}`, x: x + 4 * row.s, y: row.y, scale: row.s, facing: 'right', build: n % 3 ? 'regular' : 'round', outfit: 'plain', expression: moods[n % moods.length], ...look, colors: { skin: ['#f2c9a0', '#e9b98f', '#f3cdb0'][n % 3], hair: '#1f1a17', pants: '#2f3b52', ...look.colors } });
    A(id, 'sit', { duration: dur });
    if (n % 2) A(id, 'tremble', { duration: dur - 0.5 }, t0 + (n % 4) * 0.2);
    n++;
  }
  // Vân on her small red scooter
  scooter(640, oy + 565, 0.8, { depth: 571, color: '#d9413a' });
  A(C.v_hot, 'sit', { duration: dur }); A(C.v_hot, 'tremble', { duration: dur - 0.4 });
  for (let i = 0; i < 6; i++) ellipse(590 + (i % 3) * 46, oy + 360 + Math.floor(i / 3) * 34, 6, 10, '#6fc3ff', { ink: true, depth: 90000, when: cycle(t0, t0 + dur, 0.3, 2, i % 2) });
  // Honks
  for (const [a, x, y, t] of [[0.6, 230, 330, 'BÍP BÍP!'], [1.6, 1010, 420, 'TIN TIN!'], [3.0, 380, 300, 'BÍÍÍP!'], [4.4, 860, 330, 'BÍP!']]) {
    text(x, oy + y, t, 34, '#e0504a', { depth: 90000, when: [[t0 + a, t0 + a + 0.9]], outline: '#ffffff', olw: 6 });
  }
  rect(80, oy + 100, 260, 110, '#ffffff', { r: 16, ink: true, depth: 6001 });
  text(210, oy + 155, '40+ phút', 44, '#e0504a', { depth: 6002 });
  // Calendar flip -> 10 NĂM, over the sky
  const cw = [[t0 + 3.0, t0 + dur]];
  rect(490, oy + 150, 300, 200, '#ffffff', { r: 10, ink: true, depth: 90001, when: cw });
  rect(490, oy + 150, 300, 56, '#c23b3b', { r: 10, depth: 90002, when: cw });
  for (const [i, m] of ['T2', 'T3', 'T4', 'T5'].entries()) text(640, oy + 280, m, 64, '#3b3b48', { depth: 90002, when: [[t0 + 3.0 + i * 0.25, t0 + 3.25 + i * 0.25]] });
  text(640, oy + 280, '10 NĂM', 64, '#c23b3b', { depth: 90002, when: [[t0 + 4.0, t0 + dur]] });
  thoughtFrame(oy, [[t0, t0 + dur]]);
  rect(520, oy + 84, 240, 48, '#ffffff', { r: 20, ink: true, depth: 6001, when: [[t0, t0 + dur]] });
  text(640, oy + 108, 'HỒI TƯỞNG', 28, '#8a5a1e', { depth: 6002, when: [[t0, t0 + dur]] });
  cut(S.hot);
  sfx('s_traffic', 0, 0.55, { loop: true, len: dur }); sfx('s_scooter', 0, 0.3, { loop: true, len: dur });
  pan(S.hot, 640, 420, 1.2, dur, 'linear');
  hold(dur);
}
inSet(S.cool);
{
  const oy = S.cool.oy, t0 = T;
  rect(0, oy, W, H, '#bfe8ff');
  rect(0, oy + 560, W, 160, '#a7b4c2');
  for (let i = 0; i < 8; i++) rect(40 + i * 170, oy + 630, 80, 8, '#ffffff');
  for (const x of [120, 400, 900, 1180]) tree(x, oy + 560, 1.1, '#7cc47a');
  for (let i = 0; i < 4; i++) text(300 + i * 160, oy + 130 + (i % 2) * 40, 'v', 40, '#3b3b48', { when: cycle(t0, t0 + 5, 0.4, 2, i % 2) });
  rect(80, oy + 100, 260, 110, '#ffffff', { r: 16, ink: true });
  text(210, oy + 155, '10 phút', 44, '#2e9e5b');
  text(1000, oy + 260, '♪ chíp chíp', 36, '#4a7bd0', { when: cycle(t0, t0 + 5, 0.6, 2, 0) });
  thoughtFrame(oy, [[t0, t0 + 5]]);
  rect(500, oy + 84, 280, 48, '#ffffff', { r: 20, ink: true, depth: 6001, when: [[t0, t0 + 5]] });
  text(640, oy + 108, 'TƯỞNG TƯỢNG', 28, '#2f5d9e', { depth: 6002, when: [[t0, t0 + 5]] });
  cut(S.cool);
  sfx('s_birds', 0, 0.45, { loop: true, len: 5 });
  A(C.v_cool, 'sit', { duration: 5 }); A(C.v_cool, 'nod', { duration: 3 }, T + 0.6);
  hold(5.0);
}
cut(S.cafe, 820, 420, 1.6);
sfx('s_cafe', 0, 0.2, { loop: true, len: 6.4 });
expr(C.v_cafe, 'happy');
A(C.v_cafe, 'tremble', { duration: 2.4 });
pop('(tủm tỉm)', 820, 180, 32, '#c0607a', [[T + 0.4, T + 2.8]]);
narrate(['"Lúc đó Vân chưa chắc về Hoàng.', 'Nhưng Vân rất chắc về… quãng đường đi làm."'], T + 0.6, [2.4, 3.0]);
hold(6.4);

// Cảnh 11 — Chia tay (2:20–2:30)
mark('c11');
sfx('s_cafe', 0, 0.2, { loop: true, len: 8.2 }); sfx('s_bubble', 0.4, 0.5);
const sitTo = T;
cut(S.cafe);
A(C.h_cafe, 'gesture', { duration: 1.6 }, T + 0.2); A(C.v_cafe, 'gesture', { duration: 1.6 }, T + 0.2);
{
  const oy = S.cafe.oy, w = [[T + 0.4, T + 2.4]];
  inSet(S.cafe);
  phone(CAFE.h + 70, oy + 420, 40, 70, { depth: 80000, when: w });
  phone(CAFE.v - 110, oy + 470, 40, 70, { depth: 80000, when: w });
  text(640, oy + 380, '⇄', 50, '#4fb286', { depth: 80000, when: w, outline: '#ffffff' });
}
expr(C.mh_cafe, 'happy', T + 1.0); expr(C.mv_cafe, 'happy', T + 1.0);
A(C.mh_cafe, 'nod', { duration: 1.2 }, T + 0.6); A(C.mv_cafe, 'nod', { duration: 1.2 }, T + 0.6);
A(C.mh_cafe, 'move', { to: { x: 1080 }, duration: 0.25 }, T + 2.0); A(C.mv_cafe, 'move', { to: { x: 1140 }, duration: 0.25 }, T + 2.0);
A(C.mh_cafe, 'cheer', { duration: 0.8 }, T + 2.0); A(C.mv_cafe, 'cheer', { duration: 0.8 }, T + 2.0);
pop('CHÁT!', 1110, 340, 44, '#f2994a', [[T + 2.2, T + 3.2]]);
sfx('s_clap', 2.2, 0.8);
hold(3.4);
A(C.h_cafe, 'move', { to: { y: S.cafe.oy + CAFE.y }, duration: 0.3 }, T - 0.4); A(C.v_cafe, 'move', { to: { y: S.cafe.oy + CAFE.y }, duration: 0.3 }, T - 0.4);
A(C.h_cafe, 'wave', { duration: 1.6 }); A(C.v_cafe, 'wave', { duration: 1.6 });
A(C.mh_cafe, 'wave', { duration: 1.6 }); A(C.mv_cafe, 'wave', { duration: 1.6 });
hold(1.8);
A(C.h_cafe, 'walk', { to: -200, duration: 2.6 }); A(C.mh_cafe, 'walk', { to: -320, duration: 3.4 });
A(C.v_cafe, 'walk', { to: 1450, duration: 2.6 }); A(C.mv_cafe, 'walk', { to: 1500, duration: 2.6 });
expr(C.h_cafe, 'happy');
pop('♪ ♫', 280, 300, 40, '#7a5a8a', [[T + 0.6, T + 2.6]]);
hold(3.0);
// Seated span at the café table: the scene 9 sit until the goodbyes
A(C.h_cafe, 'sit', { duration: r2(sitTo - sitFrom) }, sitFrom);
A(C.v_cafe, 'sit', { duration: r2(sitTo - sitFrom) }, sitFrom);
A(C.mh_cafe, 'sit', { duration: r2(sitTo + 2.0 - (sitFrom - 6)) }, sitFrom - 6);
A(C.mv_cafe, 'sit', { duration: r2(sitTo + 2.0 - (sitFrom - 6)) }, sitFrom - 6);

// ---------------- Hồi 4 — Chuyện tin nhắn ----------------
// Cảnh 12 — Chờ đợi (2:30–2:45)
mark('c12');
// Cảnh 12a — Giấc mơ trưa: back home at noon, Hoàng dozes off at his desk and dreams the two of them fall in love.
mark('c12a');
{
  // Noon nap at the desk (the room's clock flicker and cups ended long ago).
  cut(S.hroom, 560, 400, 1.3);
  A(C.h_hroom, 'sit', { duration: 12 });
  expr(C.h_hroom, 'happy');
  pop('12:00 · giờ ngủ trưa', 1040, 80, 32, '#3f6296', [[T, T + 2.6]], { olw: 6 });
  sfx('s_snore', 0.3, 0.6, { loop: true, len: 2.5 });
  for (let i = 0; i < 3; i++) pop('Z', 640 + i * 34, 250 - i * 34, 30 + i * 10, '#7a5a8a', cycle(T + 0.3 + i * 0.3, T + 2.8, 0.45, 2, 0), { olw: 5 });
  sub('"Trưa hôm đó, Hoàng ngủ gật trên bàn…"', T + 0.4, 2.4);
  hold(2.8);
  // The dream
  const S_DREAM = newSet('dream');
  const oy = S_DREAM.oy, t0 = T, dur = 6.4;
  rect(0, oy, W, H, '#f6dcf4');
  rect(0, oy + 470, W, 250, '#f9c7df');
  for (let i = 0; i < 7; i++) cloud(90 + i * 190, oy + 120 + (i % 2) * 60, 0.9, '#ffffff', { opacity: 0.85 });
  for (let i = 0; i < 16; i++) heart(60 + ((i * 197) % 1160), oy + 80 + ((i * 113) % 380), 10 + (i % 3) * 5, '#ff8fb1', { when: cycle(t0, t0 + dur, 0.5, 2, i % 2) });
  for (let i = 0; i < 10; i++) sparkle(100 + ((i * 271) % 1080), oy + 60 + ((i * 89) % 420), 10, '#fff4a8', { ink: true, when: cycle(t0, t0 + dur, 0.35, 2, (i + 1) % 2) });
  // A big heart rises behind them when they meet
  heart(640, oy + 300, 150, '#ff6f9a', { when: [[t0 + 2.4, t0 + dur]] });
  heart(640, oy + 300, 110, '#ffa3c0', { when: [[t0 + 2.4, t0 + dur]] });
  thoughtFrame(oy, [[t0, t0 + dur]]);
  rect(500, oy + 84, 280, 48, '#ffffff', { r: 20, ink: true, depth: 6001, when: [[t0, t0 + dur]] });
  text(640, oy + 108, 'GIẤC MƠ TRƯA', 28, '#c0607a', { depth: 6002, when: [[t0, t0 + dur]] });
  const hD = castIn(S_DREAM, 'hoang', { x: 120, y: 620, scale: HS, facing: 'right', expression: 'happy' });
  const vD = castIn(S_DREAM, 'van', { x: 1160, y: 620, scale: VS, facing: 'left', expression: 'happy' });
  cut(S_DREAM);
  musicBed('m_love', 0.22); sfx('s_dream', 0, 0.7);
  A(hD, 'walk', { to: 560, duration: 2.2 }); A(vD, 'walk', { to: 700, duration: 2.2 });
  A(vD, 'cheer', { duration: 1.2 }, T + 2.3); A(hD, 'jump', { duration: 0.9 }, T + 2.3);
  pop('♥', 630, 330, 70, '#e0304a', [[T + 2.6, T + 4.0]], { olw: 6 });
  // Then they stroll off together, side by side
  A(vD, 'turn', { facing: 'right' }, T + 3.8);
  A(hD, 'walk', { to: 1500, duration: 2.8 }, T + 4.0); A(vD, 'walk', { to: 1620, duration: 2.8 }, T + 4.0);
  sub('"…và mơ thấy hai đứa sẽ yêu nhau."', T + 0.6, 3.6);
  hold(dur);
  // Waking up with a silly grin
  cut(S.hroom, 560, 400, 1.3);
  A(C.h_hroom, 'startle', { duration: 0.6 });
  pop('!', 640, 220, 70, '#e0504a', [[T, T + 0.8]], { olw: 6 });
  musicBed('m_main', 0.16); sfx('s_pop', 0, 0.6);
  A(C.h_hroom, 'tremble', { duration: 1.2 }, T + 0.8);
  pop('hì hì…', 640, 230, 34, '#c0607a', [[T + 0.9, T + 2.2]]);
  hold(2.3);
}
inSet(S.wait);
{
  const oy = S.wait.oy, t0 = T, dur = 15;
  rect(0, oy, 640, H, '#e7edf6'); rect(0, oy + 560, 640, 160, '#b8c4d6');
  rect(640, oy, 640, H, '#fde9ef'); rect(640, oy + 560, 640, 160, '#e9c7a5');
  rect(380, oy + 440, 240, 16, '#c9a77c', { ink: true, depth: 570 });
  rect(420, oy + 360, 120, 80, '#2a2f3a', { r: 6, ink: true, depth: 570 });
  codeLines(426, oy + 366, 108, 68, { depth: 571 });
  bed(780, 1130, oy + 490, 545);
  rect(636, oy, 8, H, '#3b3b48');
  // Clock in the middle: 13h -> 19h (the noon nap came first)
  const hours = [13, 14, 15, 16, 17, 18, 19];
  hours.forEach((h, i) => {
    const a = t0 + (i * dur) / hours.length, b = i === hours.length - 1 ? t0 + dur + 0.2 : t0 + ((i + 1) * dur) / hours.length;
    clockFace(640, oy + 110, 70, h, 0, { when: [[a, b]], depth: 80000, hand: '#e0504a' });
    text(640, oy + 215, `${h}:00`, 34, '#3b3b48', { when: [[a, b]], depth: 80000, outline: '#ffffff' });
  });
  // Hoàng: types, deletes, puts the phone down
  phone(338, oy + 452, 30, 52, { depth: 80000, when: [[t0 + 0.4, t0 + 7.4]] });
  cut(S.wait);
  musicBed(null); sfx('s_tick', 0, 0.5, { loop: true, len: dur });
  cue('s_typing', t0 + 0.4, 0.4, { loop: true, len: 1.6 }); cue('s_typing', t0 + 3.0, 0.4, { loop: true, len: 1.6 });
  A(C.h_wait, 'sit', { duration: dur + 1 }); A(C.v_wait, 'sit', { duration: dur + 1 });
  say(C.h_wait, 'Chào Vân…', 1.4, {}); actions[actions.length - 1].at = r2(t0 + 0.6);
  text(160, oy + 260, '⌫ xóa', 26, '#e0504a', { depth: 80000, when: [[t0 + 2.1, t0 + 2.9]] });
  say(C.h_wait, 'Chào Vân, mình là…', 1.4, { at: t0 + 3.0 });
  text(160, oy + 260, '⌫ xóa', 26, '#e0504a', { depth: 80000, when: [[t0 + 4.5, t0 + 5.3]] });
  say(C.h_wait, '(Mới gặp xong nhắn liền… sợ làm phiền. Để tối.)', 3.2, { at: t0 + 5.4 });
  A(C.h_wait, 'expression', { value: 'thinking' }, t0 + 5.4);
  A(C.h_wait, 'expression', { value: 'fierce' }, t0 + 8.8);
  A(C.h_wait, 'tremble', { duration: 5.4 }, t0 + 9.0);
  // Vân: 13h fine, 15h frown, 18h hair on end + smoke
  phone(938, oy + 436, 30, 52, { depth: 80000, when: [[t0, t0 + dur]] });
  A(C.v_wait, 'expression', { value: 'neutral' }, t0);
  A(C.v_wait, 'expression', { value: 'thinking' }, t0 + 6.6);
  A(C.v_wait, 'expression', { value: 'angry' }, t0 + 11.6);
  A(C.v_wait, 'tremble', { duration: 3.2 }, t0 + 11.6);
  for (let i = 0; i < 3; i++) cloud(960 + i * 50, oy + 300 - (i % 2) * 20, 0.45, '#9a9aa6', { depth: 80000, when: [[t0 + 11.8, t0 + dur]] });
  for (const k of [0, 1]) A(C.v_wait, 'turn', { facing: k ? 'left' : 'right' }, t0 + 3 + k * 0.4);
  hold(dur);
}

// Cảnh 13 — 7 giờ tối (2:45–2:55)
mark('c13');
musicBed('m_main', 0.14); sfx('s_notify', 0.1, 0.8);
showCard(card((x, y) => {
  rect(x, y, W, H, '#2b2440');
  phone(x + 470, y + 40, 340, 640, { screen: '#3a4470' });
  text(x + 640, y + 150, '19:00', 72, '#ffffff');
  rect(x + 500, y + 260, 280, 110, '#ffffff', { r: 18, ink: true });
  text(x + 640, y + 292, 'Hoàng', 24, '#3f6296');
  text(x + 640, y + 334, '"Chào Vân, Hoàng đây…"', 22, '#3b3b48');
  for (const dx of [-250, 250]) text(x + 640 + dx, y + 320, dx < 0 ? '((' : '))', 60, '#f2c94c');
}), 2.4);
vanRoom(S.vbedNight, { dark: true, blanketWhen: [[0, 9999]] });
cut(S.vbedNight, 760, 380, 1.15);
A(C.v_night, 'sit', { duration: 9 });
say(C.v_night, 'Giờ này mới nhắn hả?', 2.2); hold(2.4);
A(C.v_night, 'turn', { facing: 'right' }); expr(C.v_night, 'angry');
A(C.v_night, 'shakeHead', { duration: 1.0 });
pop('BƠ.', 640, 200, 140, '#3b3b48', [[T + 0.6, T + 3.4]], { olw: 12 });
sfx('s_pop', 0.6, 0.7);
hold(3.6);

// Cảnh 14 — Hôm sau, nhà Hoàng (2:55–3:05)
mark('c14');
cut(S.hhome);
pop('Hôm sau', 120, 60, 32, '#3b3b48', [[T, T + 2]]);
A(C.mh_hhome, 'sit', { duration: 10 }); A(C.bh_hhome, 'sit', { duration: 10 });
say(C.mh_hhome, 'Sao rồi con?', 1.6, { gesture: true }); hold(1.8);
A(C.h_hhome, 'shakeHead', { duration: 1.4 });
say(C.h_hhome, 'Con nhắn rồi mà không thấy trả lời.', 2.6); hold(2.8);
expr(C.mh_hhome, 'fierce');
say(C.mh_hhome, 'Để mẹ gọi chú thím!', 1.4, { gesture: true }); hold(1.6);
// The call goes to chú thím, and chú thím pass it on to Vân's house
sfx('s_ring', 0.2, 0.7, { loop: true, len: 1.8 }); sfx('s_ring', 2.3, 0.7, { loop: true, len: 1.8 });
showCard(card((x, y) => {
  rect(x, y, W, H, '#fbf1e1');
  for (const [hx, c, label] of [[170, '#7fa6c9', 'nhà Hoàng'], [640, '#f2c94c', 'nhà chú thím'], [1110, '#c9a0d8', 'nhà Vân']]) {
    poly([[x + hx - 110, y + 400], [x + hx, y + 300], [x + hx + 110, y + 400]], '#c94a3a', { ink: true });
    rect(x + hx - 90, y + 400, 180, 150, c, { ink: true });
    rect(x + hx - 25, y + 470, 50, 80, '#8a5a3a', { ink: true });
    text(x + hx, y + 600, label, 30, '#3b3b48');
  }
  const t0 = T;
  for (let i = 0; i < 6; i++) circle(x + 290 + i * 45, y + 380 + Math.sin(i * 1.1) * 22, 7, '#3b3b48', { when: [[t0 + i * 0.2, 9999]] });
  for (let i = 0; i < 6; i++) circle(x + 760 + i * 45, y + 380 + Math.sin(i * 1.1) * 22, 7, '#3b3b48', { when: [[t0 + 2.1 + i * 0.2, 9999]] });
  phone(x + 600, y + 120, 80, 140, { screen: '#bde7c6' });
  text(x + 400, y + 300, 'reng reng!', 34, '#e0504a', { outline: '#ffffff', when: [[t0, t0 + 2]] });
  text(x + 870, y + 300, 'reng reng!', 34, '#e0504a', { outline: '#ffffff', when: [[t0 + 2.1, 9999]] });
}), 4.4);

// Cảnh 15 — Nhà Vân (3:05–3:15)
mark('c15');
cut(S.vhome);
A(C.mv_vhome, 'nod', { duration: 2.4 });
inSet(S.vhome); phone(418, S.vhome.oy + 420, 26, 46, { depth: 80000, when: [[T, T + 4.0]] });
say(C.mv_vhome, 'Ừ… ừ… để tui nói nó!', 2.4); hold(2.4);
A(C.mv_vhome, 'turn', { facing: 'right' }); expr(C.mv_vhome, 'fierce');
cut(S.vhome, 380, 360, 1.8);
{
  inSet(S.vhome);
  pop('— — —', 380, 250, 40, '#e0504a', [[T + 0.3, T + 1.6]]);
}
hold(1.6);
cut(S.vhome, 900, 420, 1.6);
expr(C.v_vhome, 'scared'); A(C.v_vhome, 'startle', { duration: 0.6 }); A(C.v_vhome, 'tremble', { duration: 1.4 }, T + 0.6);
hold(1.8);
sfx('s_typing', 0.2, 0.5, { loop: true, len: 1.5 }); sfx('s_ting', 2.2, 0.6);
showCard(card((x, y) => {
  rect(x, y, W, H, '#fde9ef');
  phone(x + 470, y + 40, 340, 640);
  rect(x + 510, y + 120, 260, 60, '#e6eaf0', { r: 16 });
  text(x + 640, y + 150, 'Chào Vân, Hoàng đây…', 18, '#3b3b48');
  rect(x + 520, y + 400, 250, 110, '#7fc8ff', { r: 18, ink: true });
  text(x + 645, y + 435, 'Xin lỗi nha, hôm qua', 18, '#ffffff');
  text(x + 645, y + 460, 'Vân không check', 18, '#ffffff');
  text(x + 645, y + 485, 'điện thoại ^^"', 18, '#ffffff');
  text(x + 1080, y + 650, '(xạo đấy)', 30, '#c0607a');
}), 3.2);

// Cảnh 16 — Kết (3:15–3:25)
mark('c16');
musicBed('m_love', 0.2);
{
  const msgs = [['L', 'Hôm nay Vân làm gì?'], ['R', 'Làm sổ sách nè'], ['L', 'Vất vả ghê :D'], ['R', 'Ừa hehe'], ['L', 'Vân thích ăn gì?'], ['R', 'Pizza!!'], ['L', 'Cuối tuần này đi ăn đồ Ý nha?'], ['R', 'Ừ.']];
  let t = T + 0.2;
  const c = card((x, y) => {
    rect(x, y, W, H, '#f4f7fb');
    text(x + 640, y + 40, 'Vân ♥ Hoàng', 30, '#c0607a');
    msgs.forEach(([side, m], i) => {
      const a = t; t += i < 5 ? 0.8 - i * 0.1 : 1.0;
      cue('s_bubble', a, 0.5);
      const left = side === 'L', bw = 30 + m.length * 13, bx = left ? x + 80 : x + W - 80 - bw, by = y + 80 + i * 74;
      rect(bx, by, bw, 56, left ? '#dfe7f5' : '#ffd3e2', { r: 20, ink: true, when: [[a, 9999]] });
      text(bx + bw / 2, by + 28, m, 24, '#3b3b48', { when: [[a, 9999]] });
      if (i < 4) heart(left ? bx + bw + 24 : bx - 24, by + 28, 12, '#f2a0b8', { when: [[a + 0.2, 9999]] });
    });
  });
  showCard(c, t - T + 1.6);
}
// Final: the first date, at an Italian restaurant
cut(S.end, 640, 500, 2.0);
A(C.h_end, 'appear', { duration: 0.4 }); A(C.v_end, 'appear', { duration: 0.4 });
A(C.h_end, 'sit', { duration: 12 }); A(C.v_end, 'sit', { duration: 12 });
pan(S.end, 640, 440, 1.4, 3.0);
A(C.h_end, 'gesture', { duration: 2 }, T + 0.6); A(C.v_end, 'nod', { duration: 2 }, T + 1.2);
hold(3.2);
setCam({ x: 640, y: S.end.oy + 440, z: 1.4 });
screenRect(150, 100, 980, 100, '#ffffff', [[T, T + 6]], { r: 30, ink: true, opacity: 0.92 });
pop('Và thế là… buổi hẹn hò đầu tiên bắt đầu.', 640, 150, 44, '#e0645a', [[T, T + 6]], { olw: 8 });
cue('n14', T + 0.1);
hold(3.0 + Math.max(0, clip('n14') + 0.4 - 3.0));
pop('Còn tiếp…', 1090, 640, 36, '#3b3b48', [[T, T + 3]], { olw: 6 });
hold(3.0);
const missing = Object.values(VOICE).filter((k) => !voiced.has(k));
if (missing.length) console.log('voice lines never placed: ' + missing.join(', '));
writeFilm(EPISODE, { title: 'Tập 1: Mẹ dắt đi xem mắt', outScale: 1.5 });

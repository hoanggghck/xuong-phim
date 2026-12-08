// Cast sheet: every recurring character of the series, side by side at their real relative heights.
// Usage: node series/chuyen-tinh-hoang-van/episodes/cast-sheet.gen.mjs
//        pnpm exec tsx src/cli.ts still series/chuyen-tinh-hoang-van/episodes/cast-sheet.yaml -t 1 -o out/chuyen-tinh-hoang-van/cast-sheet.png
import { newSet, castIn, cut, hold, popK, rect, ellipse, heart, W, H, HS, VS, MHS, MVS, writeFilm } from '../kit/index.mjs';

const S = newSet('cast'), oy = S.oy, DUR = 2;
// Every scale is the one the episodes use, times K so two rows fit.
const K = 0.82;
const ROWS = [
  { feet: 318, people: [
    ['hoang', 'Hoàng', 'nhân vật chính', HS],
    ['van', 'Vân', 'nhân vật chính', VS],
    ['meH', 'Mẹ Hoàng', 'người dắt đi xem mắt', MHS],
    ['boH', 'Bố Hoàng', '', MHS],
    ['meV', 'Mẹ Vân', 'người dắt đi xem mắt', MVS],
    ['chu', 'Chú', 'mai mối, tập 1', 1.5],
    ['thim', 'Thím', 'mai mối, tập 1', 1.45],
  ] },
  { feet: 652, people: [
    ['anhNay', 'Anh trai Vân', 'tập 2', 1.6],
    ['vanBe', 'Vân hồi nhỏ', 'tập 2', 1.0],
    ['hieu', 'Chị Hiếu', 'chủ Gamin Coffee, tập 4', 1.5],
    ['cuong', 'Anh Cường', 'chồng chị Nhung, tập 4', 1.55],
    ['nhung', 'Chị Nhung', 'chị họ Hoàng, tập 4', 1.5],
    ['beNhung', 'Bé con', 'con chị Nhung, 9 tuổi, tập 4', 1.05],
    ['ngoc', 'Ngọc', 'em chị Nhung, tập 4', 1.45],
  ] },
];

// Paper background, a soft floor under each row
rect(-40, oy - 40, W + 80, H + 80, '#fbf3e6');
for (let i = 0; i < 18; i++) rect(i * 80 - 20, oy - 40, 40, H + 80, '#f6ead8');
for (const { feet } of ROWS) {
  rect(-40, oy + feet - 6, W + 80, 74, '#f0dcc0');
  rect(-40, oy + feet - 8, W + 80, 4, '#e2c7a2');
}
for (const [x, y, s] of [[40, 40, 14], [1240, 46, 16]]) heart(x, oy + y, s, '#f2a0b8');

const step = W / 7;
ROWS.forEach(({ feet, people }) => people.forEach(([base, name, role, scale], i) => {
  const x = step * (i + 0.5);
  ellipse(x, oy + feet + 2, 46 * scale * K, 7, '#d9bf98', { depth: 100 });
  castIn(S, base, { x, y: feet, scale: scale * K, facing: i < 3 ? 'right' : 'left', expression: 'happy', shadow: false });
}));

cut(S);
const when = [[0, DUR]];
popK('NHÂN VẬT — CHUYỆN TÌNH HOÀNG VÂN', 640, 30, 30, '#e0645a', when, { outline: '#ffffff', olw: 8 });
ROWS.forEach(({ feet, people }) => people.forEach(([, name, role], i) => {
  const x = step * (i + 0.5);
  popK(name, x, feet + 24, 22, '#3b3b48', when, { outline: '#ffffff', olw: 5 });
  if (role) popK(role, x, feet + 48, 13, '#8a6a4a', when, { outline: '#ffffff', olw: 3 });
}));
hold(DUR);

writeFilm('cast-sheet', { title: 'cast sheet', outScale: 1.5 });

// Thumbnail for the joined film: Hoàng and Vân hand in hand on Cầu Ánh Sao, the title beside them.
// Usage: node series/chuyen-tinh-hoang-van/episodes/thumbnail.gen.mjs
//        pnpm exec tsx src/cli.ts still series/chuyen-tinh-hoang-van/episodes/thumbnail.yaml -t 1 -o out/chuyen-tinh-hoang-van/thumbnail.png
import { newSet, castIn, cut, hold, popK, screenK, circle, heart, sparkle, writeFilm } from '../kit/index.mjs';
import { starDeck, hairClip } from '../kit/assets/quan-7.mjs';

const S = newSet('thumb'), oy = S.oy, DUR = 2;
starDeck(S, 0, DUR, 0);

// The pair from episode 4 (scene 15e), scaled up around their joined hands.
const K = 1.45, PX = 445, PY = 566, AX = 940, AY = 540;
const at = (x, y) => [AX + (x - PX) * K, AY + (y - PY) * K];
const [vx0, vy] = at(528, 656), vx = vx0 - 28, [hx, hy] = [at(400, 0)[0], vy - 14];
castIn(S, 'hQ7', { x: hx, y: hy, scale: 1.75 * K, facing: 'right', expression: 'happy', hideHand: 'front' });
castIn(S, 'vQ7', { x: vx, y: vy, scale: 1.48 * K, facing: 'right', expression: 'happy', hideHand: 'back' });
circle(AX, oy + AY, 14 * K, '#f2c9a0', { ink: true, depth: 1500 });
circle(AX + 13 * K, oy + AY + 2 * K, 12 * K, '#fde4d4', { ink: true, depth: 1501 });
for (const [dx, dy, f] of [[-24, 134, '#ff6a9a'], [-21, 115, '#7a8ae8']]) hairClip(vx + dx * 1.48 * K, oy + vy - dy * 1.48 * K, 0.45 * 1.48 * K, f, { depth: 2000 });

// Hearts rising from the pair, sparkles in the sky
for (const [x, y, s, f] of [[990, 230, 28, '#ff6a9a'], [1070, 170, 20, '#ff9ab4'], [910, 160, 16, '#ff9ab4'], [1150, 270, 22, '#ff6a9a'], [1200, 120, 14, '#ffc2d6'], [840, 250, 14, '#ffc2d6']]) {
  heart(x, oy + y, s, f, { depth: 3000 });
}
for (const [x, y, s] of [[90, 640, 16], [560, 600, 12], [1220, 420, 14]]) sparkle(x, oy + y, s, '#ffe14d', { ink: true, depth: 3000 });

cut(S);
const when = [[0, DUR]];
popK('CHUYỆN TÌNH', 330, 130, 78, '#ffffff', when, { outline: '#d9306a', olw: 18 });
popK('HOÀNG & VÂN', 330, 235, 84, '#ffe14d', when, { outline: '#d9306a', olw: 20 });
screenK(170, 300, 320, 64, '#ff6a9a', when, { r: 38, ink: true, depth: 79990 });
popK('TRỌN BỘ 4 TẬP', 330, 344, 38, '#ffffff', when, { outline: '#a02a5a', olw: 6 });
popK('Mẹ dắt đi xem mắt… rồi sao nữa?', 330, 410, 28, '#ffffff', when, { outline: '#2a2370', olw: 8 });
hold(DUR);

writeFilm('thumbnail', { title: 'thumbnail', outScale: 1.5 });

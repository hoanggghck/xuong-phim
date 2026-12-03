// Park bench under the trees (episode 4).
import { W, H, r2, group, rect, poly, circle, ellipse, cloud } from '../stage.mjs';
import { INK, tree, bar, rnd, mix } from '../props.mjs';
import { castIn } from '../cast.mjs';
import { T, A } from '../timeline.mjs';
import { sky } from './saigon.mjs';

// Công viên: ghế đá dưới tán cây. Nắng gắt đổi dần sang nắng vàng trong khoảng [a, b].
export const BEN = { h: 500, v: 770, y: 548 };
export const park = (S, a, b, full) => {
  const oy = S.oy, N = 12, at = (i) => r2(a + ((b - a) * i) / N), gold = (i) => (full ? {} : { when: [[at(i), 9999]] });
  sky(S, '#8fd8ff', '#e6f7ff', 420);
  for (let i = 0; i < N; i++) group(gold(i), () => { for (let k = 0; k < 9; k++) rect(-60, oy - 60 + k * 54, W + 120, 56, mix('#f0845a', '#ffd88a', k / 8), { opacity: 0.2 }); });
  // The sun sinks and warms
  const sun = { drift: { at: full ? 0 : r2(a), for: full ? 0.1 : r2(b - a), dx: 60, dy: 180, easing: 'easeInOut' } };
  group(sun, () => { circle(930, oy + 130, 130, '#fff3b0', { opacity: 0.35 }); circle(930, oy + 130, 62, '#fffbe0'); for (let i = 0; i < N; i++) circle(930, oy + 130, 62, '#ff9a4a', { opacity: 0.12, ...gold(i) }); });
  cloud(260, oy + 120, 1.0, '#ffffff'); cloud(1120, oy + 90, 0.7, '#ffffff');
  for (const [x, w, hh] of [[-40, 120, 190], [90, 90, 130], [980, 110, 170], [1100, 80, 120], [1190, 120, 210]]) { rect(x, oy + 420 - hh, w, hh, '#b8cfe0', { ink: true, stroke: '#8fa8bd', lw: 1.4 }); for (let r = 0; r < hh / 34 - 1; r++) for (let c = 0; c < w / 30 - 1; c++) rect(x + 12 + c * 30, oy + 432 - hh + r * 34, 14, 18, '#dcebf5'); }
  for (let i = 0; i < 9; i++) tree(60 + i * 150, oy + 440, 0.7 + (i % 3) * 0.12, i % 2 ? '#7cbf6a' : '#6ab060');
  rect(-60, oy + 424, W + 120, 360, '#9ad07a'); for (let i = 0; i < 40; i++) poly([[(i * 137) % 1300, oy + 452 + ((i * 53) % 250)], [((i * 137) % 1300) + 6, oy + 438 + ((i * 53) % 250)], [((i * 137) % 1300) + 12, oy + 452 + ((i * 53) % 250)]], '#7fb862');
  poly([[-60, oy + 640], [1340, oy + 610], [1340, oy + 690], [-60, oy + 730]], '#e8d8b4');
  for (const [x, y, f] of [[90, 560, '#ff9ab4'], [150, 590, '#ffe14d'], [1080, 560, '#ff9ab4'], [1160, 580, '#ffffff'], [1220, 550, '#ffe14d']]) { rect(x - 1.5, oy + y, 3, 18, '#4f8a48'); for (let k = 0; k < 5; k++) circle(x + Math.sin(k * 1.256) * 8, oy + y - Math.cos(k * 1.256) * 8, 6, f, { ink: true, stroke: INK, lw: 1 }); circle(x, oy + y, 5, '#f2a03a'); }
  // Long shadows grow as the sun goes down
  const shade = (x, w, len, i) => poly([[x - w, oy + 584], [x + w, oy + 584], [x + w - len, oy + 584 + len * 0.28], [x - w - len, oy + 584 + len * 0.28]], '#3f5f3a', { opacity: 0.16, ...gold(i) });
  for (const i of [2, 5, 8]) { shade(BEN.h, 34, 90 + i * 22, i); shade(BEN.v, 28, 80 + i * 20, i); shade(640, 220, 60 + i * 18, i); }
  // Big tree behind the bench
  rect(292, oy + 190, 74, 380, '#8a5a36', { r: 14, ink: true }); poly([[300, oy + 560], [358, oy + 560], [392, oy + 588], [262, oy + 588]], '#8a5a36', { ink: true }); bar(340, oy + 260, 190, 26, 52, '#8a5a36', { ink: true });
  for (const [x, y, rr] of [[90, 60, 120], [240, 30, 130], [400, 10, 140], [570, 20, 130], [700, 50, 96], [180, 140, 100], [340, 130, 120], [500, 120, 110], [630, 110, 86]]) circle(x, oy + y, rr + 3, '#2f6a3a');
  for (const [x, y, rr] of [[90, 60, 120], [240, 30, 130], [400, 10, 140], [570, 20, 130], [700, 50, 96], [180, 140, 100], [340, 130, 120], [500, 120, 110], [630, 110, 86]]) circle(x, oy + y, rr, '#5aa350');
  for (const [x, y, rr] of [[60, 20, 50], [230, 0, 60], [400, -20, 60], [560, 0, 54], [330, 90, 40], [520, 80, 36]]) circle(x, oy + y, rr, '#74bd64');
  // Stone bench
  rect(380, oy + 440, 520, 34, '#b9bdc4', { r: 10, ink: true, depth: 400 }); for (const x of [420, 830]) rect(x, oy + 470, 30, 70, '#a3a8b0', { ink: true, depth: 400 });
  rect(360, oy + 530, 560, 34, '#cfd3d9', { r: 10, ink: true, depth: 401 }); rect(366, oy + 552, 548, 10, '#b3b8c0', { depth: 402 });
  for (const x of [410, 820]) rect(x, oy + 564, 52, 50, '#a9aeb6', { r: 6, ink: true, depth: 401 });
  // Warm light over everything
  for (let i = 0; i < N; i++) rect(-60, oy - 60, W + 120, H + 120, '#ff9a3a', { opacity: 0.018, depth: 60000, ...gold(i) });
};
export const leaves = (S, a, b, n = 7) => { for (let i = 0; i < n; i++) group({ when: [[a, b]], drift: { at: r2(a - rnd(i) * 6), for: 6, dx: 180 + rnd(i + 4) * 240, dy: 640, easing: 'linear', loop: true } }, () => ellipse(40 + i * 110, S.oy + 20 + rnd(i + 2) * 60, 12, 6, i % 2 ? '#8fc46a' : '#e0b84a', { ink: true, stroke: INK, lw: 1.2, depth: 3000 })); };
export const benchPair = (S, id, vx = BEN.v) => {
  const h = castIn(S, 'hPark', { idSuffix: id, x: BEN.h, y: BEN.y, scale: 1.75, facing: 'right', expression: 'neutral', shadow: false });
  const v = castIn(S, 'vPark', { idSuffix: id, x: vx, y: BEN.y, scale: 1.5, facing: 'left', expression: 'neutral', shadow: false });
  for (const c of [h, v]) A(c, 'sit', { duration: 40 }, T);
  return [h, v];
};

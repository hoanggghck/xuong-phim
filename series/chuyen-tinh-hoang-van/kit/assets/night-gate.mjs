// Vân's gate at night: bulb, mosquitoes, flower pots (episode 3).
import { rect, poly, circle, ellipse } from '../stage.mjs';
import { INK, bar, cycle, rnd } from '../props.mjs';

// The sickly bulb: lit windows of an irregular flicker between a and b.
export const flicker = (a, b) => {
  const on = [];
  for (let t = a, i = 0; t < b; i++) { const d = [0.9, 0.12, 0.3, 1.6, 0.08, 0.1, 0.7, 0.2][i % 8], off = [0.1, 0.08, 0.22, 0.06, 0.09, 0.3, 0.07, 0.14][i % 8]; on.push([t, Math.min(b, t + d)]); t += d + off; }
  return on;
};
export const bulb = (x, y, reach, a, b) => {
  const on = flicker(a, b);
  rect(x - 3, y - 40, 6, 32, '#1d2238'); rect(x - 10, y - 14, 20, 16, '#3a3a4a', { r: 4, ink: true });
  circle(x, y + 14, 15, '#8a8468', { ink: true });
  circle(x, y + 14, 15, '#ffe27a', { ink: true, when: on }); circle(x, y + 14, 46, '#ffe27a', { opacity: 0.28, when: on });
  poly([[x - 12, y + 24], [x + 12, y + 24], [x + reach * 0.55, y + reach], [x - reach * 0.55, y + reach]], '#ffe27a', { opacity: 0.13, when: on });
};

// Small mosquitoes wandering around (x, y).
export const mosquitoes = (x, y, n, r, a, b, depth = 4000) => {
  for (let i = 0; i < n; i++) for (let k = 0; k < 10; k++) {
    const q = (k / 10) * Math.PI * 2, mx = x + Math.cos(q + i * 2.1) * r * (0.5 + 0.5 * rnd(i + 3)) + Math.sin(q * 3 + i) * 10, my = y + Math.sin(q * 2 + i) * r * 0.45, when = cycle(a, b, 0.11, 10, k);
    ellipse(mx, my, 5, 2.4, '#20202a', { depth, when }); ellipse(mx - 2, my - 5, 4, 2, '#dfe3f0', { opacity: 0.8, depth, when }); bar(mx + 4, my, 7, 1.2, 115, '#20202a', { depth, when });
  }
};
export const bigMosquito = (x, y, s, up, o) => {
  for (const [dx, d] of [[-14, 200], [0, 180], [14, 160]]) bar(x + dx * s, y + 8 * s, 34 * s, 3 * s, d, '#20202a', o);
  for (const d of [-1, 1]) poly([[x - 4 * s, y - 8 * s], [x + (d * 16 - 22) * s, y - (up ? 62 : 34) * s], [x + (d * 16 + 2) * s, y - (up ? 60 : 30) * s], [x + 8 * s, y - 8 * s]], '#e6ecf7', { ink: true, stroke: INK, lw: 1.5, opacity: 0.85, ...o });
  ellipse(x - 26 * s, y + 4 * s, 34 * s, 10 * s, '#4a4454', { ink: true, ...o }); for (const d of [-44, -30, -16]) rect(x + d * s, y - 4 * s, 5 * s, 16 * s, '#d9d2c2', o);
  circle(x + 6 * s, y, 15 * s, '#5a5266', { ink: true, ...o }); circle(x + 24 * s, y - 4 * s, 11 * s, '#4a4454', { ink: true, ...o });
  circle(x + 28 * s, y - 8 * s, 5 * s, '#ffffff', { ink: true, stroke: INK, lw: 1.2, ...o }); circle(x + 29.5 * s, y - 8 * s, 2 * s, INK, o);
  bar(x + 32 * s, y, 26 * s, 3 * s, 115, '#20202a', o);
};

// Potted flowers standing on the street, just outside the gate.
export const flowerPot = (x, y, o = {}) => {
  poly([[x - 26, y - 45], [x + 26, y - 45], [x + 18, y], [x - 18, y]], '#b8745a', { ink: true, ...o }); rect(x - 29, y - 51, 58, 11, '#c98a6a', { r: 3, ink: true, ...o });
  circle(x, y - 70, 25, '#4a7a5a', { ink: true, ...o });
  for (const [dx, dy] of [[-13, -78], [10, -82], [2, -64]]) { circle(x + dx, y + dy, 7, '#f28fb1', { ink: true, stroke: INK, lw: 1.4, ...o }); circle(x + dx, y + dy, 2.5, '#ffd23f', o); }
};

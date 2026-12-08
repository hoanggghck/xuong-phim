// Marks, emotion symbols, smoke, fire and other small effects.
import { r2, rect, poly, circle } from '../stage.mjs';
import { bar, cycle } from '../props.mjs';

// Marker stroke from a to b, drawn on over `dur`.
export const stroke = (ax, ay, bx, by, w, fill, t, until, o = {}, dur = 0.16) => {
  const N = 5, len = Math.hypot(bx - ax, by - ay), deg = (Math.atan2(bx - ax, ay - by) * 180) / Math.PI;
  for (let i = 1; i <= N; i++) {
    const when = [[t + ((i - 1) * dur) / N, i === N ? until : t + (i * dur) / N]], f = i / N;
    bar(ax, ay, len * f, w, deg, fill, { ...o, when });
    for (const g of [0, f]) circle(ax + (bx - ax) * g, ay + (by - ay) * g, w / 2, fill, { ...o, when });
  }
};
export const cross = (cx, cy, rw, rh, w, t, until, o) => {
  stroke(cx - rw, cy - rh, cx + rw, cy + rh, w, '#e0302a', t, until, o);
  stroke(cx + rw, cy - rh, cx - rw, cy + rh, w, '#e0302a', t + 0.2, until, o);
};

// White tick on a green rounded box.
export const check = (x, y, s, o = {}) => {
  rect(x - 34 * s, y - 34 * s, 68 * s, 68 * s, '#3fb56a', { r: 14 * s, ink: true, ...o });
  poly([[x - 24 * s, y + 1 * s], [x - 14 * s, y - 9 * s], [x - 5 * s, y], [x + 15 * s, y - 20 * s], [x + 25 * s, y - 10 * s], [x - 5 * s, y + 21 * s]], '#ffffff', o);
};
export const line = (ax, ay, bx, by, w, fill, o = {}) => bar(ax, ay, Math.hypot(bx - ax, by - ay), w, (Math.atan2(bx - ax, ay - by) * 180) / Math.PI, fill, o);
export const sweat = (x, y, s, o) => poly([[x, y - 14 * s], [x + 8 * s, y + 2 * s], [x, y + 10 * s], [x - 8 * s, y + 2 * s]], '#8fd0f0', { ink: true, ...o });
export const helmet = (x, y, s, color, o) => {
  poly([...Array.from({ length: 13 }, (_, i) => { const a = Math.PI * (i / 12); return [x - Math.cos(a) * 34 * s, y - Math.sin(a) * 32 * s]; }), [x + 34 * s, y + 6 * s], [x - 34 * s, y + 6 * s]], color, { ink: true, ...o });
  rect(x - 36 * s, y - 2 * s, 72 * s, 9 * s, '#ffffff', { r: 4, ink: true, ...o });
};
export const anger = (x, y, s, o) => { // the 💢 mark
  for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) poly([[x + dx * 5 * s, y + dy * 24 * s], [x + dx * 13 * s, y + dy * 24 * s], [x + dx * 12 * s, y + dy * 12 * s], [x + dx * 24 * s, y + dy * 13 * s], [x + dx * 24 * s, y + dy * 5 * s], [x + dx * 5 * s, y + dy * 5 * s]], '#e0302a', { ink: true, stroke: '#8a1410', lw: 2, ...o });
};
export const puff = (x, y, s, o) => { for (const [dx, r] of [[-3, 9], [2, 12], [7, 8]]) circle(x + dx * s, y + (dx % 2) * s, r * s, '#eef1f7', { ink: true, stroke: '#8a94a8', lw: 1.5, ...o }); };
export const tickBox = (x, y, s, o = {}, on = []) => {
  rect(x - 17 * s, y - 17 * s, 34 * s, 34 * s, '#ffffff', { r: 7 * s, ink: true, ...o });
  if (!on.length) return;
  const oo = { ...o, when: on, depth: (o.depth ?? 0) + 1 };
  rect(x - 17 * s, y - 17 * s, 34 * s, 34 * s, '#3fb56a', { r: 7 * s, ink: true, ...oo });
  poly([[x - 11 * s, y], [x - 6 * s, y - 5 * s], [x - 2 * s, y], [x + 7 * s, y - 10 * s], [x + 12 * s, y - 5 * s], [x - 2 * s, y + 10 * s]], '#ffffff', oo);
};

// A tongue of fire standing on (x, y); k picks the flicker phase.
export const flame = (x, y, s, k, o = {}) => {
  const j = (k % 2 ? 1 : -1) * 7, P = (pts) => pts.map(([a, b]) => [x + a * s, y + b * s]);
  poly(P([[-34, 0], [-40, -34], [-24, -62], [-20, -38], [-6, -96 + j], [12, -58], [22, -78 - j], [38, -36], [34, 0]]), '#f2602a', o);
  poly(P([[-22, 0], [-24, -26], [-8, -60 - j], [8, -34], [20, -48 + j], [24, 0]]), '#ffb02e', o);
  poly(P([[-11, 0], [-8, -22], [2, -36 + j], [12, 0]]), '#fff0a0', o);
};
export const drop = (x, y, s, o = {}) => poly([[x, y - 14 * s], [x + 8 * s, y + 2 * s], [x + 5 * s, y + 8 * s], [x, y + 10 * s], [x - 5 * s, y + 8 * s], [x - 8 * s, y + 2 * s]], '#8fd0f0', { ink: true, ...o });
export const GREY = '#7f8794';
export const SEPIA = '#b9823a';
export const steam = (x, y, a, b) => { for (let k = 0; k < 4; k++) for (let n = 0; n < 5; n++) circle(x + Math.sin((n + k / 4) * 1.9 + x) * 16, y - n * 40 - k * 10, 12 + n * 4, '#ffffff', { opacity: r2(0.55 - n * 0.08), depth: 640, when: cycle(a, b, 0.13, 4, k) }); };

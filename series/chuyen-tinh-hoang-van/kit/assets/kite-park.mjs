// The kite-flying park (episode 3).
import { W, H, rect, poly, circle, ellipse, cloud, newSet } from '../stage.mjs';
import { INK, tint, bar, cycle, rnd, mix } from '../props.mjs';
import { castIn } from '../cast.mjs';
import { line } from './effects.mjs';

export const KITE = ['#e0504a', '#f2994a', '#ffd23f', '#5aa64a', '#4fa3d1', '#9b6bd6', '#f28fb1', '#3fb8a8'];
export const KINDS = ['diamond', 'fish', 'diamond', 'octopus', 'bird', 'diamond', 'dragon'];

// (x, y) is the middle, s = 1 is about 90px wide.
export const kite = (x, y, s, kind, color, o = {}) => {
  const P = (pts) => pts.map(([a, b]) => [x + a * s, y + b * s]);
  const ink = { ink: true, stroke: INK, lw: Math.max(0.8, 2 * Math.min(1, s)), ...o };
  if (kind === 'fish') {
    poly(P([[-34, 0], [-66, -24], [-58, 0], [-66, 24]]), tint(color, 0.15), ink);
    ellipse(x, y, 42 * s, 22 * s, color, ink);
    poly(P([[-12, -18], [4, -38], [16, -18]]), tint(color, 0.15), ink);
    for (const a of [-18, -4, 10]) ellipse(x + a * s, y, 4 * s, 12 * s, tint(color, -0.35), o);
    circle(x + 27 * s, y - 5 * s, 7 * s, '#ffffff', ink); circle(x + 29 * s, y - 5 * s, 3 * s, INK, o);
  } else if (kind === 'octopus') {
    for (let i = 0; i < 5; i++) poly(P([[-30 + i * 13, 10], [-20 + i * 13, 10], [-26 + i * 13, 44], [-18 + i * 13, 84 + (i % 2) * 14], [-36 + i * 13, 50]]), tint(color, 0.12), ink);
    ellipse(x, y - 8 * s, 40 * s, 34 * s, color, ink);
    for (const a of [-14, 14]) { circle(x + a * s, y - 10 * s, 10 * s, '#ffffff', ink); circle(x + a * s, y - 8 * s, 4.5 * s, INK, o); }
  } else if (kind === 'bird') {
    poly(P([[0, -14], [34, -34], [78, -12], [40, -8], [8, 12], [16, 40], [0, 32], [-16, 40], [-8, 12], [-40, -8], [-78, -12], [-34, -34]]), color, ink);
    poly(P([[-6, -18], [0, -32], [6, -18]]), '#f2994a', ink);
  } else if (kind === 'dragon') {
    for (let i = 7; i >= 1; i--) {
      const by = y + Math.sin(i * 0.9) * 16 * s, bx = x - i * 24 * s;
      poly([[bx + 6 * s, by - 10 * s], [bx, by - (32 - i) * s], [bx - 6 * s, by - 10 * s]], '#ffd23f', ink);
      circle(bx, by, (19 - i * 1.3) * s, i % 2 ? color : tint(color, -0.4), ink);
    }
    for (const a of [-8, 4]) poly(P([[a - 5, -20], [a - 10, -42], [a + 6, -20]]), '#ffd23f', ink);
    circle(x, y, 25 * s, color, ink); ellipse(x + 20 * s, y + 7 * s, 16 * s, 11 * s, tint(color, -0.4), ink);
    circle(x + 6 * s, y - 9 * s, 7 * s, '#ffffff', ink); circle(x + 8 * s, y - 9 * s, 3 * s, INK, o);
  } else {
    for (let i = 0; i < 3; i++) poly(P([[-3 + (i % 2) * 8, 56 + i * 18], [-13 + (i % 2) * 8, 50 + i * 18], [-13 + (i % 2) * 8, 64 + i * 18]]), tint(color, 0.1), o);
    poly(P([[0, -44], [32, -4], [0, 48], [-32, -4]]), color, ink);
    poly(P([[0, -44], [32, -4], [0, -4]]), tint(color, -0.4), o); poly(P([[0, -4], [0, 48], [-32, -4]]), tint(color, -0.25), o);
  }
};

// The City Park lawn inside a frame (x, y, w, h); u scales everything, and nothing leaves the frame.
export const kitePark = (x, y, w, h, u, o = {}) => {
  const hy = y + h * 0.68;
  rect(x, y, w, h, '#bfe8ff', o);
  for (const [a, b, k] of [[0.16, 0.24, 1.0], [0.52, 0.17, 0.8], [0.84, 0.3, 1.0]]) cloud(x + w * a, y + h * b, k * u, '#ffffff', o);
  // New townhouses far away
  const n = Math.floor(w / (46 * u));
  for (let i = 0; i < n; i++) {
    const bx = x + (i * w) / n, bw = w / n, bh = (54 + (i % 3) * 8) * u;
    rect(bx, hy - bh, bw, bh, ['#f6e7d0', '#efd9c0', '#f9efe2'][i % 3], { ink: true, stroke: '#a8988a', lw: 1, ...o });
    for (let r = 0; r < 2; r++) for (const c of [0.2, 0.6]) rect(bx + bw * c, hy - bh + (10 + r * 20) * u, bw * 0.2, 11 * u, '#9cc4d6', o);
  }
  rect(x, hy, w, h - (hy - y), '#93d07a', o);
  for (let i = 0; i < 26; i++) ellipse(x + w * (0.04 + 0.92 * rnd(i + 3)), hy + h * 0.28 * rnd(i + 50) + 8 * u, 22 * u, 4 * u, i % 2 ? '#84c46c' : '#a6dc8e', o);
  // Small kites far off, the showy ones in front
  for (let i = 0; i < 70; i++) kite(x + w * (0.03 + 0.94 * rnd(i + 11)), y + h * (0.06 + 0.46 * rnd(i + 101)), u * (0.1 + 0.12 * rnd(i + 7)), 'diamond', KITE[i % 8], o);
  for (let i = 0; i < 14; i++) kite(x + w * (0.16 + 0.74 * ((i * 0.618) % 1)), y + h * (0.13 + 0.33 * rnd(i + 31)), u * (0.42 + 0.26 * rnd(i + 77)), KINDS[i % 7], KITE[(i * 3) % 8], o);
  // Families on picnic mats
  for (const [a, b, c] of [[0.16, 0.83, '#e0645a'], [0.47, 0.79, '#4fa3d1'], [0.8, 0.85, '#f2c94c']]) {
    const px = x + w * a, py = y + h * b;
    poly([[px - 62 * u, py + 14 * u], [px - 46 * u, py - 8 * u], [px + 50 * u, py - 8 * u], [px + 64 * u, py + 14 * u]], c, { ink: true, stroke: INK, lw: 1.5, ...o });
    for (const [d, f] of [[-24, '#f2b25a'], [0, '#ffffff'], [24, '#8fd0b8']]) {
      const ink = { ink: true, stroke: INK, lw: 1.5, ...o };
      ellipse(px + d * u, py - 6 * u, 12 * u, 14 * u, f, ink); circle(px + d * u, py - 26 * u, 11 * u, '#f2c9a0', ink); ellipse(px + d * u, py - 33 * u, 11 * u, 6 * u, '#3b2a20', o);
    }
  }
};
export const miniKite = (x, y, s, c, o) => { poly([[x, y - 12 * s], [x + 9 * s, y], [x, y + 13 * s], [x - 9 * s, y]], c, o); poly([[x - s, y + 13 * s], [x + s, y + 13 * s], [x + 5 * s, y + 30 * s], [x - 2 * s, y + 22 * s]], c, o); };
export const LOOK = {
  day: { sky: ['#8fd0f5', '#e2f5ff'], lawn: ['#8fce74', '#7fbf66', '#a6dc8e'], house: ['#f6e7d0', '#efd9c0', '#f9efe2'], edge: '#a8988a', win: '#9cc4d6' },
  sunset: { sky: ['#e8708a', '#ffc46b'], lawn: ['#8a9a52', '#7a8a48', '#a3ab5c'], house: ['#b87a72', '#a86c6a', '#c28878'], edge: '#7a4a52', win: '#ffdf8f', dark: '#5a2f4a' },
  night: { sky: ['#232a55', '#5a5a92'], lawn: ['#3f5a4a', '#37503f', '#4a6a54'], house: ['#4a4a72', '#434368', '#52527c'], edge: '#2a2a4a', win: '#ffe9a0' },
};

// The lawn, full frame. o.kites: [start, end] of the bobbing swarm; o.hy: horizon.
export const park = (S, look, o = {}) => {
  const oy = S.oy, L = LOOK[look], hy = oy + (o.hy ?? 470), bands = 16;
  for (let i = 0; i < bands; i++) rect(-40, oy - 40 + (i * (hy - oy + 40)) / bands, W + 80, (hy - oy + 40) / bands + 1, mix(L.sky[0], L.sky[1], i / (bands - 1)));
  if (look === 'sunset') { for (const [r, op] of [[150, 0.25], [110, 0.35]]) circle(960, hy - 60, r, '#fff0a8', { opacity: op }); circle(960, hy - 60, 74, '#ffe27a'); }
  if (look === 'night') { circle(1050, oy + 130, 34, '#fff4c2'); for (let i = 0; i < 30; i++) circle(20 + rnd(i) * 1240, oy + 20 + rnd(i + 60) * 300, 2, '#fff4c2'); }
  for (const [x, y, k] of [[200, 120, 1.2], [640, 70, 0.9], [1060, 150, 1.1]]) if (look !== 'night') cloud(x, oy + y, k, look === 'sunset' ? '#ffb59a' : '#ffffff', look === 'sunset' ? { stroke: '#d9707a' } : {});
  for (let i = 0; i < 20; i++) {
    const bh = 60 + (i % 3) * 9, bx = -10 + i * 65;
    rect(bx, hy - bh, 65, bh, L.house[i % 3], { ink: true, stroke: L.edge, lw: 1.2 });
    for (let r = 0; r < 2; r++) for (const c of [12, 38]) if (look !== 'night' || (i + r + c) % 3) rect(bx + c, hy - bh + 12 + r * 24, 14, 13, L.win);
  }
  rect(-40, hy, W + 80, H + 60 - (hy - oy), L.lawn[0]);
  for (let i = 0; i < 60; i++) ellipse(rnd(i + 3) * 1280, hy + 10 + rnd(i + 50) * 260, 14 + rnd(i + 9) * 26, 4, L.lawn[1 + (i % 2)]);
  for (let i = 0; i < 30; i++) { const gx = rnd(i + 200) * 1280, gy = hy + 40 + rnd(i + 230) * 220; for (const d of [-5, 0, 5]) bar(gx + d, gy, 12, 2.5, d * 4, L.lawn[1]); }
  if (o.kites) {
    const [a, b] = o.kites, bob = (i) => [0, 1, 2].map((k) => [[-5, 0, 5][k], k === 1 ? [...cycle(a, b, 0.28, 4, (1 + i) % 4), ...cycle(a, b, 0.28, 4, (3 + i) % 4)] : cycle(a, b, 0.28, 4, (k + i) % 4)]);
    for (let i = 0; i < 130; i++) { const kx = rnd(i + 11) * 1270, ky = oy + 14 + rnd(i + 101) * (hy - oy - 120), s = 0.35 + rnd(i + 7) * 0.6, c = L.dark ?? KITE[i % 8]; for (const [d, when] of bob(i)) miniKite(kx + d * 0.6, ky + d, s, c, { when }); }
    for (let i = 0; i < 18; i++) {
      const kx = 60 + ((i * 0.618) % 1) * 1140, ky = oy + 40 + rnd(i + 31) * (hy - oy - 190), s = 0.5 + 0.35 * rnd(i + 77);
      if (i % 2) line(kx, ky, kx - 120 + rnd(i) * 160, hy + 10 + rnd(i + 4) * 40, 1.2, L.dark ?? '#ffffff', { opacity: 0.6 });
      for (const [d, when] of bob(i)) { if (L.dark) miniKite(kx, ky + d, s * 2, L.dark, { when }); else kite(kx, ky + d, s, KINDS[i % 7], KITE[(i * 3) % 8], { when }); }
    }
  }
};
export const families = (S, list) => {
  for (const [px, py, u, c] of list) {
    const y = S.oy + py, ink = { ink: true, stroke: INK, lw: 1.6 };
    poly([[px - 62 * u, y + 14 * u], [px - 46 * u, y - 8 * u], [px + 50 * u, y - 8 * u], [px + 64 * u, y + 14 * u]], c, ink);
    [[-26, '#f2b25a', '#3b2a20'], [0, '#ffffff', '#6b4226'], [26, '#8fd0b8', '#2b1e19']].forEach(([d, f, hr], i) => { const k = u * (i === 1 ? 0.8 : 1); ellipse(px + d * u, y - 6 * u, 13 * k, 16 * k, f, ink); circle(px + d * u, y - 30 * k, 13 * k, '#f2c9a0', ink); ellipse(px + d * u, y - 38 * k, 13 * k, 7 * k, hr, ink); for (const e of [-4, 4]) circle(px + d * u + e * k, y - 28 * k, 1.6 * k, INK); });
    rect(px + 40 * u, y - 16 * u, 18 * u, 14 * u, '#c98b5a', { r: 3, ...ink });
  }
};

// The spot on the grass, seen close; one set per light
export const SEATS = { hx: 520, vx: 750, y: 600, hs: 2.0, vs: 1.6 };
export const sitSet = (name, look, o) => {
  const S = newSet(name), oy = S.oy;
  park(S, look, { hy: 430, ...o });
  const dim = (c) => (look === 'day' ? c : mix(c, look === 'sunset' ? '#b8604a' : '#232a55', 0.4));
  poly([[330, oy + 650], [390, oy + 570], [900, oy + 570], [970, oy + 650]], dim('#f6f1e4'), { ink: true });
  for (let i = 0; i < 6; i++) poly([[352 + i * 104, oy + 650], [404 + i * 86, oy + 570], [444 + i * 86, oy + 570], [402 + i * 104, oy + 650]], dim('#e88a80'));
  rect(352, oy + 601, 590, 14, dim('#e88a80'), { opacity: 0.6 });
  const h = castIn(S, 'hD', { x: SEATS.hx, y: SEATS.y, scale: SEATS.hs, facing: 'right', expression: 'happy' });
  const v = castIn(S, 'vD', { x: SEATS.vx, y: SEATS.y, scale: SEATS.vs, facing: 'right', expression: 'happy' });
  // Bubble teas
  for (const [x, c] of [[626, '#c98b5a'], [836, '#f2a0b8']]) { poly([[x - 14, oy + 588], [x + 14, oy + 588], [x + 10, oy + 628], [x - 10, oy + 628]], dim(c), { ink: true, depth: 640 }); rect(x - 16, oy + 582, 32, 8, dim('#ffffff'), { r: 3, ink: true, depth: 640 }); bar(x, oy + 584, 22, 4, 12, dim('#5aa64a'), { depth: 639 }); }
  return { S, oy, h, v };
};

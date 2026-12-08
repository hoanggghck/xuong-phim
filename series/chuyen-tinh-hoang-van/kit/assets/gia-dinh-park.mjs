// Gia Dinh park: the tiled edge of a flower bed people sit on, from sunset to night (episode 4).
import { W, H, r2, group, rect, poly, circle, ellipse } from '../stage.mjs';
import { INK, bar, heart, rnd, mix } from '../props.mjs';
import { castIn } from '../cast.mjs';
import { T, A } from '../timeline.mjs';

export const BEN = { h: 500, v: 770, y: 548 };
const thin = { ink: true, stroke: INK, lw: 1.5 };

const palm = (x, y, hh, k = 1) => {
  poly([[x - 15 * k, y], [x - 9 * k, y - hh], [x + 9 * k, y - hh], [x + 15 * k, y]], '#7a5a44', { ink: true });
  for (let i = 1; i < hh / 22; i++) rect(x - 11 * k, y - i * 22, 22 * k, 3, '#5f4433');
  for (const [deg, len] of [[-100, 150], [100, 150], [-72, 175], [72, 175], [-45, 165], [45, 165], [-18, 140], [18, 140]]) {
    // A drooping frond with leaflets hanging from its rib
    const a = (deg * Math.PI) / 180, rib = [], under = [];
    for (let i = 0; i <= 7; i++) { const u = i / 7, px = x + Math.sin(a) * len * u * k, py = y - hh - Math.cos(a) * len * u * k * 0.8 + u * u * 75 * k; rib.push([px, py]); under.unshift([px - Math.sin(a) * 5 * (i % 2), py + (i % 2 ? 34 : 13) * k * Math.sin(Math.PI * (0.12 + u * 0.86))]); }
    poly([...rib, ...under], deg % 4 ? '#4f9458' : '#3f8249', thin);
  }
  for (const a of [-12, 0, 12]) circle(x + a * k, y - hh + 8 * k, 9 * k, '#c98b4a', thin);
};
// A clump of flowers: [colors] round heads on leaves.
const clump = (x, y, w, n, colors, o = {}) => {
  for (let i = 0; i < n; i++) circle(x - w + (i / (n - 1)) * 2 * w, y + 4, 10, '#5f9f52', o);
  for (let i = 0; i < n; i++) circle(x - w + (i / (n - 1)) * 2 * w, y - 5 - rnd(i + x) * 13, 7.5, colors[i % colors.length], { ...thin, lw: 1, ...o });
};
// Tiered stand of hanging baskets.
const stand = (x, y, s) => {
  const tops = [[-120, -150], [-62, -235], [0, -300], [66, -215], [116, -130]];
  for (const [a, b] of tops) { const mx = x + a * 0.55 * s, my = y - 60 * s; for (const [p, q] of [[[x, y], [mx, my]], [[mx, my], [x + a * s, y + b * s + 24 * s]]]) bar(p[0], p[1], Math.hypot(q[0] - p[0], q[1] - p[1]), 8 * s, (Math.atan2(q[0] - p[0], p[1] - q[1]) * 180) / Math.PI, '#234a44', thin); }
  for (const [a, b] of tops) { const X = x + a * s, Y = y + b * s; poly([[X - 46 * s, Y], [X + 46 * s, Y], [X + 32 * s, Y + 34 * s], [X - 32 * s, Y + 34 * s]], '#b9824a', { ink: true, lw: 2 }); for (const q of [-24, 0, 24]) rect(X + q * s - 1.5, Y, 3, 33 * s, '#4a3526'); clump(X, Y - 4 * s, 40 * s, 8, ['#e8403a', '#ffffff', '#7a4ac0', '#ffffff', '#e8403a']); }
};

// Sunset until a, darkening over [a, b], night after that (night all along when full).
// Pass tote (an x position) to put Vân's bag on the seat.
export const park = (S, a, b, full, tote = 0) => {
  const oy = S.oy, N = 12, at = (i) => r2(a + ((b - a) * i) / N), dark = (i) => (full ? {} : { when: [[at(i), 9999]] }), day = full ? { when: [[0, 0.01]] } : { when: [[0, at(N - 3)]] };
  const bands = (stops, o = {}) => { for (let k = 0; k < 18; k++) { const u = (k / 17) * (stops.length - 1), n = Math.min(stops.length - 2, Math.floor(u)); rect(-60, oy - 60 + k * 28, W + 120, o.opacity ? 28 : 29.5, mix(stops[n], stops[n + 1], u - n), o); } };
  bands(['#8a6ab0', '#f0845a', '#ffd88a']);
  for (const [x, y, w] of [[80, 120, 300], [620, 70, 260], [900, 180, 320]]) rect(x, oy + y, w, 14, '#ffc09a', { r: 7, opacity: 0.6 });
  group({ drift: { at: full ? 0 : r2(a - 2.4), for: full ? 0.1 : r2(b - a + 2.4), dx: 0, dy: 190, easing: 'easeIn' } }, () => { circle(880, oy + 280, 130, '#ffe9a0', { opacity: 0.35 }); circle(880, oy + 280, 64, '#ffb24a'); });
  for (let i = 0; i < N; i++) bands(['#0d1030', '#1c1e52', '#4a3a78'], { opacity: 0.24, stroke: 'rgba(0,0,0,0)', ...dark(i) });
  group(dark(N - 2), () => { for (let i = 0; i < 46; i++) circle(rnd(i + 5) * 1280, oy + rnd(i + 70) * 260, 1 + rnd(i) * 1.6, '#fff4c2'); circle(760, oy + 90, 32, '#fff4c2'); circle(772, oy + 82, 28, '#14173e'); });
  // Back row: round trees, hedges, a clipped cone
  for (let i = 0; i < 12; i++) circle(i * 125 - 30, oy + 350, 70 + rnd(i) * 34, i % 2 ? '#5a8f58' : '#4f8350', thin);
  rect(-60, oy + 366, W + 120, 80, '#4f8a4a', thin);
  for (let i = 0; i < 5; i++) ellipse(1150, oy + 392 - i * 30, 66 - i * 11, 24, i % 2 ? '#4f8f4c' : '#62a35a', thin);
  // Palms, and the tree with yellow blossom on the right
  for (const [x, y, hh, k] of [[60, 430, 280, 1], [300, 430, 258, 0.9], [560, 430, 228, 0.75], [690, 430, 210, 0.65]]) palm(x, oy + y, hh, k);
  poly([[1216, oy + 450], [1190, oy + 250], [1130, oy + 150], [1160, oy + 150], [1216, oy + 220], [1250, oy + 140], [1270, oy + 150], [1246, oy + 260], [1264, oy + 450]], '#5a4436', { ink: true });
  const crown = [[1080, 110, 70], [1170, 60, 90], [1270, 90, 90], [1130, 170, 60], [1230, 170, 70]];
  for (const [x, y, q] of crown) circle(x, oy + y, q + 3, '#2f5f35'); for (const [x, y, q] of crown) circle(x, oy + y, q, '#5a9a4a');
  for (let i = 0; i < 46; i++) { const [x, y, q] = crown[i % 5], t = rnd(i) * 6.28, d = q * Math.sqrt(rnd(i + 30)) * 0.92; circle(x + Math.sin(t) * d, oy + y + Math.cos(t) * d, 6, '#ffcf3a'); }
  // Lamp posts, stands, then the bed itself
  const lamps = [[402, 400, 320], [960, 400, 320]];
  for (const [x, y, hh] of lamps) {
    rect(x - 5, oy + y - hh, 10, hh + 30, '#3a332e', thin); rect(x - 14, oy + y - 30, 28, 60, '#3a332e', { r: 4, ...thin }); rect(x - 62, oy + y - hh + 16, 124, 7, '#3a332e', thin);
    for (const [p, q] of [[-60, 0], [60, 0], [-26, -24], [26, -24]]) { rect(x + p - 3, oy + y - hh + q + 4, 6, 18, '#3a332e'); circle(x + p, oy + y - hh + q - 10, 19, '#eef3f6', { ...thin, opacity: 0.95 }); }
  }
  rect(-60, oy + 412, W + 120, 60, '#5f9f45');
  stand(190, oy + 424, 0.92); stand(1100, oy + 424, 0.92);
  for (let r = 0; r < 4; r++) for (let i = 0; i < 64; i++) circle(i * 21 - 20 + (r % 2) * 10, oy + 414 + r * 12 + rnd(i + r * 9) * 5, 8, ['#ffe03a', '#ffd21f', '#fff06a'][(i + r) % 3], { ink: true, stroke: '#b88a1a', lw: 1 });
  for (let i = 0; i < 64; i++) circle(i * 21 - 16, oy + 460 + (i % 2) * 5, 6.5, '#ffffff', { ink: true, stroke: '#8aa08a', lw: 1 });
  rect(-60, oy + 472, W + 120, 66, '#4a8a42', thin); for (let i = 0; i < 46; i++) circle(i * 29 - 20, oy + 474, 18, i % 2 ? '#4f9146' : '#438040', { ink: true, stroke: '#2f5f30', lw: 1.2 }); rect(-60, oy + 476, W + 120, 58, '#4a8a42');
  for (let i = 0; i < 110; i++) ellipse((i * 97) % 1300 - 10, oy + 480 + ((i * 41) % 50), 6, 4, i % 2 ? '#63a857' : '#3b7537');
  // Paved path
  rect(-60, oy + 604, W + 120, 180, '#b7b1a6'); for (let r = 0; r < 6; r++) for (let i = 0; i < 24; i++) rect(i * 60 - 40 + (r % 2) * 30, oy + 608 + r * 24, 56, 21, (i + r) % 3 ? '#c3bdb1' : '#aba598', { r: 7 });
  // Tiled edge: slanted strips on top, two courses on the front
  rect(-60, oy + 526, W + 120, 34, '#d9a884', thin); rect(-60, oy + 560, W + 120, 50, '#b98a66', thin);
  const tiles = ['#d98f68', '#efd9b4', '#c97a56', '#e6c49a', '#b98060'];
  for (let i = 0; i < 52; i++) { const x = i * 27 - 50; poly([[x, oy + 558], [x + 25, oy + 558], [x + 29, oy + 528], [x + 4, oy + 528]], tiles[(i * 3) % 5], { ink: true, stroke: '#8a6248', lw: 1 }); rect(x, oy + 563, 25, 20, tiles[(i * 2 + 1) % 5], { ink: true, stroke: '#8a6248', lw: 1 }); }
  for (let i = 0; i < 22; i++) rect(i * 64 - 50, oy + 585, 61, 22, i % 2 ? '#a8785a' : '#bd8c68', { ink: true, stroke: '#80583f', lw: 1 });
  // Shadows on the path: long at sunset, short under the lamps at night
  const shade = (x, w, len, o) => poly([[x - w, oy + 612], [x + w, oy + 612], [x + w - len, oy + 612 + Math.abs(len) * 0.26], [x - w - len, oy + 612 + Math.abs(len) * 0.26]], '#3a2f3f', { opacity: 0.24, ...o });
  for (const [x, w] of [[BEN.h, 34], [BEN.v, 28]]) { shade(x, w, 250, day); shade(x, w, 200, { ...dark(N - 1) }); }
  // Backpack and tote on the seat
  rect(424, oy + 490, 56, 54, '#3f5a86', { r: 12, ink: true, depth: 700 }); rect(432, oy + 516, 40, 22, '#57779f', { r: 6, ink: true, stroke: INK, lw: 1.4, depth: 701 });
  if (tote) { poly([[tote - 24, oy + 496], [tote + 24, oy + 496], [tote + 20, oy + 544], [tote - 20, oy + 544]], '#fff3d6', { ink: true, depth: 1200 }); heart(tote, oy + 520, 9, '#f2a0b8', { depth: 1201 }); }
  // The light over everything: warm, then blue, then the lamps come on
  rect(-60, oy - 60, W + 120, H + 120, '#ff8a3a', { opacity: 0.12, depth: 2500, ...day });
  for (let i = 0; i < N; i++) rect(-60, oy - 60, W + 120, H + 120, '#12164a', { opacity: 0.038, ...dark(i) });
  for (let i = 0; i < 4; i++) rect(-60, oy - 60, W + 120, H + 120, '#1c2060', { opacity: 0.04, depth: 2500, ...dark(i * 3) });
  lamps.forEach(([x, y, hh], i) => group(dark(N - 4 + i * 2), () => {
    for (const [p, q] of [[-60, 0], [60, 0], [-26, -24], [26, -24]]) { circle(x + p, oy + y - hh + q - 10, 40, '#ffe27a', { opacity: 0.2 }); circle(x + p, oy + y - hh + q - 10, 19, '#fff2b8', thin); }
    for (const [q, op] of [[270, 0.06], [190, 0.07], [110, 0.08]]) circle(x, oy + y - hh + 10, q, '#ffd98a', { opacity: op });
    for (const [q, op] of [[330, 0.07], [220, 0.08]]) ellipse(x, oy + 620, q, q * 0.34, '#ffd98a', { opacity: op });
  }));
  // Lamplight on the pair
  for (const q of [260, 200, 140]) ellipse(635, oy + 450, q, q * 0.72, '#ffd9a0', { opacity: 0.07, ...dark(N - 2) });
};
// Yellow petals drifting across.
export const leaves = (S, a, b, n = 7) => { for (let i = 0; i < n; i++) group({ when: [[a, b]], drift: { at: r2(a - rnd(i) * 6), for: 6, dx: -180 - rnd(i + 4) * 240, dy: 640, easing: 'linear', loop: true } }, () => ellipse(420 + i * 110, S.oy + 20 + rnd(i + 2) * 60, 8, 5, i % 2 ? '#ffcf3a' : '#ffe27a', { ink: true, stroke: INK, lw: 1, depth: 399 })); };
export const benchPair = (S, id, vx = BEN.v) => {
  const h = castIn(S, 'hPark', { idSuffix: id, x: BEN.h, y: BEN.y, scale: 1.75, facing: 'right', expression: 'neutral', shadow: false });
  const v = castIn(S, 'vPark', { idSuffix: id, x: vx, y: BEN.y, scale: 1.5, facing: 'left', expression: 'neutral', shadow: false });
  for (const c of [h, v]) A(c, 'sit', { duration: 40 }, T);
  return [h, v];
};

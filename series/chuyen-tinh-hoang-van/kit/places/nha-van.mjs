// Vân's family home: her bedroom, the living room and the gate on her lane, drawn the same way in every episode.
import { W, H, rect, poly, circle, ellipse } from '../stage.mjs';
import { INK, mix } from '../props.mjs';
import { bed, homeSet } from '../sets.mjs';
import { line } from '../assets/effects.mjs';
import { flowerPot } from '../assets/night-gate.mjs';

// ======================= BEDROOM =======================
// Vân's bedroom (bed on the right, door on the left).
export const VBED = { x: 840, y: 520 };
export const vanRoom = (set, o = {}) => {
  const oy = set.oy;
  rect(0, oy, W, H, '#fde9ef');
  rect(0, oy + 560, W, 160, '#e9c7a5');
  rect(0, oy + 548, W, 12, '#d8b28e');
  // Door
  rect(80, oy + 250, 170, 300, '#c98b5a', { ink: true });
  circle(225, oy + 400, 8, '#f2c94c', { ink: true });
  // Window with curtains
  rect(420, oy + 90, 260, 190, o.dark ? '#3a4470' : '#bfe3ff', { r: 6, ink: true });
  poly([[410, oy + 80], [480, oy + 80], [450, oy + 290], [410, oy + 290]], '#f7b9c9', { ink: true });
  poly([[620, oy + 80], [690, oy + 80], [690, oy + 290], [650, oy + 290]], '#f7b9c9', { ink: true });
  // Vanity
  rect(330, oy + 380, 150, 170, '#f6e7c8', { r: 6, ink: true });
  ellipse(405, oy + 330, 50, 60, '#dff3ff', { ink: true });
  // Bed: Vân sits in it (feet at VBED.y); the duvet covers her legs.
  bed(700, 1120, oy + 496, VBED.y + 5, { duvetWhen: o.blanketWhen, lump: o.lump, lumpX: 900, nightstand: true });
};

// ======================= LIVING ROOM =======================
// Pink wall, wooden sofa with lilac cushions.
export const living = (S) => homeSet(S, { wall: '#fde9ef', floor: '#e9c7a5', sofa: '#c9a0d8' });

// ======================= FRONT =======================
// Her lane: a sky, tangled wires, a pole and a bin on the left, then her house (pink walls, red roof) behind a
// low wall with a black slatted gate and two flower pots. time: 'day' | 'night' | 'rain'.
// G is the gate opening (210 wide); the house and wall follow it, the lane stays put.
// Returns gate(w, when) to draw both leaves w wide, and half, the width when shut.
const NIGHT = {
  sky: ['#14172e', '#34375a'], block: '#262a48', blockLine: '#14172e', lit: '#8a7a4a', dark: '#1b1f38', wire: '#0c0e1c', pole: '#3a3a48',
  house: '#5a5570', roof: '#4a3a48', pane: '#2a2d48', wall: '#6b6878', stain: '#5c5a6a', brick: '#7c7988',
  yard: '#6a6884', door: '#3a2a2a', road: '#4a4a58', curb: '#32323e', puddle: '#3f3f4c', post: '#7c7888', cap: '#8c8898',
  rail: '#16181d', slat: '#24272e', bin: '#4a6a5a', lid: '#3f5a4c',
};
const DAY = {
  sky: ['#8fd0f5', '#e8f6ff'], block: '#f2c49a', blockLine: INK, lit: '#ffffff', dark: '#cfe9f7', wire: '#2b2b33', pole: '#6a6a78',
  house: '#fde9ef', roof: '#e0705a', pane: '#bfe3ff', wall: '#e8e2d6', stain: '#d9d1c3', brick: '#cbc2b2',
  yard: '#f2e6d0', door: '#c98b5a', road: '#8f97a3', curb: '#b8bcc6', puddle: '#86909c', post: '#d8d2c6', cap: '#eee8dc',
  rail: '#26262b', slat: '#3c3c44', bin: '#5a9a6a', lid: '#4a8a5a',
};
const RAIN = Object.fromEntries(Object.entries(DAY).map(([k, v]) => [k, k === 'sky' ? ['#6a7488', '#a8b0c0'] : v === INK ? v : mix(v, '#6a7488', 0.3)]));
const LOOK = { night: NIGHT, day: DAY, rain: RAIN };
export const GATE = { x0: 800, x1: 1010 };
export const front = (S, G = GATE, { time = 'night', bin = true } = {}) => {
  const oy = S.oy, P = LOOK[time], X = G.x0 - GATE.x0;
  for (let i = 0; i < 12; i++) rect(-40, oy - 40 + i * 54, W + 80, 55, mix(P.sky[0], P.sky[1], i / 11));
  for (const [x, w, hh] of [[-40, 210, 300], [190, 190, 240]]) { rect(x, oy + 570 - hh, w, hh, P.block, { ink: true, stroke: P.blockLine, lw: 2 }); for (let r = 0; r < 3; r++) rect(x + 40 + (r % 2) * 70, oy + 600 - hh + r * 70, 34, 34, r === 1 ? P.lit : P.dark); }
  for (const s of [0, 14, 30]) for (let i = 0; i < 12; i++) line(i * 56, oy + 96 + s + Math.sin((i / 12) * Math.PI) * 34, (i + 1) * 56, oy + 96 + s + Math.sin(((i + 1) / 12) * Math.PI) * 34, 2.5, P.wire);
  rect(420, oy + 60, 14, 510, P.pole, { ink: true }); rect(396, oy + 90, 62, 12, P.pole, { ink: true });
  // House behind, then the wall
  rect(X + 650, oy + 70, 680, 400, P.house, { ink: true }); poly([[X + 610, oy + 80], [X + 980, oy - 60], [X + 1360, oy + 80]], P.roof, { ink: true });
  rect(X + 1090, oy + 150, 110, 100, P.pane, { ink: true }); rect(X + 690, oy + 150, 90, 100, P.pane, { ink: true });
  rect(X + 560, oy + 300, 250, 290, P.wall, { ink: true }); rect(X + 1010, oy + 300, 320, 290, P.wall, { ink: true });
  for (const [x, y, a, b] of [[600, 380, 40, 60], [740, 520, 34, 40], [1080, 360, 60, 50], [1210, 520, 50, 36]]) ellipse(X + x, oy + y, a, b, P.stain, {});
  for (const [x, y] of [[640, 470], [1140, 470], [1250, 400]]) { rect(X + x, oy + y, 36, 14, P.brick, { r: 2 }); rect(X + x + 20, oy + y + 18, 36, 14, P.brick, { r: 2 }); }
  // Inside the gate
  rect(G.x0, oy + 300, G.x1 - G.x0, 290, P.yard); rect(G.x0 + 60, oy + 350, 90, 220, P.door, { ink: true });
  rect(-40, oy + 586, W + 80, 180, P.road); rect(-40, oy + 580, W + 80, 10, P.curb);
  for (const [x, w] of [[180, 120], [560, 180], [1020, 150]]) ellipse(x, oy + 665, w / 2, 9, P.puddle);
  // Gate posts and leaves. open / ajar / closed
  for (const x of [G.x0 - 26, G.x1 - 4]) { rect(x, oy + 260, 30, 330, P.post, { ink: true }); rect(x - 5, oy + 250, 40, 16, P.cap, { r: 3, ink: true }); }
  const leaf = (x, w, when) => { rect(x, oy + 320, w, 12, P.rail, { ink: true, depth: 596, when }); rect(x, oy + 560, w, 12, P.rail, { ink: true, depth: 596, when }); rect(x, oy + 440, w, 8, P.rail, { ink: true, depth: 596, when }); const n = Math.max(2, Math.round(w / 18)); for (let i = 0; i <= n; i++) rect(x + (i * (w - 8)) / n, oy + 310, 8, 270, P.slat, { r: 4, ink: true, stroke: INK, lw: 1.6, depth: 596.5, when }); };
  const half = (G.x1 - G.x0 - 26) / 2 + 11, gate = (w, when) => { leaf(G.x0 + 4, w, when); leaf(G.x1 - 4 - w, w, when); };
  for (const x of [744, 1062]) flowerPot(X + x, oy + 606);
  // Bin
  if (bin) { poly([[470, oy + 530], [540, oy + 530], [532, oy + 610], [478, oy + 610]], P.bin, { ink: true }); rect(464, oy + 518, 82, 14, P.lid, { r: 4, ink: true }); }
  return { gate, half };
};

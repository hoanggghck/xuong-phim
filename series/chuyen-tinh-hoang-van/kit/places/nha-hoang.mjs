// Hoàng's family home: every room and the front of the house, drawn the same way in every episode.
// Rooms: front (the alley and gate), living (sofa, front door), sofaCorner (close shot of the sofa),
// dining (long table, kitchen doorway), kitchen, balcony, bedroom (desk), bedroomSick (bed), mirrorRoom.
import { W, H, r2, rect, poly, circle, ellipse, text, cloud } from '../stage.mjs';
import { INK, tree, pottedPlant, bar, heart, sparkle, cycle, codeLines, clockFace, rnd, mix } from '../props.mjs';
import { SHIRTS } from '../cast.mjs';
import { T } from '../timeline.mjs';
import { bed, woodSofa } from '../sets.mjs';
import { sky } from '../assets/saigon.mjs';
import { line } from '../assets/effects.mjs';

// Wall, floor and skirting colours, so a room looks the same wherever it is drawn.
export const LIVING = { wall: '#f4ecdc', floor: '#dcc3a0', skirt: '#cbb08a', cushion: '#e0a05a' };
export const ROOM = { wall: '#e7edf6', floor: '#b8c4d6', skirt: '#a3b1c6' }; // Hoàng's own room

// ======================= FRONT =======================
// Hoàng's house in the alley: a narrow three-storey townhouse (white top floor with an arched balcony, grey siding,
// black railings, a climbing vine), a grey stone-tiled ground wall with a dark slatted double gate under a small
// tiled canopy with a bagua mirror, the neighbours' white houses on both sides, and a tangle of power lines overhead.
export const DOORX = 700;
export const front = (S) => {
  const oy = S.oy, G = oy + 616, rail = '#2b2d33';
  sky(S, '#4f86d8', '#cfe4f7', 616);
  cloud(1130, oy + 90, 1.0, '#ffffff'); cloud(880, oy + 40, 0.7, '#ffffff');
  // Right neighbour: lower white house with an arched canopy, dark base, the alley sign
  rect(1000, oy + 250, 340, 370, '#eef0f2', { ink: true });
  poly([...Array.from({ length: 11 }, (_, i) => { const a = Math.PI * (i / 10); return [1120 - Math.cos(a) * 90, oy + 190 - Math.sin(a) * 50]; })], '#dfe4ea', { ink: true });
  for (let i = 0; i < 5; i++) bar(1050 + i * 34, oy + 190, 46, 3, 20 - i * 10, '#9aa3b0');
  rect(1040, oy + 300, 90, 110, '#cfe0ee', { ink: true }); rect(1180, oy + 300, 90, 110, '#cfe0ee', { ink: true });
  rect(1000, oy + 556, 340, 64, '#3a3d44', { ink: true });
  rect(1146, oy + 420, 6, 196, '#5a6070', { ink: true }); rect(1118, oy + 404, 62, 30, '#2a5aa8', { r: 4, ink: true }); text(1149, oy + 420, 'HẺM', 15, '#ffffff');
  // Left neighbour: tall white wall, a barred window under a small roof, a white grille gate
  rect(-60, oy - 60, 450, 680, '#f2f2ee', { ink: true });
  rect(10, oy + 286, 330, 14, '#8a6a5a', { ink: true });
  rect(20, oy + 300, 310, 90, '#6a5a4e', { ink: true }); for (let i = 0; i < 16; i++) rect(30 + i * 19, oy + 304, 4, 82, '#a8785a');
  rect(-20, oy + 404, 220, 212, '#f6f3ea', { ink: true }); for (let i = 0; i < 12; i++) rect(-10 + i * 18, oy + 414, 6, 190, '#d8d2c4');
  rect(-20, oy + 404, 220, 10, '#d8d2c4'); rect(-20, oy + 560, 220, 10, '#d8d2c4');
  rect(232, oy + 440, 44, 30, '#2a5aa8', { r: 3, ink: true }); text(254, oy + 456, '3A', 15, '#ffffff');
  // Main house, top floor: white with an arched balcony and a column
  rect(440, oy - 60, 470, 210, '#f4f5f6', { ink: true });
  poly([...Array.from({ length: 13 }, (_, i) => { const a = Math.PI * (i / 12); return [640 - Math.cos(a) * 150, oy + 30 - Math.sin(a) * 70]; }), [790, oy + 46], [490, oy + 46]], '#e4e6ea', { ink: true });
  rect(520, oy - 10, 240, 50, '#c9ccd2'); rect(600, oy - 20, 30, 150, '#ffffff', { r: 6, ink: true });
  rect(440, oy + 126, 470, 14, '#dfe2e6', { ink: true });
  for (const [x0, x1, y] of [[440, 760, oy + 86]]) { rect(x0, y, x1 - x0, 6, rail); rect(x0, y + 36, x1 - x0, 5, rail); for (let x = x0 + 6; x < x1; x += 14) rect(x, y, 3, 40, rail); }
  for (let k = 0; k < 4; k++) circle(700 + k * 16, oy + 80 - (k % 2) * 6, 7, ['#e0503a', '#ffffff', '#5aa64a', '#e0503a'][k], { ink: true, stroke: INK, lw: 1 });
  // Middle floor: grey siding, a window, a balcony on the right
  rect(420, oy + 140, 500, 210, '#b9bcc4', { ink: true });
  for (let i = 0; i < 16; i++) rect(420, oy + 152 + i * 12, 500, 2, '#a6aab2');
  rect(800, oy + 190, 70, 96, '#e9eef4', { ink: true }); rect(833, oy + 190, 4, 96, '#ffffff');
  rect(700, oy + 290, 220, 6, rail); rect(700, oy + 330, 220, 6, rail); for (let x = 706; x < 920; x += 14) rect(x, oy + 290, 3, 44, rail);
  // Climbing vine down the right edge
  for (let i = 0; i < 26; i++) circle(924 + Math.sin(i * 1.3) * 12, oy - 10 + i * 15, 11 + (i % 3) * 3, i % 2 ? '#3f7a3a' : '#5a9a4a', { ink: true, stroke: '#2a4a2a', lw: 1 });
  // Ground floor: grey stone tiles
  rect(380, oy + 340, 630, 280, '#9ea3a8', { ink: true });
  for (let r = 0; r < 14; r++) for (let c = 0; c < 22; c++) { const x = 384 + c * 30 + (r % 2) * 15, y = oy + 344 + r * 20; if (x < 1004) rect(x, y, Math.min(27, 1004 - x), 17, ['#a9adb2', '#8f949a', '#b4b8bc', '#979ca2'][(r * 7 + c * 3) % 4], { r: 2 }); }
  // A small window
  rect(410, oy + 430, 100, 60, '#4a6a7a', { ink: true }); rect(458, oy + 430, 4, 60, '#e0e2e4');
  // Pillars with cream caps
  for (const px of [DOORX - 168, DOORX + 140]) { rect(px, oy + 380, 28, 240, '#c2c6ca', { ink: true }); rect(px - 4, oy + 372, 36, 12, '#f2e8cc', { ink: true }); }
  // The gate, opened inward: courtyard behind, two slatted leaves
  rect(DOORX - 140, oy + 400, 280, 216, '#d9c7a4');
  rect(DOORX - 140, oy + 400, 280, 120, '#efe0c4'); pottedPlant(DOORX + 70, oy + 520, 0.7);
  rect(DOORX - 140, oy + 520, 280, 96, '#c4b08c'); for (let i = 0; i < 5; i++) rect(DOORX - 140 + i * 60, oy + 520, 2, 96, '#b09c78');
  for (const k of [-1, 1]) {
    const x0 = DOORX + k * 140, x1 = DOORX + k * 104;
    poly([[x0, oy + 396], [x1, oy + 408], [x1, oy + 606], [x0, oy + 620]], '#2b2622', { ink: true });
    for (let i = 1; i < 4; i++) { const u = i / 4; rect(x0 + (x1 - x0) * u - 2, oy + 404, 4, 206, '#4a3f38'); }
  }
  // Tiled canopy over the gate, turquoise awning behind it, the bagua mirror
  poly([[560, oy + 330], [900, oy + 330], [910, oy + 346], [550, oy + 346]], '#3fb8c8', { ink: true });
  for (let i = 0; i < 12; i++) rect(560 + i * 29, oy + 332, 3, 12, '#2a90a0');
  poly([[DOORX - 200, oy + 398], [DOORX + 200, oy + 398], [DOORX + 160, oy + 350], [DOORX - 160, oy + 350]], '#3d4148', { ink: true });
  for (let i = 0; i < 13; i++) bar(DOORX - 176 + i * 29, oy + 396, 44, 7, 0, i % 3 ? '#4a4f58' : '#3a9aa0', { opacity: 0.9 });
  rect(DOORX - 204, oy + 394, 408, 8, '#2b2d33');
  poly(Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2 + Math.PI / 8; return [DOORX + Math.cos(a) * 16, oy + 418 + Math.sin(a) * 16]; }), '#b8863a', { ink: true });
  circle(DOORX, oy + 418, 8, '#dfe9ee', { ink: true, stroke: INK, lw: 1 });
  // House number and the little shrine on the right pillar
  rect(DOORX + 132, oy + 430, 44, 34, '#2a4aa8', { r: 3, ink: true }); text(DOORX + 154, oy + 448, '3', 22, '#ffffff');
  rect(DOORX + 136, oy + 488, 36, 22, '#c0402a', { r: 2, ink: true }); for (const q of [-6, 0, 6]) rect(DOORX + 153 + q, oy + 470, 2, 20, '#8a5a3a');
  // Bucket and a box by the wall
  rect(520, oy + 568, 34, 46, '#f4f4f0', { r: 4, ink: true }); rect(518, oy + 566, 38, 8, '#3a7ad0', { r: 3, ink: true });
  rect(424, oy + 582, 56, 34, '#c8a070', { ink: true }); rect(424, oy + 582, 56, 8, '#d9b488');
  // Alley floor
  rect(-60, G, W + 120, 150, '#8e939a'); for (let i = 0; i < 9; i++) ellipse(80 + rnd(i) * 1100, G + 30 + rnd(i + 4) * 70, 60 + rnd(i + 2) * 50, 8, '#7f848b', { opacity: 0.6 });
  rect(-60, G - 4, W + 120, 6, '#6f747b');
  // Power lines sagging across the sky
  for (let w = 0; w < 9; w++) {
    const y0 = -40 + w * 22, y1 = 120 + w * 26, sag = 60 + w * 8;
    const pts = Array.from({ length: 9 }, (_, i) => { const u = i / 8; return [380 + u * 960, oy + y0 + (y1 - y0) * u + Math.sin(u * Math.PI) * sag]; });
    for (let i = 0; i < 8; i++) line(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w % 3 ? 3 : 5, '#1f2126', { depth: 50 });
  }
  // Leaves of a tree at the left edge
  for (let i = 0; i < 10; i++) { const x = rnd(i + 30) * 160 - 20, y = oy + 20 + rnd(i + 31) * 360, a = rnd(i + 32) * 2 - 1; poly([[x, y], [x + 60 * Math.cos(a), y + 26 + 60 * Math.sin(a)], [x + 110 * Math.cos(a), y + 10 + 110 * Math.sin(a)], [x + 50 * Math.cos(a), y - 8 + 50 * Math.sin(a)]], i % 2 ? '#3f7a3a' : '#5a9a4a', { ink: true, stroke: '#2a4a2a', lw: 1.2, depth: 60 }); }
};

// The same house seen from far off, for a street that scrolls past: (x, gy) is the bottom-left corner on the
// pavement, 300 wide. White top floor with an arched balcony, grey siding, the stone ground floor with the
// dark slatted gate under the turquoise canopy, the vine down the right edge. label: a plate on the top floor.
export const facade = (x, gy, { label } = {}) => {
  const rail = '#2b2d33';
  rect(x, gy - 340, 300, 110, '#f4f5f6', { ink: true });
  poly([...Array.from({ length: 13 }, (_, i) => { const a = Math.PI * (i / 12); return [x + 128 - Math.cos(a) * 90, gy - 290 - Math.sin(a) * 40]; }), [x + 218, gy - 280], [x + 38, gy - 280]], '#e4e6ea', { ink: true });
  rect(x, gy - 262, 200, 4, rail); rect(x, gy - 240, 200, 4, rail); for (let k = x + 4; k < x + 200; k += 9) rect(k, gy - 262, 2, 24, rail);
  rect(x - 8, gy - 236, 316, 104, '#b9bcc4', { ink: true });
  for (let i = 0; i < 8; i++) rect(x - 8, gy - 228 + i * 12, 316, 2, '#a6aab2');
  rect(x + 230, gy - 214, 44, 60, '#e9eef4', { ink: true }); rect(x + 250, gy - 214, 3, 60, '#ffffff');
  rect(x - 16, gy - 132, 332, 132, '#9ea3a8', { ink: true });
  for (let r = 0; r < 6; r++) for (let c = 0; c < 11; c++) { const bx = x - 12 + c * 30 + (r % 2) * 15, by = gy - 128 + r * 20; if (bx < x + 312) rect(bx, by, Math.min(27, x + 312 - bx), 17, ['#a9adb2', '#8f949a', '#b4b8bc', '#979ca2'][(r * 7 + c * 3) % 4], { r: 2 }); }
  poly([[x + 40, gy - 150], [x + 260, gy - 150], [x + 268, gy - 138], [x + 32, gy - 138]], '#3fb8c8', { ink: true });
  rect(x + 70, gy - 118, 160, 118, '#2b2622', { ink: true });
  for (let i = 1; i < 8; i++) rect(x + 70 + i * 20 - 2, gy - 114, 4, 112, '#4a3f38');
  rect(x + 238, gy - 100, 24, 20, '#2a4aa8', { r: 3, ink: true }); text(x + 250, gy - 90, '3', 14, '#ffffff');
  for (let i = 0; i < 18; i++) circle(x + 306 + Math.sin(i * 1.3) * 8, gy - 330 + i * 18, 8 + (i % 3) * 2, i % 2 ? '#3f7a3a' : '#5a9a4a', { ink: true, stroke: '#2a4a2a', lw: 1 });
  if (label) { rect(x + 14, gy - 214, 196, 40, '#4a7bd0', { r: 8, ink: true }); text(x + 112, gy - 194, label, 26, '#ffffff'); }
};

// ======================= LIVING ROOM =======================
// Wide shot: heart photo, window, wooden sofa on the left, front door on the right.
// shutAt: from then on the door is shut (open before it).
export const living = (S, { shutAt = 0 } = {}) => {
  const oy = S.oy, SHUT = shutAt;
  rect(0, oy, W, H, '#f4ecdc'); rect(0, oy + 560, W, 160, '#dcc3a0'); rect(0, oy + 548, W, 12, '#cbb08a');
  for (let i = 0; i < 9; i++) rect(i * 150 - 30, oy + 560, 2, 160, '#cfb48e');
  rect(150, oy + 120, 180, 130, '#ffffff', { r: 4, ink: true }); heart(240, oy + 186, 28, '#f2a0b8');
  rect(480, oy + 100, 230, 170, '#cfe9f7', { r: 6, ink: true }); cloud(560, oy + 170, 0.7, '#ffffff'); rect(592, oy + 100, 8, 170, '#ffffff');
  woodSofa(60, 500, oy + 436, oy + 560, '#e0a05a', 566);
  // Front door: open on the bright lane, then shut
  rect(930, oy + 150, 220, 410, '#8a5a36', { ink: true }); rect(948, oy + 168, 184, 392, '#dff2ff'); rect(948, oy + 470, 184, 90, '#c9bfae'); tree(1060, oy + 480, 0.9, '#79bf6a');
  const open = [[0, SHUT]], shut = [[SHUT, 9999]];
  poly([[1132, oy + 168], [1220, oy + 130], [1220, oy + 600], [1132, oy + 560]], '#b9814e', { ink: true, when: open });
  rect(948, oy + 168, 184, 392, '#b9814e', { ink: true, depth: 561, when: shut }); rect(968, oy + 192, 144, 150, '#a8713f', { r: 4, ink: true, depth: 561, when: shut }); rect(968, oy + 370, 144, 160, '#a8713f', { r: 4, ink: true, depth: 561, when: shut }); circle(964, oy + 372, 7, '#f2c94c', { ink: true, depth: 561.5, when: shut });
};
// Close shot of the same sofa with the window behind (phone chats); the sitter's feet are at y 536.
// behind(): drawn over the wall, under the sofa (rays, a glow).
export const sofaCorner = (S, { behind, depth = 540 } = {}) => {
  const oy = S.oy;
  rect(-40, oy - 40, W + 80, H + 80, LIVING.wall); rect(-40, oy + 610, W + 80, 150, LIVING.floor); rect(-40, oy + 598, W + 80, 12, LIVING.skirt);
  rect(90, oy + 80, 200, 150, '#cfe9f7', { r: 6, ink: true }); cloud(160, oy + 140, 0.6, '#ffffff'); rect(186, oy + 80, 8, 150, '#ffffff');
  rect(800, oy + 90, 160, 120, '#ffffff', { r: 4, ink: true }); heart(880, oy + 150, 24, '#f2a0b8');
  if (behind) behind();
  woodSofa(60, 620, oy + 480, oy + 610, LIVING.cushion, depth);
};

// ======================= DINING ROOM =======================
// Warm wall, a window, the family photo and the clock, a doorway to the kitchen on the right.
// dusk: the window at sunset instead of the afternoon. steam: [t0, t1] while the pot on the stove steams.
export const KITCHEN = 1130;
export const diningRoom = (S, { dusk = false, steam } = {}) => {
  const oy = S.oy;
  rect(-40, oy - 40, W + 80, H + 80, '#f6e3c4');
  rect(-40, oy + 330, W + 80, 270, '#e8c99a'); rect(-40, oy + 322, W + 80, 12, '#c9a06a', { ink: true });
  // Afternoon window and its light on the wall
  rect(110, oy + 80, 260, 200, '#ffffff', { r: 6, ink: true }); rect(122, oy + 92, 236, 176, dusk ? '#f7b98a' : '#ffd9a0');
  if (dusk) circle(240, oy + 230, 34, '#ffe08a'); else circle(300, oy + 150, 30, '#fff4c2');
  rect(237, oy + 92, 6, 176, '#ffffff');
  if (!dusk) poly([[370, oy + 100], [370, oy + 270], [640, oy + 600], [900, oy + 600]], '#fff1c0', { opacity: 0.35 });
  // Family photo and clock
  rect(470, oy + 90, 190, 140, '#a8743e', { r: 6, ink: true }); rect(484, oy + 104, 162, 112, '#fdf3e0');
  for (const [x, r] of [[520, 20], [565, 22], [610, 18]]) { circle(x, oy + 150, r, '#f2c9a0', { ink: true }); rect(x - r, oy + 168, 2 * r, 40, ['#6b8fb5', '#6fb5a0', '#d9413a'][(x / 45) % 3 | 0], { r: 8 }); }
  clockFace(780, oy + 150, 48, 4, 30, { face: '#fffdf5' });
  // Kitchen doorway on the right, the pot of bò kho steaming
  rect(KITCHEN - 110, oy + 70, 240, 530, '#7a4f2a', { ink: true }); rect(KITCHEN - 96, oy + 84, 212, 516, '#fdf0dc');
  rect(KITCHEN - 96, oy + 380, 212, 30, '#e0a877', { ink: true }); rect(KITCHEN - 70, oy + 370, 140, 14, '#3a3f4a', { r: 5, ink: true });
  poly([[KITCHEN - 46, oy + 370], [KITCHEN + 46, oy + 370], [KITCHEN + 40, oy + 320], [KITCHEN - 40, oy + 320]], '#c0504a', { ink: true });
  rect(KITCHEN - 50, oy + 312, 100, 12, '#a8402a', { r: 5, ink: true });
  if (steam) for (let k = 0; k < 3; k++) for (let n = 0; n < 4; n++) circle(KITCHEN + Math.sin(n * 1.7 + k) * 12, oy + 290 - n * 36 - k * 10, 10 + n * 4, '#ffffff', { opacity: r2(0.6 - n * 0.12), when: cycle(steam[0], steam[1], 0.14, 3, k) });
  pottedPlant(60, oy + 600, 1.1);
  rect(-40, oy + 600, W + 80, 160, '#c98f5e'); for (let i = 0; i < 12; i++) rect(i * 120 - 40, oy + 600, 3, 160, '#b07a48');
};
// The long family table in front (depth 700), hiding the legs of everyone seated behind it.
export const SEAT = { dad: 250, mom: 450, van: 790, hoang: 990, y: 548 };
export const longTable = (S) => {
  const oy = S.oy, d = { depth: 700 };
  rect(130, oy + 506, 1020, 26, '#b07a48', { r: 8, ink: true, ...d }); rect(150, oy + 532, 980, 220, '#8a5a36', { ink: true, ...d });
  for (let i = 0; i < 5; i++) rect(150, oy + 560 + i * 36, 980, 3, '#7a4a2a', d);
};
// The family meal: the room, the stew steaming between t0 and t1, the long table.
export const dining = (S, t0, t1) => { diningRoom(S, { steam: [t0, t1] }); longTable(S); };

// ======================= KITCHEN =======================

// Hoàng's kitchen: the cook stands behind a worktop. stove/sink pick what sits on it.
export const COOK = { x: 500, y: 562 };
export const PAN = { x: 800 };
export const TOP = 510;

// Frying pan seen a little from above, handle to the right; (x, y) is the middle of the rim.
export const pan = (x, y, s, d) => {
  bar(x + 104 * s, y + 4 * s, 120 * s, 16 * s, 84, '#4a3a30', { ink: true, depth: d });
  poly([[x - 112 * s, y], [x + 112 * s, y], [x + 92 * s, y + 30 * s], [x - 92 * s, y + 30 * s]], '#2f333c', { ink: true, depth: d });
  ellipse(x, y, 112 * s, 22 * s, '#4a505c', { ink: true, depth: d }); ellipse(x, y + 2 * s, 98 * s, 17 * s, '#2a2d35', { depth: d });
};
export const kitchen = (S, o = {}) => {
  const oy = S.oy;
  rect(-40, oy - 40, W + 80, H + 80, '#fdf0dc');
  // Tiles
  rect(-40, oy + 250, W + 80, 300, '#dff0ea');
  for (let i = 0; i < 24; i++) rect(i * 56 - 20, oy + 250, 2, 270, '#c3ddd4');
  for (let i = 0; i < 6; i++) rect(-40, oy + 250 + i * 50, W + 80, 2, '#c3ddd4');
  // Upper cabinets
  for (const x of [20, 150, 960, 1090]) { rect(x, oy + 30, 122, 190, '#e8b98a', { r: 6, ink: true }); rect(x + 14, oy + 46, 94, 158, '#f2cfa6', { r: 4 }); circle(x + 102, oy + 170, 5, '#8a5a36'); }
  // Window
  rect(310, oy + 56, 260, 180, '#ffffff', { r: 6, ink: true }); rect(322, oy + 68, 236, 156, o.night ? '#2e3a66' : '#bfe6fb');
  if (o.night) { circle(510, oy + 108, 18, '#fff4c2'); for (const [x, y] of [[350, 100], [400, 150], [460, 90], [372, 190]]) sparkle(x, oy + y, 5, '#fff4c2'); } else cloud(400, oy + 130, 0.7, '#ffffff');
  rect(436, oy + 68, 8, 156, '#ffffff'); rect(300, oy + 230, 280, 12, '#e8d2b4', { r: 4, ink: true });
  // Range hood, utensils on a rail
  rect(760, oy - 40, 80, 212, '#cfd6de', { ink: true }); poly([[720, oy + 170], [880, oy + 170], [930, oy + 236], [670, oy + 236]], '#b9c2cc', { ink: true }); rect(668, oy + 232, 264, 14, '#9aa5b2', { r: 4, ink: true });
  rect(990, oy + 280, 200, 7, '#8a94a3', { r: 3, ink: true });
  [[1010, '#c98b5a'], [1060, '#9aa3b0'], [1110, '#c98b5a'], [1160, '#9aa3b0']].forEach(([x, f], i) => { rect(x - 3, oy + 286, 6, 56, f, { ink: true, stroke: INK, lw: 1.4 }); if (i % 2) circle(x, oy + 350, 14, f, { ink: true }); else rect(x - 13, oy + 338, 26, 36, f, { r: 7, ink: true }); });
  // Worktop and cupboards in front
  const d = 600;
  rect(-40, oy + TOP + 24, W + 80, 260, '#e0a877', { ink: true, depth: d });
  for (let i = 0; i < 6; i++) { rect(20 + i * 212, oy + TOP + 52, 190, 170, '#efc495', { r: 8, ink: true, depth: d }); rect(90 + i * 212, oy + TOP + 70, 50, 8, '#8a5a36', { r: 4, depth: d }); }
  rect(-40, oy + TOP, W + 80, 28, '#f7f3ea', { ink: true, depth: d + 1 }); rect(-40, oy + TOP + 20, W + 80, 4, '#d9d0c0', { depth: d + 1 });
  // Spice jars
  for (const [x, f] of [[110, '#e0645a'], [156, '#8a5a3a'], [202, '#f2c94c']]) { rect(x - 17, oy + TOP - 46, 34, 48, f, { r: 6, ink: true, depth: d + 2 }); rect(x - 19, oy + TOP - 56, 38, 14, '#6b5a4a', { r: 4, ink: true, depth: d + 2 }); }
  if (o.stove) {
    rect(PAN.x - 130, oy + TOP - 10, 260, 22, '#3a3f4a', { r: 6, ink: true, depth: d + 2 });
    for (const k of [0, 1]) for (let i = 0; i < 7; i++) poly([[PAN.x - 66 + i * 20, oy + TOP - 6], [PAN.x - 58 + i * 20 + k * 3, oy + TOP - 24 - ((i + k) % 2) * 5], [PAN.x - 50 + i * 20, oy + TOP - 6]], '#4fa3f0', { depth: d + 3, when: cycle(T, T + 60, 0.12, 2, k) });
    pan(PAN.x, oy + TOP - 34, 1, d + 4);
  }
  if (o.sink) {
    rect(560, oy + TOP - 4, 330, 18, '#9aa5b2', { r: 8, ink: true, depth: d + 2 });
    poly([[780, oy + TOP - 2], [780, oy + TOP - 110], [764, oy + TOP - 128], [700, oy + TOP - 128], [690, oy + TOP - 116], [690, oy + TOP - 92], [706, oy + TOP - 92], [706, oy + TOP - 112], [760, oy + TOP - 112], [764, oy + TOP - 104], [764, oy + TOP - 2]], '#cfd6de', { ink: true, depth: d + 2 });
  }
};

// Dining corner: a table for two, an empty house around it.
export const DIN = { h: 400, v: 880, y: 560, top: 462 };

// ======================= BALCONY =======================
// Narrow balcony at night over the city, seen from the room; t0 starts the star twinkle.
export const balcony = (S, t0) => {
  const oy = S.oy;
  for (let i = 0; i < 16; i++) rect(-40, oy - 40 + i * 42, W + 80, 43, mix('#131735', '#4a4a80', i / 15));
  for (let i = 0; i < 46; i++) circle(rnd(i) * 1280, oy + 10 + rnd(i + 60) * 330, 1.4 + (i % 3) * 0.7, '#fff4c2', i % 3 ? {} : { when: cycle(t0, t0 + 60, 0.8, 2, i % 2) });
  // City
  for (let i = 0; i < 15; i++) { const hh = 110 + rnd(i + 5) * 170, x = -20 + i * 88; rect(x, oy + 540 - hh, 84, hh + 60, i % 2 ? '#262b55' : '#20244a', { ink: true, stroke: '#171a38', lw: 2 }); for (let r = 0; r < Math.floor(hh / 34); r++) for (const c of [14, 46]) if (rnd(i * 9 + r * 3 + c) > 0.45) rect(x + c, oy + 556 - hh + r * 34, 20, 16, rnd(i + r + c) > 0.5 ? '#ffe2a0' : '#8a86b0'); }
  // Narrow balcony (about 1 x 5 m) seen from the room: the rail is right behind the chair
  rect(330, oy + 596, 620, 76, '#8a7f8c', {}); rect(330, oy + 590, 620, 10, '#6b6272');
  for (let i = 1; i < 7; i++) rect(330 + i * 88, oy + 600, 2, 70, '#7a6f7e');
  rect(330, oy + 400, 620, 14, '#3a3a4c', { ink: true }); for (let i = 0; i < 14; i++) rect(340 + i * 46, oy + 414, 7, 180, '#3a3a4c', { ink: true, stroke: INK, lw: 1.4 });
  // Side walls, ceiling and the room floor frame it; he comes out from behind the left one
  for (const [x, w, ix] of [[-40, 370, 330], [950, 370, 920]]) { rect(ix, oy - 40, 30, 712, '#8f8290', { ink: true, depth: 5000 }); rect(x, oy - 40, w, 800, '#b8a8b0', { ink: true, depth: 5001 }); }
  rect(-40, oy + 668, W + 80, 92, '#a5795a', { depth: 5002 }); rect(330, oy + 664, 620, 12, '#6b5a6a', { ink: true, depth: 5003 });
  rect(330, oy - 40, 620, 60, '#a89aa4', { ink: true, depth: 5002 });
};

// ======================= BEDROOM =======================
// Hoàng's room at his desk: desk, laptop, wall clock, window (day/night flicker), stacked cups.
export const HROOM = { x: 470, y: 560 };
export const hoangRoom = (set, o = {}) => {
  const oy = set.oy;
  rect(0, oy, W, H, ROOM.wall);
  rect(0, oy + 560, W, 160, ROOM.floor);
  rect(0, oy + 548, W, 12, ROOM.skirt);
  // Window: day / night flip-book
  const wx = 840, wy = oy + 90;
  rect(wx - 8, wy - 8, 316, 236, '#ffffff', { r: 8, ink: true });
  if (o.flicker) {
    const [a, b] = o.flicker;
    const day = cycle(a, b, 0.45, 2, 0), night = cycle(a, b, 0.45, 2, 1);
    rect(wx, wy, 300, 220, '#9ed6f5', { when: [[0, a], ...day, [b, 9999]] });
    circle(wx + 220, wy + 60, 32, '#ffd35a', { ink: true, when: [[0, a], ...day, [b, 9999]] });
    rect(wx, wy, 300, 220, '#25305a', { when: night });
    circle(wx + 80, wy + 60, 24, '#fff4c2', { when: night });
    for (let i = 0; i < 6; i++) sparkle(wx + 140 + i * 26, wy + 40 + (i % 3) * 30, 5, '#fff4c2', { when: night });
  } else rect(wx, wy, 300, 220, '#9ed6f5');
  rect(wx + 146, wy, 8, 220, '#ffffff');
  // Wall clock: hands spin while the flicker runs
  const cx = 470, cy = oy + 140;
  circle(cx, cy, 58, '#ffffff', { ink: true });
  for (let i = 0; i < 12; i++) bar(cx + Math.sin((i * Math.PI) / 6) * 48, cy - Math.cos((i * Math.PI) / 6) * 48, 6, 3, i * 30, '#3a3a3a');
  if (o.flicker) {
    const [a, b] = o.flicker;
    for (let k = 0; k < 8; k++) {
      const w = cycle(a, b, 0.06, 8, k);
      bar(cx, cy, 42, 4, k * 45, '#e0645a', { when: w });
      bar(cx, cy, 26, 6, k * 6, '#3a3a3a', { when: w });
    }
    bar(cx, cy, 42, 4, 0, '#e0645a', { when: [[0, a], [b, 9999]] });
    bar(cx, cy, 26, 6, 300, '#3a3a3a', { when: [[0, a], [b, 9999]] });
  } else { bar(cx, cy, 42, 4, 0, '#3a3a3a'); bar(cx, cy, 26, 6, 300, '#3a3a3a'); }
  circle(cx, cy, 5, '#e0645a');
  // Poster
  rect(120, oy + 110, 160, 200, '#ffffff', { r: 4, ink: true });
  text(200, oy + 180, 'DEADLINE', 22, '#d9413a');
  text(200, oy + 215, 'IS COMING', 18, '#4a5668');
  // Desk in front of Hoàng (seated, feet at HROOM.y)
  const d = HROOM.y + 10;
  rect(560, oy + 452, 520, 20, '#c9a77c', { ink: true, depth: d });
  rect(580, oy + 472, 16, 90, '#8e6b45', { depth: d });
  rect(1044, oy + 472, 16, 90, '#8e6b45', { depth: d });
  // Laptop open on the desk, screen facing the viewer a little
  poly([[600, oy + 452], [760, oy + 452], [752, oy + 444], [608, oy + 444]], '#9aa3b0', { ink: true, depth: d + 1 });
  rect(612, oy + 340, 140, 104, '#2a2f3a', { r: 6, ink: true, depth: d + 1 });
  codeLines(619, oy + 347, 126, 90, { depth: d + 2 });
  // Cups that pile up over time
  const cupsAt = o.cups ?? [];
  const spots = [[830, 0], [868, 0], [906, 0], [849, 1], [887, 1], [868, 2]];
  spots.forEach(([x, row], i) => {
    const t = cupsAt[i] ?? 0;
    const y = oy + 452 - 36 * (row + 1);
    rect(x - 15, y, 30, 36, '#ffffff', { r: 4, ink: true, depth: d + 3, when: [[t, 9999]] });
    rect(x - 15, y + 6, 30, 8, '#8a5a3a', { depth: d + 3, when: [[t, 9999]] });
  });
  // Chair back behind Hoàng
  rect(HROOM.x - 70, oy + 400, 20, 160, '#56637a', { r: 6, ink: true });
};

// Hoàng's room from the bed side (he is ill): a bed against the right wall, a nightstand with water and pills, a clock.
export const HB = { x: 840, y: 520, s: 1.45 };
export const bedroomSick = (S, o = {}) => {
  const oy = S.oy;
  rect(0, oy, W, H, ROOM.wall);
  rect(0, oy + 560, W, 160, ROOM.floor); rect(0, oy + 548, W, 12, ROOM.skirt);
  // Window with blue curtains
  rect(120, oy + 100, 260, 200, '#bfe3ff', { r: 6, ink: true }); rect(246, oy + 100, 8, 200, '#ffffff');
  poly([[110, oy + 90], [180, oy + 90], [150, oy + 310], [110, oy + 310]], '#8fb3e0', { ink: true });
  poly([[320, oy + 90], [390, oy + 90], [390, oy + 310], [350, oy + 310]], '#8fb3e0', { ink: true });
  // Wall clock: face only, hands drawn per scene
  circle(540, oy + 150, 46, '#ffffff', { ink: true });
  for (let i = 0; i < 12; i++) bar(540 + Math.sin((i * Math.PI) / 6) * 38, oy + 150 - Math.cos((i * Math.PI) / 6) * 38, 5, 2.5, i * 30, '#3a3a3a');
  // A small desk with a closed laptop on the left
  rect(60, oy + 420, 300, 18, '#c9a77c', { ink: true }); rect(80, oy + 438, 14, 112, '#8e6b45'); rect(326, oy + 438, 14, 112, '#8e6b45');
  rect(140, oy + 408, 130, 12, '#9aa3b0', { r: 3, ink: true });
  bed(700, 1120, oy + 496, HB.y + 5, { nightstand: true, duvetColor: '#9fc3e8', wood: '#a8774e' });
  // Water and pills on the nightstand
  const nx = 1172, ny = oy + 472;
  rect(nx + 4, ny - 40, 24, 40, '#dff3ff', { r: 3, ink: true, opacity: 0.9 }); rect(nx + 6, ny - 26, 20, 24, '#8fd0f0', { opacity: 0.6 });
  rect(nx + 54, ny - 8, 30, 8, '#e8edf3', { r: 2, ink: true }); for (let i = 0; i < 3; i++) circle(nx + 60 + i * 9, ny - 4, 2.5, '#f2a0a8');
};

// Hoàng's room by the wardrobe: a clothes rack and a tall mirror.
export const MIRROR = { x: 820, me: 560 };
export const mirrorRoom = (set) => {
  const oy = set.oy;
  rect(0, oy, W, H, ROOM.wall);
  rect(0, oy + 600, W, 120, ROOM.floor);
  rect(0, oy + 588, W, 12, ROOM.skirt);
  // Clothes rack
  rect(120, oy + 230, 260, 8, '#8a6a4a', { ink: true });
  rect(124, oy + 230, 8, 370, '#8a6a4a');
  rect(368, oy + 230, 8, 370, '#8a6a4a');
  Object.values(SHIRTS).forEach((c, i) => poly([[160 + i * 70, oy + 245], [210 + i * 70, oy + 245], [222 + i * 70, oy + 360], [148 + i * 70, oy + 360]], c, { ink: true }));
  // Mirror (reflection copies stand inside it, in front of the glass)
  rect(MIRROR.x - 10, oy + 150, 340, 460, '#b07a44', { r: 14, ink: true });
  rect(MIRROR.x + 6, oy + 166, 308, 428, '#dcebf5', { r: 8 });
  poly([[MIRROR.x + 30, oy + 200], [MIRROR.x + 60, oy + 200], [MIRROR.x + 20, oy + 260]], '#ffffff', { opacity: 0.7 });
};


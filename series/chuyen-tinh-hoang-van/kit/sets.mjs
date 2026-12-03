// Locations and furniture shared by the episodes.
import { W, H, rect, poly, circle, ellipse, text } from './stage.mjs';
import {
  INK, tint, tree, pottedPlant, bar, heart, sparkle, cycle, codeLines,
} from './props.mjs';
import { SHIRTS } from './cast.mjs';

// ======================= SET BUILDERS =======================
// Café: wall, plants, a big window; tables are depth props.
export const cafeRoom = (set, o = {}) => {
  const oy = set.oy;
  rect(0, oy, W, H, '#fbf1e1');
  rect(0, oy + 470, W, 250, '#e8cfa9');
  rect(0, oy + 456, W, 14, '#d9b98d');
  for (let i = 0; i < 6; i++) rect(0, oy + 520 + i * 36, W, 2, '#dcc196');
  // Window with greenery outside
  rect(380, oy + 70, 520, 250, '#cdebd9', { r: 10, ink: true });
  for (const [x, s] of [[440, 0.9], [560, 1.2], [700, 1.0], [830, 1.1]]) tree(x, oy + 320, s, '#7cc47a');
  rect(636, oy + 70, 8, 250, '#ffffff');
  rect(370, oy + 316, 540, 14, '#ffffff', { r: 4 });
  // Hanging lamps
  for (const lx of [220, 1060]) {
    rect(lx - 1.5, oy, 3, 120, '#6b5a4a');
    poly([[lx - 34, oy + 150], [lx + 34, oy + 150], [lx + 20, oy + 118], [lx - 20, oy + 118]], '#f6c46a', { ink: true });
  }
  // Shelf with cups and potted plants
  rect(60, oy + 230, 220, 12, '#b48a5e', { ink: true });
  for (let i = 0; i < 4; i++) rect(78 + i * 50, oy + 198, 30, 32, ['#f7b9c9', '#ffffff', '#a8d8c8', '#f6d58a'][i], { r: 4, ink: true });
  pottedPlant(1190, oy + 520, 1.1);
  pottedPlant(100, oy + 520, 1.0);
  rect(520, oy + 22, 240, 46, '#3c4a3e', { r: 10, ink: true });
  text(640, oy + 46, '1989 CAFÉ', 26, '#f6e7c8');
  if (o.menu) {
    rect(960, oy + 150, 180, 120, '#3c4a3e', { r: 6, ink: true });
    text(1050, oy + 185, 'MENU', 22, '#ffffff');
    text(1050, oy + 215, 'bạc xỉu · trà đào', 14, '#e6e6e1');
    text(1050, oy + 240, 'cà phê muối', 14, '#e6e6e1');
  }
};
/// Round café table, side view seen a little from above: wooden top with an edge band and a sheen,
// a turned pedestal and a cast-iron tripod foot. Optional cups with saucers.
export const cafeTable = (x, fy, s, depth, o = {}) => {
  const d = { depth, when: o.when };
  const top = fy - 124 * s;
  // Pedestal and foot
  poly([[x - 70 * s, fy], [x - 58 * s, fy - 10 * s], [x - 12 * s, fy - 18 * s], [x + 12 * s, fy - 18 * s], [x + 58 * s, fy - 10 * s], [x + 70 * s, fy], [x + 56 * s, fy + 2 * s], [x - 56 * s, fy + 2 * s]], '#3b3b48', { ink: true, ...d });
  poly([[x - 9 * s, fy - 16 * s], [x - 6 * s, top + 20 * s], [x + 6 * s, top + 20 * s], [x + 9 * s, fy - 16 * s]], '#4a4a58', { ink: true, ...d });
  rect(x - 13 * s, fy - 70 * s, 26 * s, 9 * s, '#3b3b48', { r: 4 * s, ink: true, ...d });
  rect(x - 3 * s, top + 24 * s, 3 * s, fy - top - 44 * s, '#8a8a98', d);
  // Top: edge band, then the surface ellipse with a sheen
  poly([[x - 118 * s, top], [x + 118 * s, top], [x + 118 * s, top + 12 * s], [x + 100 * s, top + 22 * s], [x - 100 * s, top + 22 * s], [x - 118 * s, top + 12 * s]], '#9a6a3e', { ink: true, ...d });
  ellipse(x, top, 118 * s, 20 * s, '#d49a62', { ink: true, ...d });
  ellipse(x - 30 * s, top - 4 * s, 56 * s, 7 * s, '#e8b884', d);
  ellipse(x + 50 * s, top + 4 * s, 22 * s, 3 * s, '#e8b884', d);
  if (o.cups) {
    const c = { depth: depth + 1, when: o.when };
    for (const [dx, drink] of [[-52, '#8a5a3a'], [48, '#f2a0a8']]) {
      const cx = x + dx * s;
      ellipse(cx, top + 1 * s, 22 * s, 5 * s, '#ffffff', { ink: true, ...c });
      poly([[cx - 14 * s, top - 30 * s], [cx + 14 * s, top - 30 * s], [cx + 11 * s, top - 2 * s], [cx - 11 * s, top - 2 * s]], '#ffffff', { ink: true, ...c });
      ellipse(cx, top - 30 * s, 14 * s, 4 * s, drink, { ink: true, ...c });
      circle(cx + 17 * s, top - 18 * s, 7 * s, INK, c); circle(cx + 17 * s, top - 18 * s, 4 * s, '#f6efe6', c);
      for (const k of [0, 1]) bar(cx - 4 * s + k * 8 * s, top - 36 * s, 10 * s, 2 * s, k ? 12 : -12, '#d8d0c6', c);
    }
  }
};
// Bistro chair seen from the side: woven seat with thickness, two splayed bentwood legs,
// a curved back with a top rail and spindles. dir: the way the sitter faces (the back is behind them).
export const cafeChair = (x, fy, s, dir, depth, o = {}) => {
  const d = { depth, when: o.when };
  const wood = '#9a6438', dark = '#7a4a28';
  const seatY = fy - 62 * s, bx = x - dir * 34 * s;
  // Legs: back leg splays back, front leg forward
  poly([[bx - 4 * s, seatY + 8 * s], [bx + 4 * s, seatY + 8 * s], [bx - dir * 8 * s + 3 * s, fy], [bx - dir * 8 * s - 4 * s, fy]], dark, { ink: true, ...d });
  const fx = x + dir * 32 * s;
  poly([[fx - 4 * s, seatY + 8 * s], [fx + 4 * s, seatY + 8 * s], [fx + dir * 8 * s + 4 * s, fy], [fx + dir * 8 * s - 3 * s, fy]], dark, { ink: true, ...d });
  // Leg ring
  poly([[bx - dir * 4 * s, fy - 24 * s], [fx + dir * 4 * s, fy - 24 * s], [fx + dir * 4 * s, fy - 20 * s], [bx - dir * 4 * s, fy - 20 * s]], wood, { ink: true, ...d });
  // Back: curved posts with a top rail and spindles
  const lean = -dir * 10 * s;
  poly([[bx - 5 * s, seatY], [bx + 5 * s, seatY], [bx + 5 * s + lean, seatY - 92 * s], [bx - 5 * s + lean, seatY - 92 * s]], wood, { ink: true, ...d });
  for (const k of [0.3, 0.55]) rect(bx + lean * k - 18 * s, seatY - 92 * s * k - 2 * s, 36 * s, 5 * s, wood, { r: 2, ink: true, ...d });
  rect(bx + lean - 24 * s, seatY - 104 * s, 48 * s, 16 * s, wood, { r: 8 * s, ink: true, ...d });
  rect(bx + lean - 18 * s, seatY - 100 * s, 30 * s, 3 * s, '#c48a58', d);
  // Seat: cushion with thickness and a woven pattern
  rect(x - 44 * s, seatY - 2 * s, 88 * s, 14 * s, '#c98f4e', { r: 6 * s, ink: true, ...d });
  rect(x - 44 * s, seatY - 8 * s, 88 * s, 10 * s, '#efc27a', { r: 5 * s, ink: true, ...d });
  for (let i = 0; i < 7; i++) rect(x - 38 * s + i * 12 * s, seatY - 6 * s, 6 * s, 3 * s, '#d9a85a', d);
};

// Hoàng's room: desk, laptop, wall clock, window (day/night flicker), stacked cups.
export const HROOM = { x: 470, y: 560 };
export const hoangRoom = (set, o = {}) => {
  const oy = set.oy;
  rect(0, oy, W, H, '#e7edf6');
  rect(0, oy + 560, W, 160, '#b8c4d6');
  rect(0, oy + 548, W, 12, '#a3b1c6');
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

// Schoolyard (Vân, years ago): sepia-tinted.
export const school = (set) => {
  const oy = set.oy;
  rect(0, oy, W, H, '#fbefd5');
  rect(80, oy + 120, 1120, 320, '#f3d9a8', { ink: true });
  for (let i = 0; i < 7; i++) rect(130 + i * 150, oy + 170, 90, 90, '#cfe3e6', { r: 4, ink: true });
  rect(560, oy + 320, 160, 120, '#a77a52', { ink: true });
  rect(520, oy + 90, 240, 46, '#c94a3a', { r: 4, ink: true });
  text(640, oy + 114, 'TRƯỜNG THPT', 22, '#ffffff');
  rect(0, oy + 440, W, 280, '#e2c99a');
  for (const x of [60, 1220]) tree(x, oy + 600, 1.4, '#88b867');
  text(150, oy + 60, 'Ngày xưa…', 30, '#8a6a4a');
};

// Three panels of Vân's routine.
export const PANELS = [{ x: 213, label: 'ĐI LÀM' }, { x: 640, label: 'VỀ NHÀ' }, { x: 1067, label: 'NẰM LƯỚT ĐIỆN THOẠI' }];
export const loopSet = (set, start, steps) => {
  const oy = set.oy;
  rect(0, oy, W, H, '#f6eef7');
  PANELS.forEach((p, i) => {
    const x0 = p.x - 190;
    rect(x0, oy + 140, 380, 440, '#ffffff', { r: 16, ink: true });
    if (i === 0) { rect(x0 + 40, oy + 200, 300, 160, '#dfe9f5', { r: 8 }); for (let k = 0; k < 4; k++) rect(x0 + 60 + k * 70, oy + 230, 50, 120, '#b7c8dc'); rect(x0 + 60, oy + 470, 260, 16, '#c9a77c', { ink: true }); }
    if (i === 1) { rect(x0 + 130, oy + 220, 120, 240, '#c98b5a', { r: 6, ink: true }); circle(x0 + 230, oy + 350, 7, '#f2c94c'); }
    if (i === 2) { rect(x0 + 30, oy + 420, 320, 70, '#f7b9c9', { r: 14, ink: true }); rect(x0 + 40, oy + 400, 90, 40, '#ffffff', { r: 14, ink: true }); }
    text(p.x, oy + 620, p.label, 26, '#7a5a8a');
    if (i < 2) text(p.x + 213, oy + 360, '→', 60, '#c9a0d8');
  });
  // Highlight frame per step
  steps.forEach(([a, b, i]) => rect(PANELS[i].x - 196, oy + 134, 392, 452, '#f2994a', { r: 18, opacity: 0.25, when: [[a, b]] }));
  text(640, oy + 70, 'Hiện tại', 34, '#7a5a8a');
  void start;
};

// Bed seen from the side, head at x1 (right), foot at x0 (left); `top` is the mattress top (absolute y).
// The headboard, mattress and pillow sit behind a sitter; the frame rail, footboard and duvet are depth props
// (depth `d`) so they cover the lower body of someone sitting in bed.
export const bed = (x0, x1, top, d, o = {}) => {
  const wood = o.wood ?? '#b9814e', duvet = o.duvetColor ?? '#f4a3bb';
  const floor = top + 64;
  // Nightstand with a lamp beyond the headboard
  if (o.nightstand) {
    const nx = x1 + 52;
    rect(nx, top - 24, 80, floor - top + 24, wood, { r: 6, ink: true });
    rect(nx + 8, top - 6, 64, 26, tint(wood, -0.25), { r: 4, ink: true });
    circle(nx + 40, top + 7, 4, '#f2c94c');
    rect(nx + 36, top - 70, 8, 46, '#e9d9c2', { ink: true });
    poly([[nx + 14, top - 70], [nx + 66, top - 70], [nx + 56, top - 112], [nx + 24, top - 112]], '#fff1c9', { ink: true });
  }
  // Headboard: rounded panel with an inset
  rect(x1 - 6, top - 170, 52, floor - top + 170, wood, { r: 22, ink: true });
  rect(x1 + 4, top - 152, 32, 130, tint(wood, -0.25), { r: 14 });
  // Mattress and sheet
  rect(x0 + 6, top, x1 - x0, 46, '#ffffff', { r: 14, ink: true });
  rect(x0 + 12, top + 30, x1 - x0 - 12, 5, '#dfe7f5');
  // Pillow with a crease
  rect(x1 - 118, top - 40, 112, 48, '#ffffff', { r: 22, ink: true });
  ellipse(x1 - 62, top - 16, 34, 6, '#e9eef5');
  // Frame rail, legs and footboard in front
  rect(x0 - 6, top + 40, x1 - x0 + 46, 18, wood, { r: 5, ink: true, depth: d });
  rect(x0 + 6, top + 58, 14, floor - top - 58, tint(wood, 0.25), { ink: true, depth: d });
  rect(x0 - 16, top - 46, 30, floor - top + 46, wood, { r: 14, ink: true, depth: d });
  rect(x0 - 10, top - 34, 18, 60, tint(wood, -0.25), { r: 8, depth: d });
  // Duvet: soft top line, hangs over the front edge with a scalloped hem, polka dots and a folded band
  if (o.duvet !== false) {
    const dx1 = x1 - 120, when = o.duvetWhen;
    const pts = [[x0 + 14, top - 22], [x0 + (dx1 - x0) * 0.35, top - 30], [x0 + (dx1 - x0) * 0.7, top - 26], [dx1, top - 14], [dx1 + 16, top + 10], [dx1 + 10, top + 52]];
    const n = 8;
    for (let i = 1; i <= n; i++) { const xx = dx1 + 10 - ((dx1 - x0) * i) / n; pts.push([xx + ((dx1 - x0) / n) * 0.5, top + 60], [xx, top + 52]); }
    pts.push([x0 + 14, top + 50]);
    poly(pts, duvet, { ink: true, depth: d + 1, when });
    poly([[dx1 - 30, top - 18], [dx1, top - 14], [dx1 + 16, top + 10], [dx1 + 10, top + 52], [dx1 - 20, top + 52], [dx1 - 14, top + 8]], tint(duvet, -0.4), { ink: true, depth: d + 2, when });
    for (let i = 0; i < 12; i++) circle(x0 + 40 + ((i * 53) % (dx1 - x0 - 80)), top - 6 + ((i * 29) % 48), 5, '#ffffff', { depth: d + 2, when });
    bar(x0 + 60, top + 2, (dx1 - x0) * 0.4, 2.5, 95, tint(duvet, 0.18), { depth: d + 2, when });
  }
  // A mound under the duvet (someone hiding) during these windows
  if (o.lump) {
    const cx = o.lumpX ?? (x0 + x1) / 2 - 40;
    const pts = [];
    for (let i = 0; i <= 16; i++) { const a = Math.PI * (i / 16); pts.push([cx - Math.cos(a) * 160, top + 30 - Math.sin(a) * (90 + Math.sin(a * 3) * 6)]); }
    poly(pts, duvet, { ink: true, depth: d + 3, when: o.lump });
    for (let i = 0; i < 9; i++) circle(cx - 110 + i * 28, top - 10 - ((i * 37) % 50), 5, '#ffffff', { depth: d + 4, when: o.lump });
  }
};
// Sofa seen from the front: back with two tufted cushions, two seat cushions, rolled arms, short legs.
// Seat fronts and arms are depth props (depth `d`) so people sitting on it sink in.
export const sofa = (x0, x1, seat, floor, color, d) => {
  const dark = tint(color, 0.22), light = tint(color, -0.25), mid = (x0 + x1) / 2;
  rect(x0 + 20, seat - 120, x1 - x0 - 40, 140, dark, { r: 24, ink: true });
  for (const [a, b] of [[x0 + 46, mid - 4], [mid + 4, x1 - 46]]) {
    rect(a, seat - 104, b - a, 110, color, { r: 20, ink: true });
    for (const k of [0.3, 0.7]) circle(a + (b - a) * k, seat - 54, 4, dark);
  }
  rect(x0 + 30, seat + 34, x1 - x0 - 60, floor - seat - 46, dark, { r: 8, ink: true, depth: d });
  for (const [a, b] of [[x0 + 44, mid - 2], [mid + 2, x1 - 44]]) {
    rect(a, seat - 4, b - a, 44, light, { r: 14, ink: true, depth: d });
    rect(a + 10, seat + 2, b - a - 20, 6, tint(light, -0.35), { r: 3, depth: d });
  }
  for (const ax of [x0, x1 - 60]) {
    rect(ax, seat - 50, 60, floor - seat + 38, color, { r: 20, ink: true, depth: d + 1 });
    ellipse(ax + 30, seat - 46, 34, 16, light, { ink: true, depth: d + 1 });
  }
  for (const lx of [x0 + 18, x1 - 30]) rect(lx, floor - 12, 12, 14, '#7a5634', { r: 3, ink: true, depth: d + 1 });
};

// Wooden sofa (Vietnamese living-room style) seen from the front: carved backrest with slats,
// thin seat cushions, wooden arms and legs. Seat, arms and legs are depth props (depth `d`).
export const woodSofa = (x0, x1, seat, floor, cushion, d) => {
  const wood = '#8a5a36', light = '#b07a48', dark = '#6a4226';
  // Backrest: top rail, frame and a carved panel of slats
  rect(x0 + 14, seat - 132, x1 - x0 - 28, 136, wood, { r: 6, ink: true });
  rect(x0 + 32, seat - 112, x1 - x0 - 64, 100, light, { r: 4, ink: true });
  const slats = 9;
  for (let i = 0; i < slats; i++) rect(x0 + 44 + (i * (x1 - x0 - 100)) / (slats - 1), seat - 104, 12, 84, wood, { r: 3 });
  rect(x0 + 32, seat - 64, x1 - x0 - 64, 8, dark);
  rect(x0 - 4, seat - 150, x1 - x0 + 8, 24, wood, { r: 12, ink: true });
  rect(x0 + 10, seat - 144, x1 - x0 - 20, 5, light, { r: 2 });
  ellipse((x0 + x1) / 2, seat - 138, 40, 14, light, { ink: true });
  // Seat rail, carved apron and legs
  rect(x0 + 6, seat + 18, x1 - x0 - 12, 24, wood, { r: 4, ink: true, depth: d });
  for (let i = 0; i < 5; i++) ellipse(x0 + 70 + (i * (x1 - x0 - 140)) / 4, seat + 30, 14, 5, dark, { depth: d });
  for (const lx of [x0 + 8, x0 + (x1 - x0) / 2 - 7, x1 - 22]) rect(lx, seat + 40, 14, floor - seat - 40, dark, { r: 3, ink: true, depth: d });
  // Thin seat cushions
  const mid = (x0 + x1) / 2;
  for (const [a, b] of [[x0 + 30, mid - 2], [mid + 2, x1 - 30]]) {
    rect(a, seat - 6, b - a, 26, cushion, { r: 10, ink: true, depth: d + 1 });
    rect(a + 8, seat - 2, b - a - 16, 5, tint(cushion, -0.35), { r: 2, depth: d + 1 });
  }
  // Arms: posts with a rail on top
  for (const ax of [x0 - 4, x1 - 26]) {
    rect(ax, seat - 70, 30, floor - seat + 70, wood, { r: 6, ink: true, depth: d + 2 });
    rect(ax + 8, seat - 56, 14, 60, light, { r: 4, depth: d + 2 });
    rect(ax - 10, seat - 82, 50, 18, wood, { r: 9, ink: true, depth: d + 2 });
  }
};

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

// Hoàng's room with a tall mirror.
export const MIRROR = { x: 820, me: 560 };
export const mirrorRoom = (set) => {
  const oy = set.oy;
  rect(0, oy, W, H, '#eef1f6');
  rect(0, oy + 600, W, 120, '#c9b8a6');
  rect(0, oy + 588, W, 12, '#b39e88');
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

// A street with a looping scroll (flip-book of offsets) behind the scooter.
export const scooter = (x, fy, s, o = {}) => {
  const d = o.depth;
  // Wheels and body behind riders' feet line, front shield in front
  circle(x - 80 * s, fy + 34 * s, 30 * s, '#2b2d33', { ink: true, depth: d - 2, when: o.when });
  circle(x + 90 * s, fy + 34 * s, 30 * s, '#2b2d33', { ink: true, depth: d - 2, when: o.when });
  circle(x - 80 * s, fy + 34 * s, 12 * s, '#c9ccd2', { depth: d - 2, when: o.when });
  circle(x + 90 * s, fy + 34 * s, 12 * s, '#c9ccd2', { depth: d - 2, when: o.when });
  poly([[x - 120 * s, fy - 4 * s], [x + 40 * s, fy - 4 * s], [x + 70 * s, fy + 30 * s], [x - 110 * s, fy + 30 * s]], o.color ?? '#f2a0a8', { ink: true, depth: d - 1, when: o.when });
  poly([[x + 36 * s, fy + 30 * s], [x + 54 * s, fy - 40 * s], [x + 70 * s, fy - 78 * s], [x + 100 * s, fy - 80 * s], [x + 104 * s, fy - 40 * s], [x + 112 * s, fy + 30 * s]], o.color ?? '#f2a0a8', { ink: true, depth: d + 1, when: o.when });
  poly([[x + 74 * s, fy - 70 * s], [x + 94 * s, fy - 72 * s], [x + 96 * s, fy - 50 * s], [x + 78 * s, fy - 48 * s]], '#ffffff', { opacity: 0.45, depth: d + 1, when: o.when });
  rect(x + 60 * s, fy - 90 * s, 52 * s, 10 * s, '#2b2d33', { r: 4, depth: d + 1, when: o.when });
  circle(x + 112 * s, fy - 60 * s, 9 * s, '#fff4c2', { ink: true, depth: d + 1, when: o.when });
};
export const streetScroll = (oy, x0, x1, groundY, a, b, o = {}) => {
  const span = x1 - x0;
  rect(x0, oy, span, groundY - oy, o.sky ?? '#cfeaff');
  rect(x0, groundY, span, oy + H - groundY, '#8f97a3');
  rect(x0, groundY - 10, span, 10, '#c9ccd2');
  const n = 4, step = 0.09, shift = 40;
  for (let k = 0; k < n; k++) {
    const w = [...(k === 0 ? [[0, a], [b, 9999]] : []), ...cycle(a, b, step, n, k)];
    for (let x = x0 - 160 + k * shift; x < x1 + 160; x += 160) {
      if (x + 70 > x0 && x < x1) rect(Math.max(x0, x), groundY + 70, Math.min(70, x1 - Math.max(x0, x)), 8, '#ffffff', { when: w });
    }
    for (let x = x0 - 320 + k * shift * 2; x < x1 + 320; x += 320) {
      if (x - 50 > x0 && x + 50 < x1) tree(x, groundY - 10, 0.9, '#7cc47a', { when: w });
      if (x + 110 > x0 && x + 210 < x1) rect(x + 110, groundY - 190, 100, 180, ['#f6d58a', '#f7b9c9', '#a8d8c8'][Math.abs(Math.round(x / 320)) % 3], { r: 4, ink: true, when: w });
    }
  }
};

// Two homes side by side for the phone call.
export const homeSet = (set, o = {}) => {
  const oy = set.oy;
  rect(0, oy, W, H, o.wall ?? '#f4ecdc');
  rect(0, oy + 560, W, 160, o.floor ?? '#dcc3a0');
  rect(0, oy + 548, W, 12, '#cbb08a');
  rect(860, oy + 100, 240, 170, '#cfe9f7', { r: 6, ink: true });
  rect(976, oy + 100, 8, 170, '#ffffff');
  if (o.sofa) {
    woodSofa(90, 570, oy + 436, oy + 560, o.sofa, 570);
    pottedPlant(640, oy + 560, 1.1);
  }
  if (o.photo) { rect(240, oy + 140, 160, 120, '#ffffff', { r: 4, ink: true }); heart(320, oy + 200, 26, '#f2a0b8'); }
};

// Italian restaurant for the ending: terracotta wall, brick arch window, flag bunting, string lights,
// a pizzeria sign, a table with a red-and-white checked cloth and a pizza.
export const italianRoom = (set) => {
  const oy = set.oy;
  rect(0, oy, W, H, '#f3d2b3');
  rect(0, oy + 470, W, 250, '#b9825a');
  for (let i = 0; i < 9; i++) rect(i * 150 - (i % 2) * 40, oy + 470, 2, 250, '#a06d48');
  rect(0, oy + 456, W, 14, '#8e5a3a');
  // Brick arch window with a view of an evening street
  const ax = 640, ay = oy + 260;
  poly([...Array.from({ length: 13 }, (_, i) => { const a = Math.PI * (i / 12); return [ax - Math.cos(a) * 190, ay - Math.sin(a) * 160]; }), [ax + 190, ay + 140], [ax - 190, ay + 140]], '#c8643b', { ink: true });
  poly([...Array.from({ length: 13 }, (_, i) => { const a = Math.PI * (i / 12); return [ax - Math.cos(a) * 160, ay - Math.sin(a) * 134]; }), [ax + 160, ay + 124], [ax - 160, ay + 124]], '#f6b26b');
  for (const [x, h] of [[520, 110], [580, 150], [660, 90], [730, 130]]) rect(x, ay + 124 - h, 50, h, '#d9825a', { ink: true });
  for (const [x, y] of [[535, ay + 40], [600, ay + 10], [745, ay + 30]]) rect(x, y, 14, 18, '#fff1a8');
  rect(ax - 6, ay - 134, 12, 258, '#ffffff');
  // Bunting in the flag colours and string lights
  for (let i = 0; i < 14; i++) {
    const x = 30 + i * 92, y = oy + 40 + Math.sin((i / 13) * Math.PI) * 30;
    poly([[x, y], [x + 60, y], [x + 30, y + 44]], ['#3f9a52', '#ffffff', '#d9413a'][i % 3], { ink: true });
  }
  for (let i = 0; i < 18; i++) circle(20 + i * 72, oy + 150 + Math.sin((i / 17) * Math.PI) * 26, 7, '#ffe27a', { ink: true });
  // Sign and a shelf of olive-oil bottles and tomato cans
  rect(90, oy + 190, 260, 90, '#2f6d3c', { r: 12, ink: true });
  text(220, oy + 226, 'PASTA', 28, '#ffffff');
  text(220, oy + 260, 'PARADISE', 24, '#f6e7c8');
  rect(930, oy + 290, 260, 12, '#8e5a3a', { ink: true });
  for (let i = 0; i < 5; i++) rect(950 + i * 48, oy + 230, 22, 60, ['#9bbf4a', '#d9413a', '#9bbf4a', '#f2c94c', '#d9413a'][i], { r: 6, ink: true });
  pottedPlant(1200, oy + 470, 1.0);
  pottedPlant(80, oy + 470, 0.9);
};
// Table with a checked cloth hanging over the edge and a pizza on top.
export const italianTable = (x, fy, s, depth) => {
  const top = fy - 120 * s, d = { depth };
  cafeTable(x, fy, s, depth - 2);
  const w = 132 * s, hang = 70 * s;
  poly([[x - w, top - 8 * s], [x + w, top - 8 * s], [x + w + 10 * s, top + hang], [x - w - 10 * s, top + hang]], '#ffffff', { ink: true, ...d });
  const cols = 10;
  for (let c = 0; c < cols; c++) for (let r = 0; r < 3; r++) {
    if ((c + r) % 2) continue;
    const x0 = x - w - 10 * s + ((2 * w + 20 * s) * c) / cols, cw = (2 * w + 20 * s) / cols, rh = (hang + 8 * s) / 3;
    rect(x0, top - 8 * s + r * rh, cw, rh, '#d9413a', d);
  }
  ellipse(x, top - 8 * s, w, 20 * s, '#ffffff', { ink: true, depth: depth + 1 });
  for (let c = 0; c < 8; c++) if (c % 2 === 0) ellipse(x - w * 0.8 + c * w * 0.23, top - 8 * s, w * 0.1, 15 * s, '#e46a5c', { depth: depth + 1 });
  // Pizza on a board
  ellipse(x, top - 14 * s, 74 * s, 16 * s, '#b9825a', { ink: true, depth: depth + 2 });
  ellipse(x, top - 18 * s, 62 * s, 13 * s, '#e9b35a', { ink: true, depth: depth + 2 });
  ellipse(x, top - 19 * s, 54 * s, 10 * s, '#e05a3a', { depth: depth + 2 });
  for (const [dx, dy] of [[-30, -2], [-6, -6], [20, -3], [36, 2], [-16, 3], [6, 4]]) ellipse(x + dx * s, top + (dy - 19) * s, 7 * s, 3 * s, '#a8322a', { depth: depth + 3 });
  for (const [dx, dy] of [[-40, 1], [28, -6], [-2, 1]]) ellipse(x + dx * s, top + (dy - 19) * s, 5 * s, 2 * s, '#3f9a52', { depth: depth + 3 });
  for (const k of [-1, 1]) {
    const gx = x + k * 96 * s;
    poly([[gx - 10 * s, top - 50 * s], [gx + 10 * s, top - 50 * s], [gx + 7 * s, top - 12 * s], [gx - 7 * s, top - 12 * s]], '#e8f4fb', { ink: true, depth: depth + 2 });
    rect(gx - 7 * s, top - 34 * s, 14 * s, 20 * s, k < 0 ? '#f6a04a' : '#c8e6f5', { depth: depth + 2 });
  }
};

// Pink "WOW" close-up set.
export const pinkSet = (set, o = {}) => {
  const oy = set.oy;
  rect(0, oy, W, H, o.bg ?? '#ffd3e2');
  for (let i = 0; i < 9; i++) circle(120 + i * 140, oy + 120 + (i % 3) * 200, 40 + (i % 4) * 14, '#ffffff', { opacity: 0.35 });
};

// Thought bubble frame: scalloped white border inside the frame.
export const thoughtFrame = (oy, when) => {
  for (let i = 0; i < 16; i++) circle(i * 85, oy + 4, 60, '#ffffff', { ink: true, depth: 6000, when });
  for (let i = 0; i < 16; i++) circle(i * 85, oy + 716, 60, '#ffffff', { ink: true, depth: 6000, when });
  for (let i = 0; i < 10; i++) circle(4, oy + i * 80, 60, '#ffffff', { ink: true, depth: 6000, when });
  for (let i = 0; i < 10; i++) circle(1276, oy + i * 80, 60, '#ffffff', { ink: true, depth: 6000, when });
};

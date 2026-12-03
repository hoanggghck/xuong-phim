// Pasta table props, Hoàng's kitchen and cookware.
import { W, H, rect, poly, circle, ellipse, cloud } from '../stage.mjs';
import { INK, bar, sparkle, cycle } from '../props.mjs';
import { T } from '../timeline.mjs';

export const glass = (x, y, s, o = {}) => {
  poly([[x - 12 * s, y - 38 * s], [x + 12 * s, y - 38 * s], [x + 9 * s, y], [x - 9 * s, y]], '#eaf6fd', { ink: true, ...o });
  poly([[x - 10 * s, y - 26 * s], [x + 10 * s, y - 26 * s], [x + 8 * s, y - 2 * s], [x - 8 * s, y - 2 * s]], '#a8d8f2', { ...o });
};
export const pastaPlate = (x, y, s, o = {}) => {
  ellipse(x, y, 46 * s, 12 * s, '#ffffff', { ink: true, ...o });
  ellipse(x, y - 1 * s, 34 * s, 8 * s, '#eef1f5', o);
  if (o.empty) { ellipse(x - 6 * s, y, 14 * s, 3 * s, '#f0b39c', o); return; }
  ellipse(x, y - 6 * s, 30 * s, 10 * s, '#f2cf6a', { ink: true, stroke: '#c98f2e', lw: 1.5, ...o });
  for (const k of [-18, -6, 6, 18]) ellipse(x + k * s, y - 8 * s, 8 * s, 4 * s, '#f7dd8e', o);
  ellipse(x, y - 13 * s, 16 * s, 5 * s, '#d9493a', o);
  ellipse(x + 4 * s, y - 16 * s, 5 * s, 2.5 * s, '#3f9a52', o);
};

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

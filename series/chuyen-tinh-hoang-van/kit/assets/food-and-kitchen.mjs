// Pasta table props. Hoàng's kitchen lives in places/nha-hoang.mjs.
import { poly, ellipse } from '../stage.mjs';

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

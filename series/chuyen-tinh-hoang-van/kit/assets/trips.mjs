// Mountain trip, childhood village and Godzilla (episode 2).
import { W, H, rect, poly, circle, ellipse } from '../stage.mjs';
import { INK } from '../props.mjs';

// Mountain scenery shared by the trip shots
export const hills = (oy, x0, x1, base, o = {}) => {
  rect(x0, oy, x1 - x0, H, o.sky ?? '#cdeaff');
  for (const [px, pw, ph, c] of o.peaks ?? [[200, 520, 330, '#9cc4b8'], [620, 640, 420, '#86b5a5'], [1080, 560, 360, '#9cc4b8']]) {
    poly([[px - pw / 2, base], [px - pw * 0.2, base - ph * 0.6], [px, base - ph], [px + pw * 0.18, base - ph * 0.66], [px + pw / 2, base]], c, { ink: true });
    poly([[px - pw * 0.1, base - ph * 0.8], [px, base - ph], [px + pw * 0.09, base - ph * 0.82], [px + pw * 0.03, base - ph * 0.86], [px - pw * 0.02, base - ph * 0.78]], '#ffffff');
  }
};
export const hamlet = (oy) => {
  rect(0, oy, W, H, '#f6e6c2');
  for (const [x, w] of [[90, 260], [960, 280]]) {
    rect(x, oy + 300, w, 190, '#e9cfa0', { ink: true });
    poly([[x - 30, oy + 306], [x + w / 2, oy + 200], [x + w + 30, oy + 306]], '#b87a4a', { ink: true });
    rect(x + w / 2 - 30, oy + 380, 60, 110, '#8a5a36', { ink: true });
    rect(x + 24, oy + 350, 50, 50, '#fff3d0', { ink: true });
  }
  rect(0, oy + 488, W, 240, '#dcbf86');
  for (let i = 0; i < 30; i++) ellipse(30 + ((i * 197) % 1220), oy + 520 + ((i * 61) % 180), 9, 3, '#c9a868');
};
export const bandaid = (x, y, o = {}) => { poly([[x - 9, y - 2], [x + 7, y - 7], [x + 9, y + 1], [x - 7, y + 6]], '#f6d9b0', { ink: true, stroke: INK, lw: 1.2, ...o }); circle(x, y, 1.8, '#c98a5a', o); };

// Godzilla in profile, facing right; (x, y) = feet, about 230 units tall at scale 1.
export const zilla = (x, y, s, fill, o = {}) => {
  const p = (l) => l.map(([a, b]) => [x + a * s, y + b * s]);
  for (const [a, b, r] of [[-52, -196, 20], [-68, -160, 26], [-82, -118, 30], [-92, -76, 24], [-112, -44, 17]]) poly(p([[a - r, b + r * 0.4], [a - r * 0.5, b - r], [a + r * 0.1, b - r * 0.3], [a + r * 0.7, b - r * 0.9], [a + r, b + r]]), o.fin ?? fill, o);
  poly(p([[-210, 0], [-150, -18], [-104, -54], [-72, -120], [-48, -186], [-20, -224], [26, -230], [62, -214], [70, -200], [34, -194], [66, -184], [56, -174], [16, -172], [26, -140], [60, -134], [82, -120], [60, -114], [32, -118], [40, -84], [52, -44], [56, -12], [76, 0], [10, 0], [6, -30], [-16, -40], [-30, -20], [-24, 0], [-84, 0], [-90, -14], [-140, 6]]), fill, o);
  circle(x + 18 * s, y - 208 * s, 4.5 * s, o.eye ?? '#ffe14d', { depth: o.depth, when: o.when, opacity: o.opacity });
};

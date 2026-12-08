// Phone chat shown beside a character (episode 4).
import { rect, circle, text } from '../stage.mjs';
import { INK, heart, cycle } from '../props.mjs';
import { cue, springIn } from '../timeline.mjs';

// Phone chat shown beside someone: bubbles, an input line and the "typing…" dots.
export const chatPhone = (oy, px = 700, py = 24, pw = 460, ph = 672) => {
  const o = { depth: 20003 }, iy = oy + py + ph - 78;
  rect(px, oy + py, pw, ph, '#2b2d33', { r: 46, ink: true, depth: 20000 }); rect(px + 16, oy + py + 18, pw - 32, ph - 36, '#f4f7fb', { r: 32, depth: 20001 });
  rect(px + 16, oy + py + 18, pw - 32, 76, '#ffd3e2', { r: 32, depth: 20002 }); rect(px + 16, oy + py + 60, pw - 32, 34, '#ffd3e2', { depth: 20002 });
  circle(px + 70, oy + py + 56, 25, '#ffffff', { ink: true, stroke: INK, lw: 1.4, ...o }); heart(px + 70, oy + py + 57, 12, '#f2a0b8', { depth: 20004 });
  text(px + 108, oy + py + 56, 'Vân', 27, '#3b3b48', { align: 'left', ...o });
  rect(px + 34, iy, pw - 68, 46, '#ffffff', { r: 23, ink: true, stroke: '#b8c4d6', lw: 1.5, ...o });
  return {
    bubble(side, lines, y, t) {
      const size = 24, lh = 32, bw = Math.max(...lines.map((l) => l.length)) * 12.4 + 40, bh = lines.length * lh + 22, left = side === 'V', bx = left ? px + 34 : px + pw - 34 - bw, by = oy + py + y;
      springIn(t, 9999, (k, when) => {
        const w = bw * k, hh = bh * k, x = left ? bx : bx + bw - w, yy = by + bh - hh;
        rect(x, yy, w, hh, left ? '#ffd3e2' : '#cfe3fb', { r: 20 * k, ink: true, stroke: INK, lw: 1.5, depth: 20005, when });
        if (k > 0.9) lines.forEach((l, i) => text(x + 20 * k, yy + (27 + i * lh) * k, l, size * k, '#2f2f3a', { align: 'left', depth: 20006, when }));
      });
      cue('s_bubble', t, 0.5);
    },
    type(msg, t, d, until) {
      for (let i = 1; i <= msg.length; i++) text(px + 54, iy + 24, i > 24 ? `…${msg.slice(i - 23, i)}` : msg.slice(0, i), 20, '#2f2f3a', { align: 'left', depth: 20004, when: [[t + ((i - 1) * d) / msg.length, i === msg.length ? until : t + (i * d) / msg.length]] });
      cue('s_typing', t, 0.4, { loop: true, len: d });
    },
    typing(a, b, y) {
      const by = oy + py + y;
      rect(px + 34, by, 104, 48, '#ffd3e2', { r: 24, ink: true, stroke: INK, lw: 1.5, depth: 20005, when: [[a, b]] });
      for (let k = 0; k < 3; k++) for (let n = 0; n < 3; n++) circle(px + 62 + k * 24, by + (n === k ? 18 : 26), 6.5, n === k ? '#c0607a' : '#c98aa0', { depth: 20006, when: cycle(a, b, 0.13, 3, n) });
      text(px + 150, by + 25, 'đang soạn tin…', 18, '#8a6a7a', { align: 'left', depth: 20006, when: cycle(a, b, 0.4, 2, 0) });
    },
  };
};

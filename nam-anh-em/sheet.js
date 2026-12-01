// Model sheet: the five, front view, three expressions, key hand poses
import { PAL, setClock, text, paperFinish } from './engine/toon.js';
import { COL, MEMBERS, ORDER, drawMember, drawPortrait, drawHand } from './engine/cast.js';
export function drawSheet(g, t) {
  setClock(t);
  g.fillStyle = COL.paper; g.fillRect(0, 0, 1920, 1080);
  ORDER.forEach((id, i) => {
    const x = 200 + i * 380;
    drawMember(g, id, { x, y: 700, s: 0.95, face: 'neutral', armF: { a1: -0.4, a2: -1.2 }, handF: 'open' }, t);
    text(g, MEMBERS[id].name, x, 760, { font: '600 40px Sans', fill: COL.ink, align: 'center' });
    ['happy', 'focus', 'wow'].forEach((f, j) => drawPortrait(g, id, x - 110 + j * 110, 900, 0.32, f, t));
  });
  ['open', 'flat', 'point', 'grip'].forEach((k, i) => drawHand(g, 1700 + (i % 2) * 110, 80 + Math.floor(i / 2) * 90, 0, k, 1, 1));
  paperFinish(g, 1920, 1080, 1);
}

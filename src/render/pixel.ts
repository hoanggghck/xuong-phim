import type { CharacterFrame } from '../engine/evaluate.js';
import { clamp } from '../math.js';
import type { Mat } from '../rig/skeleton.js';
import { platform, type Ctx, type Layer } from './platform.js';
import { wrapText } from './text.js';

/**
 * 16-bit pixel-art post process: the full-resolution world frame is resampled onto
 * a coarse grid. Each cell takes the most common colour among its pixels (so edges
 * stay hard instead of blurring), with dark ink winning when it covers a quarter of
 * the cell (so thin outlines survive), and every colour is cut to 15 bits (5 per channel).
 */

let low: Layer | undefined;

/** Luminance limit (0..255) under which a colour counts as ink. */
const INK_LUMA = 60;
/** Luminance of a 5-bit-per-channel colour key, on the 0..255 scale. */
const lumaOf = (r5: number, g5: number, b5: number) => (r5 * 3 + g5 * 6 + b5) * 0.8;

export const pixelate = (src: Ctx, width: number, height: number, k: number): Layer => {
  const lw = Math.ceil(width / k);
  const lh = Math.ceil(height / k);
  if (!low || low.width !== lw || low.height !== lh) low = platform().createLayer(lw, lh);
  const lctx = low.getContext('2d') as Ctx;
  const data = src.getImageData(0, 0, width, height).data;
  const out = lctx.createImageData(lw, lh);
  const o = out.data;
  const n = k * k;
  const keys = new Int32Array(n);
  const counts = new Int32Array(n);
  const inkMin = Math.ceil(n / 4);

  for (let cy = 0; cy < lh; cy++) {
    const y0 = cy * k;
    const y1 = Math.min(y0 + k, height);
    for (let cx = 0; cx < lw; cx++) {
      const x0 = cx * k;
      const x1 = Math.min(x0 + k, width);
      let used = 0;
      let dark = 0;
      for (let y = y0; y < y1; y++) {
        let i = (y * width + x0) * 4;
        for (let x = x0; x < x1; x++, i += 4) {
          const r = data[i] >> 3;
          const g = data[i + 1] >> 3;
          const b = data[i + 2] >> 3;
          const key = (r << 10) | (g << 5) | b;
          let j = 0;
          while (j < used && keys[j] !== key) j++;
          if (j === used) {
            keys[used] = key;
            counts[used++] = 0;
          }
          counts[j]++;
          if (lumaOf(r, g, b) < INK_LUMA) dark++;
        }
      }
      // Most common colour; only dark colours compete when ink covers enough of the cell.
      const inkOnly = dark >= inkMin;
      let best = -1;
      for (let j = 0; j < used; j++) {
        const key = keys[j];
        if (inkOnly && lumaOf((key >> 10) & 31, (key >> 5) & 31, key & 31) >= INK_LUMA) continue;
        if (best < 0 || counts[j] > counts[best]) best = j;
      }
      const key = keys[best];
      const r = (key >> 10) & 31;
      const g = (key >> 5) & 31;
      const b = key & 31;
      const p = (cy * lw + cx) * 4;
      o[p] = (r << 3) | (r >> 2);
      o[p + 1] = (g << 3) | (g >> 2);
      o[p + 2] = (b << 3) | (b >> 2);
      o[p + 3] = 255;
    }
  }
  lctx.putImageData(out, 0, 0);
  return low;
};

// ------------------------------------------------------------------ dialog window

const DIALOG_FONT = 'Consolas, "Courier New", monospace';
const EDGE = '#0b0b1e';
const FRAME = '#f4f4ff';
const FRAME_SHADE = '#9aa4c8';
const FILL_BANDS = ['#3a52c8', '#3249b6', '#2a40a3', '#233790', '#1c2e7e'];
const NAME = '#ffe07a';

const snap = (v: number, u: number) => Math.round(v / u) * u;

/** Rectangle with one-pixel notched corners, the classic RPG window silhouette. */
const notched = (ctx: Ctx, x: number, y: number, w: number, h: number, u: number, fill: string) => {
  ctx.fillStyle = fill;
  ctx.fillRect(x + u, y, w - 2 * u, h);
  ctx.fillRect(x, y + u, w, h - 2 * u);
};

/** Window frame: dark edge, white bevel with a shaded inner line, banded blue fill. */
const windowBox = (ctx: Ctx, x: number, y: number, w: number, h: number, u: number) => {
  notched(ctx, x, y, w, h, u, EDGE);
  notched(ctx, x + u, y + u, w - 2 * u, h - 2 * u, u, FRAME);
  notched(ctx, x + 2 * u, y + 2 * u, w - 4 * u, h - 4 * u, u, FRAME_SHADE);
  const ix = x + 3 * u;
  const iy = y + 3 * u;
  const iw = w - 6 * u;
  const ih = h - 6 * u;
  const band = Math.max(u, snap(ih / FILL_BANDS.length, u));
  FILL_BANDS.forEach((c, i) => {
    const top = iy + i * band;
    const bottom = i === FILL_BANDS.length - 1 ? iy + ih : Math.min(iy + ih, top + band);
    if (bottom <= top) return;
    ctx.fillStyle = c;
    ctx.fillRect(ix, top, iw, bottom - top);
  });
};

const shadowText = (ctx: Ctx, text: string, x: number, y: number, u: number, color: string) => {
  ctx.fillStyle = EDGE;
  ctx.fillText(text, x + u / 2, y + u / 2);
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
};

/**
 * RPG dialog window above the speaker: a name tab, typewriter text and a blinking
 * "more" cursor once the line is out. Drawn at full resolution on the screen grid.
 */
export const drawDialog = (ctx: Ctx, cf: CharacterFrame, cam: Mat, sceneWidth: number, u: number) => {
  const sp = cf.speech;
  if (!sp) return;
  const fontSize = 22;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.font = `bold ${fontSize}px ${DIALOG_FONT}`;
  const lines = wrapText(ctx, sp.text, 330);
  const lineH = Math.round(fontSize * 1.35);
  const pad = 6 * u;
  const w = snap(Math.max(150, ...lines.map((l) => ctx.measureText(l).width)) + pad * 2, u);
  const h = snap(lines.length * lineH + pad * 2 - 2 * u, u);

  // Anchor above the head, in screen space.
  const { x: bx, y: by } = cf.bubbleAnchor;
  const ax = cam[0] * bx + cam[2] * by + cam[4];
  const ay = cam[1] * bx + cam[3] * by + cam[5];
  const tail = 4 * u;
  const x = snap(clamp(ax - w / 2, 12, sceneWidth - w - 12), u);
  const y = snap(ay - h - tail, u);

  // Opens by unrolling vertically, closes by fading.
  const open = clamp(sp.age / 0.14, 0, 1);
  ctx.globalAlpha = clamp(sp.remaining / 0.2, 0, 1) * cf.opacity;
  if (open < 1) {
    const hh = Math.max(4 * u, snap(h * open, u));
    windowBox(ctx, x, y + snap((h - hh) / 2, u), w, hh, u);
    ctx.globalAlpha = 1;
    return;
  }

  // Tail: a stepped wedge pointing down at the speaker.
  const tx = snap(clamp(ax, x + 6 * u, x + w - 6 * u), u);
  for (let i = 0; i < 4; i++) {
    const half = (4 - i) * u;
    ctx.fillStyle = EDGE;
    ctx.fillRect(tx - half - u, y + h - u + i * u, half * 2 + 2 * u, u);
    ctx.fillStyle = FRAME;
    ctx.fillRect(tx - half, y + h - 2 * u + i * u, half * 2, u);
  }
  ctx.fillStyle = EDGE;
  ctx.fillRect(tx - u, y + h + 3 * u, 2 * u, u);
  windowBox(ctx, x, y, w, h, u);
  // Open the frame where the tail joins so the two read as one piece.
  ctx.fillStyle = FRAME;
  ctx.fillRect(tx - 3 * u, y + h - 3 * u, 6 * u, 3 * u);

  // Name tab on the top-left edge.
  const id = cf.character.def.id;
  const name = id.charAt(0).toUpperCase() + id.slice(1);
  ctx.font = `bold ${fontSize - 4}px ${DIALOG_FONT}`;
  const nw = snap(ctx.measureText(name).width + 8 * u, u);
  const nh = snap(fontSize + 6 * u, u);
  const nx = x + 4 * u;
  const ny = y - nh + 2 * u;
  windowBox(ctx, nx, ny, nw, nh, u);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  shadowText(ctx, name, nx + 4 * u, ny + nh / 2 + u / 2, u, NAME);

  // Typewriter text.
  ctx.font = `bold ${fontSize}px ${DIALOG_FONT}`;
  ctx.textBaseline = 'top';
  let shown = Math.ceil(sp.text.length * sp.progress);
  lines.forEach((line, i) => {
    if (shown <= 0) return;
    shadowText(ctx, line.slice(0, shown), x + pad, y + pad + i * lineH, u, '#ffffff');
    shown -= line.length + 1;
  });

  // Blinking "more" cursor.
  if (sp.progress >= 1 && Math.floor(sp.age * 2.5) % 2 === 0) {
    const cx = x + w - 6 * u;
    const cy = y + h - 7 * u;
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 3; i++) ctx.fillRect(cx - (3 - i) * u, cy + i * u, (3 - i) * 2 * u, u);
  }
  ctx.globalAlpha = 1;
};

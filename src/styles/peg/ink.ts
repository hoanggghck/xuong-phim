import { platform, type Ctx } from '../../render/platform.js';
import { INK, LINE } from './rig.js';

/** Shared ink helpers for the peg drawers. */

const pathCache = new Map<string, Path2D>();
export const P = (d: string): Path2D => {
  let p = pathCache.get(d);
  if (!p) pathCache.set(d, (p = platform().createPath(d)));
  return p;
};

export const outline = (ctx: Ctx, width = LINE) => {
  ctx.strokeStyle = INK;
  ctx.lineWidth = width;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
};

export const fillStroke = (ctx: Ctx, path: Path2D, fill: string) => {
  ctx.fillStyle = fill;
  ctx.fill(path);
  outline(ctx);
  ctx.stroke(path);
};

export const stroke = (ctx: Ctx, d: string, width = 2.6, color = INK) => {
  outline(ctx, width);
  ctx.strokeStyle = color;
  ctx.stroke(P(d));
};

/** A coloured line with an ink border (tails, headphone band). */
export const inkedLine = (ctx: Ctx, d: string, width: number, color: string) => {
  stroke(ctx, d, width + LINE * 1.6);
  stroke(ctx, d, width, color);
};

/** True when the current transform is mirrored (character facing left), so text can be unflipped. */
export const isMirrored = (ctx: Ctx): boolean => {
  const m = ctx.getTransform();
  return m.a * m.d - m.b * m.c < 0;
};

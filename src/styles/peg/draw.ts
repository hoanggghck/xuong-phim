import { shade } from '../../math.js';
import { platform, type Ctx } from '../../render/platform.js';
import type { Part } from '../../rig/types.js';
import type { DrawContext } from '../types.js';
import { BODY_H, HAND_R, INK, LINE } from './rig.js';

/**
 * Peg-doll drawer. Head and hair geometry is authored in body coordinates
 * (feet at 0, chin at -BODY_H); head parts shift by +BODY_H into the head bone frame.
 */

const pathCache = new Map<string, Path2D>();
const P = (d: string): Path2D => {
  let p = pathCache.get(d);
  if (!p) pathCache.set(d, (p = platform().createPath(d)));
  return p;
};

const outline = (ctx: Ctx, width = LINE) => {
  ctx.strokeStyle = INK;
  ctx.lineWidth = width;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
};

const fillStroke = (ctx: Ctx, path: Path2D, fill: string) => {
  ctx.fillStyle = fill;
  ctx.fill(path);
  outline(ctx);
  ctx.stroke(path);
};

const stroke = (ctx: Ctx, d: string, width = 2.6, color = INK) => {
  outline(ctx, width);
  ctx.strokeStyle = color;
  ctx.stroke(P(d));
};

// ------------------------------------------------------------------ body

/** Body outline per build (open path, closed by Z for filling). Head size never changes: D is fixed. */
const BODY_SHAPES: Record<string, { d: string; half: number }> = {
  slim: { d: 'M-20 -66 L-20 -8 Q-20 0 -13 0 L13 0 Q20 0 20 -8 L20 -66', half: 20 },
  regular: { d: 'M-24 -66 L-24 -8 Q-24 0 -16 0 L16 0 Q24 0 24 -8 L24 -66', half: 24 },
  round: { d: 'M-27 -66 C-31 -50 -32 -20 -28 -8 Q-27 0 -18 0 L18 0 Q27 0 28 -8 C32 -20 31 -50 27 -66', half: 31 },
};

const drawBody = (ctx: Ctx, c: DrawContext) => {
  const { shirt, pants } = c.def.colors;
  const shape = BODY_SHAPES[c.def.build] ?? BODY_SHAPES.regular;
  const body = P(`${shape.d} Z`);
  ctx.fillStyle = shirt;
  ctx.fill(body);

  ctx.save();
  ctx.clip(body);
  // Far-side shade.
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  ctx.fillRect(-shape.half - 2, -70, 14, 72);
  // Base band (reads as the bottom of the outfit / feet).
  ctx.fillStyle = pants;
  ctx.fillRect(-34, -9, 68, 10);
  ctx.lineWidth = 2;
  ctx.strokeStyle = INK;
  switch (c.def.outfit) {
    case 'jacket':
      ctx.fillStyle = shade(shirt, 0.18);
      ctx.fill(P('M-4 -66 L4 -50 L4 -9 L-4 -9 Z'));
      stroke(ctx, 'M4 -66 L4 -9', 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill(P('M-2 -66 L4 -54 L10 -66 Z'));
      stroke(ctx, 'M-2 -66 L4 -54 L10 -66', 2);
      for (const y of [-44, -30]) {
        ctx.beginPath();
        ctx.arc(10, y, 2, 0, Math.PI * 2);
        ctx.fillStyle = INK;
        ctx.fill();
      }
      break;
    case 'belted':
      ctx.fillStyle = '#ffffff';
      ctx.fill(P('M-6 -66 L2 -54 L10 -66 Z'));
      stroke(ctx, 'M-6 -66 L2 -54 L10 -66', 2);
      ctx.fillStyle = shade(shirt, 0.45);
      ctx.fillRect(-34, -36, 68, 7);
      ctx.fillStyle = '#ffd36b';
      ctx.fillRect(6, -37, 8, 9);
      ctx.strokeRect(6, -37, 8, 9);
      break;
    case 'dress':
      ctx.fillStyle = shade(shirt, -0.25);
      ctx.fillRect(-34, -40, 68, 31);
      ctx.fillStyle = shade(shirt, 0.3);
      ctx.fillRect(-34, -43, 68, 5);
      stroke(ctx, 'M-34 -43 H34 M-34 -38 H34', 1.6);
      break;
    default:
      ctx.fillStyle = shade(shirt, 0.25);
      ctx.fill(P('M-6 -66 Q2 -56 10 -66 Z'));
      stroke(ctx, 'M-6 -66 Q2 -56 10 -66', 2);
  }
  ctx.restore();
  outline(ctx);
  ctx.stroke(P(shape.d));
};

// ------------------------------------------------------------------ head & hair

const HEAD = (() => {
  // Ellipse centred at (2, -100), rx 31, ry 29 (body coordinates).
  return 'M33 -100 A31 29 0 1 1 -29 -100 A31 29 0 1 1 33 -100 Z';
})();

const HAIR_FRONT: Record<string, string> = {
  short: 'M-30 -98 C-36 -140 14 -146 32 -114 C24 -118 16 -120 8 -116 C2 -124 -12 -122 -18 -112 C-22 -110 -26 -106 -27 -96 Z',
  long: 'M-30 -100 C-36 -138 14 -146 32 -116 C24 -114 14 -118 8 -124 C0 -114 -14 -112 -20 -104 L-24 -76 L-31 -80 Z',
  spiky: 'M-30 -100 L-34 -122 L-22 -120 L-20 -138 L-8 -128 L0 -144 L8 -128 L18 -140 L20 -124 L32 -128 L30 -112 C22 -118 14 -120 8 -116 C2 -122 -12 -120 -18 -110 C-22 -108 -26 -104 -27 -96 Z',
  bun: 'M-30 -98 C-36 -140 14 -146 32 -114 C24 -118 16 -120 8 -116 C2 -124 -12 -122 -18 -112 C-22 -110 -26 -106 -27 -96 Z',
  // Close crop: a thin cap that follows the skull.
  buzz: 'M-29 -100 C-33 -134 12 -140 31 -118 C20 -122 6 -124 -6 -122 C-16 -120 -22 -112 -26 -98 Z',
  // Side part with a fringe swept toward the face.
  side: 'M-30 -98 C-38 -142 22 -150 34 -110 C30 -116 26 -120 20 -122 C24 -116 24 -112 22 -108 C14 -118 -2 -124 -12 -118 C-20 -114 -25 -106 -27 -96 Z',
};

/** Glasses over the eyes (round, square or oval frames), temple arm running back to the ear. */
const drawGlasses = (ctx: Ctx, shape: 'round' | 'square' | 'oval') => {
  ctx.beginPath();
  switch (shape) {
    case 'square':
      ctx.roundRect(2.5, -104.5, 14, 12, 2);
      ctx.roundRect(18.5, -104.5, 13, 12, 2);
      break;
    case 'oval':
      ctx.ellipse(10, -98, 7.5, 5.2, 0, 0, Math.PI * 2);
      ctx.moveTo(31, -98);
      ctx.ellipse(24.5, -98, 6.5, 5.2, 0, 0, Math.PI * 2);
      break;
    default:
      ctx.arc(10, -98, 7, 0, Math.PI * 2);
      ctx.moveTo(31, -98);
      ctx.arc(24, -98, 7, 0, Math.PI * 2);
  }
  ctx.fillStyle = 'rgba(200, 230, 255, 0.25)';
  ctx.fill();
  outline(ctx, 2.2);
  ctx.stroke();
  // Bridge between the lenses, then the temple arm.
  stroke(ctx, shape === 'square' ? 'M16.5 -99 L18.5 -99' : 'M17 -99 L18 -99', 2.2);
  stroke(ctx, 'M3 -99 L-21 -102', 2.2);
};
const HAIR_BACK: Record<string, string> = {
  long: 'M-27 -112 C-36 -84 -34 -62 -26 -50 L-4 -54 C-10 -70 -14 -90 -14 -106 Z',
  bun: 'M-14 -124 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0 Z',
};

const inHead = (ctx: Ctx, draw: () => void) => {
  ctx.save();
  ctx.translate(0, BODY_H);
  draw();
  ctx.restore();
};

// ------------------------------------------------------------------ face

const blush = (ctx: Ctx, alpha: number) => {
  ctx.fillStyle = `rgba(255, 138, 138, ${alpha})`;
  ctx.beginPath();
  ctx.ellipse(5, -88, 5, 3, 0, 0, Math.PI * 2);
  ctx.ellipse(29, -88, 4.5, 3, 0, 0, Math.PI * 2);
  ctx.fill();
};

const dotEye = (ctx: Ctx, x: number, rx: number, ry: number, blink: number) => {
  const sy = Math.max(0.08, 1 - blink);
  ctx.save();
  ctx.translate(x, -98);
  ctx.scale(1, sy);
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = INK;
  ctx.fill();
  if (sy > 0.5) {
    ctx.beginPath();
    ctx.arc(1, -1.6, 1, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
  }
  ctx.restore();
};

const talkMouth = (ctx: Ctx, open: number, wide = false) => {
  ctx.beginPath();
  ctx.ellipse(17, -85, wide ? 3.6 : 2.6, 1 + open * 3, 0, 0, Math.PI * 2);
  ctx.fillStyle = INK;
  ctx.fill();
};

const drawFace = (ctx: Ctx, c: DrawContext) => {
  const { expression: ex, blink, mouthOpen } = c.face;
  const talking = mouthOpen > 0.05;
  switch (ex) {
    case 'happy':
      blush(ctx, 0.65);
      stroke(ctx, 'M6 -97 Q10 -103 14 -97 M20 -97 Q24 -103 28 -97');
      stroke(ctx, 'M6 -110 Q10 -113 14 -111 M20 -111 Q24 -113 28 -110', 2.4);
      if (talking) talkMouth(ctx, mouthOpen, true);
      else stroke(ctx, 'M14 -86 Q17 -82.5 20 -86', 2.2);
      return;
    case 'wink':
      blush(ctx, 0.6);
      dotEye(ctx, 10, 3.2, 4.6, blink);
      stroke(ctx, 'M20 -97 Q24 -103 28 -97');
      stroke(ctx, 'M6 -109 L14 -111 M20 -111 Q24 -113 28 -110', 2.4);
      if (talking) talkMouth(ctx, mouthOpen);
      else stroke(ctx, 'M14 -86 Q17 -82.5 20 -86', 2.2);
      return;
    case 'angry':
      blush(ctx, 0.25);
      dotEye(ctx, 10, 3, 3.6, blink);
      dotEye(ctx, 24, 3, 3.6, blink);
      stroke(ctx, 'M5 -113 L14 -106 M30 -113 L21 -106', 3);
      // Anger vein mark on the forehead.
      stroke(ctx, 'M-12 -121 q3 3 0 6 M-4 -121 q-3 3 0 6 M-13 -112 q3 -3 6 0 M-13 -124 q3 3 6 0', 2.2, '#e0393e');
      if (talking) talkMouth(ctx, mouthOpen, true);
      return;
    case 'sad':
      blush(ctx, 0.3);
      dotEye(ctx, 10, 2.8, 3.8, blink);
      dotEye(ctx, 24, 2.8, 3.8, blink);
      stroke(ctx, 'M6 -105 L14 -110 M28 -105 L20 -110', 2.4);
      ctx.fillStyle = '#6fb7ff';
      ctx.fill(P('M27 -93 q4.5 6 0 9 q-4.5 -3 0 -9 Z'));
      stroke(ctx, 'M27 -93 q4.5 6 0 9 q-4.5 -3 0 -9 Z', 1.4);
      if (talking) talkMouth(ctx, mouthOpen);
      return;
    case 'surprised':
      blush(ctx, 0.3);
      for (const x of [10, 24]) {
        ctx.beginPath();
        ctx.arc(x, -98, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        outline(ctx, 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x + 0.5, -98, 2.4, 0, Math.PI * 2);
        ctx.fillStyle = INK;
        ctx.fill();
      }
      stroke(ctx, 'M5 -112 Q10 -116 15 -113 M19 -113 Q24 -116 29 -112', 2.4);
      if (talking) talkMouth(ctx, mouthOpen);
      else {
        ctx.beginPath();
        ctx.ellipse(17, -85, 2.4, 3.4, 0, 0, Math.PI * 2);
        ctx.fillStyle = INK;
        ctx.fill();
      }
      return;
    case 'scared':
      dotEye(ctx, 10, 2.2, 3, blink);
      dotEye(ctx, 24, 2.2, 3, blink);
      stroke(ctx, 'M6 -106 L14 -110 M28 -106 L20 -110', 2.4);
      if (talking) talkMouth(ctx, mouthOpen);
      else stroke(ctx, 'M13 -86 l2 -1.5 l2 1.5 l2 -1.5 l2 1.5', 1.8);
      // Gloom lines and a sweat drop.
      stroke(ctx, 'M-8 -125 v9 M-2 -127 v11 M4 -126 v9', 2.4, '#8a6bd1');
      ctx.fillStyle = '#bfe3ff';
      ctx.fill(P('M-22 -104 q5 6 0 9 q-5 -3 0 -9 Z'));
      stroke(ctx, 'M-22 -104 q5 6 0 9 q-5 -3 0 -9 Z', 1.4);
      return;
    case 'thinking':
      blush(ctx, 0.35);
      dotEye(ctx, 10, 3, 4.2, blink);
      dotEye(ctx, 24, 3, 4.2, blink);
      stroke(ctx, 'M6 -109 L14 -109 M20 -115 Q24 -117 28 -114', 2.4);
      if (talking) talkMouth(ctx, mouthOpen);
      else stroke(ctx, 'M14 -86 L20 -87', 2);
      return;
    default:
      blush(ctx, 0.45);
      dotEye(ctx, 10, 3.2, 4.6, blink);
      dotEye(ctx, 24, 3.2, 4.6, blink);
      stroke(ctx, 'M6 -109 L14 -110 M20 -110 L28 -109', 2.4);
      if (talking) talkMouth(ctx, mouthOpen);
  }
};

// ------------------------------------------------------------------ entry

export const drawPegPart = (ctx: Ctx, part: Part, c: DrawContext): void => {
  if (part.shape.kind !== 'custom') return;
  const { colors, hair } = c.def;
  switch (part.shape.name) {
    case 'body':
      drawBody(ctx, c);
      return;
    case 'hand':
      ctx.beginPath();
      ctx.arc(0, 0, HAND_R, 0, Math.PI * 2);
      ctx.fillStyle = colors.skin;
      ctx.fill();
      outline(ctx);
      ctx.stroke();
      return;
    case 'ear':
      inHead(ctx, () => {
        ctx.beginPath();
        ctx.ellipse(-26, -96, 6, 7.5, 0, 0, Math.PI * 2);
        ctx.fillStyle = colors.skin;
        ctx.fill();
        outline(ctx);
        ctx.stroke();
      });
      return;
    case 'head':
      inHead(ctx, () => fillStroke(ctx, P(HEAD), colors.skin));
      return;
    case 'face':
      inHead(ctx, () => {
        drawFace(ctx, c);
        const { glasses } = c.def;
        if (glasses) drawGlasses(ctx, glasses === true ? 'round' : glasses);
      });
      return;
    case 'hairBack':
      if (HAIR_BACK[hair]) inHead(ctx, () => fillStroke(ctx, P(HAIR_BACK[hair]), colors.hair));
      return;
    case 'hairFront':
      if (HAIR_FRONT[hair]) inHead(ctx, () => fillStroke(ctx, P(HAIR_FRONT[hair]), colors.hair));
      return;
  }
};

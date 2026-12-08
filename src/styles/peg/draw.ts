import { shade } from '../../math.js';
import type { Ctx } from '../../render/platform.js';
import type { Part } from '../../rig/types.js';
import type { DrawContext } from '../types.js';
import { drawAnimalEars, drawHat, drawLongNose, drawApron, drawOveralls, drawHeadMarkings, drawHeadphones, drawHoodie, drawAviatorCollar, drawAviatorJacket, drawPirateCollar, drawPirateCoat, drawProp, drawSnout } from './extras.js';
import { fillStroke, outline, P, stroke } from './ink.js';
import { BODY_H, HAND_R, INK, TALL_LIFT } from './rig.js';

/**
 * Peg-doll drawer. Head and hair geometry is authored in body coordinates
 * (feet at 0, chin at -BODY_H); head parts shift by +BODY_H into the head bone frame.
 */

// ------------------------------------------------------------------ body

/** Body outline per build (open path, closed by Z for filling). Head size never changes: D is fixed. */
const BODY_SHAPES: Record<string, { d: string; half: number }> = {
  slim: { d: 'M-20 -66 L-20 -8 Q-20 0 -13 0 L13 0 Q20 0 20 -8 L20 -66', half: 20 },
  regular: { d: 'M-24 -66 L-24 -8 Q-24 0 -16 0 L16 0 Q24 0 24 -8 L24 -66', half: 24 },
  round: { d: 'M-27 -66 C-31 -50 -32 -20 -28 -8 Q-27 0 -18 0 L18 0 Q27 0 28 -8 C32 -20 31 -50 27 -66', half: 31 },
  chubby: { d: 'M-28 -66 C-38 -52 -41 -20 -35 -8 Q-32 0 -21 0 L23 0 Q34 0 37 -8 C43 -20 40 -52 30 -66', half: 40 },
  // Narrow and longer; the head bone is raised by TALL_LIFT (see basePose) and the top tucks under the chin.
  tall: { d: 'M-17 -104 L-17 -8 Q-17 0 -11 0 L11 0 Q17 0 17 -8 L17 -104', half: 17 },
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
  ctx.fillRect(-shape.half - 2, -110, 14, 112);
  // Base band (reads as the bottom of the outfit / feet).
  ctx.fillStyle = pants;
  ctx.fillRect(-44, -9, 88, 10);
  ctx.lineWidth = 2;
  ctx.strokeStyle = INK;
  // Outfit details hang from the neck, which sits higher on a tall body.
  if (c.def.build === 'tall') ctx.translate(0, -TALL_LIFT - 8);
  // From behind only bands that wrap around the body are visible.
  const outfit = c.face.back && (c.def.outfit === 'plain' || c.def.outfit === 'jacket') ? 'none' : c.def.outfit;
  switch (outfit) {
    case 'none':
      break;
    case 'hoodie':
      drawHoodie(ctx, c);
      break;
    case 'aviator':
      drawAviatorJacket(ctx, c);
      break;
    case 'pirate':
      drawPirateCoat(ctx, c);
      break;
    case 'overalls':
      drawOveralls(ctx, c);
      break;
    case 'apron':
      drawApron(ctx, c);
      break;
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
    case 'suit':
      // Suit jacket in the shirt colour; from behind only the plain jacket shows.
      if (c.face.back) break;
      // White shirt opening.
      ctx.fillStyle = '#ffffff';
      ctx.fill(P('M-8 -66 L4 -40 L16 -66 Z'));
      // Lapels folding down to the button line.
      ctx.fillStyle = shade(shirt, 0.15);
      ctx.fill(P('M-8 -66 L-14 -56 L-3 -50 L4 -40 Z'));
      ctx.fill(P('M16 -66 L22 -56 L11 -50 L4 -40 Z'));
      stroke(ctx, 'M-8 -66 L-14 -56 L-3 -50 L4 -40 L11 -50 L22 -56 L16 -66', 2);
      stroke(ctx, 'M4 -40 L4 -9', 1.6);
      for (const y of [-32, -20]) {
        ctx.beginPath();
        ctx.arc(9, y, 2, 0, Math.PI * 2);
        ctx.fillStyle = INK;
        ctx.fill();
      }
      break;
    case 'plaid': {
      // Checked (tartan-style) shirt: wide dark bands both ways, thin light lines between them.
      ctx.fillStyle = shade(shirt, 0.32);
      for (let x = -40; x <= 40; x += 16) ctx.fillRect(x, -112, 7, 112);
      ctx.globalAlpha = 0.75;
      for (let y = -104; y <= 0; y += 16) ctx.fillRect(-44, y, 88, 7);
      ctx.globalAlpha = 1;
      ctx.fillStyle = shade(shirt, -0.45);
      for (let x = -32; x <= 40; x += 16) ctx.fillRect(x, -112, 1.4, 112);
      for (let y = -96; y <= 0; y += 16) ctx.fillRect(-44, y, 88, 1.4);
      // Band at the hem stays the pants colour.
      ctx.fillStyle = pants;
      ctx.fillRect(-44, -9, 88, 10);
      if (c.face.back) break;
      // Pointed collar and the button placket.
      ctx.fillStyle = shirt;
      ctx.fill(P('M-8 -66 L-2 -56 L4 -64 L10 -56 L16 -66 Z'));
      stroke(ctx, 'M-8 -66 L-2 -56 L4 -64 L10 -56 L16 -66', 2);
      stroke(ctx, 'M4 -62 L4 -9', 1.6);
      for (const y of [-50, -38, -26]) {
        ctx.beginPath();
        ctx.arc(7.5, y, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = '#fdf6ec';
        ctx.fill();
      }
      break;
    }
    case 'belted':
      ctx.fillStyle = shade(shirt, 0.45);
      ctx.fillRect(-34, -36, 68, 7);
      if (c.face.back) break;
      ctx.fillStyle = '#ffffff';
      ctx.fill(P('M-6 -66 L2 -54 L10 -66 Z'));
      stroke(ctx, 'M-6 -66 L2 -54 L10 -66', 2);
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
  if (c.def.outfit === 'pirate') drawPirateCollar(ctx, c);
  if (c.def.outfit === 'aviator') drawAviatorCollar(ctx, c);
};

// ------------------------------------------------------------------ head & hair

const HEAD = (() => {
  // Ellipse centred at (2, -100), rx 31, ry 29 (body coordinates).
  return 'M33 -100 A31 29 0 1 1 -29 -100 A31 29 0 1 1 33 -100 Z';
})();

/**
 * Bumpy outline: arcs of an ellipse from angle a0 to a1 (degrees, canvas y-down), each bulging
 * outward by `puff`, as SVG quadratic segments. Used for curly hair and bush-like volumes.
 */
const bumps = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n: number, puff: number): string => {
  const pt = (a: number, k = 1) => {
    const r = (a * Math.PI) / 180;
    return `${(cx + Math.cos(r) * rx * k).toFixed(1)} ${(cy + Math.sin(r) * ry * k).toFixed(1)}`;
  };
  let d = '';
  for (let i = 0; i < n; i++) {
    const s = a0 + ((a1 - a0) * i) / n;
    const e = a0 + ((a1 - a0) * (i + 1)) / n;
    d += ` Q${pt((s + e) / 2, puff)} ${pt(e)}`;
  }
  return `M${pt(a0)}${d}`;
};

/** Big mop of tight black curls over the crown, with a curly fringe along the forehead. */
const CURLY_FRONT = `${bumps(0, -110, 36, 30, 150, 335, 10, 1.3)} Q30 -112 24 -116 Q20 -110 14 -117 Q8 -111 3 -117 Q-3 -109 -9 -114 Q-14 -105 -20 -108 Q-22 -98 -27 -100 Q-28 -92 -31 -94 Z`;
/** Volume behind the head: curls bunching at the back and the nape. */
const CURLY_BACK = `${bumps(-14, -98, 24, 28, 0, 360, 9, 1.28)} Z`;

const HAIR_FRONT: Record<string, string> = {
  curly: CURLY_FRONT,
  short: 'M-30 -98 C-36 -140 14 -146 32 -114 C24 -118 16 -120 8 -116 C2 -124 -12 -122 -18 -112 C-22 -110 -26 -106 -27 -96 Z',
  long: 'M-30 -100 C-36 -138 14 -146 32 -116 C24 -114 14 -118 8 -124 C0 -114 -14 -112 -20 -104 L-24 -76 L-31 -80 Z',
  // Chin-length bob: like long, but the side lock stops at the jaw.
  bob: 'M-30 -100 C-36 -138 14 -146 32 -116 C24 -114 14 -118 8 -124 C0 -114 -14 -112 -20 -104 L-22 -86 L-30 -88 Z',
  spiky: 'M-30 -100 L-34 -122 L-22 -120 L-20 -138 L-8 -128 L0 -144 L8 -128 L18 -140 L20 -124 L32 -128 L30 -112 C22 -118 14 -120 8 -116 C2 -122 -12 -120 -18 -110 C-22 -108 -26 -104 -27 -96 Z',
  bun: 'M-30 -98 C-36 -140 14 -146 32 -114 C24 -118 16 -120 8 -116 C2 -124 -12 -122 -18 -112 C-22 -110 -26 -106 -27 -96 Z',
  // Short fringe with a lopsided ponytail (the tail is in HAIR_BACK).
  sidetail: 'M-30 -98 C-36 -140 14 -146 32 -114 C24 -118 16 -120 8 -116 C2 -124 -12 -122 -18 -112 C-22 -110 -26 -106 -27 -96 Z',
  // Close crop: a thin cap that follows the skull.
  buzz: 'M-29 -100 C-33 -134 12 -140 31 -118 C20 -122 6 -124 -6 -122 C-16 -120 -22 -112 -26 -98 Z',
  // Side part with a fringe swept toward the face.
  side: 'M-30 -98 C-38 -142 22 -150 34 -110 C30 -116 26 -120 20 -122 C24 -116 24 -112 22 -108 C14 -118 -2 -124 -12 -118 C-20 -114 -25 -106 -27 -96 Z',
  // A single curl on the crown (animal heads).
  tuft: 'M-8 -126 C-8 -144 10 -152 24 -142 C14 -142 12 -138 12 -131 C8 -137 0 -135 -3 -126 Z',
};

/** Glasses over the eyes (round, square or oval frames), temple arm running back to the ear. */
const drawGlasses = (ctx: Ctx, shape: 'round' | 'square' | 'oval' | 'sun') => {
  ctx.beginPath();
  switch (shape) {
    case 'sun':
      ctx.roundRect(1.5, -105, 15.5, 12, 4.5);
      ctx.roundRect(18, -105, 14.5, 12, 4.5);
      ctx.fillStyle = '#1b1d22';
      ctx.fill();
      outline(ctx, 2.2);
      ctx.stroke();
      stroke(ctx, 'M5 -101 L9 -103 M21 -101 L25 -103', 1.6, '#ffffff');
      stroke(ctx, 'M17 -100 L18 -100', 2.2);
      stroke(ctx, 'M2 -100 L-21 -103', 2.2);
      return;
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
/** Hair seen from behind: covers the skull, leaves the nape bare. Symmetric around x = 2. */
const HAIR_BACK_VIEW =
  'M-29 -96 C-33 -138 37 -138 33 -96 C33 -90 31 -86 28 -83 C16 -88 -12 -88 -24 -83 C-27 -86 -29 -90 -29 -96 Z';

const HAIR_BACK: Record<string, string> = {
  long: 'M-27 -112 C-36 -84 -34 -62 -26 -50 L-4 -54 C-10 -70 -14 -90 -14 -106 Z',
  bob: 'M-27 -112 C-37 -96 -36 -82 -31 -74 L-10 -76 C-13 -88 -14 -98 -14 -106 Z',
  bun: 'M-14 -124 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0 Z',
  sidetail: 'M-16 -128 C-34 -154 -62 -138 -60 -108 C-59 -98 -54 -90 -48 -86 C-50 -100 -42 -110 -22 -114 Z',
  curly: CURLY_BACK,
};

const inHead = (ctx: Ctx, draw: () => void) => {
  ctx.save();
  ctx.translate(0, BODY_H);
  draw();
  ctx.restore();
};

// ------------------------------------------------------------------ face

/** Species of the face being drawn: snakes get slit eyes and no blush. */
let faceSpecies = 'human';

const blush = (ctx: Ctx, alpha: number) => {
  if (faceSpecies === 'snake') return;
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
  if (faceSpecies === 'snake') {
    // Yellow eye with a vertical slit pupil.
    ctx.beginPath();
    ctx.ellipse(0, 0, rx + 1.6, ry + 0.6, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#f5d34a';
    ctx.fill();
    outline(ctx, 1.6);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0.6, 0, 1.2, ry - 0.4, 0, 0, Math.PI * 2);
    ctx.fillStyle = INK;
    ctx.fill();
    ctx.restore();
    return;
  }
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
  faceSpecies = c.def.species;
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
    case 'fierce':
      // Bright eyes under brows that slant down to the nose: stern but not old.
      blush(ctx, 0.25);
      dotEye(ctx, 10, 3.2, 4.2, blink);
      dotEye(ctx, 24, 3.2, 4.2, blink);
      stroke(ctx, 'M5 -111 L15 -105 M29 -111 L19 -105', 3);
      if (talking) talkMouth(ctx, mouthOpen, true);
      else stroke(ctx, 'M12 -85 Q17 -88 22 -85', 2.2);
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
      // The back hand is the part drawn behind the body (z 0).
      if (c.def.hideHand === (part.z === 0 ? 'back' : 'front')) return;
      ctx.beginPath();
      ctx.arc(0, 0, HAND_R, 0, Math.PI * 2);
      ctx.fillStyle = colors.skin;
      ctx.fill();
      if (c.face.armed > 0) {
        // Armament haki: glossy black coating with a violet rim and a white glint.
        ctx.globalAlpha = c.face.armed;
        ctx.fillStyle = '#16151c';
        ctx.fill();
        stroke(ctx, `M${-HAND_R + 2} 2 A${HAND_R - 2} ${HAND_R - 2} 0 0 0 ${HAND_R - 2} 2`, 1.6, '#8a4dff');
        stroke(ctx, 'M-3 -4 Q0 -6 3 -5', 1.6, '#ffffff');
        ctx.globalAlpha = 1;
      }
      outline(ctx);
      ctx.beginPath();
      ctx.arc(0, 0, HAND_R, 0, Math.PI * 2);
      ctx.stroke();
      return;
    case 'prop':
      drawProp(ctx, c);
      return;
    case 'ear':
      inHead(ctx, () => {
        if (drawAnimalEars(ctx, c)) return;
        // Seen from behind both ears show, symmetric around the head centre (x = 2).
        for (const x of c.face.back ? [-28, 32] : [-26]) {
          ctx.beginPath();
          ctx.ellipse(x, -96, 6, 7.5, 0, 0, Math.PI * 2);
          ctx.fillStyle = colors.skin;
          ctx.fill();
          outline(ctx);
          ctx.stroke();
        }
      });
      return;
    case 'head':
      inHead(ctx, () => {
        fillStroke(ctx, P(HEAD), colors.skin);
        drawHeadMarkings(ctx, c, P(HEAD));
      });
      return;
    case 'face':
      if (c.face.back) return;
      inHead(ctx, () => {
        drawFace(ctx, c);
        drawSnout(ctx, c);
        if (c.def.nose === 'long') drawLongNose(ctx, c);
        const { glasses } = c.def;
        if (glasses) drawGlasses(ctx, glasses === true ? 'round' : glasses);
      });
      return;
    case 'hairBack':
      if (HAIR_BACK[hair]) inHead(ctx, () => fillStroke(ctx, P(HAIR_BACK[hair]), colors.hair));
      return;
    case 'hairFront':
      inHead(ctx, () => {
        drawHeadphones(ctx, c);
        if (c.face.back) {
          // From behind the hair covers the head down to the nape.
          if (hair !== 'bald' && hair !== 'tuft') fillStroke(ctx, P(HAIR_BACK_VIEW), colors.hair);
        } else if (HAIR_FRONT[hair]) fillStroke(ctx, P(HAIR_FRONT[hair]), colors.hair);
        drawHat(ctx, c, P(HEAD));
      });
      return;
  }
};

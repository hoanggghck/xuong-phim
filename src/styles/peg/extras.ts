import { shade } from '../../math.js';
import type { Ctx } from '../../render/platform.js';
import type { DrawContext } from '../types.js';
import { fillStroke, inkedLine, isMirrored, outline, P, stroke } from './ink.js';
import { INK } from './rig.js';

/**
 * Animal heads, hats, headphones, hoodie print and held props for the peg style.
 * Head geometry is in body coordinates (head ellipse centred at (2, -100), rx 31, ry 29;
 * the character faces right, so the snout side is +x and the back is -x).
 */

const INNER_EAR = '#f6a9b8';
const HORN = '#f4ecd2';
const TIGER_STRIPE = '#2b211b';
const MUZZLE = '#fff8ec';
const COMB = '#e0393e';
const BEAK = '#f5a623';
const GOLD = '#e2b23c';
const CHICKEN_COMB = 'M-16 -118 C-26 -136 -12 -146 -4 -134 C-4 -152 16 -154 14 -136 C22 -148 38 -140 28 -120 Z';

// ------------------------------------------------------------------ ears (behind the head)

const EARS: Record<string, (ctx: Ctx, skin: string) => void> = {
  pig: (ctx, skin) => {
    fillStroke(ctx, P('M-24 -114 Q-46 -130 -40 -146 Q-22 -140 -10 -126 Z'), skin);
    fillStroke(ctx, P('M18 -127 Q30 -146 46 -142 Q44 -124 32 -114 Z'), skin);
    ctx.fillStyle = shade(skin, 0.12);
    ctx.fill(P('M-24 -120 Q-38 -130 -36 -140 Q-24 -136 -16 -128 Z'));
    ctx.fill(P('M24 -127 Q32 -140 42 -138 Q40 -126 32 -120 Z'));
  },
  ox: (ctx, skin) => {
    fillStroke(ctx, P('M-18 -122 Q-36 -126 -42 -150 Q-24 -144 -6 -128 Z'), HORN);
    fillStroke(ctx, P('M20 -128 Q36 -132 44 -154 Q50 -134 32 -118 Z'), HORN);
    fillStroke(ctx, P('M-24 -110 Q-46 -120 -52 -108 Q-42 -98 -26 -100 Z'), skin);
    fillStroke(ctx, P('M30 -112 Q50 -124 56 -112 Q48 -100 32 -102 Z'), skin);
  },
  mouse: (ctx, skin) => {
    for (const [x, y, r] of [[-20, -128, 18], [26, -132, 17]] as const) {
      fillStroke(ctx, P(`M${x + r} ${y} A${r} ${r} 0 1 1 ${x - r} ${y} A${r} ${r} 0 1 1 ${x + r} ${y} Z`), skin);
      ctx.beginPath();
      ctx.arc(x, y, r * 0.58, 0, Math.PI * 2);
      ctx.fillStyle = INNER_EAR;
      ctx.fill();
    }
  },
  cat: (ctx, skin) => {
    fillStroke(ctx, P('M-26 -112 L-30 -150 L-4 -126 Z'), skin);
    fillStroke(ctx, P('M14 -128 L36 -154 L34 -114 Z'), skin);
    ctx.fillStyle = INNER_EAR;
    ctx.fill(P('M-23 -118 L-26 -140 L-10 -126 Z'));
    ctx.fill(P('M20 -127 L33 -144 L31 -120 Z'));
  },
  // Chicken: no ears, a three-lobed red comb on the crown.
  chicken: (ctx) => {
    fillStroke(ctx, P(CHICKEN_COMB), COMB);
  },
  // No ears at all (and no human ears either).
  snake: () => {},
  tiger: (ctx, skin) => {
    for (const [x, y, r] of [[-18, -125, 12], [25, -129, 11]] as const) {
      fillStroke(ctx, P(`M${x + r} ${y} A${r} ${r} 0 1 1 ${x - r} ${y} A${r} ${r} 0 1 1 ${x + r} ${y} Z`), skin);
      ctx.beginPath();
      ctx.arc(x, y + 1, r * 0.55, 0, Math.PI * 2);
      ctx.fillStyle = MUZZLE;
      ctx.fill();
    }
  },
};

export const drawAnimalEars = (ctx: Ctx, c: DrawContext): boolean => {
  const draw = EARS[c.def.species];
  if (!draw) return false;
  draw(ctx, c.def.colors.skin);
  return true;
};

/** Tiger stripes: forehead marks, stripes from the back of the head, cheek whisker stripes. */
const tigerStripes = (ctx: Ctx, back: boolean) => {
  ctx.fillStyle = TIGER_STRIPE;
  const shapes = back
    ? ['M-10 -130 L2 -118 L14 -130 Z', 'M-30 -110 L-10 -106 L-30 -102 Z', 'M34 -110 L14 -106 L34 -102 Z', 'M-30 -94 L-14 -92 L-30 -88 Z', 'M34 -94 L18 -92 L34 -88 Z']
    : [
        // Forehead: three short marks on the crown.
        'M10 -129 L13 -121 L16 -129 Z',
        'M19 -129 L21 -123 L23 -128 Z',
        'M2 -127 L7 -122 L4 -120 Z',
        // Back of the head.
        'M-30 -112 L-10 -108 L-30 -104 Z',
        'M-30 -98 L-14 -96 L-30 -92 Z',
        'M-26 -84 L-12 -86 L-22 -79 Z',
        // Cheek.
        'M34 -104 L27 -102 L34 -99 Z',
      ];
  for (const d of shapes) ctx.fill(P(d));
};

/** Snake: a darker crown band with a few round spots, and a pale belly-coloured jaw. */
const snakeScales = (ctx: Ctx, skin: string, accent: string) => {
  ctx.fillStyle = accent;
  ctx.fill(P('M-34 -100 Q-4 -124 40 -112 L40 -150 L-34 -150 Z'));
  for (const [x, y, r] of [[-18, -104, 3.5], [-24, -92, 2.6], [-10, -94, 2.2]] as const) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = shade(skin, -0.5);
  ctx.fill(P('M-10 -74 Q8 -86 36 -88 L40 -60 L-10 -60 Z'));
};

/** Fur patch / stripes / scales over the head fill. */
export const drawHeadMarkings = (ctx: Ctx, c: DrawContext, head: Path2D) => {
  const { species } = c.def;
  if (species !== 'cat' && species !== 'tiger' && species !== 'snake') return;
  ctx.save();
  ctx.clip(head);
  if (species !== 'cat') {
    if (species === 'tiger') tigerStripes(ctx, c.face.back);
    else snakeScales(ctx, c.def.colors.skin, c.def.colors.accent);
    ctx.restore();
    outline(ctx);
    ctx.stroke(head);
    return;
  }
  ctx.fillStyle = c.def.colors.accent;
  ctx.beginPath();
  ctx.ellipse(-16, -116, 20, 16, -0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#5a3d2b';
  ctx.beginPath();
  ctx.ellipse(-24, -94, 7, 9, 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  outline(ctx);
  ctx.stroke(head);
};

// ------------------------------------------------------------------ snout / nose (over the face)

const snoutMouth = (ctx: Ctx, c: DrawContext, x: number, y: number) => {
  const { mouthOpen, expression } = c.face;
  if (mouthOpen > 0.05) {
    ctx.beginPath();
    ctx.ellipse(x, y, 3.4, 1 + mouthOpen * 2.6, 0, 0, Math.PI * 2);
    ctx.fillStyle = INK;
    ctx.fill();
  } else if (expression === 'sad' || expression === 'angry' || expression === 'fierce') {
    stroke(ctx, `M${x - 4} ${y + 1.5} Q${x} ${y - 2} ${x + 4} ${y + 1.5}`, 2);
  } else {
    stroke(ctx, `M${x - 4} ${y - 1} Q${x} ${y + 2.5} ${x + 4} ${y - 1}`, 2);
  }
};

const nostrils = (ctx: Ctx, xs: number[], y: number) => {
  ctx.fillStyle = INK;
  for (const x of xs) {
    ctx.beginPath();
    ctx.ellipse(x, y, 1.5, 2.4, 0, 0, Math.PI * 2);
    ctx.fill();
  }
};

export const drawSnout = (ctx: Ctx, c: DrawContext) => {
  const { skin } = c.def.colors;
  switch (c.def.species) {
    case 'pig':
      fillStroke(ctx, P('M30 -85 A9.5 6.5 0 1 1 11 -85 A9.5 6.5 0 1 1 30 -85 Z'), shade(skin, 0.08));
      nostrils(ctx, [17.5, 23.5], -85);
      snoutMouth(ctx, c, 20, -75);
      return;
    case 'ox':
      fillStroke(ctx, P('M31 -84 A13 8.5 0 1 1 5 -84 A13 8.5 0 1 1 31 -84 Z'), shade(skin, -0.45));
      nostrils(ctx, [12.5, 23.5], -86);
      snoutMouth(ctx, c, 18, -79);
      return;
    case 'mouse':
      stroke(ctx, 'M29 -90 L44 -95 M29 -88 L45 -87 M29 -86 L43 -80', 1.3);
      ctx.beginPath();
      ctx.arc(31, -91, 3.6, 0, Math.PI * 2);
      ctx.fillStyle = '#f07c98';
      ctx.fill();
      outline(ctx, 1.6);
      ctx.stroke();
      return;
    case 'cat':
      stroke(ctx, 'M30 -90 L43 -93 M30 -87 L43 -86 M4 -90 L-7 -93 M4 -87 L-7 -86', 1.3);
      ctx.fillStyle = '#f07c98';
      ctx.fill(P('M14.5 -92 L20.5 -92 L17.5 -88.5 Z'));
      stroke(ctx, 'M14.5 -92 L20.5 -92 L17.5 -88.5 Z', 1.4);
      return;
    case 'tiger': {
      // White muzzle, dark nose, fangs below the mouth.
      // Small muzzle tucked inside the face; nothing pokes past the head outline.
      ctx.fillStyle = MUZZLE;
      ctx.beginPath();
      ctx.ellipse(14, -84, 6, 4.5, 0, 0, Math.PI * 2);
      ctx.ellipse(22, -84, 6, 4.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e07a8a';
      ctx.fill(P('M15 -90 Q18 -91.5 21 -90 L18 -87 Z'));
      stroke(ctx, 'M15 -90 Q18 -91.5 21 -90 L18 -87 Z', 1.2);
      if (c.face.mouthOpen > 0.05) {
        snoutMouth(ctx, c, 18, -82);
        return;
      }
      stroke(ctx, 'M18 -87 L18 -84.5 M14 -82.5 Q16 -84 18 -84.5 Q20 -84 22 -82.5', 1.6);
      // One small fang.
      ctx.fillStyle = '#ffffff';
      ctx.fill(P('M19.5 -83.6 L20.6 -80.6 L21.6 -83 Z'));
      stroke(ctx, 'M19.5 -83.6 L20.6 -80.6 L21.6 -83', 1);
      return;
    }
    case 'chicken': {
      // Wattle hangs under the beak, then the beak covers the face's mouth area.
      fillStroke(ctx, P('M15 -82 Q8 -72 13 -66 Q20 -66 21 -74 Q22 -80 19 -82 Z'), COMB);
      const open = c.face.mouthOpen > 0.05 ? c.face.mouthOpen : 0;
      const drop = open * 6;
      if (open) fillStroke(ctx, P(`M13 -86 L34 -86 L13 ${-82 + drop} Z`), '#7a1f24');
      fillStroke(ctx, P(`M13 -85 L35 ${-85 + drop * 0.6} Q24 ${-79 + drop} 13 ${-80 + drop} Z`), shade(BEAK, -0.15));
      fillStroke(ctx, P('M12 -91 Q28 -96 42 -86 Q27 -84 12 -84 Z'), BEAK);
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.ellipse(27, -89.5, 1.2, 1, 0, 0, Math.PI * 2);
      ctx.fill();
      return;
    }
    case 'snake':
      // Nostrils and a forked tongue flicking out of the mouth.
      ctx.fillStyle = INK;
      for (const x of [25, 29]) {
        ctx.beginPath();
        ctx.arc(x, -91, 1, 0, Math.PI * 2);
        ctx.fill();
      }
      if (c.face.mouthOpen > 0.05) return;
      // Wide closed smile along the jaw line, with a short forked tongue.
      stroke(ctx, 'M8 -86 Q20 -82 31 -86', 2);
      stroke(ctx, 'M28 -84.5 L34 -82 L36.5 -84 M34 -82 L36 -79.5', 1.6, '#e0393e');
      return;
  }
};

// ------------------------------------------------------------------ headphones (under the hair) & hats (over it)

export const drawHeadphones = (ctx: Ctx, c: DrawContext) => {
  if (!c.def.headphones) return;
  const color = c.def.colors.hat;
  inkedLine(ctx, 'M-25 -106 C-32 -152 36 -156 36 -112', 6, color);
  if (c.face.back) return;
  ctx.beginPath();
  ctx.roundRect(-33, -112, 15, 24, 7);
  ctx.fillStyle = color;
  ctx.fill();
  outline(ctx);
  ctx.stroke();
};

export const drawHat = (ctx: Ctx, c: DrawContext, head: Path2D) => {
  const { hat: hatColor } = c.def.colors;
  const back = c.face.back;
  switch (c.def.hat) {
    case 'cap':
      // Worn backwards: the brim sticks out behind the head.
      fillStroke(ctx, P('M-30 -106 C-34 -144 36 -146 34 -110 Q2 -116 -30 -106 Z'), hatColor);
      if (!back) fillStroke(ctx, P('M-28 -109 L-52 -113 Q-57 -106 -50 -102 L-28 -101 Z'), shade(hatColor, 0.2));
      stroke(ctx, 'M2 -144 Q4 -128 2 -113', 1.6, shade(hatColor, 0.35));
      ctx.beginPath();
      ctx.arc(2, -142, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = shade(hatColor, 0.2);
      ctx.fill();
      break;
    case 'pilot':
      fillStroke(ctx, P('M-34 -112 C-42 -150 46 -154 42 -116 Q4 -120 -34 -112 Z'), '#f7f7f7');
      fillStroke(ctx, P('M-32 -118 Q4 -124 41 -122 L41 -111 Q4 -114 -31 -108 Z'), '#2a2f3a');
      if (!back) {
        fillStroke(ctx, P('M14 -114 Q36 -118 46 -110 Q32 -107 12 -109 Z'), '#1c1f26');
        stroke(ctx, 'M1 -132 L9 -130 M19 -130 L27 -132', 2.4, '#e2b23c');
        ctx.beginPath();
        ctx.arc(14, -130, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = '#f2c14e';
        ctx.fill();
        outline(ctx, 1.6);
        ctx.stroke();
      }
      break;
    case 'pirate': {
      // Captain's tricorn: domed crown, brim turned up on both sides, gold trim, skull badge.
      // A chicken's comb pokes out through the top of the crown.
      if (c.def.species === 'chicken') {
        ctx.save();
        ctx.translate(-2, -22);
        fillStroke(ctx, P(CHICKEN_COMB), COMB);
        ctx.restore();
      }
      fillStroke(ctx, P('M-28 -118 C-32 -158 34 -162 36 -120 Z'), hatColor);
      fillStroke(ctx, P('M-50 -110 Q-46 -136 -26 -134 Q2 -124 30 -136 Q52 -140 54 -112 Q24 -118 2 -116 Q-24 -116 -50 -110 Z'), hatColor);
      stroke(ctx, 'M-46 -116 Q-42 -131 -26 -130 Q2 -120 30 -132 Q48 -135 50 -117', 2.4, GOLD);
      if (!back) {
        // Crossbones behind a small skull.
        stroke(ctx, 'M-1 -147 L15 -133 M15 -147 L-1 -133', 4.6);
        stroke(ctx, 'M-1 -147 L15 -133 M15 -147 L-1 -133', 2.4, '#f4f1ea');
        fillStroke(ctx, P('M7 -149 C-1 -149 -1 -139 3 -138 L3 -135 L11 -135 L11 -138 C15 -139 15 -149 7 -149 Z'), '#f4f1ea');
        ctx.fillStyle = INK;
        ctx.beginPath();
        ctx.arc(4.6, -143, 1.6, 0, Math.PI * 2);
        ctx.arc(9.4, -143, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    }
    case 'goggles': {
      // Sniper goggles pushed up on the forehead: leather strap round the head, two amber lenses in front.
      const STRAP = '#5a3b22';
      if (back) {
        inkedLine(ctx, 'M-31 -106 Q2 -128 35 -106', 5, STRAP);
        break;
      }
      inkedLine(ctx, 'M-32 -106 Q-6 -134 30 -126', 5, STRAP);
      for (const [x, y] of [[5, -130], [21, -127]] as const) {
        ctx.beginPath();
        ctx.arc(x, y, 8.5, 0, Math.PI * 2);
        ctx.fillStyle = hatColor;
        ctx.fill();
        outline(ctx, 2.2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x, y, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = '#ffbf3c';
        ctx.fill();
        outline(ctx, 1.6);
        ctx.stroke();
        stroke(ctx, `M${x - 3} ${y - 1} Q${x - 2} ${y - 4} ${x + 1} ${y - 4}`, 1.6, '#fff4cf');
      }
      stroke(ctx, 'M13.5 -129 L13.5 -128', 3);
      break;
    }
    case 'headband':
      ctx.save();
      ctx.clip(head);
      ctx.fillStyle = hatColor;
      ctx.fillRect(-40, -121, 80, 10);
      stroke(ctx, 'M-40 -121 H40 M-40 -111 H40', 2.2);
      ctx.restore();
      fillStroke(ctx, P('M-27 -118 Q-46 -126 -54 -114 Q-42 -114 -28 -112 Z'), hatColor);
      fillStroke(ctx, P('M-27 -114 Q-44 -106 -48 -92 Q-36 -102 -26 -110 Z'), hatColor);
      break;
  }
};

// ------------------------------------------------------------------ long nose (over the face)

/** Long straight nose poking far out of the face; a mouse keeps its pink nose at the tip. */
export const drawLongNose = (ctx: Ctx, c: DrawContext) => {
  const { skin } = c.def.colors;
  ctx.fillStyle = skin;
  ctx.fill(P('M20 -94.5 L62 -93 Q67 -90.5 62 -88 L20 -86.5 Z'));
  ctx.fillStyle = shade(skin, 0.15);
  ctx.fill(P('M22 -89.5 L62 -90 Q65 -89 62 -88 L22 -86.8 Z'));
  stroke(ctx, 'M22 -94.4 L62 -93 Q67 -90.5 62 -88 L22 -86.6', 2.2);
  if (c.def.species === 'mouse') {
    ctx.beginPath();
    ctx.arc(64, -90.5, 3.4, 0, Math.PI * 2);
    ctx.fillStyle = '#f07c98';
    ctx.fill();
    outline(ctx, 1.6);
    ctx.stroke();
  }
};

// ------------------------------------------------------------------ body extras

/**
 * Work overalls in the pants colour over the shirt (inside the body clip): trousers up to the
 * waist, a bib with a pocket, shoulder straps with brass buttons. From behind the straps cross.
 */
export const drawOveralls = (ctx: Ctx, c: DrawContext) => {
  const { pants } = c.def.colors;
  ctx.fillStyle = pants;
  ctx.fillRect(-44, -32, 88, 34);
  stroke(ctx, 'M-44 -32 H44', 2);
  if (c.face.back) {
    inkedLine(ctx, 'M-22 -66 L16 -32 M26 -66 L-12 -32', 4, pants);
    return;
  }
  fillStroke(ctx, P('M-6 -54 L22 -54 L22 -31 L-6 -31 Z'), pants);
  // Pocket and stitching.
  stroke(ctx, 'M0 -48 H16 V-38 Q8 -35 0 -38 Z', 1.4, shade(pants, 0.35));
  stroke(ctx, 'M8 -28 V-9', 1.4, shade(pants, 0.35));
  inkedLine(ctx, 'M-3 -54 L-12 -66 M19 -54 L24 -66', 4, pants);
  ctx.fillStyle = GOLD;
  for (const x of [-3, 19]) {
    ctx.beginPath();
    ctx.arc(x, -51.5, 2.4, 0, Math.PI * 2);
    ctx.fill();
    outline(ctx, 1.2);
    ctx.stroke();
  }
};

/**
 * Kitchen apron in the accent colour over the shirt (inside the body clip): neck strap, bib and a
 * skirt with a pocket. From behind only the waist tie and its bow show.
 */
export const drawApron = (ctx: Ctx, c: DrawContext) => {
  const { accent } = c.def.colors;
  if (c.face.back) {
    inkedLine(ctx, 'M-40 -34 H40', 4, accent);
    fillStroke(ctx, P('M0 -34 L-14 -42 L-14 -26 Z M0 -34 L14 -42 L14 -26 Z'), accent);
    return;
  }
  inkedLine(ctx, 'M-6 -54 L-12 -68 M20 -54 L25 -68', 4, accent);
  fillStroke(ctx, P('M-8 -56 L22 -56 L26 -36 L38 -34 L40 -6 L-24 -6 L-20 -34 L-12 -36 Z'), accent);
  inkedLine(ctx, 'M-44 -33 L-19 -34', 4, accent);
  fillStroke(ctx, P('M-4 -27 H20 V-14 Q8 -10 -4 -14 Z'), shade(accent, -0.3));
};

/** Hood bunched at the neck, drawstrings and the chest print (unmirrored when facing left). */
export const drawHoodie = (ctx: Ctx, c: DrawContext) => {
  const { shirt } = c.def.colors;
  ctx.fillStyle = shade(shirt, -0.18);
  ctx.fill(P('M-34 -72 Q2 -50 36 -72 L36 -61 Q2 -42 -34 -61 Z'));
  stroke(ctx, 'M-34 -61 Q2 -42 36 -61', 2);
  if (c.face.back || !c.def.print) return;
  stroke(ctx, 'M-1 -55 L-3 -46 M9 -55 L11 -46', 1.6, '#e8e8e8');
  const lines = c.def.print.split('\n');
  ctx.save();
  ctx.translate(4, 0);
  if (isMirrored(ctx)) ctx.scale(-1, 1);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  lines.forEach((line, i) => {
    ctx.font = `bold ${i === 0 ? 14 : 11}px Arial, sans-serif`;
    ctx.fillText(line, 0, -34 + i * 13);
  });
  ctx.restore();
};

/**
 * Pirate captain's coat in the shirt colour (inside the body clip): open V over a white shirt,
 * a red sash with hanging tails, gold trim and buttons.
 */
export const drawPirateCoat = (ctx: Ctx, c: DrawContext) => {
  const { shirt } = c.def.colors;
  if (!c.face.back) {
    fillStroke(ctx, P('M-8 -66 L4 -34 L18 -66 Z'), '#f4f1ea');
    stroke(ctx, 'M2 -60 L5 -56 L8 -60', 1.4, '#c9c2b4');
    ctx.fillStyle = shade(shirt, 0.15);
    ctx.fill(P('M-8 -66 L-16 -54 L-2 -48 L4 -34 Z'));
    ctx.fill(P('M18 -66 L26 -54 L12 -48 L4 -34 Z'));
    stroke(ctx, 'M-8 -66 L-16 -54 L-2 -48 L4 -34 L12 -48 L26 -54 L18 -66', 2.2, GOLD);
    stroke(ctx, 'M4 -26 L4 -9', 2.2, GOLD);
  }
  // Sash wraps all the way round.
  fillStroke(ctx, P('M-44 -34 L44 -34 L44 -25 L-44 -25 Z'), '#c8323a');
  if (c.face.back) return;
  fillStroke(ctx, P('M-10 -28 L-20 -6 L-12 -9 Z'), '#c8323a');
  fillStroke(ctx, P('M-8 -28 L-2 -7 L-9 -9 Z'), '#c8323a');
  fillStroke(ctx, P('M-14 -30 L-4 -30 L-4 -24 L-14 -24 Z'), shade('#c8323a', -0.2));
  ctx.fillStyle = GOLD;
  for (const y of [-20, -14]) {
    ctx.beginPath();
    ctx.arc(10, y, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
};

/** Tall popped collar of the captain's coat, behind the head (drawn over the body outline). */
export const drawPirateCollar = (ctx: Ctx, c: DrawContext) => {
  const top = c.def.build === 'tall' ? -104 : -66;
  ctx.save();
  ctx.translate(0, top + 66);
  const { shirt } = c.def.colors;
  if (c.face.back) {
    fillStroke(ctx, P('M-22 -64 L-26 -84 L30 -84 L26 -64 Z'), shade(shirt, -0.2));
  } else {
    fillStroke(ctx, P('M-20 -64 L-30 -86 L-8 -70 Z'), shade(shirt, -0.2));
    stroke(ctx, 'M-30 -86 L-8 -70', 1.8, GOLD);
  }
  // Gold epaulette on the near shoulder.
  fillStroke(ctx, P('M14 -66 Q26 -70 32 -60 L14 -60 Z'), GOLD);
  stroke(ctx, 'M18 -60 L17 -55 M23 -60 L23 -55 M28 -60 L29 -55', 1.6, shade(GOLD, -0.3));
  ctx.restore();
};

/**
 * Aviator bomber jacket in the shirt colour (inside the body clip): open zip over a dark tee,
 * ribbed waistband, gold wings badge and a chest patch showing the first line of `print`.
 */
export const drawAviatorJacket = (ctx: Ctx, c: DrawContext) => {
  const { shirt } = c.def.colors;
  // Leather sheen down the near side.
  ctx.fillStyle = shade(shirt, 0.18);
  ctx.fill(P('M18 -62 Q26 -40 22 -18 L28 -18 Q32 -40 26 -62 Z'));
  // Ribbed waistband.
  ctx.fillStyle = shade(shirt, -0.35);
  ctx.fillRect(-44, -17, 88, 8);
  stroke(ctx, 'M-44 -17 H44', 1.8);
  for (let x = -40; x <= 40; x += 5) stroke(ctx, `M${x} -16 V-10`, 1, shade(shirt, -0.55));
  if (c.face.back) {
    stroke(ctx, 'M-30 -40 Q2 -46 34 -40', 1.6, shade(shirt, -0.3));
    return;
  }
  // Open zip over a dark tee.
  fillStroke(ctx, P('M-4 -66 L-1 -17 L11 -17 L14 -66 Z'), '#1d1f24');
  stroke(ctx, 'M-4 -66 L-1 -17 M14 -66 L11 -17', 2.2, '#c9ccd2');
  // Gold wings badge with a star, on the far side of the chest below the collar.
  ctx.save();
  ctx.translate(-34, 16);
  ctx.fillStyle = GOLD;
  ctx.fill(P('M22 -54 Q14 -58 8 -60 Q14 -52 21 -51 Z M22 -54 Q30 -58 36 -60 Q30 -52 23 -51 Z'));
  stroke(ctx, 'M22 -54 Q14 -58 8 -60 Q14 -52 21 -51 Z M22 -54 Q30 -58 36 -60 Q30 -52 23 -51 Z', 1, shade(GOLD, -0.4));
  ctx.beginPath();
  ctx.arc(22, -53, 2.6, 0, Math.PI * 2);
  ctx.fillStyle = '#fff4c2';
  ctx.fill();
  ctx.restore();
  // Chest patch.
  const text = c.def.print?.split('\n')[0];
  if (!text) return;
  ctx.beginPath();
  ctx.roundRect(10, -38, 19, 11, 2);
  ctx.fillStyle = '#c8323a';
  ctx.fill();
  outline(ctx, 1.4);
  ctx.strokeStyle = GOLD;
  ctx.stroke();
  ctx.save();
  ctx.translate(19.5, -32.3);
  if (isMirrored(ctx)) ctx.scale(-1, 1);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 8px Arial, sans-serif';
  ctx.fillText(text, 0, 0);
  ctx.restore();
};

/** White silk scarf trailing behind and a shearling collar (drawn over the body outline). */
export const drawAviatorCollar = (ctx: Ctx, c: DrawContext) => {
  const top = c.def.build === 'tall' ? -104 : -66;
  ctx.save();
  ctx.translate(0, top + 66);
  const FUR = '#efe3cc';
  // Scarf tail flying out behind the back.
  fillStroke(ctx, P('M-14 -64 Q-36 -66 -54 -54 Q-46 -50 -40 -54 Q-50 -42 -60 -38 Q-40 -38 -22 -54 Z'), '#fbfbf7');
  stroke(ctx, 'M-24 -60 Q-38 -58 -46 -52', 1.2, '#d6d6d0');
  if (c.face.back) {
    fillStroke(ctx, P('M-26 -62 Q2 -72 30 -62 Q34 -54 30 -50 Q2 -58 -26 -50 Q-30 -56 -26 -62 Z'), FUR);
  } else {
    fillStroke(ctx, P('M-4 -66 Q-22 -72 -30 -60 Q-26 -50 -10 -48 Q-6 -56 -4 -66 Z'), FUR);
    fillStroke(ctx, P('M14 -66 Q32 -72 38 -58 Q32 -48 16 -48 Q14 -56 14 -66 Z'), FUR);
    // Fleece curls.
    stroke(ctx, 'M-22 -60 q2 -2 4 0 M-16 -55 q2 -2 4 0 M24 -60 q2 -2 4 0 M28 -54 q2 -2 4 0 M20 -55 q2 -2 4 0', 1.2, '#cdbb98');
  }
  ctx.restore();
};

// ------------------------------------------------------------------ held props (hand frame, hand at 0,0)

const vMark = (ctx: Ctx, x: number, y: number, color: string) => {
  ctx.fillStyle = color;
  ctx.fill(P(`M${x - 6} ${y - 5} L${x} ${y + 6} L${x + 6} ${y - 5} L${x + 3} ${y - 5} L${x} ${y + 1} L${x - 3} ${y - 5} Z`));
};

export const drawProp = (ctx: Ctx, c: DrawContext) => {
  const { prop } = c.def.colors;
  switch (c.def.holding) {
    case 'laptop':
      ctx.beginPath();
      ctx.roundRect(-4, -30, 34, 24, 3);
      ctx.fillStyle = '#c9ced6';
      ctx.fill();
      outline(ctx);
      ctx.stroke();
      vMark(ctx, 13, -18, prop);
      fillStroke(ctx, P('M-7 -6 L32 -6 L36 0 L-10 0 Z'), '#a9afb8');
      return;
    case 'bag':
      stroke(ctx, 'M-9 6 Q0 -12 9 6', 2.6);
      ctx.beginPath();
      ctx.roundRect(-15, 5, 30, 28, 3);
      ctx.fillStyle = '#f3e6b8';
      ctx.fill();
      outline(ctx);
      ctx.stroke();
      vMark(ctx, 0, 19, prop);
      return;
    case 'slingshot': {
      // Y-shaped wooden fork gripped in the hand; the band hangs slack, or is drawn back to a
      // pouch holding the shot while aiming (face.aim).
      const WOOD = '#8a5a2b';
      const pull = c.face.aim;
      const pouch = { x: 1 - pull * 36, y: -25 + pull * 2 };
      const band = '#b2412e';
      if (pull > 0) {
        stroke(ctx, `M-5 -26 L${pouch.x} ${pouch.y} M8 -26 L${pouch.x} ${pouch.y}`, 3.2);
        stroke(ctx, `M-5 -26 L${pouch.x} ${pouch.y} M8 -26 L${pouch.x} ${pouch.y}`, 1.6, band);
      }
      inkedLine(ctx, 'M1 16 L1 9 M1 -7 L1 -13 L-5 -26 M1 -13 L8 -26', 4, WOOD);
      if (pull > 0) {
        fillStroke(ctx, P(`M${pouch.x - 4} ${pouch.y - 3.5} Q${pouch.x + 4} ${pouch.y} ${pouch.x - 4} ${pouch.y + 3.5} Z`), '#4a3020');
        ctx.beginPath();
        ctx.arc(pouch.x + 1, pouch.y, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = '#3f7a3a';
        ctx.fill();
        outline(ctx, 1.2);
        ctx.stroke();
      } else {
        stroke(ctx, 'M-5 -26 Q1.5 -17 8 -26', 3.2);
        stroke(ctx, 'M-5 -26 Q1.5 -17 8 -26', 1.6, band);
      }
      return;
    }
    case 'stick':
      // A twig held up like a sword.
      inkedLine(ctx, 'M0 14 L4 -54 M3 -30 L14 -42', 4, '#8a5a2b');
      fillStroke(ctx, P('M14 -42 Q26 -50 28 -40 Q20 -34 14 -42 Z'), '#79bf6a');
      return;
    case 'snake': {
      // Held by the middle: the head rises on one side, the tail hangs on the other.
      inkedLine(ctx, 'M22 -22 C32 -10 18 -2 4 0 C-14 4 -20 18 -8 26 C6 34 4 46 -6 54', 7, '#6fb35f');
      fillStroke(ctx, P('M14 -26 C14 -38 34 -38 35 -26 C35 -18 18 -16 14 -26 Z'), '#6fb35f');
      ctx.beginPath();
      ctx.arc(27, -29, 2.2, 0, Math.PI * 2);
      ctx.fillStyle = '#262626';
      ctx.fill();
      stroke(ctx, 'M34 -24 L43 -22 M43 -22 L47 -25 M43 -22 L47 -19', 1.8, '#e0304a');
      return;
    }
    case 'brush':
      // Paintbrush pointing down at the work, colour on the tip.
      inkedLine(ctx, 'M-2 -20 L8 10', 3, '#c98b5a');
      fillStroke(ctx, P('M5 10 L11 8 L13 19 Z'), c.def.colors.prop);
      return;
    case 'chopsticks':
      // A dumpling pinched between two chopsticks.
      inkedLine(ctx, 'M-2 4 L22 -10 M-1 -2 L22 -14', 2, '#c0392b');
      fillStroke(ctx, P('M16 -14 C18 -24 34 -24 35 -13 C32 -7 20 -7 16 -14 Z'), '#fff3dc');
      stroke(ctx, 'M21 -19 L23 -14 M26 -20 L26 -15 M31 -19 L29 -14', 1.4, '#c9b48a');
      return;
    case 'spatula':
      inkedLine(ctx, 'M-4 -8 L20 14', 3.4, '#8a5a2b');
      fillStroke(ctx, P('M18 10 L24 8 L36 20 L26 30 L16 18 Z'), '#9aa3b0');
      return;
    case 'barechopsticks':
      inkedLine(ctx, 'M-2 4 L26 -8 M-1 -2 L26 -12', 2, '#c0392b');
      return;
    case 'meat':
      // A glazed slice of meat pinched between two chopsticks.
      inkedLine(ctx, 'M-2 4 L22 -8 M-1 -2 L22 -14', 2, '#c0392b');
      fillStroke(ctx, P('M16 -18 L34 -20 L36 -6 L18 -4 Z'), '#a8603a');
      stroke(ctx, 'M18 -9 L35 -11', 2.4, '#f0cfa0');
      return;
    case 'popcorn':
      fillStroke(ctx, P('M-13 -16 L13 -16 L9 14 L-9 14 Z'), '#ffffff');
      fillStroke(ctx, P('M-7 -16 L-1 -16 L-1 14 L-5 14 Z M5 -16 L10 -16 L7 14 L3 14 Z'), '#e0504a');
      for (const [x, y] of [[-9, -18], [-2, -21], [6, -20], [11, -17], [2, -26]] as const) {
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#fff1b8';
        ctx.fill();
        outline(ctx, 1.4);
        ctx.stroke();
      }
      return;
    case 'coffee':
      // A white mug of coffee with its handle toward the hand.
      stroke(ctx, 'M-9 -14 q-9 1 -8 8 q1 6 9 4', 3);
      fillStroke(ctx, P('M-10 -20 L14 -20 L11 6 L-7 6 Z'), '#ffffff');
      fillStroke(ctx, P('M-10 -20 Q2 -25 14 -20 Q2 -15 -10 -20 Z'), '#7a4a2e');
      return;
    case 'bun':
      // A round baked bun with a shiny top.
      fillStroke(ctx, P('M-15 -8 C-16 -28 18 -28 17 -8 C14 -2 -12 -2 -15 -8 Z'), '#e0a050');
      stroke(ctx, 'M-8 -15 Q-4 -20 2 -20', 2.4, '#f6d08a');
      return;
    case 'fork':
      // A fork with a twirl of spaghetti on it.
      inkedLine(ctx, 'M0 8 L2 -22', 2.6, '#c9ced6');
      fillStroke(ctx, P('M-9 -26 C-11 -38 15 -38 13 -26 C13 -18 -7 -18 -9 -26 Z'), '#f2cf6a');
      stroke(ctx, 'M-7 -29 Q2 -25 11 -29 M-7 -24 Q2 -20 11 -24 M6 -20 Q10 -12 5 -8', 1.6, '#c98f2e');
      return;
    case 'boba':
      inkedLine(ctx, 'M3 -18 L8 -34', 2.6, '#f2994a');
      fillStroke(ctx, P('M-10 -18 L10 -18 L7 10 L-7 10 Z'), '#ead7b8');
      ctx.fillStyle = '#4a2e1f';
      for (const [x, y] of [[-4, 4], [1, 5], [5, 3], [-2, 0], [3, -1]] as const) {
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      stroke(ctx, 'M-11 -18 H11', 2.6);
      return;
  }
};

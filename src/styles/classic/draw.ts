import { platform, type Ctx } from '../../render/platform.js';
import { shade } from '../../math.js';
import type { FaceState } from '../../engine/evaluate.js';
import type { HairStyle } from '../../script/schema.js';
import type { Part } from '../../rig/types.js';

export type Palette = Record<string, string>;

const OUTLINE_DARKEN = 0.5;
const LINE = 2.6;

const fillAndStroke = (ctx: Ctx, fill: string) => {
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = shade(fill, OUTLINE_DARKEN);
  ctx.lineWidth = LINE;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.stroke();
};

const drawFace = (ctx: Ctx, r: number, skin: string, face: FaceState) => {
  const cy = -r + 2;
  const ink = '#2a1d18';
  const { expression: ex } = face;

  // Nose bump on the facing side.
  ctx.beginPath();
  ctx.ellipse(r - 2, cy + 4, 6, 5, 0, -Math.PI / 2, Math.PI / 2);
  fillAndStroke(ctx, skin);

  // Blush.
  if (ex === 'happy' || ex === 'wink') {
    ctx.fillStyle = 'rgba(255, 110, 110, 0.35)';
    ctx.beginPath();
    ctx.ellipse(17, cy + 11, 7, 4, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const eyes = [
    { x: 4, near: false },
    { x: 19, near: true },
  ];
  const eyeRy = ex === 'surprised' ? 8.5 : 7;
  const eyeRx = ex === 'surprised' ? 6 : 5.2;
  for (const e of eyes) {
    const closed = ex === 'wink' && e.near ? 1 : face.blink;
    const ey = cy - 4;
    if (closed > 0.85) {
      ctx.beginPath();
      if (ex === 'happy' || ex === 'wink') ctx.arc(e.x, ey + 2, eyeRx, Math.PI * 1.1, Math.PI * 1.9);
      else {
        ctx.moveTo(e.x - eyeRx, ey);
        ctx.lineTo(e.x + eyeRx, ey);
      }
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2.4;
      ctx.stroke();
      continue;
    }
    const ry = eyeRy * (1 - closed);
    ctx.beginPath();
    ctx.ellipse(e.x, ey, eyeRx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.save();
    ctx.clip();
    ctx.beginPath();
    ctx.arc(e.x + 1.8, ey + 0.5, ex === 'surprised' ? 2.6 : 3.4, 0, Math.PI * 2);
    ctx.fillStyle = ink;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(e.x + 2.8, ey - 1, 1.1, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.restore();
  }

  // Brows: [inner y offset, outer y offset] relative to the default height.
  const brows: Record<string, [number, number]> = {
    neutral: [0, 0],
    happy: [-1, -1],
    sad: [-4, 2],
    angry: [4, -3],
    surprised: [-5, -5],
    scared: [-4, 2],
    thinking: [0, 0],
    wink: [-1, -1],
    fierce: [5, -4],
  };
  const [inner, outer] = brows[ex];
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2.6;
  eyes.forEach((e, i) => {
    const by = cy - 15;
    const lift = ex === 'thinking' && e.near ? -5 : 0;
    // The far eye's inner side is toward +x, the near eye's toward -x.
    const innerX = i === 0 ? e.x + 5 : e.x - 5;
    const outerX = i === 0 ? e.x - 5 : e.x + 5;
    ctx.beginPath();
    ctx.moveTo(innerX, by + inner + lift);
    ctx.lineTo(outerX, by + outer + lift);
    ctx.stroke();
  });

  // Mouth.
  const mx = 13;
  const my = cy + 15;
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = ink;
  const open = face.mouthOpen;
  if (open > 0.05) {
    const h = 2 + open * 8;
    const w = ex === 'surprised' ? 6 : 8;
    ctx.beginPath();
    if (ex === 'happy' || ex === 'wink') {
      ctx.moveTo(mx - w, my - 1);
      ctx.quadraticCurveTo(mx, my + h * 1.6, mx + w, my - 1);
      ctx.closePath();
    } else {
      ctx.ellipse(mx, my + 1, w * (0.7 + open * 0.2), h / 2 + 1, 0, 0, Math.PI * 2);
    }
    ctx.fillStyle = '#7a2a2a';
    ctx.fill();
    ctx.stroke();
    return;
  }
  ctx.beginPath();
  switch (ex) {
    case 'happy':
    case 'wink':
      ctx.moveTo(mx - 9, my - 2);
      ctx.quadraticCurveTo(mx, my + 8, mx + 9, my - 2);
      break;
    case 'sad':
      ctx.moveTo(mx - 7, my + 4);
      ctx.quadraticCurveTo(mx, my - 3, mx + 7, my + 4);
      break;
    case 'angry':
      ctx.moveTo(mx - 7, my + 2);
      ctx.lineTo(mx + 7, my + 1);
      break;
    case 'surprised':
      ctx.ellipse(mx, my + 1, 4.5, 6, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#7a2a2a';
      ctx.fill();
      break;
    case 'thinking':
      ctx.moveTo(mx - 4, my + 2);
      ctx.quadraticCurveTo(mx + 2, my + 3, mx + 7, my - 1);
      break;
    default:
      ctx.moveTo(mx - 6, my + 1);
      ctx.quadraticCurveTo(mx, my + 4, mx + 6, my + 1);
  }
  ctx.stroke();
};

const drawHair = (ctx: Ctx, r: number, color: string, style: HairStyle, layer: 'front' | 'back') => {
  if (style === 'bald') return;
  const cy = -r + 2;
  ctx.beginPath();
  if (layer === 'back') {
    if (style === 'long') {
      ctx.moveTo(-r + 2, cy - 10);
      ctx.quadraticCurveTo(-r - 10, cy + 40, -r + 4, cy + 62);
      ctx.lineTo(r - 18, cy + 62);
      ctx.quadraticCurveTo(r - 4, cy + 30, r - 8, cy);
      ctx.closePath();
      fillAndStroke(ctx, color);
    } else if (style === 'bun') {
      ctx.arc(-r + 4, cy - r + 6, 14, 0, Math.PI * 2);
      fillAndStroke(ctx, color);
    }
    return;
  }
  switch (style) {
    case 'spiky': {
      ctx.moveTo(-r - 2, cy + 6);
      const spikes = 6;
      for (let i = 0; i <= spikes; i++) {
        const a = Math.PI * (1.05 + (i / spikes) * 0.95);
        const rr = i % 2 === 0 ? r + 14 : r + 2;
        ctx.lineTo(Math.cos(a) * rr, cy + Math.sin(a) * rr);
      }
      ctx.lineTo(r - 4, cy - 10);
      ctx.quadraticCurveTo(0, cy - r + 14, -r + 6, cy + 4);
      ctx.closePath();
      break;
    }
    default: {
      // Cap covering the top and back of the head with a fringe toward the face.
      ctx.moveTo(-r - 1, cy + 8);
      ctx.bezierCurveTo(-r - 4, cy - r - 8, r + 6, cy - r - 10, r + 1, cy - 8);
      ctx.quadraticCurveTo(r - 8, cy - 16, 6, cy - 18);
      ctx.quadraticCurveTo(-8, cy - 12, -r + 8, cy + 10);
      ctx.closePath();
    }
  }
  fillAndStroke(ctx, color);
};

export const drawPart = (
  ctx: Ctx,
  part: Part,
  palette: Palette,
  face: FaceState,
  hair: HairStyle,
) => {
  const base = palette[part.fill] ?? part.fill;
  const fill = part.darken ? shade(base, part.darken) : base;
  const s = part.shape;
  switch (s.kind) {
    case 'capsule': {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, s.length);
      ctx.lineCap = 'round';
      ctx.lineWidth = s.width + LINE * 2;
      ctx.strokeStyle = shade(fill, OUTLINE_DARKEN);
      ctx.stroke();
      ctx.lineWidth = s.width;
      ctx.strokeStyle = fill;
      ctx.stroke();
      return;
    }
    case 'circle':
      ctx.beginPath();
      ctx.arc(s.cx ?? 0, s.cy ?? 0, s.r, 0, Math.PI * 2);
      fillAndStroke(ctx, fill);
      return;
    case 'ellipse':
      ctx.beginPath();
      ctx.ellipse(s.cx ?? 0, s.cy ?? 0, s.rx, s.ry, 0, 0, Math.PI * 2);
      fillAndStroke(ctx, fill);
      return;
    case 'roundRect':
      ctx.beginPath();
      ctx.roundRect(s.x, s.y, s.w, s.h, s.r);
      fillAndStroke(ctx, fill);
      return;
    case 'path': {
      const path = platform().createPath(s.d);
      ctx.fillStyle = fill;
      ctx.fill(path);
      ctx.strokeStyle = shade(fill, OUTLINE_DARKEN);
      ctx.lineWidth = LINE;
      ctx.stroke(path);
      return;
    }
    case 'face':
      drawFace(ctx, s.radius, palette.skin, face);
      return;
    case 'hair':
      drawHair(ctx, s.radius, fill, hair, s.layer);
      return;
  }
};

import type { Ctx } from '../../render/platform.js';
import { shade } from '../../math.js';
import { outline } from '../peg/ink.js';
import { pegStyle } from '../peg/index.js';
import { INK, LINE } from '../peg/rig.js';
import type { CharacterStyle } from '../types.js';
import { pixelClips } from './clips.js';
import { LEG, pixelRig } from './rig.js';

/** A stubby leg in the pants colour ending in a rounded shoe; drawn in the foot bone frame (sole at 0). */
const drawFoot = (ctx: Ctx, pants: string, shoes: string) => {
  ctx.beginPath();
  ctx.rect(-5, -LEG - 4, 10, LEG);
  ctx.fillStyle = pants;
  ctx.fill();
  outline(ctx);
  ctx.stroke();
  ctx.beginPath();
  ctx.roundRect(-7, -8, 17, 8, [4, 5, 1, 1]);
  ctx.fillStyle = shoes;
  ctx.fill();
  ctx.stroke();
  // Toe glint.
  ctx.fillStyle = shade(shoes, -0.45);
  ctx.fillRect(3, -6.5, 4, 2);
};

/**
 * 16-bit pixel RPG: the peg doll on two stubby legs, rendered on a coarse pixel grid
 * (see `pixel`) with a 15-bit colour palette, stepped motion and RPG dialog windows.
 */
export const pixelStyle: CharacterStyle = {
  ...pegStyle,
  name: 'pixel',
  rig: pixelRig,
  clips: pixelClips,
  locomotion: { walkSpeed: 110, runSpeed: 280, walkStride: 80, runStride: 150 },
  // Sprite animation runs at about 12 poses per second.
  hold: 2,
  bubble: { ...pegStyle.bubble, offset: 84 + LEG, stroke: '#ffffff' },
  ink: { color: INK, width: LINE * 1.4 },
  pixel: { size: 4 },
  drawPart: (ctx, part, c) => {
    if (part.shape.kind === 'custom' && part.shape.name === 'foot') drawFoot(ctx, c.def.colors.pants, c.def.colors.shoes);
    else pegStyle.drawPart(ctx, part, c);
  },
};

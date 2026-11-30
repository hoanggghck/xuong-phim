import { humanoidClips } from '../../clips/humanoid-clips.js';
import { humanoid } from '../../rig/humanoid.js';
import type { CharacterStyle } from '../types.js';
import { drawPart } from './draw.js';

/** The original jointed humanoid with arms and legs. */
export const classicStyle: CharacterStyle = {
  name: 'classic',
  rig: humanoid,
  clips: {
    ...humanoidClips,
    // Classic has no dedicated clips for these; reuse close matches.
    tremble: humanoidClips.shakeHead,
    startle: humanoidClips.jump,
  },
  locomotion: { walkSpeed: 150, runSpeed: 380, walkStride: 150, runStride: 270 },
  hold: 1,
  breathingBone: 'torso',
  bubble: { bone: 'head', offset: 70, radius: 18, lineWidth: 3, stroke: '#2a2a2a', fontWeight: '600' },
  drawPart: (ctx, part, c) => drawPart(ctx, part, c.def.colors, c.face, c.def.hair),
};

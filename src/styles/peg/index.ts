import type { CharacterStyle } from '../types.js';
import { pegClips } from './clips.js';
import { drawPegPart } from './draw.js';
import { INK, LINE, pegRig } from './rig.js';

/** Peg doll: round head, tube body, floating hands, thick ink outline. Smooth by default; set video.hold for Animate-style held frames. */
export const pegStyle: CharacterStyle = {
  name: 'peg',
  rig: pegRig,
  clips: pegClips,
  locomotion: { walkSpeed: 120, runSpeed: 300, walkStride: 110, runStride: 200 },
  hold: 1,
  breathingBone: 'body',
  bubble: { bone: 'head', offset: 72, radius: 14, lineWidth: LINE, stroke: INK, fontWeight: '800' },
  ink: { color: INK, width: LINE },
  drawPart: drawPegPart,
  basePose: (def) => {
    // Hands sit just outside the body, whose width depends on the build.
    const spread = def.build === 'round' ? 5 : def.build === 'slim' ? -4 : 0;
    return { handF: { x: spread }, handB: { x: -spread } };
  },
};

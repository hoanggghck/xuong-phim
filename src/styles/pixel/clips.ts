import type { Clip } from '../../clips/clip.js';
import { pegClips } from '../peg/clips.js';

/**
 * Peg clips plus foot tracks. Feet step in two beats like a 16-bit walk cycle:
 * one foot forward and planted while the other lifts and passes.
 */

type Tracks = Clip['tracks'];

const withFeet = (clip: Clip, feet: Tracks): Clip => ({ ...clip, tracks: { ...clip.tracks, ...feet } });

const stride = (reach: number, lift: number): Tracks => ({
  footF: {
    x: [[0, reach], [0.5, -reach], [1, reach]],
    y: [[0, 0], [0.5, 0], [0.75, -lift], [1, 0]],
  },
  footB: {
    x: [[0, -reach], [0.5, reach], [1, -reach]],
    y: [[0, 0], [0.25, -lift], [0.5, 0], [1, 0]],
  },
});

export const pixelClips: Record<string, Clip> = {
  ...pegClips,
  walk: withFeet(pegClips.walk, stride(7, 5)),
  run: withFeet(pegClips.run, stride(12, 9)),
  // Feet tuck up in the air, land apart.
  jump: withFeet(pegClips.jump, {
    footF: { x: [[0, 0], [0.45, 3], [0.85, 2], [1, 0]], y: [[0, 0], [0.25, 0], [0.45, -7], [0.7, -6], [0.85, 0], [1, 0]] },
    footB: { x: [[0, 0], [0.45, -3], [0.85, -2], [1, 0]], y: [[0, 0], [0.25, 0], [0.45, -5], [0.7, -4], [0.85, 0], [1, 0]] },
  }),
  startle: withFeet(pegClips.startle, {
    footF: { y: [[0, 0], [0.15, -6], [0.35, 0], [1, 0]] },
    footB: { y: [[0, 0], [0.15, -4], [0.35, 0], [1, 0]] },
  }),
  // Feet stick out forward, as if sitting on the floor.
  sit: withFeet(pegClips.sit, {
    footF: { x: [[0, 8], [1, 8]] },
    footB: { x: [[0, 12], [1, 12]] },
  }),
  // Wide power stance.
  haki: withFeet(pegClips.haki, {
    footF: { x: [[0, 5], [1, 5]] },
    footB: { x: [[0, -5], [1, -5]] },
  }),
  armament: withFeet(pegClips.armament, {
    footF: { x: [[0, 6], [1, 6]] },
    footB: { x: [[0, -6], [1, -6]] },
  }),
};

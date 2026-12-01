import type { RigDef } from '../../rig/types.js';
import { pegRig } from '../peg/rig.js';

/** Height of the stubby legs under the peg body: the body rides this much above the feet line. */
export const LEG = 14;
/** Feet rest a little apart, under the front and back of the body. */
export const FOOT_F_X = 10;
export const FOOT_B_X = -9;

const foot = (name: string, x: number, z: number) => ({
  name,
  parent: 'root',
  x,
  y: 0,
  rotation: 0,
  parts: [{ shape: { kind: 'custom' as const, name: 'foot' }, fill: 'shoes', z }],
});

/**
 * Chibi RPG sprite: the peg doll lifted onto two short legs. Feet hang from the
 * root (not the body), so leaning and bobbing never drag them off the ground.
 */
export const pixelRig: RigDef = {
  name: 'pixel',
  height: pegRig.height + LEG,
  bones: [
    ...pegRig.bones.map((b) => (b.name === 'body' ? { ...b, y: -LEG } : b)),
    foot('footB', FOOT_B_X, 1.4),
    foot('footF', FOOT_F_X, 1.6),
  ],
};

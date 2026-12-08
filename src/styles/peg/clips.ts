import type { Clip } from '../../clips/clip.js';

/**
 * Clips for the peg rig. Values are deltas from rest; hands move by x/y offsets
 * (they float, there are no arms). Authored facing right: positive body rotation
 * leans forward. Timing follows Animate-style presets and is meant to be played
 * with held frames (see CharacterStyle.hold).
 */

const loop = (name: string, duration: number, tracks: Clip['tracks']): Clip => ({ name, duration, loop: true, tracks });
const once = (name: string, duration: number, tracks: Clip['tracks']): Clip => ({ name, duration, loop: false, tracks });

export const pegClips: Record<string, Clip> = {
  idle: loop('idle', 2.4, {
    body: { sy: [[0, 0], [0.5, 0.02], [1, 0]] },
    head: { rot: [[0, 0], [0.5, 2], [1, 0]] },
    handF: { y: [[0, 0], [0.5, -2], [1, 0]] },
    handB: { y: [[0, 0], [0.5, -1.5], [1, 0]] },
  }),

  // One stride; the body bobs twice per cycle, leans slightly and slides (no legs).
  walk: loop('walk', 1, {
    body: { y: [[0, 0], [0.25, -5], [0.5, 0], [0.75, -5], [1, 0]], rot: [[0, 4], [1, 4]] },
    head: { rot: [[0, -2], [0.25, 0], [0.5, -2], [0.75, 0], [1, -2]] },
    handF: { x: [[0, -5], [0.5, 5], [1, -5]], y: [[0, 0], [0.25, -3], [0.5, 0], [0.75, -3], [1, 0]] },
    handB: { x: [[0, 5], [0.5, -5], [1, 5]], y: [[0, -2], [0.25, 0], [0.5, -2], [0.75, 0], [1, -2]] },
  }),

  run: loop('run', 1, {
    body: { y: [[0, 0], [0.25, -10], [0.5, 0], [0.75, -10], [1, 0]], rot: [[0, 10], [1, 10]] },
    head: { rot: [[0, -6], [1, -6]] },
    handF: { x: [[0, -10], [0.5, 10], [1, -10]], y: [[0, -8], [0.25, -14], [0.5, -8], [0.75, -14], [1, -8]] },
    handB: { x: [[0, 10], [0.5, -10], [1, 10]], y: [[0, -8], [0.25, -2], [0.5, -8], [0.75, -2], [1, -8]] },
  }),

  // Hand raised beside the head, wiggling.
  wave: loop('wave', 0.5, {
    handF: { x: [[0, 8], [0.5, 13], [1, 8]], y: [[0, -44], [0.5, -49], [1, -44]] },
    head: { rot: [[0, -3], [1, -3]] },
  }),

  // 20 degree head nods (Animate preset), positive tips the face down.
  nod: loop('nod', 0.75, {
    head: { rot: [[0, 0], [0.35, 18], [0.7, -2], [1, 0]] },
  }),

  shakeHead: loop('shakeHead', 0.6, {
    head: { x: [[0, 0], [0.25, -3], [0.75, 3], [1, 0]], rot: [[0, 0], [0.25, -6], [0.75, 6], [1, 0]] },
  }),

  jump: once('jump', 1, {
    root: { y: [[0, 0], [0.2, 0], [0.45, -80], [0.6, -80], [0.85, 0], [1, 0]] },
    body: { sy: [[0, 0], [0.18, -0.14], [0.3, 0.1], [0.6, 0.04], [0.85, 0], [0.9, -0.12], [1, 0]] },
    handF: { x: [[0, 0], [0.4, 6], [0.9, 0]], y: [[0, 0], [0.2, 6], [0.4, -34], [0.7, -30], [0.9, 4], [1, 0]] },
    handB: { x: [[0, 0], [0.4, -4], [0.9, 0]], y: [[0, 0], [0.2, 6], [0.4, -30], [0.7, -26], [0.9, 4], [1, 0]] },
  }),

  cheer: loop('cheer', 0.5, {
    body: { y: [[0, 0], [0.5, -4], [1, 0]] },
    handF: { x: [[0, 12], [1, 12]], y: [[0, -84], [0.5, -74], [1, -84]] },
    handB: { x: [[0, -2], [1, -2]], y: [[0, -74], [0.5, -86], [1, -74]] },
    head: { rot: [[0, -6], [1, -6]] },
  }),

  // Hand under the chin.
  think: loop('think', 2, {
    handF: { x: [[0, -10], [1, -10]], y: [[0, -28], [0.5, -30], [1, -28]] },
    head: { rot: [[0, -6], [0.5, -8], [1, -6]] },
  }),

  gesture: loop('gesture', 1.2, {
    handF: { x: [[0, 10], [0.3, 16], [0.6, 8], [1, 10]], y: [[0, -14], [0.3, -20], [0.6, -12], [1, -14]] },
  }),

  // No legs: sitting reads as a settled squash.
  sit: loop('sit', 1, {
    body: { sy: [[0, -0.1], [1, -0.1]] },
    handF: { y: [[0, 4], [1, 4]] },
    handB: { y: [[0, 4], [1, 4]] },
  }),

  // Jittery shiver; reads best with held frames.
  tremble: loop('tremble', 0.4, {
    root: { x: [[0, 0], [0.2, 2.5], [0.4, -2], [0.6, 1.5], [0.8, -2.5], [1, 0]] },
    handF: { y: [[0, 2], [1, 2]] },
    handB: { y: [[0, 2], [1, 2]] },
  }),

  // Both hands over the ears: the front hand on the near ear, the back one past the far cheek.
  coverEars: loop('coverEars', 1, {
    handF: { x: [[0, -55], [1, -55]], y: [[0, -58], [0.5, -59], [1, -58]] },
    handB: { x: [[0, 61], [1, 61]], y: [[0, -54], [0.5, -55], [1, -54]] },
  }),

  // Arms folded over the chest.
  crossArms: loop('crossArms', 2, {
    handF: { x: [[0, -26], [1, -26]], y: [[0, -14], [0.5, -16], [1, -14]] },
    handB: { x: [[0, 26], [1, 26]], y: [[0, -20], [0.5, -22], [1, -20]] },
    head: { rot: [[0, -4], [1, -4]] },
  }),

  // Front hand brings what it holds up to the mouth.
  eat: loop('eat', 1, {
    handF: { x: [[0, -32], [1, -32]], y: [[0, -40], [0.5, -42], [1, -40]] },
    head: { rot: [[0, 3], [1, 3]] },
  }),

  // Front hand slides slowly forward (2.4 s) around someone in front, and stays there.
  hug: loop('hug', 40, {
    handF: { x: [[0, 0], [0.06, 42], [1, 42]], y: [[0, 0], [0.03, -8], [0.06, -2], [1, -2]] },
    handB: { x: [[0, 0], [0.06, 34], [1, 34]] },
    head: { x: [[0, 0], [0.06, 5], [1, 5]] },
  }),

  // Both hands thrown up and held there (for a freeze frame).
  hooray: loop('hooray', 1, {
    handF: { x: [[0, 14], [1, 14]], y: [[0, -86], [1, -86]] },
    handB: { x: [[0, -12], [1, -12]], y: [[0, -86], [1, -86]] },
    head: { rot: [[0, -8], [1, -8]] },
  }),

  // Haki release: fists pulled down to the hips, body squashed and shaking with power.
  haki: loop('haki', 0.24, {
    root: { x: [[0, 0], [0.25, 1.6], [0.5, -1.2], [0.75, 1], [1, 0]] },
    body: { sy: [[0, -0.05], [0.5, -0.03], [1, -0.05]], rot: [[0, 3], [1, 3]] },
    head: { rot: [[0, 5], [0.5, 4], [1, 5]] },
    handF: { x: [[0, -2], [1, -2]], y: [[0, 10], [0.5, 9], [1, 10]] },
    handB: { x: [[0, 2], [1, 2]], y: [[0, 10], [0.5, 11], [1, 10]] },
  }),

  // Observation haki: hovering slightly, still and focused, hands open and a little forward.
  observe: loop('observe', 2, {
    root: { y: [[0, -4], [0.5, -8], [1, -4]] },
    head: { rot: [[0, -3], [0.5, -4], [1, -3]] },
    handF: { x: [[0, 5], [1, 5]], y: [[0, -8], [0.5, -11], [1, -8]] },
    handB: { x: [[0, -3], [1, -3]], y: [[0, -8], [0.5, -10], [1, -8]] },
  }),

  // Armament haki: front fist raised and ready, guard hand tucked in, steady fighting stance.
  armament: loop('armament', 1.6, {
    body: { rot: [[0, 5], [1, 5]], sy: [[0, -0.03], [0.5, -0.01], [1, -0.03]] },
    head: { rot: [[0, 3], [1, 3]] },
    handF: { x: [[0, 12], [0.5, 13], [1, 12]], y: [[0, -18], [0.5, -20], [1, -18]] },
    handB: { x: [[0, 14], [1, 14]], y: [[0, -10], [0.5, -12], [1, -10]] },
  }),

  // Slingshot draw, played over the aim window (normalized): raise the fork to eye level in the
  // front hand, then pull the band back to the cheek with the back hand (hidden behind the head).
  aim: once('aim', 1, {
    body: { rot: [[0, 0], [0.3, 5], [1, 7]], sy: [[0, 0], [0.3, -0.03], [1, -0.04]] },
    head: { rot: [[0, 0], [0.3, 3], [1, 4]] },
    handF: { x: [[0, 0], [0.3, 18], [1, 20]], y: [[0, 0], [0.3, -40], [1, -40]] },
    handB: { x: [[0, 0], [0.3, 70], [1, 48]], y: [[0, 0], [0.3, -36], [1, -54]] },
  }),

  // Release: the fork jerks forward, the pulling hand snaps through, then everything settles.
  recoil: once('recoil', 0.45, {
    body: { rot: [[0, 7], [0.25, 10], [1, 0]], sy: [[0, -0.04], [0.25, 0.03], [1, 0]] },
    head: { rot: [[0, 4], [0.25, -4], [1, 0]] },
    handF: { x: [[0, 20], [0.2, 28], [1, 0]], y: [[0, -40], [0.2, -44], [1, 0]] },
    handB: { x: [[0, 48], [0.15, 66], [1, 0]], y: [[0, -54], [0.15, -40], [1, 0]] },
  }),

  // Quick hop with hands flying up, then settle.
  startle: once('startle', 0.7, {
    root: { y: [[0, 0], [0.15, -22], [0.35, 0], [1, 0]] },
    body: { sy: [[0, 0], [0.15, 0.1], [0.35, -0.08], [0.5, 0], [1, 0]] },
    handF: { x: [[0, 0], [0.15, 6], [0.6, 0]], y: [[0, 0], [0.15, -40], [0.5, -10], [1, 0]] },
    handB: { x: [[0, 0], [0.15, -6], [0.6, 0]], y: [[0, 0], [0.15, -36], [0.5, -8], [1, 0]] },
    head: { rot: [[0, 0], [0.15, -8], [0.5, 0], [1, 0]] },
  }),
};

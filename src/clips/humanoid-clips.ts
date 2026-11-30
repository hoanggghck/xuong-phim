import type { Clip } from './clip.js';

/**
 * Built-in clips for the humanoid rig. Values are deltas from the rest pose,
 * authored for a character facing right: negative rotation swings a limb forward.
 */

export const idle: Clip = {
  name: 'idle',
  duration: 3,
  loop: true,
  tracks: {
    torso: { sy: [[0, 0], [0.5, 0.025], [1, 0]], rot: [[0, 0], [0.5, -1.5], [1, 0]] },
    head: { rot: [[0, 0], [0.5, 2], [1, 0]] },
    upperArmL: { rot: [[0, 0], [0.5, 3], [1, 0]] },
    upperArmR: { rot: [[0, 0], [0.5, -3], [1, 0]] },
    forearmL: { rot: [[0, -6], [0.5, -10], [1, -6]] },
    forearmR: { rot: [[0, -6], [0.5, -10], [1, -6]] },
  },
};

/** One full stride (two steps). Phase is driven by distance travelled. */
export const walk: Clip = {
  name: 'walk',
  duration: 1,
  loop: true,
  tracks: {
    hips: { y: [[0, 0], [0.25, -5], [0.5, 0], [0.75, -5], [1, 0]] },
    torso: { rot: [[0, -4], [1, -4]] },
    head: { rot: [[0, 2], [0.25, 0], [0.5, 2], [0.75, 0], [1, 2]] },
    thighR: { rot: [[0, -28], [0.5, 26], [1, -28]] },
    shinR: { rot: [[0, 2], [0.45, 8], [0.7, 55], [0.9, 10], [1, 2]] },
    footR: { rot: [[0, 18], [0.15, 0], [0.5, -12], [0.7, 0], [1, 18]] },
    thighL: { rot: [[0, 26], [0.5, -28], [1, 26]] },
    shinL: { rot: [[0, 8], [0.2, 55], [0.4, 10], [0.5, 2], [0.95, 8], [1, 8]] },
    footL: { rot: [[0, -12], [0.2, 0], [0.5, 18], [0.65, 0], [1, -12]] },
    upperArmR: { rot: [[0, 22], [0.5, -26], [1, 22]] },
    forearmR: { rot: [[0, -10], [0.5, -35], [1, -10]] },
    upperArmL: { rot: [[0, -26], [0.5, 22], [1, -26]] },
    forearmL: { rot: [[0, -35], [0.5, -10], [1, -35]] },
  },
};

export const run: Clip = {
  name: 'run',
  duration: 1,
  loop: true,
  tracks: {
    hips: { y: [[0, 2], [0.25, -12], [0.5, 2], [0.75, -12], [1, 2]] },
    torso: { rot: [[0, -12], [1, -12]] },
    head: { rot: [[0, 8], [1, 8]] },
    thighR: { rot: [[0, -50], [0.5, 35], [1, -50]] },
    shinR: { rot: [[0, 20], [0.4, 15], [0.7, 100], [1, 20]] },
    thighL: { rot: [[0, 35], [0.5, -50], [1, 35]] },
    shinL: { rot: [[0, 15], [0.2, 100], [0.5, 20], [0.9, 15], [1, 15]] },
    upperArmR: { rot: [[0, 45], [0.5, -50], [1, 45]] },
    forearmR: { rot: [[0, -70], [0.5, -90], [1, -70]] },
    upperArmL: { rot: [[0, -50], [0.5, 45], [1, -50]] },
    forearmL: { rot: [[0, -90], [0.5, -70], [1, -90]] },
  },
};

export const wave: Clip = {
  name: 'wave',
  duration: 0.6,
  loop: true,
  tracks: {
    // Arm raised forward of the face, forearm swinging around vertical.
    upperArmR: { rot: [[0, -100], [1, -100]] },
    forearmR: { rot: [[0, -80], [0.5, -30], [1, -80]] },
    head: { rot: [[0, -4], [1, -4]] },
  },
};

export const nod: Clip = {
  name: 'nod',
  duration: 0.8,
  loop: true,
  tracks: {
    head: { rot: [[0, 0], [0.35, 14], [0.7, -2], [1, 0]] },
  },
};

export const shakeHead: Clip = {
  name: 'shakeHead',
  duration: 0.7,
  loop: true,
  tracks: {
    head: { sx: [[0, 0], [0.25, -0.12], [0.75, 0.12], [1, 0]], rot: [[0, 0], [0.25, -5], [0.75, 5], [1, 0]] },
  },
};

/** Non-looping: crouch, launch, land. Root y drives the airborne arc. */
export const jump: Clip = {
  name: 'jump',
  duration: 1.1,
  loop: false,
  tracks: {
    root: { y: [[0, 0], [0.25, 0], [0.45, -95], [0.62, -95], [0.82, 0], [1, 0]] },
    hips: { y: [[0, 0], [0.22, 18], [0.32, -2], [0.82, -2], [0.9, 16], [1, 0]] },
    torso: { rot: [[0, 0], [0.22, -18], [0.35, 4], [0.82, 0], [0.9, -12], [1, 0]] },
    thighR: { rot: [[0, 0], [0.22, -45], [0.35, 5], [0.5, -30], [0.82, -5], [0.9, -40], [1, 0]] },
    shinR: { rot: [[0, 0], [0.22, 80], [0.35, 5], [0.5, 50], [0.82, 10], [0.9, 70], [1, 0]] },
    thighL: { rot: [[0, 0], [0.22, -40], [0.35, 10], [0.5, -20], [0.82, 0], [0.9, -35], [1, 0]] },
    shinL: { rot: [[0, 0], [0.22, 75], [0.35, 5], [0.5, 60], [0.82, 10], [0.9, 65], [1, 0]] },
    footR: { rot: [[0, 0], [0.22, -30], [0.35, 25], [0.82, 0], [0.9, -25], [1, 0]] },
    footL: { rot: [[0, 0], [0.22, -30], [0.35, 25], [0.82, 0], [0.9, -25], [1, 0]] },
    upperArmR: { rot: [[0, 0], [0.22, 40], [0.4, -125], [0.65, -115], [0.85, 20], [1, 0]] },
    upperArmL: { rot: [[0, 0], [0.22, 35], [0.4, -150], [0.65, -140], [0.85, 20], [1, 0]] },
    forearmR: { rot: [[0, 0], [0.4, -10], [1, 0]] },
    forearmL: { rot: [[0, 0], [0.4, -10], [1, 0]] },
  },
};

/** Both arms up, small bounce: celebrating. */
export const cheer: Clip = {
  name: 'cheer',
  duration: 0.5,
  loop: true,
  tracks: {
    hips: { y: [[0, 0], [0.5, 6], [1, 0]] },
    upperArmR: { rot: [[0, -125], [0.5, -115], [1, -125]] },
    upperArmL: { rot: [[0, -150], [0.5, -165], [1, -150]] },
    forearmR: { rot: [[0, -40], [0.5, -20], [1, -40]] },
    forearmL: { rot: [[0, 10], [0.5, -20], [1, 10]] },
    head: { rot: [[0, -8], [1, -8]] },
  },
};

/** Hand-to-chin thinking pose. */
export const think: Clip = {
  name: 'think',
  duration: 2,
  loop: true,
  tracks: {
    upperArmR: { rot: [[0, -36], [1, -36]] },
    forearmR: { rot: [[0, -146], [1, -146]] },
    upperArmL: { rot: [[0, -10], [1, -10]] },
    forearmL: { rot: [[0, -95], [1, -95]] },
    head: { rot: [[0, -8], [0.5, -12], [1, -8]] },
  },
};

/** Gesture while talking: forearm emphasises speech. */
export const gesture: Clip = {
  name: 'gesture',
  duration: 1.2,
  loop: true,
  tracks: {
    upperArmR: { rot: [[0, -30], [0.5, -45], [1, -30]] },
    forearmR: { rot: [[0, -60], [0.3, -85], [0.6, -55], [1, -60]] },
  },
};

export const sit: Clip = {
  name: 'sit',
  duration: 1,
  loop: true,
  tracks: {
    hips: { y: [[0, 44], [1, 44]] },
    thighR: { rot: [[0, -88], [1, -88]] },
    thighL: { rot: [[0, -84], [1, -84]] },
    shinR: { rot: [[0, 88], [1, 88]] },
    shinL: { rot: [[0, 84], [1, 84]] },
    footR: { rot: [[0, 0], [1, 0]] },
    footL: { rot: [[0, 0], [1, 0]] },
    upperArmR: { rot: [[0, -25], [1, -25]] },
    forearmR: { rot: [[0, -40], [1, -40]] },
  },
};

export const humanoidClips: Record<string, Clip> = {
  idle,
  walk,
  run,
  wave,
  nod,
  shakeHead,
  jump,
  cheer,
  think,
  gesture,
  sit,
};

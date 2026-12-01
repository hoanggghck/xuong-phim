import type { RigDef } from '../../rig/types.js';

/**
 * Peg-doll proportions. Everything derives from D = head width (60 px at scale 1):
 * total height 2.2 D, body 1.1 D, outline 0.045 D. No neck, no legs, no arms —
 * round hands float beside the body. Three-quarter view facing right.
 */
export const D = 60;
export const BODY_H = 1.1 * D; // 66
export const BODY_W = 0.8 * D; // 48
/** Extra body height of the "tall" build: the head rides this much higher. */
export const TALL_LIFT = 30;
export const INK = '#262626';
export const LINE = 0.045 * D; // 2.7
export const HAND_R = 8;

export const HAND_F_REST = { x: 30, y: -34 };
export const HAND_B_REST = { x: -30, y: -38 };

const custom = (name: string) => ({ kind: 'custom' as const, name });

export const pegRig: RigDef = {
  name: 'peg',
  height: 2.2 * D,
  bones: [
    { name: 'root', x: 0, y: 0, rotation: 0, parts: [] },
    // Pivot at the bottom of the body so leaning tips the whole doll from its base.
    {
      name: 'body',
      parent: 'root',
      x: 0,
      y: 0,
      rotation: 0,
      parts: [{ shape: custom('body'), fill: 'shirt', z: 2 }],
    },
    // Pivot where the chin meets the body.
    {
      name: 'head',
      parent: 'body',
      x: 0,
      y: -BODY_H,
      rotation: 0,
      parts: [
        { shape: custom('hairBack'), fill: 'hair', z: 1 },
        { shape: custom('ear'), fill: 'skin', z: 3 },
        { shape: custom('head'), fill: 'skin', z: 4 },
        { shape: custom('face'), fill: 'skin', z: 5 },
        { shape: custom('hairFront'), fill: 'hair', z: 6 },
      ],
    },
    {
      name: 'handB',
      parent: 'body',
      x: HAND_B_REST.x,
      y: HAND_B_REST.y,
      rotation: 0,
      parts: [{ shape: custom('hand'), fill: 'skin', z: 0 }],
    },
    {
      name: 'handF',
      parent: 'body',
      x: HAND_F_REST.x,
      y: HAND_F_REST.y,
      rotation: 0,
      parts: [
        { shape: custom('hand'), fill: 'skin', z: 7 },
        { shape: custom('prop'), fill: 'skin', z: 8 },
      ],
    },
  ],
};

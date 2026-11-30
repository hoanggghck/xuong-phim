import type { BoneDef, RigDef } from './types.js';

const THIGH = 48;
const SHIN = 46;
const UPPER_ARM = 36;
const FOREARM = 32;
const TORSO = 64;
const HEAD_R = 30;
const HIP_HEIGHT = THIGH + SHIN + 6;

const leg = (side: 'L' | 'R', z: number, darken: number): BoneDef[] => [
  {
    name: `thigh${side}`,
    parent: 'hips',
    x: 0,
    y: 0,
    rotation: 0,
    parts: [{ shape: { kind: 'capsule', length: THIGH, width: 20 }, fill: 'pants', z, darken }],
  },
  {
    name: `shin${side}`,
    parent: `thigh${side}`,
    x: 0,
    y: THIGH,
    rotation: 0,
    parts: [{ shape: { kind: 'capsule', length: SHIN, width: 17 }, fill: 'pants', z, darken }],
  },
  {
    name: `foot${side}`,
    parent: `shin${side}`,
    x: 0,
    y: SHIN,
    rotation: 0,
    parts: [
      {
        shape: { kind: 'roundRect', x: -8, y: -2, w: 26, h: 10, r: 5 },
        fill: 'shoes',
        z: z + 0.1,
        darken,
      },
    ],
  },
];

const arm = (side: 'L' | 'R', z: number, darken: number, rest: number): BoneDef[] => [
  {
    name: `upperArm${side}`,
    parent: 'torso',
    x: 0,
    y: -TORSO + 10,
    rotation: rest,
    parts: [{ shape: { kind: 'capsule', length: UPPER_ARM, width: 15 }, fill: 'shirt', z, darken }],
  },
  {
    name: `forearm${side}`,
    parent: `upperArm${side}`,
    x: 0,
    y: UPPER_ARM,
    rotation: 0,
    parts: [
      { shape: { kind: 'capsule', length: FOREARM, width: 12 }, fill: 'skin', z, darken },
      { shape: { kind: 'circle', cx: 0, cy: FOREARM + 2, r: 7.5 }, fill: 'skin', z: z + 0.1, darken },
    ],
  },
];

/**
 * Built-in cartoon humanoid in a three-quarter side view facing right.
 * The root sits on the ground between the feet; "L" limbs are on the far side.
 */
export const humanoid: RigDef = {
  name: 'humanoid',
  height: HIP_HEIGHT + TORSO + HEAD_R * 2 + 4,
  bones: [
    { name: 'root', x: 0, y: 0, rotation: 0, parts: [] },
    { name: 'hips', parent: 'root', x: 0, y: -HIP_HEIGHT, rotation: 0, parts: [] },
    ...leg('L', 1, 0.18),
    ...arm('L', 2, 0.18, 8),
    {
      name: 'torso',
      parent: 'hips',
      x: 0,
      y: 4,
      rotation: 0,
      parts: [
        {
          shape: { kind: 'roundRect', x: -19, y: -TORSO, w: 38, h: TORSO + 4, r: 16 },
          fill: 'shirt',
          z: 4,
        },
      ],
    },
    ...leg('R', 3, 0),
    {
      name: 'head',
      parent: 'torso',
      x: 2,
      y: -TORSO - 2,
      rotation: 0,
      parts: [
        { shape: { kind: 'capsule', length: -8, width: 13 }, fill: 'skin', z: 4.5 },
        { shape: { kind: 'circle', cx: 0, cy: -HEAD_R + 2, r: HEAD_R }, fill: 'skin', z: 5 },
        { shape: { kind: 'face', radius: HEAD_R }, fill: 'skin', z: 5.1 },
        { shape: { kind: 'hair', radius: HEAD_R, layer: 'back' }, fill: 'hair', z: 3.9 },
        { shape: { kind: 'hair', radius: HEAD_R, layer: 'front' }, fill: 'hair', z: 5.2 },
      ],
    },
    ...arm('R', 6, 0, -8),
  ],
};

export const HUMANOID_DIMENSIONS = { THIGH, SHIN, HIP_HEIGHT, HEAD_R, TORSO };

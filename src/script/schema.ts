import { z } from 'zod';
import { STYLE_NAMES } from '../styles/types.js';

const color = z.string().min(1);
const easing = z
  .enum(['linear', 'easeIn', 'easeOut', 'easeInOut', 'backOut', 'bounceOut'])
  .default('easeInOut');

/**
 * When an action starts:
 * - number: absolute seconds
 * - "+n": n seconds after the previous action in the list ends (omitted = "+0")
 * - "with": together with the previous action
 * - "with+n": n seconds after the previous action starts
 */
const at = z
  .union([z.number().min(0), z.string().regex(/^(\+\d+(\.\d+)?|with(\+\d+(\.\d+)?)?)$/)])
  .optional();

export const EXPRESSIONS = ['neutral', 'happy', 'sad', 'angry', 'surprised', 'scared', 'thinking', 'wink'] as const;
export const HAIR_STYLES = ['short', 'long', 'spiky', 'bun', 'buzz', 'side', 'bald'] as const;
export const BUILDS = ['slim', 'regular', 'round'] as const;
export const OUTFITS = ['plain', 'jacket', 'belted', 'dress'] as const;

const point = z.object({ x: z.number().optional(), y: z.number().optional() });

export const characterSchema = z.object({
  id: z.string().min(1),
  rig: z.literal('humanoid').default('humanoid'),
  x: z.number().default(200),
  /** Ground line the feet stand on. Defaults to the scene ground. */
  y: z.number().optional(),
  scale: z.number().positive().default(1),
  facing: z.enum(['left', 'right']).default('right'),
  hair: z.enum(HAIR_STYLES).default('short'),
  /** Body width (peg style). The head never changes size. */
  build: z.enum(BUILDS).default('regular'),
  /** true = round frames, or pick a frame shape. */
  glasses: z.union([z.boolean(), z.enum(['round', 'square', 'oval'])]).default(false),
  outfit: z.enum(OUTFITS).default('plain'),
  expression: z.enum(EXPRESSIONS).default('neutral'),
  visible: z.boolean().default(true),
  colors: z
    .object({
      skin: color.default('#f2c9a0'),
      hair: color.default('#3b2a20'),
      shirt: color.default('#4a7bd0'),
      pants: color.default('#2f3b52'),
      shoes: color.default('#222222'),
    })
    .prefault({}),
});

const base = { at, char: z.string() };

const locomotion = (name: 'walk' | 'run') =>
  z.object({
    ...base,
    do: z.literal(name),
    /** Target x, or a point. */
    to: z.union([z.number(), point]),
    /** Pixels per second at scale 1; overridden by duration. */
    speed: z.number().positive().optional(),
    duration: z.number().positive().optional(),
  });

const gestureClips = ['wave', 'nod', 'shakeHead', 'cheer', 'think', 'gesture', 'sit', 'tremble', 'startle'] as const;

export const actionSchema = z.discriminatedUnion('do', [
  locomotion('walk'),
  locomotion('run'),
  z.object({
    ...base,
    do: z.literal('move'),
    to: point,
    duration: z.number().positive().default(1),
    easing,
  }),
  z.object({
    ...base,
    do: z.literal('jump'),
    duration: z.number().positive().default(1.1),
    /** Optional horizontal landing x. */
    to: z.number().optional(),
  }),
  ...gestureClips.map((name) =>
    z.object({ ...base, do: z.literal(name), duration: z.number().positive().default(2) }),
  ),
  z.object({ ...base, do: z.literal('turn'), facing: z.enum(['left', 'right']).optional() }),
  z.object({
    ...base,
    do: z.literal('expression'),
    value: z.enum(EXPRESSIONS),
    /** Revert to the previous expression after this many seconds. */
    duration: z.number().positive().optional(),
  }),
  z.object({
    ...base,
    do: z.literal('say'),
    text: z.string(),
    /** Defaults to reading time from the text length. */
    duration: z.number().positive().optional(),
    /** Talk with a hand gesture. */
    gesture: z.boolean().default(false),
  }),
  z.object({ ...base, do: z.literal('appear'), duration: z.number().positive().default(0.4) }),
  z.object({ ...base, do: z.literal('disappear'), duration: z.number().positive().default(0.4) }),
  z.object({ ...base, do: z.literal('wait'), duration: z.number().positive() }),
]);

export const cameraActionSchema = z.object({
  at,
  do: z.literal('camera'),
  /** Point in scene coordinates the camera centers on, and zoom factor. */
  to: z.object({ x: z.number().optional(), y: z.number().optional(), zoom: z.number().positive().optional() }),
  duration: z.number().positive().default(1),
  easing,
});

const shapeBase = { fill: color.default('#ffffff'), stroke: color.optional(), lineWidth: z.number().default(2), opacity: z.number().min(0).max(1).default(1) };

export const backdropShapeSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('rect'), x: z.number(), y: z.number(), w: z.number(), h: z.number(), r: z.number().default(0), ...shapeBase }),
  z.object({ type: z.literal('circle'), x: z.number(), y: z.number(), r: z.number(), ...shapeBase }),
  z.object({ type: z.literal('ellipse'), x: z.number(), y: z.number(), rx: z.number(), ry: z.number(), ...shapeBase }),
  z.object({ type: z.literal('polygon'), points: z.array(z.tuple([z.number(), z.number()])).min(3), ...shapeBase }),
  z.object({ type: z.literal('tree'), x: z.number(), y: z.number(), size: z.number().default(1), ...shapeBase, fill: color.default('#4f9a4a') }),
  z.object({ type: z.literal('cloud'), x: z.number(), y: z.number(), size: z.number().default(1), ...shapeBase }),
  z.object({
    type: z.literal('text'),
    x: z.number(),
    y: z.number(),
    text: z.string(),
    size: z.number().default(32),
    align: z.enum(['left', 'center', 'right']).default('center'),
    ...shapeBase,
    fill: color.default('#222222'),
  }),
]);

export const scriptSchema = z.object({
  video: z
    .object({
      width: z.number().int().positive().default(1280),
      height: z.number().int().positive().default(720),
      fps: z.number().int().positive().default(30),
      /** Character style: "peg" (default) or "classic". */
      style: z.enum(STYLE_NAMES).default('peg'),
      /** Frames each pose is held (2 = on twos). Defaults to the style's own value. */
      hold: z.number().int().min(1).max(6).optional(),
      /** Defaults to the end of the last action plus one second. */
      duration: z.number().positive().optional(),
      background: z
        .union([color, z.object({ top: color, bottom: color })])
        .default({ top: '#bfe3ff', bottom: '#eaf6ff' }),
    })
    .prefault({}),
  ground: z
    .object({
      y: z.number().optional(),
      color: color.default('#8cc56b'),
      /** Draw the horizon edge line. Turn off when the backdrop paints its own floor. */
      line: z.boolean().default(true),
    })
    .nullable()
    .prefault({}),
  backdrop: z.array(backdropShapeSchema).default([]),
  characters: z.array(characterSchema).min(1),
  actions: z.array(z.union([cameraActionSchema, actionSchema])).default([]),
});

export type Script = z.infer<typeof scriptSchema>;
export type CharacterDef = z.infer<typeof characterSchema>;
export type ScriptAction = z.infer<typeof actionSchema>;
export type CameraAction = z.infer<typeof cameraActionSchema>;
export type BackdropShape = z.infer<typeof backdropShapeSchema>;
export type Expression = (typeof EXPRESSIONS)[number];
export type HairStyle = (typeof HAIR_STYLES)[number];

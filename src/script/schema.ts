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

export const EXPRESSIONS = ['neutral', 'happy', 'sad', 'angry', 'surprised', 'scared', 'thinking', 'wink', 'fierce'] as const;
export const HAIR_STYLES = ['short', 'long', 'spiky', 'bun', 'buzz', 'side', 'tuft', 'curly', 'bald', 'bob', 'sidetail'] as const;
export const BUILDS = ['slim', 'regular', 'round', 'chubby', 'tall'] as const;
export const OUTFITS = ['plain', 'jacket', 'belted', 'dress', 'hoodie', 'suit', 'pirate', 'aviator', 'overalls', 'plaid', 'apron'] as const;
/** Peg style: "human" or an animal head (ears, snout). */
export const SPECIES = ['human', 'pig', 'ox', 'mouse', 'cat', 'tiger', 'snake', 'chicken'] as const;
/** "pirate" is a captain's tricorn with a skull badge; "goggles" are sniper goggles pushed up on the forehead. */
export const HATS = ['none', 'cap', 'pilot', 'headband', 'pirate', 'goggles'] as const;
/** Haki action kinds. */
export const HAKI_KINDS = ['conqueror', 'observation', 'armament'] as const;
/** Peg style: held in the front hand. */
export const PROPS = ['none', 'laptop', 'bag', 'boba', 'slingshot', 'stick', 'snake', 'fork', 'brush', 'chopsticks', 'popcorn', 'bun', 'coffee', 'spatula', 'barechopsticks', 'meat'] as const;
/** What a `shoot` action fires. */
export const AMMO = ['pellet', 'fire'] as const;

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
  glasses: z.union([z.boolean(), z.enum(['round', 'square', 'oval', 'sun'])]).default(false),
  outfit: z.enum(OUTFITS).default('plain'),
  /** Chest print on a hoodie; "\n" starts a new line. */
  print: z.string().optional(),
  species: z.enum(SPECIES).default('human'),
  /** Peg style: "long" is a long straight nose poking far out of the face. */
  nose: z.enum(['normal', 'long']).default('normal'),
  /** "cap" is worn backwards; colour from colors.hat. */
  hat: z.enum(HATS).default('none'),
  headphones: z.boolean().default(false),
  holding: z.enum(PROPS).default('none'),
  /** Peg style: leave one hand undrawn, e.g. when a joined pair of hands is drawn as shapes. */
  hideHand: z.enum(['none', 'front', 'back']).default('none'),
  expression: z.enum(EXPRESSIONS).default('neutral'),
  visible: z.boolean().default(true),
  /** false drops the ground shadow, e.g. for a character carried by another. */
  shadow: z.boolean().default(true),
  /** Added to the feet line when sorting, so a lifted character can draw in front of its carrier. */
  depthShift: z.number().default(0),
  colors: z
    .object({
      skin: color.default('#f2c9a0'),
      hair: color.default('#3b2a20'),
      shirt: color.default('#4a7bd0'),
      pants: color.default('#2f3b52'),
      shoes: color.default('#222222'),
      /** Hat, headband or headphones. */
      hat: color.default('#7b4fd6'),
      /** Fur patches (cat). */
      accent: color.default('#f2a54a'),
      /** Logo on the held laptop or bag. */
      prop: color.default('#42b883'),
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

const gestureClips = ['wave', 'nod', 'shakeHead', 'cheer', 'think', 'gesture', 'sit', 'tremble', 'startle', 'coverEars', 'crossArms', 'hooray', 'eat', 'hug'] as const;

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
  /** "away" shows the character's back (e.g. sitting across a table, facing into the scene). */
  z.object({ ...base, do: z.literal('turn'), facing: z.enum(['left', 'right', 'away']).optional() }),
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
  /**
   * Haki (peg style). conqueror: power stance, black-violet flames, red lightning, a shockwave ring.
   * observation: calm hover, glowing eyes, cyan sense ripples and afterimages of where it will move.
   * armament: hands harden to glossy black, guarded by a swarm of AI drones coated in haki orbiting around.
   */
  z.object({
    ...base,
    do: z.literal('haki'),
    kind: z.enum(HAKI_KINDS).default('conqueror'),
    /** Armament: how many AI drones orbit the character. */
    drones: z.number().int().min(1).max(12).default(5),
    duration: z.number().positive().default(2.5),
  }),
  /**
   * Fire the held slingshot at another character: draw and aim, release, the shot flies and hits.
   * The action ends shortly after the impact, so the next action can be the reaction.
   */
  z.object({
    ...base,
    do: z.literal('shoot'),
    /** Character id that gets hit. */
    target: z.string(),
    ammo: z.enum(AMMO).default('pellet'),
    /** Seconds spent drawing and aiming before the release. */
    aim: z.number().positive().default(0.9),
    /** Seconds the shot is in the air. */
    flight: z.number().positive().default(0.45),
    /** The target flinches on impact. */
    react: z.boolean().default(true),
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

const shapeBase = {
  fill: color.default('#ffffff'),
  stroke: color.optional(),
  lineWidth: z.number().default(2),
  opacity: z.number().min(0).max(1).default(1),
  /** Set to make the shape a prop that sorts with characters by feet y (e.g. a table between two rows). */
  depth: z.number().optional(),
  /** Only drawn during these [start, end) windows in seconds, e.g. a screen that switches content. */
  when: z.array(z.tuple([z.number(), z.number()])).optional(),
  /** Slides the shape by (dx, dy) over `for` seconds from `at`, then holds; `loop` starts over each time. */
  drift: z
    .object({ at: z.number(), for: z.number().positive(), dx: z.number().default(0), dy: z.number().default(0), easing: easing.default('linear'), loop: z.boolean().default(false) })
    .optional(),
};

export const backdropShapeSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('rect'), x: z.number(), y: z.number(), w: z.number(), h: z.number(), r: z.number().default(0), ...shapeBase }),
  z.object({ type: z.literal('circle'), x: z.number(), y: z.number(), r: z.number(), ...shapeBase }),
  z.object({ type: z.literal('ellipse'), x: z.number(), y: z.number(), rx: z.number(), ry: z.number(), ...shapeBase }),
  z.object({ type: z.literal('polygon'), points: z.array(z.tuple([z.number(), z.number()])).min(3), ...shapeBase }),
  z.object({ type: z.literal('tree'), x: z.number(), y: z.number(), size: z.number().default(1), ...shapeBase, fill: color.default('#4f9a4a') }),
  z.object({
    type: z.literal('bush'),
    x: z.number(),
    /** Ground line the bush sits on. */
    y: z.number(),
    size: z.number().default(1),
    /** Shake the leaves during these [start, end) windows in seconds (someone moving inside). */
    rustle: z.array(z.tuple([z.number(), z.number()])).optional(),
    ...shapeBase,
    fill: color.default('#5aa64a'),
  }),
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
      /** Character style: "peg" (default), "classic" or "pixel" (16-bit RPG). */
      style: z.enum(STYLE_NAMES).default('peg'),
      /** Frames each pose is held (2 = on twos). Defaults to the style's own value. */
      hold: z.number().int().min(1).max(6).optional(),
      /** Pixel style: screen pixels per art pixel (bigger = chunkier). Defaults to the style's own value. */
      pixel: z.number().int().min(2).max(16).optional(),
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
export type HakiKind = (typeof HAKI_KINDS)[number];
export type Ammo = (typeof AMMO)[number];
export type HairStyle = (typeof HAIR_STYLES)[number];

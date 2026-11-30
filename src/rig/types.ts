/**
 * A rig is a tree of bones. Each bone has a pivot placed relative to its
 * parent's local frame and carries drawable parts expressed in its own frame.
 * Canvas convention: +x right, +y down, positive rotation is clockwise (deg).
 */

export type PartShape =
  | { kind: 'capsule'; length: number; width: number }
  | { kind: 'circle'; cx?: number; cy?: number; r: number }
  | { kind: 'ellipse'; cx?: number; cy?: number; rx: number; ry: number }
  | { kind: 'roundRect'; x: number; y: number; w: number; h: number; r: number }
  | { kind: 'path'; d: string }
  /** Procedural face drawn from the character's expression state. */
  | { kind: 'face'; radius: number }
  /** Hair drawn from the character's hair style. */
  | { kind: 'hair'; radius: number; layer: 'front' | 'back' }
  /** Style-specific piece, drawn by the style's own drawer. */
  | { kind: 'custom'; name: string };

export interface Part {
  shape: PartShape;
  /** Key into the character palette (e.g. "skin", "shirt"), or a literal color. */
  fill: string;
  stroke?: string;
  /** Draw order inside the whole character; lower draws first. */
  z: number;
  /** Darken the fill by this amount (0..1), used for limbs on the far side. */
  darken?: number;
}

export interface BoneDef {
  name: string;
  parent?: string;
  /** Pivot offset in the parent's local frame. */
  x: number;
  y: number;
  /** Rest rotation in degrees, relative to the parent. */
  rotation: number;
  parts: Part[];
}

export interface RigDef {
  name: string;
  bones: BoneDef[];
  /** Height from the feet to the top of the head at scale 1, used for layout. */
  height: number;
}

/** Per-bone channels a pose or clip may drive. Values are deltas from rest. */
export interface BoneChannels {
  rot?: number;
  x?: number;
  y?: number;
  sx?: number;
  sy?: number;
}

export type Pose = Record<string, BoneChannels>;

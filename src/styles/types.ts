import type { Clip } from '../clips/clip.js';
import type { FaceState } from '../engine/evaluate.js';
import type { Ctx } from '../render/platform.js';
import type { Part, Pose, RigDef } from '../rig/types.js';
import type { CharacterDef } from '../script/schema.js';

export const STYLE_NAMES = ['peg', 'classic', 'pixel'] as const;
export type StyleName = (typeof STYLE_NAMES)[number];

/** What a style's drawer gets to know about the character being drawn. */
export interface DrawContext {
  def: CharacterDef;
  face: FaceState;
}

/**
 * A character style bundles everything that decides how characters look and move:
 * the bone rig, the motion clips authored for that rig, and the part drawer.
 */
export interface CharacterStyle {
  name: StyleName;
  rig: RigDef;
  /** Must contain at least: idle, walk, run, jump, gesture, plus every gesture action. */
  clips: Record<string, Clip>;
  locomotion: { walkSpeed: number; runSpeed: number; walkStride: number; runStride: number };
  /** Default number of video frames each pose is held (1 = smooth, 2 = "on twos"). */
  hold: number;
  /** Small additive breathing applied to this bone every frame. */
  breathingBone: string;
  bubble: {
    /** Bone whose pivot anchors the bubble, and how far above the pivot (local px). */
    bone: string;
    offset: number;
    radius: number;
    lineWidth: number;
    stroke: string;
    fontWeight: string;
  };
  /** Outline used for the ground line and backdrop shapes that have no stroke of their own. */
  ink?: { color: string; width: number };
  /**
   * Pixel-art rendering: the world is drawn, then resampled onto a grid of `size`-px
   * cells in 15-bit colour; speech is shown in RPG dialog windows at full resolution.
   */
  pixel?: { size: number };
  drawPart(ctx: Ctx, part: Part, char: DrawContext): void;
  /** Per-character additive pose (e.g. hand spacing for the body build). */
  basePose?(def: CharacterDef): Pose;
}

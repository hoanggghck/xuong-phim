import { DEG } from '../math.js';
import type { BoneDef, Part, Pose, RigDef } from './types.js';

/** 2D affine matrix in canvas order: [a, b, c, d, e, f]. */
export type Mat = [number, number, number, number, number, number];

export const IDENTITY: Mat = [1, 0, 0, 1, 0, 0];

export const multiply = (m: Mat, n: Mat): Mat => [
  m[0] * n[0] + m[2] * n[1],
  m[1] * n[0] + m[3] * n[1],
  m[0] * n[2] + m[2] * n[3],
  m[1] * n[2] + m[3] * n[3],
  m[0] * n[4] + m[2] * n[5] + m[4],
  m[1] * n[4] + m[3] * n[5] + m[5],
];

export const compose = (x: number, y: number, rotDeg: number, sx: number, sy: number): Mat => {
  const r = rotDeg * DEG;
  const cos = Math.cos(r);
  const sin = Math.sin(r);
  return [cos * sx, sin * sx, -sin * sy, cos * sy, x, y];
};

export interface PlacedPart {
  bone: string;
  part: Part;
  matrix: Mat;
}

/** Topologically ordered bones so parents are always resolved first. */
const orderCache = new WeakMap<RigDef, BoneDef[]>();
const orderedBones = (rig: RigDef): BoneDef[] => {
  const cached = orderCache.get(rig);
  if (cached) return cached;
  const byName = new Map(rig.bones.map((b) => [b.name, b]));
  const out: BoneDef[] = [];
  const seen = new Set<string>();
  const visit = (b: BoneDef) => {
    if (seen.has(b.name)) return;
    if (b.parent) {
      const p = byName.get(b.parent);
      if (!p) throw new Error(`Bone "${b.name}" has unknown parent "${b.parent}"`);
      visit(p);
    }
    seen.add(b.name);
    out.push(b);
  };
  rig.bones.forEach(visit);
  orderCache.set(rig, out);
  return out;
};

/** Resolve a pose to world matrices and return parts sorted by draw order. */
export const solve = (rig: RigDef, pose: Pose, base: Mat): PlacedPart[] => {
  const world = new Map<string, Mat>();
  const placed: PlacedPart[] = [];
  for (const bone of orderedBones(rig)) {
    const ch = pose[bone.name] ?? {};
    const local = compose(
      bone.x + (ch.x ?? 0),
      bone.y + (ch.y ?? 0),
      bone.rotation + (ch.rot ?? 0),
      1 + (ch.sx ?? 0),
      1 + (ch.sy ?? 0),
    );
    const parent = bone.parent ? world.get(bone.parent)! : base;
    const m = multiply(parent, local);
    world.set(bone.name, m);
    for (const part of bone.parts) placed.push({ bone: bone.name, part, matrix: m });
  }
  return placed.sort((a, b) => a.part.z - b.part.z);
};

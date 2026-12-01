import { blendPose, sampleClip, addPose } from '../clips/clip.js';
import { clamp, easings, hashRandom, lerp } from '../math.js';
import { compose, multiply, solve, type Mat, type PlacedPart } from '../rig/skeleton.js';
import type { Pose } from '../rig/types.js';
import type { Ammo, Expression, HakiKind } from '../script/schema.js';
import { IMPACT_TIME, TIMING, type CompiledCharacter, type CompiledScene, type MoveSegment, type TimedValue, type Vec } from './compile.js';

export interface FaceState {
  expression: Expression;
  /** 0 = open, 1 = closed. */
  blink: number;
  /** 0 = closed, 1 = wide open. */
  mouthOpen: number;
  /** Seen from behind: no face, hair covers the head. */
  back: boolean;
  /** Armament haki coating on the hands: 0 = none, 1 = fully hardened. */
  armed: number;
  /** Slingshot band: 0 = slack, 1 = fully drawn; > 0 also means a shot is loaded. */
  aim: number;
}

/** A shot in the air (progress < 1) or bursting on the target (impact >= 0). */
export interface ShotFrame {
  ammo: Ammo;
  from: Vec;
  to: Vec;
  /** Flight progress 0..1. */
  progress: number;
  /** Seconds since the hit, or -1 while still flying. */
  impact: number;
  scale: number;
}

export interface CharacterFrame {
  character: CompiledCharacter;
  parts: PlacedPart[];
  opacity: number;
  face: FaceState;
  /** Scene-space anchor above the head for speech bubbles. */
  bubbleAnchor: Vec;
  /** Ground contact point and how high the body is lifted off it (px). */
  shadow: { x: number; y: number; lift: number; scale: number };
  speech?: { text: string; progress: number; age: number; remaining: number };
  /** Active haki aura: seconds since it started and until it ends. */
  aura?: { kind: HakiKind; drones: number; age: number; remaining: number };
}

export interface Frame {
  time: number;
  camera: { x: number; y: number; zoom: number };
  characters: CharacterFrame[];
  shots: ShotFrame[];
}

const lastBefore = <T>(events: TimedValue<T>[], t: number): TimedValue<T> | undefined => {
  let found: TimedValue<T> | undefined;
  for (const e of events) {
    if (e.t <= t) found = e;
    else break;
  }
  return found;
};

const segmentProgress = (seg: MoveSegment, t: number): number =>
  easings[seg.easing](clamp((t - seg.start) / Math.max(1e-6, seg.end - seg.start), 0, 1));

const positionAt = (c: CompiledCharacter, t: number): Vec => {
  let pos: Vec = { x: c.def.x, y: c.ground };
  for (const seg of c.moves) {
    if (t < seg.start) break;
    const p = segmentProgress(seg, t);
    pos = { x: lerp(seg.from.x, seg.to.x, p), y: lerp(seg.from.y, seg.to.y, p) };
  }
  return pos;
};

/** Last left/right facing at or before event index i (facing away keeps the previous side). */
const sideAt = (c: CompiledCharacter, i: number): 1 | -1 => {
  for (let k = i; k >= 0; k--) {
    const v = c.facing[k].value;
    if (v !== 'away') return v === 'right' ? 1 : -1;
  }
  return 1;
};

/**
 * Horizontal scale in [-1, 1] (animates through zero on a left/right turn) and
 * whether the character currently shows its back.
 */
const facingAt = (c: CompiledCharacter, t: number): { scale: number; back: boolean } => {
  const current = lastBefore(c.facing, t)!;
  const idx = c.facing.indexOf(current);
  const target = sideAt(c, idx);
  if (current.value === 'away') return { scale: target, back: true };
  if (idx === 0) return { scale: target, back: false };
  const before = sideAt(c, idx - 1);
  const u = (t - current.t) / TIMING.TURN_TIME;
  if (before === target || u >= 1) return { scale: target, back: false };
  return { scale: lerp(before, target, easings.easeInOut(u)), back: false };
};

const opacityAt = (c: CompiledCharacter, t: number): number => {
  const keys = c.opacity;
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [t1, v1] = keys[i];
    if (t <= t1) {
      const [t0, v0] = keys[i - 1];
      return t1 === t0 ? v1 : lerp(v0, v1, (t - t0) / (t1 - t0));
    }
  }
  return keys[keys.length - 1][1];
};

/** Natural blinks every 2.5–4.5 s, deterministic per character. */
const blinkAt = (c: CompiledCharacter, t: number): number => {
  const BLINK = 0.16;
  let cursor = 0.8 + hashRandom(c.seed) * 2;
  let i = 0;
  while (cursor < t + BLINK) {
    const d = t - cursor;
    if (d >= 0 && d < BLINK) return Math.sin((d / BLINK) * Math.PI);
    cursor += 2.5 + hashRandom(c.seed + ++i) * 2;
  }
  return 0;
};

const mouthAt = (c: CompiledCharacter, t: number): { open: number; speech?: CharacterFrame['speech'] } => {
  for (const s of c.speech) {
    if (t >= s.start && t < s.end) {
      const age = t - s.start;
      const talkEnd = s.end - 0.25;
      // Syllable-like flapping from two incommensurate sines.
      const open =
        t < talkEnd ? clamp(0.45 + 0.35 * Math.sin(age * 19) + 0.25 * Math.sin(age * 7.3 + 1), 0, 1) : 0;
      return {
        open,
        speech: { text: s.text, progress: clamp(age / Math.max(0.3, (s.end - s.start) * 0.6), 0, 1), age, remaining: s.end - t },
      };
    }
  }
  return { open: 0 };
};

const auraAt = (c: CompiledCharacter, t: number): CharacterFrame['aura'] => {
  const a = c.auras.find((w) => t >= w.start && t < w.end);
  return a && { kind: a.kind, drones: a.drones, age: t - a.start, remaining: a.end - t };
};

const armedAt = (c: CompiledCharacter, t: number): number => {
  const a = c.auras.find((w) => w.kind === 'armament' && t >= w.start && t < w.end);
  return a ? clamp((t - a.start) / 0.4, 0, 1) * clamp((a.end - t) / 0.3, 0, 1) : 0;
};

/** Band pull while aiming: rises once the slingshot is up (first 30% of the aim), held until the release. */
const aimAt = (scene: CompiledScene, c: CompiledCharacter, t: number): number => {
  const s = scene.shots.find((w) => w.shooter === c.def.id && t >= w.start && t < w.release);
  if (!s) return 0;
  const u = (t - s.start) / (s.release - s.start);
  return easings.easeOut(clamp((u - 0.3) / 0.55, 0, 1)) || 0.001;
};

/** Point in a bone's local frame, mapped to scene space. */
const bonePoint = (cf: CharacterFrame, bone: string, x: number, y: number): Vec | undefined => {
  const m = cf.parts.find((p) => p.bone === bone)?.matrix;
  return m && { x: m[0] * x + m[2] * y + m[4], y: m[1] * x + m[3] * y + m[5] };
};

const layerPose = (pose: Pose, c: CompiledCharacter, t: number): Pose => {
  let out = pose;
  for (const layer of c.layers) {
    if (t < layer.start || t > layer.end) continue;
    const w = clamp(Math.min((t - layer.start) / layer.fade, (layer.end - t) / layer.fade), 0, 1);
    let phase: number;
    if (layer.phase === 'time') phase = (t - layer.start) / layer.clip.duration;
    else if (layer.phase === 'normalized') phase = (t - layer.start) / (layer.end - layer.start);
    else {
      const seg = layer.phase.segment;
      const dist = Math.hypot(seg.to.x - seg.from.x, seg.to.y - seg.from.y) * segmentProgress(seg, t);
      phase = dist / layer.phase.stride;
    }
    out = blendPose(out, sampleClip(layer.clip, phase), w);
  }
  return out;
};

/**
 * Snap time to the start of the current hold so each pose stays on screen for
 * `hold` video frames (Animate-style "on twos"). Speech bubbles and the camera
 * stay smooth; character motion, position and faces step.
 */
const heldTime = (scene: CompiledScene, t: number): number => {
  if (scene.hold <= 1) return t;
  const step = scene.hold / scene.script.video.fps;
  return Math.floor(t / step + 1e-6) * step;
};

export const evaluate = (scene: CompiledScene, time: number): Frame => {
  const { style } = scene;
  const idle = style.clips.idle;
  const t = heldTime(scene, time);

  const characters: CharacterFrame[] = scene.characters.map((c) => {
    const pos = positionAt(c, t);
    const facing = facingAt(c, t);
    const flip = facing.scale;
    const scale = c.def.scale;

    let pose: Pose = sampleClip(idle, t / idle.duration + c.seed);
    pose = layerPose(pose, c, t);
    // Keep breathing visible on top of gestures.
    pose = addPose(pose, { [style.breathingBone]: { sy: Math.sin(t * 2.1 + c.seed) * 0.008 } });
    if (style.basePose) pose = addPose(pose, style.basePose(c.def));

    const base: Mat = compose(pos.x, pos.y, 0, scale * flip, scale);
    const parts = solve(style.rig, pose, base);

    const anchorBone = parts.find((p) => p.bone === style.bubble.bone)!.matrix;
    // Keep the anchor upright regardless of head tilt.
    const anchor = multiply([1, 0, 0, 1, anchorBone[4], anchorBone[5]], [1, 0, 0, 1, 0, -style.bubble.offset * scale]);
    const mouth = mouthAt(c, time);

    return {
      character: c,
      parts,
      opacity: opacityAt(c, time),
      face: { expression: lastBefore(c.expressions, t)!.value, blink: blinkAt(c, t), mouthOpen: mouthAt(c, t).open, back: facing.back, armed: armedAt(c, t), aim: aimAt(scene, c, t) },
      bubbleAnchor: { x: anchor[4], y: anchor[5] },
      shadow: { x: pos.x, y: pos.y, lift: -(pose.root?.y ?? 0) * scale, scale },
      speech: mouth.speech,
      aura: auraAt(c, time),
    };
  });

  let camera = scene.camera.initial;
  for (const seg of scene.camera.segments) {
    if (time < seg.start) break;
    const u = easings[seg.easing](clamp((time - seg.start) / (seg.end - seg.start), 0, 1));
    camera = {
      x: lerp(seg.from.x, seg.to.x, u),
      y: lerp(seg.from.y, seg.to.y, u),
      zoom: lerp(seg.from.zoom, seg.to.zoom, u),
    };
  }

  const byId = new Map(characters.map((cf) => [cf.character.def.id, cf]));
  const shots: ShotFrame[] = [];
  for (const s of scene.shots) {
    if (time < s.release || time >= s.hit + IMPACT_TIME) continue;
    const shooter = byId.get(s.shooter)!;
    const target = byId.get(s.target)!;
    // From the slingshot fork to the middle of the target's face (head centre in the peg rig).
    const from = bonePoint(shooter, 'handF', 0, -22) ?? shooter.bubbleAnchor;
    const to = bonePoint(target, 'head', 2, -34) ?? target.bubbleAnchor;
    const progress = clamp((time - s.release) / (s.hit - s.release), 0, 1);
    shots.push({ ammo: s.ammo, from, to, progress, impact: time >= s.hit ? time - s.hit : -1, scale: shooter.character.def.scale });
  }

  return { time, camera, characters, shots };
};

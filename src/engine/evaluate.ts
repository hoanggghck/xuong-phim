import { blendPose, sampleClip, addPose } from '../clips/clip.js';
import { clamp, easings, hashRandom, lerp } from '../math.js';
import { compose, multiply, solve, type Mat, type PlacedPart } from '../rig/skeleton.js';
import type { Pose } from '../rig/types.js';
import type { Expression } from '../script/schema.js';
import { TIMING, type CompiledCharacter, type CompiledScene, type MoveSegment, type TimedValue, type Vec } from './compile.js';

export interface FaceState {
  expression: Expression;
  /** 0 = open, 1 = closed. */
  blink: number;
  /** 0 = closed, 1 = wide open. */
  mouthOpen: number;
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
}

export interface Frame {
  time: number;
  camera: { x: number; y: number; zoom: number };
  characters: CharacterFrame[];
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

/** Horizontal scale in [-1, 1]; animates through zero when the character turns. */
const facingScale = (c: CompiledCharacter, t: number): number => {
  const current = lastBefore(c.facing, t)!;
  const target = current.value === 'right' ? 1 : -1;
  const idx = c.facing.indexOf(current);
  if (idx === 0) return target;
  const u = (t - current.t) / TIMING.TURN_TIME;
  if (u >= 1) return target;
  return lerp(-target, target, easings.easeInOut(u));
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
    const flip = facingScale(c, t);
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
      face: { expression: lastBefore(c.expressions, t)!.value, blink: blinkAt(c, t), mouthOpen: mouthAt(c, t).open },
      bubbleAnchor: { x: anchor[4], y: anchor[5] },
      shadow: { x: pos.x, y: pos.y, lift: -(pose.root?.y ?? 0) * scale, scale },
      speech: mouth.speech,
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

  return { time, camera, characters };
};

import { lerp, smoothstep } from '../math.js';
import type { BoneChannels, Pose } from '../rig/types.js';

/** [normalized time 0..1, value] */
export type Key = readonly [number, number];

export type ChannelName = keyof BoneChannels;

export interface Clip {
  name: string;
  /** Natural length of one cycle in seconds. */
  duration: number;
  loop: boolean;
  tracks: Record<string, Partial<Record<ChannelName, readonly Key[]>>>;
}

const sampleKeys = (keys: readonly Key[], u: number): number => {
  if (keys.length === 0) return 0;
  if (u <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [t1, v1] = keys[i];
    if (u <= t1) {
      const [t0, v0] = keys[i - 1];
      const span = t1 - t0;
      return lerp(v0, v1, span <= 0 ? 1 : smoothstep((u - t0) / span));
    }
  }
  return keys[keys.length - 1][1];
};

/** Sample a clip at a normalized phase (0..1; wrapped when the clip loops). */
export const sampleClip = (clip: Clip, phase: number): Pose => {
  const u = clip.loop ? phase - Math.floor(phase) : Math.min(1, Math.max(0, phase));
  const pose: Pose = {};
  for (const [bone, channels] of Object.entries(clip.tracks)) {
    const out: BoneChannels = {};
    for (const [ch, keys] of Object.entries(channels) as [ChannelName, readonly Key[]][]) {
      out[ch] = sampleKeys(keys, u);
    }
    pose[bone] = out;
  }
  return pose;
};

const CHANNELS: ChannelName[] = ['rot', 'x', 'y', 'sx', 'sy'];

/** Blend `top` over `base` by weight w, only for the bones/channels `top` drives. */
export const blendPose = (base: Pose, top: Pose, w: number): Pose => {
  if (w <= 0) return base;
  const out: Pose = { ...base };
  for (const [bone, ch] of Object.entries(top)) {
    const b = base[bone] ?? {};
    const merged: BoneChannels = { ...b };
    for (const c of CHANNELS) {
      const v = ch[c];
      if (v === undefined) continue;
      merged[c] = lerp(b[c] ?? 0, v, w);
    }
    out[bone] = merged;
  }
  return out;
};

/** Add `top` deltas onto `base` (for additive layers such as breathing). */
export const addPose = (base: Pose, top: Pose, w = 1): Pose => {
  const out: Pose = { ...base };
  for (const [bone, ch] of Object.entries(top)) {
    const merged: BoneChannels = { ...(base[bone] ?? {}) };
    for (const c of CHANNELS) {
      const v = ch[c];
      if (v === undefined) continue;
      merged[c] = (merged[c] ?? 0) + v * w;
    }
    out[bone] = merged;
  }
  return out;
};

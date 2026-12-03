import { getStyle, type CharacterStyle } from '../styles/index.js';
import type { Clip } from '../clips/clip.js';
import type { EasingName } from '../math.js';
import type { Ammo, CharacterDef, Expression, HakiKind, Script } from '../script/schema.js';

export type Facing = 'left' | 'right' | 'away';

export interface Vec {
  x: number;
  y: number;
}

export interface MoveSegment {
  start: number;
  end: number;
  from: Vec;
  to: Vec;
  easing: EasingName;
  /** For jumps the vertical arc comes from the clip, the segment only moves x. */
  kind: 'walk' | 'run' | 'move' | 'jump';
}

export interface ClipLayer {
  start: number;
  end: number;
  clip: Clip;
  fade: number;
  /** How the clip phase advances: by time, by normalized action time, or by distance walked. */
  phase: 'time' | 'normalized' | { stride: number; segment: MoveSegment };
}

export interface TimedValue<T> {
  t: number;
  value: T;
}

export interface Speech {
  start: number;
  end: number;
  text: string;
}

export interface CompiledCharacter {
  def: CharacterDef;
  ground: number;
  moves: MoveSegment[];
  layers: ClipLayer[];
  facing: TimedValue<Facing>[];
  expressions: TimedValue<Expression>[];
  speech: Speech[];
  /** Haki aura windows. */
  auras: { start: number; end: number; kind: HakiKind; drones: number }[];
  /** Opacity keyframes: [t, opacity]; interpolated linearly. */
  opacity: [number, number][];
  seed: number;
}

/** A slingshot shot: aiming from start to release, in the air until hit, then the impact burst. */
export interface Shot {
  shooter: string;
  target: string;
  ammo: Ammo;
  start: number;
  release: number;
  hit: number;
}

/** How long the impact burst lasts after a shot hits. */
export const IMPACT_TIME = 0.6;

export interface CameraSegment {
  start: number;
  end: number;
  from: { x: number; y: number; zoom: number };
  to: { x: number; y: number; zoom: number };
  easing: EasingName;
}

export interface CompiledScene {
  script: Script;
  style: CharacterStyle;
  /** Frames each pose is held; 1 = smooth. */
  hold: number;
  duration: number;
  ground: number;
  characters: CompiledCharacter[];
  camera: { initial: { x: number; y: number; zoom: number }; segments: CameraSegment[] };
  shots: Shot[];
  /** Resolved timing of every action, in script order (for timelines and tooling). */
  spans: ActionSpan[];
}

export interface ActionSpan {
  /** Index in script.actions. */
  index: number;
  /** Character id, or "camera". */
  track: string;
  do: string;
  start: number;
  end: number;
  label: string;
}

const TURN_TIME = 0.15;

const readingTime = (text: string): number => Math.max(1.4, 0.6 + text.length * 0.055);

/**
 * Actions joined with "with" form a group. A following sequential action waits
 * for the whole group to finish, not just the last (possibly instant) member.
 */
const isWith = (at: number | string | undefined): boolean => typeof at === 'string' && at.startsWith('with');

const resolveStart = (at: number | string | undefined, groupStart: number, groupEnd: number): number => {
  if (typeof at === 'number') return at;
  if (at === undefined) return groupEnd;
  if (isWith(at)) return groupStart + (at.length > 4 ? Number(at.slice(5)) : 0);
  return groupEnd + Number(at.slice(1));
};

export const compile = (script: Script): CompiledScene => {
  const { width, height } = script.video;
  const ground = script.ground?.y ?? Math.round(height * 0.82);
  const style = getStyle(script.video.style);

  const chars = new Map<string, CompiledCharacter>();
  const state = new Map<string, { pos: Vec; facing: Facing; expression: Expression }>();

  script.characters.forEach((def, i) => {
    if (chars.has(def.id)) throw new Error(`Duplicate character id "${def.id}"`);
    const y = def.y ?? ground;
    chars.set(def.id, {
      def,
      ground: y,
      moves: [],
      layers: [],
      facing: [{ t: 0, value: def.facing }],
      expressions: [{ t: 0, value: def.expression }],
      speech: [],
      auras: [],
      opacity: [[0, def.visible ? 1 : 0]],
      seed: i * 7.31 + def.id.length,
    });
    state.set(def.id, { pos: { x: def.x, y }, facing: def.facing, expression: def.expression });
  });

  const camInitial = { x: width / 2, y: height / 2, zoom: 1 };
  let cam = { ...camInitial };
  const camSegments: CameraSegment[] = [];

  const spans: ActionSpan[] = [];
  const shots: Shot[] = [];
  let prevStart = 0;
  let prevEnd = 0;
  let lastEnd = 0;

  script.actions.forEach((action, index) => {
    const start = resolveStart(action.at, prevStart, prevEnd);
    let end = start;

    if (action.do === 'camera') {
      end = start + action.duration;
      const to = { x: action.to.x ?? cam.x, y: action.to.y ?? cam.y, zoom: action.to.zoom ?? cam.zoom };
      camSegments.push({ start, end, from: cam, to, easing: action.easing });
      cam = to;
    } else {
      const c = chars.get(action.char);
      const s = state.get(action.char);
      if (!c || !s) throw new Error(`Action #${index + 1} (${action.do}): unknown character "${action.char}"`);
      const scale = c.def.scale;
      const clips = style.clips;

      const faceTowards = (targetX: number, t: number) => {
        if (Math.abs(targetX - s.pos.x) < 1) return;
        const want = targetX > s.pos.x ? 'right' : 'left';
        if (want !== s.facing) {
          c.facing.push({ t, value: want });
          s.facing = want;
        }
      };

      switch (action.do) {
        case 'walk':
        case 'run': {
          const to: Vec =
            typeof action.to === 'number'
              ? { x: action.to, y: s.pos.y }
              : { x: action.to.x ?? s.pos.x, y: action.to.y ?? s.pos.y };
          const dist = Math.hypot(to.x - s.pos.x, to.y - s.pos.y);
          const { walkSpeed, runSpeed, walkStride, runStride } = style.locomotion;
          const speed = (action.speed ?? (action.do === 'walk' ? walkSpeed : runSpeed)) * scale;
          const duration = action.duration ?? Math.max(0.3, dist / speed);
          end = start + duration;
          faceTowards(to.x, start);
          const segment: MoveSegment = { start, end, from: s.pos, to, easing: 'linear', kind: action.do };
          c.moves.push(segment);
          c.layers.push({
            start,
            end,
            clip: clips[action.do],
            fade: Math.min(0.2, duration / 3),
            phase: { stride: (action.do === 'walk' ? walkStride : runStride) * scale, segment },
          });
          s.pos = to;
          break;
        }
        case 'move': {
          end = start + action.duration;
          const to = { x: action.to.x ?? s.pos.x, y: action.to.y ?? s.pos.y };
          c.moves.push({ start, end, from: s.pos, to, easing: action.easing, kind: 'move' });
          s.pos = to;
          break;
        }
        case 'jump': {
          end = start + action.duration;
          if (action.to !== undefined) {
            faceTowards(action.to, start);
            const to = { x: action.to, y: s.pos.y };
            // Horizontal travel only while airborne (clip phase 0.3..0.82).
            const d = action.duration;
            c.moves.push({ start: start + d * 0.3, end: start + d * 0.82, from: s.pos, to, easing: 'linear', kind: 'jump' });
            s.pos = to;
          }
          c.layers.push({ start, end, clip: clips.jump, fade: 0.06, phase: 'normalized' });
          break;
        }
        case 'wave':
        case 'nod':
        case 'shakeHead':
        case 'cheer':
        case 'think':
        case 'gesture':
        case 'sit':
        case 'tremble':
        case 'startle':
        case 'coverEars':
        case 'crossArms':
        case 'hooray':
        case 'eat':
        case 'hug': {
          end = start + action.duration;
          const clip = clips[action.do];
          // One-shot clips play once at their natural speed, then hold their rest pose.
          c.layers.push({ start, end, clip, fade: clip.loop ? Math.min(0.35, action.duration / 3) : 0.05, phase: 'time' });
          break;
        }
        case 'turn': {
          const value: Facing = action.facing ?? (s.facing === 'left' ? 'right' : 'left');
          end = start + TURN_TIME;
          if (value !== s.facing) {
            c.facing.push({ t: start, value });
            s.facing = value;
          }
          break;
        }
        case 'expression': {
          const previous = s.expression;
          c.expressions.push({ t: start, value: action.value });
          s.expression = action.value;
          if (action.duration) {
            end = start + action.duration;
            c.expressions.push({ t: end, value: previous });
            s.expression = previous;
          }
          break;
        }
        case 'say': {
          end = start + (action.duration ?? readingTime(action.text));
          c.speech.push({ start, end, text: action.text });
          if (action.gesture) {
            c.layers.push({ start, end, clip: clips.gesture, fade: 0.3, phase: 'time' });
          }
          break;
        }
        case 'haki': {
          end = start + action.duration;
          c.auras.push({ start, end, kind: action.kind, drones: action.drones });
          const clip = clips[{ conqueror: 'haki', observation: 'observe', armament: 'armament' }[action.kind]] ?? clips.gesture;
          c.layers.push({ start, end, clip, fade: action.kind === 'observation' ? 0.5 : 0.2, phase: 'time' });
          break;
        }
        case 'shoot': {
          const target = chars.get(action.target);
          const ts = state.get(action.target);
          if (!target || !ts) throw new Error(`Action #${index + 1} (shoot): unknown target "${action.target}"`);
          const release = start + action.aim;
          const hit = release + action.flight;
          end = hit + 0.35;
          faceTowards(ts.pos.x, start);
          shots.push({ shooter: action.char, target: action.target, ammo: action.ammo, start, release, hit });
          // Draw and hold the aim until the release, then a short recoil back to rest.
          c.layers.push({ start, end: release, clip: clips.aim ?? clips.gesture, fade: 0.001, phase: 'normalized' });
          if (clips.recoil) c.layers.push({ start: release, end: release + clips.recoil.duration, clip: clips.recoil, fade: 0.001, phase: 'time' });
          if (action.react) target.layers.push({ start: hit, end: hit + 0.7, clip: clips.startle, fade: 0.05, phase: 'time' });
          break;
        }
        case 'appear':
        case 'disappear': {
          end = start + action.duration;
          const target = action.do === 'appear' ? 1 : 0;
          const current = c.opacity[c.opacity.length - 1][1];
          c.opacity.push([start, current], [end, target]);
          break;
        }
        case 'wait':
          end = start + action.duration;
          break;
      }
    }

    spans.push({
      index,
      track: action.do === 'camera' ? 'camera' : action.char,
      do: action.do,
      start,
      end,
      label:
        action.do === 'shoot'
          ? `shoot → ${action.target}`
          : action.do === 'say' ? `“${action.text}”` : action.do === 'expression' ? action.value : action.do,
    });

    if (isWith(action.at)) prevEnd = Math.max(prevEnd, end);
    else {
      prevStart = start;
      prevEnd = end;
    }
    lastEnd = Math.max(lastEnd, end);
  });

  for (const c of chars.values()) {
    c.moves.sort((a, b) => a.start - b.start);
    c.facing.sort((a, b) => a.t - b.t);
    c.expressions.sort((a, b) => a.t - b.t);
    c.opacity.sort((a, b) => a[0] - b[0]);
  }
  camSegments.sort((a, b) => a.start - b.start);

  return {
    script,
    duration: script.video.duration ?? lastEnd + 1,
    ground,
    characters: [...chars.values()],
    style,
    hold: script.video.hold ?? style.hold,
    camera: { initial: camInitial, segments: camSegments },
    shots,
    spans,
  };
};

export const TIMING = { TURN_TIME };

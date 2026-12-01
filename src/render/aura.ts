import type { Ctx } from './platform.js';
import type { CharacterFrame } from '../engine/evaluate.js';
import { clamp, easings, hashRandom } from '../math.js';
import type { Mat } from '../rig/skeleton.js';

/**
 * Haki auras.
 * Conqueror: black-violet flames licking up around the character (drawn behind it),
 * red lightning crackling across it and a shockwave ring on release (drawn in front).
 * Observation: a soft cyan glow, sense ripples spreading over the ground and around the head,
 * glowing eyes, and afterimages at the positions the character foresees (drawn by the scene).
 * Armament: a swarm of AI drones coated in glossy black haki orbits the character and links
 * to the hardened fist (the hands themselves are blackened by the style drawer).
 * Everything derives from the aura age, so frames stay deterministic.
 */

const setMatrix = (ctx: Ctx, m: Mat) => ctx.setTransform(m[0], m[1], m[2], m[3], m[4], m[5]);

/** Fade in fast, fade out a bit slower. */
const strength = (aura: NonNullable<CharacterFrame['aura']>) =>
  clamp(aura.age / 0.25, 0, 1) * clamp(aura.remaining / 0.35, 0, 1);

/** Character box in scene space: feet centre, height and half width. */
const box = (cf: CharacterFrame) => {
  const { x, y, scale } = cf.shadow;
  const top = cf.bubbleAnchor.y + 14 * scale;
  return { x, y, scale, h: y - top, w: 46 * scale };
};

/** Closed flame silhouette: a wavy teardrop around the body whose tongues rise with time. */
const flamePath = (ctx: Ctx, cf: CharacterFrame, grow: number, t: number, seed: number) => {
  const { x, y, h, w } = box(cf);
  const cy = y - h * 0.48;
  const rx = w * (1.25 + grow);
  const ry = h * (0.62 + grow * 0.5);
  const N = 48;
  ctx.beginPath();
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * Math.PI * 2;
    const up = Math.max(0, -Math.sin(a)); // 1 at the top, 0 at the sides and below
    // Tongues: sharp spikes that travel upward, stronger at the top.
    const wave = Math.sin(a * 9 + t * 11 + seed) * 0.5 + Math.sin(a * 5 - t * 7 + seed * 2) * 0.5;
    const spike = Math.pow(Math.abs(wave), 3) * (0.25 + up * 0.75);
    const r = 1 + spike * 0.45;
    const px = x + Math.cos(a) * rx * r;
    // Flatten the bottom onto the ground, stretch the top into a flame tip.
    const py = cy + Math.sin(a) * ry * (Math.sin(a) > 0 ? 0.9 : r * (1 + up * 0.25));
    if (i === 0) ctx.moveTo(px, Math.min(py, y + 4));
    else ctx.lineTo(px, Math.min(py, y + 4));
  }
  ctx.closePath();
};

const drawConquerorBack = (ctx: Ctx, cf: CharacterFrame, cam: Mat) => {
  const aura = cf.aura!;
  const k = strength(aura) * cf.opacity;
  const t = aura.age;
  setMatrix(ctx, cam);
  const layers = [
    { grow: 0.55, color: '#1a0826', alpha: 0.35 },
    { grow: 0.3, color: '#3d1066', alpha: 0.5 },
    { grow: 0.1, color: '#120414', alpha: 0.55 },
  ];
  layers.forEach((l, i) => {
    flamePath(ctx, cf, l.grow * (0.7 + 0.3 * k), t + i * 0.37, cf.character.seed + i * 3.1);
    ctx.globalAlpha = l.alpha * k;
    ctx.fillStyle = l.color;
    ctx.fill();
  });
  // Rising embers.
  const { x, y, h, w } = box(cf);
  ctx.fillStyle = '#b04cff';
  for (let i = 0; i < 10; i++) {
    const r0 = hashRandom(cf.character.seed + i * 1.7);
    const life = (t * 0.9 + r0) % 1;
    const ex = x + (hashRandom(i * 4.3 + 1) - 0.5) * w * 3;
    const ey = y - life * h * 1.4;
    ctx.globalAlpha = k * (1 - life) * 0.9;
    ctx.beginPath();
    ctx.arc(ex, ey, (2.5 + r0 * 2) * cf.shadow.scale * 0.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
};

/** One jagged bolt from (x0, y0) toward angle a, length len. */
const bolt = (ctx: Ctx, x0: number, y0: number, a: number, len: number, seed: number) => {
  const steps = 6;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  for (let i = 1; i <= steps; i++) {
    const d = (len * i) / steps;
    const j = (hashRandom(seed + i * 2.3) - 0.5) * len * 0.35;
    ctx.lineTo(x0 + Math.cos(a) * d - Math.sin(a) * j, y0 + Math.sin(a) * d + Math.cos(a) * j);
  }
};

const drawConquerorFront = (ctx: Ctx, cf: CharacterFrame, cam: Mat) => {
  const aura = cf.aura!;
  const k = strength(aura) * cf.opacity;
  const { x, y, h, w, scale } = box(cf);
  setMatrix(ctx, cam);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Shockwave ring on release.
  const ring = clamp(aura.age / 0.6, 0, 1);
  if (ring < 1) {
    ctx.globalAlpha = (1 - ring) * cf.opacity;
    ctx.beginPath();
    ctx.ellipse(x, y - h * 0.5, w * (1 + ring * 9), h * (0.5 + ring * 2.2), 0, 0, Math.PI * 2);
    ctx.strokeStyle = '#120414';
    ctx.lineWidth = 10 * scale * (1 - ring) + 1;
    ctx.stroke();
    ctx.strokeStyle = '#e0283a';
    ctx.lineWidth = 4 * scale * (1 - ring) + 0.5;
    ctx.stroke();
  }

  // Red lightning: a new set of bolts every few frames.
  const tick = Math.floor(aura.age / 0.09);
  const count = 4;
  for (let i = 0; i < count; i++) {
    const seed = cf.character.seed * 13 + tick * 7.7 + i * 3.3;
    if (hashRandom(seed) < 0.25) continue; // flicker
    // Upward and sideways only, so bolts never dive into the floor.
    const a = -Math.PI / 2 + (hashRandom(seed + 1) - 0.5) * Math.PI * 0.95;
    const sx = x + (hashRandom(seed + 2) - 0.5) * w * 1.2;
    const sy = y - h * (0.2 + hashRandom(seed + 3) * 0.7);
    const len = (60 + hashRandom(seed + 4) * 70) * scale;
    bolt(ctx, sx, sy, a, len, seed);
    ctx.globalAlpha = k;
    ctx.strokeStyle = '#120414';
    ctx.lineWidth = 5.5 * scale;
    ctx.stroke();
    ctx.strokeStyle = '#ff2b3d';
    ctx.lineWidth = 2.4 * scale;
    ctx.stroke();
    ctx.strokeStyle = '#ffd0d4';
    ctx.lineWidth = 0.9 * scale;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
};

// ------------------------------------------------------------------ observation haki

const SENSE = '#5fe3ff';
export const AFTERIMAGE_TINT = 'rgba(95, 227, 255, 0.85)';
const RIPPLE_EVERY = 0.7;
const RIPPLE_LIFE = 1.4;

/** Ages of the ripples currently alive (a new one every RIPPLE_EVERY seconds). */
const ripples = (age: number): number[] => {
  const out: number[] = [];
  for (let start = Math.floor(age / RIPPLE_EVERY) * RIPPLE_EVERY; start >= 0 && age - start < RIPPLE_LIFE; start -= RIPPLE_EVERY) {
    out.push((age - start) / RIPPLE_LIFE);
  }
  return out;
};

/** Head-bone point in scene space (head-frame coordinates: chin at 0, eyes near (17, -32)). */
const headPoint = (cf: CharacterFrame, cam: Mat, lx: number, ly: number) => {
  const m = cf.parts.find((p) => p.bone === 'head')!.matrix;
  const x = m[0] * lx + m[2] * ly + m[4];
  const y = m[1] * lx + m[3] * ly + m[5];
  return { x: cam[0] * x + cam[2] * y + cam[4], y: cam[1] * x + cam[3] * y + cam[5] };
};

const drawObservationBack = (ctx: Ctx, cf: CharacterFrame, cam: Mat) => {
  const aura = cf.aura!;
  const k = strength(aura) * cf.opacity;
  const { x, y, h, w } = box(cf);
  setMatrix(ctx, cam);
  // Soft glow around the body.
  const g = ctx.createRadialGradient(x, y - h * 0.5, w * 0.3, x, y - h * 0.5, h * 0.85);
  g.addColorStop(0, 'rgba(95, 227, 255, 0.35)');
  g.addColorStop(1, 'rgba(95, 227, 255, 0)');
  ctx.globalAlpha = k;
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(x, y - h * 0.5, w * 3, h * 0.85, 0, 0, Math.PI * 2);
  ctx.fill();
  // Ripples spreading over the ground.
  ctx.strokeStyle = SENSE;
  for (const r of ripples(aura.age)) {
    ctx.globalAlpha = k * (1 - r) * 0.9;
    ctx.lineWidth = 3 * cf.shadow.scale * (1 - r) + 0.6;
    ctx.beginPath();
    ctx.ellipse(x, y, w * (0.8 + r * 7), w * (0.18 + r * 1.5), 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
};

const drawObservationFront = (ctx: Ctx, cf: CharacterFrame, cam: Mat) => {
  const aura = cf.aura!;
  const k = strength(aura) * cf.opacity;
  const { scale } = cf.shadow;
  const s = scale * cam[0];
  // Sense rings spreading from the head.
  const head = headPoint(cf, cam, 2, -34);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.strokeStyle = SENSE;
  for (const r of ripples(aura.age + RIPPLE_EVERY / 2)) {
    ctx.globalAlpha = k * (1 - r) * 0.8;
    ctx.lineWidth = 2.5 * s * (1 - r) + 0.5;
    ctx.setLineDash([10 * s, 7 * s]);
    ctx.beginPath();
    ctx.arc(head.x, head.y, 40 * s + r * 150 * s, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.setLineDash([]);
  // Glowing eyes: a bright core with a short horizontal glint.
  const pulse = 0.75 + 0.25 * Math.sin(aura.age * 6);
  for (const ex of [10, 24]) {
    const e = headPoint(cf, cam, ex, -32);
    const glow = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, 14 * s);
    glow.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    glow.addColorStop(0.3, 'rgba(95, 227, 255, 0.8)');
    glow.addColorStop(1, 'rgba(95, 227, 255, 0)');
    ctx.globalAlpha = k * pulse;
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(e.x, e.y, 14 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.4 * s;
    ctx.beginPath();
    ctx.moveTo(e.x - 9 * s * pulse, e.y);
    ctx.lineTo(e.x + 9 * s * pulse, e.y);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
};

/**
 * Afterimages for observation haki: ghosts sliding out to both sides and back,
 * as if showing the moves the character already sees coming. Offsets are scene px.
 */
export const afterimageOffsets = (cf: CharacterFrame): { dx: number; alpha: number }[] => {
  const aura = cf.aura;
  if (!aura || aura.kind !== 'observation') return [];
  const k = strength(aura);
  const reach = 70 * cf.shadow.scale * Math.abs(Math.sin(aura.age * 1.6));
  return [
    { dx: reach, alpha: 0.35 * k },
    { dx: -reach * 0.7, alpha: 0.25 * k },
  ];
};

// ------------------------------------------------------------------ armament haki (AI drone swarm)

const DRONE_EYE = '#5fe3ff';
const HAKI_RIM = '#8a4dff';

/** Scene-space point of a bone-local point, through the camera. */
const bonePoint = (cf: CharacterFrame, cam: Mat, bone: string, lx: number, ly: number) => {
  const m = cf.parts.find((p) => p.bone === bone)!.matrix;
  const x = m[0] * lx + m[2] * ly + m[4];
  const y = m[1] * lx + m[3] * ly + m[5];
  return { x: cam[0] * x + cam[2] * y + cam[4], y: cam[1] * x + cam[3] * y + cam[5] };
};

const SPAWN_GAP = 0.12;
const DRONE_SIZE = 0.62;

interface DronePos {
  x: number;
  y: number;
  /** Pixel scale of this drone (perspective included). */
  s: number;
  /** Screen direction it flies in (eyes look that way). */
  dir: number;
  /** True when on the near half of the orbit (drawn over the character). */
  front: boolean;
  /** 0..1 pop-in progress. */
  pop: number;
}

/**
 * The swarm orbits the body on a tilted ellipse, each drone at its own height so the
 * ring reads as a loose helix. Drones on the near half pass in front of the character.
 */
const droneSwarm = (cf: CharacterFrame, cam: Mat): DronePos[] => {
  const aura = cf.aura!;
  const { x, y, h, w } = box(cf);
  const n = aura.drones;
  const out: DronePos[] = [];
  for (let i = 0; i < n; i++) {
    const born = aura.age - i * SPAWN_GAP;
    const pop = easings.backOut(clamp(born / 0.45, 0, 1));
    const theta = aura.age * 1.5 + (i / n) * Math.PI * 2;
    const spread = n > 1 ? i / (n - 1) - 0.5 : 0;
    // Launch from the fist outward to the orbit.
    const reach = easings.easeOut(clamp(born / 0.6, 0, 1));
    const sx = x + Math.cos(theta) * w * 2.3 * reach;
    const sy =
      y - h * (0.5 + spread * 0.55) + Math.sin(theta) * w * 0.55 * reach + Math.sin(aura.age * 3 + i * 1.7) * 4 * cf.shadow.scale;
    const depth = 0.85 + 0.15 * Math.sin(theta);
    out.push({
      x: cam[0] * sx + cam[4],
      y: cam[3] * sy + cam[5],
      s: cf.shadow.scale * cam[0] * DRONE_SIZE * depth,
      dir: -Math.sin(theta) >= 0 ? 1 : -1,
      front: Math.sin(theta) > 0,
      pop,
    });
  }
  return out;
};

const drawArmamentBack = (ctx: Ctx, cf: CharacterFrame, cam: Mat) => {
  const aura = cf.aura!;
  const k = strength(aura) * cf.opacity;
  const { x, y, h, w } = box(cf);
  setMatrix(ctx, cam);
  // Dark haki haze inside the orbit.
  const g = ctx.createRadialGradient(x, y - h * 0.5, w * 0.5, x, y - h * 0.5, w * 3);
  g.addColorStop(0, 'rgba(60, 20, 110, 0.35)');
  g.addColorStop(1, 'rgba(60, 20, 110, 0)');
  ctx.globalAlpha = k;
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(x, y - h * 0.5, w * 3, h * 0.75, 0, 0, Math.PI * 2);
  ctx.fill();
  // Drones on the far half of the orbit, dimmed a little by distance.
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (const d of droneSwarm(cf, cam)) if (!d.front) placeDrone(ctx, d, k * 0.85, aura.age);
  ctx.globalAlpha = 1;
};

const drawDrone = (ctx: Ctx, x: number, y: number, s: number, dir: number, t: number) => {
  const R = 20 * s;
  const ink = (w: number) => {
    ctx.strokeStyle = '#262626';
    ctx.lineWidth = w * s;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
  };
  // Thruster flame under the body.
  const flick = 0.8 + 0.2 * Math.sin(t * 40);
  ctx.beginPath();
  ctx.moveTo(x - 6 * s, y + R * 0.8);
  ctx.quadraticCurveTo(x, y + R * 0.8 + 22 * s * flick, x + 6 * s, y + R * 0.8);
  ctx.closePath();
  ctx.fillStyle = 'rgba(95, 227, 255, 0.85)';
  ctx.fill();
  // Antenna with a blinking tip.
  ink(2.2);
  ctx.beginPath();
  ctx.moveTo(x - dir * 4 * s, y - R + 2 * s);
  ctx.lineTo(x - dir * 9 * s, y - R - 12 * s);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x - dir * 9 * s, y - R - 13 * s, 3.4 * s, 0, Math.PI * 2);
  ctx.fillStyle = Math.sin(t * 8) > 0 ? '#ff3b4a' : '#7a1f2a';
  ctx.fill();
  ink(1.6);
  ctx.stroke();
  // Side fins.
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(x + side * R * 0.85, y - 6 * s);
    ctx.lineTo(x + side * (R + 12 * s), y - 2 * s + Math.sin(t * 6 + side) * 2 * s);
    ctx.lineTo(x + side * R * 0.85, y + 8 * s);
    ctx.closePath();
    ctx.fillStyle = '#23222c';
    ctx.fill();
    ink(2);
    ctx.stroke();
  }
  // Glossy black hardened shell.
  const shell = ctx.createRadialGradient(x - R * 0.35, y - R * 0.4, R * 0.1, x, y, R);
  shell.addColorStop(0, '#4a4658');
  shell.addColorStop(0.55, '#17161d');
  shell.addColorStop(1, '#08080b');
  ctx.beginPath();
  ctx.arc(x, y, R, 0, Math.PI * 2);
  ctx.fillStyle = shell;
  ctx.fill();
  ink(2.7);
  ctx.stroke();
  // Violet haki rim light and a white specular streak.
  ctx.strokeStyle = HAKI_RIM;
  ctx.lineWidth = 2 * s;
  ctx.beginPath();
  ctx.arc(x, y, R - 3 * s, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.2 * s;
  ctx.beginPath();
  ctx.arc(x, y, R - 5 * s, Math.PI * 1.15, Math.PI * 1.45);
  ctx.stroke();
  // Face screen turned toward where the character faces, with two eyes and a smile.
  const fx = x + dir * 5 * s;
  ctx.beginPath();
  ctx.roundRect(fx - 12 * s, y - 7 * s, 24 * s, 13 * s, 5 * s);
  ctx.fillStyle = '#061820';
  ctx.fill();
  ink(1.6);
  ctx.stroke();
  const blink = t % 2.6 < 0.12 ? 0.15 : 1;
  const look = dir * 1.5 * s;
  ctx.fillStyle = DRONE_EYE;
  for (const ex of [-5, 5]) {
    ctx.beginPath();
    ctx.ellipse(fx + ex * s + look, y - 1.5 * s, 2.6 * s, 3.4 * s * blink, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = DRONE_EYE;
  ctx.lineWidth = 1.3 * s;
  ctx.beginPath();
  ctx.moveTo(fx - 3 * s + look, y + 3 * s);
  ctx.quadraticCurveTo(fx + look, y + 5 * s, fx + 3 * s + look, y + 3 * s);
  ctx.stroke();
};

/** Draw one drone, scaled by its pop-in. */
const placeDrone = (ctx: Ctx, d: DronePos, alpha: number, t: number) => {
  if (d.pop <= 0.01) return;
  ctx.globalAlpha = alpha;
  ctx.save();
  ctx.translate(d.x, d.y);
  ctx.scale(d.pop, d.pop);
  ctx.translate(-d.x, -d.y);
  drawDrone(ctx, d.x, d.y, d.s, d.dir, t + d.x * 0.01);
  ctx.restore();
};

const drawArmamentFront = (ctx: Ctx, cf: CharacterFrame, cam: Mat) => {
  const aura = cf.aura!;
  const k = strength(aura) * cf.opacity;
  const swarm = droneSwarm(cf, cam);
  const fist = bonePoint(cf, cam, 'handF', 0, 0);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  // Data links from the near drones to the hardened fist, a pulse running down each.
  swarm.forEach((d, i) => {
    if (!d.front || d.pop < 0.9) return;
    ctx.globalAlpha = k * 0.6;
    ctx.strokeStyle = HAKI_RIM;
    ctx.lineWidth = 1.8 * d.s;
    ctx.setLineDash([6 * d.s, 5 * d.s]);
    ctx.lineDashOffset = -aura.age * 40 * d.s;
    ctx.beginPath();
    ctx.moveTo(d.x, d.y);
    ctx.lineTo(fist.x, fist.y);
    ctx.stroke();
    ctx.setLineDash([]);
    const u = (aura.age * 1.4 + i * 0.37) % 1;
    ctx.globalAlpha = k;
    ctx.fillStyle = DRONE_EYE;
    ctx.beginPath();
    ctx.arc(d.x + (fist.x - d.x) * u, d.y + (fist.y - d.y) * u, 3 * d.s, 0, Math.PI * 2);
    ctx.fill();
  });
  for (const d of swarm) if (d.front) placeDrone(ctx, d, k, aura.age);
  // Launch flash at the fist.
  const ring = clamp(aura.age / 0.5, 0, 1);
  if (ring < 1) {
    const s = cf.shadow.scale * cam[0];
    ctx.globalAlpha = (1 - ring) * cf.opacity;
    ctx.strokeStyle = HAKI_RIM;
    ctx.lineWidth = 5 * s * (1 - ring) + 0.5;
    ctx.beginPath();
    ctx.arc(fist.x, fist.y, 10 * s + ring * 90 * s, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
};

// ------------------------------------------------------------------ entry

export const drawAuraBack = (ctx: Ctx, cf: CharacterFrame, cam: Mat) => {
  if (!cf.aura) return;
  if (cf.aura.kind === 'observation') drawObservationBack(ctx, cf, cam);
  else if (cf.aura.kind === 'armament') drawArmamentBack(ctx, cf, cam);
  else drawConquerorBack(ctx, cf, cam);
};

export const drawAuraFront = (ctx: Ctx, cf: CharacterFrame, cam: Mat) => {
  if (!cf.aura) return;
  if (cf.aura.kind === 'observation') drawObservationFront(ctx, cf, cam);
  else if (cf.aura.kind === 'armament') drawArmamentFront(ctx, cf, cam);
  else drawConquerorFront(ctx, cf, cam);
};

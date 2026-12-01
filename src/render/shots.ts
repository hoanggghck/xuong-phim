import type { Ctx } from './platform.js';
import type { Frame, ShotFrame } from '../engine/evaluate.js';
import { IMPACT_TIME } from '../engine/compile.js';
import { clamp, easings, hashRandom, lerp } from '../math.js';
import type { Mat } from '../rig/skeleton.js';

/**
 * Slingshot shots: a pellet or a fireball arcing from the fork to the target's face, then an
 * impact burst ("BỐP!" star for a pellet, flames and smoke with "BÙM!" for fire).
 * Everything derives from flight progress and impact age, so frames stay deterministic.
 */

const INK = '#262626';
const FONT = '"Segoe UI", "Arial Rounded MT Bold", Arial, sans-serif';

/** Position along a shallow arc (peaks at mid-flight, height grows with distance). */
const along = (s: ShotFrame, u: number) => {
  const dist = Math.hypot(s.to.x - s.from.x, s.to.y - s.from.y);
  return {
    x: lerp(s.from.x, s.to.x, u),
    y: lerp(s.from.y, s.to.y, u) - Math.sin(Math.PI * u) * dist * 0.08,
  };
};

const disc = (ctx: Ctx, x: number, y: number, r: number, fill: string, line = 0) => {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
  if (line) {
    ctx.strokeStyle = INK;
    ctx.lineWidth = line;
    ctx.stroke();
  }
};

/** Spiky star outline centred at (x, y). */
const starPath = (ctx: Ctx, x: number, y: number, outer: number, inner: number, points: number, spin: number) => {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const a = spin + (i / (points * 2)) * Math.PI * 2;
    const r = (i % 2 ? inner : outer) * (0.85 + 0.3 * hashRandom(i * 3.7));
    const px = x + Math.cos(a) * r;
    const py = y + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
};

const drawFlight = (ctx: Ctx, s: ShotFrame) => {
  const k = s.scale;
  const p = along(s, s.progress);
  if (s.ammo === 'fire') {
    // Flame tail: a string of shrinking, cooling blobs behind the ball.
    for (let i = 8; i >= 1; i--) {
      const q = along(s, Math.max(0, s.progress - i * 0.035));
      ctx.globalAlpha = 0.85 * (1 - i / 9);
      disc(ctx, q.x, q.y + Math.sin(i * 1.9 + s.progress * 30) * 2 * k, (9 - i * 0.7) * k, i > 4 ? '#e0393e' : '#ff8a2a');
    }
    ctx.globalAlpha = 1;
    disc(ctx, p.x, p.y, 10 * k, '#ff8a2a', 2.2);
    disc(ctx, p.x + 1.5 * k, p.y - 1.5 * k, 6 * k, '#ffd84a');
    disc(ctx, p.x + 2.5 * k, p.y - 2.5 * k, 2.6 * k, '#fffbe6');
    return;
  }
  // Pellet: speed streaks trailing behind a small dark-green ball.
  const back = along(s, Math.max(0, s.progress - 0.22));
  ctx.lineCap = 'round';
  for (const [dy, w, a] of [[0, 3, 0.55], [-4, 1.6, 0.35], [4, 1.6, 0.35]] as const) {
    ctx.globalAlpha = a;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = w * k;
    ctx.beginPath();
    ctx.moveTo(back.x, back.y + dy * k);
    ctx.lineTo(p.x, p.y + dy * k);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  disc(ctx, p.x, p.y, 4.5 * k, '#3f7a3a', 2);
  disc(ctx, p.x - 1.2 * k, p.y - 1.4 * k, 1.3 * k, '#cde8b8');
};

const drawImpact = (ctx: Ctx, s: ShotFrame) => {
  const k = s.scale;
  const { x, y } = s.to;
  const u = clamp(s.impact / IMPACT_TIME, 0, 1);
  const pop = easings.backOut(clamp(s.impact / 0.12, 0, 1));
  const fade = clamp((1 - u) / 0.35, 0, 1);
  ctx.globalAlpha = fade;
  if (s.ammo === 'fire') {
    // Smoke puffs drifting up, then the flame burst.
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.4;
      const d = (14 + 26 * u) * k;
      disc(ctx, x + Math.cos(a) * d, y + Math.sin(a) * d * 0.7 - u * 30 * k, (10 + 8 * u) * k, i % 2 ? '#6b6b6b' : '#8a8a8a');
    }
    starPath(ctx, x, y, 34 * k * pop, 16 * k * pop, 9, 0.3);
    ctx.fillStyle = '#e0393e';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.stroke();
    starPath(ctx, x, y, 22 * k * pop, 10 * k * pop, 9, 0.6);
    ctx.fillStyle = '#ffb02e';
    ctx.fill();
    disc(ctx, x, y, 7 * k * pop, '#fff1a8');
  } else {
    starPath(ctx, x, y, 26 * k * pop, 12 * k * pop, 8, 0.2);
    ctx.fillStyle = '#ffe14d';
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.stroke();
    // Little stars flying off.
    for (let i = 0; i < 4; i++) {
      const a = -Math.PI / 2 + (i - 1.5) * 0.7;
      const d = (20 + 40 * u) * k;
      starPath(ctx, x + Math.cos(a) * d, y + Math.sin(a) * d, 6 * k, 2.6 * k, 5, u * 6);
      ctx.fillStyle = '#ffe14d';
      ctx.fill();
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }
  }
  // Sound-effect word popping up above the hit.
  ctx.font = `900 ${Math.round(26 * k * pop)}px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const tx = x + 30 * k;
  const ty = y - (36 + 14 * u) * k;
  ctx.lineJoin = 'round';
  ctx.lineWidth = 6;
  ctx.strokeStyle = INK;
  const word = s.ammo === 'fire' ? 'BÙM!' : 'BỐP!';
  ctx.strokeText(word, tx, ty);
  ctx.fillStyle = s.ammo === 'fire' ? '#ff8a2a' : '#ffffff';
  ctx.fillText(word, tx, ty);
  ctx.globalAlpha = 1;
};

/** Draw every shot of the frame on top of the characters. */
export const drawShots = (ctx: Ctx, frame: Frame, cam: Mat) => {
  if (!frame.shots.length) return;
  ctx.setTransform(cam[0], cam[1], cam[2], cam[3], cam[4], cam[5]);
  for (const s of frame.shots) {
    if (s.impact < 0) drawFlight(ctx, s);
    else drawImpact(ctx, s);
  }
};

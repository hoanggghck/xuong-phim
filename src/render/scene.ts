import { platform, type Ctx, type Layer } from './platform.js';
import { AFTERIMAGE_TINT, afterimageOffsets, drawAuraBack, drawAuraFront } from './aura.js';
import { drawDialog, pixelate } from './pixel.js';
import { drawShots } from './shots.js';
import { wrapText } from './text.js';
import type { CompiledScene } from '../engine/compile.js';
import type { CharacterFrame, Frame } from '../engine/evaluate.js';
import { clamp, easings, shade } from '../math.js';
import { multiply, type Mat } from '../rig/skeleton.js';
import type { BackdropShape } from '../script/schema.js';

export const FONT_STACK = '"Segoe UI", "Arial Rounded MT Bold", Arial, sans-serif';

const setMatrix = (ctx: Ctx, m: Mat) => ctx.setTransform(m[0], m[1], m[2], m[3], m[4], m[5]);

const cameraMatrix = (frame: Frame, width: number, height: number): Mat => {
  const { x, y, zoom } = frame.camera;
  return [zoom, 0, 0, zoom, width / 2 - x * zoom, height / 2 - y * zoom];
};

/**
 * Stroke first at double width, then fill on top: only the outer half of the line
 * survives, so compound shapes (clouds, tree crowns) get one clean silhouette.
 */
const paint = (ctx: Ctx, shape: { fill: string; stroke?: string; lineWidth: number }) => {
  if (shape.stroke) {
    ctx.strokeStyle = shape.stroke;
    ctx.lineWidth = shape.lineWidth * 2;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
  ctx.fillStyle = shape.fill;
  ctx.fill();
};

/** Rough world bounds [x0, y0, x1, y1] of a shape, stroke excluded. */
const boundsCache = new WeakMap<BackdropShape, readonly [number, number, number, number]>();
const shapeBounds = (s: BackdropShape) => {
  const known = boundsCache.get(s);
  if (known) return known;
  const around = (x: number, y: number, rx: number, ry: number) => [x - rx, y - ry, x + rx, y + ry] as const;
  const measure = () => {
    switch (s.type) {
      case 'rect': return [Math.min(s.x, s.x + s.w), Math.min(s.y, s.y + s.h), Math.max(s.x, s.x + s.w), Math.max(s.y, s.y + s.h)] as const;
      case 'circle': return around(s.x, s.y, s.r, s.r);
      case 'ellipse': return around(s.x, s.y, s.rx, s.ry);
      case 'polygon': {
        const xs = s.points.map((p) => p[0]), ys = s.points.map((p) => p[1]);
        return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] as const;
      }
      case 'text': return around(s.x, s.y, s.text.length * s.size * 1.2, s.size * 2);
      default: return around(s.x, s.y, s.size * 300, s.size * 300);
    }
  };
  const b = measure();
  boundsCache.set(s, b);
  return b;
};

const drawBackdropShape = (ctx: Ctx, s: BackdropShape, time = 0) => {
  ctx.globalAlpha = s.opacity;
  ctx.beginPath();
  switch (s.type) {
    case 'rect':
      ctx.roundRect(s.x, s.y, s.w, s.h, s.r);
      paint(ctx, s);
      break;
    case 'circle':
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      paint(ctx, s);
      break;
    case 'ellipse':
      ctx.ellipse(s.x, s.y, s.rx, s.ry, 0, 0, Math.PI * 2);
      paint(ctx, s);
      break;
    case 'polygon':
      s.points.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
      ctx.closePath();
      paint(ctx, s);
      break;
    case 'tree': {
      const k = s.size;
      ctx.roundRect(s.x - 9 * k, s.y - 70 * k, 18 * k, 70 * k, 4 * k);
      paint(ctx, { fill: '#7a5230', stroke: s.stroke ?? shade('#7a5230', 0.4), lineWidth: s.stroke ? s.lineWidth : 2.5 });
      ctx.beginPath();
      for (const [dx, dy, r] of [[0, -120, 46], [-34, -88, 34], [34, -88, 34], [0, -80, 36]] as const) {
        ctx.moveTo(s.x + (dx + r) * k, s.y + dy * k);
        ctx.arc(s.x + dx * k, s.y + dy * k, r * k, 0, Math.PI * 2);
      }
      paint(ctx, { fill: s.fill, stroke: s.stroke ?? shade(s.fill, 0.35), lineWidth: s.stroke ? s.lineWidth : 2.5 });
      break;
    }
    case 'bush': {
      // Leafy mound sitting flat on the ground line; leaves shake while rustling.
      const k = s.size;
      const shaking = s.rustle?.some(([from, to]) => time >= from && time < to) ?? false;
      const BLOBS = [[-58, -26, 30], [-30, -52, 36], [8, -64, 40], [44, -50, 35], [70, -26, 27], [0, -28, 46]] as const;
      const sway = (i: number) => (shaking ? Math.sin(time * 38 + i * 1.7) * 3.2 * k : 0);
      ctx.save();
      ctx.beginPath();
      ctx.rect(s.x - 200 * k, s.y - 220 * k, 400 * k, 220 * k + 1);
      ctx.clip();
      ctx.beginPath();
      BLOBS.forEach(([dx, dy, r], i) => {
        const bx = s.x + dx * k + sway(i);
        const by = s.y + dy * k + sway(i + 3) * 0.4;
        ctx.moveTo(bx + r * k, by);
        ctx.arc(bx, by, r * k, 0, Math.PI * 2);
      });
      paint(ctx, s);
      // Leaf ticks (darker) and highlights (lighter) inside the mound.
      ctx.lineCap = 'round';
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = shade(s.fill, 0.3);
      for (const [dx, dy] of [[-44, -30], [-18, -50], [20, -58], [50, -34], [-6, -22], [30, -20], [-36, -12]] as const) {
        const lx = s.x + dx * k + sway(dx);
        const ly = s.y + dy * k;
        ctx.beginPath();
        ctx.moveTo(lx - 5 * k, ly - 4 * k);
        ctx.quadraticCurveTo(lx, ly + 2 * k, lx + 5 * k, ly - 4 * k);
        ctx.stroke();
      }
      ctx.strokeStyle = shade(s.fill, -0.35);
      ctx.lineWidth = 3;
      for (const [dx, dy, r] of [[-30, -52, 36], [8, -64, 40], [44, -50, 35]] as const) {
        const bx = s.x + dx * k + sway(dx);
        ctx.beginPath();
        ctx.arc(bx, s.y + dy * k, r * k * 0.7, Math.PI * 1.15, Math.PI * 1.45);
        ctx.stroke();
      }
      ctx.restore();
      if (shaking) {
        // A few leaves flicking off the top.
        ctx.fillStyle = s.fill;
        for (let i = 0; i < 3; i++) {
          const ph = (time * 2.2 + i * 0.33) % 1;
          ctx.beginPath();
          ctx.ellipse(s.x + (i - 1) * 40 * k + ph * 20 * k, s.y - (100 + ph * 40) * k, 5 * k, 2.6 * k, ph * 6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      break;
    }
    case 'cloud': {
      const k = s.size;
      for (const [dx, dy, r] of [[-38, 6, 26], [0, -8, 36], [38, 6, 26], [0, 12, 26]] as const) {
        ctx.moveTo(s.x + (dx + r) * k, s.y + dy * k);
        ctx.arc(s.x + dx * k, s.y + dy * k, r * k, 0, Math.PI * 2);
      }
      paint(ctx, s);
      break;
    }
    case 'text':
      ctx.font = `bold ${s.size}px ${FONT_STACK}`;
      ctx.textAlign = s.align;
      ctx.textBaseline = 'middle';
      ctx.fillStyle = s.fill;
      if (s.stroke) {
        ctx.strokeStyle = s.stroke;
        ctx.lineWidth = s.lineWidth;
        ctx.strokeText(s.text, s.x, s.y);
      }
      ctx.fillText(s.text, s.x, s.y);
      break;
  }
  ctx.globalAlpha = 1;
};

const drawCharacter = (ctx: Ctx, scene: CompiledScene, cf: CharacterFrame, cam: Mat) => {
  const { def } = cf.character;
  for (const { part, matrix } of cf.parts) {
    setMatrix(ctx, multiply(cam, matrix));
    scene.style.drawPart(ctx, part, { def, face: cf.face });
  }
};

const drawShadow = (ctx: Ctx, cf: CharacterFrame, cam: Mat) => {
  const { x, y, lift, scale } = cf.shadow;
  const k = clamp(1 - lift / 220, 0.4, 1);
  setMatrix(ctx, cam);
  ctx.globalAlpha = 0.22 * k * cf.opacity;
  ctx.fillStyle = '#000000';
  ctx.beginPath();
  ctx.ellipse(x, y + 2, 34 * scale * k, 7 * scale * k, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
};

const drawBubble = (ctx: Ctx, scene: CompiledScene, cf: CharacterFrame, cam: Mat) => {
  const look = scene.style.bubble;
  const sceneWidth = scene.script.video.width;
  const sp = cf.speech;
  if (!sp) return;
  const fontSize = 24;
  ctx.font = `${look.fontWeight} ${fontSize}px ${FONT_STACK}`;
  const fullLines = wrapText(ctx, sp.text, 300);
  const lineH = fontSize * 1.3;
  const padX = 18;
  const padY = 12;
  const w = Math.max(...fullLines.map((l) => ctx.measureText(l).width)) + padX * 2;
  const h = fullLines.length * lineH + padY * 2;

  const anchor = cf.bubbleAnchor;
  const tailH = 22;
  let bx = anchor.x - w / 2;
  bx = clamp(bx, 12, sceneWidth - w - 12);
  const by = anchor.y - h - tailH;

  // Pop in, fade out.
  const pop = easings.backOut(clamp(sp.age / 0.22, 0, 1));
  const alpha = clamp(sp.remaining / 0.2, 0, 1) * cf.opacity;
  const pivotX = clamp(anchor.x, bx + 20, bx + w - 20);
  setMatrix(ctx, multiply(cam, [pop, 0, 0, pop, pivotX * (1 - pop), anchor.y * (1 - pop)]));
  ctx.globalAlpha = alpha;

  ctx.beginPath();
  ctx.roundRect(bx, by, w, h, look.radius);
  ctx.moveTo(pivotX - 12, by + h - 1);
  ctx.lineTo(anchor.x, anchor.y - 4);
  ctx.lineTo(pivotX + 10, by + h - 1);
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = look.stroke;
  ctx.lineJoin = 'round';
  ctx.lineWidth = look.lineWidth;
  ctx.stroke();
  ctx.fill();

  // Typewriter reveal.
  const total = sp.text.length;
  let shown = Math.ceil(total * sp.progress);
  ctx.fillStyle = '#1f1f1f';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  fullLines.forEach((line, i) => {
    if (shown <= 0) return;
    const visible = line.slice(0, shown);
    shown -= line.length + 1;
    ctx.fillText(visible, bx + padX, by + padY + i * lineH + 2);
  });
  ctx.globalAlpha = 1;
};

let layerCanvas: Layer | undefined;
let ghostCanvas: Layer | undefined;

/** Observation haki: cyan ghosts of the character at the positions it foresees. */
const drawAfterimages = (ctx: Ctx, scene: CompiledScene, cf: CharacterFrame, cam: Mat) => {
  const ghosts = afterimageOffsets(cf);
  if (!ghosts.length) return;
  const { width, height } = scene.script.video;
  if (!ghostCanvas || ghostCanvas.width !== width || ghostCanvas.height !== height) ghostCanvas = platform().createLayer(width, height);
  const gctx = ghostCanvas.getContext('2d') as Ctx;
  gctx.setTransform(1, 0, 0, 1, 0, 0);
  gctx.globalCompositeOperation = 'source-over';
  gctx.clearRect(0, 0, width, height);
  drawCharacter(gctx, scene, cf, cam);
  // Tint the whole silhouette.
  gctx.setTransform(1, 0, 0, 1, 0, 0);
  gctx.globalCompositeOperation = 'source-atop';
  gctx.fillStyle = AFTERIMAGE_TINT;
  gctx.fillRect(0, 0, width, height);
  gctx.globalCompositeOperation = 'source-over';
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  for (const g of ghosts) {
    ctx.globalAlpha = g.alpha * cf.opacity;
    ctx.drawImage(ghostCanvas as CanvasImageSource, g.dx * cam[0], 0);
  }
  ctx.globalAlpha = 1;
};

let worldCanvas: Layer | undefined;

export const drawFrame = (ctx: Ctx, scene: CompiledScene, frame: Frame) => {
  const { width, height } = scene.script.video;
  const cam = cameraMatrix(frame, width, height);
  const ordered = frame.characters.filter((cf) => cf.opacity > 0).sort((a, b) => a.shadow.y + a.character.def.depthShift - b.shadow.y - b.character.def.depthShift);
  const px = scene.script.video.pixel ?? scene.style.pixel?.size;
  if (!px) {
    drawWorld(ctx, scene, frame, cam);
    for (const cf of ordered) drawBubble(ctx, scene, cf, cam);
    return;
  }
  // Pixel art: draw the world at full size, resample it onto the coarse grid, blow it
  // back up with hard edges, then put the dialog windows on top at full resolution.
  if (!worldCanvas || worldCanvas.width !== width || worldCanvas.height !== height) worldCanvas = platform().createLayer(width, height);
  const wctx = worldCanvas.getContext('2d') as Ctx;
  drawWorld(wctx, scene, frame, cam);
  const low = pixelate(wctx, width, height, px);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(low as CanvasImageSource, 0, 0, low.width * px, low.height * px);
  ctx.imageSmoothingEnabled = true;
  for (const cf of ordered) drawDialog(ctx, cf, cam, width, px);
};

const drawWorld = (ctx: Ctx, scene: CompiledScene, frame: Frame, cam: Mat) => {
  const { width, height, background } = scene.script.video;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (typeof background === 'string') ctx.fillStyle = background;
  else {
    const g = ctx.createLinearGradient(0, 0, 0, height);
    g.addColorStop(0, background.top);
    g.addColorStop(1, background.bottom);
    ctx.fillStyle = g;
  }
  ctx.fillRect(0, 0, width, height);

  setMatrix(ctx, cam);

  const ground = scene.script.ground;
  if (ground) {
    ctx.fillStyle = ground.color;
    ctx.fillRect(-width * 4, scene.ground, width * 9, height * 4);
    const ink = scene.style.ink;
    if (ground.line && ink) {
      ctx.fillStyle = ink.color;
      ctx.fillRect(-width * 4, scene.ground - ink.width / 2, width * 9, ink.width);
    } else if (ground.line) {
      ctx.fillStyle = shade(ground.color, 0.18);
      ctx.fillRect(-width * 4, scene.ground, width * 9, 4);
    }
  }
  const ink = scene.style.ink;
  const shown = (shape: BackdropShape) => !shape.when || shape.when.some(([from, to]) => frame.time >= from && frame.time < to);
  const drawShape = (shape: BackdropShape) => {
    // Inked styles outline backdrop shapes too, unless the script sets a stroke.
    const inked = ink && !shape.stroke && shape.type !== 'text' ? { ...shape, stroke: ink.color, lineWidth: ink.width } : shape;
    const d = shape.drift;
    let m = cam;
    if (d) {
      const u = (frame.time - d.at) / d.for;
      const k = easings[d.easing](d.loop ? u - Math.floor(u) : clamp(u, 0, 1));
      m = multiply(cam, [1, 0, 0, 1, d.dx * k, d.dy * k]);
    }
    // Skip shapes that fall outside the frame (other sets of a long film).
    const [x0, y0, x1, y1] = shapeBounds(shape);
    const cx = m[0] * (x0 + x1) / 2 + m[2] * (y0 + y1) / 2 + m[4], cy = m[1] * (x0 + x1) / 2 + m[3] * (y0 + y1) / 2 + m[5];
    const scale = Math.hypot(m[0], m[1]), reach = (Math.hypot(x1 - x0, y1 - y0) / 2 + inked.lineWidth) * scale;
    if (cx + reach < 0 || cy + reach < 0 || cx - reach > width || cy - reach > height) return;
    setMatrix(ctx, m);
    drawBackdropShape(ctx, inked, frame.time);
  };
  // Shapes without depth are the backdrop; shapes with depth are props that sort
  // with the characters (by feet y), so a table can sit between two rows of people.
  for (const shape of scene.script.backdrop) if (shape.depth === undefined && shown(shape)) drawShape(shape);

  type Item = { depth: number; order: number } & ({ cf: CharacterFrame } | { shape: BackdropShape });
  const items: Item[] = [
    ...frame.characters.map((cf, order) => ({ depth: cf.shadow.y + cf.character.def.depthShift, order, cf })),
    ...scene.script.backdrop
      .filter((s) => s.depth !== undefined && shown(s))
      .map((shape, order) => ({ depth: shape.depth!, order: 1000 + order, shape })),
  ].sort((a, b) => a.depth - b.depth || a.order - b.order);

  for (const item of items) {
    if ('shape' in item) {
      drawShape(item.shape);
      continue;
    }
    const { cf } = item;
    if (cf.opacity <= 0) continue;
    if (cf.character.def.shadow) drawShadow(ctx, cf, cam);
    drawAuraBack(ctx, cf, cam);
    drawAfterimages(ctx, scene, cf, cam);
    if (cf.opacity >= 1) {
      drawCharacter(ctx, scene, cf, cam);
      drawAuraFront(ctx, cf, cam);
      continue;
    }
    // Draw on a separate layer so overlapping parts fade as one.
    layerCanvas ??= platform().createLayer(width, height);
    if (layerCanvas.width !== width || layerCanvas.height !== height) layerCanvas = platform().createLayer(width, height);
    const lctx = layerCanvas.getContext('2d') as Ctx;
    lctx.setTransform(1, 0, 0, 1, 0, 0);
    lctx.clearRect(0, 0, width, height);
    drawCharacter(lctx, scene, cf, cam);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = cf.opacity;
    ctx.drawImage(layerCanvas as CanvasImageSource, 0, 0);
    ctx.globalAlpha = 1;
    drawAuraFront(ctx, cf, cam);
  }
  drawShots(ctx, frame, cam);
};

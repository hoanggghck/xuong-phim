// Drawing surface: shape primitives, depth origin and the list of sets.

export const W = 1280, H = 720, GAP = 1000, CARD_STEP = 1400;

export const backdrop = [];
export let CUR = 0; // y offset of the set being drawn into (depths are set-relative)
export const characters = [];
export const actions = [];
export const r2 = (n) => Math.round(n * 100) / 100;

// ---------- shape helpers (absolute coords; o.depth is set-relative) ----------
// Defaults (when, drift) for every shape drawn inside fn.
let GROUP = null;
export const group = (o, fn) => { const prev = GROUP; GROUP = { ...prev, ...o }; fn(); GROUP = prev; };
export const push = (shape, o = {}) => {
  if (!o.ink && shape.stroke === undefined) { shape.stroke = o.stroke ?? shape.fill; shape.lineWidth = o.lw ?? 0.5; }
  if (o.ink && o.stroke) { shape.stroke = o.stroke; shape.lineWidth = o.lw ?? 2; }
  if (o.depth !== undefined) shape.depth = o.depth + CUR;
  if (o.opacity !== undefined) shape.opacity = o.opacity;
  if (GROUP) o = { ...GROUP, ...o };
  if (o.drift) shape.drift = o.drift;
  if (o.when) shape.when = o.when.map(([a, b]) => [r2(a), r2(b)]);
  backdrop.push(shape);
  return shape;
};
export const rect = (x, y, w, h, fill, o = {}) => push({ type: 'rect', x: r2(x), y: r2(y), w: r2(w), h: r2(h), r: o.r ?? 0, fill }, o);
export const poly = (points, fill, o = {}) => push({ type: 'polygon', points: points.map(([a, b]) => [r2(a), r2(b)]), fill }, o);
export const circle = (x, y, r, fill, o = {}) => push({ type: 'circle', x: r2(x), y: r2(y), r: r2(r), fill }, o);
export const ellipse = (x, y, rx, ry, fill, o = {}) => push({ type: 'ellipse', x: r2(x), y: r2(y), rx: r2(rx), ry: r2(ry), fill }, o);
export const text = (x, y, t, size, fill, o = {}) => {
  const s = { type: 'text', x: r2(x), y: r2(y), text: t, size: r2(size), fill, align: o.align ?? 'center' };
  if (o.outline) { s.stroke = o.outline; s.lineWidth = o.olw ?? Math.max(2, size / 8); }
  return push(s, { ...o, ink: true, stroke: undefined });
};
export const cloud = (x, y, size, fill, o = {}) => push({ type: 'cloud', x, y, size, fill }, { ink: true, ...o });
export const setCur = (y) => { CUR = y; };

// ---------- sets: one 1280x720 stage per location, stacked vertically ----------
export const sets = {};
export let setCount = 0;
export const newSet = (name) => { const oy = setCount++ * GAP; CUR = oy; return (sets[name] = { name, oy }); };
export const inSet = (set) => { CUR = set.oy; return set.oy; };
export const newRow = () => setCount++ * GAP;

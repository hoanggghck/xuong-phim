import { compile, type ActionSpan, type CompiledScene } from '../src/engine/compile.js';
import { evaluate } from '../src/engine/evaluate.js';
import { drawFrame } from '../src/render/scene.js';
import type { Ctx } from '../src/render/platform.js';
import { parseScript } from '../src/script/parse.js';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

const canvas = $<HTMLCanvasElement>('view');
const ctx = canvas.getContext('2d') as Ctx;
const errorBox = $<HTMLPreElement>('error');
const playBtn = $<HTMLButtonElement>('play');
const timeLabel = $<HTMLSpanElement>('time');
const metaLabel = $<HTMLSpanElement>('meta');
const speedSel = $<HTMLSelectElement>('speed');
const loopBox = $<HTMLInputElement>('loop');
const scriptSel = $<HTMLSelectElement>('script-select');
const exportBtn = $<HTMLButtonElement>('export');
const exportStatus = $<HTMLSpanElement>('export-status');
const timeline = $<HTMLDivElement>('timeline');
const ruler = $<HTMLDivElement>('ruler');
const lanes = $<HTMLDivElement>('lanes');
const playhead = $<HTMLDivElement>('playhead');

const LABEL_W = 96;

let scene: CompiledScene | undefined;
let current = '';
let time = 0;
let playing = false;
let lastTick = 0;

const api = (path: string, name: string) => `/__toonscript/${path}?name=${encodeURIComponent(name)}`;

// ---------------------------------------------------------------- loading

const showError = (message?: string) => {
  errorBox.hidden = !message;
  errorBox.textContent = message ?? '';
};

const load = async (name: string) => {
  const res = await fetch(api('script', name));
  const body = (await res.json()) as { data?: unknown; error?: string };
  if (body.error) return showError(`${name}\n\n${body.error}`);
  try {
    const next = compile(parseScript(body.data));
    const sizeChanged = !scene || next.script.video.width !== canvas.width || next.script.video.height !== canvas.height;
    scene = next;
    current = name;
    if (sizeChanged) {
      canvas.width = next.script.video.width;
      canvas.height = next.script.video.height;
    }
    // Keep the playhead where it was so edits can be checked in place.
    time = Math.min(time, next.duration);
    const { width, height, fps } = next.script.video;
    metaLabel.textContent = `${width}×${height} · ${fps} fps · ${next.duration.toFixed(2)}s · ${next.script.actions.length} actions`;
    showError();
    buildTimeline(next);
    draw();
  } catch (err) {
    showError(`${name}\n\n${(err as Error).message}`);
  }
};

const loadScriptList = async () => {
  const res = await fetch('/__toonscript/scripts');
  const { entry, names } = (await res.json()) as { entry: string; names: string[] };
  scriptSel.replaceChildren(...names.map((n) => new Option(n, n, n === entry, n === entry)));
  await load(entry);
};

// ---------------------------------------------------------------- timeline

const CATEGORY: Record<string, string> = {
  walk: 'move', run: 'move', move: 'move', jump: 'move', turn: 'move',
  wave: 'gesture', nod: 'gesture', shakeHead: 'gesture', cheer: 'gesture', think: 'gesture', gesture: 'gesture', sit: 'gesture',
  say: 'speech', expression: 'face', camera: 'camera',
};

/** Stack overlapping spans of one track into sub-rows. */
const assignRows = (spans: ActionSpan[]): Map<ActionSpan, number> => {
  const rowEnds: number[] = [];
  const rows = new Map<ActionSpan, number>();
  const MIN = 0.12;
  for (const s of [...spans].sort((a, b) => a.start - b.start)) {
    const end = Math.max(s.end, s.start + MIN);
    let row = rowEnds.findIndex((e) => e <= s.start);
    if (row === -1) row = rowEnds.push(end) - 1;
    else rowEnds[row] = end;
    rows.set(s, row);
  }
  return rows;
};

const buildTimeline = (sc: CompiledScene) => {
  const pct = (t: number) => `${(t / sc.duration) * 100}%`;

  const step = sc.duration > 40 ? 5 : sc.duration > 15 ? 2 : 1;
  const ticks: HTMLElement[] = [];
  for (let t = 0; t <= sc.duration; t += step) {
    const tick = document.createElement('span');
    tick.className = 'tick';
    tick.style.left = pct(t);
    tick.textContent = `${t}s`;
    ticks.push(tick);
  }
  ruler.replaceChildren(...ticks);

  const tracks = [...sc.characters.map((c) => c.def.id)];
  if (sc.spans.some((s) => s.track === 'camera')) tracks.push('camera');

  lanes.replaceChildren(
    ...tracks.map((track) => {
      const spans = sc.spans.filter((s) => s.track === track);
      const rows = assignRows(spans);
      const rowCount = Math.max(1, ...[...rows.values()].map((r) => r + 1));

      const el = document.createElement('div');
      el.className = 'track';
      const label = document.createElement('div');
      label.className = 'track-label';
      label.textContent = track;
      const body = document.createElement('div');
      body.className = 'track-body';
      body.style.height = `${rowCount * 21 + 4}px`;

      for (const s of spans) {
        const block = document.createElement('div');
        const instant = s.end - s.start < 0.01;
        block.className = `block ${CATEGORY[s.do] ?? 'other'}${instant ? ' instant' : ''}`;
        block.style.left = pct(s.start);
        block.style.top = `${rows.get(s)! * 21 + 3}px`;
        if (!instant) block.style.width = pct(s.end - s.start);
        block.textContent = instant ? '' : s.label;
        block.title = `#${s.index + 1} ${s.do} — ${s.label}\n${s.start.toFixed(2)}s → ${s.end.toFixed(2)}s`;
        block.addEventListener('pointerdown', (e) => {
          e.stopPropagation();
          seek(s.start);
        });
        body.append(block);
      }
      el.append(label, body);
      return el;
    }),
  );
};

const seekFromPointer = (e: PointerEvent) => {
  if (!scene) return;
  const rect = timeline.getBoundingClientRect();
  const u = (e.clientX - rect.left - LABEL_W) / (rect.width - LABEL_W);
  seek(Math.min(1, Math.max(0, u)) * scene.duration);
};

timeline.addEventListener('pointerdown', (e) => {
  timeline.setPointerCapture(e.pointerId);
  seekFromPointer(e);
  const move = (ev: PointerEvent) => seekFromPointer(ev);
  const up = () => {
    timeline.removeEventListener('pointermove', move);
    timeline.removeEventListener('pointerup', up);
  };
  timeline.addEventListener('pointermove', move);
  timeline.addEventListener('pointerup', up);
});

// ---------------------------------------------------------------- playback

const draw = () => {
  if (!scene) return;
  drawFrame(ctx, scene, evaluate(scene, time));
  timeLabel.textContent = `${time.toFixed(2)} / ${scene.duration.toFixed(2)}s`;
  const w = timeline.clientWidth - LABEL_W;
  playhead.style.left = `${LABEL_W + (time / scene.duration) * w}px`;
};

const seek = (t: number) => {
  if (!scene) return;
  time = Math.min(Math.max(0, t), scene.duration);
  draw();
};

const setPlaying = (on: boolean) => {
  playing = on;
  playBtn.textContent = on ? '⏸' : '▶';
  playBtn.setAttribute('aria-label', on ? 'Pause' : 'Play');
  lastTick = performance.now();
};

const tick = (now: number) => {
  if (playing && scene) {
    time += ((now - lastTick) / 1000) * Number(speedSel.value);
    if (time >= scene.duration) {
      if (loopBox.checked) time %= scene.duration;
      else {
        time = scene.duration;
        setPlaying(false);
      }
    }
    draw();
  }
  lastTick = now;
  requestAnimationFrame(tick);
};

const stepFrames = (n: number) => {
  if (!scene) return;
  setPlaying(false);
  const fps = scene.script.video.fps;
  seek((Math.round(time * fps) + n) / fps);
};

playBtn.addEventListener('click', () => {
  if (scene && !playing && time >= scene.duration) time = 0;
  setPlaying(!playing);
});
$('step-back').addEventListener('click', () => stepFrames(-1));
$('step-fwd').addEventListener('click', () => stepFrames(1));
scriptSel.addEventListener('change', () => {
  time = 0;
  void load(scriptSel.value);
});

window.addEventListener('keydown', (e) => {
  if (e.target instanceof HTMLSelectElement || e.target instanceof HTMLInputElement) return;
  if (e.code === 'Space') {
    e.preventDefault();
    playBtn.click();
  } else if (e.code === 'ArrowLeft') stepFrames(e.shiftKey ? -(scene?.script.video.fps ?? 30) : -1);
  else if (e.code === 'ArrowRight') stepFrames(e.shiftKey ? (scene?.script.video.fps ?? 30) : 1);
  else if (e.code === 'Home') seek(0);
  else if (e.code === 'End') seek(scene?.duration ?? 0);
});
window.addEventListener('resize', draw);

// ---------------------------------------------------------------- export

exportBtn.addEventListener('click', async () => {
  exportBtn.disabled = true;
  exportStatus.textContent = 'Rendering…';
  try {
    const res = await fetch(api('render', current), { method: 'POST' });
    const body = (await res.json()) as { out?: string; seconds?: number; error?: string };
    exportStatus.textContent = body.error ? `Export failed: ${body.error}` : `Saved ${body.out} (${body.seconds?.toFixed(1)}s)`;
  } catch (err) {
    exportStatus.textContent = `Export failed: ${(err as Error).message}`;
  } finally {
    exportBtn.disabled = false;
  }
});

// ---------------------------------------------------------------- live reload

import.meta.hot?.on('toonscript:update', (data: { name: string }) => {
  if (data.name === current) void load(current);
});

await loadScriptList();
requestAnimationFrame(tick);

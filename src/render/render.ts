import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { createNodeCanvas } from './node-platform.js';
import ffmpegPath from 'ffmpeg-static';
import { compile, type CompiledScene } from '../engine/compile.js';
import { evaluate } from '../engine/evaluate.js';
import type { Script } from '../script/schema.js';
import { drawFrame } from './scene.js';

export interface RenderOptions {
  /** Called after each frame with (frameIndex, totalFrames). */
  onProgress?: (frame: number, total: number) => void;
  /** x264 quality, lower is better (18–28 typical). */
  crf?: number;
  /** Render only this part of the timeline, in seconds. */
  from?: number;
  to?: number;
}

const toScene = (input: Script | CompiledScene): CompiledScene =>
  'characters' in input && 'camera' in input ? (input as CompiledScene) : compile(input as Script);

/** Render a single moment of the scene to a PNG buffer. */
export const renderStill = (input: Script | CompiledScene, time: number): Buffer => {
  const scene = toScene(input);
  const { width, height } = scene.script.video;
  const { canvas, ctx } = createNodeCanvas(width, height);
  drawFrame(ctx, scene, evaluate(scene, time));
  return canvas.toBuffer('image/png');
};

/** Render every frame and encode an H.264 MP4 through FFmpeg. */
export const renderVideo = async (
  input: Script | CompiledScene,
  outFile: string,
  options: RenderOptions = {},
): Promise<void> => {
  const scene = toScene(input);
  const { width, height, fps } = scene.script.video;
  const first = Math.round((options.from ?? 0) * fps);
  const total = Math.max(1, Math.round(Math.min(options.to ?? scene.duration, scene.duration) * fps) - first);
  if (!ffmpegPath) throw new Error('FFmpeg binary not found (ffmpeg-static)');
  await mkdir(dirname(outFile), { recursive: true });

  const ff = spawn(
    ffmpegPath as unknown as string,
    [
      '-y', '-loglevel', 'error',
      '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${width}x${height}`, '-r', String(fps), '-i', '-',
      '-c:v', 'libx264', '-preset', 'medium', '-crf', String(options.crf ?? 20),
      '-pix_fmt', 'yuv420p', '-movflags', '+faststart',
      outFile,
    ],
    { stdio: ['pipe', 'ignore', 'pipe'] },
  );
  let stderr = '';
  ff.stderr.on('data', (d) => (stderr += d));
  const done = new Promise<void>((resolve, reject) => {
    ff.on('error', reject);
    ff.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`FFmpeg exited with ${code}: ${stderr}`))));
  });

  const { ctx } = createNodeCanvas(width, height);
  for (let i = 0; i < total; i++) {
    drawFrame(ctx, scene, evaluate(scene, (first + i) / fps));
    const pixels = ctx.getImageData(0, 0, width, height).data;
    if (!ff.stdin.write(pixels)) await new Promise((r) => ff.stdin.once('drain', r));
    options.onProgress?.(i + 1, total);
  }
  ff.stdin.end();
  await done;
};

/** Write PNG frames (useful for debugging or external editors). */
export const renderFrames = async (input: Script | CompiledScene, dir: string, every = 1): Promise<number> => {
  const scene = toScene(input);
  const { fps } = scene.script.video;
  const total = Math.round(scene.duration * fps);
  await mkdir(dir, { recursive: true });
  let count = 0;
  for (let i = 0; i < total; i += every) {
    await writeFile(join(dir, `frame-${String(i).padStart(5, '0')}.png`), renderStill(scene, i / fps));
    count++;
  }
  return count;
};

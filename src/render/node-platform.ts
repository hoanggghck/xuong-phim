import { createCanvas, Path2D } from '@napi-rs/canvas';
import { setPlatform, type Ctx } from './platform.js';

setPlatform({
  createLayer: (width, height) => createCanvas(width, height),
  createPath: (d) => new Path2D(d) as unknown as globalThis.Path2D,
});

/** Create a Node canvas and its 2D context typed as the renderer expects. */
export const createNodeCanvas = (width: number, height: number) => {
  const canvas = createCanvas(width, height);
  return { canvas, ctx: canvas.getContext('2d') as unknown as Ctx };
};

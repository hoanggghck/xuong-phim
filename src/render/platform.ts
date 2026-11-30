/**
 * The drawing code runs both in Node (@napi-rs/canvas) and in the browser
 * preview. Everything environment-specific goes through this small adapter.
 */

/** 2D context surface the renderer relies on (satisfied by both backends). */
export type Ctx = CanvasRenderingContext2D;

export interface Layer {
  width: number;
  height: number;
  getContext(type: '2d'): unknown;
}

export interface Platform {
  createLayer(width: number, height: number): Layer;
  createPath(d: string): Path2D;
}

const browserPlatform = (): Platform | undefined => {
  if (typeof document === 'undefined') return undefined;
  return {
    createLayer: (width, height) => {
      const c = document.createElement('canvas');
      c.width = width;
      c.height = height;
      return c;
    },
    createPath: (d) => new Path2D(d),
  };
};

let current: Platform | undefined = browserPlatform();

export const setPlatform = (platform: Platform): void => {
  current = platform;
};

export const platform = (): Platform => {
  if (!current) throw new Error('No canvas platform set: call setPlatform() (Node) or run in a browser');
  return current;
};

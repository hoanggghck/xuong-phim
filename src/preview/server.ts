import { readdir } from 'node:fs/promises';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { basename, dirname, extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer, type Plugin, type ViteDevServer } from 'vite';
import { compile } from '../engine/compile.js';
import { renderVideo } from '../render/render.js';
import { parseScript, readScriptData } from '../script/load.js';

const PROJECT_ROOT = resolve(fileURLToPath(new URL('../..', import.meta.url)));
const PREVIEW_ROOT = join(PROJECT_ROOT, 'preview');
const SCRIPT_EXT = new Set(['.yaml', '.yml', '.json']);
export const UPDATE_EVENT = 'toonscript:update';

export interface PreviewOptions {
  port?: number;
  open?: boolean;
  /** Where "Export MP4" writes videos. */
  outDir?: string;
}

const sendJson = (res: ServerResponse, status: number, body: unknown) => {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
};

/**
 * Serves the scripts next to the opened one, pushes an update event to the page
 * whenever one of them changes, and renders MP4s on request.
 */
const toonscriptPlugin = (entry: string, outDir: string): Plugin => {
  const dir = dirname(entry);
  /** Only scripts in the opened script's folder may be read or rendered. */
  const resolveScript = (name: string | null): string | undefined => {
    const file = resolve(dir, name ?? basename(entry));
    if (dirname(file) !== dir || !SCRIPT_EXT.has(extname(file).toLowerCase())) return undefined;
    return file;
  };

  let rendering = false;

  return {
    name: 'toonscript-preview',
    configureServer(server: ViteDevServer) {
      server.watcher.add(dir);
      server.watcher.on('change', (file) => {
        if (dirname(resolve(file)) === dir && SCRIPT_EXT.has(extname(file).toLowerCase())) {
          server.ws.send({ type: 'custom', event: UPDATE_EVENT, data: { name: basename(file) } });
        }
      });

      server.middlewares.use('/__toonscript', async (req: IncomingMessage, res: ServerResponse) => {
        const url = new URL(req.url ?? '/', 'http://localhost');
        try {
          if (url.pathname === '/scripts') {
            const names = (await readdir(dir)).filter((n) => SCRIPT_EXT.has(extname(n).toLowerCase()));
            return sendJson(res, 200, { entry: basename(entry), names: names.sort() });
          }
          const file = resolveScript(url.searchParams.get('name'));
          if (!file) return sendJson(res, 400, { error: 'Script must be a .yaml/.yml/.json file in the opened folder' });

          if (url.pathname === '/script') {
            try {
              return sendJson(res, 200, { name: basename(file), data: await readScriptData(file) });
            } catch (err) {
              // Syntax errors (YAML/JSON) are shown in the page like validation errors.
              return sendJson(res, 200, { name: basename(file), error: (err as Error).message });
            }
          }

          if (url.pathname === '/render' && req.method === 'POST') {
            if (rendering) return sendJson(res, 409, { error: 'A render is already running' });
            rendering = true;
            try {
              const scene = compile(parseScript(await readScriptData(file)));
              const out = join(outDir, `${basename(file, extname(file))}.mp4`);
              const started = Date.now();
              await renderVideo(scene, out);
              return sendJson(res, 200, {
                out: relative(process.cwd(), out),
                seconds: (Date.now() - started) / 1000,
              });
            } finally {
              rendering = false;
            }
          }
          sendJson(res, 404, { error: 'Not found' });
        } catch (err) {
          sendJson(res, 500, { error: (err as Error).message });
        }
      });
    },
  };
};

export const startPreview = async (scriptFile: string, options: PreviewOptions = {}): Promise<ViteDevServer> => {
  const entry = resolve(scriptFile);
  const server = await createServer({
    configFile: false,
    root: PREVIEW_ROOT,
    logLevel: 'warn',
    clearScreen: false,
    server: {
      port: options.port ?? 5173,
      open: options.open ?? true,
      fs: { allow: [PROJECT_ROOT] },
    },
    plugins: [toonscriptPlugin(entry, resolve(options.outDir ?? 'out'))],
  });
  await server.listen();
  return server;
};

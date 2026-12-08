#!/usr/bin/env node
import { writeFile, mkdir } from 'node:fs/promises';
import { basename, dirname, extname, join } from 'node:path';
import { Command } from 'commander';
import { compile } from './engine/compile.js';
import { renderFrames, renderStill, renderVideo } from './render/render.js';
import { loadScript, ScriptError } from './script/load.js';

const program = new Command()
  .name('toonscript')
  .description('Render 2D character animation videos from JSON/YAML scripts');

const defaultOut = (script: string, ext: string) =>
  join('out', `${basename(script, extname(script))}${ext}`);

program
  .command('render')
  .argument('<script>', 'scene script (.yaml, .yml or .json)')
  .option('-o, --out <file>', 'output .mp4 file')
  .option('--crf <n>', 'x264 quality (lower is better)', '20')
  .option('--from <seconds>', 'render only from this moment')
  .option('--to <seconds>', 'render only up to this moment')
  .action(async (file: string, opts: { out?: string; crf: string; from?: string; to?: string }) => {
    const scene = compile(await loadScript(file));
    const out = opts.out ?? defaultOut(file, '.mp4');
    const started = Date.now();
    let lastPct = -1;
    await renderVideo(scene, out, {
      crf: Number(opts.crf),
      from: opts.from === undefined ? undefined : Number(opts.from),
      to: opts.to === undefined ? undefined : Number(opts.to),
      onProgress: (i, total) => {
        const pct = Math.floor((i / total) * 100);
        if (pct !== lastPct && pct % 10 === 0) {
          process.stdout.write(`\r  rendering ${pct}% (${i}/${total} frames)`);
          lastPct = pct;
        }
      },
    });
    console.log(`\n✔ ${out} — ${scene.duration.toFixed(1)}s in ${((Date.now() - started) / 1000).toFixed(1)}s`);
  });

program
  .command('still')
  .argument('<script>', 'scene script')
  .option('-t, --time <seconds>', 'moment to render', '0')
  .option('-o, --out <file>', 'output .png file')
  .action(async (file: string, opts: { time: string; out?: string }) => {
    const out = opts.out ?? defaultOut(file, `-${opts.time}s.png`);
    await mkdir(dirname(out), { recursive: true });
    await writeFile(out, renderStill(await loadScript(file), Number(opts.time)));
    console.log(`✔ ${out}`);
  });

program
  .command('frames')
  .argument('<script>', 'scene script')
  .option('-d, --dir <dir>', 'output directory')
  .option('--every <n>', 'keep every n-th frame', '1')
  .action(async (file: string, opts: { dir?: string; every: string }) => {
    const dir = opts.dir ?? join('out', `${basename(file, extname(file))}-frames`);
    const n = await renderFrames(await loadScript(file), dir, Number(opts.every));
    console.log(`✔ ${n} frames in ${dir}`);
  });

program
  .command('preview')
  .argument('<script>', 'scene script; other scripts in the same folder are listed too')
  .description('open a live browser preview that reloads when the script changes')
  .option('-p, --port <port>', 'dev server port', '5173')
  .option('--no-open', 'do not open the browser')
  .action(async (file: string, opts: { port: string; open: boolean }) => {
    // Imported lazily so render-only installs do not need Vite.
    const { startPreview } = await import('./preview/server.js');
    const server = await startPreview(file, { port: Number(opts.port), open: opts.open });
    const url = server.resolvedUrls?.local[0] ?? `http://localhost:${opts.port}/`;
    console.log(`✔ preview at ${url} — edit ${file} and the page updates. Ctrl+C to stop.`);
  });

program
  .command('check')
  .argument('<script>', 'scene script')
  .description('validate a script and print its timeline length')
  .action(async (file: string) => {
    const scene = compile(await loadScript(file));
    console.log(`✔ valid — ${scene.characters.length} character(s), ${scene.script.actions.length} action(s), ${scene.duration.toFixed(2)}s`);
  });

program.parseAsync().catch((err: unknown) => {
  console.error(err instanceof ScriptError ? err.message : err);
  process.exit(1);
});

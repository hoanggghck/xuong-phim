import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';
import { parse as parseYaml } from 'yaml';
import { parseScript } from './parse.js';
import type { Script } from './schema.js';

export { parseScript, ScriptError } from './parse.js';

/** Read a .yaml/.yml/.json file into plain data (no validation). */
export const readScriptData = async (file: string): Promise<unknown> => {
  const text = await readFile(file, 'utf8');
  return extname(file).toLowerCase() === '.json' ? JSON.parse(text) : parseYaml(text);
};

export const loadScript = async (file: string): Promise<Script> => parseScript(await readScriptData(file));

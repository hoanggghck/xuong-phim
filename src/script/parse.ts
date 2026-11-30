import { z } from 'zod';
import { scriptSchema, type Script } from './schema.js';

export class ScriptError extends Error {}

/** Validate a plain object (already parsed from JSON/YAML) into a Script. Browser-safe. */
export const parseScript = (data: unknown): Script => {
  const result = scriptSchema.safeParse(data);
  if (!result.success) throw new ScriptError(`Invalid script:\n${z.prettifyError(result.error)}`);
  return result.data;
};

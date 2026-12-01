// Print the caption cues [{t0, t1, text}] from the same timeline the page uses.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const here = fileURLToPath(new URL('..', import.meta.url));
const film = await import(new URL('../film.js', import.meta.url));
film.setup(JSON.parse(readFileSync(here + 'voices/dur.json', 'utf8')));
process.stdout.write(JSON.stringify(film.subs(), null, 1));

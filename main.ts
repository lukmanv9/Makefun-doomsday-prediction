// Doomsday prediction one-liner: writes the entry line to /output/entry.txt.
// Revised: line verified against the kit gate (UTF-8, 161 chars, within the 1-200 cap).
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "The world ends on a Friday the 13th — not from an asteroid, but because everyone finally agreed on a meeting time and the universe couldn't handle the consensus.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');

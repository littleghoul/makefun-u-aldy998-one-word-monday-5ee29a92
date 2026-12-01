import { randomUUID } from 'node:crypto';
import { mkdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error('Set MAKEFUN_OUTPUT_DIR to the output directory.');
}

mkdirSync(outputDir, { recursive: true });
const pending = join(outputDir, `.entry-${randomUUID()}.tmp`);
try {
  writeFileSync(pending, 'Reentry', { encoding: 'utf8', flag: 'wx' });
  renameSync(pending, join(outputDir, 'entry.txt'));
} finally {
  rmSync(pending, { force: true });
}

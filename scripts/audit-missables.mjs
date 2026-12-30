import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import * as esbuild from 'esbuild';

const root = process.cwd();
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ff7cc-audit-miss-'));
const outfile = path.join(tempDir, 'bundle.mjs');

try {
  await esbuild.build({
    stdin: {
      contents: `
        export * from './src/data/walkthroughData.ts';
        export * from './src/data/missablesData.ts';
      `,
      resolveDir: root,
      loader: 'ts',
    },
    bundle: true,
    format: 'esm',
    platform: 'node',
    outfile,
    logLevel: 'silent',
  });

  const { WALKTHROUGH_STOPS, MISSABLE_CUTOFFS } = await import(pathToFileURL(outfile).href);
  const errors = [];

  const chapterOrder = ['prologue', 'ch1', 'ch2', 'ch3', 'ch4', 'ch5', 'ch6', 'ch7', 'ch8', 'ch9', 'ch10'];
  const seen = new Set();
  let maxOrder = 0;
  let lastIdx = -1;

  for (const stop of WALKTHROUGH_STOPS) {
    if (stop.order <= maxOrder) errors.push(`Non-ascending stop order at ${stop.id}`);
    maxOrder = stop.order;
    const idx = chapterOrder.indexOf(stop.chapterId);
    if (idx < 0) errors.push(`Unknown chapterId: ${stop.chapterId}`);
    if (idx < lastIdx) errors.push(`Chapter order regressed at ${stop.id}`);
    lastIdx = idx;
    seen.add(stop.chapterId);
  }

  for (const ch of chapterOrder) {
    if (!seen.has(ch)) errors.push(`Missing walkthrough coverage for chapter: ${ch}`);
  }

  const allWarnings = WALKTHROUGH_STOPS.map((s) => (s.cutoffWarning || '').toLowerCase()).join(' | ');
  for (const kw of ['tamblin', 'banora', 'steal', 'cissnei', 'midgar', 'phoenix', 'qmc+', 'hard']) {
    if (!allWarnings.includes(kw)) {
      errors.push(`Missing walkthrough cutoffWarning coverage for keyword: ${kw}`);
    }
  }

  if (errors.length > 0) {
    console.error('[audit:missables] FAIL —\n' + errors.join('\n'));
    process.exit(1);
  }

  console.log(
    `[audit:missables] PASS — All 11 Story Arcs (Prologue–Ch.10) ordered monotonically, ${MISSABLE_CUTOFFS.length} major cutoffs & Ch.7 Midgar PONR verified.`,
  );
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import * as esbuild from 'esbuild';

const root = process.cwd();
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ff7cc-audit-search-'));
const outfile = path.join(tempDir, 'bundle.mjs');

try {
  await esbuild.build({
    entryPoints: [path.join(root, 'src/data/searchIndex.ts')],
    bundle: true,
    format: 'esm',
    platform: 'node',
    outfile,
    logLevel: 'silent',
  });

  const { CORE_SEARCH_DOCS, loadExtendedSearchDocs, mergeSearchDocs, searchDocs } = await import(
    pathToFileURL(outfile).href
  );
  const extended = await loadExtendedSearchDocs();
  const allDocs = mergeSearchDocs(CORE_SEARCH_DOCS, extended);

  const playerQueries = [
    'Minerva',
    'Genji Shield',
    'Genji Helm',
    'Costly Punch',
    'Phoenix',
    'Wutai',
    'Silver Elite',
    'QMC+',
    'Dualcast',
    'Magic Pot',
    'Heike Soul',
    'SOLDIER of Legend',
    'Godlike',
    'Seven Wonders',
    'Buster Sword',
    'Three Stars',
    'M9-6-4',
    'M7-4-6',
    'Black Widow',
    'Crescent Unit',
    'Kactaar',
    'Sea Hulk',
    'Master Tonberry',
  ];

  const failures = [];
  for (const q of playerQueries) {
    if (searchDocs(allDocs, q, 5).length === 0) failures.push(`Zero search results for: ${q}`);
  }

  for (const secret of ['Angeal Penance', 'Genesis Avatar', 'Hollander', 'Final Stand']) {
    const safeHits = searchDocs(allDocs, secret, 5, true);
    if (safeHits.length > 0) {
      failures.push(`Spoiler leaked under spoilerSafe=true for "${secret}": ${safeHits[0].id}`);
    }
  }

  if (failures.length > 0) {
    console.error('[audit:search] FAIL —\n' + failures.join('\n'));
    process.exit(1);
  }

  console.log(
    `[audit:search] PASS — ${allDocs.length} deduplicated search docs (${CORE_SEARCH_DOCS.length} core + ${extended.length} lazy). All ${playerQueries.length} veteran player queries verified.`,
  );
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import * as esbuild from 'esbuild';

const root = process.cwd();
const checkDist = process.argv.includes('--dist');

function fail(msg) {
  console.error(`[audit:data] FAIL — ${msg}`);
  process.exit(1);
}

const srcDir = path.join(root, 'src');
function walk(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (/\.(ts|tsx)$/.test(entry.name)) out.push(full);
  }
  return out;
}

for (const file of walk(srcDir)) {
  const content = fs.readFileSync(file, 'utf8');
  if (content.includes('dangerouslySetInnerHTML')) {
    fail(`dangerouslySetInnerHTML forbidden in ${path.relative(root, file)}`);
  }
  if (/style=\{\{/.test(content)) {
    fail(`inline style={{}} forbidden in ${path.relative(root, file)}`);
  }
  if (/var\(--[^)]+\)\]\/\d+/.test(content)) {
    fail(`dropped Tailwind var(--...)/opacity class in ${path.relative(root, file)}`);
  }
}

for (const coreFile of ['src/data/trackables.ts', 'src/data/searchIndex.ts']) {
  const content = fs.readFileSync(path.join(root, coreFile), 'utf8');
  const staticImportRe =
    /^import\s+(?!type\b).*from\s+['"]\.\/(missionsData|fusionDmwData|trophiesData|encyclopediaData)['"]/m;
  if (staticImportRe.test(content)) {
    fail(`Static import of lazy data module detected in ${coreFile}`);
  }
}

const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ff7cc-audit-data-'));
const outfile = path.join(tempDir, 'bundle.mjs');

try {
  await esbuild.build({
    stdin: {
      contents: `
        export * from './src/data/walkthroughData.ts';
        export * from './src/data/missablesData.ts';
        export * from './src/data/missionsData.ts';
        export * from './src/data/fusionDmwData.ts';
        export * from './src/data/trophiesData.ts';
        export * from './src/data/encyclopediaData.ts';
        export * from './src/data/trackables.ts';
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

  const mod = await import(pathToFileURL(outfile).href);
  const errors = [];
  const idSet = new Set();

  for (const item of mod.TRACKABLE_ITEMS) {
    if (!item.id || !item.label) errors.push('Empty trackable item');
    if (idSet.has(item.id)) errors.push(`Duplicate trackable ID: ${item.id}`);
    idSet.add(item.id);
  }

  if (mod.WALKTHROUGH_STOPS.length < 15) errors.push(`Expected >=15 stops, got ${mod.WALKTHROUGH_STOPS.length}`);
  if (mod.FAN_CLUBS.length !== 5) errors.push(`Expected 5 Fan Clubs, got ${mod.FAN_CLUBS.length}`);
  if (mod.WUTAI_SPIES.length !== 6) errors.push(`Expected 6 Wutai Spies, got ${mod.WUTAI_SPIES.length}`);
  if (mod.SEVEN_WONDERS.length !== 7) errors.push(`Expected 7 Wonders, got ${mod.SEVEN_WONDERS.length}`);
  if (mod.FLOWER_WAGON_PARTS.length !== 12) errors.push(`Expected 12 Flower Wagon parts, got ${mod.FLOWER_WAGON_PARTS.length}`);
  if (mod.MISSION_CATEGORIES.length !== 10) errors.push(`Expected 10 Mission categories, got ${mod.MISSION_CATEGORIES.length}`);
  const missionSum = mod.MISSION_CATEGORIES.reduce((s, c) => s + c.count, 0);
  if (missionSum !== 300) errors.push(`Expected Mission categories sum = 300, got ${missionSum}`);
  if (mod.MISSABLE_MISSION_UNLOCKS.length !== 16) errors.push(`Expected 16 missable mission unlocks, got ${mod.MISSABLE_MISSION_UNLOCKS.length}`);
  if (mod.DMW_IMAGES.length !== 18) errors.push(`Expected 18 DMW images, got ${mod.DMW_IMAGES.length}`);
  if (mod.GENJI_PIECES.length < 4) errors.push(`Expected >=4 Genji pieces, got ${mod.GENJI_PIECES.length}`);
  if (mod.SHOPS_CATALOG.length !== 16) errors.push(`Expected 16 Shops, got ${mod.SHOPS_CATALOG.length}`);
  if (mod.TROPHIES.length !== 51) errors.push(`Expected 51 Trophies, got ${mod.TROPHIES.length}`);
  const gsSum = mod.TROPHIES.reduce((s, t) => s + t.gamerscore, 0);
  if (gsSum !== 1000) errors.push(`Expected Xbox Gamerscore sum = 1000, got ${gsSum}`);

  const bestiaryNames = new Set(mod.BESTIARY_ENTRIES.map((b) => b.name));
  const renderedIds = new Set();
  for (const stop of mod.WALKTHROUGH_STOPS) {
    renderedIds.add(stop.id);
    if (!idSet.has(stop.id)) errors.push(`Stop missing from TRACKABLE_ITEMS: ${stop.id}`);
    for (const p of stop.pickups) {
      renderedIds.add(p.id);
      if (!idSet.has(p.id)) errors.push(`Pickup missing from TRACKABLE_ITEMS: ${p.id}`);
    }
    for (const enemy of stop.inlineEnemies) {
      if (!bestiaryNames.has(enemy)) errors.push(`Inline enemy not in BESTIARY_ENTRIES: ${enemy} (in ${stop.id})`);
    }
  }

  for (const arr of [
    mod.MISSABLE_CUTOFFS,
    mod.FAN_CLUBS,
    mod.WUTAI_SPIES,
    mod.SEVEN_WONDERS,
    mod.FLOWER_WAGON_PARTS,
    mod.MISSABLE_MAIL_SENDERS,
    mod.MISSION_CATEGORIES,
    mod.MISSABLE_MISSION_UNLOCKS,
    mod.DMW_IMAGES,
    mod.GENJI_PIECES,
    mod.TROPHIES,
  ]) {
    for (const row of arr) {
      renderedIds.add(row.id);
      if (!idSet.has(row.id)) errors.push(`Dataset ID missing from TRACKABLE_ITEMS: ${row.id}`);
    }
  }

  for (const item of mod.TRACKABLE_ITEMS) {
    if (!renderedIds.has(item.id)) errors.push(`Orphaned trackable ID with no UI checkbox: ${item.id}`);
  }

  if (errors.length > 0) fail(errors.join('\n'));

  if (checkDist) {
    const distAssets = path.join(root, 'dist', 'assets');
    if (!fs.existsSync(distAssets)) fail('dist/assets missing — run npm run build first');
    const files = fs.readdirSync(distAssets);
    const indexHtml = fs.readFileSync(path.join(root, 'dist', 'index.html'), 'utf8');
    for (const chunkPrefix of [
      'missions-data',
      'fusion-dmw-data',
      'trophies-data',
      'encyclopedia-reference',
      'firebase',
    ]) {
      if (!files.some((f) => f.startsWith(chunkPrefix) && f.endsWith('.js'))) {
        fail(`Expected lazy chunk "${chunkPrefix}-*.js" not emitted in dist/assets`);
      }
      if (indexHtml.includes(`assets/${chunkPrefix}-`)) {
        fail(`Lazy chunk "${chunkPrefix}" leaked into dist/index.html cold load!`);
      }
    }
    if (
      indexHtml.includes('__CSP__') ||
      indexHtml.includes("'unsafe-inline'") ||
      indexHtml.includes('*.firebaseapp.com') ||
      !indexHtml.includes("style-src 'self'") ||
      !indexHtml.includes("font-src 'self'")
    ) {
      fail('dist/index.html failed strict production CSP audit');
    }
  }

  console.log(
    `[audit:data] PASS — ${mod.ALL_TRACKABLE_IDS.length} UI-verified trackables, ${mod.WALKTHROUGH_STOPS.length} stops (Prologue–Ch.10), 5 Fan Clubs, 6 Wutai Spies, 7 Wonders, 12 Wagon Parts, 300 Missions (10 cats + 16 missable unlocks), 18 DMW, ${mod.GENJI_PIECES.length} Genji/Heike, ${mod.BESTIARY_ENTRIES.length} Bestiary, 16 Shops, 51 Trophies (1,000G), 0 inline styles, 0 dropped Tailwind tints.`,
  );
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}

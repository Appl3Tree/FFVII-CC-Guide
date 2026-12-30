import { describe, expect, it } from 'vitest';
import { CORE_SEARCH_DOCS, loadExtendedSearchDocs, mergeSearchDocs, searchDocs } from '../src/data/searchIndex';
import { parseSpoilerSegments, resolveSpoilerString } from '../src/lib/spoilerText';

describe('FFVII-CC search index & spoiler safety', () => {
  it('deduplicates merged search docs and finds key player queries', async () => {
    const ext = await loadExtendedSearchDocs();
    const all = mergeSearchDocs(CORE_SEARCH_DOCS, ext);
    expect(all.length).toBeGreaterThan(150);
    expect(searchDocs(all, 'Minerva', 5).length).toBeGreaterThan(0);
    expect(searchDocs(all, 'Genji Shield', 5).length).toBeGreaterThan(0);
    expect(searchDocs(all, 'SOLDIER of Legend', 5).length).toBeGreaterThan(0);
  });

  it('redacts [[SPOILER:Alias|Reveal]] cleanly', () => {
    const raw = 'Prepare Dispel for [[SPOILER:Ch. 5 Boss|Angeal Penance]].';
    expect(parseSpoilerSegments(raw).filter((s) => s.spoiler)).toHaveLength(1);
    expect(resolveSpoilerString(raw, true)).toBe('Prepare Dispel for Ch. 5 Boss.');
    expect(resolveSpoilerString(raw, false)).toBe('Prepare Dispel for Angeal Penance.');
  });
});

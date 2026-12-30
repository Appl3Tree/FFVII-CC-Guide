import { describe, expect, it } from 'vitest';
import { createDefaultState } from '../src/lib/storage';
import { buildSyncConflict, hasMeaningfulProgress, mergeStates, statesDiffer } from '../src/lib/syncEngine';

describe('FFVII-CC sync engine', () => {
  it('reconciles local and cloud progress cleanly via merge', () => {
    const base = createDefaultState();
    expect(hasMeaningfulProgress(base)).toBe(false);
    const local = { ...base, checked: { 'fc-01': true, 'spy-01': true }, notes: 'Caught Spy 1', updatedAt: 100 };
    const cloud = { ...base, checked: { 'fc-01': true, 'dmw-phoenix': true }, notes: 'Got Phoenix', updatedAt: 200 };
    expect(statesDiffer(local, cloud)).toBe(true);
    const conflict = buildSyncConflict(local, cloud);
    expect(conflict.onlyLocalIds).toEqual(['spy-01']);
    expect(conflict.onlyCloudIds).toEqual(['dmw-phoenix']);
    const merged = mergeStates(local, cloud);
    expect(merged.checked).toEqual({ 'dmw-phoenix': true, 'fc-01': true, 'spy-01': true });
    expect(merged.notes).toContain('Caught Spy 1');
    expect(merged.notes).toContain('Got Phoenix');
  });
});

import { describe, expect, it } from 'vitest';
import { computeProgressSnapshot, evaluatePonrGates } from '../src/lib/progressAndGate';
import type { TrackableItem } from '../src/data/trackables';

const SAMPLE: TrackableItem[] = [
  { id: 'wt-01', label: 'Prologue', category: 'walkthrough', chapterId: 'prologue' },
  { id: 'dmw-phoenix', label: 'Phoenix DMW', category: 'dmw', chapterId: 'ch8', missable: true },
  { id: 'genji-shield', label: 'Genji Shield', category: 'genji', chapterId: 'ch10' },
];

describe('FFVII-CC progress & PONR gate evaluation', () => {
  it('computes overall, chapter, and missable counts accurately', () => {
    const snap = computeProgressSnapshot(SAMPLE, { 'wt-01': true, 'genji-shield': true });
    expect(snap.total).toBe(3);
    expect(snap.completed).toBe(2);
    expect(snap.missablesRemaining).toBe(1);
    expect(snap.byChapter.prologue.percent).toBe(100);
  });

  it('supports primary or alternate IDs on PONR readiness gates', () => {
    const res = evaluatePonrGates({ 'wonder-01': true }, [
      { id: 'g1', label: 'Phoenix', requiredIds: ['dmw-phoenix'], alternateRequiredIds: ['wonder-01'] },
    ]);
    expect(res[0].satisfied).toBe(true);
  });
});

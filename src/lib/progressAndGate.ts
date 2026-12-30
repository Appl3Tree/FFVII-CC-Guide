import type { ChapterId } from '../types/guide';
import type { TrackableCategory, TrackableItem } from '../data/trackables';

export interface ProgressSnapshot {
  completed: number;
  total: number;
  percent: number;
  missablesCompleted: number;
  missablesTotal: number;
  missablesRemaining: number;
  byCategory: Record<TrackableCategory, { completed: number; total: number; percent: number }>;
  byChapter: Record<ChapterId, { completed: number; total: number; percent: number }>;
}

const CATEGORIES: TrackableCategory[] = [
  'walkthrough',
  'missable',
  'fan-club',
  'spy',
  'wonder',
  'wagon',
  'mail',
  'mission-cat',
  'missable-mission',
  'dmw',
  'genji',
  'trophy',
];

const CHAPTERS: ChapterId[] = [
  'prologue',
  'ch1',
  'ch2',
  'ch3',
  'ch4',
  'ch5',
  'ch6',
  'ch7',
  'ch8',
  'ch9',
  'ch10',
];

export function computeProgressSnapshot(
  items: TrackableItem[],
  checked: Record<string, boolean>,
): ProgressSnapshot {
  const byCategory = {} as ProgressSnapshot['byCategory'];
  for (const c of CATEGORIES) byCategory[c] = { completed: 0, total: 0, percent: 0 };

  const byChapter = {} as ProgressSnapshot['byChapter'];
  for (const ch of CHAPTERS) byChapter[ch] = { completed: 0, total: 0, percent: 0 };

  let completed = 0;
  let missablesCompleted = 0;
  let missablesTotal = 0;

  for (const item of items) {
    const done = checked[item.id] === true;
    if (done) completed += 1;
    byCategory[item.category].total += 1;
    if (done) byCategory[item.category].completed += 1;

    if (item.chapterId) {
      byChapter[item.chapterId].total += 1;
      if (done) byChapter[item.chapterId].completed += 1;
    }

    if (item.missable) {
      missablesTotal += 1;
      if (done) missablesCompleted += 1;
    }
  }

  for (const c of CATEGORIES) {
    const b = byCategory[c];
    b.percent = b.total > 0 ? Math.round((b.completed / b.total) * 100) : 0;
  }
  for (const ch of CHAPTERS) {
    const b = byChapter[ch];
    b.percent = b.total > 0 ? Math.round((b.completed / b.total) * 100) : 0;
  }

  const total = items.length;
  return {
    completed,
    total,
    percent: total > 0 ? Math.round((completed / total) * 100) : 0,
    missablesCompleted,
    missablesTotal,
    missablesRemaining: Math.max(0, missablesTotal - missablesCompleted),
    byCategory,
    byChapter,
  };
}

export interface PonrGateStatus {
  id: string;
  label: string;
  satisfied: boolean;
}

export function evaluatePonrGates(
  checked: Record<string, boolean>,
  gates: { id: string; label: string; requiredIds: string[]; alternateRequiredIds?: string[] }[],
): PonrGateStatus[] {
  return gates.map((g) => {
    const primary = g.requiredIds.length > 0 && g.requiredIds.every((id) => checked[id] === true);
    const alt =
      Boolean(g.alternateRequiredIds && g.alternateRequiredIds.length > 0) &&
      g.alternateRequiredIds!.every((id) => checked[id] === true);
    return { id: g.id, label: g.label, satisfied: primary || alt };
  });
}

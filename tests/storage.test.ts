import { describe, expect, it, beforeEach } from 'vitest';
import {
  createDefaultState,
  loadCompanionState,
  loadLocalState,
  parseBackupJson,
  sanitizeCompanionText,
  saveCompanionState,
  saveLocalState,
  serializeBackupJson,
} from '../src/lib/storage';

const store = new Map<string, string>();
Object.defineProperty(globalThis, 'window', {
  value: {
    localStorage: {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => store.set(k, v),
      removeItem: (k: string) => store.delete(k),
      clear: () => store.clear(),
    },
  },
  configurable: true,
});

describe('FFVII-CC storage & backup validation', () => {
  beforeEach(() => store.clear());

  it('persists and reloads v2 state with allowlist filtering', () => {
    const allowed = new Set(['wt-01', 'genji-shield']);
    const state = {
      ...createDefaultState(),
      checked: { 'wt-01': true, 'genji-shield': true },
      notes: 'M7-6-6 Magic Pot sequence ready.',
      updatedAt: 1700000000000,
    };
    saveLocalState(state, null);
    const loaded = loadLocalState(null, allowed);
    expect(loaded.checked).toEqual({ 'wt-01': true, 'genji-shield': true });
    expect(loaded.notes).toContain('Magic Pot');
  });

  it('rejects prototype pollution, wrong guide slugs, and oversized backups', () => {
    const malicious = JSON.stringify({
      app: 'ff-guides-companion',
      guideSlug: 'ff7-cc',
      state: {
        schemaVersion: 2,
        checked: JSON.parse('{"__proto__":{"polluted":true},"genji-helm":true}'),
        preferences: { theme: 'light', spoilerSafe: false, editionMode: 'psp-2007', guideMode: 'story' },
        notes: 'Clean',
      },
    });
    const res = parseBackupJson(malicious, new Set(['genji-helm']));
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.state.checked).toEqual({ 'genji-helm': true });
      expect(({} as Record<string, unknown>).polluted).toBeUndefined();
    }

    expect(parseBackupJson(JSON.stringify({ guideSlug: 'ff4-tay', state: createDefaultState() })).ok).toBe(false);
    expect(parseBackupJson('x'.repeat(600 * 1024)).ok).toBe(false);
  });

  it('round-trips serialized backups and sanitizes unsafe characters', () => {
    const json = serializeBackupJson({ ...createDefaultState(), checked: { 'dmw-phoenix': true }, notes: 'Midgar\u202E\u0007 Ready' });
    const parsed = parseBackupJson(json, new Set(['dmw-phoenix']));
    expect(parsed.ok).toBe(true);
    if (parsed.ok) expect(parsed.state.notes).toBe('Midgar Ready');
    expect(sanitizeCompanionText('Shinra\u202E\u0007 HQ')).toBe('Shinra HQ');
  });

  it('persists companion UI navigation state', () => {
    saveCompanionState({ activeTab: 'missions', activeChapterFilter: 'ch7', showOnlyMissables: true });
    expect(loadCompanionState()).toEqual({ activeTab: 'missions', activeChapterFilter: 'ch7', showOnlyMissables: true });
  });
});

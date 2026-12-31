import {
  COMPANION_STORAGE_KEY,
  GUIDE_SLUG,
  STORAGE_KEY,
  THEME_STORAGE_KEY,
} from '../data/guideMeta';
import type {
  ChapterId,
  CompanionState,
  EditionMode,
  GuideMode,
  GuidePreferences,
  GuideStateV2,
  NavTabId,
  ThemeMode,
} from '../types/guide';

export const MAX_IMPORT_BYTES = 512 * 1024;
export const MAX_NOTES_LENGTH = 20_000;
export const MAX_NOTES_UTF8_BYTES = 20_000;
export const MAX_CHECKED_KEYS = 2_000;
export const MAX_CLIENT_UPDATED_AT = 8_640_000_000_000_000;

const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
const SAFE_ID_RE = /^[a-z0-9][a-z0-9_-]{0,63}$/;
// eslint-disable-next-line no-control-regex
const UNSAFE_CTRL_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u202A-\u202E\u2066-\u2069]/g;

const VALID_THEMES = new Set<ThemeMode>(['dark', 'light']);
const VALID_EDITIONS = new Set<EditionMode>(['reunion-hd', 'psp-2007']);
const VALID_GUIDE_MODES = new Set<GuideMode>(['completionist', 'story']);
const VALID_TABS = new Set<NavTabId>([
  'hub',
  'walkthrough',
  'missables',
  'missions',
  'dmw-genji',
  'fusion-minerva',
  'codex',
  'trophies',
  'notes',
]);
const VALID_CHAPTERS = new Set<ChapterId | 'all'>([
  'all',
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
]);

const UTF8_ENCODER = new TextEncoder();

export function sanitizeCompanionText(
  value: string,
  maxLen = MAX_NOTES_LENGTH,
  maxUtf8Bytes = MAX_NOTES_UTF8_BYTES,
): string {
  let clean = value.replace(UNSAFE_CTRL_RE, '').slice(0, maxLen);
  if (clean.length * 3 <= maxUtf8Bytes) return clean;
  let byteLen = UTF8_ENCODER.encode(clean).length;
  while (byteLen > maxUtf8Bytes && clean.length > 0) {
    clean = clean.slice(0, -Math.max(1, Math.ceil((byteLen - maxUtf8Bytes) / 3)));
    byteLen = UTF8_ENCODER.encode(clean).length;
  }
  return clean;
}

export function createDefaultPreferences(): GuidePreferences {
  return {
    theme: 'dark',
    spoilerSafe: true,
    editionMode: 'reunion-hd',
    guideMode: 'completionist',
  };
}

export function createDefaultState(): GuideStateV2 {
  return {
    schemaVersion: 2,
    checked: {},
    preferences: createDefaultPreferences(),
    notes: '',
    lastVisitedStopId: undefined,
    updatedAt: 0,
  };
}

export function createDefaultCompanionState(): CompanionState {
  return {
    activeTab: 'hub',
    activeChapterFilter: 'all',
    showOnlyMissables: false,
  };
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

export function sanitizeGuideState(raw: unknown, allowedIds?: Set<string>): GuideStateV2 | null {
  if (!isPlainRecord(raw)) return null;

  const cleanChecked: Record<string, boolean> = {};
  const rawChecked = raw.checked;
  if (isPlainRecord(rawChecked)) {
    let count = 0;
    for (const [key, val] of Object.entries(rawChecked)) {
      if (FORBIDDEN_KEYS.has(key)) continue;
      if (!SAFE_ID_RE.test(key)) continue;
      if (allowedIds && !allowedIds.has(key)) continue;
      if (val === true) {
        cleanChecked[key] = true;
        count += 1;
        if (count >= MAX_CHECKED_KEYS) break;
      }
    }
  }

  const defaults = createDefaultPreferences();
  const rawPrefs = isPlainRecord(raw.preferences) ? raw.preferences : {};
  const theme = VALID_THEMES.has(rawPrefs.theme as ThemeMode)
    ? (rawPrefs.theme as ThemeMode)
    : defaults.theme;
  const spoilerSafe =
    typeof rawPrefs.spoilerSafe === 'boolean' ? rawPrefs.spoilerSafe : defaults.spoilerSafe;
  const editionMode = VALID_EDITIONS.has(rawPrefs.editionMode as EditionMode)
    ? (rawPrefs.editionMode as EditionMode)
    : defaults.editionMode;
  const guideMode = VALID_GUIDE_MODES.has(rawPrefs.guideMode as GuideMode)
    ? (rawPrefs.guideMode as GuideMode)
    : defaults.guideMode;

  const notes = typeof raw.notes === 'string' ? sanitizeCompanionText(raw.notes) : '';
  const rawLastVisited =
    typeof raw.lastVisitedStopId === 'string' && SAFE_ID_RE.test(raw.lastVisitedStopId)
      ? raw.lastVisitedStopId
      : undefined;
  const lastVisitedStopId =
    rawLastVisited && (!allowedIds || allowedIds.has(rawLastVisited))
      ? rawLastVisited
      : undefined;
  const rawTs = typeof raw.clientUpdatedAt === 'number' ? raw.clientUpdatedAt : raw.updatedAt;
  const clampedTs =
    typeof rawTs === 'number' && Number.isFinite(rawTs) && rawTs >= 0
      ? Math.min(Math.floor(rawTs), MAX_CLIENT_UPDATED_AT)
      : 0;
  const updatedAt = Number.isSafeInteger(clampedTs) ? clampedTs : 0;

  return {
    schemaVersion: 2,
    checked: cleanChecked,
    preferences: { theme, spoilerSafe, editionMode, guideMode },
    notes,
    lastVisitedStopId,
    updatedAt,
  };
}

export function getScopedStorageKey(uid?: string | null): string {
  return uid ? `${STORAGE_KEY}:${uid}` : `${STORAGE_KEY}:guest`;
}

export function loadLocalState(uid?: string | null, allowedIds?: Set<string>): GuideStateV2 {
  try {
    const scopedKey = getScopedStorageKey(uid);
    const raw =
      window.localStorage.getItem(scopedKey) ??
      (!uid ? window.localStorage.getItem(STORAGE_KEY) : null);
    if (!raw) return createDefaultState();
    const parsed: unknown = JSON.parse(raw);
    return sanitizeGuideState(parsed, allowedIds) ?? createDefaultState();
  } catch {
    return createDefaultState();
  }
}

export function saveLocalState(state: GuideStateV2, uid?: string | null): void {
  try {
    const serialized = JSON.stringify(state);
    window.localStorage.setItem(getScopedStorageKey(uid), serialized);
    if (!uid) {
      window.localStorage.setItem(STORAGE_KEY, serialized);
    }
    window.localStorage.setItem(THEME_STORAGE_KEY, state.preferences.theme);
  } catch {
    // Ignore storage restrictions
  }
}

export function loadCompanionState(): CompanionState {
  const defaults = createDefaultCompanionState();
  try {
    const raw = window.localStorage.getItem(COMPANION_STORAGE_KEY);
    if (!raw) return defaults;
    const parsed: unknown = JSON.parse(raw);
    if (!isPlainRecord(parsed)) return defaults;
    return {
      activeTab: VALID_TABS.has(parsed.activeTab as NavTabId)
        ? (parsed.activeTab as NavTabId)
        : defaults.activeTab,
      activeChapterFilter: VALID_CHAPTERS.has(parsed.activeChapterFilter as ChapterId | 'all')
        ? (parsed.activeChapterFilter as ChapterId | 'all')
        : defaults.activeChapterFilter,
      showOnlyMissables:
        typeof parsed.showOnlyMissables === 'boolean'
          ? parsed.showOnlyMissables
          : defaults.showOnlyMissables,
    };
  } catch {
    return defaults;
  }
}

export function saveCompanionState(state: CompanionState): void {
  try {
    window.localStorage.setItem(COMPANION_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage restrictions
  }
}

export function serializeBackupJson(state: GuideStateV2): string {
  return JSON.stringify(
    {
      app: 'ff-guides-companion',
      guideSlug: GUIDE_SLUG,
      exportedAt: new Date().toISOString(),
      state,
    },
    null,
    2,
  );
}

export function parseBackupJson(
  text: string,
  allowedIds?: Set<string>,
): { ok: true; state: GuideStateV2 } | { ok: false; error: string } {
  if (typeof text !== 'string' || text.trim().length === 0) {
    return { ok: false, error: 'Backup file is empty.' };
  }
  if (new TextEncoder().encode(text).length > MAX_IMPORT_BYTES) {
    return { ok: false, error: 'That backup file is too large to load.' };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(text, (key, value) => (FORBIDDEN_KEYS.has(key) ? undefined : value));
  } catch {
    return { ok: false, error: 'That file is not a valid backup. Choose a backup file saved from this guide.' };
  }

  if (!isPlainRecord(parsed)) {
    return { ok: false, error: 'That file is not a valid backup. Choose a backup file saved from this guide.' };
  }

  if ('guideSlug' in parsed && typeof parsed.guideSlug === 'string' && parsed.guideSlug !== GUIDE_SLUG) {
    return {
      ok: false,
      error: 'That backup belongs to a different guide. Choose a Crisis Core backup file.',
    };
  }

  const candidate = isPlainRecord(parsed.state) ? parsed.state : parsed;
  if (!('checked' in candidate) && !('preferences' in candidate) && !('notes' in candidate)) {
    return { ok: false, error: 'That backup file is missing your guide progress.' };
  }

  const sanitized = sanitizeGuideState(candidate, allowedIds);
  if (!sanitized) {
    return { ok: false, error: 'That backup file could not be loaded. Try an earlier backup.' };
  }

  return { ok: true, state: { ...sanitized, updatedAt: Date.now() } };
}

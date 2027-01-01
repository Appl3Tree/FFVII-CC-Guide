import { useEffect, useMemo, useRef, useState } from 'react';
import {
  MILESTONE_MISSIONS,
  MISSABLE_MISSION_UNLOCKS,
  MISSION_CATEGORIES,
} from '../../data/missionsData';
import { resolveSpoilerString } from '../../lib/spoilerText';
import type { EditionMode, IndividualMissionEntry } from '../../types/guide';
import { MissionsUnlockTreeSchematic } from '../svg/MissionsUnlockTreeSchematic';
import { SpoilerText } from '../ui/SpoilerText';

interface MissionsViewProps {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  editionMode?: EditionMode;
  spoilerSafe?: boolean;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

type MissionSubTab = 'missable' | 'categories' | 'milestones' | 'directory';
type StarFilter = 'all' | '1-3' | '4-6' | '7-8' | '9-10';

const PAGE_SIZE = 24;
const CATEGORY_CODES = ['all', 'M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9', 'M10'] as const;

export function MissionsView({
  checked,
  onToggle,
  editionMode = 'reunion-hd',
  spoilerSafe = true,
  focusRequest,
  onClearFocus,
}: MissionsViewProps) {
  const [subTab, setSubTab] = useState<MissionSubTab>('missable');
  const [catalog, setCatalog] = useState<IndividualMissionEntry[] | null>(null);
  const [loadingCatalog, setLoadingCatalog] = useState(false);
  const [dirQuery, setDirQuery] = useState('');
  const [dirCategory, setDirCategory] = useState<string>('all');
  const [dirStars, setDirStars] = useState<StarFilter>('all');
  const [dirMissableOnly, setDirMissableOnly] = useState(false);
  const [page, setPage] = useState(1);
  const [pendingFocusId, setPendingFocusId] = useState<string | null>(null);
  const scrollTimerRef = useRef<number | null>(null);
  const directoryTopRef = useRef<HTMLDivElement | null>(null);

  const isPsp = editionMode === 'psp-2007';

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== null) window.clearTimeout(scrollTimerRef.current);
    };
  }, []);

  // Lazily load the 300-mission directory chunk only when the user opens the Directory tab or jumps to an m-* ID
  useEffect(() => {
    if (subTab !== 'directory' || catalog) return;
    let active = true;
    setLoadingCatalog(true);
    import('../../data/missionsCatalog')
      .then((mod) => {
        if (active) setCatalog(mod.ALL_300_MISSIONS);
      })
      .finally(() => {
        if (active) setLoadingCatalog(false);
      });
    return () => {
      active = false;
    };
  }, [subTab, catalog]);

  useEffect(() => {
    if (!focusRequest) return;
    const targetId = focusRequest.id;
    if (targetId.startsWith('m-')) {
      setSubTab('directory');
      setDirQuery('');
      setDirCategory('all');
      setDirStars('all');
      setDirMissableOnly(false);
      setPendingFocusId(targetId);
      return;
    }
    if (MISSION_CATEGORIES.some((c) => c.id === targetId)) setSubTab('categories');
    else if (MILESTONE_MISSIONS.some((m) => m.id === targetId)) setSubTab('milestones');
    else if (MISSABLE_MISSION_UNLOCKS.some((u) => u.id === targetId)) setSubTab('missable');

    const timer = window.setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, onClearFocus]);

  const filteredDirectory = useMemo(() => {
    if (!catalog) return [];
    const q = dirQuery.trim().toLowerCase();
    return catalog.filter((m) => {
      if (dirCategory !== 'all' && m.category !== dirCategory) return false;
      if (dirMissableOnly && !m.missable) return false;
      if (dirStars === '1-3' && m.stars > 3) return false;
      if (dirStars === '4-6' && (m.stars < 4 || m.stars > 6)) return false;
      if (dirStars === '7-8' && (m.stars < 7 || m.stars > 8)) return false;
      if (dirStars === '9-10' && m.stars < 9) return false;
      if (!q) return true;
      const safeTarget = resolveSpoilerString(m.target, spoilerSafe).toLowerCase();
      const safeNote = m.reunionNote ? resolveSpoilerString(m.reunionNote, spoilerSafe).toLowerCase() : '';
      return (
        m.code.toLowerCase().includes(q) ||
        m.title.toLowerCase().includes(q) ||
        (m.pspTitle ?? '').toLowerCase().includes(q) ||
        m.unlock.toLowerCase().includes(q) ||
        safeTarget.includes(q) ||
        m.reward.toLowerCase().includes(q) ||
        m.chests.some((c) => c.toLowerCase().includes(q)) ||
        safeNote.includes(q)
      );
    });
  }, [catalog, dirQuery, dirCategory, dirStars, dirMissableOnly, spoilerSafe]);

  // Resolve pending ⌘K jump to an individual mission once catalog finishes loading
  useEffect(() => {
    if (!pendingFocusId || !catalog) return;
    const idx = filteredDirectory.findIndex((m) => m.id === pendingFocusId);
    const id = pendingFocusId;
    setPendingFocusId(null);
    if (idx >= 0) {
      const targetPage = Math.floor(idx / PAGE_SIZE) + 1;
      setPage(targetPage);
      if (scrollTimerRef.current !== null) window.clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        scrollTimerRef.current = null;
        onClearFocus?.();
      }, 120);
    } else {
      onClearFocus?.();
    }
  }, [pendingFocusId, catalog, filteredDirectory, onClearFocus]);

  const goToPage = (nextPage: number) => {
    setPage(nextPage);
    directoryTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const totalPages = Math.max(1, Math.ceil(filteredDirectory.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredDirectory.slice(start, start + PAGE_SIZE);
  }, [filteredDirectory, safePage]);

  const missableSecured = MISSABLE_MISSION_UNLOCKS.filter((m) => checked[m.id]).length;
  const catDone = MISSION_CATEGORIES.filter((c) => checked[c.id]).length;

  return (
    <div className="space-y-5">
      <div className="cc-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-mako)]">
          All 300 Missions
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          Mission Guide
        </h1>
        <p className="mt-1 text-xs text-[var(--ink-secondary)]">
          Unlock all <strong>16 missable missions</strong> before leaving Midgar at the end of
          Reunion Chapter 7 (PSP Chapter 8). New Game+ resets mission progress to 0%. When you finish
          all 300, reopen the Missions menu to claim <strong>Heike Soul</strong>. Chapter numbers
          are for Reunion unless marked PSP. On PSP, add one to the Reunion number.
        </p>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Mission guide sections">
          {[
            { id: 'missable', label: `16 Missable Midgar Unlocks (${missableSecured}/${MISSABLE_MISSION_UNLOCKS.length})` },
            { id: 'categories', label: `M1–M10 Categories (${catDone}/10)` },
            { id: 'milestones', label: `Key Milestone Missions (${MILESTONE_MISSIONS.length})` },
            { id: 'directory', label: 'All 300 Missions Lookup' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={subTab === tab.id}
              onClick={() => setSubTab(tab.id as MissionSubTab)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                subTab === tab.id
                  ? 'tab-pill-active'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {subTab !== 'directory' && <MissionsUnlockTreeSchematic />}

      {subTab === 'missable' && (
        <div className="grid gap-3 md:grid-cols-2">
          {MISSABLE_MISSION_UNLOCKS.map((m) => (
            <label key={m.id} id={m.id} className="cc-card flex cursor-pointer items-start gap-3 rounded-2xl p-4 text-xs">
              <input
                type="checkbox"
                checked={checked[m.id] === true}
                onChange={() => onToggle(m.id)}
                className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent-mako)]"
              />
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[var(--accent-mako)]">
                    {m.missionCode}
                  </span>
                  <span className="font-bold text-[var(--ink-primary)]">{m.name}</span>
                  <span className="cc-badge-danger rounded px-1.5 py-0.5 font-mono text-[9px] font-bold">
                    {m.cutoff}
                  </span>
                </div>
                <p className="text-[var(--ink-secondary)]">
                  <strong>From {m.firstAvailable}:</strong> {m.npcAndLocation}
                </p>
                <p className="font-mono text-[11px] text-[var(--accent-lifestream)]">{m.rewardNote}</p>
              </div>
            </label>
          ))}
        </div>
      )}

      {subTab === 'categories' && (
        <div className="grid gap-3 md:grid-cols-2">
          {MISSION_CATEGORIES.map((cat) => (
            <label key={cat.id} id={cat.id} className="cc-card flex cursor-pointer items-start gap-3 rounded-2xl p-4 text-xs">
              <input
                type="checkbox"
                checked={checked[cat.id] === true}
                onChange={() => onToggle(cat.id)}
                className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent-mako)]"
              />
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-bold text-[var(--ink-primary)]">
                    {cat.code}: {cat.name}
                  </span>
                  <span className="cc-badge-mako rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                    {cat.count} Missions
                  </span>
                </div>
                <p className="font-mono text-[11px] text-[var(--ink-muted)]">{cat.subcategories}</p>
                <p className="text-[var(--ink-secondary)]">{cat.highlights}</p>
              </div>
            </label>
          ))}
        </div>
      )}

      {subTab === 'milestones' && (
        <div className="grid gap-3 md:grid-cols-2">
          {MILESTONE_MISSIONS.map((m) => (
            <article key={m.id} id={m.id} className="cc-card rounded-2xl p-4 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-bold text-[var(--ink-primary)]">
                  {m.missionCode} — {m.name}
                </span>
                <span className="cc-badge-lifestream rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                  Milestone
                </span>
              </div>
              <p className="mt-1 text-[var(--ink-secondary)]">
                <strong>Unlock:</strong> {m.unlockRequirement}
              </p>
              <p className="mt-1 font-mono text-[11px] font-semibold text-[var(--accent-buster)]">
                Reward: {m.keyReward}
              </p>
              <p className="mt-1 text-[var(--ink-primary)]">{m.tip}</p>
            </article>
          ))}
        </div>
      )}

      {subTab === 'directory' && (
        <section className="space-y-4">
          <div ref={directoryTopRef} className="cc-card space-y-3 rounded-2xl p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                Individual 300-Mission Reference ({filteredDirectory.length} of 300 shown)
              </h2>
              <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                {isPsp
                  ? 'PSP View (Reunion chests & rewards noted where changed)'
                  : 'Reunion HD View (1–10★ difficulty, chests & completion rewards)'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                type="search"
                value={dirQuery}
                onChange={(e) => {
                  setDirQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Search M9-6-4, Genji Glove, Costly Punch, Ziedrich, Magic Pot, Kactuar…"
                aria-label="Search all 300 missions"
                className="cc-input min-w-[200px] flex-1 rounded-xl px-3 py-2 text-xs"
              />
              <button
                type="button"
                aria-pressed={dirMissableOnly}
                onClick={() => {
                  setDirMissableOnly((v) => !v);
                  setPage(1);
                }}
                className={`rounded-xl px-3 py-2 text-xs font-semibold ${
                  dirMissableOnly
                    ? 'cc-badge-danger'
                    : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
                }`}
              >
                Missable Chains Only
              </button>
            </div>

            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by mission category">
              {CATEGORY_CODES.map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={dirCategory === code}
                  onClick={() => {
                    setDirCategory(code);
                    setPage(1);
                  }}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                    dirCategory === code
                      ? 'tab-pill-active'
                      : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {code === 'all' ? 'All M1–M10' : code}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by star difficulty">
              <span className="mr-1 font-mono text-[10.5px] text-[var(--ink-muted)]">Difficulty:</span>
              {(['all', '1-3', '4-6', '7-8', '9-10'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  aria-pressed={dirStars === s}
                  onClick={() => {
                    setDirStars(s);
                    setPage(1);
                  }}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                    dirStars === s
                      ? 'tab-pill-active'
                      : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {s === 'all' ? 'All ★' : `${s}★`}
                </button>
              ))}
            </div>
          </div>

          {loadingCatalog && !catalog ? (
            <div role="status" className="cc-card rounded-2xl p-6 text-center font-mono text-xs text-[var(--ink-muted)]">
              Loading all 300 missions…
            </div>
          ) : pageItems.length === 0 ? (
            <div role="status" className="cc-card rounded-2xl p-6 text-center text-xs text-[var(--ink-secondary)]">
              No missions match your current search or filter. Clear the search box or switch back to All M1–M10.
            </div>
          ) : (
            <>
              <div className="grid gap-3 md:grid-cols-2">
                {pageItems.map((m) => {
                  const visibleTitle = isPsp && m.pspTitle ? m.pspTitle : m.title;
                  return (
                    <article key={m.id} id={m.id} className="cc-card rounded-2xl p-4 text-xs">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <span className="font-mono text-xs font-bold text-[var(--accent-mako)]">
                            {m.code}
                          </span>{' '}
                          <span className="font-display text-sm font-bold text-[var(--ink-primary)]">
                            {visibleTitle}
                          </span>
                        </div>
                        <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                          <span className="rounded border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-buster)]">
                            {m.stars}★
                          </span>
                          {m.missable && (
                            <span className="cc-badge-danger rounded px-1.5 py-0.5 font-mono text-[9px] font-bold">
                              MISSABLE
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="mt-1.5 text-[var(--ink-secondary)]">
                        <strong className="text-[var(--ink-primary)]">Unlock:</strong> {m.unlock}
                      </p>
                      <p className="mt-1 text-[var(--ink-secondary)]">
                        <strong className="text-[var(--ink-primary)]">Target:</strong>{' '}
                        <SpoilerText text={m.target} spoilerSafe={spoilerSafe} />
                      </p>
                      <p className="mt-1 font-mono text-[11px] font-semibold text-[var(--accent-lifestream)]">
                        Clear Reward: {m.reward}
                      </p>
                      <p className="mt-1 text-[11px] text-[var(--ink-secondary)]">
                        <strong className="text-[var(--ink-primary)]">
                          Chests ({m.chestCount}):
                        </strong>{' '}
                        {m.chestCount === 0 ? 'None' : m.chests.join(' · ')}
                      </p>
                      {m.reunionNote && (
                        <p className="mt-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 py-1.5 text-[11px] text-[var(--ink-primary)]">
                          <SpoilerText text={m.reunionNote} spoilerSafe={spoilerSafe} />
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>

              {totalPages > 1 && (
                <nav
                  aria-label="Mission directory pagination"
                  className="cc-card flex flex-wrap items-center justify-between gap-2 rounded-2xl px-4 py-3 text-xs"
                >
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => goToPage(Math.max(1, safePage - 1))}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-1.5 font-semibold text-[var(--ink-primary)] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    ← Previous
                  </button>
                  <span className="font-mono text-[11px] text-[var(--ink-secondary)]">
                    Page {safePage} of {totalPages} ({filteredDirectory.length} missions)
                  </span>
                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => goToPage(Math.min(totalPages, safePage + 1))}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-1.5 font-semibold text-[var(--ink-primary)] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Next →
                  </button>
                </nav>
              )}
            </>
          )}
        </section>
      )}
    </div>
  );
}

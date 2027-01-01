import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { EDITION_META, GUIDE_TITLE, NAV_TABS } from './data/guideMeta';
import { TRACKABLE_ITEMS } from './data/trackables';
import { useGuideProgress } from './hooks/useGuideProgress';
import { computeProgressSnapshot, evaluatePonrGates } from './lib/progressAndGate';
import type { ChapterId, NavTabId } from './types/guide';
import { AuthSyncModal } from './components/ui/AuthSyncModal';
import { CommandPalette } from './components/ui/CommandPalette';
import { SyncConflictModal } from './components/ui/SyncConflictModal';
import { HubView } from './components/views/HubView';
import { WalkthroughView } from './components/views/WalkthroughView';
import { MissablesView } from './components/views/MissablesView';
import { NotesView } from './components/views/NotesView';

const MissionsView = lazy(() =>
  import('./components/views/MissionsView').then((m) => ({ default: m.MissionsView })),
);
const DmwGenjiView = lazy(() =>
  import('./components/views/DmwGenjiView').then((m) => ({ default: m.DmwGenjiView })),
);
const FusionMinervaView = lazy(() =>
  import('./components/views/FusionMinervaView').then((m) => ({ default: m.FusionMinervaView })),
);
const CodexView = lazy(() =>
  import('./components/views/CodexView').then((m) => ({ default: m.CodexView })),
);
const TrophiesView = lazy(() =>
  import('./components/views/TrophiesView').then((m) => ({ default: m.TrophiesView })),
);

const PONR_GATES = [
  {
    id: 'gate-fan-clubs',
    label: 'All 5 Fan Clubs Joined (Ch. 2–7)',
    requiredIds: [
      'club-red-leather',
      'club-keepers-of-honor',
      'club-loveless-study-group',
      'club-silver-elite',
      'club-zack',
    ],
  },
  {
    id: 'gate-wutai-spies',
    label: 'All 6 Wutai Spies Caught (M4-3-1..6)',
    requiredIds: ['spy-1', 'spy-2', 'spy-3', 'spy-4', 'spy-5', 'spy-6'],
  },
  {
    id: 'gate-midgar-ponr',
    label: 'Finish all three wagons and the Midgar checklist (Ch. 7)',
    requiredIds: ['cut-ch7-midgar-ponr'],
  },
  {
    id: 'gate-phoenix',
    label: 'Phoenix DMW Water Tower (Ch. 8)',
    requiredIds: ['dmw-phoenix'],
    alternateRequiredIds: ['wonder-1'],
  },
  {
    id: 'gate-qmc-plus',
    label: 'Research Dept. QMC+ Shop (Ch. 9 Gongaga)',
    requiredIds: ['cut-ch9-gongaga'],
  },
];

export function App() {
  const guide = useGuideProgress();
  const [searchOpen, setSearchOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [focusRequest, setFocusRequest] = useState<{ id: string; seq: number } | null>(null);
  const focusSeqRef = useRef(0);
  const shellRef = useRef<HTMLDivElement | null>(null);
  const mobileCloseBtnRef = useRef<HTMLButtonElement | null>(null);
  const mobilePrevFocusRef = useRef<HTMLElement | null>(null);

  const isAnyModalOpen = searchOpen || authOpen || Boolean(guide.conflict) || mobileMenuOpen;

  // Mutual exclusion: incoming sync conflict takes sole modal priority
  useEffect(() => {
    if (guide.conflict) {
      setSearchOpen(false);
      setAuthOpen(false);
      setMobileMenuOpen(false);
    }
  }, [guide.conflict]);

  useEffect(() => {
    const shell = shellRef.current;
    if (!shell) return;
    shell.inert = isAnyModalOpen;
    return () => {
      shell.inert = false;
    };
  }, [isAnyModalOpen]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setMobileMenuOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    mobilePrevFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const timer = window.setTimeout(() => mobileCloseBtnRef.current?.focus(), 20);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
      window.setTimeout(() => mobilePrevFocusRef.current?.focus(), 0);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (guide.conflict) return;
        setAuthOpen(false);
        setMobileMenuOpen(false);
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [guide.conflict]);

  const progress = useMemo(
    () => computeProgressSnapshot(TRACKABLE_ITEMS, guide.state.checked),
    [guide.state.checked],
  );

  const gates = useMemo(
    () => evaluatePonrGates(guide.state.checked, PONR_GATES),
    [guide.state.checked],
  );

  const { setActiveTab, setActiveChapterFilter } = guide;

  const handleClearFocus = useCallback(() => setFocusRequest(null), []);
  const handleCloseSearch = useCallback(() => setSearchOpen(false), []);
  const handleCloseAuth = useCallback(() => setAuthOpen(false), []);

  const handleNavigate = useCallback(
    (tab: NavTabId, targetId?: string) => {
      setActiveTab(tab);
      setMobileMenuOpen(false);
      setFocusRequest(targetId ? { id: targetId, seq: ++focusSeqRef.current } : null);
      if (!targetId) window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [setActiveTab],
  );

  const handleJumpToChapter = useCallback(
    (ch: ChapterId) => {
      setActiveChapterFilter(ch);
      setActiveTab('walkthrough');
      setFocusRequest(null);
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [setActiveChapterFilter, setActiveTab],
  );

  const activeEdition = EDITION_META[guide.state.preferences.editionMode];

  return (
    <div className="min-h-screen bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
      <div ref={shellRef} className="flex min-h-screen flex-col">
        <a
          href="#main-content"
          className="cc-skip-link sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:px-3 focus:py-2 focus:text-xs focus:font-bold"
        >
          Skip to main content
        </a>

        <header className="cc-topbar sticky top-0 z-30 border-b border-[var(--border-subtle)] backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:gap-3 sm:px-4">
            <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="btn-secondary shrink-0 rounded-xl px-2.5 py-2 text-xs font-semibold lg:hidden"
                aria-label="Open navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                ☰
              </button>
              <button
                type="button"
                onClick={() => handleNavigate('hub')}
                className="flex min-w-0 items-center gap-2 text-left sm:gap-2.5"
              >
                <span className="cc-icon-badge flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-display text-sm font-bold sm:h-9 sm:w-9 sm:text-base">
                  VII
                </span>
                <div className="min-w-0">
                  <p className="truncate font-display text-xs font-bold leading-tight text-[var(--ink-primary)] sm:text-base">
                    <span className="sm:hidden">Crisis Core</span>
                    <span className="hidden sm:inline">{GUIDE_TITLE}</span>
                  </p>
                  <p className="truncate font-mono text-[11px] text-[var(--ink-muted)]">
                    {activeEdition.shortLabel} · {progress.percent}% · {progress.missablesRemaining}{' '}
                    Missables
                  </p>
                </div>
              </button>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="btn-secondary flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-xs font-semibold sm:px-3"
                aria-label="Open global search (Ctrl+K)"
              >
                <svg
                  className="h-4 w-4 shrink-0 sm:hidden"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  focusable="false"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <span className="hidden sm:inline">Search</span>
                <kbd className="hidden rounded border border-[var(--border-subtle)] bg-[var(--surface-canvas)] px-1.5 py-0.5 font-mono text-[11px] sm:inline">
                  ⌘K
                </kbd>
              </button>

              <button
                type="button"
                onClick={() => guide.setSpoilerSafe(!guide.state.preferences.spoilerSafe)}
                aria-pressed={guide.state.preferences.spoilerSafe}
                className={`hidden rounded-xl px-3 py-2 text-xs font-semibold sm:inline-flex ${
                  guide.state.preferences.spoilerSafe ? 'cc-badge-mako' : 'btn-secondary'
                }`}
              >
                {guide.state.preferences.spoilerSafe ? 'Spoiler-Safe: ON' : 'Spoilers: Visible'}
              </button>

              <button
                type="button"
                onClick={guide.toggleTheme}
                className="btn-secondary inline-flex items-center justify-center rounded-xl px-2.5 py-2 text-xs font-semibold"
                aria-label={`Switch to ${guide.state.preferences.theme === 'dark' ? 'light' : 'dark'} theme`}
              >
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  focusable="false"
                >
                  {guide.state.preferences.theme === 'dark' ? (
                    <>
                      <circle cx="12" cy="12" r="4" />
                      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                    </>
                  ) : (
                    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                  )}
                </svg>
              </button>

              <button
                type="button"
                onClick={() => setAuthOpen(true)}
                className="btn-primary rounded-xl px-3 py-2 text-xs font-semibold"
              >
                Cloud account
              </button>
            </div>
          </div>
        </header>

        <nav
          aria-label="Primary guide sections"
          className="cc-topbar hidden border-b border-[var(--border-subtle)] lg:block"
        >
          <div className="mx-auto flex max-w-7xl items-center gap-0.5 overflow-x-auto px-4 py-2">
            {NAV_TABS.map((tab) => {
              const active = guide.companion.activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleNavigate(tab.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`shrink-0 rounded-xl px-2.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'tab-pill-active'
                      : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-elevated)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
            <a
              href="https://appl3tree.github.io/FF-Guides/"
              rel="noopener noreferrer"
              className="ml-auto shrink-0 rounded-xl border border-[var(--border-subtle)] px-2.5 py-1.5 font-mono text-[11px] font-semibold text-[var(--ink-muted)] hover:border-[var(--accent-mako)] hover:text-[var(--accent-mako)]"
            >
              ← FF Hub
            </a>
          </div>
        </nav>

        <main id="main-content" className="mx-auto w-full max-w-7xl flex-1 px-4 py-6">
          {guide.companion.activeTab === 'hub' && (
            <HubView
              progress={progress}
              gates={gates}
              editionMode={guide.state.preferences.editionMode}
              guideMode={guide.state.preferences.guideMode}
              spoilerSafe={guide.state.preferences.spoilerSafe}
              lastVisitedStopId={guide.state.lastVisitedStopId}
              onSetEdition={guide.setEditionMode}
              onSetGuideMode={guide.setGuideMode}
              onNavigate={handleNavigate}
              onJumpToChapter={handleJumpToChapter}
            />
          )}

          {guide.companion.activeTab === 'walkthrough' && (
            <WalkthroughView
              checked={guide.state.checked}
              onToggle={guide.toggleItem}
              editionMode={guide.state.preferences.editionMode}
              guideMode={guide.state.preferences.guideMode}
              spoilerSafe={guide.state.preferences.spoilerSafe}
              activeChapterFilter={guide.companion.activeChapterFilter}
              showOnlyMissables={guide.companion.showOnlyMissables}
              onSetChapterFilter={guide.setActiveChapterFilter}
              onSetShowOnlyMissables={guide.setShowOnlyMissables}
              onVisitStop={guide.setLastVisitedStop}
              focusRequest={focusRequest}
              onClearFocus={handleClearFocus}
            />
          )}

          {guide.companion.activeTab === 'missables' && (
            <MissablesView
              checked={guide.state.checked}
              onToggle={guide.toggleItem}
              spoilerSafe={guide.state.preferences.spoilerSafe}
              focusRequest={focusRequest}
              onClearFocus={handleClearFocus}
            />
          )}

          {guide.companion.activeTab === 'notes' && (
            <NotesView
              state={guide.state}
              allowedIds={guide.allowedIds}
              syncStatus={guide.syncStatus}
              onSetNotes={guide.setNotes}
              onImportState={guide.replaceState}
              onResetProgress={guide.resetProgress}
              onOpenAuth={() => setAuthOpen(true)}
            />
          )}

          <Suspense
            fallback={
              <div className="cc-card rounded-2xl p-8 text-center font-mono text-xs text-[var(--ink-muted)]">
                Loading guide…
              </div>
            }
          >
            {guide.companion.activeTab === 'missions' && (
              <MissionsView
                checked={guide.state.checked}
                onToggle={guide.toggleItem}
                editionMode={guide.state.preferences.editionMode}
                spoilerSafe={guide.state.preferences.spoilerSafe}
                focusRequest={focusRequest}
                onClearFocus={handleClearFocus}
              />
            )}

            {guide.companion.activeTab === 'dmw-genji' && (
              <DmwGenjiView
                checked={guide.state.checked}
                onToggle={guide.toggleItem}
                editionMode={guide.state.preferences.editionMode}
                focusRequest={focusRequest}
                onClearFocus={handleClearFocus}
              />
            )}

            {guide.companion.activeTab === 'fusion-minerva' && (
              <FusionMinervaView
                editionMode={guide.state.preferences.editionMode}
                spoilerSafe={guide.state.preferences.spoilerSafe}
                focusRequest={focusRequest}
                onClearFocus={handleClearFocus}
              />
            )}

            {guide.companion.activeTab === 'codex' && (
              <CodexView
                editionMode={guide.state.preferences.editionMode}
                spoilerSafe={guide.state.preferences.spoilerSafe}
                focusRequest={focusRequest}
                onClearFocus={handleClearFocus}
              />
            )}

            {guide.companion.activeTab === 'trophies' && (
              <TrophiesView
                checked={guide.state.checked}
                onToggle={guide.toggleItem}
                spoilerSafe={guide.state.preferences.spoilerSafe}
                focusRequest={focusRequest}
                onClearFocus={handleClearFocus}
              />
            )}
          </Suspense>
        </main>

        <footer className="border-t border-[var(--border-subtle)] py-5 text-center text-xs text-[var(--ink-muted)]">
          <p>
            Crisis Core –Final Fantasy VII– Reunion — SOLDIER 1st Class 100% Companion · Reunion HD
            &amp; PSP 2007
          </p>
        </footer>
      </div>

      {mobileMenuOpen && (
        <div
          className="modal-backdrop fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileMenuOpen(false);
          }}
        >
          <div className="cc-card flex h-full w-72 flex-col justify-between p-4 shadow-2xl">
            <div className="space-y-4 overflow-y-auto">
              <div className="flex items-center justify-between">
                <span className="font-display text-base font-bold text-[var(--ink-primary)]">
                  Guide Menu
                </span>
                <button
                  ref={mobileCloseBtnRef}
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn-ghost rounded-lg px-2 py-1 text-sm"
                  aria-label="Close navigation menu"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-1">
                {NAV_TABS.map((tab) => {
                  const active = guide.companion.activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      aria-current={active ? 'page' : undefined}
                      onClick={() => handleNavigate(tab.id)}
                      className={`block w-full rounded-xl px-3 py-2.5 text-left text-xs font-semibold ${
                        active
                          ? 'tab-pill-active'
                          : 'text-[var(--ink-secondary)] hover:bg-[var(--surface-elevated)]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-2 border-t border-[var(--border-subtle)] pt-3">
                <button
                  type="button"
                  aria-pressed={guide.state.preferences.spoilerSafe}
                  onClick={() => guide.setSpoilerSafe(!guide.state.preferences.spoilerSafe)}
                  className={`w-full rounded-xl px-3 py-2 text-xs font-semibold ${
                    guide.state.preferences.spoilerSafe ? 'cc-badge-mako' : 'btn-secondary'
                  }`}
                >
                  {guide.state.preferences.spoilerSafe ? 'Spoiler-Safe: ON' : 'Spoilers: Visible'}
                </button>
                <a
                  href="https://appl3tree.github.io/FF-Guides/"
                  rel="noopener noreferrer"
                  className="btn-secondary block w-full rounded-xl px-3 py-2 text-center text-xs font-semibold"
                >
                  ← Return to FF-Guides Hub
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <CommandPalette
        open={searchOpen}
        onClose={handleCloseSearch}
        spoilerSafe={guide.state.preferences.spoilerSafe}
        onNavigate={handleNavigate}
      />

      <AuthSyncModal
        open={authOpen}
        onClose={handleCloseAuth}
        user={guide.user}
        syncStatus={guide.syncStatus}
        syncError={guide.syncError}
      />

      <SyncConflictModal
        conflict={guide.conflict}
        spoilerSafe={guide.state.preferences.spoilerSafe}
        onResolve={(c) => void guide.resolveConflict(c)}
      />
    </div>
  );
}

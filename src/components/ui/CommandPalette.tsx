import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CORE_SEARCH_DOCS,
  loadExtendedSearchDocs,
  mergeSearchDocs,
  searchDocs,
  type SearchDoc,
} from '../../data/searchIndex';
import type { NavTabId } from '../../types/guide';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  spoilerSafe: boolean;
  onNavigate: (tab: NavTabId, targetId?: string) => void;
}

export function CommandPalette({
  open,
  onClose,
  spoilerSafe,
  onNavigate,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [extendedDocs, setExtendedDocs] = useState<SearchDoc[]>([]);
  const [loadingExtended, setLoadingExtended] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const loadedExtendedRef = useRef(false);

  // Open/close focus lifecycle strictly keyed on [open]
  useEffect(() => {
    if (!open) return;
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setQuery('');
    setActiveIndex(0);
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      window.clearTimeout(focusTimer);
      window.setTimeout(() => previousFocusRef.current?.focus(), 0);
    };
  }, [open]);

  // Separate one-shot lazy extended index load so resolving never clears live query
  useEffect(() => {
    if (!open || loadedExtendedRef.current) return;
    let cancelled = false;
    setLoadingExtended(true);
    void loadExtendedSearchDocs()
      .then((docs) => {
        if (!cancelled) {
          loadedExtendedRef.current = true;
          setExtendedDocs(docs);
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingExtended(false);
      });
    return () => {
      cancelled = true;
    };
  }, [open]);

  const allDocs = useMemo(
    () =>
      extendedDocs.length > 0
        ? mergeSearchDocs(CORE_SEARCH_DOCS, extendedDocs)
        : CORE_SEARCH_DOCS,
    [extendedDocs],
  );

  const results = useMemo(() => {
    if (!query.trim()) return allDocs.slice(0, 12);
    return searchDocs(allDocs, query, 20, spoilerSafe);
  }, [allDocs, query, spoilerSafe]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open || !results[activeIndex]) return;
    document.getElementById(`cmd-opt-${results[activeIndex].id}`)?.scrollIntoView({
      block: 'nearest',
    });
  }, [open, activeIndex, results]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((idx) => (results.length > 0 ? (idx + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((idx) =>
          results.length > 0 ? (idx - 1 + results.length) % results.length : 0,
        );
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        const chosen = results[activeIndex];
        onNavigate(chosen.tab, chosen.targetId);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, results, activeIndex, onNavigate, onClose]);

  if (!open) return null;

  const activeDescendantId = results[activeIndex]
    ? `cmd-opt-${results[activeIndex].id}`
    : undefined;

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-start justify-center p-4 pt-16"
      role="dialog"
      aria-modal="true"
      aria-label="Global guide search"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="cc-card w-full max-w-2xl overflow-hidden rounded-2xl shadow-2xl">
        <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3">
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--accent-mako)]">
            ⌘K
          </span>
          <input
            ref={inputRef}
            type="search"
            role="combobox"
            aria-expanded={results.length > 0}
            aria-controls="cmd-palette-listbox"
            aria-activedescendant={activeDescendantId}
            aria-autocomplete="list"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Ch. 1–10, Fan Clubs, Wutai Spies, 7 Wonders, 300 Missions, DMW, Genji, Minerva…"
            aria-label="Search Crisis Core Reunion guide"
            className="w-full rounded-lg bg-transparent px-1 py-0.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
          />
          <button
            type="button"
            onClick={onClose}
            className="btn-ghost rounded-lg px-2 py-1 font-mono text-xs"
            aria-label="Close search"
          >
            ESC
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 && (
            <p
              role="status"
              aria-live="polite"
              className="px-4 py-8 text-center text-sm text-[var(--ink-muted)]"
            >
              No matches for &ldquo;{query}&rdquo;. Try &ldquo;Minerva&rdquo;, &ldquo;Genji
              Shield&rdquo;, &ldquo;Costly Punch&rdquo;, &ldquo;Wutai&rdquo;, or &ldquo;Phoenix&rdquo;.
            </p>
          )}
          <ul
            id="cmd-palette-listbox"
            role="listbox"
            className={results.length === 0 ? 'hidden' : 'space-y-1'}
          >
              {results.map((doc, idx) => {
                const displayTitle =
                  spoilerSafe && doc.spoilerSafeTitle ? doc.spoilerSafeTitle : doc.title;
                const displaySubtitle =
                  spoilerSafe && doc.spoilerSafeSubtitle ? doc.spoilerSafeSubtitle : doc.subtitle;
                const isSelected = idx === activeIndex;
                return (
                  <li
                    key={doc.id}
                    id={`cmd-opt-${doc.id}`}
                    role="option"
                    aria-selected={isSelected}
                    tabIndex={-1}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => {
                      onNavigate(doc.tab, doc.targetId);
                      onClose();
                    }}
                    className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                      isSelected ? 'cc-opt-active' : 'cc-opt-idle'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[var(--ink-primary)]">
                        {displayTitle}
                      </p>
                      <p className="truncate text-xs text-[var(--ink-secondary)]">
                        {displaySubtitle}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-md border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-[var(--accent-mako)]">
                      {doc.badge}
                    </span>
                  </li>
                );
              })}
          </ul>
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] px-4 py-2 text-[11px] text-[var(--ink-muted)]">
          <span>
            {loadingExtended
              ? 'Loading Missions, DMW, Fusion, Shops & Trophies index…'
              : `${allDocs.length} indexed entries`}
          </span>
          <span className="font-mono">↑↓ navigate · Enter open</span>
        </div>
      </div>
    </div>
  );
}

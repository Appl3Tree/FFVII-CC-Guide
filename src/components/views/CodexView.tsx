import { useEffect, useMemo, useRef, useState } from 'react';
import { BESTIARY_ENTRIES, SHOPS_CATALOG } from '../../data/encyclopediaData';
import { resolveSpoilerString } from '../../lib/spoilerText';
import type { BestiaryEntry, EditionMode } from '../../types/guide';
import { SpoilerText } from '../ui/SpoilerText';

interface CodexViewProps {
  editionMode: EditionMode;
  spoilerSafe: boolean;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

type CodexTab = 'bestiary' | 'shops';

const BESTIARY_CATEGORIES = [
  'all',
  'Story Boss',
  'Superboss',
  'Rare Mission Enemy',
  'Mission Boss & Variants',
  'Shinra & Wutai',
  'Genesis Forces',
  'Machines',
  'Monsters & Wildlife',
] as const;

const PAGE_SIZE = 24;

export function CodexView({
  editionMode,
  spoilerSafe,
  focusRequest,
  onClearFocus,
}: CodexViewProps) {
  const [section, setSection] = useState<CodexTab>('bestiary');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('all');
  const [extendedBestiary, setExtendedBestiary] = useState<BestiaryEntry[] | null>(null);
  const [loadingExtended, setLoadingExtended] = useState(false);
  const [page, setPage] = useState(1);
  const [pendingFocusId, setPendingFocusId] = useState<string | null>(null);
  const scrollTimerRef = useRef<number | null>(null);
  const codexTopRef = useRef<HTMLDivElement | null>(null);
  const isPsp = editionMode === 'psp-2007';

  useEffect(() => {
    return () => {
      if (scrollTimerRef.current !== null) window.clearTimeout(scrollTimerRef.current);
    };
  }, []);

  // Lazily load the 335-enemy extended Bestiary chunk once CodexView opens on Bestiary
  useEffect(() => {
    if (section !== 'bestiary' || extendedBestiary) return;
    let active = true;
    setLoadingExtended(true);
    import('../../data/bestiaryCatalog')
      .then((mod) => {
        if (active) setExtendedBestiary(mod.EXTENDED_BESTIARY_ENTRIES);
      })
      .finally(() => {
        if (active) setLoadingExtended(false);
      });
    return () => {
      active = false;
    };
  }, [section, extendedBestiary]);

  const allBestiary = useMemo(
    () => (extendedBestiary ? [...BESTIARY_ENTRIES, ...extendedBestiary] : BESTIARY_ENTRIES),
    [extendedBestiary],
  );

  useEffect(() => {
    if (!focusRequest) return;
    const targetId = focusRequest.id;
    if (SHOPS_CATALOG.some((s) => s.id === targetId)) {
      setSection('shops');
      setQuery('');
      const timer = window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        onClearFocus?.();
      }, 100);
      return () => window.clearTimeout(timer);
    }
    if (targetId.startsWith('bestiary-')) {
      setSection('bestiary');
      setCategory('all');
      setQuery('');
      setPendingFocusId(targetId);
    }
  }, [focusRequest, onClearFocus]);

  const filteredBestiary = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allBestiary.filter((entry) => {
      if (category !== 'all' && entry.category !== category) return false;
      if (!q) return true;
      const visibleName =
        spoilerSafe && entry.spoilerAlias ? entry.spoilerAlias : entry.name;
      const visibleLocation = resolveSpoilerString(entry.location, spoilerSafe);
      const visibleStealDrop = resolveSpoilerString(entry.stealAndDrop, spoilerSafe);
      const visibleTactics = resolveSpoilerString(entry.tactics, spoilerSafe);
      return (
        visibleName.toLowerCase().includes(q) ||
        visibleLocation.toLowerCase().includes(q) ||
        visibleStealDrop.toLowerCase().includes(q) ||
        entry.weaknesses.toLowerCase().includes(q) ||
        visibleTactics.toLowerCase().includes(q)
      );
    });
  }, [allBestiary, query, category, spoilerSafe]);

  useEffect(() => {
    if (!pendingFocusId) return;
    const idx = filteredBestiary.findIndex((b) => b.id === pendingFocusId);
    if (idx >= 0) {
      const targetPage = Math.floor(idx / PAGE_SIZE) + 1;
      const id = pendingFocusId;
      setPendingFocusId(null);
      setPage(targetPage);
      if (scrollTimerRef.current !== null) window.clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        scrollTimerRef.current = null;
        onClearFocus?.();
      }, 120);
      return;
    }
    if (extendedBestiary) {
      setPendingFocusId(null);
      onClearFocus?.();
    }
  }, [pendingFocusId, filteredBestiary, extendedBestiary, onClearFocus]);

  const goToPage = (nextPage: number) => {
    setPage(nextPage);
    codexTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const totalPages = Math.max(1, Math.ceil(filteredBestiary.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visibleBestiary = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredBestiary.slice(start, start + PAGE_SIZE);
  }, [filteredBestiary, safePage]);

  const filteredShops = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SHOPS_CATALOG;
    return SHOPS_CATALOG.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        (s.pspAltName ?? '').toLowerCase().includes(q) ||
        s.unlockCondition.toLowerCase().includes(q) ||
        s.keyStock.some((item) => item.name.toLowerCase().includes(q)),
    );
  }, [query]);

  return (
    <div className="space-y-5">
      <div ref={codexTopRef} className="cc-card rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-mako)]">
              Stats, Weaknesses, Steals, Drops, and Prices
            </p>
            <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              Bestiary and Shops
            </h1>
          </div>
          <div className="flex gap-2" role="group" aria-label="Bestiary and Shops sections">
            <button
              type="button"
              aria-pressed={section === 'bestiary'}
              onClick={() => {
                setSection('bestiary');
                setCategory('all');
                setPage(1);
              }}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                section === 'bestiary'
                  ? 'tab-pill-active'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
              }`}
            >
              Bestiary ({allBestiary.length})
            </button>
            <button
              type="button"
              aria-pressed={section === 'shops'}
              onClick={() => {
                setSection('shops');
                setCategory('all');
                setPage(1);
              }}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                section === 'shops'
                  ? 'tab-pill-active'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
              }`}
            >
              All 16 Shops
            </button>
          </div>
        </div>

        <div className="mt-3 space-y-2.5">
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder={
              section === 'bestiary'
                ? 'Search Minerva, Magic Pot, Black Widow, Crescent Unit, Kactaar, Dark Matter, M9-6-2…'
                : 'Search Genji Helm, Dualcast, Quake, QMC+, Shade, Wizard Bracelet…'
            }
            aria-label="Filter Bestiary or Shops"
            className="cc-input w-full rounded-xl px-3 py-2 text-xs"
          />
          {section === 'bestiary' && (
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter Bestiary by category">
              {BESTIARY_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={category === cat}
                  onClick={() => {
                    setCategory(cat);
                    setPage(1);
                  }}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
                    category === cat
                      ? 'tab-pill-active'
                      : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {cat === 'all' ? `All (${allBestiary.length})` : cat}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {section === 'bestiary' ? (
        <section className="space-y-4">
          {loadingExtended && !extendedBestiary && (
            <p role="status" className="font-mono text-[11px] text-[var(--ink-muted)]">
              Loading full 370-enemy Crisis Core / Reunion Bestiary…
            </p>
          )}
          {visibleBestiary.length === 0 ? (
            <div role="status" className="cc-card rounded-2xl p-6 text-center text-xs text-[var(--ink-secondary)]">
              No enemies match your current search or category filter. Clear the search box or switch back to All.
            </div>
          ) : (
            <>
              <div className="grid gap-3 md:grid-cols-2">
                {visibleBestiary.map((entry) => {
                  const nameText =
                    spoilerSafe && entry.spoilerAlias
                      ? `[[SPOILER:${entry.spoilerAlias}|${entry.name}]]`
                      : entry.name;
                  return (
                    <article key={entry.id} id={entry.id} className="cc-card rounded-2xl p-4 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                          <SpoilerText text={nameText} spoilerSafe={spoilerSafe} />
                        </h2>
                        <span className="cc-badge-mako rounded px-2 py-0.5 font-mono text-[10px] font-bold">
                          {entry.category}
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-[11px] text-[var(--accent-buster)]">
                        HP: {entry.hpNormal}
                        {entry.hpHard ? ` · Hard: ${entry.hpHard}` : ''} ·{' '}
                        <SpoilerText text={entry.location} spoilerSafe={spoilerSafe} />
                      </p>
                      <p className="mt-1.5 text-[var(--ink-secondary)]">
                        <strong className="text-[var(--ink-primary)]">Weaknesses:</strong>{' '}
                        {entry.weaknesses}
                      </p>
                      <p className="mt-1 text-[var(--ink-secondary)]">
                        <strong className="text-[var(--ink-primary)]">Steal / Drop:</strong>{' '}
                        <SpoilerText text={entry.stealAndDrop} spoilerSafe={spoilerSafe} />
                      </p>
                      <p className="mt-1 text-[var(--ink-primary)]">
                        <SpoilerText text={entry.tactics} spoilerSafe={spoilerSafe} />
                      </p>
                      {entry.editionNote && (
                        <p className="mt-1 font-mono text-[10px] text-[var(--accent-mako)]">
                          <SpoilerText text={entry.editionNote} spoilerSafe={spoilerSafe} />
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>

              {totalPages > 1 && (
                <nav
                  aria-label="Bestiary pagination"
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
                    Page {safePage} of {totalPages} ({filteredBestiary.length} enemies)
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
      ) : filteredShops.length === 0 ? (
        <div role="status" className="cc-card rounded-2xl p-6 text-center text-xs text-[var(--ink-secondary)]">
          No shops match your current search.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredShops.map((shop) => (
            <article key={shop.id} id={shop.id} className="cc-card rounded-2xl p-4 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                  #{shop.number}. {isPsp && shop.pspAltName ? shop.pspAltName : shop.name}
                </h2>
                {shop.missable ? (
                  <span className="cc-badge-danger rounded px-2 py-0.5 font-mono text-[9.5px] font-bold">
                    MISSABLE
                  </span>
                ) : (
                  <span className="cc-badge-lifestream rounded px-2 py-0.5 font-mono text-[9.5px] font-bold">
                    MISSION / STORY
                  </span>
                )}
              </div>
              <p className="mt-1 text-[11px] font-semibold text-[var(--accent-mako)]">
                Unlock: {shop.unlockCondition}
              </p>
              <ul className="mt-2.5 space-y-1">
                {shop.keyStock.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-start justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-2.5 py-1.5"
                  >
                    <div>
                      <span className="font-semibold text-[var(--ink-primary)]">{item.name}</span>
                      {item.note && (
                        <p className="text-[10.5px] text-[var(--ink-secondary)]">{item.note}</p>
                      )}
                    </div>
                    <span className="shrink-0 font-mono text-[11px] font-bold text-[var(--accent-buster)]">
                      {item.price}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

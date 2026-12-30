import { useEffect, useMemo, useState } from 'react';
import { BESTIARY_ENTRIES, SHOPS_CATALOG } from '../../data/encyclopediaData';
import { resolveSpoilerString } from '../../lib/spoilerText';
import type { EditionMode } from '../../types/guide';
import { SpoilerText } from '../ui/SpoilerText';

interface CodexViewProps {
  editionMode: EditionMode;
  spoilerSafe: boolean;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

type CodexTab = 'bestiary' | 'shops';

export function CodexView({
  editionMode,
  spoilerSafe,
  focusRequest,
  onClearFocus,
}: CodexViewProps) {
  const [section, setSection] = useState<CodexTab>('bestiary');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('all');
  const isPsp = editionMode === 'psp-2007';

  useEffect(() => {
    if (!focusRequest) return;
    const targetId = focusRequest.id;
    if (SHOPS_CATALOG.some((s) => s.id === targetId)) {
      setSection('shops');
      setQuery('');
    } else if (BESTIARY_ENTRIES.some((b) => b.id === targetId)) {
      setSection('bestiary');
      setCategory('all');
      setQuery('');
    }
    const timer = window.setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, onClearFocus]);

  const filteredBestiary = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BESTIARY_ENTRIES.filter((entry) => {
      if (category !== 'all' && entry.category !== category) return false;
      if (!q) return true;
      const visibleName =
        spoilerSafe && entry.spoilerAlias ? entry.spoilerAlias : entry.name;
      const visibleTactics = resolveSpoilerString(entry.tactics, spoilerSafe);
      return (
        visibleName.toLowerCase().includes(q) ||
        entry.location.toLowerCase().includes(q) ||
        entry.stealAndDrop.toLowerCase().includes(q) ||
        entry.weaknesses.toLowerCase().includes(q) ||
        visibleTactics.toLowerCase().includes(q)
      );
    });
  }, [query, category, spoilerSafe]);

  const filteredShops = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SHOPS_CATALOG;
    return SHOPS_CATALOG.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.unlockCondition.toLowerCase().includes(q) ||
        s.keyStock.some((item) => item.name.toLowerCase().includes(q)),
    );
  }, [query]);

  return (
    <div className="space-y-5">
      <div className="cc-card rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-mako)]">
              On-Demand Reference Encyclopedia
            </p>
            <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              Boss &amp; Rare Bestiary ({BESTIARY_ENTRIES.length}) &amp; All 16 Shops
            </h1>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              aria-pressed={section === 'bestiary'}
              onClick={() => {
                setSection('bestiary');
                setCategory('all');
              }}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold ${
                section === 'bestiary'
                  ? 'tab-pill-active'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
              }`}
            >
              Bestiary ({BESTIARY_ENTRIES.length})
            </button>
            <button
              type="button"
              aria-pressed={section === 'shops'}
              onClick={() => {
                setSection('shops');
                setCategory('all');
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

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              section === 'bestiary'
                ? 'Search Minerva, Magic Pot, Holy Tonberry, Three Stars, Bahamut…'
                : 'Search Genji Helm, Dualcast, Quake, QMC+, Shade, Wizard Bracelet…'
            }
            aria-label="Filter Bestiary or Shops"
            className="cc-input flex-1 rounded-xl px-3 py-2 text-xs"
          />
          {section === 'bestiary' && (
            <div className="flex flex-wrap gap-1.5">
              {['all', 'Story Boss', 'Rare Mission Enemy', 'Superboss'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={category === cat}
                  onClick={() => setCategory(cat)}
                  className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold ${
                    category === cat
                      ? 'tab-pill-active'
                      : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {cat === 'all' ? 'All' : cat}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {section === 'bestiary' ? (
        <div className="grid gap-3 md:grid-cols-2">
          {filteredBestiary.map((entry) => {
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
                  {entry.hpHard ? ` · Hard: ${entry.hpHard}` : ''} · {entry.location}
                </p>
                <p className="mt-1.5 text-[var(--ink-secondary)]">
                  <strong className="text-[var(--ink-primary)]">Weaknesses:</strong>{' '}
                  {entry.weaknesses}
                </p>
                <p className="mt-1 text-[var(--ink-secondary)]">
                  <strong className="text-[var(--ink-primary)]">Steal / Drop:</strong>{' '}
                  {entry.stealAndDrop}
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
                    className="cc-divider-row flex items-center justify-between gap-2 pb-1 last:border-none"
                  >
                    <span className="text-[var(--ink-primary)]">
                      {item.name}
                      {item.note ? (
                        <span className="ml-1 text-[var(--ink-muted)]">
                          (<SpoilerText text={item.note} spoilerSafe={spoilerSafe} />)
                        </span>
                      ) : null}
                    </span>
                    <span className="font-mono font-semibold text-[var(--accent-buster)]">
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

import { useEffect, useMemo, useState } from 'react';
import { CHAPTER_META } from '../../data/guideMeta';
import { WALKTHROUGH_STOPS } from '../../data/walkthroughData';
import type { BestiaryEntry, ChapterId, EditionMode, GuideMode } from '../../types/guide';
import { SpoilerText } from '../ui/SpoilerText';

interface WalkthroughViewProps {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  editionMode: EditionMode;
  guideMode: GuideMode;
  spoilerSafe: boolean;
  activeChapterFilter: ChapterId | 'all';
  showOnlyMissables: boolean;
  onSetChapterFilter: (ch: ChapterId | 'all') => void;
  onSetShowOnlyMissables: (val: boolean) => void;
  onVisitStop: (stopId: string) => void;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

const ENEMY_SPOILER_ALIASES: Record<string, string> = {
  'Angeal Penance': 'Ch. 5 Boss',
  Sephiroth: 'Ch. 8 Reactor Boss',
  Hollander: 'Ch. 9 Gongaga Boss',
  'Genesis Avatar': 'Ch. 10 Final Boss (Phase 1)',
  'Genesis (Finale)': 'Ch. 10 Final Boss (Phase 2)',
};

export function WalkthroughView({
  checked,
  onToggle,
  editionMode,
  guideMode,
  spoilerSafe,
  activeChapterFilter,
  showOnlyMissables,
  onSetChapterFilter,
  onSetShowOnlyMissables,
  onVisitStop,
  focusRequest,
  onClearFocus,
}: WalkthroughViewProps) {
  const [expandedEnemies, setExpandedEnemies] = useState<Record<string, boolean>>({});
  const [expandedShops, setExpandedShops] = useState<Record<string, boolean>>({});
  const [bestiaryMap, setBestiaryMap] = useState<Record<string, BestiaryEntry> | null>(null);
  const [loadingBestiary, setLoadingBestiary] = useState(false);
  const isReunion = editionMode === 'reunion-hd';

  const visibleStops = useMemo(() => {
    return WALKTHROUGH_STOPS.filter((stop) => {
      if (activeChapterFilter !== 'all' && stop.chapterId !== activeChapterFilter) return false;
      if (showOnlyMissables) {
        const hasMissable = Boolean(stop.cutoffWarning || stop.pickups.some((p) => p.missable));
        if (!hasMissable) return false;
      }
      if (guideMode === 'story' && stop.storyModeEssential === false) {
        return Boolean(stop.cutoffWarning || stop.pickups.some((p) => p.missable));
      }
      return true;
    });
  }, [activeChapterFilter, showOnlyMissables, guideMode]);

  useEffect(() => {
    if (!focusRequest) return;
    const targetId = focusRequest.id;
    const matchChapter = CHAPTER_META.find((c) => c.id === targetId);
    if (matchChapter) {
      onSetChapterFilter(matchChapter.id);
      onSetShowOnlyMissables(false);
      onClearFocus?.();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const matchStop = WALKTHROUGH_STOPS.find(
      (s) => s.id === targetId || s.pickups.some((p) => p.id === targetId),
    );
    if (matchStop) {
      onSetChapterFilter('all');
      onSetShowOnlyMissables(false);
    }
    const timer = window.setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 80);
    return () => window.clearTimeout(timer);
  }, [focusRequest, onSetChapterFilter, onSetShowOnlyMissables, onClearFocus]);

  const handleToggleEnemy = async (key: string) => {
    setExpandedEnemies((prev) => ({ ...prev, [key]: !prev[key] }));
    if (!bestiaryMap && !loadingBestiary) {
      setLoadingBestiary(true);
      try {
        const mod = await import('../../data/encyclopediaData');
        const map: Record<string, BestiaryEntry> = {};
        for (const entry of mod.BESTIARY_ENTRIES) map[entry.name] = entry;
        setBestiaryMap(map);
      } finally {
        setLoadingBestiary(false);
      }
    }
  };

  return (
    <div className="space-y-5">
      <div className="cc-card rounded-2xl p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-mako)]">
              {isReunion ? 'Prologue and Chapters 1–10' : 'PSP Chapters 1–11'}
            </p>
            <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              Story Walkthrough
            </h1>
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-secondary)]">
            <input
              type="checkbox"
              checked={showOnlyMissables}
              onChange={(e) => onSetShowOnlyMissables(e.target.checked)}
              className="accent-[var(--accent-buster)]"
            />
            <span>Only Show Stops with Missables</span>
          </label>
        </div>

        {!isReunion && (
          <p className="mt-2 text-xs text-[var(--ink-secondary)]">
            The PSP original has no trophies. You can still follow the same side quests and collect
            their in-game rewards.
          </p>
        )}

        <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Filter walkthrough by chapter">
          <button
            type="button"
            onClick={() => onSetChapterFilter('all')}
            aria-pressed={activeChapterFilter === 'all'}
            className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
              activeChapterFilter === 'all'
                ? 'tab-pill-active'
                : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
            }`}
          >
            All Chapters ({WALKTHROUGH_STOPS.length})
          </button>
          {CHAPTER_META.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => onSetChapterFilter(ch.id)}
              aria-pressed={activeChapterFilter === ch.id}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                activeChapterFilter === ch.id
                  ? 'tab-pill-active'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
              }`}
            >
              {editionMode === 'psp-2007' ? ch.pspNumber : ch.shortLabel}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {visibleStops.map((stop) => {
          const isDone = checked[stop.id] === true;
          const displayTitle = spoilerSafe && stop.spoilerTitle ? stop.spoilerTitle : stop.title;
          const edNote = isReunion ? stop.editionDelta?.reunionHd : stop.editionDelta?.psp2007;
          const hpNote = isReunion ? stop.boss?.hpNote : stop.boss?.pspHpNote ?? stop.boss?.hpNote;
          const chapterLabel = isReunion
            ? stop.chapterLabel
            : CHAPTER_META.find((chapter) => chapter.id === stop.chapterId)?.pspNumber;

          return (
            <article
              key={stop.id}
              id={stop.id}
              onClick={() => onVisitStop(stop.id)}
              className={`cc-card rounded-2xl p-5 transition ${isDone ? 'opacity-85' : ''}`}
            >
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id={`chk-${stop.id}`}
                  checked={isDone}
                  onChange={() => onToggle(stop.id)}
                  aria-label={`Mark ${displayTitle} complete`}
                  className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[var(--accent-mako)]"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-[var(--accent-mako)]">
                      Stop {stop.order} · {chapterLabel}
                    </span>
                    <span className="rounded-md bg-[var(--surface-elevated)] px-2 py-0.5 text-[11px] text-[var(--ink-secondary)]">
                      {stop.area}
                    </span>
                  </div>
                  <h2 className="mt-1 font-display text-lg font-bold text-[var(--ink-primary)]">
                    <SpoilerText text={displayTitle} spoilerSafe={spoilerSafe} />
                  </h2>
                </div>
              </div>

              {stop.cutoffWarning && (
                <div className="cc-callout-danger mt-3 rounded-xl px-3.5 py-2.5 text-xs text-[var(--ink-primary)]">
                  <strong className="font-mono uppercase tracking-wider text-[var(--accent-shinra)]">
                    Before you move on:{' '}
                  </strong>
                  <SpoilerText text={stop.cutoffWarning} spoilerSafe={spoilerSafe} />
                </div>
              )}

              {edNote && (
                <div className="cc-callout-mako mt-3 rounded-xl px-3.5 py-2 text-xs text-[var(--ink-secondary)]">
                  <strong className="font-mono uppercase text-[var(--accent-mako)]">
                    {isReunion ? 'Reunion: ' : 'PSP: '}
                  </strong>
                  <SpoilerText text={edNote} spoilerSafe={spoilerSafe} />
                </div>
              )}

              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                <SpoilerText text={stop.summary} spoilerSafe={spoilerSafe} />
              </p>

              <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-[var(--ink-primary)]">
                {stop.steps.map((step, i) => {
                  const text = typeof step === 'string' ? step : isReunion ? step.reunionHd : step.psp2007;
                  return text && (
                    <li key={i} className="leading-relaxed">
                      <SpoilerText text={text} spoilerSafe={spoilerSafe} />
                    </li>
                  );
                })}
              </ol>

              {stop.pickups.length > 0 && (
                <div className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3.5">
                  <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-wider text-[var(--accent-buster)]">
                    Check Off Here ({stop.pickups.filter((p) => checked[p.id]).length}/
                    {stop.pickups.length})
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {stop.pickups.map((pickup) => (
                      <label
                        key={pickup.id}
                        id={pickup.id}
                        className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--surface-card)] p-2.5 text-xs transition hover:border-[var(--accent-mako)]"
                      >
                        <input
                          type="checkbox"
                          checked={checked[pickup.id] === true}
                          onChange={() => onToggle(pickup.id)}
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[var(--accent-mako)]"
                        />
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="font-semibold text-[var(--ink-primary)]">
                              <SpoilerText text={pickup.name} spoilerSafe={spoilerSafe} />
                            </span>
                            {pickup.missable && (
                              <span className="cc-badge-danger rounded px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase">
                                MISSABLE
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-[11px] text-[var(--ink-secondary)]">
                            <SpoilerText text={pickup.location} spoilerSafe={spoilerSafe} />
                          </p>
                          {pickup.editionNote && (
                            <p className="mt-0.5 font-mono text-[10px] text-[var(--accent-mako)]">
                              {pickup.editionNote}
                            </p>
                          )}
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {stop.boss && (
                <div className="cc-callout-lifestream mt-4 rounded-xl p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">
                      ⚔ Boss Guide:{' '}
                      {spoilerSafe && stop.boss.spoilerAlias ? (
                        <SpoilerText
                          text={`[[SPOILER:${stop.boss.spoilerAlias}|${stop.boss.name}]]`}
                          spoilerSafe={spoilerSafe}
                        />
                      ) : (
                        stop.boss.name
                      )}
                    </h3>
                    {hpNote && (
                      <span className="font-mono text-[11px] font-semibold text-[var(--accent-buster)]">
                        <SpoilerText text={hpNote} spoilerSafe={spoilerSafe} />
                      </span>
                    )}
                  </div>
                  <div className="mt-2 space-y-1 text-xs text-[var(--ink-secondary)]">
                    <p>
                      <strong className="text-[var(--ink-primary)]">Weaknesses:</strong>{' '}
                      {stop.boss.weaknesses}
                    </p>
                    {isReunion && stop.boss.abilityGaugeTip && (
                      <p>
                        <strong className="text-[var(--ink-primary)]">Ability Gauge:</strong>{' '}
                        {stop.boss.abilityGaugeTip}
                      </p>
                    )}
                  </div>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-[var(--ink-primary)]">
                    {stop.boss.strategy.map((line, i) => (
                      <li key={i}>
                        <SpoilerText text={line} spoilerSafe={spoilerSafe} />
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 font-mono text-[11px] text-[var(--accent-lifestream)]">
                    Reward: <SpoilerText text={stop.boss.rewards} spoilerSafe={spoilerSafe} />
                  </p>
                </div>
              )}

              {stop.inlineEnemies.length > 0 && (
                <div className="mt-4">
                  <p className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                    Enemies in This Area
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {stop.inlineEnemies.map((enemyName) => {
                      const eKey = `${stop.id}::${enemyName}`;
                      const open = Boolean(expandedEnemies[eKey]);
                      const label =
                        spoilerSafe && ENEMY_SPOILER_ALIASES[enemyName]
                          ? ENEMY_SPOILER_ALIASES[enemyName]
                          : enemyName;
                      return (
                        <button
                          key={eKey}
                          type="button"
                          onClick={() => void handleToggleEnemy(eKey)}
                          aria-expanded={open}
                          className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                            open
                              ? 'cc-card-active-mako text-[var(--ink-primary)]'
                              : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)]'
                          }`}
                        >
                          {label} {open ? '▴' : '▾'}
                        </button>
                      );
                    })}
                  </div>

                  {stop.inlineEnemies
                    .filter((enemyName) => expandedEnemies[`${stop.id}::${enemyName}`])
                    .map((enemyName) => {
                      const entry = bestiaryMap?.[enemyName];
                      const fallbackAlias =
                        spoilerSafe && ENEMY_SPOILER_ALIASES[enemyName]
                          ? ENEMY_SPOILER_ALIASES[enemyName]
                          : enemyName;
                      const safeName =
                        entry && spoilerSafe && entry.spoilerAlias
                          ? `[[SPOILER:${entry.spoilerAlias}|${entry.name}]]`
                          : entry?.name ?? fallbackAlias;
                      return (
                        <div
                          key={`card-${stop.id}-${enemyName}`}
                          className="mt-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-3 text-xs"
                        >
                          {!entry ? (
                            <p className="text-[var(--ink-muted)]">
                              {loadingBestiary ? 'Loading enemy details…' : 'Enemy details are unavailable.'}
                            </p>
                          ) : (
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="font-bold text-[var(--ink-primary)]">
                                  <SpoilerText text={safeName} spoilerSafe={spoilerSafe} />
                                </span>
                                <span className="font-mono text-[10px] text-[var(--accent-buster)]">
                                  HP: {entry.hpNormal}
                                  {entry.hpHard ? ` (Hard: ${entry.hpHard})` : ''}
                                </span>
                              </div>
                              <p className="text-[var(--ink-secondary)]">
                                <strong className="text-[var(--ink-primary)]">Weaknesses:</strong>{' '}
                                {entry.weaknesses} ·{' '}
                                <strong className="text-[var(--ink-primary)]">Steal/Drop:</strong>{' '}
                                {entry.stealAndDrop}
                              </p>
                              <p className="text-[var(--ink-primary)]">
                                <SpoilerText text={entry.tactics} spoilerSafe={spoilerSafe} />
                              </p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                </div>
              )}

              {stop.inlineShops && stop.inlineShops.length > 0 && (
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedShops((prev) => ({ ...prev, [stop.id]: !prev[stop.id] }))
                    }
                    aria-expanded={Boolean(expandedShops[stop.id])}
                    className="btn-secondary rounded-lg px-3 py-1.5 text-xs font-semibold"
                  >
                    {expandedShops[stop.id] ? 'Hide' : 'Show'} Shops Unlocked Here (
                    {stop.inlineShops.length})
                  </button>
                  {expandedShops[stop.id] && (
                    <div className="mt-2 grid gap-3 md:grid-cols-2">
                      {stop.inlineShops.map((shop) => (
                        <div
                          key={shop.shopName}
                          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3 text-xs"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-bold text-[var(--ink-primary)]">{shop.shopName}</p>
                            {shop.missable && (
                              <span className="cc-badge-danger rounded px-1.5 py-0.5 font-mono text-[9px] font-bold">
                                MISSABLE
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-[var(--ink-muted)]">{shop.unlockNote}</p>
                          <ul className="mt-2 space-y-1">
                            {shop.items.map((item) => (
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
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}

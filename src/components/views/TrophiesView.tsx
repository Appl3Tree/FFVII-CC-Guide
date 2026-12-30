import { useEffect, useMemo, useState } from 'react';
import { TROPHIES } from '../../data/trophiesData';
import type { TrophyEntry } from '../../types/guide';
import { SpoilerText } from '../ui/SpoilerText';

interface TrophiesViewProps {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  spoilerSafe: boolean;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

const GRADES: ('All' | TrophyEntry['grade'])[] = ['All', 'Platinum', 'Gold', 'Silver', 'Bronze'];

export function TrophiesView({
  checked,
  onToggle,
  spoilerSafe,
  focusRequest,
  onClearFocus,
}: TrophiesViewProps) {
  const [grade, setGrade] = useState<'All' | TrophyEntry['grade']>('All');
  const [onlyMissable, setOnlyMissable] = useState(false);

  useEffect(() => {
    if (!focusRequest) return;
    const targetId = focusRequest.id;
    setGrade('All');
    setOnlyMissable(false);
    const timer = window.setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, onClearFocus]);

  const filtered = useMemo(() => {
    return TROPHIES.filter((t) => {
      if (grade !== 'All' && t.grade !== grade) return false;
      if (onlyMissable && !t.missable) return false;
      return true;
    });
  }, [grade, onlyMissable]);

  const unlocked = TROPHIES.filter((t) => checked[t.id]).length;
  const unlockedGs = TROPHIES.reduce((sum, t) => sum + (checked[t.id] ? t.gamerscore : 0), 0);

  return (
    <div className="space-y-5">
      <div className="cc-card rounded-2xl p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-mako)]">
              PS4 / PS5 Platinum · Steam 51 Achievements · Xbox 1,000G
            </p>
            <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              All 51 Trophies &amp; Achievements ({unlocked}/51 · {unlockedGs}/1,000G)
            </h1>
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-secondary)]">
            <input
              type="checkbox"
              checked={onlyMissable}
              onChange={(e) => setOnlyMissable(e.target.checked)}
              className="accent-[var(--accent-shinra)]"
            />
            <span>Missable Only</span>
          </label>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {GRADES.map((g) => (
            <button
              key={g}
              type="button"
              aria-pressed={grade === g}
              onClick={() => setGrade(g)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                grade === g
                  ? 'tab-pill-active'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {filtered.map((t) => (
          <label key={t.id} id={t.id} className="cc-card flex cursor-pointer items-start gap-3 rounded-2xl p-4 text-xs">
            <input
              type="checkbox"
              checked={checked[t.id] === true}
              onChange={() => onToggle(t.id)}
              className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent-mako)]"
            />
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-display text-sm font-bold text-[var(--ink-primary)]">
                  #{t.number}. {t.name}
                </span>
                <div className="flex items-center gap-1.5">
                  {t.missable && (
                    <span className="cc-badge-danger rounded px-1.5 py-0.5 font-mono text-[9px] font-bold">
                      MISSABLE
                    </span>
                  )}
                  <span className="cc-badge-buster rounded px-2 py-0.5 font-mono text-[10px]">
                    {t.grade} · {t.gamerscore}G
                  </span>
                </div>
              </div>
              <p className="text-[var(--ink-primary)]">{t.description}</p>
              <p className="font-mono text-[10.5px] text-[var(--accent-mako)]">Cutoff: {t.cutoff}</p>
              <p className="text-[11px] text-[var(--ink-secondary)]">
                <SpoilerText text={t.tip} spoilerSafe={spoilerSafe} />
              </p>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
}

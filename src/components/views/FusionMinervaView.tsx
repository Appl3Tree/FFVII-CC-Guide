import { useEffect } from 'react';
import {
  FUSION_RECIPES,
  MINERVA_GUIDE,
  STAT_TRANSFER_ITEMS,
} from '../../data/fusionDmwData';
import type { EditionMode } from '../../types/guide';
import { SpoilerText } from '../ui/SpoilerText';

interface FusionMinervaViewProps {
  editionMode: EditionMode;
  spoilerSafe: boolean;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

export function FusionMinervaView({
  editionMode,
  spoilerSafe,
  focusRequest,
  onClearFocus,
}: FusionMinervaViewProps) {
  const isReunion = editionMode === 'reunion-hd';

  useEffect(() => {
    if (!focusRequest) return;
    const targetId = focusRequest.id;
    const timer = window.setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, onClearFocus]);

  return (
    <div className="space-y-5">
      <div className="cc-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-mako)]">
          Materia and Gear for the Hardest Fights
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          Materia Fusion and Minerva
        </h1>
        <p className="mt-1 text-xs text-[var(--ink-secondary)]">
          Choose the materia you want to keep, then add <strong>Libra</strong> and items that raise
          its stat bonus. A single materia can reach <strong>+999% HP</strong> or{' '}
          <strong>+100 VIT, SPR, ATK, or MAG</strong>; check the preview before confirming. Press
          left on the directional pad to add items ten at a time.
        </p>
      </div>

      {/* Materia Fusion Recipes */}
      <section className="cc-card rounded-2xl p-5">
        <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
          Materia Fusion Recipes ({FUSION_RECIPES.length})
        </h2>
        <div className="mt-3 grid gap-3 md:grid-cols-2">
          {FUSION_RECIPES.map((r) => (
            <article
              key={r.id}
              id={r.id}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3.5 text-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">
                  {r.targetMateria}
                </h3>
                <span className="cc-badge-mako rounded px-2 py-0.5 font-mono text-[10px]">
                  {r.role}
                </span>
              </div>
              <p className="mt-1 font-mono text-[11px] font-semibold text-[var(--accent-buster)]">
                Recipe: {r.recipe}
              </p>
              <p className="mt-1 text-[var(--ink-secondary)]">
                <strong>Where Else to Get It:</strong> {r.altSource}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Stat Maxing Workshop */}
      <section className="cc-card rounded-2xl p-5">
        <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
          +999% HP &amp; +100 Stat Transfer Items
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {STAT_TRANSFER_ITEMS.map((st) => (
            <div
              key={st.id}
              id={st.id}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3.5 text-xs"
            >
              <p className="font-mono text-xs font-bold text-[var(--accent-lifestream)]">
                {st.stat}
              </p>
              <p className="mt-1 font-bold text-[var(--ink-primary)]">{st.fusionItem}</p>
              <p className="mt-1 text-[var(--ink-secondary)]">
                <strong>Where to Get It:</strong> {st.bestFarm}
              </p>
              <p className="mt-1 text-[11px] text-[var(--accent-mako)]">
                <strong>Fusion Tip:</strong> {st.shortcutMateria}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Minerva Superboss Guide */}
      <section id="minerva-guide" className="cc-card rounded-2xl p-5 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-shinra)]">
              M9-6-6: The Reigning Deity · Superboss
            </p>
            <h2 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              Minerva — {isReunion ? 'Reunion HD' : 'PSP 2007'} Strategy
            </h2>
          </div>
          <span className="cc-badge-danger rounded-lg px-3 py-1 font-mono text-xs font-bold">
            Normal: {MINERVA_GUIDE.hpNormal} · Hard:{' '}
            {isReunion ? MINERVA_GUIDE.hpHardReunion : MINERVA_GUIDE.hpHardPsp}
          </span>
        </div>

        <div className="cc-callout-buster mt-3 rounded-xl p-3.5 text-[var(--ink-primary)]">
          <strong>Steal &amp; Spoils:</strong> {MINERVA_GUIDE.stealNote}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {MINERVA_GUIDE.versionDeltas.map((delta) => (
            <div
              key={delta.topic}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3"
            >
              <p className="font-mono text-[11px] font-bold text-[var(--accent-mako)]">
                {delta.topic}
              </p>
              <p className="mt-1 text-[var(--ink-primary)]">
                {isReunion ? delta.reunionHd : delta.psp2007}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4">
            <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">
              Recommended Accessories &amp; Target Stats
            </h3>
            <ul className="mt-2 space-y-1.5 text-[var(--ink-secondary)]">
              {MINERVA_GUIDE.recommendedAccessories.map((acc) => (
                <li key={acc.name}>
                  <strong className="text-[var(--ink-primary)]">{acc.name}:</strong> {acc.role}
                </li>
              ))}
            </ul>
            <p className="mt-3 font-mono text-[10.5px] font-bold uppercase text-[var(--accent-lifestream)]">
              Target Stat Caps
            </p>
            <ul className="mt-1 list-disc space-y-1 pl-4 text-[var(--ink-primary)]">
              {MINERVA_GUIDE.targetStats.map((stat, i) => (
                <li key={i}>{stat}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4">
            <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">
              Combat Survival Checklist
            </h3>
            <ul className="mt-2 list-disc space-y-1.5 pl-4 text-[var(--ink-primary)]">
              {MINERVA_GUIDE.combatChecklist.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {MINERVA_GUIDE.loadouts.map((loadout) => (
            <div
              key={loadout.name}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4"
            >
              <h3 className="font-display text-sm font-bold text-[var(--ink-primary)]">
                {loadout.name}
              </h3>
              <p className="mt-1 text-[var(--ink-secondary)]">{loadout.summary}</p>
              <ul className="mt-2 list-disc space-y-1 pl-4 font-mono text-[11px] text-[var(--ink-primary)]">
                {loadout.materia.map((mat, i) => (
                  <li key={i}>{mat}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="cc-callout-lifestream mt-4 rounded-xl p-3.5 text-[var(--ink-primary)]">
          <strong>SOLDIER of Legend (Hard Mode Gold Trophy):</strong>{' '}
          <SpoilerText text={MINERVA_GUIDE.hardModeTrophyNote} spoilerSafe={spoilerSafe} />
        </div>
      </section>
    </div>
  );
}

import { useEffect, useState } from 'react';
import {
  BUSTER_SWORD_MILESTONES,
  DMW_IMAGES,
  GENJI_PIECES,
} from '../../data/fusionDmwData';
import type { EditionMode } from '../../types/guide';
import { DmwGenjiProgressionSchematic } from '../svg/DmwGenjiProgressionSchematic';

interface DmwGenjiViewProps {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  editionMode: EditionMode;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

type DmwSubTab = 'dmw' | 'genji' | 'buster';

export function DmwGenjiView({
  checked,
  onToggle,
  editionMode,
  focusRequest,
  onClearFocus,
}: DmwGenjiViewProps) {
  const [subTab, setSubTab] = useState<DmwSubTab>('dmw');
  const isReunion = editionMode === 'reunion-hd';

  useEffect(() => {
    if (!focusRequest) return;
    const targetId = focusRequest.id;
    if (GENJI_PIECES.some((g) => g.id === targetId)) setSubTab('genji');
    else if (targetId.startsWith('buster-sword-')) setSubTab('buster');
    else if (DMW_IMAGES.some((d) => d.id === targetId)) setSubTab('dmw');
    const scrollId = !isReunion && targetId.startsWith('buster-sword-') ? 'buster-sword-psp' : targetId;
    const timer = window.setTimeout(() => {
      document.getElementById(scrollId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, isReunion, onClearFocus]);

  return (
    <div className="space-y-5">
      <div className="cc-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-mako)]">
          Limits, Summons, and Gear
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          Digital Mind Wave (DMW) and Genji Equipment
        </h1>
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            { id: 'dmw', label: `18 DMW Images (${DMW_IMAGES.filter((d) => checked[d.id]).length}/18)` },
            { id: 'genji', label: `4 Genji + Heike Soul (${GENJI_PIECES.filter((g) => checked[g.id]).length}/${GENJI_PIECES.length})` },
            { id: 'buster', label: isReunion ? 'Buster Sword Proficiency' : 'Buster Sword (PSP)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={subTab === tab.id}
              onClick={() => setSubTab(tab.id as DmwSubTab)}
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

      <DmwGenjiProgressionSchematic editionMode={editionMode} />

      {subTab === 'dmw' && (
        <div className="space-y-3">
          <div className="cc-callout-mako rounded-xl p-3.5 text-xs text-[var(--ink-primary)]">
            <strong>How to reach 100%:</strong> Use each Summon or Chocobo Mode Limit Break once.
            The six main characters need six different memories each (four worth 10% and two worth
            25%); Genesis needs two memories worth 45% each in Genesis Mode. In Reunion, a skipped
            memory still counts if you finish the battle. Open the DMW menu at 100% to claim{' '}
            <strong>Genji Armor</strong> and <strong>DMW Master</strong>.
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {DMW_IMAGES.map((img) => (
              <label key={img.id} id={img.id} className="cc-card flex cursor-pointer items-start gap-2.5 rounded-2xl p-3.5 text-xs">
                <input
                  type="checkbox"
                  checked={checked[img.id] === true}
                  onChange={() => onToggle(img.id)}
                  className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent-mako)]"
                />
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-display text-sm font-bold text-[var(--ink-primary)]">
                      {img.name}
                    </span>
                    <span className="cc-badge-mako rounded px-1.5 py-0.5 font-mono text-[9.5px]">
                      {img.category}
                    </span>
                    {img.missable && (
                      <span className="cc-badge-danger rounded px-1.5 py-0.5 font-mono text-[9px] font-bold">
                        MISSABLE
                      </span>
                    )}
                  </div>
                  <p className="font-mono text-[11px] text-[var(--accent-buster)]">
                    Limit: {img.limitBreak}
                  </p>
                  <p className="text-[var(--ink-secondary)]">
                    <strong>Unlock:</strong> {img.unlockMethod}
                  </p>
                  <p className="text-[11px] text-[var(--ink-muted)]">{img.hundredPercentRule}</p>
                </div>
              </label>
            ))}
          </div>
        </div>
      )}

      {subTab === 'genji' && (
        <div className="grid gap-4 md:grid-cols-2">
          {GENJI_PIECES.map((piece) => (
            <label key={piece.id} id={piece.id} className="cc-card flex cursor-pointer items-start gap-3 rounded-2xl p-4 text-xs">
              <input
                type="checkbox"
                checked={checked[piece.id] === true}
                onChange={() => onToggle(piece.id)}
                className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent-buster)]"
              />
              <div className="space-y-1.5">
                <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                  {piece.name}
                </h2>
                <p className="font-semibold text-[var(--accent-lifestream)]">{piece.effects}</p>
                <p className="text-[var(--ink-primary)]">
                  <strong>Where to Get It:</strong> {piece.acquisition}
                </p>
                <p className="text-[11px] text-[var(--ink-secondary)]">
                  <strong>Tip:</strong> {piece.proTip}
                </p>
              </div>
            </label>
          ))}
        </div>
      )}

      {subTab === 'buster' && !isReunion && (
        <div id="buster-sword-psp" className="cc-card rounded-2xl p-5 text-xs">
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">Buster Sword on PSP</h2>
          <p className="mt-1 text-[var(--ink-secondary)]">
            The original PSP game does not have Battle Stance or Proficiency. To deal more than
            9,999 damage in one hit, equip Brutal from M7-4-6 or Genji Glove from M9-6-4.
          </p>
        </div>
      )}

      {subTab === 'buster' && isReunion && (
        <div className="cc-card rounded-2xl p-5 text-xs">
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            Buster Sword Battle Stance and Proficiency (Reunion Chapter 6)
          </h2>
          <p className="mt-1 text-[var(--ink-secondary)]">
            Enter Battle Stance for 10 AP with Square + Cross on PlayStation, X + A on Xbox, or Y + B
            on Switch. In each battle, you can gain up to <strong>0.57%</strong>: 0.25% from Strong
            Attack kills, 0.25% from Command Materia kills, and 0.07% from blocking hits in stance.
            Proficiency caps at <strong>100%</strong> (if you appear stuck at 95%, defeat more
            Barrier-bearing enemies in Battle Stance to unlock Buster Sword: Barrier Break for the final +5%).
            Your Proficiency carries over to New Game+.
          </p>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {BUSTER_SWORD_MILESTONES.map((m, idx) => (
              <div
                key={m.threshold}
                id={`buster-sword-${idx}`}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3.5"
              >
                <p className="font-mono text-sm font-bold text-[var(--accent-buster)]">
                  {m.threshold}
                </p>
                <p className="mt-1 font-display text-sm font-bold text-[var(--ink-primary)]">
                  {m.unlock}
                </p>
                <p className="mt-1 text-[var(--ink-secondary)]">{m.note}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

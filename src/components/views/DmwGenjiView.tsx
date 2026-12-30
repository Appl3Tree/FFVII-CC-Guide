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

  useEffect(() => {
    if (!focusRequest) return;
    const targetId = focusRequest.id;
    if (GENJI_PIECES.some((g) => g.id === targetId)) setSubTab('genji');
    else if (targetId.startsWith('buster-sword-')) setSubTab('buster');
    else if (DMW_IMAGES.some((d) => d.id === targetId)) setSubTab('dmw');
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
          Digital Mind Wave 100%, All 4 Genji Pieces &amp; Buster Sword Mastery
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          18 DMW Images, Genji Equipment &amp; Reunion Battle Stance
        </h1>
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            { id: 'dmw', label: `18 DMW Images (${DMW_IMAGES.filter((d) => checked[d.id]).length}/18)` },
            { id: 'genji', label: `4 Genji + Heike Soul (${GENJI_PIECES.filter((g) => checked[g.id]).length}/${GENJI_PIECES.length})` },
            { id: 'buster', label: 'Buster Sword Proficiency (Reunion)' },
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
            <strong>100% DMW Rules:</strong> Summons &amp; Chocobo Mode jump straight to 100% after
            triggering their Limit Break <strong>once</strong>. The 6 main characters need 6 unique
            memories (4× 10% + 2× 25%); Genesis needs 2 memories (2× 45% in Genesis Mode). Skipped
            memories still count if you finish the battle. Open the <strong>DMW menu</strong> at
            100% to claim <strong>Genji Armor</strong> + <strong>DMW Master</strong>!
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
                  <strong>Acquisition:</strong> {piece.acquisition}
                </p>
                <p className="text-[11px] text-[var(--ink-secondary)]">
                  <strong>Pro Tip:</strong> {piece.proTip}
                </p>
              </div>
            </label>
          ))}
        </div>
      )}

      {subTab === 'buster' && (
        <div className="cc-card rounded-2xl p-5 text-xs">
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            Buster Sword Battle Stance &amp; Proficiency (Reunion Exclusive · Unlocks Ch. 6)
          </h2>
          <p className="mt-1 text-[var(--ink-secondary)]">
            Enter Battle Stance for 10 AP (<code>□+×</code> / <code>X+A</code> / <code>Y+B</code>).
            Max gain is <strong>+0.57% per battle</strong> (+0.25% Strong Attack KO, +0.25% Command
            Materia KO, +0.07% per guard hit). Caps at <strong>95%</strong> and carries over into
            NG+.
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

import { useEffect, useState } from 'react';
import {
  MILESTONE_MISSIONS,
  MISSABLE_MISSION_UNLOCKS,
  MISSION_CATEGORIES,
} from '../../data/missionsData';
import { MissionsUnlockTreeSchematic } from '../svg/MissionsUnlockTreeSchematic';

interface MissionsViewProps {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

type MissionSubTab = 'missable' | 'categories' | 'milestones';

export function MissionsView({
  checked,
  onToggle,
  focusRequest,
  onClearFocus,
}: MissionsViewProps) {
  const [subTab, setSubTab] = useState<MissionSubTab>('missable');

  useEffect(() => {
    if (!focusRequest) return;
    const targetId = focusRequest.id;
    if (MISSION_CATEGORIES.some((c) => c.id === targetId)) setSubTab('categories');
    else if (MILESTONE_MISSIONS.some((m) => m.id === targetId)) setSubTab('milestones');
    else if (MISSABLE_MISSION_UNLOCKS.some((u) => u.id === targetId)) setSubTab('missable');

    const timer = window.setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, onClearFocus]);

  const missableSecured = MISSABLE_MISSION_UNLOCKS.filter((m) => checked[m.id]).length;
  const catDone = MISSION_CATEGORIES.filter((c) => checked[c.id]).length;

  return (
    <div className="space-y-5">
      <div className="cc-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-mako)]">
          300 Missions (M1–M10) → Heike Soul &amp; Mission Completionist
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          Missable Midgar Unlocks, 10 Categories &amp; Key Milestones
        </h1>
        <p className="mt-1 text-xs text-[var(--ink-secondary)]">
          Accept all <strong>16 Midgar NPC Mission Unlocks</strong> before leaving Midgar at the end
          of <strong>Chapter 7</strong>. Remember: NG+ resets Mission % to 0%, and at 100% you must{' '}
          <strong>reopen the Missions menu</strong> to claim <strong>Heike Soul</strong>!
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            { id: 'missable', label: `16 Missable Midgar Unlocks (${missableSecured}/${MISSABLE_MISSION_UNLOCKS.length})` },
            { id: 'categories', label: `M1–M10 Categories (${catDone}/10)` },
            { id: 'milestones', label: `Key Milestone Missions (${MILESTONE_MISSIONS.length})` },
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

      <MissionsUnlockTreeSchematic />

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
                  <strong>NPC ({m.firstAvailable}):</strong> {m.npcAndLocation}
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
    </div>
  );
}

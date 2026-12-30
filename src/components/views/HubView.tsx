import { CHAPTER_META, EDITION_META } from '../../data/guideMeta';
import { WALKTHROUGH_STOPS } from '../../data/walkthroughData';
import type { PonrGateStatus, ProgressSnapshot } from '../../lib/progressAndGate';
import type { ChapterId, EditionMode, GuideMode, NavTabId } from '../../types/guide';
import { MidgarPonrTimelineSchematic } from '../svg/MidgarPonrTimelineSchematic';
import { SpoilerText } from '../ui/SpoilerText';

interface HubViewProps {
  progress: ProgressSnapshot;
  gates: PonrGateStatus[];
  editionMode: EditionMode;
  guideMode: GuideMode;
  spoilerSafe: boolean;
  lastVisitedStopId?: string;
  onSetEdition: (edition: EditionMode) => void;
  onSetGuideMode: (mode: GuideMode) => void;
  onNavigate: (tab: NavTabId, targetId?: string) => void;
  onJumpToChapter: (ch: ChapterId) => void;
}

export function HubView({
  progress,
  gates,
  editionMode,
  guideMode,
  spoilerSafe,
  lastVisitedStopId,
  onSetEdition,
  onSetGuideMode,
  onNavigate,
  onJumpToChapter,
}: HubViewProps) {
  const ed = EDITION_META[editionMode];
  const matchedStop = lastVisitedStopId
    ? WALKTHROUGH_STOPS.find((s) => s.id === lastVisitedStopId)
    : undefined;
  const resumeStop = matchedStop ?? WALKTHROUGH_STOPS[0];
  const satisfiedGates = gates.filter((g) => g.satisfied).length;

  return (
    <div className="space-y-6">
      <section className="cc-hero relative overflow-hidden rounded-3xl p-6 md:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="cc-badge-mako rounded-full px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider">
                SOLDIER 1st Class 100% Companion
              </span>
              <span className="cc-badge-lifestream rounded-full px-3 py-1 font-mono text-[11px] font-semibold">
                {ed.shortLabel} · 300 Missions · 51 Trophies
              </span>
            </div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--ink-primary)] sm:text-3xl md:text-4xl">
              Crisis Core –Final Fantasy VII– Reunion
            </h1>
            <p className="text-sm leading-relaxed text-[var(--ink-secondary)] md:text-base">
              Single-playthrough Platinum &amp; 100% roadmap across{' '}
              <strong>Prologue + Chapters 1–10</strong> with inline boss Ability Gauge strategies,
              all <strong>5 Fan Clubs</strong>, <strong>6 Wutai Spies</strong>,{' '}
              <strong>7 Wonders of Nibelheim</strong>, <strong>3 Flower Wagons</strong>,{' '}
              <strong>300 Missions</strong>, <strong>18 DMW Images</strong>,{' '}
              <strong>4 Genji Pieces</strong>, <strong>Materia Fusion</strong>, and{' '}
              <strong>Minerva</strong>.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('walkthrough', resumeStop.id)}
                className="btn-primary rounded-xl px-4 py-2.5 text-sm font-semibold"
              >
                {matchedStop ? `Resume: ${matchedStop.chapterLabel}` : 'Start Prologue'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('missables')}
                className="btn-secondary rounded-xl px-4 py-2.5 text-sm font-semibold"
              >
                Missables &amp; Clubs ({progress.missablesRemaining} left)
              </button>
              <button
                type="button"
                onClick={() => onNavigate('missions')}
                className="btn-secondary rounded-xl px-4 py-2.5 text-sm font-semibold"
              >
                300 Missions
              </button>
            </div>
          </div>

          <div className="cc-card w-full shrink-0 rounded-2xl p-5 lg:w-72">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
                Overall 100% Progress
              </span>
              <span className="font-mono text-2xl font-bold text-[var(--accent-mako)]">
                {progress.percent}%
              </span>
            </div>
            <progress
              value={progress.percent}
              max={100}
              aria-label={`Overall 100% completion progress: ${progress.percent}%`}
              className="cc-progress mt-2 h-2.5 w-full"
            />
            <p className="mt-2 font-mono text-xs text-[var(--ink-secondary)]">
              {progress.completed} / {progress.total} tracked milestones
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[var(--border-subtle)] pt-3 text-xs">
              <div>
                <p className="text-[var(--ink-muted)]">Missables</p>
                <p className="font-mono font-bold text-[var(--accent-buster)]">
                  {progress.missablesCompleted}/{progress.missablesTotal}
                </p>
              </div>
              <div>
                <p className="text-[var(--ink-muted)]">PONR Gates</p>
                <p className="font-mono font-bold text-[var(--accent-lifestream)]">
                  {satisfiedGates}/{gates.length}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Edition Lens & Playstyle */}
      <section className="grid gap-4 lg:grid-cols-3">
        <div className="cc-card rounded-2xl p-5 lg:col-span-2">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-mako)]">
            Active Edition Lens
          </p>
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            Reunion HD (2022) vs. Original PSP (2007)
          </h2>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {(['reunion-hd', 'psp-2007'] as EditionMode[]).map((mode) => {
              const info = EDITION_META[mode];
              const active = editionMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => onSetEdition(mode)}
                  aria-pressed={active}
                  className={`rounded-xl p-3.5 text-left transition ${
                    active
                      ? 'cc-card-active-mako'
                      : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <p className="text-sm font-bold text-[var(--ink-primary)]">{info.label}</p>
                  <p className="mt-0.5 text-[11px] text-[var(--ink-secondary)]">{info.platforms}</p>
                  <p className="mt-1.5 font-mono text-[10px] text-[var(--accent-mako)]">
                    {info.chapterLabeling}
                  </p>
                </button>
              );
            })}
          </div>
          <div className="mt-3 grid gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3 text-xs text-[var(--ink-secondary)] sm:grid-cols-2">
            <div>
              <strong className="text-[var(--ink-primary)]">Buster Sword:</strong> {ed.busterSword}
            </div>
            <div>
              <strong className="text-[var(--ink-primary)]">Minerva HP:</strong> {ed.minervaHardHp}
            </div>
          </div>
        </div>

        <div className="cc-card rounded-2xl p-5">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-buster)]">
            Guide Focus &amp; PONR Readiness
          </p>
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            Playstyle Mode
          </h2>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {(['completionist', 'story'] as GuideMode[]).map((gm) => (
              <button
                key={gm}
                type="button"
                onClick={() => onSetGuideMode(gm)}
                aria-pressed={guideMode === gm}
                className={`rounded-xl px-3 py-2 text-left text-xs font-semibold transition ${
                  guideMode === gm
                    ? 'cc-card-active-buster text-[var(--ink-primary)]'
                    : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
                }`}
              >
                {gm === 'completionist' ? '100% Platinum' : 'Story + Zero Missables'}
              </button>
            ))}
          </div>
          <div className="mt-4 space-y-1.5 border-t border-[var(--border-subtle)] pt-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--ink-muted)]">
              Midgar Ch. 7 &amp; Endgame Gates
            </p>
            {gates.map((gate) => (
              <div key={gate.id} className="flex items-center justify-between gap-2 text-xs">
                <span className="truncate text-[var(--ink-secondary)]">
                  <SpoilerText text={gate.label} spoilerSafe={spoilerSafe} />
                </span>
                <span
                  className={`shrink-0 font-mono text-[10px] font-bold ${
                    gate.satisfied ? 'text-[var(--accent-lifestream)]' : 'text-[var(--accent-buster)]'
                  }`}
                >
                  {gate.satisfied ? 'SECURED' : 'PENDING'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Prologue + Ch. 1–10 Grid */}
      <section className="cc-card rounded-2xl p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-mako)]">
              Chapter-by-Chapter Telemetry
            </p>
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              Story Arcs ({ed.chapterLabeling})
            </h2>
          </div>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            Click any Chapter to open its walkthrough
          </span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {CHAPTER_META.map((ch) => {
            const stat = progress.byChapter[ch.id];
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => onJumpToChapter(ch.id)}
                className="group rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3 text-left transition hover:border-[var(--accent-mako)]"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono text-[11px] font-bold text-[var(--accent-mako)]">
                    {editionMode === 'psp-2007' ? ch.pspNumber : ch.shortLabel}
                  </span>
                  <span className="font-mono text-[11px] font-bold text-[var(--ink-primary)]">
                    {stat.percent}%
                  </span>
                </div>
                <p className="mt-1 truncate font-display text-sm font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-mako)]">
                  {ch.location}
                </p>
                {ch.ponrFlag && (
                  <p className="mt-0.5 font-mono text-[9.5px] font-bold text-[var(--accent-shinra)]">
                    {ch.ponrFlag}
                  </p>
                )}
                <progress
                  value={stat.percent}
                  max={100}
                  aria-label={`${ch.label} progress: ${stat.percent}%`}
                  className="cc-progress cc-progress-sm mt-2 h-1.5 w-full"
                />
                <p className="mt-1 font-mono text-[10px] text-[var(--ink-muted)]">
                  {stat.completed}/{stat.total} milestones
                </p>
              </button>
            );
          })}
        </div>
      </section>

      <MidgarPonrTimelineSchematic
        editionMode={editionMode}
        spoilerSafe={spoilerSafe}
        onSelectChapter={onJumpToChapter}
      />
    </div>
  );
}

import { useEffect, useState } from 'react';
import {
  FAN_CLUBS,
  FLOWER_WAGON_PARTS,
  MISSABLE_CUTOFFS,
  MISSABLE_MAIL_SENDERS,
  SEVEN_WONDERS,
  WUTAI_SPIES,
} from '../../data/missablesData';
import { SpoilerText } from '../ui/SpoilerText';

interface MissablesViewProps {
  checked: Record<string, boolean>;
  onToggle: (id: string) => void;
  spoilerSafe: boolean;
  focusRequest?: { id: string; seq: number } | null;
  onClearFocus?: () => void;
}

type SubSection = 'cutoffs' | 'fan-clubs' | 'spies' | 'wonders' | 'wagons' | 'mail';

export function MissablesView({
  checked,
  onToggle,
  spoilerSafe,
  focusRequest,
  onClearFocus,
}: MissablesViewProps) {
  const [section, setSection] = useState<SubSection>('cutoffs');

  useEffect(() => {
    if (!focusRequest) return;
    const targetId = focusRequest.id;
    if (FAN_CLUBS.some((f) => f.id === targetId)) setSection('fan-clubs');
    else if (WUTAI_SPIES.some((s) => s.id === targetId)) setSection('spies');
    else if (SEVEN_WONDERS.some((w) => w.id === targetId)) setSection('wonders');
    else if (FLOWER_WAGON_PARTS.some((p) => p.id === targetId)) setSection('wagons');
    else if (MISSABLE_MAIL_SENDERS.some((m) => m.id === targetId)) setSection('mail');
    else if (MISSABLE_CUTOFFS.some((c) => c.id === targetId)) setSection('cutoffs');

    const timer = window.setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onClearFocus?.();
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusRequest, onClearFocus]);

  return (
    <div className="space-y-5">
      <div className="cc-card rounded-2xl p-5">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-shinra)]">
          One-Playthrough Checklist
        </p>
        <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
          Missable Quests and Rewards
        </h1>
        <p className="mt-1 text-xs text-[var(--ink-secondary)]">
          Chapter numbers are for Reunion unless marked PSP. On PSP, add one to the Reunion number.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {[
            { id: 'cutoffs', label: `Major Cutoffs (${MISSABLE_CUTOFFS.filter((c) => checked[c.id]).length}/${MISSABLE_CUTOFFS.length})` },
            { id: 'fan-clubs', label: `5 Fan Clubs (${FAN_CLUBS.filter((f) => checked[f.id]).length}/5)` },
            { id: 'spies', label: `6 Wutai Spies (${WUTAI_SPIES.filter((s) => checked[s.id]).length}/6)` },
            { id: 'wonders', label: `7 Wonders (${SEVEN_WONDERS.filter((w) => checked[w.id]).length}/7)` },
            { id: 'wagons', label: `3 Flower Wagons (${FLOWER_WAGON_PARTS.filter((p) => checked[p.id]).length}/12)` },
            { id: 'mail', label: `Missable Mail (${MISSABLE_MAIL_SENDERS.filter((m) => checked[m.id]).length}/${MISSABLE_MAIL_SENDERS.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={section === tab.id}
              onClick={() => setSection(tab.id as SubSection)}
              className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                section === tab.id
                  ? 'tab-pill-active'
                  : 'border border-[var(--border-subtle)] bg-[var(--surface-elevated)] text-[var(--ink-secondary)]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {section === 'cutoffs' && (
        <div className="grid gap-4 md:grid-cols-2">
          {MISSABLE_CUTOFFS.map((m) => (
            <article key={m.id} id={m.id} className="cc-card rounded-2xl p-4 text-xs">
              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={checked[m.id] === true}
                  onChange={() => onToggle(m.id)}
                  aria-label={`Mark ${m.title} secured`}
                  className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[var(--accent-mako)]"
                />
                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${
                        m.severity === 'critical'
                          ? 'cc-badge-danger'
                          : m.severity === 'high'
                            ? 'cc-badge-buster'
                            : 'cc-badge-mako'
                      }`}
                    >
                      {m.severity}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-[var(--accent-mako)]">
                      {m.chapterLabel}
                    </span>
                  </div>
                  <h2 className="font-display text-base font-bold text-[var(--ink-primary)]">
                    <SpoilerText text={m.title} spoilerSafe={spoilerSafe} />
                  </h2>
                  <p className="text-[var(--ink-secondary)]">
                    <strong className="text-[var(--accent-shinra)]">Cutoff:</strong> {m.cutoffPoint}
                  </p>
                  <p className="text-[var(--ink-secondary)]">
                    <strong className="text-[var(--ink-primary)]">What you’ll miss:</strong>{' '}
                    <SpoilerText text={m.consequence} spoilerSafe={spoilerSafe} />
                  </p>
                  <ul className="list-disc space-y-1 pl-4 text-[var(--ink-primary)]">
                    {m.howToSecure.map((s, i) => (
                      <li key={i}>
                        <SpoilerText text={s} spoilerSafe={spoilerSafe} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {section === 'fan-clubs' && (
        <div className="space-y-4">
          <div className="cc-callout-buster rounded-xl p-4 text-xs text-[var(--ink-primary)]">
            <strong>Fan Club Savior:</strong> Do both tasks before leaving Midgar in Reunion Chapter 7
            (PSP Chapter 8).
            <ol className="mt-2 list-decimal space-y-1 pl-4">
              <li>Tell the Red Leather fan at Sector 8 Fountain, &ldquo;Merge with a rich fan club!&rdquo; Talk to the LOVELESS Study Group fan in the alley on LOVELESS Avenue, then return to Red Leather to confirm the merger.</li>
              <li>Talk to the boy looking for his mother at the fountain. Find her in Sector 1 Train Station and choose &ldquo;A mother without honor is nothing but a monster.&rdquo; Return to the fountain and talk to them together.</li>
            </ol>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {FAN_CLUBS.map((fc) => (
              <label key={fc.id} id={fc.id} className="cc-card flex cursor-pointer items-start gap-3 rounded-2xl p-4 text-xs">
                <input
                  type="checkbox"
                  checked={checked[fc.id] === true}
                  onChange={() => onToggle(fc.id)}
                  className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent-mako)]"
                />
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-sm font-bold text-[var(--ink-primary)]">
                      {fc.name} ({fc.subject})
                    </span>
                    <span className="cc-badge-mako rounded px-2 py-0.5 font-mono text-[10px]">
                      {fc.joinWindow}
                    </span>
                  </div>
                  <p className="font-semibold text-[var(--accent-mako)]">{fc.location}</p>
                  <p className="text-[var(--ink-primary)]">{fc.requirement}</p>
                  {fc.saviorStep && (
                    <p className="text-[11px] text-[var(--accent-buster)]">{fc.saviorStep}</p>
                  )}
                </div>
              </label>
            ))}
          </div>
        </div>
      )}

      {section === 'spies' && (
        <div className="cc-card rounded-2xl p-5">
          <p className="mb-3 text-xs text-[var(--ink-secondary)]">
            Start by talking to the <strong>SOLDIER 2nd Class on LOVELESS Avenue</strong> in Reunion
            Chapters 5–7 (PSP Chapters 6–8). Work down this list in order and speak to each spy{' '}
            <strong>three times</strong>. Catching all six earns Walnut Wood for the Cute Wagon and
            Wutai’s Nemesis. The spies unlock missions M4-3-1 through M4-3-6, and clearing M4-3-6
            unlocks The Happy Turtle shop. You don’t have to finish a mission to catch the next spy.
          </p>
          <div className="grid gap-3 md:grid-cols-2">
            {WUTAI_SPIES.map((spy) => (
              <label key={spy.id} id={spy.id} className="flex cursor-pointer items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3.5 text-xs">
                <input
                  type="checkbox"
                  checked={checked[spy.id] === true}
                  onChange={() => onToggle(spy.id)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--accent-mako)]"
                />
                <div>
                  <p className="font-bold text-[var(--ink-primary)]">
                    Spy #{spy.order} ({spy.missionCode}) — {spy.location}
                  </p>
                  <p className="mt-0.5 text-[var(--ink-secondary)]">{spy.disguise}</p>
                </div>
              </label>
            ))}
          </div>
        </div>
      )}

      {section === 'wonders' && (
        <div className="grid gap-3 md:grid-cols-2">
          {SEVEN_WONDERS.map((w) => (
            <label key={w.id} id={w.id} className="cc-card flex cursor-pointer items-start gap-3 rounded-2xl p-4 text-xs">
              <input
                type="checkbox"
                checked={checked[w.id] === true}
                onChange={() => onToggle(w.id)}
                className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent-mako)]"
              />
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-sm font-bold text-[var(--ink-primary)]">
                    Wonder #{w.number} · {w.location}
                  </span>
                  <span className="cc-badge-buster rounded px-2 py-0.5 font-mono text-[10px]">
                    {w.chapterLabel}
                  </span>
                </div>
                <p className="text-[var(--ink-primary)]">
                  <SpoilerText text={w.puzzleAndSolution} spoilerSafe={spoilerSafe} />
                </p>
                <p className="font-mono text-[11px] font-semibold text-[var(--accent-lifestream)]">
                  Reward: {w.reward}
                </p>
              </div>
            </label>
          ))}
        </div>
      )}

      {section === 'wagons' && (
        <div className="cc-card rounded-2xl p-5">
          <p className="mb-3 text-xs text-[var(--ink-secondary)]">
            Build the Basic, Cute, and Cool wagons in Reunion Chapter 7 (PSP Chapter 8), before you
            leave Midgar. After the Basic wagon, tell Kunsel,{' '}
            <em>&ldquo;Wait, I need a little more time!&rdquo;</em> Take the Cute and Cool parts back
            to Aerith at the church and talk to her for each wagon to earn <strong>Midgar Full of Flowers</strong>.
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {FLOWER_WAGON_PARTS.map((p) => (
              <label key={p.id} id={p.id} className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3 text-xs">
                <input
                  type="checkbox"
                  checked={checked[p.id] === true}
                  onChange={() => onToggle(p.id)}
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-[var(--accent-mako)]"
                />
                <div>
                  <span className="font-mono text-[10px] font-bold text-[var(--accent-mako)]">
                    {p.wagonType} · {p.earliestChapter}
                  </span>
                  <p className="font-bold text-[var(--ink-primary)]">{p.partName}</p>
                  <p className="text-[11px] text-[var(--ink-secondary)]">{p.acquisition}</p>
                </div>
              </label>
            ))}
          </div>
        </div>
      )}

      {section === 'mail' && (
        <div className="cc-card rounded-2xl p-5">
          <p className="mb-3 text-xs text-[var(--ink-secondary)]">
            <strong>Mail Completionist</strong> requires receiving <strong>at least 1 mail from every sender</strong>{' '}
            (not all 102 individual emails). Secure all 8 missable senders below:
          </p>
          <div className="grid gap-3 md:grid-cols-2">
            {MISSABLE_MAIL_SENDERS.map((mail) => (
              <label key={mail.id} id={mail.id} className="flex cursor-pointer items-start gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-3.5 text-xs">
                <input
                  type="checkbox"
                  checked={checked[mail.id] === true}
                  onChange={() => onToggle(mail.id)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--accent-mako)]"
                />
                <div>
                  <p className="font-bold text-[var(--ink-primary)]">
                    {mail.sender}{' '}
                    <span className="ml-1 font-mono text-[10px] text-[var(--accent-buster)]">
                      ({mail.window})
                    </span>
                  </p>
                  <p className="mt-0.5 text-[var(--ink-secondary)]">{mail.howToUnlock}</p>
                </div>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

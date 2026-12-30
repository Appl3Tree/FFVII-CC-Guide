import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import {
  MAX_IMPORT_BYTES,
  MAX_NOTES_LENGTH,
  parseBackupJson,
  serializeBackupJson,
} from '../../lib/storage';
import type { GuideStateV2, SyncStatus } from '../../types/guide';

interface NotesViewProps {
  state: GuideStateV2;
  allowedIds: Set<string>;
  syncStatus: SyncStatus;
  onSetNotes: (text: string) => void;
  onImportState: (next: GuideStateV2) => void;
  onResetProgress: () => void;
  onOpenAuth: () => void;
}

export function NotesView({
  state,
  allowedIds,
  syncStatus,
  onSetNotes,
  onImportState,
  onResetProgress,
  onOpenAuth,
}: NotesViewProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [statusMsg, setStatusMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [draftNotes, setDraftNotes] = useState(state.notes);
  const draftRef = useRef(draftNotes);
  draftRef.current = draftNotes;
  const savedNotesRef = useRef(state.notes);
  savedNotesRef.current = state.notes;
  const flushTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setDraftNotes(state.notes);
  }, [state.notes]);

  useEffect(() => {
    return () => {
      if (flushTimerRef.current !== null) window.clearTimeout(flushTimerRef.current);
      if (draftRef.current !== savedNotesRef.current) onSetNotes(draftRef.current);
    };
  }, [onSetNotes]);

  const handleNotesChange = (val: string) => {
    setDraftNotes(val);
    if (flushTimerRef.current !== null) window.clearTimeout(flushTimerRef.current);
    flushTimerRef.current = window.setTimeout(() => {
      flushTimerRef.current = null;
      onSetNotes(val);
    }, 250);
  };

  const handleNotesBlur = () => {
    if (flushTimerRef.current !== null) {
      window.clearTimeout(flushTimerRef.current);
      flushTimerRef.current = null;
    }
    if (draftRef.current !== savedNotesRef.current) onSetNotes(draftRef.current);
  };

  const handleExport = () => {
    const json = serializeBackupJson(state);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ff7-cc-guide-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg({ kind: 'ok', text: 'Exported JSON backup cleanly.' });
  };

  const handleImportFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (file.size > MAX_IMPORT_BYTES) {
      setStatusMsg({ kind: 'err', text: 'Backup file exceeds the 512 KiB safety limit.' });
      return;
    }
    try {
      const text = await file.text();
      const result = parseBackupJson(text, allowedIds);
      if (!result.ok) {
        setStatusMsg({ kind: 'err', text: result.error });
        return;
      }
      onImportState(result.state);
      setStatusMsg({
        kind: 'ok',
        text: `Imported ${Object.keys(result.state.checked).length} checked items and notes safely.`,
      });
    } catch {
      setStatusMsg({ kind: 'err', text: 'Could not read the selected file.' });
    }
  };

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <section className="cc-card rounded-2xl p-5 lg:col-span-2">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-mako)]">
              Personal Companion Scratchpad
            </p>
            <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              SOLDIER Log &amp; Materia Fusion Notes
            </h1>
          </div>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            {draftNotes.length} / {MAX_NOTES_LENGTH}
          </span>
        </div>
        <p className="mt-1 text-xs text-[var(--ink-secondary)]">
          Track Buster Sword Proficiency %, missing DMW character memories, Shinra Manor safe
          digits, or your Minerva stat caps. Saved automatically to local storage &amp; cloud sync.
        </p>
        <textarea
          value={draftNotes}
          onChange={(e) => handleNotesChange(e.target.value)}
          onBlur={handleNotesBlur}
          rows={14}
          maxLength={MAX_NOTES_LENGTH}
          placeholder="Example:&#10;- Ch. 6: Spoke to Cissnei via (!) elevator before Junon Airport&#10;- Ch. 7 PONR: All 5 Fan Clubs, 6 Wutai Spies, 3 Flower Wagons, 16 Midgar missions unlocked!&#10;- Ch. 10 Save Slot 2: Minerva prep (99,999 HP, 255 VIT/SPR, Costly Punch + Mug)"
          aria-label="Personal SOLDIER Log notes"
          className="cc-input mt-3 w-full rounded-xl p-3.5 font-mono text-xs leading-relaxed"
        />
      </section>

      <section className="space-y-4">
        <div className="cc-card rounded-2xl p-5">
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            Cloud Sync &amp; JSON Backup
          </h2>
          <p className="mt-1 text-xs text-[var(--ink-secondary)]">
            Sync status: <strong className="font-mono uppercase">{syncStatus}</strong>
          </p>
          <div className="mt-4 space-y-2.5">
            <button
              type="button"
              onClick={onOpenAuth}
              className="btn-primary w-full rounded-xl px-4 py-2.5 text-xs font-semibold"
            >
              Manage Cloud Sync Account
            </button>
            <button
              type="button"
              onClick={handleExport}
              className="btn-secondary w-full rounded-xl px-4 py-2.5 text-xs font-semibold"
            >
              Export JSON Backup
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={(e) => void handleImportFile(e)}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="btn-secondary w-full rounded-xl px-4 py-2.5 text-xs font-semibold"
            >
              Import JSON Backup
            </button>
          </div>
          {statusMsg && (
            <p
              role={statusMsg.kind === 'err' ? 'alert' : 'status'}
              className={`mt-3 rounded-lg px-3 py-2 text-xs ${
                statusMsg.kind === 'err'
                  ? 'cc-callout-danger text-[var(--accent-shinra)]'
                  : 'cc-callout-lifestream text-[var(--accent-lifestream)]'
              }`}
            >
              {statusMsg.text}
            </p>
          )}
        </div>

        <div className="cc-card rounded-2xl p-5">
          <h2 className="font-display text-base font-bold text-[var(--accent-shinra)]">
            Reset Local Progress
          </h2>
          <p className="mt-1 text-xs text-[var(--ink-secondary)]">
            Clears all checked milestones and notes while keeping your theme and edition settings.
          </p>
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="cc-btn-danger-soft mt-3 w-full rounded-xl px-4 py-2 text-xs font-semibold"
            >
              Reset Checklist Progress…
            </button>
          ) : (
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                  setStatusMsg({ kind: 'ok', text: 'Checklist progress cleared.' });
                }}
                className="cc-btn-danger-solid flex-1 rounded-xl px-3 py-2 text-xs font-bold"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="btn-secondary flex-1 rounded-xl px-3 py-2 text-xs font-semibold"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

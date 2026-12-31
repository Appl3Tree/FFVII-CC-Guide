import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { SYNC_STATUS_LABELS } from '../../data/guideMeta';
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
    setStatusMsg({ kind: 'ok', text: 'Backup file downloaded.' });
  };

  const handleImportFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (file.size > MAX_IMPORT_BYTES) {
      setStatusMsg({ kind: 'err', text: 'That backup file is too large to load.' });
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
        text: 'Your checklist and notes were restored from the backup file.',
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
              Saved on this device
            </p>
            <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              Your Notes
            </h1>
          </div>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            {draftNotes.length} / {MAX_NOTES_LENGTH}
          </span>
        </div>
        <p className="mt-1 text-xs text-[var(--ink-secondary)]">
          Write down anything you want to remember, like where you left off or what you still need
          to do. Your notes save automatically on this device.
        </p>
        <textarea
          value={draftNotes}
          onChange={(e) => handleNotesChange(e.target.value)}
          onBlur={handleNotesBlur}
          rows={14}
          maxLength={MAX_NOTES_LENGTH}
          placeholder="Example: I saved before the next boss. Check the side path before moving on."
          aria-label="Your notes"
          className="cc-input mt-3 w-full rounded-xl p-3.5 font-mono text-xs leading-relaxed"
        />
      </section>

      <section className="space-y-4">
        <div className="cc-card rounded-2xl p-5">
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            Cloud Account &amp; Backups
          </h2>
          <p className="mt-1 text-xs text-[var(--ink-secondary)]">
            <strong>{SYNC_STATUS_LABELS[syncStatus]}</strong>
          </p>
          <div className="mt-4 space-y-2.5">
            <button
              type="button"
              onClick={onOpenAuth}
              className="btn-primary w-full rounded-xl px-4 py-2.5 text-xs font-semibold"
            >
              Manage Cloud Account
            </button>
            <button
              type="button"
              onClick={handleExport}
              className="btn-secondary w-full rounded-xl px-4 py-2.5 text-xs font-semibold"
            >
              Save Backup File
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
              Load Backup File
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
            Clear Your Checklist and Notes
          </h2>
          <p className="mt-1 text-xs text-[var(--ink-secondary)]">
            This clears your checkmarks and notes but keeps your theme and game edition settings.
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

import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { User } from 'firebase/auth';
import {
  isFirebaseConfigured,
  mapAuthError,
  registerWithEmail,
  sendResetEmail,
  signInWithEmail,
  signInWithGoogle,
  signOutUser,
} from '../../lib/firebase';
import type { SyncStatus } from '../../types/guide';

interface AuthSyncModalProps {
  open: boolean;
  onClose: () => void;
  user: User | null;
  syncStatus: SyncStatus;
  syncError: string | null;
}

type AuthMode = 'signin' | 'signup' | 'reset';

export function AuthSyncModal({
  open,
  onClose,
  user,
  syncStatus,
  syncError,
}: AuthSyncModalProps) {
  const [mode, setMode] = useState<AuthMode>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    setPassword('');
  }, [user]);

  useEffect(() => {
    if (!open) {
      setPassword('');
      setErrorMsg(null);
      setFeedback(null);
      return;
    }
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 20);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      window.setTimeout(() => previousFocusRef.current?.focus(), 0);
    };
  }, [open]);

  if (!open) return null;

  const handleGoogle = async () => {
    setPassword('');
    setBusy(true);
    setErrorMsg(null);
    setFeedback(null);
    try {
      await signInWithGoogle();
      onClose();
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      setErrorMsg('Please enter your email address.');
      return;
    }
    setBusy(true);
    setErrorMsg(null);
    setFeedback(null);
    try {
      if (mode === 'reset') {
        await sendResetEmail(email);
        setFeedback('Password reset link sent. Check your inbox.');
      } else if (mode === 'signup') {
        await registerWithEmail(email, password);
        setPassword('');
        onClose();
      } else {
        await signInWithEmail(email, password);
        setPassword('');
        onClose();
      }
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setPassword('');
      setBusy(false);
    }
  };

  const handleSignOut = async () => {
    setBusy(true);
    setErrorMsg(null);
    setPassword('');
    setEmail('');
    try {
      await signOutUser();
      onClose();
    } catch (err) {
      setErrorMsg(mapAuthError(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="cc-card w-full max-w-md rounded-2xl p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--accent-mako)]">
              Cloud Progress Sync
            </p>
            <h2 id="auth-modal-title" className="font-display text-xl font-bold text-[var(--ink-primary)]">
              {user ? 'Synced SOLDIER Account' : 'Sign In to Sync Across Devices'}
            </h2>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="btn-ghost rounded-lg px-2.5 py-1 text-sm"
            aria-label="Close account modal"
          >
            ✕
          </button>
        </div>

        {!isFirebaseConfigured ? (
          <div className="mt-4 space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4 text-sm text-[var(--ink-secondary)]">
            <p className="font-semibold text-[var(--ink-primary)]">Offline Local-Only Mode Active</p>
            <p>
              Cloud sync is not enabled on this deployment. Your checklist progress, edition
              settings, and notes save automatically on this device, and you can export or import
              JSON backups anytime in the <strong>SOLDIER Log</strong> tab.
            </p>
          </div>
        ) : user ? (
          <div className="mt-4 space-y-4">
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-elevated)] p-4 text-sm">
              <p className="text-xs uppercase tracking-wider text-[var(--ink-muted)]">Signed in as</p>
              <p className="mt-0.5 font-mono text-sm font-semibold text-[var(--ink-primary)]">
                {user.email ?? user.displayName ?? 'Synced Player'}
              </p>
              <p className="mt-2 text-xs text-[var(--ink-secondary)]">
                Cloud sync status: <strong className="uppercase">{syncStatus}</strong>
              </p>
              {syncError && <p className="mt-2 text-xs text-[var(--accent-shinra)]">{syncError}</p>}
            </div>
            <button
              type="button"
              onClick={handleSignOut}
              disabled={busy}
              className="btn-secondary w-full rounded-xl px-4 py-2.5 text-sm font-semibold"
            >
              {busy ? 'Signing out…' : 'Sign Out'}
            </button>
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            <button
              type="button"
              onClick={handleGoogle}
              disabled={busy}
              className="btn-primary w-full rounded-xl px-4 py-2.5 text-sm font-semibold"
            >
              Continue with Google
            </button>

            <div className="flex items-center gap-3 text-xs text-[var(--ink-muted)]">
              <div className="h-px flex-1 bg-[var(--border-subtle)]" />
              <span>OR EMAIL</span>
              <div className="h-px flex-1 bg-[var(--border-subtle)]" />
            </div>

            <div className="flex gap-1 rounded-xl bg-[var(--surface-elevated)] p-1 text-xs">
              {(['signin', 'signup', 'reset'] as AuthMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={mode === m}
                  onClick={() => {
                    setMode(m);
                    setPassword('');
                    setErrorMsg(null);
                    setFeedback(null);
                  }}
                  className={`flex-1 rounded-lg px-2 py-1.5 font-semibold transition ${
                    mode === m ? 'tab-pill-active' : 'text-[var(--ink-secondary)]'
                  }`}
                >
                  {m === 'signin' ? 'Sign In' : m === 'signup' ? 'Create Account' : 'Reset Password'}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label
                  htmlFor="ff7cc-auth-email"
                  className="mb-1 block text-xs font-semibold text-[var(--ink-secondary)]"
                >
                  Email
                </label>
                <input
                  id="ff7cc-auth-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="cc-input w-full rounded-xl px-3 py-2 text-sm"
                  placeholder="player@example.com"
                />
              </div>

              {mode !== 'reset' && (
                <div>
                  <label
                    htmlFor="ff7cc-auth-password"
                    className="mb-1 block text-xs font-semibold text-[var(--ink-secondary)]"
                  >
                    Password
                  </label>
                  <input
                    id="ff7cc-auth-password"
                    type="password"
                    autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="cc-input w-full rounded-xl px-3 py-2 text-sm"
                    placeholder="At least 6 characters"
                  />
                </div>
              )}

              {errorMsg && (
                <p role="alert" className="cc-callout-danger rounded-lg px-3 py-2 text-xs text-[var(--accent-shinra)]">
                  {errorMsg}
                </p>
              )}
              {feedback && (
                <p role="status" className="cc-callout-lifestream rounded-lg px-3 py-2 text-xs text-[var(--accent-lifestream)]">
                  {feedback}
                </p>
              )}

              <button
                type="submit"
                disabled={busy}
                className="btn-secondary w-full rounded-xl px-4 py-2.5 text-sm font-semibold"
              >
                {busy
                  ? 'Working…'
                  : mode === 'signin'
                    ? 'Sign In with Email'
                    : mode === 'signup'
                      ? 'Create Synced Account'
                      : 'Send Password Reset Email'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

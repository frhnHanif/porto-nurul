import { useRef, useState, type ChangeEvent } from 'react';
import {
  CheckCircle2,
  Download,
  Mail,
  MailOpen,
  RotateCcw,
  Upload,
} from 'lucide-react';
import {
  markContactMessageRead,
  type AuthStatus,
  type ContactMessageRow,
} from '../../lib/api';
import type { PortfolioContent } from '../../types/portfolio';

interface InboxBackupTabProps {
  messages: ContactMessageRow[];
  onMessagesChange: (next: ContactMessageRow[]) => void;
  authStatus: AuthStatus;
  draft: PortfolioContent;
  onImport: (next: PortfolioContent) => void;
  onReset: () => void;
  onNotify: (msg: string) => void;
}

export function InboxBackupTab({
  messages,
  onMessagesChange,
  authStatus,
  draft,
  onImport,
  onReset,
  onNotify,
}: InboxBackupTabProps) {
  const importRef = useRef<HTMLInputElement | null>(null);
  const [importError, setImportError] = useState<string | null>(null);

  const unreadCount = messages.filter((m) => !m.is_read).length;

  const toggleRead = async (msg: ContactMessageRow) => {
    const nextRead = !msg.is_read;
    if (authStatus.dbConfigured && authStatus.authenticated) {
      await markContactMessageRead(msg.id, nextRead);
    }
    onMessagesChange(messages.map((m) => (m.id === msg.id ? { ...m, is_read: nextRead } : m)));
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nurul-portfolio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Backup JSON downloaded.');
  };

  const handleImportFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportError(null);
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as Partial<PortfolioContent>;
      if (!parsed || !Array.isArray(parsed.sections) || !parsed.profile || !Array.isArray(parsed.projects)) {
        setImportError('Invalid backup JSON: missing required sections/profile/projects.');
        return;
      }
      onImport(parsed as PortfolioContent);
      onNotify('Backup imported! Click "Save Changes" to persist.');
    } catch {
      setImportError('Failed to parse JSON file.');
    } finally {
      e.target.value = '';
    }
  };

  const handleResetConfirm = () => {
    if (
      !window.confirm(
        'Reset ALL layout order, texts, and media slots back to the default verified CV seed? Export a JSON backup first if unsure.'
      )
    ) {
      return;
    }
    onReset();
    onNotify('Reset to default CV seed. Click "Save Changes" if connected to cloud DB.');
  };

  return (
    <div className="space-y-8">
      {/* Contact Inbox */}
      <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-ink">Contact Inbox</h3>
            <p className="text-xs text-muted">
              Incoming messages submitted from the Contact modal.
            </p>
          </div>
          <span className="rounded-full border border-accent-border bg-accent-soft px-3 py-1 font-mono text-[11px] font-semibold text-accent">
            {unreadCount} unread / {messages.length} total
          </span>
        </div>

        {!authStatus.dbConfigured && (
          <div className="mb-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3.5 text-xs text-amber-800 dark:text-amber-300">
            Inbox requires cloud Postgres connection on Vercel to store live visitor submissions.
          </div>
        )}

        {messages.length === 0 ? (
          <div className="rounded-xl border border-dashed border-line bg-surface-2 p-8 text-center text-xs text-muted">
            No messages in inbox yet.
          </div>
        ) : (
          <div className="space-y-3">
            {messages.map((msg) => (
              <article
                key={msg.id}
                className={`rounded-2xl border p-4 transition-colors ${
                  msg.is_read
                    ? 'border-line bg-surface-2/60'
                    : 'border-accent-border bg-accent-soft/40'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-ink">{msg.name}</span>
                      <a
                        href={`mailto:${msg.email}`}
                        className="font-mono text-xs text-accent hover:underline"
                      >
                        {msg.email}
                      </a>
                      <span className="rounded bg-surface px-1.5 py-0.5 font-mono text-[10px] uppercase text-muted">
                        {msg.language}
                      </span>
                    </div>
                    {msg.subject && (
                      <p className="mt-1 text-xs font-semibold text-ink">{msg.subject}</p>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-muted">
                      {new Date(msg.created_at).toLocaleString()}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleRead(msg)}
                      className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-2.5 py-1 font-mono text-[10px] font-semibold text-ink hover:border-accent-border hover:text-accent"
                    >
                      {msg.is_read ? (
                        <>
                          <Mail className="h-3 w-3" />
                          <span>Unread</span>
                        </>
                      ) : (
                        <>
                          <MailOpen className="h-3 w-3 text-accent" />
                          <span>Mark Read</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
                <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-ink">
                  {msg.message}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Backup & Restore */}
      <section className="rounded-2xl border border-line bg-surface p-5 sm:p-6">
        <h3 className="text-base font-bold text-ink">Backup, Import &amp; Reset</h3>
        <p className="mt-1 text-xs text-muted">
          Always export a JSON snapshot before making major structural changes.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-ink px-4 py-3 text-xs font-semibold text-surface transition-colors hover:bg-accent hover:text-white"
          >
            <Download className="h-4 w-4" />
            <span>Export JSON Backup</span>
          </button>

          <input
            ref={importRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => importRef.current?.click()}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-accent-border bg-accent-soft px-4 py-3 text-xs font-semibold text-accent transition-opacity hover:opacity-85"
          >
            <Upload className="h-4 w-4" />
            <span>Import JSON Backup</span>
          </button>

          <button
            type="button"
            onClick={handleResetConfirm}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-500/30 bg-red-500/5 px-4 py-3 text-xs font-semibold text-red-600 transition-colors hover:bg-red-500/15 dark:text-red-400"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset to Default CV Seed</span>
          </button>
        </div>

        {importError && (
          <p className="mt-3 rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2 text-xs font-medium text-red-600 dark:text-red-400">
            {importError}
          </p>
        )}

        <div className="mt-5 flex items-center gap-2 text-[11px] text-muted">
          <CheckCircle2 className="h-3.5 w-3.5 text-accent" />
          <span>
            Last updated:{' '}
            <strong className="font-mono text-ink">
              {draft.updatedAt ? new Date(draft.updatedAt).toLocaleString() : 'Default seed'}
            </strong>
          </span>
        </div>
      </section>
    </div>
  );
}

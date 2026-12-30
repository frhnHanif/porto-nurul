import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ExternalLink,
  FileText,
  Images,
  Inbox,
  LayoutList,
  Loader2,
  LogOut,
  Save,
  X,
} from 'lucide-react';
import { AdminLogin } from '../components/admin/AdminLogin';
import { ContentTab } from '../components/admin/ContentTab';
import { InboxBackupTab } from '../components/admin/InboxBackupTab';
import { LayoutTab } from '../components/admin/LayoutTab';
import type { DirectUploadFn } from '../components/admin/MediaSlotField';
import { MediaTab } from '../components/admin/MediaTab';
import { SmartImage } from '../components/SmartImage';
import { useContent } from '../context/ContentContext';
import { defaultContent } from '../data/defaultContent';
import {
  fetchAuthStatus,
  fetchContactMessages,
  fetchMediaAssets,
  logoutAdmin,
  type AuthStatus,
  type ContactMessageRow,
  type MediaAssetRow,
} from '../lib/api';
import { isVideoMedia, uploadFileSmart } from '../lib/mediaUpload';
import type { PortfolioContent } from '../types/portfolio';

type AdminTab = 'layout' | 'content' | 'media' | 'inbox';

export function EditMediaPage() {
  const { content, saveContent, isSaving } = useContent();

  const [authStatus, setAuthStatus] = useState<AuthStatus | null>(null);
  const [activeTab, setActiveTab] = useState<AdminTab>('content');
  const [draft, setDraft] = useState<PortfolioContent>(content);
  const [dirty, setDirty] = useState(false);

  const [assets, setAssets] = useState<MediaAssetRow[]>([]);
  const [messages, setMessages] = useState<ContactMessageRow[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [pickerCallback, setPickerCallback] = useState<
    ((url: string, mimeType?: string) => void) | null
  >(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((curr) => (curr === msg ? null : curr)), 3500);
  };

  const refreshAuthAndData = async () => {
    const status = await fetchAuthStatus();
    setAuthStatus(status);
    if (status.authenticated && status.dbConfigured) {
      const [mRes, cRes] = await Promise.all([fetchMediaAssets(), fetchContactMessages()]);
      if (mRes.ok) setAssets(mRes.assets);
      if (cRes.ok) setMessages(cRes.messages);
    }
  };

  useEffect(() => {
    void refreshAuthAndData();
  }, []);

  useEffect(() => {
    if (!dirty) {
      setDraft(content);
    }
  }, [content, dirty]);

  const handleDraftChange = (next: PortfolioContent) => {
    setDraft(next);
    setDirty(true);
  };

  const handleSave = async () => {
    const result = await saveContent(draft);
    if (!result.ok) {
      notify(`Save failed: ${result.error || 'Unknown error'}`);
      return;
    }
    setDirty(false);
    notify(
      result.mode === 'db'
        ? 'Saved permanently to Neon Postgres!'
        : 'Saved locally (Local Preview Mode).'
    );
  };

  const handleLogout = async () => {
    await logoutAdmin();
    await refreshAuthAndData();
  };

  if (!authStatus) {
    return (
      <main className="mx-auto flex min-h-[75vh] w-[min(92%,1200px)] items-center justify-center pt-24">
        <div className="flex items-center gap-2 font-mono text-xs text-muted">
          <Loader2 className="h-4 w-4 animate-spin text-accent" />
          <span>Checking session...</span>
        </div>
      </main>
    );
  }

  const isLocalFallback = !authStatus.apiAvailable || !authStatus.adminConfigured;
  const canEdit = isLocalFallback || authStatus.authenticated;

  if (!canEdit) {
    return <AdminLogin onSuccess={() => void refreshAuthAndData()} />;
  }

  const handleDirectUpload: DirectUploadFn = async (files, category) => {
    const cloudReady = Boolean(
      authStatus?.dbConfigured && authStatus?.blobConfigured && authStatus?.authenticated
    );
    const uploaded: MediaAssetRow[] = [];
    const errors: string[] = [];

    for (const file of files) {
      const res = await uploadFileSmart({ file, category, cloudReady });
      if (res.ok && res.asset) {
        uploaded.push(res.asset);
      } else {
        errors.push(res.error || `Failed to upload ${file.name}`);
      }
    }

    if (uploaded.length > 0) {
      setAssets((prev) => [...uploaded, ...prev]);
      notify(
        cloudReady
          ? `Uploaded ${uploaded.length} file(s) & attached! Click "Save Changes".`
          : `Attached ${uploaded.length} local preview file(s)! Click "Save Changes".`
      );
    }
    if (errors.length > 0) {
      notify(errors[0]);
    }
    return uploaded.map((a) => ({
      url: a.url,
      filename: a.filename,
      mimeType: a.mime_type ?? undefined,
    }));
  };

  const tabs: Array<{ key: AdminTab; label: string; icon: typeof LayoutList }> = [
    { key: 'content', label: 'Content CRUD', icon: FileText },
    { key: 'layout', label: 'Layout & Navbar', icon: LayoutList },
    { key: 'media', label: `Media (${assets.length})`, icon: Images },
    { key: 'inbox', label: `Inbox & Backup (${messages.filter((m) => !m.is_read).length})`, icon: Inbox },
  ];

  return (
    <main className="mx-auto min-h-[85vh] w-[min(92%,1200px)] pb-24 pt-28 sm:pt-32">
      {/* Banner Local Preview Mode */}
      {isLocalFallback && (
        <div className="mb-5 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-900 dark:text-amber-300">
          <strong>Local Preview Mode:</strong> Server authentication / database is not configured in
          this local session. Changes are saved to your browser&apos;s{' '}
          <code className="font-mono">localStorage</code> so you can test reordering, CRUD, and
          dummy replacement right away. On Vercel, passcode login + Neon Postgres + Vercel Blob
          activate automatically.
        </div>
      )}

      {/* Sticky CMS Header */}
      <div className="sticky top-[88px] z-40 mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-surface/95 p-4 shadow-md backdrop-blur-md">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
              Modular CMS
            </span>
            {dirty && (
              <span className="rounded-full bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-700 dark:text-amber-300">
                Unsaved changes
              </span>
            )}
          </div>
          <h1 className="text-lg font-extrabold tracking-tight text-ink sm:text-xl">
            /edit-media
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-surface-2 px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-accent-border hover:text-accent"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>View Site</span>
          </Link>

          <button
            type="button"
            onClick={() => void handleSave()}
            disabled={isSaving}
            className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-white shadow-sm transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {isSaving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
            <span>{isSaving ? 'Saving...' : 'Save Changes'}</span>
          </button>

          {authStatus.authenticated && (
            <button
              type="button"
              onClick={() => void handleLogout()}
              aria-label="Logout"
              className="inline-flex items-center gap-1 rounded-xl border border-line bg-surface-2 px-3 py-2 text-xs font-semibold text-muted hover:text-ink"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          )}
        </div>
      </div>

      {/* Tab Bar */}
      <div className="mb-6 flex flex-wrap gap-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-all ${
                active
                  ? 'border-accent bg-accent text-white shadow-sm'
                  : 'border-line bg-surface text-muted hover:border-accent-border hover:text-ink'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Tab Content */}
      {activeTab === 'layout' && <LayoutTab draft={draft} onChange={handleDraftChange} />}
      {activeTab === 'content' && (
        <ContentTab
          draft={draft}
          onChange={handleDraftChange}
          onOpenPicker={(cb) => setPickerCallback(() => cb)}
          onDirectUpload={handleDirectUpload}
        />
      )}
      {activeTab === 'media' && (
        <MediaTab
          draft={draft}
          onChange={handleDraftChange}
          assets={assets}
          onAssetsChange={setAssets}
          authStatus={authStatus}
          onNotify={notify}
        />
      )}
      {activeTab === 'inbox' && (
        <InboxBackupTab
          messages={messages}
          onMessagesChange={setMessages}
          authStatus={authStatus}
          draft={draft}
          onImport={handleDraftChange}
          onReset={() => handleDraftChange(defaultContent)}
          onNotify={notify}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-[160] flex items-center gap-2 rounded-2xl border border-accent-border bg-surface px-4 py-3 text-xs font-semibold text-ink shadow-xl">
          <CheckCircle2 className="h-4 w-4 text-accent" />
          <span>{toast}</span>
        </div>
      )}

      {/* Shared Media Picker Modal */}
      {pickerCallback && (
        <div
          className="fixed inset-0 z-[170] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setPickerCallback(null)}
          />
          <div className="relative z-10 max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-line bg-surface p-6 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-base font-bold text-ink">Pick from Media Library</h3>
              <button
                type="button"
                onClick={() => setPickerCallback(null)}
                className="rounded-lg border border-line bg-surface-2 p-1.5 text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {assets.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-line bg-surface-2 p-8 text-center text-xs text-muted">
                Library is empty. Upload files or add URLs in the <strong>Media</strong> tab first.
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {assets.map((asset) => {
                  const isPdf = asset.mime_type === 'application/pdf' || asset.url.toLowerCase().endsWith('.pdf');
                  const isVideo = isVideoMedia(
                    asset.url,
                    asset.mime_type?.startsWith('video/') ? 'video' : undefined
                  );
                  return (
                    <button
                      key={asset.id}
                      type="button"
                      onClick={() => {
                        pickerCallback(asset.url, asset.mime_type ?? undefined);
                        setPickerCallback(null);
                        notify(`Picked "${asset.filename}"`);
                      }}
                      className="overflow-hidden rounded-xl border border-line bg-surface-2 p-2 text-left transition-all hover:border-accent"
                    >
                      {isPdf ? (
                        <div className="flex aspect-[16/10] flex-col items-center justify-center rounded-lg border border-line bg-surface text-accent">
                          <FileText className="h-6 w-6" />
                          <span className="mt-1 font-mono text-[10px]">PDF</span>
                        </div>
                      ) : (
                        <SmartImage
                          src={asset.url}
                          alt={asset.filename}
                          placeholderLabel={asset.filename}
                          aspectRatio="16/10"
                          mediaType={isVideo ? 'video' : 'image'}
                          className="rounded-lg border border-line"
                          compact
                        />
                      )}
                      <p className="mt-1.5 truncate text-[11px] font-semibold text-ink">
                        {asset.filename}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}

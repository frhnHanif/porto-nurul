import { useMemo, useRef, useState, type ChangeEvent } from 'react';
import { Check, Copy, FileText, Link2, Loader2, Trash2, Upload } from 'lucide-react';
import {
  addMediaByUrl,
  deleteMediaAsset,
  uploadMediaAsset,
  type AuthStatus,
  type MediaAssetRow,
} from '../../lib/api';
import type { PortfolioContent } from '../../types/portfolio';
import { SmartImage } from '../SmartImage';

interface MediaTabProps {
  draft: PortfolioContent;
  onChange: (next: PortfolioContent) => void;
  assets: MediaAssetRow[];
  onAssetsChange: (next: MediaAssetRow[]) => void;
  authStatus: AuthStatus;
  onNotify: (msg: string) => void;
}

const MAX_UPLOAD_BYTES = Math.floor(3.2 * 1024 * 1024);

function formatBytes(bytes: number | null): string {
  if (!bytes) return 'External';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function readAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

async function compressImageIfNeeded(file: File): Promise<string> {
  const dataUrl = await readAsDataUrl(file);
  if (!file.type.startsWith('image/') || file.type === 'image/gif') return dataUrl;
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const maxWidth = 1200;
      const scale = img.width > maxWidth ? maxWidth / img.width : 1;
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      if (!ctx) return resolve(dataUrl);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL('image/webp', 0.8));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

export function MediaTab({
  draft,
  onChange,
  assets,
  onAssetsChange,
  authStatus,
  onNotify,
}: MediaTabProps) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [category, setCategory] = useState('general');
  const [altEn, setAltEn] = useState('');
  const [altId, setAltId] = useState('');
  const [uploading, setUploading] = useState(false);

  const [extUrl, setExtUrl] = useState('');
  const [extName, setExtName] = useState('');
  const [addingUrl, setAddingUrl] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [targetSlotMap, setTargetSlotMap] = useState<Record<number, string>>({});

  const cloudReady = authStatus.dbConfigured && authStatus.blobConfigured && authStatus.authenticated;

  const slotOptions = useMemo(() => {
    const opts: Array<{ key: string; label: string }> = [
      { key: 'hero-portrait', label: 'Hero Portrait' },
      { key: 'about-portrait', label: 'About Formal Portrait' },
      { key: 'awards-collage', label: 'Awards Collage' },
      { key: 'design-slide', label: 'Work Gallery — Design Slide' },
      { key: 'cv-pdf', label: 'Document: CV PDF' },
      { key: 'portfolio-pdf', label: 'Document: Full Portfolio PDF' },
    ];
    draft.projects.forEach((p) => {
      opts.push({ key: `project:${p.id}`, label: `Project ${p.code}: ${p.shortTitle.en}` });
    });
    draft.designWorks.forEach((d) => {
      opts.push({ key: `design:${d.id}`, label: `Design ${d.code}: ${d.title.en}` });
    });
    draft.organizations.forEach((o) => {
      opts.push({ key: `org:${o.id}`, label: `Org Photo 1: ${o.name}` });
    });
    return opts;
  }, [draft]);

  const assignToSlot = (url: string, slotKey: string) => {
    if (!slotKey) return;
    if (slotKey === 'hero-portrait') {
      onChange({ ...draft, hero: { ...draft.hero, portrait: { ...draft.hero.portrait, src: url } } });
    } else if (slotKey === 'about-portrait') {
      onChange({
        ...draft,
        about: { ...draft.about, portrait: { ...draft.about.portrait, src: url } },
      });
    } else if (slotKey === 'awards-collage') {
      onChange({ ...draft, awardsCollage: { ...draft.awardsCollage, src: url } });
    } else if (slotKey === 'design-slide') {
      onChange({
        ...draft,
        designShowcaseSlide: {
          ...draft.designShowcaseSlide,
          cover: { ...draft.designShowcaseSlide.cover, src: url },
        },
      });
    } else if (slotKey === 'cv-pdf') {
      onChange({ ...draft, profile: { ...draft.profile, cvUrl: url } });
    } else if (slotKey === 'portfolio-pdf') {
      onChange({ ...draft, profile: { ...draft.profile, portfolioPdfUrl: url } });
    } else if (slotKey.startsWith('project:')) {
      const id = slotKey.slice(8);
      onChange({
        ...draft,
        projects: draft.projects.map((p) =>
          p.id === id ? { ...p, cover: { ...p.cover, src: url } } : p
        ),
      });
    } else if (slotKey.startsWith('design:')) {
      const id = slotKey.slice(7);
      onChange({
        ...draft,
        designWorks: draft.designWorks.map((d) =>
          d.id === id ? { ...d, cover: { ...d.cover, src: url } } : d
        ),
      });
    } else if (slotKey.startsWith('org:')) {
      const id = slotKey.slice(4);
      onChange({
        ...draft,
        organizations: draft.organizations.map((o) => {
          if (o.id !== id) return o;
          const nextPhotos =
            o.photos.length > 0
              ? o.photos.map((ph, i) => (i === 0 ? { ...ph, src: url } : ph))
              : [
                  {
                    src: url,
                    alt: { en: o.name, id: o.name },
                    placeholderLabel: `${o.name} Photo 1`,
                    aspectRatio: '4/3',
                  },
                ];
          return { ...o, photos: nextPhotos };
        }),
      });
    }
    onNotify('Assigned to slot! Click "Save Changes" to persist.');
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);

    if (file.size > MAX_UPLOAD_BYTES) {
      setError('File size exceeds 3.2 MB limit. Please compress the image before uploading.');
      e.target.value = '';
      return;
    }

    setUploading(true);
    try {
      if (cloudReady) {
        const base64Data = await readAsDataUrl(file);
        const res = await uploadMediaAsset({
          filename: file.name,
          mimeType: file.type,
          base64Data,
          category,
          altEn,
          altId,
        });
        if (!res.ok || !res.asset) {
          setError(res.error || 'Upload failed.');
        } else {
          onAssetsChange([res.asset, ...assets]);
          setAltEn('');
          setAltId('');
          onNotify(`Uploaded ${res.asset.filename} to Vercel Blob.`);
        }
      } else {
        const dataUrl = await compressImageIfNeeded(file);
        const localAsset: MediaAssetRow = {
          id: Date.now(),
          url: dataUrl,
          blob_pathname: null,
          filename: file.name,
          mime_type: file.type,
          size_bytes: file.size,
          category,
          alt_en: altEn,
          alt_id: altId,
          created_at: new Date().toISOString(),
        };
        onAssetsChange([localAsset, ...assets]);
        onNotify('Added to local session preview (connect Vercel Blob for permanent CDN storage).');
      }
    } catch {
      setError('Failed to process selected file.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleAddUrl = async () => {
    setError(null);
    const trimmed = extUrl.trim();
    if (!trimmed || !(trimmed.startsWith('https://') || trimmed.startsWith('http://') || trimmed.startsWith('/'))) {
      setError('URL must start with https://, http://, or /');
      return;
    }
    setAddingUrl(true);
    try {
      if (authStatus.dbConfigured && authStatus.authenticated) {
        const res = await addMediaByUrl({
          url: trimmed,
          filename: extName.trim() || trimmed.split('/').pop() || 'external-media',
          category,
          altEn,
          altId,
        });
        if (!res.ok || !res.asset) {
          setError(res.error || 'Failed to save URL.');
        } else {
          onAssetsChange([res.asset, ...assets]);
          setExtUrl('');
          setExtName('');
          onNotify('External URL saved to Media Library.');
        }
      } else {
        const localAsset: MediaAssetRow = {
          id: Date.now(),
          url: trimmed,
          blob_pathname: null,
          filename: extName.trim() || trimmed.split('/').pop() || 'external-media',
          mime_type: 'image/external',
          size_bytes: null,
          category,
          alt_en: altEn,
          alt_id: altId,
          created_at: new Date().toISOString(),
        };
        onAssetsChange([localAsset, ...assets]);
        setExtUrl('');
        setExtName('');
        onNotify('External URL added to session library.');
      }
    } finally {
      setAddingUrl(false);
    }
  };

  const handleDelete = async (asset: MediaAssetRow) => {
    if (!window.confirm(`Delete "${asset.filename}" from Media Library?`)) return;
    if (authStatus.dbConfigured && authStatus.authenticated && asset.id < 1000000000000) {
      const res = await deleteMediaAsset(asset.id);
      if (!res.ok) {
        setError(res.error || 'Failed to delete asset.');
        return;
      }
    }
    onAssetsChange(assets.filter((a) => a.id !== asset.id));
    onNotify(`Removed ${asset.filename}.`);
  };

  const handleCopy = async (asset: MediaAssetRow) => {
    try {
      await navigator.clipboard.writeText(asset.url);
      setCopiedId(asset.id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-6">
      {!cloudReady && (
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-800 dark:text-amber-300">
          <strong>Local Session Mode:</strong> Vercel Blob storage is not yet active on this server.
          Uploaded images are compressed for instant local preview — connect Vercel Blob + Neon DB
          on Vercel for permanent CDN uploads.
        </div>
      )}

      {/* Upload & External URL Panels */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-line bg-surface p-5">
          <h3 className="flex items-center gap-2 text-sm font-bold text-ink">
            <Upload className="h-4 w-4 text-accent" />
            <span>Upload File (JPG, PNG, WebP, GIF, PDF · max 3.2 MB)</span>
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-lg border border-line bg-surface-2 px-3 py-2 text-xs text-ink focus:border-accent focus:outline-none"
            >
              <option value="general">general</option>
              <option value="profile">profile</option>
              <option value="projects">projects</option>
              <option value="design">design</option>
              <option value="organizations">organizations</option>
              <option value="awards">awards</option>
              <option value="docs">docs (PDF)</option>
            </select>
            <input
              type="text"
              value={altEn}
              onChange={(e) => setAltEn(e.target.value)}
              placeholder="Alt text (EN)"
              className="rounded-lg border border-line bg-surface-2 px-3 py-2 text-xs text-ink focus:border-accent focus:outline-none"
            />
            <input
              type="text"
              value={altId}
              onChange={(e) => setAltId(e.target.value)}
              placeholder="Alt text (ID)"
              className="rounded-lg border border-line bg-surface-2 px-3 py-2 text-xs text-ink focus:border-accent focus:outline-none"
            />
          </div>

          <input
            ref={fileRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif,application/pdf"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileRef.current?.click()}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-accent-border bg-accent-soft px-4 py-4 text-xs font-semibold text-accent transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {uploading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Uploading...</span>
              </>
            ) : (
              <>
                <Upload className="h-4 w-4" />
                <span>Choose Image or PDF to Upload</span>
              </>
            )}
          </button>
        </div>

        <div className="rounded-2xl border border-line bg-surface p-5">
          <h3 className="flex items-center gap-2 text-sm font-bold text-ink">
            <Link2 className="h-4 w-4 text-accent" />
            <span>Add External Image / PDF URL</span>
          </h3>
          <div className="mt-4 space-y-2.5">
            <input
              type="text"
              value={extUrl}
              onChange={(e) => setExtUrl(e.target.value)}
              placeholder="https://... or /docs/CV_Nurul_Hidayah.pdf"
              className="w-full rounded-lg border border-line bg-surface-2 px-3 py-2 font-mono text-xs text-ink focus:border-accent focus:outline-none"
            />
            <input
              type="text"
              value={extName}
              onChange={(e) => setExtName(e.target.value)}
              placeholder="Display name (optional)"
              className="w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-xs text-ink focus:border-accent focus:outline-none"
            />
            <button
              type="button"
              disabled={addingUrl}
              onClick={handleAddUrl}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-xs font-semibold text-surface transition-colors hover:bg-accent hover:text-white disabled:opacity-60"
            >
              {addingUrl ? <Loader2 className="h-4 w-4 animate-spin" /> : <Link2 className="h-4 w-4" />}
              <span>Save URL to Library</span>
            </button>
          </div>
        </div>
      </div>

      {error && (
        <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-xs font-medium text-red-600 dark:text-red-400">
          {error}
        </p>
      )}

      {/* Library Grid */}
      <div>
        <h3 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
          Library Assets ({assets.length})
        </h3>
        {assets.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-line bg-surface p-10 text-center text-xs text-muted">
            No media uploaded yet. Upload a photo or add an external URL above to assign it to any
            portfolio slot.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {assets.map((asset) => {
              const isPdf = asset.mime_type === 'application/pdf' || asset.url.toLowerCase().endsWith('.pdf');
              const selectedSlot = targetSlotMap[asset.id] ?? '';
              return (
                <div
                  key={asset.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-sm"
                >
                  <div className="border-b border-line bg-surface-2 p-2">
                    {isPdf ? (
                      <div className="flex aspect-[16/10] flex-col items-center justify-center rounded-xl border border-line bg-surface text-accent">
                        <FileText className="h-8 w-8" />
                        <span className="mt-1 font-mono text-[10px] font-semibold">PDF</span>
                      </div>
                    ) : (
                      <SmartImage
                        src={asset.url}
                        alt={asset.alt_en || asset.filename}
                        placeholderLabel={asset.filename}
                        aspectRatio="16/10"
                        className="rounded-xl border border-line"
                      />
                    )}
                  </div>

                  <div className="flex flex-1 flex-col gap-3 p-3.5">
                    <div>
                      <p className="truncate text-xs font-bold text-ink">{asset.filename}</p>
                      <p className="font-mono text-[10px] text-muted">
                        {asset.category} · {formatBytes(asset.size_bytes)}
                      </p>
                    </div>

                    {/* 1-Click Assign to Slot */}
                    <div className="flex gap-1.5">
                      <select
                        value={selectedSlot}
                        onChange={(e) =>
                          setTargetSlotMap((m) => ({ ...m, [asset.id]: e.target.value }))
                        }
                        className="min-w-0 flex-1 rounded-lg border border-line bg-surface-2 px-2 py-1.5 text-[11px] text-ink focus:border-accent focus:outline-none"
                      >
                        <option value="">Assign to slot...</option>
                        {slotOptions.map((o) => (
                          <option key={o.key} value={o.key}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        disabled={!selectedSlot}
                        onClick={() => assignToSlot(asset.url, selectedSlot)}
                        className="rounded-lg bg-accent px-2.5 py-1.5 text-[11px] font-semibold text-white disabled:opacity-40"
                      >
                        Use
                      </button>
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-2.5">
                      <button
                        type="button"
                        onClick={() => handleCopy(asset)}
                        className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface-2 px-2.5 py-1 font-mono text-[10px] text-ink hover:border-accent-border hover:text-accent"
                      >
                        {copiedId === asset.id ? (
                          <>
                            <Check className="h-3 w-3 text-accent" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>Copy URL</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(asset)}
                        aria-label="Delete asset"
                        className="inline-flex items-center gap-1 rounded-lg border border-red-500/20 bg-red-500/5 px-2.5 py-1 font-mono text-[10px] text-red-600 hover:bg-red-500/15 dark:text-red-400"
                      >
                        <Trash2 className="h-3 w-3" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

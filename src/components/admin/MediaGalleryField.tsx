import { useRef, useState, type ChangeEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ImagePlus,
  Link2,
  Loader2,
  Trash2,
  Upload,
} from 'lucide-react';
import { isVideoMedia } from '../../lib/mediaUpload';
import type { MediaSlot } from '../../types/portfolio';
import { SmartImage } from '../SmartImage';
import type { DirectUploadFn } from './MediaSlotField';

interface MediaGalleryFieldProps {
  label: string;
  photos: MediaSlot[];
  defaultAspectRatio?: string;
  category: string;
  baseLabel: string;
  onChange: (next: MediaSlot[]) => void;
  onOpenPicker: (onSelect: (url: string, mimeType?: string) => void) => void;
  onDirectUpload: DirectUploadFn;
}

export function MediaGalleryField({
  label,
  photos,
  defaultAspectRatio = '16/10',
  category,
  baseLabel,
  onChange,
  onOpenPicker,
  onDirectUpload,
}: MediaGalleryFieldProps) {
  const multiFileRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [replacingIdx, setReplacingIdx] = useState<number | null>(null);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const [urlDraft, setUrlDraft] = useState('');

  const realCount = photos.filter((p) => Boolean(p.src?.trim())).length;
  const statusBadge =
    realCount === 0
      ? { text: '0 media (Dummy)', cls: 'border-line bg-surface text-muted' }
      : realCount === 1
        ? { text: '1 media (Statis)', cls: 'border-line bg-surface text-ink' }
        : {
            text: `${realCount} media (Auto-switch 5 dtk)`,
            cls: 'border-accent-border bg-accent-soft text-accent',
          };

  const makeSlot = (url: string, idx: number, name?: string, mimeType?: string): MediaSlot => {
    const isVideo = mimeType?.startsWith('video/') || isVideoMedia(url);
    return {
      src: url,
      alt: {
        en: name || `${baseLabel} ${idx + 1}`,
        id: name || `${baseLabel} ${idx + 1}`,
      },
      placeholderLabel: `${baseLabel} ${idx + 1}`,
      aspectRatio: defaultAspectRatio,
      mediaType: isVideo ? 'video' : 'image',
    };
  };

  const appendUrls = (items: Array<{ url: string; filename?: string; mimeType?: string }>) => {
    if (items.length === 0) return;
    // If current list only contains empty dummy slot(s), replace them cleanly
    const existingReal = photos.filter((p) => Boolean(p.src?.trim()));
    const nextSlots = [
      ...existingReal,
      ...items.map((it, i) => makeSlot(it.url, existingReal.length + i, it.filename, it.mimeType)),
    ];
    onChange(nextSlots);
  };

  const handleMultiUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    setUploading(true);
    try {
      const results = await onDirectUpload(files, category);
      appendUrls(results);
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleReplaceFile = async (idx: number, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setReplacingIdx(idx);
    try {
      const results = await onDirectUpload([file], category);
      if (results[0]) {
        const isVideo = results[0].mimeType?.startsWith('video/') || isVideoMedia(results[0].url);
        onChange(
          photos.map((p, i) =>
            i === idx ? { ...p, src: results[0].url, mediaType: isVideo ? 'video' : 'image' } : p
          )
        );
      }
    } finally {
      setReplacingIdx(null);
      e.target.value = '';
    }
  };

  const handleAddUrl = () => {
    const trimmed = urlDraft.trim();
    if (
      !trimmed ||
      !(trimmed.startsWith('https://') || trimmed.startsWith('http://') || trimmed.startsWith('/'))
    ) {
      return;
    }
    appendUrls([{ url: trimmed }]);
    setUrlDraft('');
    setShowUrlInput(false);
  };

  const movePhoto = (idx: number, delta: -1 | 1) => {
    const target = idx + delta;
    if (target < 0 || target >= photos.length) return;
    const copy = [...photos];
    const [item] = copy.splice(idx, 1);
    copy.splice(target, 0, item);
    onChange(copy);
  };

  const removePhoto = (idx: number) => {
    onChange(photos.filter((_, i) => i !== idx));
  };

  return (
    <div className="rounded-2xl border border-line bg-surface-2 p-3.5">
      {/* Header & Inline Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
            {label} ({defaultAspectRatio})
          </span>
          <span
            className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold ${statusBadge.cls}`}
          >
            {statusBadge.text}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <input
            ref={multiFileRef}
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm,video/quicktime"
            onChange={handleMultiUpload}
            className="hidden"
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => multiFileRef.current?.click()}
            className="inline-flex items-center gap-1 rounded-lg bg-accent px-2.5 py-1 font-mono text-[10px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {uploading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Upload className="h-3 w-3" />}
            <span>{uploading ? 'Uploading...' : '+ Upload Foto / Video'}</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenPicker((url, mimeType) => appendUrls([{ url, mimeType }]))}
            className="inline-flex items-center gap-1 rounded-lg border border-accent-border bg-accent-soft px-2 py-1 font-mono text-[10px] font-semibold text-accent hover:opacity-85"
          >
            <ImagePlus className="h-3 w-3" />
            <span>+ Library</span>
          </button>

          <button
            type="button"
            onClick={() => setShowUrlInput((v) => !v)}
            className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-2 py-1 font-mono text-[10px] text-ink hover:border-accent-border hover:text-accent"
          >
            <Link2 className="h-3 w-3" />
            <span>+ URL</span>
          </button>
        </div>
      </div>

      {/* Inline URL quick-add */}
      {showUrlInput && (
        <div className="mt-2.5 flex gap-2">
          <input
            type="text"
            value={urlDraft}
            onChange={(e) => setUrlDraft(e.target.value)}
            placeholder="https://... or /images/..."
            className="min-w-0 flex-1 rounded-lg border border-line bg-surface px-3 py-1.5 font-mono text-xs text-ink focus:border-accent focus:outline-none"
          />
          <button
            type="button"
            onClick={handleAddUrl}
            className="rounded-lg bg-ink px-3 py-1.5 text-xs font-semibold text-surface hover:bg-accent hover:text-white"
          >
            Add
          </button>
        </div>
      )}

      {/* Thumbnails Strip */}
      {photos.length === 0 ? (
        <p className="mt-3 rounded-xl border border-dashed border-line bg-surface/60 px-3 py-4 text-center text-[11px] text-muted">
          Belum ada foto. Klik <strong>+ Upload Foto</strong> (bisa pilih banyak file sekaligus).
          Jika lebih dari 1 foto, tampilan otomatis berganti setiap 5 detik.
        </p>
      ) : (
        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
          {photos.map((photo, idx) => (
            <div
              key={`${idx}-${photo.placeholderLabel}`}
              className="flex flex-col overflow-hidden rounded-xl border border-line bg-surface p-1.5"
            >
              <SmartImage
                src={photo.src}
                alt={photo.alt.en || photo.placeholderLabel}
                placeholderLabel={photo.placeholderLabel}
                aspectRatio={defaultAspectRatio}
                mediaType={photo.mediaType}
                compact
                className="rounded-lg border border-line"
              />
              <div className="mt-1.5 flex items-center justify-between gap-1">
                <div className="flex items-center gap-0.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => movePhoto(idx, -1)}
                    aria-label="Move left"
                    className="rounded border border-line bg-surface-2 p-1 text-ink hover:border-accent-border disabled:opacity-30"
                  >
                    <ArrowLeft className="h-3 w-3" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === photos.length - 1}
                    onClick={() => movePhoto(idx, 1)}
                    aria-label="Move right"
                    className="rounded border border-line bg-surface-2 p-1 text-ink hover:border-accent-border disabled:opacity-30"
                  >
                    <ArrowRight className="h-3 w-3" />
                  </button>
                </div>

                <div className="flex items-center gap-0.5">
                  <label
                    title="Replace photo"
                    className="cursor-pointer rounded border border-accent-border bg-accent-soft p-1 text-accent hover:opacity-80"
                  >
                    {replacingIdx === idx ? (
                      <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                      <Upload className="h-3 w-3" />
                    )}
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/webm,video/quicktime"
                      onChange={(e) => void handleReplaceFile(idx, e)}
                      className="hidden"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => removePhoto(idx)}
                    aria-label="Remove photo"
                    className="rounded border border-red-500/20 bg-red-500/5 p-1 text-red-600 hover:bg-red-500/15 dark:text-red-400"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

import { useRef, useState, type ChangeEvent } from 'react';
import { ImagePlus, Loader2, RotateCcw, Upload } from 'lucide-react';
import type { MediaSlot } from '../../types/portfolio';
import { SmartImage } from '../SmartImage';

export type DirectUploadFn = (
  files: File[],
  category: string
) => Promise<Array<{ url: string; filename: string; mimeType?: string }>>;

interface MediaSlotFieldProps {
  label: string;
  slot: MediaSlot;
  category?: string;
  onChange: (next: MediaSlot) => void;
  onOpenPicker: (onSelect: (url: string, mimeType?: string) => void) => void;
  onDirectUpload: DirectUploadFn;
  acceptPdf?: boolean;
  allowVideo?: boolean;
}

export function MediaSlotField({
  label,
  slot,
  category = 'general',
  onChange,
  onOpenPicker,
  onDirectUpload,
  acceptPdf = false,
  allowVideo = false,
}: MediaSlotFieldProps) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const results = await onDirectUpload([file], category);
      if (results[0]) {
        onChange({
          ...slot,
          src: results[0].url,
          mediaType: results[0].mimeType?.startsWith('video/') ? 'video' : 'image',
        });
      }
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="rounded-2xl border border-line bg-surface-2 p-3.5">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
          {label} ({slot.aspectRatio})
        </span>
        <div className="flex flex-wrap items-center gap-1.5">
          <input
            ref={fileRef}
            type="file"
            accept={[
              'image/jpeg,image/png,image/webp,image/gif',
              acceptPdf ? 'application/pdf' : '',
              allowVideo ? 'video/mp4,video/webm,video/quicktime' : '',
            ]
              .filter(Boolean)
              .join(',')}
            onChange={handleFile}
            className="hidden"
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1 rounded-lg bg-accent px-2.5 py-1 font-mono text-[10px] font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {uploading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Upload className="h-3 w-3" />}
            <span>{uploading ? 'Uploading...' : 'Upload'}</span>
          </button>
          <button
            type="button"
            onClick={() =>
              onOpenPicker((url, mimeType) =>
                onChange({
                  ...slot,
                  src: url,
                  mediaType: mimeType?.startsWith('video/') ? 'video' : 'image',
                })
              )
            }
            className="inline-flex items-center gap-1 rounded-lg border border-accent-border bg-accent-soft px-2 py-1 font-mono text-[10px] font-semibold text-accent transition-opacity hover:opacity-85"
          >
            <ImagePlus className="h-3 w-3" />
            <span>Library</span>
          </button>
          {slot.src && (
            <button
              type="button"
              onClick={() => onChange({ ...slot, src: '' })}
              title="Reset to dummy placeholder"
              className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-2 py-1 font-mono text-[10px] text-muted hover:text-ink"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Dummy</span>
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[96px_1fr] sm:items-center">
        <div className="w-full max-w-[110px] overflow-hidden rounded-xl border border-line bg-surface">
          <SmartImage
            src={slot.src}
            alt={slot.alt.en || slot.placeholderLabel}
            placeholderLabel={slot.placeholderLabel}
            aspectRatio={slot.aspectRatio || '4/3'}
            mediaType={slot.mediaType}
            compact
          />
        </div>
        <div className="space-y-2">
          <input
            type="text"
            value={slot.src}
            onChange={(e) => onChange({ ...slot, src: e.target.value })}
            placeholder="Upload langsung di atas, pilih Library, atau paste URL"
            className="w-full rounded-lg border border-line bg-surface px-3 py-2 font-mono text-xs text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none"
          />
          <input
            type="text"
            value={slot.placeholderLabel}
            onChange={(e) => onChange({ ...slot, placeholderLabel: e.target.value })}
            placeholder="Dummy slot label"
            className="w-full rounded-lg border border-line bg-surface px-3 py-1.5 text-xs text-muted focus:border-accent focus:outline-none focus:text-ink"
          />
        </div>
      </div>
    </div>
  );
}

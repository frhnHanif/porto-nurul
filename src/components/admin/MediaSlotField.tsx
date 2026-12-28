import { ImagePlus, RotateCcw } from 'lucide-react';
import type { MediaSlot } from '../../types/portfolio';
import { SmartImage } from '../SmartImage';

interface MediaSlotFieldProps {
  label: string;
  slot: MediaSlot;
  onChange: (next: MediaSlot) => void;
  onOpenPicker: (onSelect: (url: string) => void) => void;
}

export function MediaSlotField({ label, slot, onChange, onOpenPicker }: MediaSlotFieldProps) {
  return (
    <div className="rounded-2xl border border-line bg-surface-2 p-3.5">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
          {label} ({slot.aspectRatio})
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onOpenPicker((url) => onChange({ ...slot, src: url }))}
            className="inline-flex items-center gap-1 rounded-lg border border-accent-border bg-accent-soft px-2 py-1 font-mono text-[10px] font-semibold text-accent transition-opacity hover:opacity-85"
          >
            <ImagePlus className="h-3 w-3" />
            <span>Pick Media</span>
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
            compact
          />
        </div>
        <div className="space-y-2">
          <input
            type="text"
            value={slot.src}
            onChange={(e) => onChange({ ...slot, src: e.target.value })}
            placeholder="Paste image URL or pick from Media Library (empty = dummy)"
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

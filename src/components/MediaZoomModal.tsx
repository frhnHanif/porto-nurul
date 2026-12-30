import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { MediaSlot } from '../types/portfolio';
import { SmartImage } from './SmartImage';

interface MediaZoomModalProps {
  open: boolean;
  onClose: () => void;
  photos: MediaSlot[];
  initialIndex?: number;
  title?: string;
  subtitle?: string;
}

export function MediaZoomModal({
  open,
  onClose,
  photos,
  initialIndex = 0,
  title,
  subtitle,
}: MediaZoomModalProps) {
  const { t, loc } = useLanguage();
  const items = useMemo(() => photos.filter((p) => Boolean(p?.src?.trim())), [photos]);
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => {
    if (open) {
      setIndex(items.length > 0 ? Math.min(Math.max(0, initialIndex), items.length - 1) : 0);
    }
  }, [open, initialIndex, items.length]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
      if (items.length > 1 && e.key === 'ArrowLeft') {
        setIndex((i) => (i - 1 + items.length) % items.length);
      }
      if (items.length > 1 && e.key === 'ArrowRight') {
        setIndex((i) => (i + 1) % items.length);
      }
    };

    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown, true);
    };
  }, [open, items.length, onClose]);

  if (!open || items.length === 0 || typeof document === 'undefined') return null;

  const current = items[index % items.length];
  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setIndex((i) => (i + 1) % items.length);

  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title || loc(current.alt)}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-md"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="animate-fade-up relative z-10 flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-surface shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-3.5 sm:px-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              {title && (
                <h3 className="truncate text-sm font-bold text-ink sm:text-base">{title}</h3>
              )}
              {items.length > 1 && (
                <span className="rounded-md border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-semibold text-accent">
                  {index + 1} / {items.length}
                </span>
              )}
            </div>
            {(subtitle || current.placeholderLabel) && (
              <p className="mt-0.5 truncate font-mono text-[11px] text-muted">
                {subtitle || current.placeholderLabel}
              </p>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={current.src}
              target="_blank"
              rel="noopener noreferrer"
              title="Open original file"
              aria-label="Open original file"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-line bg-surface-2 px-3 font-mono text-[11px] font-medium text-ink transition-colors hover:border-accent-border hover:text-accent"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Original</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label={t.archive.closeModal}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-surface-2 text-ink transition-colors hover:border-accent-border hover:text-accent"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Full-Size Media Stage */}
        <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-black/90 p-2 sm:p-4">
          <div className="flex h-full max-h-[74vh] w-full items-center justify-center">
            <SmartImage
              src={current.src}
              alt={loc(current.alt)}
              placeholderLabel={current.placeholderLabel}
              fit="contain"
              mediaType={current.mediaType}
              videoControls
              className="max-h-[74vh] w-full !bg-transparent"
              imgClassName="max-h-[74vh] w-auto max-w-full mx-auto rounded-lg"
            />
          </div>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label={t.archive.prevImage}
                className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white shadow-lg backdrop-blur-sm transition-colors hover:bg-accent"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label={t.archive.nextImage}
                className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white shadow-lg backdrop-blur-sm transition-colors hover:bg-accent"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Thumbnail Strip when >1 photo */}
        {items.length > 1 && (
          <div className="flex items-center justify-center gap-2 overflow-x-auto border-t border-line bg-surface px-4 py-3">
            {items.map((item, idx) => (
              <button
                key={`${item.src}-${idx}`}
                type="button"
                onClick={() => setIndex(idx)}
                aria-label={`Photo ${idx + 1}`}
                className={`w-16 shrink-0 overflow-hidden rounded-lg border transition-all ${
                  idx === index
                    ? 'border-accent ring-2 ring-accent-soft'
                    : 'border-line opacity-60 hover:opacity-100'
                }`}
              >
                <SmartImage
                  src={item.src}
                  alt={loc(item.alt)}
                  placeholderLabel={`${idx + 1}`}
                  aspectRatio="4/3"
                  mediaType={item.mediaType}
                  compact
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}

import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { DesignWorkItem } from '../types/portfolio';
import { SmartImage } from './SmartImage';

interface LightboxProps {
  work: DesignWorkItem | null;
  onClose: () => void;
}

export function Lightbox({ work, onClose }: LightboxProps) {
  const { t, loc } = useLanguage();
  const [index, setIndex] = useState(0);

  const frames = useMemo(() => {
    if (!work) return [];
    return [work.cover, ...work.gallery];
  }, [work]);

  useEffect(() => {
    setIndex(0);
  }, [work]);

  useEffect(() => {
    if (!work) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && frames.length > 1) {
        setIndex((i) => (i - 1 + frames.length) % frames.length);
      }
      if (e.key === 'ArrowRight' && frames.length > 1) {
        setIndex((i) => (i + 1) % frames.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [work, frames.length, onClose]);

  if (!work || frames.length === 0) return null;

  const current = frames[index % frames.length];
  const prev = () => setIndex((i) => (i - 1 + frames.length) % frames.length);
  const next = () => setIndex((i) => (i + 1) % frames.length);

  return (
    <div
      className="fixed inset-0 z-[150] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
    >
      <div className="absolute inset-0 bg-black/75 backdrop-blur-md" onClick={onClose} />

      <div className="animate-fade-up relative z-10 max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-line bg-surface p-5 shadow-2xl sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-accent">
                {loc(work.categoryLabel)}
              </span>
              <span className="font-mono text-xs text-muted">{work.year}</span>
            </div>
            <h3 id="lightbox-title" className="mt-2 text-lg font-bold text-ink sm:text-xl">
              {loc(work.title)}
            </h3>
            <p className="text-xs font-medium text-muted">{work.client}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.archive.closeModal}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-2 text-ink transition-colors hover:border-accent-border hover:text-accent"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Main Image Frame */}
        <div className="relative mt-5 overflow-hidden rounded-2xl border border-line bg-surface-2 p-2">
          <SmartImage
            src={current.src}
            alt={loc(current.alt)}
            placeholderLabel={current.placeholderLabel}
            aspectRatio="16/10"
            fit="contain"
            mediaType={current.mediaType}
            videoControls
            className="rounded-xl border border-line"
          />

          {frames.length > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label={t.archive.prevImage}
                className="absolute left-4 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-surface/90 text-ink shadow-md backdrop-blur-sm transition-colors hover:border-accent-border hover:text-accent"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label={t.archive.nextImage}
                className="absolute right-4 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-surface/90 text-ink shadow-md backdrop-blur-sm transition-colors hover:border-accent-border hover:text-accent"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Frame thumbnails + info */}
        <div className="mt-5 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="text-sm leading-relaxed text-muted">{loc(work.description)}</p>
            <ul className="space-y-1 text-xs text-ink">
              {work.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{loc(h)}</span>
                </li>
              ))}
            </ul>
          </div>

          {frames.length > 1 && (
            <div className="flex shrink-0 items-center gap-2">
              {frames.map((frame, idx) => (
                <button
                  key={`${work.id}-thumb-${idx}`}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={frame.placeholderLabel}
                  className={`w-14 overflow-hidden rounded-lg border transition-all ${
                    idx === index
                      ? 'border-accent ring-2 ring-accent-soft'
                      : 'border-line opacity-65 hover:opacity-100'
                  }`}
                >
                  <SmartImage
                    src={frame.src}
                    alt={loc(frame.alt)}
                    placeholderLabel={`${idx + 1}`}
                    aspectRatio="4/3"
                    mediaType={frame.mediaType}
                    compact
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

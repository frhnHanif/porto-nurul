import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { MediaSlot } from '../types/portfolio';
import { SmartImage } from './SmartImage';

export function resolveMediaList(primary?: MediaSlot, extra?: MediaSlot[]): MediaSlot[] {
  const list: MediaSlot[] = [];
  if (primary) list.push(primary);
  if (Array.isArray(extra)) list.push(...extra);
  return list;
}

interface AutoSwitchImageProps {
  photos: MediaSlot[];
  intervalMs?: number;
  aspectRatio?: string;
  className?: string;
  imgClassName?: string;
  fit?: 'cover' | 'contain';
  compact?: boolean;
  showControls?: boolean;
  priority?: boolean;
  fallbackLabel?: string;
}

export function AutoSwitchImage({
  photos,
  intervalMs = 5000,
  aspectRatio,
  className = '',
  imgClassName = '',
  fit = 'cover',
  compact = false,
  showControls = false,
  priority = false,
  fallbackLabel = 'Media Slot',
}: AutoSwitchImageProps) {
  const { loc } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const realPhotos = useMemo(
    () => photos.filter((p) => Boolean(p?.src?.trim())),
    [photos]
  );

  const count = realPhotos.length;
  const safeIndex = count > 0 ? activeIndex % count : 0;

  useEffect(() => {
    if (count > 0 && activeIndex >= count) {
      setActiveIndex(0);
    }
  }, [count, activeIndex]);

  useEffect(() => {
    if (count <= 1 || paused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [count, paused, intervalMs]);

  // 0 real photos -> single static dummy placeholder
  if (count === 0) {
    const dummy = photos[0];
    return (
      <SmartImage
        src=""
        alt={dummy ? loc(dummy.alt) : fallbackLabel}
        placeholderLabel={dummy?.placeholderLabel || fallbackLabel}
        aspectRatio={aspectRatio ?? dummy?.aspectRatio}
        className={className}
        imgClassName={imgClassName}
        fit={fit}
        compact={compact}
        priority={priority}
      />
    );
  }

  // 1 real photo -> single static image (no timer, no indicators)
  if (count === 1) {
    const only = realPhotos[0];
    return (
      <SmartImage
        src={only.src}
        alt={loc(only.alt)}
        placeholderLabel={only.placeholderLabel}
        aspectRatio={aspectRatio ?? only.aspectRatio}
        className={className}
        imgClassName={imgClassName}
        fit={fit}
        compact={compact}
        priority={priority}
      />
    );
  }

  // >1 real photos -> single frame auto-switching every 5s
  return (
    <div
      className={`group/autoswitch relative overflow-hidden bg-surface-2 ${className}`}
      style={aspectRatio ? { aspectRatio } : undefined}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {realPhotos.map((photo, idx) => {
        const isActive = idx === safeIndex;
        return (
          <div
            key={`${photo.src}-${idx}`}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              isActive ? 'z-10 opacity-100' : 'z-0 opacity-0 pointer-events-none'
            }`}
          >
            <SmartImage
              src={photo.src}
              alt={loc(photo.alt)}
              placeholderLabel={photo.placeholderLabel}
              className="h-full w-full"
              imgClassName={imgClassName}
              fit={fit}
              compact={compact}
              priority={priority && idx === 0}
            />
          </div>
        );
      })}

      {/* Prev/Next controls (optional, shown on hover/focus) */}
      {showControls && !compact && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((prev) => (prev - 1 + count) % count);
            }}
            aria-label="Previous photo"
            className="absolute left-2.5 top-1/2 z-20 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-surface/85 text-ink opacity-0 shadow-sm backdrop-blur-sm transition-all hover:border-accent-border hover:text-accent focus:opacity-100 group-hover/autoswitch:opacity-100"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((prev) => (prev + 1) % count);
            }}
            aria-label="Next photo"
            className="absolute right-2.5 top-1/2 z-20 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-surface/85 text-ink opacity-0 shadow-sm backdrop-blur-sm transition-all hover:border-accent-border hover:text-accent focus:opacity-100 group-hover/autoswitch:opacity-100"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </>
      )}

      {/* Subtle dot indicators + optional count */}
      <div className="pointer-events-none absolute inset-x-0 bottom-2 z-20 flex items-center justify-center gap-1.5 px-2">
        <div className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-black/45 px-2 py-1 backdrop-blur-sm">
          {realPhotos.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex(idx);
              }}
              aria-label={`Show photo ${idx + 1} of ${count}`}
              className={`rounded-full transition-all ${
                idx === safeIndex
                  ? compact
                    ? 'h-1 w-3 bg-white'
                    : 'h-1.5 w-4 bg-white'
                  : compact
                    ? 'h-1 w-1 bg-white/50 hover:bg-white/80'
                    : 'h-1.5 w-1.5 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
          {!compact && (
            <span className="ml-1 font-mono text-[9px] font-semibold text-white/90">
              {safeIndex + 1}/{count}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

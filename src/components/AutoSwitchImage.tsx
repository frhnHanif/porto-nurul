import { useEffect, useMemo, useRef, useState, type MouseEvent, type PointerEvent } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Pause } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { MediaSlot } from '../types/portfolio';
import { MediaZoomModal } from './MediaZoomModal';
import { SmartImage } from './SmartImage';

export function resolveMediaList(primary?: MediaSlot, extra?: MediaSlot[]): MediaSlot[] {
  const list: MediaSlot[] = [];
  if (primary) list.push(primary);
  if (Array.isArray(extra)) list.push(...extra);
  return list;
}

const HOLD_THRESHOLD_MS = 220;
const MOVE_CANCEL_PX = 10;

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
  interactive?: boolean;
  zoomable?: boolean;
  zoomTitle?: string;
  zoomSubtitle?: string;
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
  interactive = true,
  zoomable = true,
  zoomTitle,
  zoomSubtitle,
}: AutoSwitchImageProps) {
  const { lang, loc } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [isHoldVisual, setIsHoldVisual] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);

  const holdTimerRef = useRef<number | null>(null);
  const suppressClickRef = useRef(false);
  const gestureRef = useRef<{
    x: number;
    y: number;
    time: number;
    pointerId: number;
    moved: boolean;
  } | null>(null);

  const realPhotos = useMemo(
    () => photos.filter((p) => Boolean(p?.src?.trim())),
    [photos]
  );

  const count = realPhotos.length;
  const safeIndex = count > 0 ? activeIndex % count : 0;
  const canInteract = interactive && count > 1;
  const canZoom = zoomable && count > 0;

  const clearHoldTimer = () => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearHoldTimer();
  }, []);

  useEffect(() => {
    if (count > 0 && activeIndex >= count) {
      setActiveIndex(0);
    }
  }, [count, activeIndex]);

  // Reset the full 5s timer whenever safeIndex changes (tap / dot / arrow); pause on hover/hold/zoom
  useEffect(() => {
    if (count <= 1 || hovered || isPressed || zoomOpen) return;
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
  }, [count, safeIndex, hovered, isPressed, zoomOpen, intervalMs]);

  const isControlTarget = (target: EventTarget | null) =>
    target instanceof Element && Boolean(target.closest('[data-autoswitch-control]'));

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (!canInteract || isControlTarget(e.target)) return;
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    gestureRef.current = {
      x: e.clientX,
      y: e.clientY,
      time: Date.now(),
      pointerId: e.pointerId,
      moved: false,
    };
    setIsPressed(true);
    clearHoldTimer();
    holdTimerRef.current = window.setTimeout(() => {
      setIsHoldVisual(true);
    }, HOLD_THRESHOLD_MS);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const g = gestureRef.current;
    if (!g || g.pointerId !== e.pointerId) return;
    if (Math.hypot(e.clientX - g.x, e.clientY - g.y) >= MOVE_CANCEL_PX) {
      g.moved = true;
      clearHoldTimer();
      setIsHoldVisual(false);
    }
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    const g = gestureRef.current;
    clearHoldTimer();
    setIsPressed(false);
    setIsHoldVisual(false);
    gestureRef.current = null;

    if (!canInteract || !g || g.pointerId !== e.pointerId || isControlTarget(e.target)) {
      return;
    }

    const elapsed = Date.now() - g.time;
    if (!g.moved) {
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 250);
      if (elapsed < HOLD_THRESHOLD_MS) {
        setActiveIndex((prev) => (prev + 1) % count);
      }
    }
  };

  const handlePointerCancel = () => {
    clearHoldTimer();
    gestureRef.current = null;
    setIsPressed(false);
    setIsHoldVisual(false);
  };

  const handleContainerClick = (e: MouseEvent<HTMLDivElement>) => {
    if (suppressClickRef.current) {
      e.stopPropagation();
      suppressClickRef.current = false;
    }
  };

  const openZoom = (e: MouseEvent) => {
    e.stopPropagation();
    setZoomOpen(true);
  };

  // 0 real photos -> single static dummy placeholder (not zoomable)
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

  // 1 real photo -> single static image; click anywhere to open full-size popup if zoomable
  if (count === 1) {
    const only = realPhotos[0];
    if (!canZoom) {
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
          mediaType={only.mediaType}
        />
      );
    }

    return (
      <>
        <div
          role="button"
          tabIndex={0}
          onClick={openZoom}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              e.stopPropagation();
              setZoomOpen(true);
            }
          }}
          aria-label={`Enlarge ${zoomTitle || loc(only.alt)}`}
          className={`group/zoom relative cursor-zoom-in overflow-hidden bg-surface-2 ${className}`}
          style={aspectRatio ? { aspectRatio } : undefined}
        >
          <SmartImage
            src={only.src}
            alt={loc(only.alt)}
            placeholderLabel={only.placeholderLabel}
            className="h-full w-full"
            imgClassName={`${imgClassName} transition-transform duration-300 group-hover/zoom:scale-[1.03]`}
            fit={fit}
            compact={compact}
            priority={priority}
            mediaType={only.mediaType}
          />
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute right-2 top-2 z-20 inline-flex items-center justify-center rounded-lg bg-black/55 text-white backdrop-blur-sm transition-opacity ${
              compact ? 'h-6 w-6 opacity-90' : 'h-7 w-7 opacity-80 group-hover/zoom:opacity-100'
            }`}
          >
            <Maximize2 className={compact ? 'h-3 w-3' : 'h-3.5 w-3.5'} />
          </span>
        </div>

        <MediaZoomModal
          open={zoomOpen}
          onClose={() => setZoomOpen(false)}
          photos={realPhotos}
          initialIndex={0}
          title={zoomTitle || loc(only.alt)}
          subtitle={zoomSubtitle}
        />
      </>
    );
  }

  // >1 real photos -> 1 frame, auto-switch 5s, tap to advance, hold to pause, zoom icon for popup
  return (
    <>
      <div
        className={`group/autoswitch relative overflow-hidden bg-surface-2 ${
          canInteract ? 'cursor-pointer select-none touch-pan-y' : ''
        } ${className}`}
        style={aspectRatio ? { aspectRatio } : undefined}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => {
          setHovered(false);
          handlePointerCancel();
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onClick={handleContainerClick}
        onContextMenu={(e) => {
          if (canInteract) e.preventDefault();
        }}
      >
        {realPhotos.map((photo, idx) => {
          const isActive = idx === safeIndex;
          return (
            <div
              key={`${photo.src}-${idx}`}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
                isActive ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0'
              }`}
            >
              <SmartImage
                src={photo.src}
                alt={loc(photo.alt)}
                placeholderLabel={photo.placeholderLabel}
                className="pointer-events-none h-full w-full"
                imgClassName={imgClassName}
                fit={fit}
                compact={compact}
                priority={priority && idx === 0}
                mediaType={photo.mediaType}
              />
            </div>
          );
        })}

        {/* Hold/Pause indicator badge (top-left so it never collides with Zoom button) */}
        {isHoldVisual && (
          <div className="pointer-events-none absolute left-2.5 top-2.5 z-30 inline-flex items-center gap-1 rounded-full bg-black/60 px-2.5 py-1 font-mono text-[10px] font-semibold text-white backdrop-blur-sm">
            <Pause className="h-3 w-3" />
            <span>{lang === 'id' ? 'Ditahan' : 'Paused'}</span>
          </div>
        )}

        {/* Zoom popup button (top-right) */}
        {canZoom && (
          <button
            type="button"
            data-autoswitch-control="true"
            onClick={openZoom}
            aria-label={`Enlarge ${zoomTitle || loc(realPhotos[safeIndex].alt)}`}
            title={lang === 'id' ? 'Perbesar' : 'Enlarge'}
            className={`absolute right-2 top-2 z-30 inline-flex items-center justify-center rounded-lg bg-black/55 text-white backdrop-blur-sm transition-all hover:bg-accent ${
              compact ? 'h-6 w-6 opacity-90' : 'h-8 w-8 opacity-85 hover:opacity-100'
            }`}
          >
            <Maximize2 className={compact ? 'h-3 w-3' : 'h-3.5 w-3.5'} />
          </button>
        )}

        {/* Prev/Next controls (optional, shown on hover/focus) */}
        {showControls && !compact && (
          <>
            <button
              type="button"
              data-autoswitch-control="true"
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
              data-autoswitch-control="true"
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
                data-autoswitch-control="true"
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

      {canZoom && (
        <MediaZoomModal
          open={zoomOpen}
          onClose={() => setZoomOpen(false)}
          photos={realPhotos}
          initialIndex={safeIndex}
          title={zoomTitle || loc(realPhotos[safeIndex].alt)}
          subtitle={zoomSubtitle}
        />
      )}
    </>
  );
}

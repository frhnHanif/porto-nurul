import { useEffect, useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { isVideoMedia } from '../lib/mediaUpload';

interface SmartImageProps {
  src?: string;
  alt: string;
  placeholderLabel: string;
  aspectRatio?: string;
  className?: string;
  imgClassName?: string;
  fit?: 'cover' | 'contain';
  compact?: boolean;
  priority?: boolean;
  mediaType?: 'image' | 'video';
  videoControls?: boolean;
}

export function SmartImage({
  src,
  alt,
  placeholderLabel,
  aspectRatio,
  className = '',
  imgClassName = '',
  fit = 'cover',
  compact = false,
  priority = false,
  mediaType,
  videoControls = false,
}: SmartImageProps) {
  const { t } = useLanguage();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  const trimmed = src?.trim() ?? '';
  const showPlaceholder = !trimmed || failed;
  const isVideo = !showPlaceholder && isVideoMedia(trimmed, mediaType);

  return (
    <div
      className={`relative overflow-hidden bg-surface-2 ${className}`}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      {showPlaceholder ? (
        <div className="dummy-grid flex h-full w-full flex-col items-center justify-center p-4 text-center">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent-soft via-transparent to-transparent" />
          <div className="relative z-10 flex flex-col items-center gap-2">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent-border bg-surface/80 text-accent shadow-sm backdrop-blur-sm">
              <ImageIcon className={compact ? 'h-4 w-4' : 'h-5 w-5'} strokeWidth={1.7} />
            </div>
            <div className="space-y-1">
              <p
                className={`font-semibold tracking-tight text-ink ${
                  compact ? 'text-[11px] leading-tight' : 'text-xs sm:text-sm'
                }`}
              >
                {placeholderLabel}
              </p>
              {!compact && (
                <div className="inline-flex flex-wrap items-center justify-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                  <span className="rounded border border-accent-border bg-accent-soft px-1.5 py-0.5 text-accent">
                    {t.common.dummyLabel}
                  </span>
                  {aspectRatio && (
                    <span className="rounded border border-line bg-surface/70 px-1.5 py-0.5">
                      {t.common.ratioLabel} {aspectRatio.replace('/', ':')}
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : isVideo ? (
        <>
          <video
            src={trimmed}
            autoPlay
            loop
            muted={!videoControls}
            controls={videoControls}
            playsInline
            preload="metadata"
            aria-label={alt}
            onError={() => setFailed(true)}
            className={`h-full w-full ${fit === 'contain' ? 'object-contain bg-black/5' : 'object-cover'} ${imgClassName}`}
          />
          {!videoControls && !compact && (
            <span className="pointer-events-none absolute left-2.5 top-2.5 z-10 rounded-md bg-black/55 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-sm">
              Video
            </span>
          )}
        </>
      ) : (
        <img
          src={trimmed}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          draggable={false}
          onError={() => setFailed(true)}
          className={`h-full w-full ${fit === 'contain' ? 'object-contain' : 'object-cover'} ${imgClassName}`}
        />
      )}
    </div>
  );
}

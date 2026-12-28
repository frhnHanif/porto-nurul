import { useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Sparkles } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import type { OrganizationItem } from '../types/portfolio';
import { ScrollReveal } from './ScrollReveal';
import { SmartImage } from './SmartImage';

function OrgPhotoDeck({ org }: { org: OrganizationItem }) {
  const { t, loc } = useLanguage();
  const [index, setIndex] = useState(0);
  const count = org.photos.length;

  if (count === 0) return null;

  const prev = () => setIndex((i) => (i - 1 + count) % count);
  const next = () => setIndex((i) => (i + 1) % count);

  return (
    <div className="flex flex-col items-center">
      <div className="relative h-[260px] w-full max-w-[420px] sm:h-[280px]">
        {org.photos.map((photo, idx) => {
          const offset = (idx - index + count) % count;
          if (offset > 2) return null;
          const isFront = offset === 0;
          const rot = offset === 0 ? 0 : offset === 1 ? 3.5 : -3.5;
          const tx = offset === 0 ? 0 : offset === 1 ? 10 : -10;
          const ty = offset * 8;
          const scale = 1 - offset * 0.05;
          const opacity = isFront ? 1 : 0.72 - offset * 0.14;

          return (
            <button
              key={`${org.id}-photo-${idx}`}
              type="button"
              onClick={next}
              style={{
                transform: `translate(${tx}px, ${ty}px) rotate(${rot}deg) scale(${scale})`,
                opacity,
                zIndex: 25 - offset * 5,
              }}
              className={`absolute inset-0 overflow-hidden rounded-2xl border bg-surface p-2 transition-all duration-300 ease-out ${
                isFront ? 'border-accent-border shadow-xl' : 'border-line shadow-md'
              }`}
            >
              <SmartImage
                src={photo.src}
                alt={loc(photo.alt)}
                placeholderLabel={photo.placeholderLabel}
                aspectRatio={photo.aspectRatio || '4/3'}
                className="h-full w-full rounded-xl border border-line"
              />
            </button>
          );
        })}
      </div>

      {count > 1 && (
        <div className="mt-6 flex items-center gap-3">
          <button
            type="button"
            onClick={prev}
            aria-label={t.organizations.prevPhoto}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-accent-border hover:text-accent"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="font-mono text-[11px] text-muted">
            {index + 1} {t.organizations.photoCounterOf} {count}
          </span>
          <button
            type="button"
            onClick={next}
            aria-label={t.organizations.nextPhoto}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-accent-border hover:text-accent"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}

export function Organizations() {
  const { content } = useContent();
  const { t, loc } = useLanguage();

  return (
    <section id="organizations" className="section-shell">
      <ScrollReveal>
        <div className="section-label">{t.organizations.eyebrow}</div>
        <h2 className="section-title">{t.organizations.title}</h2>
        <p className="section-desc">{t.organizations.description}</p>
      </ScrollReveal>

      <div className="mt-14 space-y-16 lg:space-y-20">
        {content.organizations.map((org, idx) => {
          const reverse = idx % 2 === 1;
          return (
            <ScrollReveal key={org.id} delay={80}>
              <article className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
                <div className={reverse ? 'lg:order-2' : ''}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-accent">
                      {loc(org.period)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-muted">
                      <MapPin className="h-3.5 w-3.5" />
                      <span>{org.location}</span>
                    </span>
                  </div>

                  <h3 className="mt-2 text-2xl font-bold tracking-tight text-ink">{org.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-accent">{loc(org.role)}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{loc(org.summary)}</p>

                  <div className="mt-5 rounded-2xl border border-accent-border bg-accent-soft p-4">
                    <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{t.organizations.achievementLabel}</span>
                    </div>
                    <p className="text-xs leading-relaxed text-ink sm:text-sm">
                      {loc(org.achievement)}
                    </p>
                  </div>
                </div>

                <div className={reverse ? 'lg:order-1' : ''}>
                  <OrgPhotoDeck org={org} />
                </div>
              </article>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}

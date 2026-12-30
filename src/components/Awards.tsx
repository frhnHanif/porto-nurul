import { useMemo, useState } from 'react';
import { Award, Trophy } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import { AutoSwitchImage, resolveMediaList } from './AutoSwitchImage';
import { ScrollReveal } from './ScrollReveal';

type TierFilter = 'all' | 'international' | 'national';

export function Awards() {
  const { content } = useContent();
  const { t, loc } = useLanguage();
  const [filter, setFilter] = useState<TierFilter>('all');

  const filteredAwards = useMemo(() => {
    if (filter === 'all') return content.awards;
    return content.awards.filter((a) => a.tier === filter);
  }, [content.awards, filter]);

  return (
    <section id="awards" className="section-shell">
      <ScrollReveal>
        <div className="section-label">{t.awards.eyebrow}</div>
        <h2 className="section-title">{t.awards.title}</h2>
        <p className="section-desc">{t.awards.description}</p>
      </ScrollReveal>

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-[340px_1fr] lg:items-start lg:gap-12">
        {/* Left: Awards Collage 1-Frame AutoSwitch */}
        <ScrollReveal delay={60}>
          <div className="mx-auto w-full max-w-[340px] lg:mx-0">
            <div className="overflow-hidden rounded-3xl border border-line bg-surface p-2 shadow-sm">
              <AutoSwitchImage
                photos={resolveMediaList(content.awardsCollage, content.awardsCollageGallery)}
                aspectRatio={content.awardsCollage.aspectRatio || '4/5'}
                showControls
                zoomable
                zoomTitle={t.awards.title}
                zoomSubtitle={content.profile.fullName}
                className="rounded-2xl border border-line"
              />
            </div>
          </div>
        </ScrollReveal>

        {/* Right: Filter + Awards List */}
        <ScrollReveal delay={120}>
          <div>
            <div className="mb-5 flex flex-wrap gap-2">
              {(['all', 'international', 'national'] as TierFilter[]).map((key) => {
                const label =
                  key === 'all'
                    ? `${t.awards.filterAll} (${content.awards.length})`
                    : key === 'international'
                      ? `${t.awards.filterInternational} (${
                          content.awards.filter((a) => a.tier === 'international').length
                        })`
                      : `${t.awards.filterNational} (${
                          content.awards.filter((a) => a.tier === 'national').length
                        })`;
                const active = filter === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setFilter(key)}
                    className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                      active
                        ? 'bg-accent text-white shadow-sm'
                        : 'border border-line bg-surface text-muted hover:border-accent-border hover:text-ink'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <div className="space-y-3">
              {filteredAwards.map((item) => {
                const isIntl = item.tier === 'international';
                const hasPhotos = Array.isArray(item.photos) && item.photos.length > 0;
                return (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface/90 p-4 shadow-sm transition-all hover:border-accent-border hover:shadow-md"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      {hasPhotos ? (
                        <div className="w-20 shrink-0 overflow-hidden rounded-xl border border-line bg-surface-2 sm:w-24">
                          <AutoSwitchImage
                            photos={item.photos!}
                            aspectRatio="4/3"
                            compact
                            zoomable
                            zoomTitle={loc(item.title)}
                            zoomSubtitle={`${item.event} · ${item.year}`}
                          />
                        </div>
                      ) : (
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                            isIntl
                              ? 'border-accent-border bg-accent-soft text-accent'
                              : 'border-line bg-surface-2 text-ink'
                          }`}
                        >
                          {isIntl ? <Trophy className="h-4 w-4" /> : <Award className="h-4 w-4" />}
                        </div>
                      )}
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold leading-snug text-ink sm:text-[15px]">
                          {loc(item.title)}
                        </h3>
                        <p className="mt-0.5 text-xs text-muted">{item.event}</p>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <span className="font-mono text-xs font-semibold text-ink">{item.year}</span>
                      <span
                        className={`rounded-md px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] ${
                          isIntl
                            ? 'bg-accent-soft text-accent'
                            : 'bg-surface-2 text-muted'
                        }`}
                      >
                        {isIntl ? t.awards.tierInternational : t.awards.tierNational}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

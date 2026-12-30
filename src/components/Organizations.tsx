import { MapPin, Sparkles } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import { AutoSwitchImage } from './AutoSwitchImage';
import { ScrollReveal } from './ScrollReveal';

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

                {/* Single clean editorial frame with 5s auto-switch when >1 photo */}
                <div className={`flex justify-center ${reverse ? 'lg:order-1' : ''}`}>
                  <div className="relative w-full max-w-[440px]">
                    <div
                      className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-full w-full rounded-2xl border border-line bg-surface-2"
                      aria-hidden="true"
                    />
                    <div className="relative overflow-hidden rounded-2xl border border-accent-border/60 bg-surface p-2 shadow-lg">
                      <AutoSwitchImage
                        photos={org.photos}
                        aspectRatio="4/3"
                        showControls
                        zoomable
                        zoomTitle={org.name}
                        zoomSubtitle={`${loc(org.role)} · ${loc(org.period)}`}
                        className="rounded-xl border border-line"
                      />
                    </div>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}

import { Award } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import { AutoSwitchImage } from './AutoSwitchImage';
import { ScrollReveal } from './ScrollReveal';

export function Trainings() {
  const { content } = useContent();
  const { t, loc } = useLanguage();

  return (
    <section id="trainings" className="section-shell">
      <ScrollReveal>
        <div className="section-label">{t.trainings.eyebrow}</div>
        <h2 className="section-title">{t.trainings.title}</h2>
        <p className="section-desc">{t.trainings.description}</p>
      </ScrollReveal>

      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {content.trainings.map((item, idx) => {
          const hasPhotos = Array.isArray(item.photos) && item.photos.length > 0;
          return (
            <ScrollReveal key={item.id} delay={Math.min(idx * 50, 200)}>
              <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface/90 shadow-sm backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-accent-border hover:shadow-md">
                {hasPhotos && (
                  <div className="border-b border-line bg-surface-2 p-2">
                    <AutoSwitchImage
                      photos={item.photos!}
                      aspectRatio="16/10"
                      showControls
                      zoomable
                      zoomTitle={item.title}
                      zoomSubtitle={`${item.issuer} · ${item.year}`}
                      className="rounded-xl border border-line"
                    />
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-accent-border bg-accent-soft text-accent">
                        <Award className="h-4 w-4" />
                      </div>
                      <span className="rounded-full border border-line bg-surface-2 px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted">
                        {item.year}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-bold leading-snug tracking-tight text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-accent">{item.issuer}</p>
                  </div>
                  <p className="mt-4 border-t border-line pt-3 text-xs leading-relaxed text-muted">
                    {loc(item.focus)}
                  </p>
                </div>
              </article>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}

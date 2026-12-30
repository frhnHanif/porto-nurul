import { MapPin } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import { AutoSwitchImage } from './AutoSwitchImage';
import { ScrollReveal } from './ScrollReveal';

export function Experience() {
  const { content } = useContent();
  const { t, loc } = useLanguage();

  return (
    <section id="experience" className="section-shell">
      <ScrollReveal>
        <div className="section-label">{t.experience.eyebrow}</div>
        <h2 className="section-title">{t.experience.title}</h2>
        <p className="section-desc">{t.experience.description}</p>
      </ScrollReveal>

      <div className="mt-12 space-y-6">
        {content.experiences.map((exp, idx) => {
          const isCurrent = exp.status === 'current';
          const hasPhotos = Array.isArray(exp.photos) && exp.photos.length > 0;
          return (
            <ScrollReveal key={exp.id} delay={Math.min(idx * 60, 240)}>
              <div className="relative grid grid-cols-1 gap-3 md:grid-cols-[200px_1fr] md:gap-8">
                {/* Date column (desktop) */}
                <div className="md:pt-6 md:text-right">
                  <span className="font-mono text-xs font-medium text-muted">
                    {loc(exp.period)}
                  </span>
                </div>

                {/* Vertical timeline spine & card */}
                <div className="relative md:pl-8">
                  <div
                    className="absolute bottom-[-24px] left-0 top-0 hidden w-px bg-line md:block"
                    aria-hidden="true"
                  />
                  <div
                    className={`absolute left-[-5px] top-7 hidden h-[11px] w-[11px] rounded-full border-2 md:block ${
                      isCurrent
                        ? 'border-accent bg-accent shadow-[0_0_0_4px_var(--accent-soft)]'
                        : 'border-muted bg-surface'
                    }`}
                    aria-hidden="true"
                  />

                  <article
                    className={`rounded-2xl border border-line bg-surface/90 p-6 shadow-sm backdrop-blur-sm transition-all hover:border-accent-border hover:shadow-md ${
                      hasPhotos ? 'grid grid-cols-1 gap-6 lg:grid-cols-[1fr_240px] lg:items-start' : ''
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h3 className="text-lg font-bold tracking-tight text-ink sm:text-xl">
                            {exp.company}
                          </h3>
                          <p className="mt-0.5 text-sm font-semibold text-accent">{loc(exp.role)}</p>
                        </div>
                        <span
                          className={`rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${
                            isCurrent
                              ? 'border border-accent-border bg-accent-soft text-accent'
                              : 'border border-line bg-surface-2 text-muted'
                          }`}
                        >
                          {isCurrent ? t.experience.currentBadge : t.experience.completedBadge}
                        </span>
                      </div>

                      <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5" />
                          <span>{exp.location}</span>
                        </span>
                        <span className="font-mono text-[11px]">{loc(exp.employmentType)}</span>
                      </div>

                      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
                        {exp.responsibilities.map((resp, rIdx) => (
                          <li key={rIdx} className="flex gap-2.5">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                              aria-hidden="true"
                            />
                            <span>{loc(resp)}</span>
                          </li>
                        ))}
                      </ul>

                      {exp.skills.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-2">
                          {exp.skills.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-lg border border-line bg-surface-2 px-2.5 py-1 text-[11px] font-medium text-ink"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {hasPhotos && (
                      <div className="overflow-hidden rounded-xl border border-line bg-surface-2 p-1.5">
                        <AutoSwitchImage
                          photos={exp.photos!}
                          aspectRatio="16/10"
                          showControls
                          zoomable
                          zoomTitle={exp.company}
                          zoomSubtitle={`${loc(exp.role)} · ${loc(exp.period)}`}
                          className="rounded-lg border border-line"
                        />
                      </div>
                    )}
                  </article>
                </div>
              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
}

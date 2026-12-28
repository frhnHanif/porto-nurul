import { useState } from 'react';
import {
  BadgeCheck,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  FileText,
  GraduationCap,
  Languages,
  Palette,
  Target,
} from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import { ScrollReveal } from './ScrollReveal';
import { SmartImage } from './SmartImage';

function CurrentlyIcon({ iconKey }: { iconKey: 'briefcase' | 'target' | 'palette' }) {
  if (iconKey === 'briefcase') return <Briefcase className="h-4 w-4 text-accent" />;
  if (iconKey === 'target') return <Target className="h-4 w-4 text-accent" />;
  return <Palette className="h-4 w-4 text-accent" />;
}

export function About() {
  const { content } = useContent();
  const { t, loc } = useLanguage();
  const { about, profile } = content;

  const [traitIndex, setTraitIndex] = useState(0);
  const traitCount = about.traits.length;

  const nextTrait = () => {
    if (traitCount === 0) return;
    setTraitIndex((i) => (i + 1) % traitCount);
  };

  const prevTrait = () => {
    if (traitCount === 0) return;
    setTraitIndex((i) => (i - 1 + traitCount) % traitCount);
  };

  return (
    <section id="about" className="section-shell">
      <ScrollReveal>
        <div className="section-label">{t.about.eyebrow}</div>
        <h2 className="section-title">{loc(about.headline)}</h2>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <div className="mt-10 rounded-3xl border border-line bg-surface/90 p-6 shadow-sm backdrop-blur-sm sm:p-8 lg:p-10">
          {/* Header Row: Formal Portrait + Profile Info */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-[240px_1fr] lg:grid-cols-[270px_1fr] lg:gap-10">
            <div className="mx-auto w-full max-w-[260px] md:mx-0">
              <div className="overflow-hidden rounded-2xl border border-line bg-surface-2 p-2">
                <SmartImage
                  src={about.portrait.src}
                  alt={loc(about.portrait.alt)}
                  placeholderLabel={about.portrait.placeholderLabel}
                  aspectRatio={about.portrait.aspectRatio || '4/5'}
                  className="rounded-xl border border-line"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-2xl font-extrabold uppercase tracking-tight text-ink sm:text-3xl">
                    {profile.fullName}
                  </h3>
                  <span
                    className="inline-flex items-center gap-1 rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-accent"
                    title={t.about.verifiedLabel}
                  >
                    <BadgeCheck className="h-3.5 w-3.5" />
                    <span>ChemEng</span>
                  </span>
                </div>

                {/* 3 Key Stats */}
                <div className="mt-5 grid grid-cols-3 gap-3">
                  {about.stats.map((stat) => (
                    <div
                      key={stat.label.en}
                      className="rounded-xl border border-line bg-surface-2 px-3 py-3 text-center sm:px-4"
                    >
                      <span className="block font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-muted">
                        {loc(stat.label)}
                      </span>
                      <span className="mt-1 block font-mono text-base font-bold text-ink sm:text-xl">
                        {stat.value}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="mt-6 text-sm leading-relaxed text-muted sm:text-[15px]">
                  {loc(about.bio)}
                </p>

                {/* Languages pill */}
                <div className="mt-5 inline-flex flex-wrap items-center gap-2 rounded-xl border border-line bg-surface-2 px-3.5 py-2 text-xs text-ink">
                  <Languages className="h-4 w-4 text-accent" />
                  <span className="font-semibold">{t.about.languagesTitle}:</span>
                  <span className="text-muted">{loc(about.languageSummary)}</span>
                </div>
              </div>

              {/* PDF Download Buttons */}
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={profile.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-surface transition-all hover:-translate-y-0.5 hover:bg-accent hover:text-white"
                >
                  <FileText className="h-4 w-4" />
                  <span>{t.about.downloadCv}</span>
                </a>
                <a
                  href={profile.portfolioPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface-2 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-ink transition-all hover:-translate-y-0.5 hover:border-accent-border hover:text-accent"
                >
                  <FileText className="h-4 w-4" />
                  <span>{t.about.fullPortfolioPdf}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Education Row */}
          {about.education.length > 0 && (
            <div className="mt-8 border-t border-line pt-7">
              <div className="mb-4 flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                <GraduationCap className="h-4 w-4" />
                <span>{t.about.educationTitle}</span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {about.education.map((edu) => (
                  <div
                    key={edu.institution}
                    className="rounded-2xl border border-line bg-surface-2 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-sm font-bold text-ink">{edu.institution}</h4>
                      <span className="font-mono text-[11px] text-accent">{edu.period}</span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-ink">{loc(edu.degree)}</p>
                    <p className="mt-1 font-mono text-[11px] text-muted">
                      {edu.score} · {edu.location}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bottom Row: CURRENTLY Strip + Interactive Trait Card Stack */}
          <div className="mt-8 grid grid-cols-1 gap-8 border-t border-line pt-7 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                {t.about.currentlyLabel}
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {about.currently.map((item) => (
                  <div
                    key={item.label.en}
                    className="rounded-2xl border border-line bg-surface-2 p-4 transition-colors hover:border-accent-border"
                  >
                    <div className="mb-2.5 flex h-8 w-8 items-center justify-center rounded-lg border border-accent-border bg-accent-soft">
                      <CurrentlyIcon iconKey={item.iconKey} />
                    </div>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-accent">
                      {loc(item.label)}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ink">{loc(item.detail)}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Trait Card Stack */}
            {traitCount > 0 && (
              <div className="flex flex-col items-center">
                <div className="relative h-[168px] w-full max-w-[300px]">
                  {about.traits.map((trait, idx) => {
                    const offset = (idx - traitIndex + traitCount) % traitCount;
                    if (offset > 3) return null;
                    const isFront = offset === 0;
                    const rot = offset === 0 ? 0 : offset === 1 ? 3 : offset === 2 ? -3 : 5;
                    const tx = offset * 8;
                    const ty = offset * 6;
                    const scale = 1 - offset * 0.05;
                    const opacity = isFront ? 1 : 0.72 - offset * 0.16;

                    return (
                      <button
                        key={trait.id}
                        type="button"
                        onClick={nextTrait}
                        style={{
                          transform: `translate(${tx}px, ${ty}px) rotate(${rot}deg) scale(${scale})`,
                          opacity,
                          zIndex: 20 - offset * 4,
                        }}
                        className={`absolute inset-0 flex flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-300 ease-out ${
                          isFront
                            ? 'border-accent-border bg-surface shadow-lg'
                            : 'border-line bg-surface-2 shadow-sm'
                        }`}
                      >
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
                          {loc(trait.label)}
                        </span>
                        <div>
                          <p className="text-xl font-extrabold tracking-tight text-ink">
                            {loc(trait.value)}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-muted">
                            {loc(trait.note)}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={prevTrait}
                    aria-label={t.about.prevTrait}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface-2 text-ink transition-colors hover:border-accent-border hover:text-accent"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                    {t.about.traitHint}
                  </span>
                  <button
                    type="button"
                    onClick={nextTrait}
                    aria-label={t.about.nextTrait}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface-2 text-ink transition-colors hover:border-accent-border hover:text-accent"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

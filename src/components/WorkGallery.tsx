import { useCallback, useMemo, useRef, useState, type TouchEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import { AutoSwitchImage, resolveMediaList } from './AutoSwitchImage';
import { ScrollReveal } from './ScrollReveal';

export function WorkGallery() {
  const { content } = useContent();
  const { t, loc } = useLanguage();

  const slides = useMemo(() => {
    const eng = content.projects.map((p) => ({
      id: p.id,
      category: p.category,
      title: p.title,
      shortTitle: p.shortTitle,
      organization: p.organization,
      period: p.period,
      summary: p.summary,
      metrics: p.metrics.slice(0, 3),
      photos: resolveMediaList(p.cover, p.gallery),
      targetHash: `/work?project=${p.id}#engineering`,
    }));
    const dSlide = content.designShowcaseSlide;
    return [
      ...eng,
      {
        id: dSlide.id,
        category: dSlide.category,
        title: dSlide.title,
        shortTitle: dSlide.shortTitle,
        organization: dSlide.organization,
        period: dSlide.period,
        summary: dSlide.summary,
        metrics: dSlide.metrics,
        photos: resolveMediaList(dSlide.cover, dSlide.gallery),
        targetHash: dSlide.targetHash,
      },
    ];
  }, [content.projects, content.designShowcaseSlide]);

  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const count = slides.length;
  const safeActive = count > 0 ? activeIndex % count : 0;
  const activeSlide = slides[safeActive];

  const prev = useCallback(() => {
    if (count === 0) return;
    setActiveIndex((i) => (i - 1 + count) % count);
  }, [count]);

  const next = useCallback(() => {
    if (count === 0) return;
    setActiveIndex((i) => (i + 1) % count);
  }, [count]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (dx > 40) prev();
    else if (dx < -40) next();
  };

  const getRelativeOffset = (index: number) => {
    let diff = index - safeActive;
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    return diff;
  };

  if (!activeSlide) return null;

  return (
    <section
      id="work"
      className="section-shell"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') prev();
        if (e.key === 'ArrowRight') next();
      }}
      tabIndex={-1}
    >
      <ScrollReveal>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="section-label">{t.work.eyebrow}</div>
            <h2 className="section-title">{t.work.title}</h2>
            <p className="section-desc">{t.work.description}</p>
          </div>
          <Link
            to="/work"
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-ink px-5 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-surface transition-all hover:-translate-y-0.5 hover:bg-accent hover:text-white"
          >
            <span>{t.work.viewMore}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </ScrollReveal>

      {/* Desktop Coverflow Carousel */}
      <ScrollReveal delay={100}>
        <div className="relative mt-14 hidden h-[360px] w-full items-center justify-center overflow-hidden md:flex lg:h-[400px]">
          {slides.map((slide, idx) => {
            const offset = getRelativeOffset(idx);
            const abs = Math.abs(offset);
            const isCenter = offset === 0;
            const visible = abs <= 2;

            const tx = offset * 240;
            const scale = isCenter ? 1 : abs === 1 ? 0.78 : 0.6;
            const opacity = isCenter ? 1 : abs === 1 ? 0.72 : abs === 2 ? 0.35 : 0;
            const zIndex = 30 - abs * 10;

            return (
              <div
                key={slide.id}
                role="button"
                tabIndex={visible ? 0 : -1}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                aria-label={loc(slide.shortTitle)}
                style={{
                  transform: `translate(-50%, -50%) translateX(${tx}px) scale(${scale})`,
                  opacity,
                  zIndex,
                  pointerEvents: visible ? 'auto' : 'none',
                }}
                className={`absolute left-1/2 top-1/2 w-[500px] cursor-pointer overflow-hidden rounded-2xl border bg-surface p-2 text-left transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:w-[540px] ${
                  isCenter
                    ? 'border-accent-border shadow-2xl'
                    : 'border-line shadow-lg hover:border-accent-border/60'
                }`}
              >
                <AutoSwitchImage
                  photos={slide.photos}
                  aspectRatio="16/10"
                  interactive={isCenter}
                  zoomable={isCenter}
                  zoomTitle={loc(slide.title)}
                  zoomSubtitle={`${loc(slide.organization)} · ${slide.period}`}
                  className="rounded-xl border border-line"
                />
              </div>
            );
          })}

          {/* Prev / Next arrows */}
          <button
            type="button"
            onClick={prev}
            aria-label={t.work.prevSlide}
            className="absolute left-2 top-1/2 z-40 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-surface/90 text-ink shadow-md backdrop-blur-sm transition-all hover:border-accent-border hover:text-accent"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label={t.work.nextSlide}
            className="absolute right-2 top-1/2 z-40 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-surface/90 text-ink shadow-md backdrop-blur-sm transition-all hover:border-accent-border hover:text-accent"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        {/* Mobile Swipeable Card Stack */}
        <div
          className="relative mt-10 flex flex-col items-center md:hidden"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="relative h-[250px] w-full max-w-[360px]">
            {slides.map((slide, idx) => {
              const offset = getRelativeOffset(idx);
              if (offset < 0 || offset > 2) return null;
              const isFront = offset === 0;
              return (
                <div
                  key={slide.id}
                  style={{
                    transform: `translateY(${offset * 10}px) translateX(${offset * 8}px) scale(${
                      1 - offset * 0.05
                    }) rotate(${offset * 1.6}deg)`,
                    opacity: isFront ? 1 : 0.65 - offset * 0.15,
                    zIndex: 20 - offset * 5,
                  }}
                  className={`absolute inset-0 overflow-hidden rounded-2xl border bg-surface p-2 transition-all duration-300 ${
                    isFront ? 'border-accent-border shadow-xl' : 'border-line shadow-md'
                  }`}
                >
                  <AutoSwitchImage
                    photos={slide.photos}
                    aspectRatio="16/10"
                    interactive={isFront}
                    zoomable={isFront}
                    zoomTitle={loc(slide.title)}
                    zoomSubtitle={`${loc(slide.organization)} · ${slide.period}`}
                    className="h-full w-full rounded-xl border border-line"
                  />
                </div>
              );
            })}
          </div>
          <div className="mt-8 flex items-center gap-4">
            <button
              type="button"
              onClick={prev}
              aria-label={t.work.prevSlide}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-accent-border hover:text-accent"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="font-mono text-xs text-muted">
              {String(safeActive + 1).padStart(2, '0')} {t.work.slideCounter}{' '}
              {String(count).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={next}
              aria-label={t.work.nextSlide}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-accent-border hover:text-accent"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </ScrollReveal>

      {/* Active Project Info Panel */}
      <ScrollReveal delay={160}>
        <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-line bg-surface/90 p-6 shadow-sm backdrop-blur-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md border border-accent-border bg-accent-soft px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-accent">
                {activeSlide.category === 'engineering' ? t.work.engineeringTag : t.work.designTag}
              </span>
              <span className="font-mono text-xs text-muted">{activeSlide.period}</span>
            </div>
            <span className="hidden font-mono text-xs text-muted md:inline">
              {String(safeActive + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            </span>
          </div>

          <h3 className="mt-4 text-xl font-bold leading-snug tracking-tight text-ink sm:text-2xl">
            {loc(activeSlide.title)}
          </h3>
          <p className="mt-1 text-xs font-medium text-accent">{loc(activeSlide.organization)}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{loc(activeSlide.summary)}</p>

          {activeSlide.metrics.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {activeSlide.metrics.map((m) => (
                <div
                  key={m.label.en}
                  className="rounded-lg border border-line bg-surface-2 px-3 py-1.5"
                >
                  <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-muted">
                    {loc(m.label)}
                  </span>
                  <span className="font-mono text-xs font-semibold text-ink">{m.value}</span>
                </div>
              ))}
            </div>
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
            <div className="flex items-center gap-1.5">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={loc(s.shortTitle)}
                  className={`h-2 rounded-full transition-all ${
                    idx === safeActive
                      ? 'w-7 bg-accent'
                      : 'w-2 bg-line hover:bg-muted/50'
                  }`}
                />
              ))}
            </div>
            <Link
              to={activeSlide.targetHash}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-transform hover:translate-x-0.5"
            >
              <span>
                {activeSlide.category === 'engineering'
                  ? t.work.viewCaseStudy
                  : t.work.viewDesignArchive}
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

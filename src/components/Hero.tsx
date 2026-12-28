import { ArrowDownRight, FileText } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import { SmartImage } from './SmartImage';

export function Hero() {
  const { content } = useContent();
  const { t, loc } = useLanguage();
  const { hero, profile } = content;

  const scrollToWork = () => {
    const el = document.getElementById('work');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[640px] h-screen w-full items-center justify-center overflow-hidden"
    >
      {/* Mobile subtle extra background marquees */}
      <div className="pointer-events-none absolute inset-x-0 top-[18%] z-0 overflow-hidden md:hidden" aria-hidden="true">
        <div className="bg-name-track bg-name-track--reverse">
          <span className="bg-name-text bg-name-text--subtle">{hero.marqueeText}</span>
          <span className="bg-name-text bg-name-text--subtle">{hero.marqueeText}</span>
          <span className="bg-name-text bg-name-text--subtle">{hero.marqueeText}</span>
          <span className="bg-name-text bg-name-text--subtle">{hero.marqueeText}</span>
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-[18%] z-0 overflow-hidden md:hidden" aria-hidden="true">
        <div className="bg-name-track bg-name-track--reverse">
          <span className="bg-name-text bg-name-text--subtle">{hero.marqueeText}</span>
          <span className="bg-name-text bg-name-text--subtle">{hero.marqueeText}</span>
          <span className="bg-name-text bg-name-text--subtle">{hero.marqueeText}</span>
          <span className="bg-name-text bg-name-text--subtle">{hero.marqueeText}</span>
        </div>
      </div>

      {/* Main Giant Outlined Marquee */}
      <div
        className="pointer-events-none absolute inset-x-0 top-1/2 z-[1] -translate-y-1/2 overflow-hidden"
        aria-hidden="true"
      >
        <div className="bg-name-track">
          <span className="bg-name-text">{hero.marqueeText}</span>
          <span className="bg-name-text">{hero.marqueeText}</span>
          <span className="bg-name-text">{hero.marqueeText}</span>
          <span className="bg-name-text">{hero.marqueeText}</span>
        </div>
      </div>

      {/* Concentric Circles behind Portrait */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-[1] -translate-x-1/2 -translate-y-1/2">
        <div className="h-[320px] w-[320px] rounded-full border border-accent-border sm:h-[420px] sm:w-[420px] lg:h-[480px] lg:w-[480px]" />
        <div className="absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line sm:h-[580px] sm:w-[580px] lg:h-[650px] lg:w-[650px]" />
        <div className="absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line opacity-60 sm:h-[740px] sm:w-[740px] lg:h-[830px] lg:w-[830px]" />
      </div>

      {/* Center Portrait Slot (SmartImage Dummy Ready) */}
      <div className="animate-fade-up relative z-[2] mt-8 w-[240px] sm:w-[290px] md:w-[320px] lg:w-[345px]">
        <div className="overflow-hidden rounded-3xl border border-line bg-surface/80 p-2 shadow-2xl backdrop-blur-md">
          <SmartImage
            src={hero.portrait.src}
            alt={loc(hero.portrait.alt)}
            placeholderLabel={hero.portrait.placeholderLabel}
            aspectRatio={hero.portrait.aspectRatio || '3/4'}
            priority
            className="rounded-2xl border border-line"
          />
        </div>
      </div>

      {/* Bottom-left Editorial Identity Pill */}
      <div
        className="animate-fade-up absolute bottom-7 left-5 z-10 max-w-[340px] sm:bottom-10 sm:left-10"
        style={{ animationDelay: '0.25s' }}
      >
        <div className="rounded-2xl border border-line bg-surface/80 px-4 py-3 shadow-lg backdrop-blur-md">
          <div className="mb-1 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            <span>{loc(hero.availabilityBadge)}</span>
          </div>
          <h1 className="text-base font-extrabold tracking-tight text-ink sm:text-lg">
            {profile.fullName}
          </h1>
          <p className="mt-0.5 text-xs leading-relaxed text-muted">{loc(hero.tagline)}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={scrollToWork}
              className="inline-flex items-center gap-1 rounded-lg bg-ink px-3 py-1.5 text-[11px] font-semibold text-surface transition-colors hover:bg-accent hover:text-white"
            >
              <span>{t.hero.exploreWork}</span>
              <ArrowDownRight className="h-3.5 w-3.5" />
            </button>
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface-2 px-3 py-1.5 text-[11px] font-semibold text-ink transition-colors hover:border-accent-border hover:text-accent"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>{t.hero.downloadCv}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom-center Scroll Indicator (hidden on very small mobile to avoid overlap) */}
      <button
        type="button"
        onClick={scrollToWork}
        aria-label={t.hero.scrollDown}
        className="absolute bottom-7 right-6 z-10 hidden flex-col items-center gap-2 text-muted transition-colors hover:text-accent md:left-1/2 md:right-auto md:flex md:-translate-x-1/2"
      >
        <div className="h-10 w-px overflow-hidden bg-line">
          <div className="animate-scroll-line h-full w-full bg-accent" />
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
          {t.hero.scrollDown}
        </span>
      </button>
    </section>
  );
}

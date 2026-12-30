import { useEffect, useRef, useState } from 'react';
import { User } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import { ForegroundTreesOverlay } from './HeroForegroundTrees';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const range = (p: number, start: number, end: number) => clamp01((p - start) / (end - start));
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

export function Hero() {
  const { content } = useContent();
  const { t, loc } = useLanguage();
  const { hero, profile } = content;

  const [imgError, setImgError] = useState(false);
  const [bgError, setBgError] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const scrimRef = useRef<HTMLDivElement | null>(null);
  const circlesRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLDivElement | null>(null);
  const portraitRef = useRef<HTMLDivElement | null>(null);
  const cueRef = useRef<HTMLButtonElement | null>(null);

  const portraitSrc = hero.portrait.src?.trim() ?? '';
  const bgSrc =
    hero.backgroundPhoto?.src?.trim() || hero.foregroundOverlay?.src?.trim() || '';
  const backdropTitle = hero.backdropTitle?.trim() || 'PORTFOLIO';

  useEffect(() => {
    setImgError(false);
  }, [portraitSrc]);

  useEffect(() => {
    setBgError(false);
  }, [bgSrc]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const applyState = (p: number) => {
      // Layer 0 (0 -> 0.80): full-width background photo slowly zooms in & subtly shifts
      const pBg = easeOutCubic(range(p, 0, 0.8));
      // Concentric circles gently emerge with the reveal
      const pCircles = easeOutCubic(range(p, 0.12, 0.55));
      // Layer 1 (0.16 -> 0.56): giant "PORTFOLIO" text emerges in front of the background
      const pTitle = easeOutCubic(range(p, 0.16, 0.56));
      // Layer 2 (0.30 -> 0.72): frameless portrait rises & fades in front of "PORTFOLIO"
      const pPortrait = easeOutCubic(range(p, 0.3, 0.72));
      // Initial scroll cue fades out quickly
      const pCue = 1 - range(p, 0.02, 0.18);

      if (bgRef.current) {
        const s = 1 + pBg * 0.14;
        const y = -pBg * 3;
        bgRef.current.style.transform = `translate3d(0, ${y}%, 0) scale(${s})`;
      }

      if (scrimRef.current) {
        scrimRef.current.style.opacity = String(0.12 + pTitle * 0.36);
      }

      if (circlesRef.current) {
        const s = 0.9 + pCircles * 0.14;
        circlesRef.current.style.transform = `translate3d(-50%, -50%, 0) scale(${s})`;
        circlesRef.current.style.opacity = String(pCircles * 0.85);
      }

      if (titleRef.current) {
        const y = (1 - pTitle) * 44;
        const s = 0.88 + pTitle * 0.12;
        titleRef.current.style.opacity = String(pTitle);
        titleRef.current.style.transform = `translate3d(0, ${y}px, 0) scale(${s})`;
      }

      if (portraitRef.current) {
        const y = (1 - pPortrait) * 54;
        const s = 0.9 + pPortrait * 0.12;
        portraitRef.current.style.opacity = String(pPortrait);
        portraitRef.current.style.transform = `translate3d(0, ${y}px, 0) scale(${s})`;
      }

      if (cueRef.current) {
        cueRef.current.style.opacity = String(pCue);
        cueRef.current.style.transform = `translate3d(-50%, ${(1 - pCue) * 12}px, 0)`;
        cueRef.current.style.pointerEvents = pCue > 0.1 ? 'auto' : 'none';
      }
    };

    const updateReduced = () => {
      const reduced = mq.matches;
      setReducedMotion(reduced);
      if (reduced) applyState(1);
    };
    updateReduced();
    mq.addEventListener('change', updateReduced);

    let rafId: number | null = null;

    const compute = () => {
      rafId = null;
      if (mq.matches) {
        applyState(1);
        return;
      }
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = el.offsetHeight - window.innerHeight;
      const progress = total > 0 ? clamp01(-rect.top / total) : 1;
      applyState(progress);
    };

    const onScroll = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      mq.removeEventListener('change', updateReduced);
    };
  }, []);

  const scrollToNextSection = () => {
    const ordered = [...content.sections]
      .filter((s) => s.visible && s.id !== 'hero')
      .sort((a, b) => a.order - b.order);
    const targetId = ordered[0]?.id || 'about';
    const el = document.getElementById(targetId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className={`relative w-full ${reducedMotion ? 'h-screen min-h-[620px]' : 'h-[220vh] md:h-[260vh]'}`}
    >
      {/* Sticky full-viewport stage (outer section has NO overflow-hidden) */}
      <div className="sticky top-0 flex h-screen min-h-[620px] w-full items-center justify-center overflow-hidden">
        {/* Layer 0: Full-Width Background Photo (shown first at scroll 0) */}
        <div
          ref={bgRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full select-none will-change-transform"
          style={{ transform: 'translate3d(0, 0%, 0) scale(1)' }}
        >
          {bgSrc && !bgError ? (
            <img
              src={bgSrc}
              alt=""
              draggable={false}
              loading="eager"
              onError={() => setBgError(true)}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <ForegroundTreesOverlay className="opacity-35 blur-[1px]" />
          )}
        </div>

        {/* Layer 0b: Subtle adaptive contrast scrim so text & cutout stay crisp */}
        <div
          ref={scrimRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-bg/85"
          style={{ opacity: 0.12 }}
        />

        {/* Layer 1a: Concentric Circles */}
        <div
          ref={circlesRef}
          className="pointer-events-none absolute left-1/2 top-1/2 z-[1] will-change-transform"
          style={{ transform: 'translate3d(-50%, -50%, 0) scale(0.9)', opacity: 0 }}
        >
          <div className="h-[320px] w-[320px] rounded-full border border-accent-border sm:h-[420px] sm:w-[420px] lg:h-[500px] lg:w-[500px]" />
          <div className="absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line sm:h-[580px] sm:w-[580px] lg:h-[670px] lg:w-[670px]" />
          <div className="absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-line opacity-60 sm:h-[740px] sm:w-[740px] lg:h-[850px] lg:w-[850px]" />
        </div>

        {/* Layer 1b: Giant "PORTFOLIO" Text (appears in front of background, behind portrait) */}
        <div
          ref={titleRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[24%] z-[1] flex select-none items-center justify-center px-4 text-center will-change-transform sm:top-[20%]"
          style={{ opacity: 0, transform: 'translate3d(0, 44px, 0) scale(0.88)' }}
        >
          <span className="relative inline-block font-sans text-[clamp(3rem,12.5vw,12.5rem)] font-black uppercase leading-none tracking-[0.06em]">
            {/* Outer white stroke layer */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 select-none text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.22)]"
              style={{
                WebkitTextStroke: 'clamp(3px, 0.45vw, 1px) #383a3e',
                paintOrder: 'stroke fill',
              }}
            >
              {backdropTitle}
            </span>
            {/* Front linear gradient fill layer */}
            <span className="relative inline-block bg-gradient-to-b from-[#8b0003] to-[#570105] bg-clip-text text-transparent">
              {backdropTitle}
            </span>
          </span>
        </div>

        {/* Layer 2: Frameless Cutout Portrait (rises in front of "PORTFOLIO") */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] flex select-none items-end justify-center">
          <div
            ref={portraitRef}
            className="flex origin-bottom items-end justify-center will-change-transform"
            style={{ opacity: 0, transform: 'translate3d(0, 54px, 0) scale(0.9)' }}
          >
            {portraitSrc && !imgError ? (
              <img
                src={portraitSrc}
                alt={loc(hero.portrait.alt)}
                draggable={false}
                loading="eager"
                onError={() => setImgError(true)}
                className="h-[74vh] max-h-[700px] min-h-[380px] w-auto max-w-[92vw] bg-transparent object-contain object-bottom"
              />
            ) : (
              <div className="flex flex-col items-center justify-end pb-16 text-center opacity-75">
                <User
                  className="h-[260px] w-[260px] text-ink/30 sm:h-[340px] sm:w-[340px] lg:h-[400px] lg:w-[400px]"
                  strokeWidth={1}
                />
                <span className="mt-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                  {hero.portrait.placeholderLabel}
                </span>
                <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-accent">
                  PNG cutout
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Accessible screen-reader heading */}
        <h1 className="sr-only">
          {profile.fullName} — {loc(hero.tagline)}
        </h1>

        {/* Layer 3: Initial Scroll Down Cue (visible at scroll 0 over background photo) */}
        <button
          ref={cueRef}
          type="button"
          onClick={scrollToNextSection}
          aria-label={t.hero.scrollDown}
          style={{ opacity: 1, transform: 'translate3d(-50%, 0, 0)' }}
          className="absolute bottom-7 left-1/2 z-[3] flex flex-col items-center gap-2 text-ink/85 transition-colors hover:text-accent"
        >
          <div className="h-10 w-px overflow-hidden bg-ink/25">
            <div className="animate-scroll-line h-full w-full bg-accent" />
          </div>
          <span className="rounded-full border border-line bg-surface/80 px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.2em] backdrop-blur-sm">
            {t.hero.scrollDown}
          </span>
        </button>
      </div>
    </section>
  );
}

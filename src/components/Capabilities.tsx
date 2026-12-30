import { useContent } from '../context/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import { AutoSwitchImage } from './AutoSwitchImage';
import { ScrollReveal } from './ScrollReveal';

export function Capabilities() {
  const { content } = useContent();
  const { t, loc } = useLanguage();
  const { description, tools, bentos } = content.capabilities;

  const engTools = tools.filter((item) => item.group === 'engineering');
  const designTools = tools.filter((item) => item.group === 'design');

  return (
    <section id="what-i-can-do" className="section-shell">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-16">
        {/* Left Column: Title + Description + Grouped Tool Monograms */}
        <ScrollReveal>
          <div>
            <div className="section-label">{t.capabilities.eyebrow}</div>
            <h2 className="section-title">{t.capabilities.title}</h2>
            <p className="section-desc">{loc(description)}</p>

            {/* Engineering & Data Tools */}
            <div className="mt-10">
              <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
                {t.capabilities.engGroupLabel}
              </p>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-3">
                {engTools.map((tool) => (
                  <div
                    key={tool.name}
                    className="group flex items-center gap-2.5 rounded-xl border border-line bg-surface/90 p-2.5 transition-all hover:-translate-y-0.5 hover:border-accent-border hover:shadow-sm"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent-border bg-accent-soft font-mono text-xs font-bold text-accent">
                      {tool.monogram}
                    </div>
                    <span className="text-xs font-medium leading-tight text-ink">{tool.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Visual Design & Productivity Tools */}
            <div className="mt-8">
              <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                {t.capabilities.designGroupLabel}
              </p>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-2 xl:grid-cols-3">
                {designTools.map((tool) => (
                  <div
                    key={tool.name}
                    className="group flex items-center gap-2.5 rounded-xl border border-line bg-surface/90 p-2.5 transition-all hover:-translate-y-0.5 hover:border-accent-border hover:shadow-sm"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-2 font-mono text-xs font-bold text-ink transition-colors group-hover:border-accent-border group-hover:text-accent">
                      {tool.monogram}
                    </div>
                    <span className="text-xs font-medium leading-tight text-ink">{tool.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Right Column: 2 Numbered Bento Cards */}
        <div className="flex flex-col gap-6">
          {bentos.map((bento, idx) => (
            <ScrollReveal key={bento.id} delay={idx * 100}>
              <article className="rounded-3xl border border-line bg-surface/90 p-6 shadow-sm backdrop-blur-sm transition-all hover:border-accent-border hover:shadow-md sm:p-7">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs font-semibold tracking-[0.16em] text-accent">
                    {bento.number}
                  </span>
                  <h3 className="text-right text-lg font-bold tracking-tight text-ink sm:text-xl">
                    {loc(bento.title)}
                  </h3>
                </div>

                <div className="mt-5 overflow-hidden rounded-2xl border border-line">
                  <AutoSwitchImage
                    photos={[bento.visualSlot]}
                    aspectRatio={bento.visualSlot.aspectRatio || '16/7'}
                    zoomable
                    zoomTitle={loc(bento.title)}
                    zoomSubtitle={t.capabilities.title}
                  />
                </div>

                <p className="mt-5 text-sm leading-relaxed text-muted">{loc(bento.description)}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {bento.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-line bg-surface-2 px-2.5 py-1 text-[11px] font-medium text-ink transition-colors hover:border-accent-border hover:text-accent"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

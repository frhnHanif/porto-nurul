import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Layers } from 'lucide-react';
import { AutoSwitchImage, resolveMediaList } from '../components/AutoSwitchImage';
import { CaseStudyModal } from '../components/CaseStudyModal';
import { Lightbox } from '../components/Lightbox';
import { ScrollReveal } from '../components/ScrollReveal';
import { useContent } from '../context/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import type { DesignWorkItem, ProjectItem } from '../types/portfolio';

type DesignFilter = 'all' | 'social-media' | 'posters' | 'presentations' | 'banners';

export function WorkArchivePage() {
  const { content } = useContent();
  const { t, loc } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedDesign, setSelectedDesign] = useState<DesignWorkItem | null>(null);
  const [designFilter, setDesignFilter] = useState<DesignFilter>('all');

  useEffect(() => {
    const projectId = searchParams.get('project');
    if (projectId) {
      const found = content.projects.find((p) => p.id === projectId);
      if (found) setSelectedProject(found);
    }
  }, [searchParams, content.projects]);

  const closeProjectModal = () => {
    setSelectedProject(null);
    if (searchParams.has('project')) {
      const next = new URLSearchParams(searchParams);
      next.delete('project');
      setSearchParams(next, { replace: true });
    }
  };

  const designCategories = useMemo(
    () => [
      { key: 'all' as DesignFilter, label: t.archive.filterAll },
      { key: 'social-media' as DesignFilter, label: loc({ en: 'Social Media', id: 'Media Sosial' }) },
      { key: 'posters' as DesignFilter, label: loc({ en: 'Posters', id: 'Poster' }) },
      { key: 'presentations' as DesignFilter, label: loc({ en: 'Presentations', id: 'Presentasi' }) },
      { key: 'banners' as DesignFilter, label: loc({ en: 'Banners', id: 'Banner' }) },
    ],
    [t.archive.filterAll, loc]
  );

  const filteredDesign = useMemo(() => {
    if (designFilter === 'all') return content.designWorks;
    return content.designWorks.filter((w) => w.category === designFilter);
  }, [content.designWorks, designFilter]);

  const heroDesign = designFilter === 'all' ? filteredDesign[0] : null;
  const gridDesign = designFilter === 'all' ? filteredDesign.slice(1) : filteredDesign;

  return (
    <main className="pb-20 pt-28 sm:pt-32">
      {/* Section 1: Engineering Archive */}
      <section id="engineering" className="section-shell !pt-8">
        <ScrollReveal>
          <div className="section-label">{t.archive.eyebrowEng}</div>
          <h1 className="section-title">{t.archive.titleEng}</h1>
          <p className="section-desc">{t.archive.descEng}</p>
        </ScrollReveal>

        <div className="mt-12 divide-y divide-line overflow-hidden rounded-3xl border border-line bg-surface/90 shadow-sm backdrop-blur-sm">
          {content.projects.map((project) => (
            <div
              key={project.id}
              role="button"
              tabIndex={0}
              onClick={() => setSelectedProject(project)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
              className="group grid w-full cursor-pointer grid-cols-1 gap-4 p-6 text-left transition-colors hover:bg-surface-2 md:grid-cols-[52px_148px_1fr_auto] md:items-center md:gap-5 sm:p-7"
            >
              <span className="font-mono text-sm font-bold text-accent">{project.code}</span>

              <div className="overflow-hidden rounded-xl border border-line bg-surface-2">
                <AutoSwitchImage
                  photos={resolveMediaList(project.cover, project.gallery)}
                  aspectRatio="16/10"
                  compact
                  zoomable={false}
                />
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] font-medium text-accent">
                    {loc(project.organization)}
                  </span>
                  <span className="text-muted">•</span>
                  <span className="font-mono text-[11px] text-muted">{project.period}</span>
                </div>

                <h2 className="mt-1.5 text-lg font-bold leading-snug tracking-tight text-ink transition-colors group-hover:text-accent sm:text-xl">
                  {loc(project.title)}
                </h2>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">
                  {loc(project.summary)}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.metrics.slice(0, 3).map((m) => (
                    <span
                      key={m.label.en}
                      className="rounded-md border border-accent-border bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-semibold text-accent"
                    >
                      {loc(m.label)}: {m.value}
                    </span>
                  ))}
                  {project.tools.slice(0, 3).map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-[10px] text-muted"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-semibold text-muted transition-colors group-hover:text-accent md:flex-col md:items-end">
                <span className="md:hidden">{t.archive.openCaseStudy}</span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-ink transition-all group-hover:border-accent-border group-hover:bg-accent group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Beyond Engineering — Graphic Design Archive */}
      <section id="design" className="section-shell border-t border-line">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <div className="section-label">{t.archive.eyebrowDesign}</div>
              <h2 className="section-title">{t.archive.titleDesign}</h2>
              <p className="section-desc">{t.archive.descDesign}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              {designCategories.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setDesignFilter(cat.key)}
                  className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                    designFilter === cat.key
                      ? 'bg-accent text-white shadow-sm'
                      : 'border border-line bg-surface text-muted hover:border-accent-border hover:text-ink'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Featured Hero Design Card */}
        {heroDesign && (
          <ScrollReveal delay={80}>
            <div
              role="button"
              tabIndex={0}
              onClick={() => setSelectedDesign(heroDesign)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedDesign(heroDesign);
                }
              }}
              className="group mt-10 grid w-full cursor-pointer grid-cols-1 overflow-hidden rounded-3xl border border-line bg-surface/90 text-left shadow-sm transition-all hover:border-accent-border hover:shadow-lg lg:grid-cols-[1.2fr_0.8fr]"
            >
              <div className="overflow-hidden border-b border-line bg-surface-2 p-2.5 lg:border-b-0 lg:border-r">
                <AutoSwitchImage
                  photos={resolveMediaList(heroDesign.cover, heroDesign.gallery)}
                  aspectRatio="16/10"
                  showControls
                  zoomable={false}
                  className="h-full w-full rounded-2xl border border-line"
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-2xl font-black text-accent/60">
                      {heroDesign.code}
                    </span>
                    <span className="rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-accent">
                      {loc(heroDesign.categoryLabel)}
                    </span>
                  </div>
                  <h3 className="mt-4 text-2xl font-bold leading-snug tracking-tight text-ink transition-colors group-hover:text-accent">
                    {loc(heroDesign.title)}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {heroDesign.client} · {heroDesign.year}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {loc(heroDesign.description)}
                  </p>
                  <ul className="mt-4 space-y-1.5 text-xs text-ink">
                    {heroDesign.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{loc(h)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-xs font-semibold text-accent">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
                    <Layers className="h-3.5 w-3.5" />
                    {heroDesign.gallery.length + 1} {t.archive.photosLabel}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    {t.archive.viewGallery}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </div>
          </ScrollReveal>
        )}

        {/* Grid Design Cards */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {gridDesign.map((item, idx) => (
            <ScrollReveal key={item.id} delay={Math.min(idx * 70, 210)}>
              <div
                role="button"
                tabIndex={0}
                onClick={() => setSelectedDesign(item)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedDesign(item);
                  }
                }}
                className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-3xl border border-line bg-surface/90 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-accent-border hover:shadow-lg"
              >
                <div className="border-b border-line bg-surface-2 p-2">
                  <AutoSwitchImage
                    photos={resolveMediaList(item.cover, item.gallery)}
                    aspectRatio="4/3"
                    showControls
                    zoomable={false}
                    className="rounded-2xl border border-line"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-sm font-bold text-accent">{item.code}</span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                        {item.year}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-bold leading-snug tracking-tight text-ink transition-colors group-hover:text-accent">
                      {loc(item.title)}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] text-muted">{item.client}</p>
                    <p className="mt-3 text-xs leading-relaxed text-muted">
                      {loc(item.description)}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-line pt-3 text-xs font-semibold text-accent">
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] text-muted">
                      <Layers className="h-3.5 w-3.5" />
                      {item.gallery.length + 1} {t.archive.photosLabel}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      {t.archive.viewGallery}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <CaseStudyModal project={selectedProject} onClose={closeProjectModal} />
      <Lightbox work={selectedDesign} onClose={() => setSelectedDesign(null)} />
    </main>
  );
}

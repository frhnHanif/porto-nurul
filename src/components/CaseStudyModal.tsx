import { useEffect } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import type { ProjectItem } from '../types/portfolio';
import { AutoSwitchImage, resolveMediaList } from './AutoSwitchImage';
import { DmaicDiagram } from './DmaicDiagram';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const { t, loc } = useLanguage();

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[150] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="animate-fade-up relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-line bg-surface p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs font-bold text-accent">{project.code}</span>
            {project.highlightBadge && (
              <span className="rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-accent">
                {loc(project.highlightBadge)}
              </span>
            )}
            <span className="font-mono text-xs text-muted">{project.period}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.archive.closeModal}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-2 text-ink transition-colors hover:border-accent-border hover:text-accent"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <h3
          id="case-study-title"
          className="mt-4 text-xl font-extrabold leading-snug tracking-tight text-ink sm:text-2xl"
        >
          {loc(project.title)}
        </h3>
        <p className="mt-1 text-sm font-semibold text-accent">{loc(project.organization)}</p>

        {/* Visual / Optional DMAIC Diagram */}
        <div className="mt-6 space-y-4">
          <div className="overflow-hidden rounded-2xl border border-line bg-surface-2 p-2">
            <AutoSwitchImage
              photos={resolveMediaList(project.cover, project.gallery)}
              aspectRatio="16/9"
              showControls
              zoomable
              zoomTitle={loc(project.title)}
              zoomSubtitle={`${loc(project.organization)} · ${project.period}`}
              className="rounded-xl border border-line"
            />
          </div>
          {project.hasCustomDmaicDiagram && <DmaicDiagram />}
        </div>

        <p className="mt-6 text-sm leading-relaxed text-muted">{loc(project.summary)}</p>

        {/* Full Metrics Grid */}
        {project.metrics.length > 0 && (
          <div className="mt-6">
            <h4 className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
              {t.archive.keyMetricsTitle}
            </h4>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
              {project.metrics.map((m) => (
                <div key={m.label.en} className="rounded-xl border border-line bg-surface-2 p-3">
                  <span className="block font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                    {loc(m.label)}
                  </span>
                  <span className="mt-1 block font-mono text-xs font-bold text-ink sm:text-sm">
                    {m.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Scope */}
        {project.scope.length > 0 && (
          <div className="mt-6">
            <h4 className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              {t.archive.scopeTitle}
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.scope.map((s) => (
                <span
                  key={s.en}
                  className="rounded-lg border border-accent-border bg-accent-soft px-3 py-1 text-xs font-medium text-accent"
                >
                  {loc(s)}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Detailed Findings */}
        {project.details.length > 0 && (
          <div className="mt-6">
            <h4 className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              {t.archive.detailsTitle}
            </h4>
            <ul className="space-y-2 text-sm leading-relaxed text-ink">
              {project.details.map((d, i) => (
                <li key={i} className="flex gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  <span>{loc(d)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Tools */}
        {project.tools.length > 0 && (
          <div className="mt-6 border-t border-line pt-5">
            <h4 className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              {t.archive.toolsTitle}
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-lg border border-line bg-surface-2 px-2.5 py-1 font-mono text-[11px] font-medium text-ink"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

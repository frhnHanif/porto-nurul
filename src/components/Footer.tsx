import { Link } from 'react-router-dom';
import { FileText, Settings2 } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useLanguage } from '../context/LanguageContext';

export function Footer() {
  const { content } = useContent();
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-line bg-surface/60 backdrop-blur-sm">
      <div className="mx-auto grid w-[min(92%,1200px)] grid-cols-1 gap-8 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent-border bg-ink font-mono text-xs font-bold text-surface">
              {content.profile.brandMark}
            </div>
            <span className="text-sm font-extrabold tracking-[0.14em] text-ink">
              {content.profile.fullName}
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted">{t.footer.role}</p>
          <p className="mt-1 font-mono text-xs text-muted">
            {t.footer.locationLabel}: {content.profile.location}
          </p>
        </div>

        <div>
          <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
            {t.footer.quickLinks}
          </h3>
          <div className="mt-3 flex flex-col gap-2 text-sm text-muted">
            <Link to="/" className="w-fit transition-colors hover:text-ink">
              {t.nav.home}
            </Link>
            <Link to="/work" className="w-fit transition-colors hover:text-ink">
              {t.nav.archive}
            </Link>
          </div>
        </div>

        <div>
          <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
            {t.footer.documents}
          </h3>
          <div className="mt-3 flex flex-col gap-2 text-sm text-muted">
            <a
              href={content.profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-1.5 transition-colors hover:text-ink"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>{t.footer.downloadCv}</span>
            </a>
            <a
              href={content.profile.portfolioPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-1.5 transition-colors hover:text-ink"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>{t.footer.fullPortfolio}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex w-[min(92%,1200px)] flex-wrap items-center justify-between gap-4 py-5 text-xs text-muted">
          <p>
            © {year} {content.profile.fullName}. {t.footer.rights}
          </p>
          <Link
            to="/edit-media"
            title={t.footer.cmsTooltip}
            aria-label={t.footer.cmsTooltip}
            className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface-2 px-2.5 py-1.5 font-mono text-[11px] text-muted transition-colors hover:border-accent-border hover:text-accent"
          >
            <Settings2 className="h-3.5 w-3.5" />
            <span>/edit-media</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}

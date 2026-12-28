import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

export function Navbar() {
  const { content } = useContent();
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang, t, loc } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isWorkPage = location.pathname.startsWith('/work');
  const isEditPage = location.pathname.startsWith('/edit-media');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  const navItems = useMemo(() => {
    if (isWorkPage) {
      return [
        { label: t.nav.home, to: '/', isAnchor: false },
        { label: t.nav.engineering, to: '/work#engineering', isAnchor: true, hash: '#engineering' },
        { label: t.nav.design, to: '/work#design', isAnchor: true, hash: '#design' },
      ];
    }
    if (isEditPage) {
      return [
        { label: t.nav.home, to: '/', isAnchor: false },
        { label: t.nav.archive, to: '/work', isAnchor: false },
      ];
    }
    return content.sections
      .filter((s) => s.visible && s.showInNavbar)
      .sort((a, b) => a.order - b.order)
      .map((s) => ({
        label: loc(s.navLabel),
        to: `/#${s.id}`,
        isAnchor: true,
        hash: `#${s.id}`,
      }));
  }, [content.sections, isWorkPage, isEditPage, loc, t]);

  const handleLinkClick = (item: { to: string; isAnchor: boolean; hash?: string }) => {
    setMenuOpen(false);
    if (item.isAnchor && item.hash) {
      const targetId = item.hash.slice(1);
      const isSamePage =
        (isWorkPage && item.to.startsWith('/work')) ||
        (!isWorkPage && !isEditPage && item.to.startsWith('/#'));
      if (isSamePage) {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
    }
    navigate(item.to);
  };

  const handleContactClick = () => {
    setMenuOpen(false);
    if (!isWorkPage && !isEditPage) {
      const el = document.getElementById('contact');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigate('/#contact');
  };

  return (
    <>
      <nav className={`nav-bar ${scrolled ? 'scrolled' : ''}`} aria-label="Primary navigation">
        {/* Brand */}
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex shrink-0 items-center gap-3 text-ink no-underline"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-accent-border bg-ink font-mono text-sm font-bold text-surface shadow-sm">
            {content.profile.brandMark}
          </div>
          <span className="text-sm font-extrabold tracking-[0.14em] text-ink">
            {content.profile.brandText}
          </span>
        </Link>

        {/* Center links (desktop) */}
        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <button
              key={item.to}
              type="button"
              onClick={() => handleLinkClick(item)}
              className="rounded-lg px-3 py-2 text-[13px] font-medium text-muted transition-colors hover:bg-surface-2 hover:text-ink"
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          {/* Bilingual toggle EN | ID */}
          <div
            className="inline-flex items-center rounded-lg border border-line bg-surface-2 p-0.5 font-mono text-[11px] font-medium"
            role="group"
            aria-label={t.nav.toggleLanguage}
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`rounded-md px-2 py-1 transition-colors ${
                lang === 'en' ? 'bg-accent text-white shadow-sm' : 'text-muted hover:text-ink'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('id')}
              aria-pressed={lang === 'id'}
              className={`rounded-md px-2 py-1 transition-colors ${
                lang === 'id' ? 'bg-accent text-white shadow-sm' : 'text-muted hover:text-ink'
              }`}
            >
              ID
            </button>
          </div>

          {/* Theme toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t.nav.toggleTheme}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface-2 text-ink transition-colors hover:border-accent-border hover:text-accent"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Desktop CTA */}
          <button
            type="button"
            onClick={handleContactClick}
            className="hidden rounded-lg bg-ink px-4 py-2 text-[13px] font-semibold text-surface transition-all hover:-translate-y-0.5 hover:bg-accent hover:text-white md:inline-flex"
          >
            {t.nav.contactCta}
          </button>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={menuOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface-2 text-ink transition-colors hover:text-accent lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-[95] lg:hidden">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute left-1/2 top-[84px] w-[92%] max-w-[420px] -translate-x-1/2 rounded-2xl border border-line bg-surface p-4 shadow-2xl">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.to}
                  type="button"
                  onClick={() => handleLinkClick(item)}
                  className="w-full rounded-xl px-4 py-3 text-left text-sm font-medium text-ink transition-colors hover:bg-surface-2 hover:text-accent"
                >
                  {item.label}
                </button>
              ))}
              <div className="my-2 h-px bg-line" />
              <button
                type="button"
                onClick={handleContactClick}
                className="w-full rounded-xl bg-accent px-4 py-3 text-center text-sm font-semibold text-white transition-opacity hover:opacity-90"
              >
                {t.nav.contactCta}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

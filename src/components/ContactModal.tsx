import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2, Send, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { submitContactMessage } from '../lib/api';

interface ContactModalProps {
  open: boolean;
  onClose: () => void;
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const { t, lang } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [company, setCompany] = useState(''); // honeypot
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMode, setSuccessMode] = useState<'db' | 'preview' | null>(null);

  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  if (!open) return null;

  const resetAndClose = () => {
    setError(null);
    setSuccessMode(null);
    setIsSubmitting(false);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setCompany('');
    onClose();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (company.trim() !== '') {
      setSuccessMode('preview');
      return;
    }

    if (name.trim().length < 2) {
      setError(t.contact.errName);
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError(t.contact.errEmail);
      return;
    }
    if (message.trim().length < 10) {
      setError(t.contact.errMessage);
      return;
    }

    setIsSubmitting(true);
    const result = await submitContactMessage({
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
      language: lang,
      company,
    });
    setIsSubmitting(false);

    if (!result.ok) {
      setError(result.error || t.contact.errServer);
      return;
    }

    setSuccessMode(result.mode === 'db' ? 'db' : 'preview');
  };

  return (
    <div
      className="fixed inset-0 z-[150] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div className="absolute inset-0 bg-black/55 backdrop-blur-sm" onClick={resetAndClose} />

      <div className="animate-fade-up relative z-10 w-full max-w-lg rounded-3xl border border-line bg-surface p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 id="contact-modal-title" className="text-xl font-bold tracking-tight text-ink">
              {t.contact.modalTitle}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-muted">{t.contact.modalSubtitle}</p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label={t.contact.closeBtn}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-2 text-ink transition-colors hover:border-accent-border hover:text-accent"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {successMode ? (
          <div className="mt-6 rounded-2xl border border-accent-border bg-accent-soft p-6 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-accent" />
            <h4 className="mt-3 text-base font-bold text-ink">
              {successMode === 'db' ? t.contact.dbSuccessTitle : t.contact.previewSuccessTitle}
            </h4>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              {successMode === 'db' ? t.contact.dbSuccessDesc : t.contact.previewSuccessDesc}
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-5 rounded-xl bg-ink px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-surface transition-colors hover:bg-accent hover:text-white"
            >
              {t.contact.closeBtn}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
            {/* Hidden honeypot anti-spam field */}
            <input
              type="text"
              name="company"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted"
                >
                  {t.contact.nameLabel} *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  disabled={isSubmitting}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.contact.namePlaceholder}
                  className="w-full rounded-xl border border-line bg-surface-2 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none disabled:opacity-60"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted"
                >
                  {t.contact.emailLabel} *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  disabled={isSubmitting}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={t.contact.emailPlaceholder}
                  className="w-full rounded-xl border border-line bg-surface-2 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none disabled:opacity-60"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted"
              >
                {t.contact.subjectLabel}
              </label>
              <input
                id="contact-subject"
                type="text"
                disabled={isSubmitting}
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder={t.contact.subjectPlaceholder}
                className="w-full rounded-xl border border-line bg-surface-2 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none disabled:opacity-60"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-muted"
              >
                {t.contact.messageLabel} *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                disabled={isSubmitting}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.contact.messagePlaceholder}
                className="w-full resize-none rounded-xl border border-line bg-surface-2 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-accent focus:outline-none disabled:opacity-60"
              />
            </div>

            {error && (
              <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-3.5 py-2 text-xs font-medium text-red-600 dark:text-red-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>{t.contact.submittingBtn}</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>{t.contact.submitBtn}</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

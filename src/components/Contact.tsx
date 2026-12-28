import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  FileText,
  Linkedin,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useLanguage } from '../context/LanguageContext';
import { ContactModal } from './ContactModal';
import { ScrollReveal } from './ScrollReveal';

export function Contact() {
  const { content } = useContent();
  const { t, loc } = useLanguage();
  const { contact, profile } = content;
  const [modalOpen, setModalOpen] = useState(false);

  const cards = [
    {
      num: '01',
      label: t.contact.emailLabel,
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: Mail,
    },
    {
      num: '02',
      label: t.contact.linkedinLabel,
      value: profile.linkedinLabel,
      href: profile.linkedinUrl,
      icon: Linkedin,
    },
    {
      num: '03',
      label: t.contact.whatsappLabel,
      value: profile.whatsappDisplay,
      href: profile.whatsappUrl,
      icon: MessageCircle,
    },
  ];

  return (
    <section id="contact" className="section-shell">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16">
        {/* Left: Split Headline */}
        <ScrollReveal>
          <div>
            <div className="section-label">{t.contact.eyebrow}</div>
            <h2 className="mt-2 text-[clamp(2.6rem,6vw,4.5rem)] font-black leading-[0.96] tracking-[-0.04em] text-ink">
              <span className="block">{loc(contact.headlineLead)}</span>
              <span className="block text-accent">{loc(contact.headlineAccent)}</span>
              <span className="block">{loc(contact.headlineEnd)}</span>
            </h2>

            <p className="mt-6 max-w-md text-base font-medium text-ink">
              {loc(contact.description)}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted">
              {loc(contact.secondary)}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-ink px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-surface transition-all hover:-translate-y-0.5 hover:bg-accent hover:text-white"
              >
                <FileText className="h-4 w-4" />
                <span>{t.contact.downloadCv}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={profile.portfolioPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-5 py-3 text-xs font-semibold uppercase tracking-[0.1em] text-ink transition-all hover:-translate-y-0.5 hover:border-accent-border hover:text-accent"
              >
                <FileText className="h-4 w-4" />
                <span>{t.contact.fullPortfolioPdf}</span>
              </a>
            </div>
          </div>
        </ScrollReveal>

        {/* Right: 3 Numbered Cards + Send Message CTA */}
        <ScrollReveal delay={100}>
          <div className="space-y-3.5">
            {cards.map((card) => {
              const Icon = card.icon;
              return (
                <a
                  key={card.num}
                  href={card.href}
                  target={card.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={card.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  className="group flex items-center gap-4 rounded-2xl border border-line bg-surface/90 p-5 shadow-sm backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-accent-border hover:shadow-md"
                >
                  <span className="font-mono text-xs font-semibold text-accent">{card.num}</span>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-surface-2 text-ink transition-colors group-hover:border-accent-border group-hover:bg-accent-soft group-hover:text-accent">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
                      {card.label}
                    </span>
                    <span className="block truncate text-sm font-semibold text-ink sm:text-[15px]">
                      {card.value}
                    </span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                </a>
              );
            })}

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-accent px-6 py-4 text-sm font-semibold uppercase tracking-[0.1em] text-white shadow-sm transition-all hover:-translate-y-0.5 hover:opacity-95 hover:shadow-md"
            >
              <span>{t.contact.sendMessageBtn}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </ScrollReveal>
      </div>

      <ContactModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}

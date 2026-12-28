import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { en, type Dictionary } from '../i18n/en';
import { id } from '../i18n/id';
import type { Language, LocalizedText } from '../types/portfolio';

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  t: Dictionary;
  loc: (text: LocalizedText | string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);
const STORAGE_KEY = 'porto-nurul-lang';
const dictionaries: Record<Language, Dictionary> = { en, id };

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'en';
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'id' || saved === 'en' ? saved : 'en';
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const setLang = useCallback((next: Language) => setLangState(next), []);
  const toggleLang = useCallback(() => setLangState((prev) => (prev === 'en' ? 'id' : 'en')), []);
  const loc = useCallback(
    (text: LocalizedText | string) => (typeof text === 'string' ? text : text[lang] || text.en),
    [lang]
  );

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t: dictionaries[lang], loc }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
  return ctx;
}

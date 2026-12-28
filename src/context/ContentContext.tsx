import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { defaultContent } from '../data/defaultContent';
import { fetchRemoteContent, saveRemoteContent, type SaveContentResult } from '../lib/api';
import type { PortfolioContent } from '../types/portfolio';

interface ContentContextValue {
  content: PortfolioContent;
  updateContent: (next: PortfolioContent) => void;
  saveContent: (next: PortfolioContent) => Promise<SaveContentResult>;
  resetToDefault: () => void;
  isLocalPreview: boolean;
  isLoadingRemote: boolean;
  isSaving: boolean;
  contentSource: 'db' | 'seed' | 'local';
}

const ContentContext = createContext<ContentContextValue | null>(null);
const STORAGE_KEY = 'porto-nurul-content-v1';

function mergeWithDefault(partial: Partial<PortfolioContent>): PortfolioContent {
  if (!partial.sections || !Array.isArray(partial.sections)) return defaultContent;
  return {
    ...defaultContent,
    ...partial,
    profile: { ...defaultContent.profile, ...(partial.profile ?? {}) },
    hero: { ...defaultContent.hero, ...(partial.hero ?? {}) },
    about: { ...defaultContent.about, ...(partial.about ?? {}) },
    capabilities: { ...defaultContent.capabilities, ...(partial.capabilities ?? {}) },
    contact: { ...defaultContent.contact, ...(partial.contact ?? {}) },
    designShowcaseSlide: {
      ...defaultContent.designShowcaseSlide,
      ...(partial.designShowcaseSlide ?? {}),
    },
  };
}

function loadLocalDraft(): PortfolioContent | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return mergeWithDefault(JSON.parse(raw) as Partial<PortfolioContent>);
  } catch {
    return null;
  }
}

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<PortfolioContent>(
    () => loadLocalDraft() ?? defaultContent
  );
  const [contentSource, setContentSource] = useState<'db' | 'seed' | 'local'>(() =>
    loadLocalDraft() ? 'local' : 'seed'
  );
  const [isLoadingRemote, setIsLoadingRemote] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let active = true;
    fetchRemoteContent()
      .then((res) => {
        if (!active) return;
        if (res.source === 'db' && res.payload) {
          setContent(mergeWithDefault(res.payload));
          setContentSource('db');
        } else if (res.source === 'seed') {
          const draft = loadLocalDraft();
          setContent(draft ?? defaultContent);
          setContentSource(draft ? 'local' : 'seed');
        }
      })
      .finally(() => {
        if (active) setIsLoadingRemote(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const persistLocal = (next: PortfolioContent) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage quota errors
    }
  };

  const updateContent = useCallback((next: PortfolioContent) => {
    const stamped: PortfolioContent = { ...next, updatedAt: new Date().toISOString() };
    setContent(stamped);
    persistLocal(stamped);
    setContentSource((prev) => (prev === 'db' ? 'db' : 'local'));
  }, []);

  const saveContent = useCallback(async (next: PortfolioContent): Promise<SaveContentResult> => {
    setIsSaving(true);
    const stamped: PortfolioContent = { ...next, updatedAt: new Date().toISOString() };
    try {
      const result = await saveRemoteContent(stamped);
      if (result.ok) {
        const finalContent = result.updatedAt
          ? { ...stamped, updatedAt: result.updatedAt }
          : stamped;
        setContent(finalContent);
        if (result.mode === 'db') {
          setContentSource('db');
          try {
            window.localStorage.removeItem(STORAGE_KEY);
          } catch {
            // ignore
          }
        } else {
          persistLocal(finalContent);
          setContentSource('local');
        }
      }
      return result;
    } finally {
      setIsSaving(false);
    }
  }, []);

  const resetToDefault = useCallback(() => {
    setContent(defaultContent);
    setContentSource('seed');
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
  }, []);

  return (
    <ContentContext.Provider
      value={{
        content,
        updateContent,
        saveContent,
        resetToDefault,
        isLocalPreview: contentSource !== 'db',
        isLoadingRemote,
        isSaving,
        contentSource,
      }}
    >
      {children}
    </ContentContext.Provider>
  );
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error('useContent must be used inside ContentProvider');
  return ctx;
}

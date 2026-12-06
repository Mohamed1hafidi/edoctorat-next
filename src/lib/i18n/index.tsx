'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import fr from './fr.json';
import ar from './ar.json';
import eng from './eng.json';
import ce from './ce.json';

export type Lang = 'fr' | 'ar' | 'eng' | 'ce';

const dictionaries: Record<Lang, any> = { fr, ar, eng, ce };
export const LANGS: Lang[] = ['fr', 'ar', 'eng', 'ce'];

function lookup(dict: any, key: string): string | undefined {
  const parts = key.split('.');
  let current = dict;
  for (const part of parts) {
    if (current == null) return undefined;
    current = current[part];
  }
  return typeof current === 'string' ? current : undefined;
}

type I18nContextValue = {
  lang: Lang;
  langs: Lang[];
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
};

const I18nContext = createContext<I18nContextValue | undefined>(undefined);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('fr');

  useEffect(() => {
    const stored = window.localStorage.getItem('lang') as Lang | null;
    if (stored && LANGS.includes(stored)) setLangState(stored);
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    if (typeof window !== 'undefined') window.localStorage.setItem('lang', next);
  }, []);

  const t = useCallback(
    (key: string) => {
      const value = lookup(dictionaries[lang], key);
      if (value !== undefined) return value;
      const fallback = lookup(dictionaries.fr, key);
      return fallback !== undefined ? fallback : key;
    },
    [lang]
  );

  const value = useMemo(() => ({ lang, langs: LANGS, setLang, t }), [lang, setLang, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useTranslation() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useTranslation must be used within an I18nProvider');
  }
  return ctx;
}

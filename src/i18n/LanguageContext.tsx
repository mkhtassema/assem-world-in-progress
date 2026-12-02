import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { en } from '../content/en';
import { ru } from '../content/ru';
import { kz } from '../content/kz';
import type { Content } from '../content/types';
import { storage } from '../utils/storage';

export const languages = [
  { code: 'en', short: 'EN', name: 'English', html: 'en' },
  { code: 'ru', short: 'RU', name: 'Русский', html: 'ru' },
  { code: 'kz', short: 'KZ', name: 'Қазақша', html: 'kk' },
] as const;
export type Lang = (typeof languages)[number]['code'];
const dictionaries: Record<Lang, Content> = { en, ru, kz };

const Ctx = createContext<{ lang: Lang; t: Content; setLang: (l: Lang) => void } | null>(null);

function initialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  const value = fromUrl ?? storage.get('assem.lang');
  return value === 'ru' || value === 'kz' || value === 'en' ? value : 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setState] = useState<Lang>(initialLang);
  useEffect(() => {
    document.documentElement.lang = languages.find((l) => l.code === lang)!.html;
    storage.set('assem.lang', lang);
  }, [lang]);
  const setLang = useCallback((next: Lang) => {
    // A ?lang= link only sets the starting language; drop it so a reload keeps the visitor's own choice.
    const url = new URL(window.location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.delete('lang');
      window.history.replaceState(window.history.state, '', url);
    }
    const root = document.documentElement;
    root.classList.add('lang-switching');
    window.setTimeout(() => { setState(next); root.classList.remove('lang-switching'); }, 170);
  }, []);
  const value = useMemo(() => ({ lang, t: dictionaries[lang], setLang }), [lang, setLang]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLang() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useLang must be used inside LanguageProvider');
  return ctx;
}

import { useCallback, useEffect, useState } from 'react';
import { storage } from '../utils/storage';
import type { Theme } from '../experience/palette';

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setMatches(m.matches);
    on(); m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, [query]);
  return matches;
}
export const useReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)');

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'));
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#20201E' : '#F4F1EB');
  }, [theme]);
  const toggle = useCallback(() => {
    const root = document.documentElement;
    root.classList.add('theme-switching');
    window.setTimeout(() => root.classList.remove('theme-switching'), 700);
    setTheme((t) => { const next = t === 'dark' ? 'light' : 'dark'; storage.set('assem.theme', next); return next; });
  }, []);
  return { theme, toggle };
}

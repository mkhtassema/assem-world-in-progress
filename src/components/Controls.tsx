import { languages, useLang } from '../i18n/LanguageContext';
import type { Theme } from '../experience/palette';
import s from './Controls.module.css';

export function LanguageSwitcher() {
  const { lang, setLang, t } = useLang();
  return (
    <div role="group" aria-label={t.ui.language} className={s.langs}>
      {languages.map((l) => (
        <button key={l.code} type="button" aria-pressed={lang === l.code} aria-label={`${l.short}, ${l.name}`} onClick={() => lang !== l.code && setLang(l.code)}>{l.short}</button>
      ))}
    </div>
  );
}

export function ThemeToggle({ theme, onToggle }: { theme: Theme; onToggle: () => void }) {
  const { t } = useLang();
  const label = theme === 'dark' ? t.ui.themeToLight : t.ui.themeToDark;
  return (
    <button type="button" className={s.theme} onClick={onToggle} aria-label={label} title={label}>
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d={theme === 'dark' ? 'M12 4a8 8 0 0 0 0 16Z' : 'M12 4a8 8 0 0 1 0 16Z'} fill="currentColor" />
      </svg>
    </button>
  );
}

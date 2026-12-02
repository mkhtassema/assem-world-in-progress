import { Link, NavLink, useLocation } from 'react-router-dom';
import { rooms, site } from '../config/site';
import { useLang } from '../i18n/LanguageContext';
import type { Theme } from '../experience/palette';
import { LanguageSwitcher, ThemeToggle } from './Controls';
import { Mark } from './Logo';
import s from './Header.module.css';

export function Header({ theme, onTheme, onMenu, menuOpen, solid }: { theme: Theme; onTheme: () => void; onMenu: () => void; menuOpen: boolean; solid: boolean }) {
  const { t } = useLang();
  // The home page already has a large button for the same action.
  const onHome = useLocation().pathname === '/';
  return (
    <header className={`${s.header} ${solid ? s.solid : ''}`}>
      <Link to="/" className={s.logo}><Mark size={15} /><span lang="en"><span className="sr-only">{site.name[0]}</span>{site.name.slice(1)}</span><span className="sr-only">, {t.ui.home}</span></Link>
      <nav className={s.nav} aria-label={t.ui.mainNav}>
        {rooms.map((r) => <NavLink key={r.id} to={r.path} className={({ isActive }) => (isActive ? s.active : '')}>{t.titles[r.id]}</NavLink>)}
      </nav>
      <div className={s.tools}>
        {!onHome && <NavLink to="/explore" className={s.explore}>{t.home.invite}</NavLink>}
        <div className={s.prefs}><LanguageSwitcher /><ThemeToggle theme={theme} onToggle={onTheme} /></div>
        <button type="button" className={s.menu} onClick={onMenu} aria-haspopup="dialog" aria-expanded={menuOpen}>
          <span className={s.bars} aria-hidden="true" /><span className={s.menuText}>{t.ui.menu}</span>
        </button>
      </div>
    </header>
  );
}

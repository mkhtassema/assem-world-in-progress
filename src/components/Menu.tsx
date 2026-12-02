import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { rooms } from '../config/site';
import { useLang } from '../i18n/LanguageContext';
import type { Theme } from '../experience/palette';
import { LanguageSwitcher, ThemeToggle } from './Controls';
import s from './Menu.module.css';

/** A native modal dialog: focus trapping, Escape and background inertness come from the browser. */
export function Menu({ open, onClose, theme, onTheme, onReplay }: { open: boolean; onClose: () => void; theme: Theme; onTheme: () => void; onReplay: () => void }) {
  const { t } = useLang();
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current!;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  const items = [
    { to: '/', no: '01', label: t.ui.home, sub: t.home.subtitle },
    ...rooms.map((r) => ({ to: r.path, no: r.no, label: t.titles[r.id], sub: t.rooms[r.id].teaser })),
  ];
  return (
    <dialog ref={ref} className={s.menu} onClose={onClose} aria-label={t.ui.menu}>
      <div className={s.top}>
        <LanguageSwitcher /><ThemeToggle theme={theme} onToggle={onTheme} />
        <button type="button" className={s.close} onClick={onClose}>{t.ui.close}</button>
      </div>
      <nav aria-label={t.ui.sections}>
        <ul>
          <li><button type="button" onClick={onReplay}><span className={s.no}>00</span><span className={s.label}>{t.titles.entry}</span><span className={s.sub}>{t.ui.replayEntry}</span></button></li>
          {items.map((i) => (
            <li key={i.to}><NavLink to={i.to} end onClick={onClose}><span className={s.no}>{i.no}</span><span className={s.label}>{i.label}</span><span className={s.sub}>{i.sub}</span></NavLink></li>
          ))}
        </ul>
        <NavLink to="/explore" className="btn" onClick={onClose}>{t.home.invite}</NavLink>
      </nav>
    </dialog>
  );
}

import { useEffect, useRef, useState } from 'react';
import { useLang } from '../i18n/LanguageContext';
import { LanguageSwitcher } from './Controls';
import { Mark } from './Logo';
import s from './Entry.module.css';

/** 00: the entrance. It waits only for fonts and the first rendered frame, never longer than 4 seconds. */
export function Entry({ ready, webgl, onEnter }: { ready: boolean; webgl: boolean; onEnter: () => void }) {
  const { t } = useLang();
  const [fonts, setFonts] = useState(false);
  const [minTime, setMinTime] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    document.fonts.ready.then(() => setFonts(true));
    const a = window.setTimeout(() => setMinTime(true), 900);
    const b = window.setTimeout(() => setTimedOut(true), 4000);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);
  const done = timedOut || (fonts && minTime && ready);
  useEffect(() => { if (done) button.current?.focus({ preventScroll: true }); }, [done]);
  const enter = () => { setLeaving(true); window.setTimeout(onEnter, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 550); };
  return (
    <div className={`${s.entry} ${leaving ? s.leaving : ''} ${webgl ? '' : s.flat}`} role="dialog" aria-modal="true" aria-label={t.titles.entry}>
      <div className={s.top}><span className={s.brand}><Mark size={30} /></span><LanguageSwitcher /></div>
      <div className={s.bottom}>
        <h1 className={s.name}>{t.ui.siteName}</h1>
        <p className={s.sub}>{t.entry.subtitle}</p>
        <div className={s.action}>
          {done ? <button ref={button} type="button" className="btn btn-solid" onClick={enter}>{t.entry.enter}</button>
            : <div className={s.loading} role="status"><span>{t.entry.loading}</span><i /></div>}
        </div>
      </div>
    </div>
  );
}

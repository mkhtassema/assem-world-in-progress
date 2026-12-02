import { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { rooms } from '../config/site';
import { useLang } from '../i18n/LanguageContext';
import { StageContext } from '../experience/StageContext';
import s from './Home.module.css';

/** 01: the opening view, followed by a scroll-driven walk past every exhibit. */
export default function Home() {
  const { t } = useLang();
  const { setStage } = useContext(StageContext);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.stop)); }),
      { rootMargin: '-50% 0px -50% 0px' },
    );
    document.querySelectorAll('[data-stop]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (active === 0 || active > rooms.length) setStage({ view: 'home', framing: 'center' });
    else setStage({ view: rooms[active - 1].id, framing: active % 2 ? 'right' : 'left' });
  }, [active, setStage]);

  const go = (stop: number) => document.querySelector(`[data-stop="${stop}"]`)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });

  return (
    <>
      <section className={s.hero} data-stop="0">
        <div className={s.foot}>
          <h1 className={s.name}>{t.ui.siteName}</h1>
          <div className={s.under}>
            <p className={s.subtitle}>{t.home.subtitle}</p>
            <p className={s.introText}>{t.home.intro}</p>
            <div className={s.actions}>
              <Link to="/explore" className="btn btn-solid">{t.home.invite}</Link>
              <button type="button" className="btn" onClick={() => go(1)}>{t.home.walk}</button>
            </div>
          </div>
        </div>
      </section>

      <div aria-label={t.home.tourTitle} role="region">
        <h2 className="sr-only">{t.home.tourTitle}</h2>
        {rooms.map((r, i) => (
          <section key={r.id} className={`${s.stop} ${i % 2 ? s.flip : ''}`} data-stop={i + 1}>
            <div className={s.label}>
              <p className={s.object}>{i + 1}</p>
              <h3>{t.titles[r.id]}</h3>
              <p>{t.rooms[r.id].teaser}</p>
              <Link to={r.path} className="btn" aria-label={`${t.ui.enterRoom}: ${t.titles[r.id]}`}>{t.ui.enterRoom}</Link>
            </div>
          </section>
        ))}
      </div>

      <section className={s.end} data-stop={rooms.length + 1}>
        <p>{t.home.end}</p>
        <Link to="/explore" className="btn btn-solid">{t.home.invite}</Link>
      </section>

      <div className={s.rail} role="group" aria-label={t.home.tourTitle}>
        {[t.ui.home, ...rooms.map((r) => t.titles[r.id])].map((name, i) => (
          <button key={i} type="button" onClick={() => go(i)} aria-label={name} title={name} aria-current={active === i ? 'step' : undefined} />
        ))}
      </div>
    </>
  );
}

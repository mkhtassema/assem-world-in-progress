import { useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { rooms, hallNo } from '../config/site';
import { useLang } from '../i18n/LanguageContext';
import { StageContext, useStage } from '../experience/StageContext';
import { orbit } from '../experience/orbit';
import { labelNodes } from '../experience/labels';
import { FallbackMap } from '../components/FallbackMap';
import { useMediaQuery } from '../hooks';
import s from './Explore.module.css';

export default function Explore() {
  const { t } = useLang();
  const { webgl, hovered } = useContext(StageContext);
  const navigate = useNavigate();
  const touch = useMediaQuery('(pointer: coarse)');
  useStage('explore', 'center');

  useEffect(() => {
    orbit.reset();
    if (!webgl) return;
    document.documentElement.classList.add('exploring');
    const key = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && e.target.closest('input, textarea, dialog')) return;
      if (e.key === 'ArrowLeft') orbit.rotate(0.25);
      else if (e.key === 'ArrowRight') orbit.rotate(-0.25);
      else if (e.key === '+' || e.key === '=') orbit.zoom(0.88);
      else if (e.key === '-') orbit.zoom(1.14);
      else if (e.key === 'Escape') navigate('/');
    };
    window.addEventListener('keydown', key);
    return () => { document.documentElement.classList.remove('exploring'); window.removeEventListener('keydown', key); };
  }, [webgl, navigate]);

  if (!webgl) return <><h1 className="sr-only">{t.explore.title}</h1><FallbackMap /></>;

  return (
    <div className={s.explore}>
      <div className={s.heading}>
        <h1>{t.explore.title}</h1>
        <p>{touch ? t.explore.hintTouch : t.explore.hintDesktop}</p>
      </div>
      <nav aria-label={t.explore.destinations}>
        {rooms.map((r) => (
          <Link key={r.id} to={r.path} className={`${s.pin} ${hovered === r.id ? s.hot : ''}`}
            ref={(node) => { if (node) labelNodes.set(r.id, node); else labelNodes.delete(r.id); }}>
            <small>{hallNo(r.id)}</small>{t.titles[r.id]}
          </Link>
        ))}
      </nav>
      <div className={s.controls}>
        <button type="button" onClick={() => orbit.rotate(0.5)} aria-label={t.explore.rotateLeft} title={t.explore.rotateLeft}>↺</button>
        <button type="button" onClick={() => orbit.rotate(-0.5)} aria-label={t.explore.rotateRight} title={t.explore.rotateRight}>↻</button>
        <button type="button" onClick={() => orbit.zoom(0.85)} aria-label={t.explore.zoomIn} title={t.explore.zoomIn}>+</button>
        <button type="button" onClick={() => orbit.zoom(1.18)} aria-label={t.explore.zoomOut} title={t.explore.zoomOut}>−</button>
        <button type="button" className={s.reset} onClick={orbit.reset}>{t.explore.reset}</button>
        <Link to="/" className={s.reset}>{t.ui.back}</Link>
      </div>
    </div>
  );
}

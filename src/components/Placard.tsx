import { useContext, useEffect, useRef, useState } from 'react';
import { hallNo, type RoomId } from '../config/site';
import { useLang } from '../i18n/LanguageContext';
import { StageContext } from '../experience/StageContext';
import { animateExhibit } from '../experience/animate';
import { useMediaQuery, useReducedMotion } from '../hooks';
import s from './Placard.module.css';

/** Museum wall label that opens to explain the exhibit belonging to a room. */
export function Placard({ room }: { room: RoomId }) {
  const { t } = useLang();
  const { webgl } = useContext(StageContext);
  const reducedMotion = useReducedMotion();
  const narrow = useMediaQuery('(max-aspect-ratio: 9/10), (max-height: 520px)');
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const id = `placard-${room}`;

  const close = () => { setOpen(false); toggle.current?.focus(); };

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', key); };
  }, [open]);

  const play = () => {
    // On small screens the card covers the object, so step out of the way first.
    if (narrow) close();
    animateExhibit(room);
  };

  return (
    <div ref={root} className={s.placard}>
      <button ref={toggle} type="button" className={s.label} aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <span className={s.no}>{hallNo(room)}</span>
        <span>{t.titles[room]}</span>
        <i aria-hidden="true">{open ? '×' : 'i'}</i>
      </button>
      <div id={id} className={s.card} role="region" aria-label={`${t.ui.exhibit}: ${t.rooms[room].object}`} hidden={!open}>
        <span className={s.obj}>{t.rooms[room].object}</span>
        <p>{t.rooms[room].story}</p>
        {/* Nothing to animate without 3D, and no motion is offered to people who asked for less of it. */}
        {webgl && !reducedMotion && <button type="button" className="btn" onClick={play}>{t.ui.animate}</button>}
      </div>
    </div>
  );
}

import { Link } from 'react-router-dom';
import { rooms, hallNo } from '../config/site';
import { useLang } from '../i18n/LanguageContext';
import { Mark } from './Logo';
import s from './FallbackMap.module.css';

/** Static composition shown where 3D cannot run. */
export function Backdrop() {
  return <div className={s.backdrop} aria-hidden="true"><i /><i /><i /><span><Mark size={260} /></span></div>;
}

export function FallbackMap() {
  const { t } = useLang();
  return (
    <div className={s.wrap}>
      <p>{t.fallback.note}</p>
      <ul className={s.map}>
        {rooms.map((r) => <li key={r.id}><Link to={r.path}><span>{hallNo(r.id)}</span><strong>{t.rooms[r.id].object}</strong><em>{t.titles[r.id]}</em></Link></li>)}
      </ul>
    </div>
  );
}

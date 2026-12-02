import { Link } from 'react-router-dom';
import { rooms, type RoomId } from '../config/site';
import { useLang } from '../i18n/LanguageContext';
import s from './Room.module.css';

export function NextRoom({ room }: { room: RoomId }) {
  const { t } = useLang();
  const i = rooms.findIndex((r) => r.id === room);
  const next = rooms[(i + 1) % rooms.length];
  return (
    <nav className={s.next} aria-label={t.ui.nextRoom}>
      <Link to={next.path}><small>{t.ui.nextRoom}</small><strong>{t.titles[next.id]}</strong><span className={`btn ${s.nextGo}`}>{t.ui.enterRoom}</span></Link>
      <Link to="/explore" className={s.nextAlt}>{t.home.invite}</Link>
    </nav>
  );
}

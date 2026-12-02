import type { RoomId } from '../config/site';
import { useLang } from '../i18n/LanguageContext';
import { useStage } from '../experience/StageContext';
import { Placard } from './Placard';
import s from './Room.module.css';

export function RoomHero({ room }: { room: RoomId }) {
  const { t } = useLang();
  useStage(room, 'right');
  return (
    <section className={s.hero}>
      <div className={s.heroText}>
        <h1 className={s.title}>{t.titles[room]}</h1>
        <p className={s.lead}>{t.rooms[room].lead}</p>
      </div>
      <Placard key={room} room={room} />
    </section>
  );
}

import { Link } from 'react-router-dom';
import { useLang } from '../i18n/LanguageContext';
import { projects } from '../content/shared';
import { RoomHero } from '../components/RoomHero';
import { NextRoom } from '../components/NextRoom';
import { Cover } from '../components/Cover';
import { Reveal } from '../components/Reveal';
import s from './Projects.module.css';

export default function Projects() {
  const { t } = useLang();
  return (
    <>
      <RoomHero room="projects" />
      <section className={`sheet ${s.gallery}`}>
        <p className={s.note}>{t.projects.note}</p>
        <ul>
          {projects.map((p) => {
            const text = t.projects.items[p.id];
            return (
              <li key={p.id}>
                <Reveal>
                  <Link to={`/projects/${p.id}`} className={s.work}>
                    <span className={s.frame}><Cover project={p} alt={t.projects.coverAlt} /></span>
                    <span className={s.caption}>
                      <h2>{text.title}</h2>
                      <span>{text.description}</span>
                      <span className={s.open}>{t.projects.open}</span>
                    </span>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </section>
      <NextRoom room="projects" />
    </>
  );
}

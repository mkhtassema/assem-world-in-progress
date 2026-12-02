import { useLang } from '../i18n/LanguageContext';
import { RoomHero } from '../components/RoomHero';
import { NextRoom } from '../components/NextRoom';
import s from './About.module.css';

export default function About() {
  const { t } = useLang();
  const a = t.about;
  return (
    <>
      <RoomHero room="about" />
      <div className="sheet">
        <section className={s.chapter}>
          <h2>{a.introTitle}</h2>
          <div>{a.intro.map((p, i) => <p key={i} className={i === 0 ? s.opening : ''}>{p}</p>)}</div>
        </section>
        <section className={s.philosophy}>
          <h2>{a.philosophyTitle}</h2>
          <blockquote>{a.philosophy[0]}</blockquote>
        </section>
        <section className={s.values}>
          <div className={s.valuesHead}><h2>{a.valuesTitle}</h2></div>
          <ul>{a.values.map((v) => <li key={v.name}><h3>{v.name}</h3><p>{v.text}</p></li>)}</ul>
        </section>
        <section className={s.chapter}>
          <h2>{a.educationTitle}</h2>
          <div>
            {a.education.map((e, i) => (
              <article key={i} className={s.education}>
                <p className={s.period}>{e.period}</p>
                <h3>{e.school}</h3>
                <p>{e.programme}</p>
                {e.note && <p>{e.note}</p>}
              </article>
            ))}
          </div>
        </section>
        <section className={s.chapter}>
          <h2>{a.subjectsTitle}</h2>
          <div className={s.subjects}>
            {a.subjects.map((g) => (
              <div key={g.name}><h3>{g.name}</h3><ul>{g.items.map((x) => <li key={x}>{x}</li>)}</ul></div>
            ))}
          </div>
        </section>
        <section className={s.chapter}>
          <h2>{a.currentTitle}</h2>
          <div className={s.subjects}><ul>{a.current.map((x) => <li key={x}>{x}</li>)}</ul></div>
        </section>
        <section className={s.chapter}>
          <h2>{a.plansTitle}</h2>
          <div>{a.plans.map((x) => <p key={x} className={s.large}>{x}</p>)}</div>
        </section>
      </div>
      <NextRoom room="about" />
    </>
  );
}

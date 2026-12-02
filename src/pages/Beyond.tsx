import { useState } from 'react';
import { useLang } from '../i18n/LanguageContext';
import { topics, type TopicId } from '../content/shared';
import { RoomHero } from '../components/RoomHero';
import { NextRoom } from '../components/NextRoom';
import s from './Beyond.module.css';

export default function Beyond() {
  const { t } = useLang();
  const [open, setOpen] = useState<TopicId | null>('languages');
  return (
    <>
      <RoomHero room="beyond" />
      <section className={`sheet ${s.beyond}`}>
        <p className={s.note}>{t.beyond.note}</p>
        <ul>
          {topics.map((id, i) => {
            const item = t.beyond.topics[id];
            const expanded = open === id;
            return (
              <li key={id} className={expanded ? s.open : ''}>
                <h2>
                  <button type="button" aria-expanded={expanded} aria-controls={`topic-${id}`} onClick={() => setOpen(expanded ? null : id)}>
                    <span className={`${s.form} ${s[`form${i}`]}`} aria-hidden="true" />
                    <span>{item.name}</span>
                  </button>
                </h2>
                <div id={`topic-${id}`} className={s.panel} inert={!expanded}>
                  <div><p className={s.prompt}>{item.prompt}</p><p>{item.story}</p></div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
      <NextRoom room="beyond" />
    </>
  );
}

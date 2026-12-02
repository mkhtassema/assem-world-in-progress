import { useState } from 'react';
import { useLang } from '../i18n/LanguageContext';
import { journey, type JourneyType, type JourneyId } from '../content/shared';
import { RoomHero } from '../components/RoomHero';
import { NextRoom } from '../components/NextRoom';
import { ExternalLink } from '../components/ExternalLink';
import s from './Journey.module.css';

const types: JourneyType[] = ['education', 'work', 'project'];

export default function Journey() {
  const { t } = useLang();
  const j = t.journey;
  const [filter, setFilter] = useState<JourneyType | 'all'>('all');
  const [open, setOpen] = useState<JourneyId | null>(null);
  const shown = journey.filter((e) => filter === 'all' || e.type === filter);
  return (
    <>
      <RoomHero room="journey" />
      <section className={`sheet ${s.journey}`}>
        <p className={s.note}>{j.note}</p>
        <div className={s.filters} role="group" aria-label={j.filterLabel}>
          {(['all', ...types] as const).map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>{f === 'all' ? j.all : j.types[f]}</button>
          ))}
        </div>
        <p className="sr-only" role="status">{shown.length}</p>
        {shown.length === 0 ? <p>{j.empty}</p> : (
          <ol className={s.stair} key={filter} style={{ '--count': shown.length } as React.CSSProperties}>
            {shown.map((e, i) => {
              const item = j.items[e.id];
              const expanded = open === e.id;
              return (
                <li key={e.id} style={{ '--step': i } as React.CSSProperties}>
                  <p className={s.meta}><span>{j.types[e.type]}</span>{e.date && <span>{e.date}</span>}</p>
                  <h2>{item.title}</h2>
                  <p className={s.place}>{item.place}</p>
                  <button type="button" className={s.toggle} aria-expanded={expanded} aria-controls={`step-${e.id}`} onClick={() => setOpen(expanded ? null : e.id)}>
                    {expanded ? t.ui.close : j.details}<i aria-hidden="true">{expanded ? '−' : '+'}</i>
                  </button>
                  <div id={`step-${e.id}`} className={s.body} hidden={!expanded}>
                    <p>{item.text}</p>
                    {item.points && item.points.length > 0 && <ul className={s.points}>{item.points.map((p, k) => <li key={k}>{p}</li>)}</ul>}
                    {e.url && <ExternalLink url={e.url} label={j.link} />}
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </section>
      <NextRoom room="journey" />
    </>
  );
}

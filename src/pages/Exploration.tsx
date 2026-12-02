import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useLang } from '../i18n/LanguageContext';
import { fields, type FieldId } from '../content/shared';
import { RoomHero } from '../components/RoomHero';
import { NextRoom } from '../components/NextRoom';
import { FieldFigure } from '../components/FieldFigure';
import s from './Exploration.module.css';

// Position of each field on the chart, in a 400 × 400 drawing.
const places: Record<FieldId, [number, number]> = { technology: [200, 40], systems: [338, 148], creative: [296, 322], languages: [104, 322], problems: [62, 148] };

/** Turns the {beyond} marker in a text into a link to that room. */
function withRoomLink(text: string, label: string) {
  const [before, after] = text.split('{beyond}');
  return after === undefined ? text : <>{before}<Link to="/beyond">{label}</Link>{after}</>;
}

export default function Exploration() {
  const { t } = useLang();
  const x = t.exploration;
  const [params] = useSearchParams();
  const initial = fields.find((f) => f === params.get('field')) ?? 'technology';
  const [selected, setSelected] = useState<FieldId>(initial);
  const item = x.fields[selected];
  const [sx, sy] = places[selected];
  return (
    <>
      <RoomHero room="exploration" />
      <section className={`sheet ${s.atlas}`}>
        <div>
          <p className={s.note}>{x.note}</p>
          <div className={s.map} role="group" aria-label={x.mapLabel}>
            <svg viewBox="0 0 400 400" aria-hidden="true">
              {[70, 118, 164].map((r) => <circle key={r} cx="200" cy="200" r={r} className={s.orbit} />)}
              <polygon points={fields.map((f) => places[f].join(',')).join(' ')} className={s.web} />
              <line x1="200" y1="200" x2={sx} y2={sy} className={s.ray} />
              <circle cx="200" cy="200" r="68" className={s.core} />
              <g transform="translate(200 200)"><FieldFigure id={selected} /></g>
            </svg>
            {fields.map((f) => (
              <button key={f} type="button" className={s.node} style={{ left: `${places[f][0] / 4}%`, top: `${places[f][1] / 4}%` }}
                aria-pressed={selected === f} aria-controls="field-panel" onClick={() => setSelected(f)}>
                <i aria-hidden="true" /><span>{x.fields[f].name}</span>
              </button>
            ))}
          </div>
        </div>
        <article id="field-panel" className={s.panel} aria-live="polite">
          <div key={selected} className="reveal">
            <h2>{item.name}</h2>
            <h3>{x.whatTitle}</h3><p>{item.description}</p>
            {item.threads && <><h3>{x.threadsTitle}</h3><p>{withRoomLink(item.threads, t.titles.beyond)}</p></>}
            {item.evidence && <><h3>{x.evidenceTitle}</h3><p>{item.evidence}</p></>}
          </div>
        </article>
      </section>
      <NextRoom room="exploration" />
    </>
  );
}

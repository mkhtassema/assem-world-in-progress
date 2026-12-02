import { useState } from 'react';
import { site } from '../config/site';
import { useLang } from '../i18n/LanguageContext';
import { RoomHero } from '../components/RoomHero';
import { NextRoom } from '../components/NextRoom';
import { ExternalLink } from '../components/ExternalLink';
import s from './Connect.module.css';

export default function Connect() {
  const { t } = useLang();
  const c = t.connect;
  const [copy, setCopy] = useState<'idle' | 'copied' | 'failed'>('idle');
  const { email, linkedin, github } = site.contact;
  const none = !email && !linkedin && !github && site.socials.length === 0;
  const copyEmail = () => (navigator.clipboard?.writeText(email) ?? Promise.reject()).then(() => setCopy('copied'), () => setCopy('failed'));
  return (
    <>
      <RoomHero room="connect" />
      <section className={`sheet ${s.connect}`}>
        <h2 className={s.closing}>{c.closing}</h2>
        <div className={s.grid}>
          <p className={s.small}>{c.closingSmall}{none && <><br /><br />{c.howTo}</>}</p>
          <dl>
            {email && (
              <div>
                <dt>{c.email}</dt>
                <dd>
                  <a className={s.address} href={`mailto:${email}`}>{email}</a>
                  <button type="button" className="btn" onClick={copyEmail}>{copy === 'copied' ? t.ui.copied : t.ui.copy}</button>
                  <span role="status" className={s.status}>{copy === 'failed' ? t.ui.copyFailed : ''}</span>
                </dd>
              </div>
            )}
            {linkedin && <div><dt>{c.linkedin}</dt><dd><ExternalLink url={linkedin} label={c.linkedin} /></dd></div>}
            {github && <div><dt>{c.github}</dt><dd><ExternalLink url={github} label={c.github} /></dd></div>}
            {site.socials.length > 0 && (
              <div><dt>{c.other}</dt><dd>{site.socials.map((x) => <ExternalLink key={x.label} url={x.url} label={x.label} />)}</dd></div>
            )}
          </dl>
        </div>
        <section className={s.privacy} aria-labelledby="privacy-title">
          <h2 id="privacy-title">{c.privacyTitle}</h2>
          <p>{c.privacy}</p>
        </section>
      </section>
      <NextRoom room="connect" />
    </>
  );
}

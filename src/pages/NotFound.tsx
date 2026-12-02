import { Link } from 'react-router-dom';
import { useLang } from '../i18n/LanguageContext';
import { useStage } from '../experience/StageContext';
import s from '../components/Room.module.css';

export default function NotFound() {
  const { t } = useLang();
  useStage('home', 'right');
  return (
    <section className={s.hero}>
      <div className={s.heroText}>
        <h1 className={s.title}>{t.notFound.title}</h1>
        <p className={s.lead}>{t.notFound.text}</p>
        <p><Link to="/" className="btn btn-solid">{t.ui.home}</Link></p>
      </div>
    </section>
  );
}

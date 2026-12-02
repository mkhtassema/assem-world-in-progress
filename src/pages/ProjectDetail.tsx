import { Link, useParams } from 'react-router-dom';
import { useLang } from '../i18n/LanguageContext';
import { projects } from '../content/shared';
import { useStage } from '../experience/StageContext';
import { Cover } from '../components/Cover';
import { ExternalLink } from '../components/ExternalLink';
import NotFound from './NotFound';
import s from './ProjectDetail.module.css';

export default function ProjectDetail() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.id === slug);
  return index < 0 ? <NotFound /> : <CaseStudy index={index} />;
}

function CaseStudy({ index }: { index: number }) {
  const { t } = useLang();
  useStage('projects', 'dim');
  const p = projects[index];
  const text = t.projects.items[p.id];
  const l = t.projects.labels;
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const block = (label: string, value: string) => value && <section className={s.block}><h2>{label}</h2><p>{value}</p></section>;
  return (
    <article className={`sheet-page ${s.case}`}>
      <header className={s.head}>
        <Link to="/projects" className={s.back}>{t.projects.allProjects}</Link>
        <h1>{text.title}</h1>
      </header>
      <figure className={s.cover}><Cover project={p} alt={t.projects.coverAlt} /></figure>
      <section className={`${s.block} ${s.first}`}><h2>{l.description}</h2><p>{text.description}</p></section>
      {block(l.problem, text.problem)}
      {block(l.concept, text.concept)}
      {block(l.role, text.role)}
      <section className={s.block}>
        <h2>{l.technologies}</h2>
        <ul className={s.tech}>{p.technologies.map((x) => <li key={x}>{x}</li>)}</ul>
      </section>
      {text.process.length > 0 && (
        <section className={s.block}>
          <h2>{l.process}</h2>
          <ol className={s.process}>{text.process.map((step, i) => <li key={i}>{step}</li>)}</ol>
        </section>
      )}
      {block(l.results, text.results)}
      {block(l.lessons, text.lessons)}
      {(p.github || p.demo) && (
        <section className={s.block}>
          <h2>{l.links}</h2>
          <div className={s.links}><ExternalLink url={p.github} label={l.github} /><ExternalLink url={p.demo} label={l.demo} /></div>
        </section>
      )}
      {projects.length > 1 && <nav className={s.pager} aria-label={t.projects.allProjects}>
        {projects.length > 2 && <Link to={`/projects/${prev.id}`}><small>{t.projects.previous}</small><span>{t.projects.items[prev.id].title}</span></Link>}
        <Link to={`/projects/${next.id}`}><small>{t.projects.next}</small><span>{t.projects.items[next.id].title}</span></Link>
      </nav>}
    </article>
  );
}

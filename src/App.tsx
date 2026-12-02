import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Route, Routes, useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import { rooms, type RoomId } from './config/site';
import { useLang } from './i18n/LanguageContext';
import { useMediaQuery, useReducedMotion, useTheme } from './hooks';
import { StageContext, type Stage } from './experience/StageContext';
import { supportsWebGL } from './experience/webgl';
import { completeWorld, onComplete } from './experience/completion';
import { session } from './utils/storage';
import { Header } from './components/Header';
import { Menu } from './components/Menu';
import { Entry } from './components/Entry';
import { Cursor } from './components/Cursor';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Backdrop } from './components/FallbackMap';
import Home from './pages/Home';
import Explore from './pages/Explore';
import NotFound from './pages/NotFound';
import type { ProjectId } from './content/shared';

// The 3D engine and the inner rooms are loaded only when needed.
const World = lazy(() => import('./experience/World'));
const About = lazy(() => import('./pages/About'));
const Exploration = lazy(() => import('./pages/Exploration'));
const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const Journey = lazy(() => import('./pages/Journey'));
const Beyond = lazy(() => import('./pages/Beyond'));
const Connect = lazy(() => import('./pages/Connect'));

const scrollMemory = new Map<string, number>();

export default function App() {
  const { t, lang } = useLang();
  const { theme, toggle } = useTheme();
  const location = useLocation();
  const navigationType = useNavigationType();
  const navigate = useNavigate();
  const reducedMotion = useReducedMotion();
  const lite = useMediaQuery('(max-width: 820px), (pointer: coarse)');
  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)');

  const [webgl, setWebgl] = useState(supportsWebGL);
  const [ready, setReady] = useState(false);
  const [stage, setStage] = useState<Stage>({ view: 'home', framing: 'center' });
  const [menuOpen, setMenuOpen] = useState(false);
  const [hovered, setHovered] = useState<RoomId | null>(null);
  const [scroll, setScroll] = useState({ past: false, moved: false });
  const [hidden, setHidden] = useState(document.hidden);
  const [toast, setToast] = useState(false);
  // The entrance greets first-time visitors at "/" (once per session) and is always available at /entry.
  const [entryOpen, setEntryOpen] = useState(() => location.pathname === '/entry' || (location.pathname === '/' && !session.get('assem.entered')));

  // After a change of address, the entrance is open only at /entry. This also covers the browser's Back button.
  const lastPath = useRef(location.pathname);
  useEffect(() => {
    if (lastPath.current === location.pathname) return;
    lastPath.current = location.pathname;
    setEntryOpen(location.pathname === '/entry');
  }, [location.pathname]);

  const enter = useCallback(() => {
    session.set('assem.entered', '1');
    setEntryOpen(false);
    if (location.pathname === '/entry') navigate('/', { replace: true });
    requestAnimationFrame(() => document.getElementById('main')?.focus({ preventScroll: true }));
  }, [location.pathname, navigate]);
  const openEntry = useCallback(() => { setMenuOpen(false); navigate('/entry'); }, [navigate]);

  // Scroll position: new pages start at the top; back and forward return to where you were.
  useEffect(() => { window.history.scrollRestoration = 'manual'; }, []);
  const key = location.key;
  useEffect(() => {
    const onScroll = () => {
      scrollMemory.set(key, window.scrollY);
      const past = window.scrollY > window.innerHeight * 1.02, moved = window.scrollY > 24;
      setScroll((s) => (s.past === past && s.moved === moved ? s : { past, moved }));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [key]);

  const first = useRef(true);
  useLayoutEffect(() => {
    setMenuOpen(false);
    setHovered(null);
    const top = navigationType === 'POP' ? scrollMemory.get(location.key) ?? 0 : 0;
    // Lazy rooms may not be tall enough yet, so retry briefly.
    let tries = 0, raf = 0;
    const apply = () => {
      window.scrollTo({ top, behavior: 'instant' });
      if (Math.abs(window.scrollY - top) > 2 && tries++ < 40) raf = requestAnimationFrame(apply);
      else setScroll({ past: window.scrollY > window.innerHeight * 1.02, moved: window.scrollY > 24 });
    };
    apply();
    if (!first.current) document.getElementById('main')?.focus({ preventScroll: true });
    first.current = false;
    return () => cancelAnimationFrame(raf);
    // Keyed on every navigation, so a link to the current page also returns to its top.
  }, [location.key]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    const [, section, slug] = location.pathname.split('/');
    let title: string = t.titles.notFound;
    if (!section) title = t.titles.home;
    else if (section === 'entry' || section === 'explore') title = t.titles[section];
    else if (section === 'projects' && slug) title = slug in t.projects.items ? t.projects.items[slug as ProjectId].title : t.titles.notFound;
    else if (rooms.some((r) => r.id === section)) title = t.titles[section as RoomId];
    document.title = `${title} · ${t.ui.siteName}`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.ui.description);
  }, [location.pathname, lang, t]);

  useEffect(() => {
    const on = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', on);
    return () => document.removeEventListener('visibilitychange', on);
  }, []);

  // Hidden surprise: type "assem" anywhere (or tap the monument five times).
  useEffect(() => {
    let typed = '', timer = 0;
    const keydown = (e: KeyboardEvent) => {
      if (e.key.length !== 1 || e.metaKey || e.ctrlKey) return;
      typed = (typed + e.key.toLowerCase()).slice(-5);
      if (typed === 'assem') completeWorld();
    };
    const off = onComplete(() => { setToast(true); clearTimeout(timer); timer = window.setTimeout(() => setToast(false), 4600); });
    window.addEventListener('keydown', keydown);
    return () => { off(); clearTimeout(timer); window.removeEventListener('keydown', keydown); };
  }, []);

  const select = useCallback((room: RoomId) => navigate(rooms.find((r) => r.id === room)!.path), [navigate]);
  const context = useMemo(() => ({ setStage, webgl, openEntry, hovered }), [webgl, openEntry, hovered]);

  const view = entryOpen ? 'entry' : stage.view;
  const framing = entryOpen ? 'center' : stage.framing;
  const isHome = location.pathname === '/' || location.pathname === '/entry';
  const isExplore = location.pathname === '/explore';
  const covered = !isHome && !isExplore && scroll.past;

  return (
    <StageContext.Provider value={context}>
      <a href="#main" className="skip" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>{t.ui.skip}</a>
      {webgl ? (
        <div className={`world ${ready ? 'is-ready' : ''} ${framing === 'dim' ? 'is-dim' : ''}`} role="img" aria-label={t.ui.worldLabel}>
          <ErrorBoundary onError={() => setWebgl(false)}>
            <Suspense fallback={null}>
              <World view={view} framing={framing} theme={theme} reducedMotion={reducedMotion} lite={lite}
                paused={hidden || menuOpen || covered} onSelect={select} onHover={setHovered} onReady={() => setReady(true)} onLost={() => setWebgl(false)} />
            </Suspense>
          </ErrorBoundary>
        </div>
      ) : !isExplore && <Backdrop />}

      <div className="shell" inert={entryOpen}>
        <Header theme={theme} onTheme={toggle} onMenu={() => setMenuOpen(true)} menuOpen={menuOpen} solid={scroll.moved && !isHome && !isExplore} />
        <main id="main" tabIndex={-1} key={location.pathname} className="page">
          <Suspense fallback={<div style={{ minHeight: '100svh' }} />}>
            <Routes location={location}>
              <Route path="/" element={<Home />} />
              <Route path="/entry" element={<Home />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/about" element={<About />} />
              <Route path="/exploration" element={<Exploration />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:slug" element={<ProjectDetail />} />
              <Route path="/journey" element={<Journey />} />
              <Route path="/beyond" element={<Beyond />} />
              <Route path="/connect" element={<Connect />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
      </div>

      <Menu open={menuOpen} onClose={() => setMenuOpen(false)} theme={theme} onTheme={toggle} onReplay={openEntry} />
      {entryOpen && <Entry ready={ready || !webgl} webgl={webgl} onEnter={enter} />}
      {finePointer && !reducedMotion && !menuOpen && <Cursor label={hovered && !entryOpen ? t.titles[hovered] : null} />}
      <div className={`toast ${toast ? 'is-shown' : ''}`} role="status">{toast ? t.egg.done : ''}</div>
    </StageContext.Provider>
  );
}

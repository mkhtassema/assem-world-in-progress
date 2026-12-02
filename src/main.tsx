import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, HashRouter } from 'react-router-dom';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/cormorant-garamond/500.css';
import '@fontsource-variable/manrope';
import '@fontsource-variable/onest';
import '@fontsource/space-mono/400.css';
import '@fontsource/ibm-plex-mono/400.css';
import './styles/tokens.css';
import './styles/base.css';
import App from './App';
import { LanguageProvider } from './i18n/LanguageContext';

// Clean URLs by default. Use VITE_ROUTER=hash for hosts that cannot rewrite paths to index.html.
const Router = import.meta.env.VITE_ROUTER === 'hash' ? HashRouter : BrowserRouter;
const base = import.meta.env.BASE_URL.startsWith('/') ? import.meta.env.BASE_URL : '/';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router {...(import.meta.env.VITE_ROUTER === 'hash' ? {} : { basename: base })}>
      <LanguageProvider><App /></LanguageProvider>
    </Router>
  </StrictMode>,
);

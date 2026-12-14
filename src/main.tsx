import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles/tokens.css';
import './styles/base.css';
import { localeFromPath } from './i18n/locales';
import App from './App';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App initialLocale={localeFromPath(window.location.pathname)} />
  </StrictMode>
);

// En production, le HTML est déjà là (scripts/prerender.mjs) ; en développement, `root` est vide.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);

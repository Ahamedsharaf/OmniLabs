import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import { loadPageView } from './site/page-views';
import { cmsRoute } from './cms/content';
import { emptySite, type SiteDocument } from './cms/model';
import './styles.css';
import './cms/website.css';

const root = document.getElementById('root')!;
const initial = document.getElementById('cms-initial');
const content = initial ? JSON.parse(initial.textContent || '{}') as SiteDocument : emptySite;
const route = cmsRoute(window.location.pathname, content);
const view = route && !route.entry ? await loadPageView(route.id) : null;
const app = <StrictMode><App initialPath={window.location.pathname + window.location.search + window.location.hash} initialView={view}
  initialSite={content} preview={initial?.dataset.preview === 'true'} /></StrictMode>;
if (root.querySelector('main')) hydrateRoot(root, app);
else createRoot(root).render(app);

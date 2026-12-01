import { renderToString } from 'react-dom/server';
import { App } from './App';
import { loadPageView } from './site/page-views';
import { cmsRoute } from './cms/content';
import { emptySite, type SiteDocument } from './cms/model';

export { pageEntry } from './site/page-views';

export async function render(path: string, site: SiteDocument = emptySite, preview = false) {
  const route = cmsRoute(path, site);
  const view = route && !route.entry ? await loadPageView(route.id) : null;
  return renderToString(<App initialPath={path} initialView={view} initialSite={site} preview={preview} />);
}

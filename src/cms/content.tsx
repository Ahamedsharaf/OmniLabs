import { useContext } from 'react';
import { SiteNavigation } from '../design/navigation';
import { SiteContent, useCmsPage } from './context';
import { Blocks, ContentImage } from './blocks';
import { collections, entryForPath, entryPath, type SiteDocument } from './model';
import { routeForPath } from '../site/routes.mjs';

export function cmsRoute(pathname: string, site: SiteDocument) {
  const path = pathname.replace(/\/+$/, '') || '/';
  const original = routeForPath(path);
  const entry = entryForPath(site, path);
  const edit = site.pages[path];
  if (!original && !entry) return undefined;
  return {
    id: original?.id ?? entry!.id,
    path,
    title: edit?.title || original?.title || `${entry!.title} — Orsen Labs`,
    description: edit?.description || original?.description || entry!.summary,
    entry,
  };
}

export function CmsEntryView() {
  const { site, path } = useContext(SiteContent);
  const entry = entryForPath(site, path);
  if (!entry) return null;
  const collection = collections[entry.kind];
  return <article className="cms-entry">
    <SiteNavigation light darkScroll />
    <header className="cms-entry-header">
      {collection.listing && <a href={collection.listing}>{collection.label}</a>}
      <h1 tabIndex={-1}>{entry.title}</h1>
      {entry.summary && <p>{entry.summary}</p>}
    </header>
    {entry.cover && <div className="cms-entry-cover"><ContentImage image={entry.cover} alt={entry.alt} eager /></div>}
    <Blocks blocks={entry.blocks} />
  </article>;
}

export function PageAdditions() {
  const { site, path } = useContext(SiteContent);
  const { page } = useCmsPage();
  const cards = site.entries.filter(entry => {
    const { listing } = collections[entry.kind];
    return path !== '/portfolio/software' && listing && (listing === path || (path === '/portfolio' && listing.startsWith('/portfolio/')));
  });
  return <>
    {cards.length > 0 && <section className="cms-entry-collection" aria-label={path === '/blog' ? 'Published articles' : 'Published projects'}>
      {cards.map(entry => <a key={entry.id} href={entryPath(entry)} className="cms-entry-card">
        {entry.cover && <ContentImage image={entry.cover} alt={entry.alt} sizes="(max-width: 720px) 100vw, 33vw" />}
        <div><h2>{entry.title}</h2>{entry.summary && <p>{entry.summary}</p>}</div>
      </a>)}
    </section>}
    {page && <Blocks blocks={page.blocks} />}
  </>;
}

export function CmsResponsiveStyles() {
  const { site, path } = useContext(SiteContent);
  const css = [site.pages['/@shared'], site.pages[path]]
    .flatMap(page => Object.entries(page?.nodes ?? {}))
    .filter(([, node]) => node.mobile && Object.keys(node.mobile).length)
    .map(([id, node]) => {
      const selector = `[data-cms-id="${id}"]`;
      const declarations = Object.entries(node.mobile!);
      const rule = (selectors: string, fields: [string, string][]) => fields.length
        ? `${selectors}{${fields.map(([property, value]) => `${property}:${value}!important`).join(';')}}` : '';
      const crops = declarations.filter(([property]) => property === 'object-fit' || property === 'object-position');
      return rule(selector, declarations) + rule(`${selector} > img,${selector} > picture > img`, crops);
    })
    .join('');
  return css && <style id="cms-responsive">{`@media (max-width:720px){${css}}`}</style>;
}

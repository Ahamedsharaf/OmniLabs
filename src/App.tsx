import { useCallback, useEffect, useRef, useState } from 'react';
import { SiteFooter } from './design/footer';
import { ContactForm } from './components/ContactForm';
import { MobileMenu } from './components/MobileMenu';
import { RouteAction } from './components/RouteAction';
import { RuntimeContext, type Overlay } from './site/runtime';
import { pagePath, routeForPath } from './site/routes.mjs';
import { siteConfig } from './site/config';
import { defaultSocialImage } from './site/social-images.mjs';
import { structuredDataJson } from './site/structured-data.mjs';
import { usePageMotion } from './components/usePageMotion';
import assets from './site/assets.json';
import { getPreparedView, loadPageView, type PageView } from './site/page-views';
import { prefetchHero, prefetchIndustryCards } from './site/prefetch-hero';
import { CmsShared, SiteContent } from './cms/context';
import { CmsEntryView, CmsResponsiveStyles, PageAdditions, cmsRoute } from './cms/content';
import { emptySite, type SiteDocument } from './cms/model';
import { PreviewBridge } from './cms/preview';

function fragmentTarget(path: string) {
  const hashIndex = path.indexOf('#');
  if (hashIndex === -1) return null;

  const hash = path.slice(hashIndex + 1);
  try {
    return document.getElementById(decodeURIComponent(hash));
  } catch {
    return document.getElementById(hash);
  }
}

function connectionAllowsPrefetch() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  return !connection?.saveData && !['slow-2g', '2g', '3g'].includes(connection?.effectiveType ?? '');
}

function prefetchPage(url: string, site: SiteDocument) {
  const route = routeForPath(pagePath(url));
  if (!route || !connectionAllowsPrefetch()) return;
  void loadPageView(route.id).catch(() => {});
  const edits = site.pages[route.path]?.nodes ?? {};
  if (!Object.values(edits).some(node => node.media)) {
    prefetchHero(route.id);
    if (route.id === 'industries') prefetchIndustryCards();
  }
}

export function App({ initialPath, initialView, initialSite = emptySite, preview = false }: {
  initialPath: string; initialView: PageView | null; initialSite?: SiteDocument; preview?: boolean;
}) {
  const [content, setContent] = useState(initialSite);
  const [{ location, View, navigation, restoreY }, setPage] = useState({
    location: initialPath, View: initialView, navigation: 0, restoreY: undefined as number | undefined,
  });
  const [overlay,setOverlay]=useState<Overlay|null>(null);
  const dialog=useRef<HTMLDialogElement>(null);
  const trigger=useRef<HTMLElement|null>(null);
  const currentLocation = useRef(initialPath);
  const scrollPositions = useRef(new Map<string, number>());
  const lastNavigation = useRef(-1);
  const requestNumber=useRef(0);
  const pathname = pagePath(location);
  const search = location.split('#', 1)[0].slice(pathname.length);
  const route=cmsRoute(pathname, content);
  usePageMotion(route?.id||'404');
  function close(){setOverlay(null);}

  useEffect(() => {
    if (preview || !connectionAllowsPrefetch()) return;
    let timer = 0;
    let idle = 0;
    const prepare = () => {
      timer = window.setTimeout(() => {
        const warm = () => {
          if (document.visibilityState !== 'visible') return;
          for (const id of ['solutions', 'creative', 'industries', 'portfolio', 'blog', 'contact-page']) {
            void loadPageView(id).catch(() => {});
          }
          if (!Object.values(content.pages['/industries']?.nodes ?? {}).some(node => node.media)) prefetchIndustryCards();
        };
        if ('requestIdleCallback' in window) idle = window.requestIdleCallback(warm, { timeout: 4000 });
        else warm();
      }, 1200);
    };
    if (document.readyState === 'complete') prepare();
    else window.addEventListener('load', prepare, { once: true });
    return () => {
      window.removeEventListener('load', prepare);
      window.clearTimeout(timer);
      if (idle && 'cancelIdleCallback' in window) window.cancelIdleCallback(idle);
    };
  }, [preview, content]);

  const navigate = useCallback((url: string, push = true) => {
    const request = ++requestNumber.current;
    const next = cmsRoute(pagePath(url), content);
    scrollPositions.current.set(currentLocation.current, window.scrollY);

    const commit = (view: PageView | null) => {
      if (request !== requestNumber.current) return;
      trigger.current = null;
      setOverlay(null);
      if (push && url !== window.location.pathname + window.location.search + window.location.hash) {
        window.history.pushState(null, '', url);
      }
      const restoreY = push ? undefined : scrollPositions.current.get(url);
      currentLocation.current = url;
      setPage(previous => ({ location: url, View: view, navigation: previous.navigation + 1, restoreY }));
    };

    if (!next) {
      commit(null);
      return;
    }
    if (next.entry) {
      commit(CmsEntryView);
      return;
    }
    const prepared = getPreparedView(next.id);
    if (prepared) {
      commit(prepared);
      return;
    }

    // Keep the current view available until the destination module is ready.
    void loadPageView(next.id).then(commit).catch(() => {
      if (request === requestNumber.current) window.location.assign(url);
    });
  }, [content]);

  useEffect(()=>{
    const pop=()=>navigate(window.location.pathname+window.location.search+window.location.hash,false);
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    window.addEventListener('popstate',pop);
    return () => {
      window.removeEventListener('popstate',pop);
      window.history.scrollRestoration = previous;
    };
  },[navigate]);
  useEffect(()=>{
    if(!route)return;
    document.title=route.title;
    const values:[string,string][]=[['meta[name="description"]',route.description],['meta[property="og:title"]',route.title],['meta[property="og:description"]',route.description]];
    values.forEach(([selector,value])=>document.querySelector(selector)?.setAttribute('content',value));
    document.querySelector('link[rel="canonical"]')?.setAttribute('href',new URL(route.path,siteConfig.siteUrl).href);
    document.querySelector('meta[property="og:url"]')?.setAttribute('content',new URL(route.path,siteConfig.siteUrl).href);
    const cover = content.pages[route.path]?.socialImage?.src || route.entry?.cover?.src || defaultSocialImage(route.id);
    document.querySelector('meta[property="og:image"]')?.setAttribute('content',new URL(cover,siteConfig.siteUrl).href);
    const schema = structuredDataJson(route, siteConfig.siteUrl);
    const schemaNode = document.getElementById('site-schema');
    if (schema) {
      const script = schemaNode ?? document.createElement('script');
      script.id = 'site-schema';
      script.setAttribute('type', 'application/ld+json');
      script.textContent = schema;
      if (!schemaNode) document.head.appendChild(script);
    } else {
      schemaNode?.remove();
    }
    if (lastNavigation.current === navigation) return;
    lastNavigation.current = navigation;
    if (restoreY !== undefined) {
      window.scrollTo({ top: restoreY, behavior: 'instant' });
      return;
    }
    const element=fragmentTarget(location);
    if(element) {
      element.scrollIntoView({ behavior:'instant', block:'start' });
      const focusTarget = element.matches('a, button, input, [tabindex]')
        ? element
        : element.querySelector<HTMLElement>('h2[tabindex],h3[tabindex],input,a');
      focusTarget?.focus({preventScroll:true});
    } else if(navigation > 0) {
      window.scrollTo({top:0,behavior:'instant'});document.querySelector<HTMLElement>('main h1')?.focus({preventScroll:true});
    }
  },[content,location,route,navigation,restoreY]);
  useEffect(()=>{
    const element=dialog.current;
    if (overlay && element) {
      if (!element.open) element.showModal();
      element.querySelector<HTMLElement>('[data-dialog-close]')?.focus({ preventScroll: true });
    }
    if(!overlay && element?.open){element.close();trigger.current?.focus({preventScroll:true});}
    document.body.classList.toggle('has-dialog',Boolean(overlay));
    return()=>document.body.classList.remove('has-dialog');
  },[overlay]);
  return <SiteContent.Provider value={{ site: content, path: pathname.replace(/\/+$/, '') || '/' }}>
  <RuntimeContext.Provider value={{pathname,search,navigate,prefetch:url=>prefetchPage(url, content),open:(next,element)=>{
    if (!dialog.current?.open) trigger.current=element;
    setOverlay(next);
  },close}}>
    <CmsResponsiveStyles />
    {preview && <PreviewBridge onDraft={setContent} />}
    <a className="skip-link" href="#main-content">Skip to content</a>
    <main id="main-content" tabIndex={-1} className="site-main" key={route?.id||'404'}>
      {route&&(route.entry||View)?<>{route.entry?<CmsEntryView />:View&&<View pageKey={route.id}/>}<PageAdditions /></>:<div className="not-found"><img src="/images/orsen-logo-black-640-v1.webp" width="640" height="111" alt="Orsen Labs"/><h1 tabIndex={-1}>Page not found.</h1><p>Let’s get you back to what’s next.</p><RouteAction to="home" className="pill pill-dark">Back to home</RouteAction></div>}
    </main>
    <CmsShared name="footer"><SiteFooter screen={route?.id||'home'}/></CmsShared>
    <dialog ref={dialog} className="site-dialog" data-kind={overlay?.kind} aria-label={overlay?.kind==='media'?`${overlay.item.title} preview`:overlay?.kind==='contact'?'Contact Orsen Labs':'Navigation menu'} onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===e.currentTarget)close();}}>
      {overlay?.kind==='menu'?<CmsShared name="mobile-menu"><MobileMenu/></CmsShared>:overlay?.kind==='contact'?<ContactForm screen={route?.id}/>:overlay?.kind==='media'?<div className="media-dialog">
        <div className="media-dialog-head"><h2>{overlay.item.title}</h2><button type="button" className="circle-button" data-dialog-close aria-label="Close preview" onClick={close}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg></button></div>
        <img src={assets[overlay.item.image].at(-1)?.src} alt={`${overlay.item.title} concept poster`} width="960" height="540"/>
        <p>This is a concept poster. A video has not been supplied for this preview.</p>
      </div>:null}
    </dialog>
  </RuntimeContext.Provider>
  </SiteContent.Provider>;
}

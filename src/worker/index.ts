import { render } from '../entry-server';
import { cmsRoute } from '../cms/content';
import { emptySite, entryPath, type SiteDocument } from '../cms/model';
import { ValidationError } from '../cms/validate';
import { siteConfig } from '../site/config';
import { structuredData } from '../site/structured-data.mjs';
import { defaultSocialImage } from '../site/social-images.mjs';
import { legacyAutomationRoutes, routes } from '../site/routes.mjs';
import { authStatus, isAdmin, signIn, signOut } from './auth';
import { HttpError, json, privateResponse, requireOrigin, type Env } from './http';
import { listInquiries, submitInquiry } from './inquiries';
import { listMedia, serveMedia, uploadMedia } from './media';
import { publicContent, publish, publishedRevision, restore, revisions, saveDraft, state } from './store';

declare const __ORSEN_BUILD_VERSION__: string;

const adminPrefix = '/api/admin/';
const staticTemplate = '/_cms-shell.htm';

async function adminApi(request: Request, url: URL, env: Env) {
  const action = url.pathname.slice(adminPrefix.length);
  if (!['GET', 'POST', 'PUT'].includes(request.method)) throw new HttpError(405, 'This method is unavailable.');
  if (request.method !== 'GET') requireOrigin(request);
  if (action === 'session' && request.method === 'GET') return authStatus(request, env);
  if (action === 'login' && request.method === 'POST') return signIn(request, env);
  if (action === 'setup' && request.method === 'POST') return signIn(request, env, true);
  if (action === 'logout' && request.method === 'POST') return signOut(request, env);
  if (!await isAdmin(request, env)) throw new HttpError(401, 'Sign in to edit the site.');
  if (action === 'inquiries' && request.method === 'GET') return json(await listInquiries(env, url.searchParams.get('after')));
  if (action === 'draft' && request.method === 'GET') return json(await state(env));
  if (action === 'draft' && request.method === 'PUT') return json(await saveDraft(request, env));
  if (action === 'publish' && request.method === 'POST') return json(await publish(request, env));
  if (action === 'revisions' && request.method === 'GET') return json(await revisions(env));
  if (action === 'restore' && request.method === 'POST') return json(await restore(request, env));
  if (action === 'media' && request.method === 'GET') {
    const offset = Number(url.searchParams.get('offset') ?? 0);
    if (!Number.isSafeInteger(offset) || offset < 0 || offset > 100000) throw new HttpError(400, 'That media page is unavailable.');
    return json(await listMedia(env, offset));
  }
  if (action === 'media' && request.method === 'POST') return json(await uploadMedia(request, env), 201);
  throw new HttpError(404, 'That admin endpoint is unavailable.');
}

function htmlEscape(text: string) {
  return text.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

function jsonScript(document: SiteDocument) {
  return JSON.stringify(document).replace(/[<>&\u2028\u2029]/g, c => '\\u' + c.charCodeAt(0).toString(16).padStart(4, '0'));
}

async function renderContent(request: Request, url: URL, env: Env, site: SiteDocument, preview: boolean) {
  const pathname = url.pathname.replace(/\/+$/, '') || '/';
  const route = cmsRoute(pathname, site);
  const existing = routes.some(item => item.path === pathname);
  const templateUrl = new URL(existing ? pathname : staticTemplate, url);
  const template = await env.ASSETS.fetch(new Request(templateUrl, { method: 'GET' }));
  if (!template.ok) return privateResponse(new Response('The page template is unavailable.', { status: 503 }));
  const page = await render(pathname, site, preview);
  const canonical = new URL(pathname, siteConfig.siteUrl).href;
  const image = site.pages[pathname]?.socialImage?.src || route?.entry?.cover?.src || defaultSocialImage(route?.id);
  const title = route?.title ?? 'Page not found — Orsen Labs';
  const description = route?.description ?? 'The requested page could not be found.';
  const info = [
    `<link rel="canonical" href="${htmlEscape(canonical)}">`,
    `<meta property="og:url" content="${htmlEscape(canonical)}">`,
    `<meta property="og:image" content="${htmlEscape(new URL(image, siteConfig.siteUrl).href)}">`,
    structuredData(route, siteConfig.siteUrl),
    `<script type="application/json" id="cms-initial" data-preview="${preview}">${jsonScript(site)}</script>`,
  ].join('');
  const headers = new Headers(template.headers);
  headers.delete('ETag');
  headers.delete('Content-Length');
  headers.set('Content-Type', 'text/html; charset=utf-8');
  headers.set('Cache-Control', preview ? 'private, no-store' : 'public, max-age=0, must-revalidate');
  if (!route) headers.set('X-Robots-Tag', 'noindex, nofollow');
  if (!preview) {
    headers.set("content-security-policy", "script-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'self'; frame-src 'self'; connect-src 'self'");
    headers.set("referrer-policy", "strict-origin-when-cross-origin");
    headers.set("x-content-type-options", "nosniff");
    headers.set("x-frame-options", "SAMEORIGIN");
    headers.set("permissions-policy", "camera=(), microphone=(), geolocation=()");
  }
  // Inline authored HTML and JSON are rendered from validated data, with React escaping all content.
  const response = new Response(template.body, { headers, status: route || preview ? 200 : 404 });
  const rewriter = new HTMLRewriter()
    .on('#root', { element: element => { element.setInnerContent(page, { html: true }); } })
    .on('title', { element: element => { element.setInnerContent(title); } })
    .on('meta[name="description"], meta[property="og:description"]', { element: element => { element.setAttribute('content', description); } })
    .on('meta[property="og:title"]', { element: element => { element.setAttribute('content', title); } })
    .on('link[rel="canonical"], meta[property="og:url"], meta[property="og:image"], #site-schema', { element: element => { element.remove(); } })
    .on('head', { element: element => { element.append(info, { html: true }); } });
  if (pathname === '/' && (preview || Object.values(site.pages['/']?.nodes ?? {}).some(node => node.media))) {
    rewriter.on('link[data-home-hero]', { element: element => { element.remove(); } });
  }
  if (preview || Object.values(site.pages[pathname]?.nodes ?? {}).some(node => node.media)) {
    rewriter.on('link[data-page-hero]', { element: element => { element.remove(); } });
  }
  const html = rewriter.transform(response);
  const output = request.method === 'HEAD' ? new Response(null, { headers: html.headers, status: html.status }) : html;
  return preview ? privateResponse(output) : output;
}

function sitemap(site: SiteDocument, origin: string) {
  const links = [...routes.map(route => route.path), ...site.entries.map(entryPath)]
    .map(path => `<url><loc>${htmlEscape(origin + path)}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${links}</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=60' },
  });
}

async function publishedPage(request: Request, url: URL, env: Env, context: ExecutionContext): Promise<Response> {
  const version = await publishedRevision(env).catch(error => {
    console.error(JSON.stringify({ event: 'cms_public_read_failed', message: String(error) }));
    return null;
  });
  if (!version) return env.ASSETS.fetch(request);
  const tag = `"orsen-${__ORSEN_BUILD_VERSION__}-${version}"`;
  const key = new URL(url.pathname, url.origin);
  key.searchParams.set('_revision', tag);
  const cache = (caches as CacheStorage & { default: Cache }).default;
  const cached = await cache.match(new Request(key)).catch(() => undefined);
  let result = cached;
  if (!result) {
    // A publication can land between the revision lookup and the document read.
    // Retry that lookup once before serving a fallback.
    let snapshot = await publicContent(env, false, version);
    if (!snapshot) {
      const current = await publishedRevision(env);
      snapshot = current ? await publicContent(env, false, current) : null;
      if (!snapshot) return env.ASSETS.fetch(request);
      return url.pathname === '/sitemap.xml' ? sitemap(snapshot, new URL(siteConfig.siteUrl).origin) : renderContent(request, url, env, snapshot, false);
    }
    const get = request.method === 'HEAD' ? new Request(url, { method: 'GET' }) : request;
    result = url.pathname === '/sitemap.xml' ? sitemap(snapshot, new URL(siteConfig.siteUrl).origin) : await renderContent(get, url, env, snapshot, false);
    if (result.ok) {
      const copy = result.clone();
      const headers = new Headers(copy.headers);
      headers.set('Cache-Control', 'public, max-age=600');
      context.waitUntil(cache.put(new Request(key), new Response(copy.body, {
        status: copy.status, headers,
      })).catch(() => {}));
    }
  }
  const headers = new Headers(result.headers);
  headers.set('Cache-Control', url.pathname === '/sitemap.xml' ? 'public, max-age=60' : 'public, max-age=0, must-revalidate');
  if (result.ok) headers.set('ETag', tag);
  const conditional = request.headers.get('If-None-Match');
  if (result.ok && conditional?.split(/,\s*/).some(value => value === '*' || value.replace(/^W\//, '') === tag)) {
    await result.body?.cancel();
    return new Response(null, { status: 304, headers });
  }
  if (request.method === 'HEAD') {
    await result.body?.cancel();
    return new Response(null, { status: result.status, headers });
  }
  return new Response(result.body, { status: result.status, headers });
}

export default {
  async fetch(request: Request, env: Env, context: ExecutionContext) {
    const url = new URL(request.url);
    const normalized = url.pathname.replace(/\/{2,}/g, '/').replace(/\/+$/, '') || '/';
    const preview = url.searchParams.get('cms-preview') === '1';
    if (normalized === '/admin' && url.pathname !== '/admin') {
      // Create the URL from the current origin so repeated slashes never become a hostname.
      url.pathname = '/admin';
      return Response.redirect(url, 308);
    }
    try {
      if (url.pathname === '/api/contact') return await submitInquiry(request, env);
      if (url.pathname.startsWith(adminPrefix)) return await adminApi(request, url, env);
      if (normalized === '/api/admin' || normalized.startsWith('/api/')) {
        return json({ error: 'Endpoint not found.' }, 404);
      }
      if (normalized === '/admin' || normalized === '/admin/index.html') {
        return privateResponse(await env.ASSETS.fetch(new Request(new URL('/admin', url), request)), true);
      }
      if (normalized.startsWith('/admin/') || normalized === staticTemplate || normalized === '/_cms-shell') {
        return new Response('Page not found', { status: 404 });
      }
      if (url.pathname.startsWith('/media/')) return await serveMedia(request, url.pathname, env, context);
      if (request.method !== 'GET' && request.method !== 'HEAD') return env.ASSETS.fetch(request);
      const newProjectPath = legacyAutomationRoutes.get(normalized);
      if (newProjectPath) {
        url.pathname = newProjectPath;
        return Response.redirect(url, 301);
      }
      if (normalized !== url.pathname && !url.pathname.endsWith('.html')) {
        url.pathname = normalized;
        return Response.redirect(url, 308);
      }
      if (preview) {
        if (!await isAdmin(request, env)) return json({ error: 'Sign in to preview this draft.' }, 401);
        return await renderContent(request, url, env, await publicContent(env, true) ?? emptySite, true);
      }
      if (url.pathname !== '/sitemap.xml' && /\.[a-z0-9]{1,10}$/i.test(url.pathname)) return env.ASSETS.fetch(request);
      return await publishedPage(request, url, env, context);
    } catch (error) {
      if (error instanceof HttpError) return json({ error: error.message }, error.status);
      if (error instanceof ValidationError) return json({ error: error.message }, 422);
      console.error(JSON.stringify({ event: 'cms_request_failed', path: url.pathname, message: String(error) }));
      return json({ error: 'The site service is temporarily unavailable. Try again shortly.' }, 503);
    }
  },
};

import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {routes,routeHref,routeForPath,pagePath,inquiryHref} from '../src/site/routes.mjs';
test('all source pages have unique, resolvable public URLs',()=>{
  assert.equal(new Set(routes.map(x=>x.path)).size,routes.length);
  for(const route of routes){assert.equal(routeHref(route.id),route.path);assert.equal(routeForPath(route.path+'/')?.id,route.id);}
  assert.equal(routeHref('offer:agents','/solutions/agents-automation'),'/solutions/agents-automation#agents');
  assert.equal(routeForPath('/missing'),undefined);assert.equal(routeHref('unknown'),undefined);
});
test('pre-rendered pages have real headings, metadata and only working local links/assets',()=>{
  const pages = new Map(routes.map(({ path }) => [
    path,
    fs.readFileSync(path === '/' ? 'dist/index.html' : `dist${path}/index.html`, 'utf8'),
  ]));

  for(const route of routes) {
    const html=pages.get(route.path);
    assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,`${route.path}: exactly one h1`);
    assert.match(html,/<meta name="description" content="[^"]+"/);
    assert.ok(html.includes('<link rel="canonical"'));
    const primaryNav = html.match(/<nav\b[^>]*aria-label="Primary"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
    assert.ok(primaryNav, `${route.path}: primary navigation is present`);
    const navLabels = [...primaryNav.matchAll(/class="header-nav-label">([^<]+)/g)].map(([, label]) => label);
    assert.deepEqual(navLabels, ['Solutions', 'Projects', 'Industries', 'Blog'], route.path);
    for(const [,url] of html.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
      const decoded=url.replaceAll('&amp;','&');
      assert.ok(routeForPath(pagePath(decoded))||fs.existsSync('dist'+pagePath(decoded)),`${route.path}: missing ${decoded}`);
    }
    for (const [, path, hash] of html.matchAll(/\bhref="(\/[^"#]*)?#([^"]+)"/g)) {
      const targetPath = path ? pagePath(path.replaceAll('&amp;', '&')) : route.path;
      const target = pages.get(targetPath);
      assert.ok(target?.includes(` id="${decodeURIComponent(hash)}"`),
        `${route.path}: missing section ${targetPath}#${hash}`);
    }
    for (const [, candidates] of html.matchAll(/\bsrcset="([^"]+)"/gi)) {
      for (const candidate of candidates.split(',')) {
        const file = candidate.trim().split(/\s+/)[0];
        assert.ok(fs.existsSync('dist' + file), `${route.path}: missing image variant ${file}`);
      }
    }
    assert.ok(!html.includes('cdn.wonder.so'),`${route.path}: no remote Wonder dependency`);
    assert.ok(!html.includes('data-go='),`${route.path}: all prototype destinations converted`);
  }
});

test('service inquiry links preserve context and point at the accessible form heading', () => {
  for (const id of ['creative', 'agents', 'software']) {
    const path = routeHref(id);
    const href = `/contact?service=${id}#inquiry`;
    assert.equal(inquiryHref(id), href);
    assert.equal(pagePath(href), '/contact');
    assert.ok(fs.readFileSync(`dist${path}/index.html`, 'utf8').includes(`href="${href}"`));
  }
  assert.equal(inquiryHref('home'), undefined);
  const contact = fs.readFileSync('dist/contact/index.html', 'utf8');
  assert.match(contact, /<h2\b[^>]*\bid="inquiry"[^>]*\btabindex="-1"[^>]*>Send a project inquiry/);
  assert.match(contact, /Book a 30-minute project call/);
  assert.match(contact, /Company \(optional\)/);
});

test('industry and service heroes preload the same optimized image they display', () => {
  for (const path of ['/industries/professional-services', '/industries/hospitality-travel', '/solutions/creative-marketing']) {
    const html = fs.readFileSync(`dist${path}/index.html`, 'utf8');
    const preload = html.match(/<link\b[^>]*data-page-hero[^>]*>/)?.[0];
    const source = html.match(/<source\b[^>]*type="image\/avif"[^>]*>/)?.[0];
    assert.ok(preload && source, `${path}: optimized hero and preload are present`);
    const preloadCandidates = /imagesrcset="([^"]+)"/i.exec(preload)?.[1];
    const displayedCandidates = /srcset="([^"]+)"/i.exec(source)?.[1];
    assert.equal(preloadCandidates, displayedCandidates, `${path}: the preload must not download a different image`);
    assert.match(html, /<img\b[^>]*src="\/images\/[^\"]+\.webp"/, `${path}: WebP fallback is available`);
    for (const candidate of preloadCandidates.split(',')) {
      assert.ok(fs.existsSync('dist' + candidate.trim().split(/\s+/)[0]), `${path}: missing optimized image`);
    }
  }
});

test('industry cards have an inline preview while their full images load', () => {
  const html = fs.readFileSync('dist/industries/index.html', 'utf8');
  const cards = [...html.matchAll(/<div\b[^>]*data-node-label="Industry card image"[^>]*>/g)].map(([tag]) => tag);
  assert.equal(cards.length, 6);
  for (const card of cards) assert.match(card, /background-image:url\(&quot;data:image\/webp;base64,/);
});

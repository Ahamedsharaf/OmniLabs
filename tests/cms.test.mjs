import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { Miniflare, convertV4MiniflareOptions } from 'miniflare';
import { movePosition } from '../src/cms/position.mjs';

const origin = 'https://orsen.example';
const setupKey = 'local-worker-integration-only-setup-key';
const email = 'owner@example.com';
const password = 'local-worker-integration-only-password';

function headers(extra = {}) {
  return { Origin: origin, 'Content-Type': 'application/json', ...extra };
}

test('Worker delivers a private editor, publishes versions, and serves uploaded media', async t => {
  const worker = new Miniflare(convertV4MiniflareOptions({
    workers: [{
      name: 'orsenlabs',
      compatibilityDate: '2026-11-23',
      modules: [{ type: 'ESModule', path: '.cloudflare/bundle/worker.mjs' }],
      bindings: { CMS_OWNER_SETUP_KEY: setupKey },
      d1Databases: ['CMS_DB'],
      r2Buckets: ['CMS_MEDIA'],
      assets: {
        directory: 'dist',
        binding: 'ASSETS',
        run_worker_first: ['/*', '!/assets/*', '!/images/*', '!/fonts/*', '!/videos/*', '!/downloads/*'],
        routerConfig: { has_user_worker: true },
        assetConfig: { html_handling: 'drop-trailing-slash', not_found_handling: '404-page' },
      },
    }],
  }));
  t.after(() => worker.dispose());
  const db = await worker.getD1Database('CMS_DB');
  for (const path of ['0001_cms.sql', '0002_private_media.sql', '0003_inquiries.sql']) {
    const migration = await readFile('migrations/' + path, 'utf8');
    await db.batch(migration.split(';').map(command => command.trim()).filter(Boolean).map(command => db.prepare(command)));
  }
  const fetch = (path, options) => worker.dispatchFetch(new URL(path, origin), options);
  const route = await fetch('/admin');
  assert.equal(route.status, 200, await route.clone().text());
  assert.equal(route.headers.get('x-frame-options'), 'DENY');
  assert.match(await route.text(), /Orsen Labs Admin/);
  const redirect = await fetch(origin + '//admin', { redirect: 'manual' });
  assert.equal(redirect.status, 308);
  assert.equal(redirect.headers.get('location'), origin + '/admin');
  assert.equal((await fetch('/api/admin/draft')).status, 401);
  assert.equal((await fetch('/api/admin/inquiries')).status, 401);
  assert.equal((await fetch('/api/contact')).status, 405);
  const formerProject = await fetch('/blog/indicard-automation?from=site', { redirect: 'manual' });
  assert.equal(formerProject.status, 301);
  assert.equal(formerProject.headers.get('location'), origin + '/portfolio/automation/indicard-automation?from=site');
  assert.equal((await fetch('/portfolio/automation/indicard-automation')).status, 200);
  assert.equal((await fetch('/?cms-preview=1')).status, 401);
  assert.equal((await fetch('/_cms-shell.htm')).status, 404);
  const home = await fetch('/');
  assert.equal(home.status, 200);
  const original = await home.text();
  const heading = /<h1[^>]*data-cms-id="([^"]+)"/.exec(original)?.[1];
  assert.ok(heading, 'Home heading has a visual editor ID.');
  const cards = /<div data-cms-id="([^"]+)"[^>]*data-node-label="Business Challenge Cards"/.exec(original)?.[1];
  const order = html => [...html.matchAll(/<a[^>]*data-cms-unit="([^"]+)"[^>]*data-node-label="Business Challenge Concept"/g)]
    .map(([, unit]) => unit);
  const initialOrder = order(original);
  assert.ok(cards && initialOrder.length > 1);
  const frame = /<div data-cms-id="([^"]+)"[^>]*data-node-label="Window-side Hero Photograph"/.exec(original)?.[1];
  assert.ok(frame, 'The visual editor exposes the hero photo frame.');
  const hero = original.match(/<picture[^>]*>[\s\S]*?<\/picture>/)?.[0];
  const heroImage = hero?.match(/<img data-cms-id="([^"]+)"/)?.[1];
  assert.ok(heroImage && hero.includes('<source'), 'The original hero uses art-directed responsive sources.');

  const setup = await fetch('/api/admin/setup', {
    method: 'POST', headers: headers(), body: JSON.stringify({ email, password, key: setupKey }),
  });
  assert.equal(setup.status, 200, await setup.clone().text());
  const cookie = setup.headers.get('set-cookie')?.split(';')[0];
  assert.ok(cookie);
  const auth = headers({ Cookie: cookie });
  const inquiry = {
    id: crypto.randomUUID(), name: 'Sample sender', email: 'sender@example.com',
    service: 'software', budget: 'USD 2,000', timeline: 'Next month', details: 'A test inquiry for the local Worker.',
  };
  const submit = (body, originHeaders = headers()) => fetch('/api/contact', {
    method: 'POST', headers: originHeaders, body: JSON.stringify(body),
  });
  assert.equal((await submit(inquiry, headers({ Origin: 'https://unrelated.example' }))).status, 403);
  assert.equal((await submit({ ...inquiry, email: 'not-an-email' })).status, 422);
  assert.equal((await submit({ ...inquiry, website: 'hidden-field' })).status, 202);
  assert.equal((await submit(inquiry)).status, 202);
  assert.equal((await submit(inquiry)).status, 202);
  const inbox = await fetch('/api/admin/inquiries', { headers: auth });
  assert.equal(inbox.status, 200);
  assert.equal(inbox.headers.get('Cache-Control'), 'no-store');
  const { items, next } = await inbox.json();
  assert.equal(items.length, 1, 'Retries do not create a second inquiry.');
  assert.equal(next, null);
  assert.equal(items[0].email, inquiry.email);
  assert.equal(items[0].budget, inquiry.budget);
  assert.equal(items[0].timeline, inquiry.timeline);
  assert.equal(items[0].details, inquiry.details);
  const uploadData = new FormData();
  const bytes = await readFile('public/images/orsen-logo-black-640-v1.webp');
  uploadData.set('width', '640');
  uploadData.set('height', '111');
  uploadData.set('name', 'Uploaded sample image');
  uploadData.append('variant', new Blob([bytes], { type: 'image/webp' }), '640.webp');
  uploadData.append('size', '640');
  const multipart = new Request(origin + '/api/admin/media', { method: 'POST', body: uploadData });
  const uploadBody = await multipart.arrayBuffer();
  const upload = await fetch('/api/admin/media', { method: 'POST', headers: {
    Origin: origin, Cookie: cookie, 'Content-Type': multipart.headers.get('Content-Type'),
    'Content-Length': String(uploadBody.byteLength),
  }, body: uploadBody });
  assert.equal(upload.status, 201, await upload.clone().text());
  const image = await upload.json();
  assert.equal((await fetch(image.src)).status, 404);
  const media = await fetch(image.src, { headers: auth });
  assert.equal(media.status, 200);
  assert.match(media.headers.get('cache-control'), /private, no-store/);
  assert.equal(media.headers.get('content-type'), 'image/webp');
  assert.equal((await fetch(image.src, { headers: { ...auth, 'If-None-Match': media.headers.get('etag') } })).status, 304);
  const { draft, revision } = await (await fetch('/api/admin/draft', { headers: auth })).json();
  const reversed = [...initialOrder].reverse();
  draft.pages['/'] = {
    nodes: {
      [heading]: { text: 'New Orsen studio headline', desktop: { display: 'inline-block', translate: movePosition(undefined, 8, -8) },
        mobile: { 'font-size': '28px', translate: movePosition('8px -8px', 0, 8) } },
      [frame]: { media: image, alt: 'Test replacement', desktop: { 'object-position': '45% 32%' } },
    },
    orders: { [cards]: reversed },
    insertions: { [cards]: [{ id: 'inserted', kind: 'text', title: 'New section after cards', text: '' }] },
    blocks: [],
  };
  draft.entries.push({
    id: 'new-story', kind: 'blog', slug: 'studio-release', title: 'Studio release',
    summary: 'A published article', cover: image,
    blocks: [{ id: 'one', kind: 'text', title: 'Update', text: 'The new site is live.' }],
  });
  draft.links = [{ id: 'header-story', label: 'Release notes', href: '/blog/studio-release', placement: 'header' }];
  const saveOptions = { method: 'PUT', headers: auth, body: JSON.stringify({ revision, site: draft }) };
  const saved = await fetch('/api/admin/draft', saveOptions);
  assert.equal(saved.status, 200, await saved.clone().text());
  const savedState = await saved.json();
  assert.equal((await fetch('/api/admin/draft', saveOptions)).status, 409);
  assert.doesNotMatch(await (await fetch('/')).text(), /New Orsen studio headline/);
  assert.equal((await fetch('/blog/studio-release')).status, 404);
  const preview = await fetch('/?cms-preview=1', { headers: auth });
  assert.equal(preview.status, 200, await preview.clone().text());
  assert.match(preview.headers.get('cache-control'), /no-store/);
  const previewHtml = await preview.text();
  assert.doesNotMatch(previewHtml, /data-home-hero/, 'A custom hero does not preload the old image.');
  assert.match(previewHtml, /New Orsen studio headline/);
  assert.deepEqual(order(previewHtml), reversed);
  assert.match(previewHtml, /New section after cards/);
  assert.match(previewHtml, /font-size:28px!important/);
  assert.match(previewHtml, /translate:8px 0px!important/);
  const publish = await fetch('/api/admin/publish', {
    method: 'POST', headers: auth, body: JSON.stringify({ revision: savedState.revision }),
  });
  assert.equal(publish.status, 200, await publish.clone().text());
  const published = await publish.json();
  const publicImage = await fetch(image.src);
  assert.equal(publicImage.status, 200);
  assert.match(publicImage.headers.get('cache-control'), /immutable/);
  const live = await fetch('/');
  const liveHtml = await live.text();
  assert.doesNotMatch(liveHtml, /data-home-hero/, 'Published custom heroes do not preload the old image.');
  const editedHeroFrame = liveHtml.match(/<div\b[^>]*data-node-label="Window-side Hero Photograph"[^>]*>/)?.[0];
  assert.ok(editedHeroFrame);
  assert.doesNotMatch(editedHeroFrame, /data:image\/webp;base64/, 'A replacement image must not flash the original preview.');
  const renderedHeading = liveHtml.match(/<h1[^>]*>[\s\S]*?<\/h1>/)?.[0];
  assert.match(renderedHeading, /aria-label="New Orsen studio headline"/);
  assert.match(renderedHeading, />New Orsen studio headline</);
  assert.match(renderedHeading, /display:inline-block/);
  assert.match(renderedHeading, /translate:8px -8px/);
  assert.doesNotMatch(renderedHeading, /and software that grow/);
  assert.ok(live.headers.get('etag'));
  assert.equal((await fetch('/', { headers: { 'If-None-Match': live.headers.get('etag') } })).status, 304);
  const replacement = liveHtml.match(/<picture[^>]*>[\s\S]*?<\/picture>/)?.[0];
  assert.ok(replacement?.includes(image.src));
  assert.ok(!replacement?.includes('<source'));
  assert.match(replacement, /alt="Test replacement"/);
  assert.match(replacement, /object-position:45% 32%/);
  assert.match(liveHtml, /class="cms-header-extra-link" href="\/blog\/studio-release">Release notes/);
  const story = await fetch('/blog/studio-release');
  assert.equal(story.status, 200, await story.clone().text());
  assert.match(await story.text(), /The new site is live/);
  assert.match(await (await fetch('/sitemap.xml')).text(), /\/blog\/studio-release/);
  const revisions = await (await fetch('/api/admin/revisions', { headers: auth })).json();
  assert.equal(revisions.length, 1);
  const restored = await fetch('/api/admin/restore', {
    method: 'POST', headers: auth, body: JSON.stringify({ id: revisions[0].id, revision: published.revision }),
  });
  assert.equal(restored.status, 200);
  assert.equal((await fetch('/api/admin/logout', { method: 'POST', headers: auth })).status, 200);
  assert.equal((await fetch('/api/admin/draft', { headers: auth })).status, 401);
  const signin = await fetch('/api/admin/login', {
    method: 'POST', headers: headers(), body: JSON.stringify({ email, password }),
  });
  assert.equal(signin.status, 200, await signin.clone().text());
  const nextCookie = signin.headers.get('set-cookie')?.split(';')[0];
  assert.ok(nextCookie && nextCookie !== cookie);
  assert.equal((await fetch('/api/admin/draft', { headers: headers({ Cookie: nextCookie }) })).status, 200);
});

test('portfolio video uploads stay private until published and support mobile seeking', async t => {
  const worker = new Miniflare(convertV4MiniflareOptions({ workers: [{ name: 'orsenlabs', compatibilityDate: '2026-11-23', modules: [{ type: 'ESModule', path: '.cloudflare/bundle/worker.mjs' }], bindings: { CMS_OWNER_SETUP_KEY: setupKey }, d1Databases: ['CMS_DB'], r2Buckets: ['CMS_MEDIA'], assets: { directory: 'dist', binding: 'ASSETS', run_worker_first: ['/*', '!/assets/*', '!/images/*', '!/fonts/*', '!/videos/*', '!/downloads/*'], routerConfig: { has_user_worker: true }, assetConfig: { html_handling: 'drop-trailing-slash', not_found_handling: '404-page' } } }] }));
  t.after(() => worker.dispose());
  const db = await worker.getD1Database('CMS_DB');
  for (const name of ['0001_cms.sql', '0002_private_media.sql', '0003_inquiries.sql']) {
    const sql = await readFile('migrations/' + name, 'utf8');
    await db.batch(sql.split(';').map(s => s.trim()).filter(Boolean).map(s => db.prepare(s)));
  }
  const fetch = (path, options) => worker.dispatchFetch(new URL(path, origin), options);
  const setup = await fetch('/api/admin/setup', { method: 'POST', headers: headers(), body: JSON.stringify({ email, password, key: setupKey }) });
  const cookie = setup.headers.get('set-cookie').split(';')[0];
  const video = await readFile('public/videos/demo-orange-motion-landscape.mp4');
  const form = new FormData(); form.append('video', new Blob([video], { type: 'video/mp4' }), 'sample.mp4');
  const req = new Request(origin + '/api/admin/video', { method: 'POST', body: form });
  const bytes = await req.arrayBuffer();
  const videoHeaders = { Origin: origin, Cookie: cookie, 'Content-Type': req.headers.get('Content-Type') };
  assert.equal((await fetch('/api/admin/video', { method: 'POST', headers: { ...videoHeaders, Cookie: '' }, body: bytes })).status, 401);
  const uploaded = await fetch('/api/admin/video', { method: 'POST', headers: videoHeaders, body: bytes });
  assert.equal(uploaded.status, 201, await uploaded.clone().text());
  const asset = await uploaded.json();
  assert.equal((await fetch(asset.src)).status, 404, 'Unpublished upload must remain private');
  assert.equal((await fetch(asset.src, { headers: { Cookie: cookie } })).status, 200);
  const state = await (await fetch('/api/admin/draft', { headers: headers({ Cookie: cookie }) })).json();
  state.draft.portfolioVideos = [{ id: asset.id, title: 'Test video', category: 'ugc', src: asset.src }];
  const saved = await fetch('/api/admin/draft', { method: 'PUT', headers: headers({ Cookie: cookie }), body: JSON.stringify({ revision: state.revision, site: state.draft }) });
  assert.equal(saved.status, 200, await saved.clone().text());
  const savedState = await saved.json();
  assert.equal((await fetch(asset.src)).status, 404);
  const published = await fetch('/api/admin/publish', { method: 'POST', headers: headers({ Cookie: cookie }), body: JSON.stringify({ revision: savedState.revision }) });
  assert.equal(published.status, 200, await published.clone().text());
  const publicVideo = await fetch(asset.src, { headers: { Range: 'bytes=0-15' } });
  assert.equal(publicVideo.status, 206);
  assert.equal(publicVideo.headers.get('content-range'), `bytes 0-15/${video.length}`);
  assert.deepEqual(Buffer.from(await publicVideo.arrayBuffer()), video.subarray(0, 16));
  assert.equal((await fetch(asset.src, { headers: { Range: 'bytes=999999999-' } })).status, 416);
  const page = await fetch('/portfolio/creative-marketing');
  const html = await page.text();
  assert.equal(page.status, 200);
  assert.ok(html.includes('aria-label="Play Test video"'), 'Published page includes video');
  assert.ok(!html.includes('aria-label="Play Airtel"'), 'Portfolio edits replace defaults');
});

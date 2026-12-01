import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { Miniflare, convertV4MiniflareOptions } from 'miniflare';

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
  const migration = await readFile('migrations/0001_cms.sql', 'utf8');
  await db.batch(migration.split(';').map(command => command.trim()).filter(Boolean).map(command => db.prepare(command)));
  const fetch = (path, options) => worker.dispatchFetch(new URL(path, origin), options);
  const route = await fetch('/admin');
  assert.equal(route.status, 200, await route.clone().text());
  assert.equal(route.headers.get('x-frame-options'), 'DENY');
  assert.match(await route.text(), /Orsen Labs Admin/);
  const redirect = await fetch(origin + '//admin', { redirect: 'manual' });
  assert.equal(redirect.status, 308);
  assert.equal(redirect.headers.get('location'), origin + '/admin');
  assert.equal((await fetch('/api/admin/draft')).status, 401);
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
  const media = await fetch(image.src);
  assert.equal(media.status, 200);
  assert.match(media.headers.get('cache-control'), /immutable/);
  assert.equal(media.headers.get('content-type'), 'image/webp');
  assert.equal((await fetch(image.src, { headers: { 'If-None-Match': media.headers.get('etag') } })).status, 304);
  const { draft, revision } = await (await fetch('/api/admin/draft', { headers: auth })).json();
  const reversed = [...initialOrder].reverse();
  draft.pages['/'] = {
    nodes: {
      [heading]: { text: 'New Orsen studio headline', mobile: { 'font-size': '28px' } },
      [heroImage]: { media: image, alt: 'Test replacement' },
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
  assert.match(previewHtml, /New Orsen studio headline/);
  assert.deepEqual(order(previewHtml), reversed);
  assert.match(previewHtml, /New section after cards/);
  assert.match(previewHtml, /font-size:28px!important/);
  const publish = await fetch('/api/admin/publish', {
    method: 'POST', headers: auth, body: JSON.stringify({ revision: savedState.revision }),
  });
  assert.equal(publish.status, 200, await publish.clone().text());
  const published = await publish.json();
  const live = await fetch('/');
  const liveHtml = await live.text();
  assert.match(liveHtml, /New Orsen studio headline/);
  assert.ok(live.headers.get('etag'));
  assert.equal((await fetch('/', { headers: { 'If-None-Match': live.headers.get('etag') } })).status, 304);
  const replacement = liveHtml.match(/<picture[^>]*>[\s\S]*?<\/picture>/)?.[0];
  assert.ok(replacement?.includes(image.src));
  assert.ok(!replacement?.includes('<source'));
  assert.match(replacement, /alt="Test replacement"/);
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
});

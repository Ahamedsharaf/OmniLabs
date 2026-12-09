import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { pauseOtherConceptPreviews } from '../src/site/concept-playback.mjs';

test('starting a concept clip pauses other playing clips, not the chosen or already paused clips', () => {
  const media = paused => ({
    paused, calls: 0,
    pause() { this.calls++; this.paused = true; },
  });
  const red = media(false), forest = media(false), desk = media(true);
  pauseOtherConceptPreviews(forest, [red, forest, desk]);
  assert.deepEqual([red.calls, forest.calls, desk.calls], [1, 0, 0]);
  assert.deepEqual([red.paused, forest.paused, desk.paused], [true, false, true]);
  desk.paused = false;
  pauseOtherConceptPreviews(desk, [red, forest, desk]);
  assert.deepEqual([red.calls, forest.calls, desk.calls], [1, 1, 0]);
});

test('the creative service keeps its bundled concept previews', async () => {
  const files = new Set(await readdir('dist/videos'));
  const html = await readFile('dist/solutions/creative-marketing/index.html', 'utf8');
  const videos = [...html.matchAll(/<video\b[^>]*\bdata-concept-preview="true"[^>]*\bsrc="\/videos\/([^"]+)"/g)];
  assert.equal(videos.length, 2);
  for (const [, file] of videos) assert.ok(files.has(file), `Missing ${file}`);
});

test('the creative portfolio includes all public videos in five categories', async () => {
  const { portfolioVideoData } = await import('../src/site/portfolio-videos.mjs');
  assert.deepEqual(portfolioVideoData.map(group => group.items.length), [6, 15, 6, 2, 1]);
  const ids = portfolioVideoData.flatMap(group => group.items.map(item => item.id));
  assert.equal(new Set(ids).size, 30);
  const html = await readFile('dist/portfolio/creative-marketing/index.html', 'utf8');
  for (const group of portfolioVideoData) {
    assert.match(html, new RegExp(`id="${group.id}-heading"`));
    for (const item of group.items) assert.ok(html.includes(`/media/${item.id}?poster=web-v1`));
  }
  assert.equal((html.match(/data-portfolio-video="true"/g) || []).length, 30);
});

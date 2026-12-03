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

test('public creative pages point to bundled videos and provide named play buttons', async () => {
  const files = new Set(await readdir('dist/videos'));
  for (const [path, expected] of [['/portfolio/creative-marketing', 12], ['/solutions/creative-marketing', 2]]) {
    const html = await readFile(`dist${path}/index.html`, 'utf8');
    const videos = [...html.matchAll(/<video\b[^>]*\bdata-concept-preview="true"[^>]*\bsrc="\/videos\/([^"]+)"/g)];
    assert.equal(videos.length, expected);
    for (const [, file] of videos) assert.ok(files.has(file), `Missing ${file}`);
    assert.equal([...html.matchAll(/aria-label="Play [^"]+ concept clip"/g)].length, expected);
  }
});

test('the creative portfolio keeps its original three gallery sections and demo labels', async () => {
  const html = await readFile('dist/portfolio/creative-marketing/index.html', 'utf8');
  for (const name of ['Commercial Ads', 'UGC Ads', 'Motion Design']) {
    assert.match(html, new RegExp('aria-labelledby="[^"]+"[^>]*><h2[^>]*>' + name + '</h2>'));
  }
  assert.equal((html.match(/· Demo/g) || []).length, 12);
});

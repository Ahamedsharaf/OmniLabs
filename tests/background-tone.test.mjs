import assert from 'node:assert/strict';
import { test } from 'node:test';
import { darkBehindHeader, isDarkBackground } from '../src/site/background-tone.mjs';

test('navigation chooses light text for dark backgrounds and ignores transparent layers', () => {
  assert.equal(isDarkBackground('rgb(0, 0, 0)'), true);
  assert.equal(isDarkBackground('rgb(16, 19, 16)'), true);
  assert.equal(isDarkBackground('rgb(247, 247, 245)'), false);
  assert.equal(isDarkBackground('rgba(0, 0, 0, 0)'), undefined);
  assert.equal(isDarkBackground('rgba(0, 0, 0, 0.5)'), undefined);
});

test('navigation ignores its own elements and detects the underlying section', t => {
  const original = { document: globalThis.document, window: globalThis.window, getComputedStyle: globalThis.getComputedStyle };
  t.after(() => {
    for (const [key, value] of Object.entries(original)) {
      if (value === undefined) delete globalThis[key]; else globalThis[key] = value;
    }
  });
  const nav = { contains: element => element.nav === true };
  const elements = [{ nav: true, background: 'rgb(255, 255, 255)' }, { background: 'rgba(0, 0, 0, 0)' }, { background: 'rgb(0, 0, 0)' }];
  globalThis.document = { elementsFromPoint: () => elements };
  globalThis.window = { innerWidth: 1440, innerHeight: 900 };
  globalThis.getComputedStyle = element => ({ backgroundColor: element.background });
  assert.equal(darkBehindHeader(nav, 82), true);
  elements[2].background = 'rgb(255, 255, 255)';
  assert.equal(darkBehindHeader(nav, 82), false);
});

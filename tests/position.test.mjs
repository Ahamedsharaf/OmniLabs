import assert from 'node:assert/strict';
import { test } from 'node:test';
import { moveNodePosition, movePosition } from '../src/cms/position.mjs';

test('position controls move untouched elements and keep offsets valid', () => {
  assert.equal(movePosition(undefined, 8, 0), '8px 0px');
  assert.equal(movePosition('', 0, -8), '0px -8px');
  assert.equal(movePosition('8px 0px', 0, 8), '8px 8px');
  assert.equal(movePosition('-4.25px', 8, -8), '3.75px -8px');
  assert.equal(movePosition('NaNpx 10px', 8, 0), '8px 10px');
  assert.equal(movePosition('9999px -9999px', 10, -10), '9999px -9999px');
  assert.equal(movePosition('2px 3px', Number.NaN, Infinity), '2px 3px');
});

test('mobile and shared positions inherit the visible position without losing other edits', () => {
  const desktop = { desktop: { translate: '16px 24px', color: '#ffffff' } };
  assert.deepEqual(moveNodePosition(desktop, undefined, 'mobile', false, 8, -8),
    { mobile: { translate: '24px 16px' } });
  const page = { ...desktop, mobile: { color: '#000000' } };
  const shared = { desktop: { translate: '1px 2px' }, mobile: { translate: '40px 50px' } };
  assert.deepEqual(moveNodePosition(page, shared, 'mobile', true, 8, 0),
    { mobile: { color: '#000000', display: 'inline-block', translate: '48px 50px' } });
  assert.deepEqual(moveNodePosition({ desktop: { color: '#ffffff' } }, shared, 'desktop', false, -8, 0),
    { desktop: { color: '#ffffff', translate: '-7px 2px' } });
  assert.equal(moveNodePosition({ mobile: { translate: '5px 6px' } }, shared, 'mobile', false, 8, 0).mobile.translate,
    '13px 6px');
});

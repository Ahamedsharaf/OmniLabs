import assert from 'node:assert/strict';
import { test } from 'node:test';
import { historyShortcut } from '../src/cms/shortcuts.mjs';

const key = (value, options = {}) => ({ key: value, ctrlKey: true, metaKey: false, shiftKey: false, target: null, ...options });

test('undo and redo shortcuts work on Windows and macOS', () => {
  assert.equal(historyShortcut(key('z')), 'undo');
  assert.equal(historyShortcut(key('Z', { shiftKey: true })), 'redo');
  assert.equal(historyShortcut(key('y')), 'redo');
  assert.equal(historyShortcut(key('z', { ctrlKey: false, metaKey: true })), 'undo');
  assert.equal(historyShortcut(key('Z', { ctrlKey: false, metaKey: true, shiftKey: true })), 'redo');
});

test('native text editing and other keyboard combinations are left alone', () => {
  assert.equal(historyShortcut(key('z', { target: { closest: () => ({}) } })), null);
  assert.equal(historyShortcut(key('z', { target: { isContentEditable: true } })), null);
  assert.equal(historyShortcut(key('z', { target: { closest: () => ({ tagName: 'INPUT', type: 'checkbox' }) } })), 'undo');
  assert.equal(historyShortcut(key('z', { altKey: true })), null);
  assert.equal(historyShortcut(key('z', { isComposing: true })), null);
  assert.equal(historyShortcut(key('z', { defaultPrevented: true })), null);
  assert.equal(historyShortcut(key('a')), null);
});

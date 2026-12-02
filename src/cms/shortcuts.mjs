// Text fields keep their native character-level undo and redo behavior.
export function historyShortcut(event) {
  if (event.defaultPrevented || event.isComposing || event.altKey || !(event.ctrlKey || event.metaKey)) return null;
  const target = event.target;
  if (target?.isContentEditable) return null;
  const control = target?.closest?.('input, textarea, [contenteditable]:not([contenteditable="false"])');
  if (control && (control.tagName !== 'INPUT' || !['checkbox', 'radio', 'range', 'button', 'submit', 'reset', 'file', 'color'].includes(control.type))) return null;
  const key = event.key.toLowerCase();
  if (key === 'z') return event.shiftKey ? 'redo' : 'undo';
  if (key === 'y' && !event.shiftKey) return 'redo';
  return null;
}

// Saved positions are pixel offsets. A missing or malformed offset starts at zero.
export function movePosition(value, deltaX, deltaY) {
  const parts = typeof value === 'string' ? value.trim().split(/\s+/) : [];
  const number = part => /^-?\d+(?:\.\d+)?px$/.test(part || '') ? Number.parseFloat(part) : 0;
  const offset = (part, delta) => {
    const amount = number(part) + (Number.isFinite(delta) ? delta : 0);
    return Math.round(Math.max(-9999, Math.min(9999, amount)) * 100) / 100;
  };
  return `${offset(parts[0], deltaX)}px ${offset(parts[1], deltaY)}px`;
}

export function moveNodePosition(previous, shared, key, needsInlineBlock, deltaX, deltaY) {
  const current = previous[key] ?? {};
  // Mobile rules override all desktop rules, even page-specific ones.
  const inherited = key === 'mobile'
    ? shared?.mobile?.translate ?? previous.desktop?.translate ?? shared?.desktop?.translate
    : shared?.desktop?.translate;
  return { [key]: { ...current, ...(needsInlineBlock ? { display: 'inline-block' } : {}),
    translate: movePosition(current.translate ?? inherited, deltaX, deltaY) } };
}

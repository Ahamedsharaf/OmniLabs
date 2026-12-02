// Ignore transparent layers and choose the text color with the stronger contrast.
export function isDarkBackground(color) {
  const values = color.match(/[\d.]+/g)?.map(Number);
  if (!values || values.length < 3 || (values[3] ?? 1) < 0.9) return undefined;
  const linear = value => {
    const channel = value / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  };
  const luminance = 0.2126 * linear(values[0]) + 0.7152 * linear(values[1]) + 0.0722 * linear(values[2]);
  return luminance < 0.179;
}

export function darkBehindHeader(header, height, fallback = false) {
  if (typeof document.elementsFromPoint !== 'function') return fallback;
  const y = Math.max(1, Math.min(window.innerHeight - 1, height / 2));
  for (const element of document.elementsFromPoint(window.innerWidth / 2, y)) {
    if (header?.contains(element)) continue;
    const tone = isDarkBackground(getComputedStyle(element).backgroundColor);
    if (tone !== undefined) return tone;
  }
  return fallback;
}

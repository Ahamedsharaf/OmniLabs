import type { ElementType } from 'react';
import { jsx as reactJsx, jsxs as reactJsxs } from 'react/jsx-runtime';
import { CmsComponent, CmsHost } from '../elements';

export { Fragment } from 'react/jsx-runtime';
export function wrapElement(tag: ElementType, props: Record<string, unknown>, key?: string | number) {
  const source = props['data-cms-source'];
  if (typeof source !== 'string') return { tag, props };
  const input = { ...props };
  delete input['data-cms-source'];
  return { tag: (typeof tag === 'string' ? CmsHost : CmsComponent) as ElementType, props: { tag, source, input, itemKey: key } };
}
export function jsx(tag: ElementType, props: Record<string, unknown>, key?: string | number) {
  const prepared = wrapElement(tag, props, key);
  return reactJsx(prepared.tag, prepared.props, key);
}
export function jsxs(tag: ElementType, props: Record<string, unknown>, key?: string | number) {
  const prepared = wrapElement(tag, props, key);
  return reactJsxs(prepared.tag, prepared.props, key);
}

import type { ElementType } from 'react';
import { jsxDEV as reactJsxDev } from 'react/jsx-dev-runtime';
import { wrapElement } from './jsx-runtime';

export { Fragment } from 'react/jsx-dev-runtime';
export function jsxDEV(tag: ElementType, props: Record<string, unknown>, key: string | number | undefined,
  staticChildren: boolean, source: Parameters<typeof reactJsxDev>[4], self: unknown) {
  const prepared = wrapElement(tag, props, key);
  return reactJsxDev(prepared.tag, prepared.props, key, prepared.tag === tag && staticChildren, source, self);
}

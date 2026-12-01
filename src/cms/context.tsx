import { createContext, useContext, type ReactNode } from 'react';
import { emptySite, type PageEdit, type SiteDocument } from './model';

export const SiteContent = createContext({ site: emptySite, path: '/' });
export const ElementScope = createContext<{ scope: string; shared: boolean; unit?: string }>({ scope: 'base', shared: false });

export function cmsHash(value: string) {
  let hash = 2166136261;
  for (let i = 0; i < value.length; ++i) hash = Math.imul(hash ^ value.charCodeAt(i), 16777619);
  return (hash >>> 0).toString(36);
}

export function CmsShared({ name, children }: { name: string; children: ReactNode }) {
  return <ElementScope.Provider value={{ scope: name, shared: true }}>{children}</ElementScope.Provider>;
}

export function useCmsPage() {
  const { site, path } = useContext(SiteContent);
  const { shared } = useContext(ElementScope);
  return {
    page: site.pages[path] as PageEdit | undefined,
    defaults: shared ? site.pages['/@shared'] as PageEdit | undefined : undefined,
  };
}

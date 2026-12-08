import type { ComponentType } from 'react';
import { automationProjects } from './automation-projects.mjs';
import { portfolioCollections } from './portfolio-collections';
import { bluenetProject } from './software-projects.mjs';

export type PageView = ComponentType<{ pageKey: string }>;

const standalonePages: Partial<Record<string, [file: string, component: string]>> = {
  home: ['home', 'Homepage'],
  'contact-page': ['contact', 'ContactPage'],
  ...Object.fromEntries(['industries', 'retail', 'hospitality', 'realestate', 'professional', 'growing', 'enterprise'].map(id => [id, ['industry', 'IndustryPage']])),
  creative: ['services', 'Creative'],
  agents: ['services', 'Agents'],
  software: ['services', 'Software'],
  portfolio: ['portfolio', 'PortfolioPage'],
  ...Object.fromEntries(portfolioCollections.map(({ id }) => [id, ['portfolio', 'PortfolioPage']])),
  blog: ['blog', 'BlogPage'],
  'project-aftermagic': ['blog', 'AftermagicStoryPage'],
  'project-gedgo': ['blog', 'GedGOStoryPage'],
  'project-vengmo': ['blog', 'ProjectStoryPage'],
  [bluenetProject.id]: ['blog', 'SoftwareStoryPage'],
  ...Object.fromEntries(automationProjects.map(({ id }) => [id, ['blog', 'ProjectStoryPage']])),
  workflow: ['workflow', 'WorkflowPage'],
  'work-with-us': ['work-with-us', 'WorkWithUsPage'],
};

const modules = import.meta.glob<Record<string, PageView>>(
  '/src/design/{home,services,content,contact,industry,portfolio,workflow,work-with-us,blog}.jsx',
);
const loaded = new Map<string, PageView>();
const pending = new Map<string, Promise<PageView>>();

export function pageEntry(id: string) {
  return `src/design/${standalonePages[id]?.[0] ?? 'content'}.jsx`;
}

export function getPreparedView(id: string) {
  return loaded.get(id);
}

export async function loadPageView(id: string): Promise<PageView> {
  const prepared = getPreparedView(id);
  if (prepared) return prepared;

  const inFlight = pending.get(id);
  if (inFlight) return inFlight;

  const request = modules[`/${pageEntry(id)}`]().then(module => {
    const component = module[standalonePages[id]?.[1] ?? 'ContentPage'];
    loaded.set(id, component);
    return component;
  }).finally(() => pending.delete(id));
  pending.set(id, request);
  return request;
}

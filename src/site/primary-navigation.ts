import { portfolioCollections } from './portfolio-collections';
import { industryPages } from './industry-data.mjs';

type MenuLink = readonly [label: string, to: string, description?: string];
export type NavigationSection = {
  label: string;
  to: string;
  links: readonly MenuLink[];
  disclosure?: boolean;
};

export const primaryNavigation: readonly NavigationSection[] = [
  {
    label: 'Solutions',
    to: 'solutions',
    disclosure: true,
    links: [
      ['AI Creative & Marketing', 'creative', 'Commercials, campaign strategy, product imagery, and marketing systems.'],
      ['AI Agents & Automation', 'agents', 'Customer assistants, connected workflows, and knowledge systems.'],
      ['Applications & Business Software', 'software', 'Websites, mobile applications, and software tailored to your operations.'],
    ],
  },
  {
    label: 'Projects',
    to: 'portfolio',
    disclosure: true,
    links: portfolioCollections.map(({ title, id, format }) => [title, id, format]),
  },
  {
    label: 'Industries',
    to: 'industries',
    links: Object.entries(industryPages).map(([id, industry]) => [industry.name, id, industry.menuDescription]),
  },
  {
    label: 'Blog',
    to: 'blog',
    links: [],
  },
];

import { industryPages } from './industry-data.mjs';

// Keep these sizes aligned with the corresponding hero Artwork components.
export const routeHeroImages = {
  creative: { image: 'creative-film-still', sizes: 'max(100vw, 974px)' },
  agents: { image: 'agents-studio', sizes: 'max(100vw, 744px)' },
  software: { image: 'retro-office-restored', sizes: 'max(100vw, 1073px)' },
  'contact-page': { image: 'studio-conversation', sizes: '(max-width: 800px) 100vw, 50vw' },
  workflow: { image: 'monochrome-motion', sizes: '(max-width: 1440px) 92vw, 1320px' },
  blog: { image: 'industry-business', sizes: '(max-width: 700px) 93vw, 620px' },
  'work-with-us': { image: 'slate-light', sizes: 'max(660px, min(100vw, 1320px))' },
  ...Object.fromEntries(Object.entries(industryPages).map(([id, page]) => [id, { image: page.image, sizes: '100vw' }])),
};

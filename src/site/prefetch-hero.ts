import optimized from './optimized-images.json';
import { routeHeroImages } from './route-heroes.mjs';

const images: Record<string, { src: string; width: number }[]> = optimized;
const heroes: Record<string, { image: string; sizes: string }> = routeHeroImages;
const warmed = new Set<string>();

function prefetchImage(image: string, sizes: string) {
  const key = `${image}:${sizes}`;
  const versions = images[image];
  if (!versions || warmed.has(key)) return;
  warmed.add(key);
  const link = document.createElement('link');
  link.rel = 'preload';
  link.as = 'image';
  link.type = 'image/avif';
  link.setAttribute('imagesrcset', versions.map(version => `${version.src} ${version.width}w`).join(', '));
  link.setAttribute('imagesizes', sizes);
  link.setAttribute('fetchpriority', 'low');
  document.head.appendChild(link);
}

/** Start the same responsive hero image the destination will request. */
export function prefetchHero(id: string) {
  const hero = heroes[id];
  if (hero) prefetchImage(hero.image, hero.sizes);
}

export function prefetchIndustryCards() {
  const sizes = '(max-width: 620px) 92vw, (max-width: 920px) 46vw, 440px';
  for (const image of ['industry-retail', 'industry-hospitality', 'industry-realestate']) prefetchImage(image, sizes);
}

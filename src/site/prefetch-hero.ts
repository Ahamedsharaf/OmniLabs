import optimized from './optimized-images.json';
import { routeHeroImages } from './route-heroes.mjs';

const images: Record<string, { src: string; width: number }[]> = optimized;
const heroes: Record<string, { image: string; sizes: string }> = routeHeroImages;
const warmed = new Set<string>();

/** Start the same responsive hero image the destination will request. */
export function prefetchHero(id: string) {
  const hero = heroes[id];
  const versions = hero && images[hero.image];
  if (!hero || !versions || warmed.has(id)) return;
  warmed.add(id);
  const link = document.createElement('link');
  link.rel = 'preload';
  link.as = 'image';
  link.type = 'image/avif';
  link.setAttribute('imagesrcset', versions.map(version => `${version.src} ${version.width}w`).join(', '));
  link.setAttribute('imagesizes', hero.sizes);
  link.setAttribute('fetchpriority', 'low');
  document.head.appendChild(link);
}

export const homeHero = {
  image: 'business-workspace',
  sizes: 'max(100vw, 178svh)',
  sources: [
    {
      image: 'business-workspace-phone',
      media: '(width < 640px) and (orientation: portrait)',
      sizes: 'max(100vw, 96svh)',
    },
    {
      image: 'business-workspace-4k',
      media: '(min-width: 2000px), (min-width: 1100px) and (min-resolution: 1.5dppx)',
      sizes: 'max(100vw, 178svh)',
    },
  ],
};

export const homeHeroPreloadMedia =
  '(640px <= width < 1100px), (width < 640px) and (orientation: landscape), (1100px <= width < 2000px) and (resolution < 1.5dppx)';

const images = {
  home: '/images/orsen-social-card.webp',
  creative: '/images/creative-film-still-1440.webp',
  agents: '/images/agents-studio-1024.webp',
  software: '/images/retro-office-restored-1440.webp',
};

export function defaultSocialImage(route) {
  return images[route] ?? '/images/business-workspace-1672.webp';
}

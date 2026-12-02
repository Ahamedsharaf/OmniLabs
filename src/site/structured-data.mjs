const services = {
  creative: 'AI Creative & Marketing',
  agents: 'AI Agents & Automation',
  software: 'Applications & Business Software',
};

export function structuredDataJson(route, origin) {
  if (!route) return '';
  const url = new URL(route.path, origin).href;
  const organizationId = new URL('/#organization', origin).href;
  const organization = { '@type': 'Organization', '@id': organizationId, name: 'Orsen Labs', url: new URL('/', origin).href,
    logo: new URL('/images/orsen-logo-black-640-v1.webp', origin).href };
  let graph;
  if (route.id === 'home') {
    graph = [organization, { '@type': 'WebSite', '@id': url + '#website', name: 'Orsen Labs', url,
      publisher: { '@id': organizationId } }];
  } else if (Object.hasOwn(services, route.id)) {
    graph = [organization, { '@type': 'Service', '@id': url + '#service', name: services[route.id],
      description: route.description, url, provider: { '@id': organizationId } }];
  } else {
    return '';
  }
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c');
}

export function structuredData(route, origin) {
  const payload = structuredDataJson(route, origin);
  return payload ? `<script id="site-schema" type="application/ld+json">${payload}</script>` : '';
}

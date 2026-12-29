const services = {
  creative: 'AI Creative & Marketing',
  agents: 'AI Agents & Automation',
  software: 'Applications & Business Software',
};
const servicePaths = {
  '/ai-voice-agents': 'AI Voice Agents',
  '/whatsapp-automation': 'WhatsApp Business Automation',
  '/ai-video-production': 'AI Video Production',
  '/ai-ugc-ads': 'AI UGC-Style Ads',
  '/web-development': 'Website & Web Application Development',
  '/business-process-automation': 'Business Process Automation',
  '/enterprise-ai-integration': 'Enterprise AI Integration',
};
const labels = {
  solutions:'Solutions',portfolio:'Projects',industries:'Industries',
  'creative-marketing':'AI Creative & Marketing',automation:'AI Agents & Automation',
  software:'Business Software',blog:'Insights',
};
const safeText = value => String(value ?? '').replace(/\s+[|—]\s+Orsen Labs.*$/i,'').trim();

function organizationEntity(origin) {
  const organizationId = new URL('/#organization', origin).href;
  return {
    '@type': 'Organization',
    '@id': organizationId,
    name: 'Orsen Labs',
    url: new URL('/', origin).href,
    description: 'Orsen Labs is a Sri Lankan AI automation and software studio serving businesses in Sri Lanka and worldwide. Services include AI voice agents, WhatsApp Business automation, business process automation, enterprise AI integration, creative production and custom software.',
    logo: new URL('/images/orsen-logo-black.webp', origin).href,
    founder: {
      '@type': 'Person',
      name: 'Ahamed Sharaf',
    },
    sameAs: [
      'https://www.linkedin.com/company/orsenlabs',
      'https://www.instagram.com/orsenlab',
    ],
    location: { '@type': 'Country', name: 'Sri Lanka' },
    areaServed: [
      { '@type': 'Country', name: 'Sri Lanka' },
      'Worldwide',
    ],
    knowsAbout: [
      'Artificial intelligence',
      'AI automation',
      'AI voice agents',
      'WhatsApp Business automation',
      'Business process automation',
      'Enterprise AI integration',
      'Custom software development',
      'AI creative production',
    ],
  };
}

export function structuredDataJson(route, origin) {
  if (!route) return '';
  const url = new URL(route.path, origin).href;
  const organizationId = new URL('/#organization', origin).href;
  const organization = organizationEntity(origin);
  const graph = [organization];
  if (route.id === 'home') {
    graph.push({'@type':'WebSite','@id':url+'#website',name:'Orsen Labs',url,publisher:{'@id':organizationId}});
  } else {
    const segments = route.path.split('/').filter(Boolean);
    const parents = Object.hasOwn(servicePaths,route.path) ? [{name:'Solutions',path:'/solutions'}] :
      segments.slice(0,-1).map((s,i)=>({name:labels[s] || s.replaceAll('-',' '),path:'/'+segments.slice(0,i+1).join('/')}));
    graph.push({'@type':'BreadcrumbList','@id':url+'#breadcrumbs',itemListElement:[
      {name:'Home',path:'/'},...parents,{name:safeText(route.title)||segments.at(-1)||'Page',path:route.path}
    ].map((x,i)=>({'@type':'ListItem',position:i+1,name:x.name,item:new URL(x.path,origin).href}))});
    const service = services[route.id] || servicePaths[route.path];
    if (service) graph.push({'@type':'Service','@id':url+'#service',name:service,description:route.description,url,provider:{'@id':organizationId}});
    if (route.entry?.kind === 'blog') graph.push({'@type':'Article','@id':url+'#article',headline:route.entry.title || safeText(route.title),
      description:route.description,mainEntityOfPage:url,publisher:{'@id':organizationId}});
  }
  return JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c');
}
export function structuredData(route, origin) {
  const payload = structuredDataJson(route, origin);
  return payload ? `<script id="site-schema" type="application/ld+json">${payload}</script>` : '';
}

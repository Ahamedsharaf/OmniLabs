// Public homepage metadata only. The original application owns all UI and routing.
const identity = {
  "description": "Orsen Labs is a Sri Lankan AI automation and software studio serving businesses in Sri Lanka and worldwide. Services include AI voice agents, WhatsApp Business automation, business process automation, enterprise AI integration, creative production and custom software.",
  "logo": "https://orsenlabs.com/images/orsen-logo-black.webp",
  "founder": {
    "@type": "Person",
    "name": "Ahamed Sharaf"
  },
  "sameAs": [
    "https://www.linkedin.com/company/orsenlabs",
    "https://www.instagram.com/orsenlab"
  ],
  "location": {
    "@type": "Country",
    "name": "Sri Lanka"
  },
  "areaServed": [
    {
      "@type": "Country",
      "name": "Sri Lanka"
    },
    "Worldwide"
  ],
  "knowsAbout": [
    "Artificial intelligence",
    "AI automation",
    "AI voice agents",
    "WhatsApp Business automation",
    "Business process automation",
    "Enterprise AI integration",
    "Custom software development",
    "AI creative production"
  ]
};

function enhanceHomepage(html) {
  const pattern=/<script\b(?=[^>]*\bid\s*=\s*["']site-schema["'])(?=[^>]*\btype\s*=\s*["']application\/ld\+json["'])[^>]*>([\s\S]*?)<\/script\s*>/gi;
  const matches=[...html.matchAll(pattern)];
  if(matches.length!==1) return html;
  const m=matches[0];
  try {
    const data=JSON.parse(m[1]);
    if(data["@context"]!=="https://schema.org"||!Array.isArray(data["@graph"]))return html;
    const orgs=data["@graph"].filter(n=>n?.["@type"]==="Organization"&&n?.["@id"]==="https://orsenlabs.com/#organization"&&n.name==="Orsen Labs"&&n.url==="https://orsenlabs.com/");
    if(orgs.length!==1)return html;
    Object.assign(orgs[0],identity);
    const content=JSON.stringify(data).replace(/</g,"\\u003c");
    const openAt=m[0].indexOf(">")+1;
    const closeAt=m[0].lastIndexOf("</");
    const replaced=m[0].slice(0,openAt)+content+m[0].slice(closeAt);
    return html.slice(0,m.index)+replaced+html.slice(m.index+m[0].length);
  } catch {
    return html;
  }
}

export { enhanceHomepage };
export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.hostname !== 'orsenlabs.com') return new Response('Not found', {status:404});
    const response = await fetch(request, {redirect:'manual'});
    if (request.method !== 'GET' || url.pathname !== '/' || url.search || response.status !== 200 || !/^text\/html\b/i.test(response.headers.get('content-type') || '')) return response;
    if (Number(response.headers.get('content-length') || 0) > 524288) return response;
    try {
      const html = await response.clone().text();
      if (html.length > 524288) return response;
      const updated = enhanceHomepage(html);
      if (updated === html) return response;
      const headers = new Headers(response.headers);
      for (const name of ['content-length','content-encoding','etag','last-modified']) headers.delete(name);
      return new Response(updated,{status:response.status,statusText:response.statusText,headers});
    } catch { return response; }
  }
};

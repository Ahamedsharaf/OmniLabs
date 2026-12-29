// Content-only migration. Apply to the reviewed site document, then validate with validateSite.
const intros = [
  ['/', 'home.hero-supporting-copy~q6ntu5', 'Orsen Labs builds AI agents, campaigns and software for businesses in Sri Lanka and worldwide.'],
  ['/about', 'content.p~1v0rami', 'Orsen Labs is a Sri Lankan AI automation and software studio serving businesses worldwide.'],
  ['/solutions/agents-automation', 'services.service-page-summary.1~iwci48', 'Orsen Labs builds AI voice agents and automates WhatsApp and CRM workflows.'],
];
const metadata = [
  ['/about', 'About Orsen Labs | AI Automation Studio in Sri Lanka', 'Orsen Labs is a Sri Lankan studio offering AI automation, creative production and custom software to businesses in Sri Lanka and worldwide.'],
  ['/solutions/agents-automation', 'AI Automation Agency in Sri Lanka | Orsen Labs', 'Orsen Labs builds AI voice agents, WhatsApp automation and CRM workflows for customer support, bookings and sales in Sri Lanka and worldwide.'],
  ['/whatsapp-automation', 'WhatsApp Business Automation in Sri Lanka | Orsen Labs', 'Orsen Labs connects WhatsApp customer support, order updates and booking requests to business systems in Sri Lanka and worldwide.'],
  ['/ai-voice-agents', 'AI Voice Agents in Sri Lanka | Orsen Labs', 'Orsen Labs builds AI phone assistants for businesses in Sri Lanka and worldwide. Answer routine calls, capture booking details and route requests to staff.'],
  ['/industries/enterprise-teams', 'AI Workflows for Enterprise Teams | Orsen Labs', 'Explore how enterprise teams can use AI for internal support, knowledge retrieval and approvals while keeping people responsible for key decisions.'],
  ['/solutions/creative-marketing', 'AI Creative & Marketing Services | Orsen Labs', 'Plan a campaign with Orsen Labs, from the first concept to product imagery, AI commercials, creator-style ads and motion design.'],
  ['/solutions/business-software', 'Custom Business Software & Apps | Orsen Labs', 'Orsen Labs builds internal tools, business applications and websites that connect customer requests to the systems your team uses.'],
  ['/portfolio/automation/vengmo', 'Vengmo Smart Vending Automation | Orsen Labs', 'Explore the workflow design and projected impact of automation for Vengmo’s planned smart vending operations in Sri Lanka.'],
  ['/portfolio/automation/smartx-automation', 'SmartX Workflow Automation | Orsen Labs', 'See how the SmartX project approaches cross-system status updates, duplicate data entry and exceptions that need staff review.'],
  ['/portfolio/software/bluenet', 'Bluenet Seafood Marketplace App | Orsen Labs', 'Explore how Bluenet connects seafood buyers with local sellers, from comparing catches and placing orders to managing listings.'],
  ['/portfolio/software/berry', 'Berry Offline Notes & Tasks for Windows | Orsen Labs', 'Explore Berry, a Windows app for offline notes, meetings, tasks and private files, with a local encrypted vault and backup options.'],
  ['/portfolio/software/utsushi', 'Utsushi Browser Motion Design Studio | Orsen Labs', 'Explore Utsushi, an AI-assisted motion design studio that lets creators edit layers, keyframes and timelines in a browser.'],
  ['/portfolio/software/loopnet', 'Loopnet Interactive STEM Lessons | Orsen Labs', 'See how a classroom demonstration of Ohm’s law inspired Loopnet, an interactive STEM prototype for plotting functions and exploring 3D models.'],
  ['/portfolio/software/vengmo', 'Vengmo Smart Vending Launch Website | Orsen Labs', 'See how Vengmo’s website introduces the VM-24 Pro vending machine and its planned operator experience for locations across Sri Lanka.'],
  ['/portfolio/software/braincell', 'BrainCell Memory for AI Assistants | Orsen Labs', 'Explore the BrainCell prototype for sharing project decisions across AI assistants with source attribution, access controls and corrections.'],
];
const serviceLeads = {
  'ai-voice-agents': 'Orsen Labs builds AI voice agents for businesses in Sri Lanka and worldwide. An agent can answer routine calls, take a booking request or send a caller to a team member with a summary of what they need.',
  'whatsapp-automation': 'Orsen Labs helps businesses in Sri Lanka and worldwide automate WhatsApp customer support. For example, a shopper can send an order number, receive a verified delivery update and ask a person to resolve a missing parcel in the same chat.',
  'ai-video-production': 'Orsen Labs produces AI-assisted commercials, product videos and brand films. For a product launch, we can plan a hero film and short social cuts together so the product looks consistent across every version.',
  'ai-ugc-ads': 'Orsen Labs makes short, creator-style video ads for social feeds. A brand can test two opening scenes against the same product demonstration to learn which one keeps viewers watching.',
  'web-development': 'Orsen Labs builds responsive websites, online stores and custom web applications. Our GedGO project illustrates how the design of a store can guide shoppers from browsing products to checkout.',
  'business-process-automation': 'Orsen Labs connects forms, spreadsheets, email and business systems to automate repeated tasks. For example, a sales inquiry can create a CRM record, assign an owner and flag a missing phone number for review.',
  'enterprise-ai-integration': 'Orsen Labs integrates AI assistants with existing business systems. A useful first project is a service desk assistant that finds an approved policy, cites its source and asks a supervisor to review exceptions.',
};
export function clarifyOrsenSearch(input) {
  const doc = structuredClone(input);
  for (const [path, title, description] of metadata) {
    const page = doc.pages[path] ??= { nodes: {}, orders: {}, blocks: [] };
    Object.assign(page, { title, description });
  }
  for (const [path, key, text] of intros) {
    const nodes = doc.pages[path].nodes;
    if (nodes[key]?.text !== undefined && nodes[key].text !== text) throw Error('Review edited introduction on ' + path);
    nodes[key] = { ...nodes[key], text };
  }
  for (const [slug, lead] of Object.entries(serviceLeads)) {
    const entry = doc.entries.find(e => e.kind === 'page' && e.slug === slug);
    const block = entry?.blocks[0];
    if (block?.id !== 'seo-service-' + slug + '-section-0' || block.kind !== 'text' || block.text.split('\n\n').length !== 2) throw Error('Review lead on ' + slug);
    block.text = lead + block.text.slice(block.text.indexOf('\n\n'));
  }
  return doc;
}

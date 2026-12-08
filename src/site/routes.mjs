import { automationProjects } from './automation-projects.mjs';
import { bluenetProject } from './software-projects.mjs';

export const routes = [
  { id:'home', path:'/', title:'Orsen Labs | Enterprise AI Integration & Automation', description:'Orsen Labs helps businesses integrate AI, automate operations, build intelligent agents and create custom software and marketing.' },
  { id:'solutions', path:'/solutions', title:'Solutions — Orsen Labs', description:'Creative marketing, AI agents and custom software, built around your business.' },
  { id:'creative', path:'/solutions/creative-marketing', title:'AI Creative & Marketing — Orsen Labs', description:'AI commercials, brand films, product imagery, campaign strategy and marketing systems for your business.' },
  { id:'agents', path:'/solutions/agents-automation', title:'AI Agents & Automation — Orsen Labs', description:'Customer assistants, connected workflows, knowledge retrieval and automation with human oversight.' },
  { id:'software', path:'/solutions/business-software', title:'Applications & Business Software — Orsen Labs', description:'Websites, mobile apps and custom business software tailored to your operations.' },
  { id:'blog', path:'/blog', title:'Blog — Orsen Labs', description:'Ideas and perspectives on AI marketing, automation, and business software.' },
  ...automationProjects.map(({ id, slug, partner, summary }) => ({
    id, path: '/portfolio/automation/' + slug, title: 'Orsen Labs × ' + partner + ' | Automation Projects', description: summary,
  })),
  { id:'project-vengmo', path:'/portfolio/automation/vengmo', title:'Vengmo Case Study — Orsen Labs', description:'Creative digital experiences and intelligent retail automation for Vengmo.' },
  { id:'project-gedgo', path:'/portfolio/software/gedgo', title:'GedGO Case Study — Orsen Labs', description:'A customer-focused e-commerce experience for GedGO.' },
  { id:'project-aftermagic', path:'/portfolio/software/aftermagic', title:'Aftermagic AI Case Study — Orsen Labs', description:'A unified AI platform bringing models, creative tools, and voice into one workspace.' },
  { id:'portfolio', path:'/portfolio', title:'Projects — Orsen Labs', description:'Explore creative, automation, and business software projects by Orsen Labs.' },
  { id:'creative-videos', path:'/portfolio/creative-marketing', title:'AI Creative & Marketing Projects — Orsen Labs', description:'View Orsen Labs studio concepts for campaigns, vertical social video, and motion design.' },
  { id:'automation-case-studies', path:'/portfolio/automation', title:'AI Agents & Automation Projects — Orsen Labs', description:'Explore Orsen Labs’ automation projects for IndiCard, imaadPharma, Y5 Hut, and SmartX.' },
  { id:'software-case-studies', path:'/portfolio/software', title:'Business Software Projects — Orsen Labs', description:'Explore applications and business software from Orsen Labs.' },
  { id: bluenetProject.id, path: bluenetProject.path, title: 'Bluenet Case Study — Orsen Labs', description: bluenetProject.summary },
  { id:'workflow', path:'/workflow', title:'Our Workflow — Orsen Labs', description:'From first idea to working business: discover, design, build, review, launch and improve.' },
  { id:'industries', path:'/industries', title:'Industries — Orsen Labs', description:'Practical applications for retail, hospitality, real estate, professional services, growing businesses and enterprise teams.' },
  { id:'retail', path:'/industries/retail-ecommerce', title:'Retail & E-commerce — Orsen Labs', description:'Connect product content, customer support and retail operations.' },
  { id:'hospitality', path:'/industries/hospitality-travel', title:'Hospitality & Travel — Orsen Labs', description:'Connect discovery, bookings and service across the guest journey.' },
  { id:'realestate', path:'/industries/real-estate', title:'Real Estate — Orsen Labs', description:'Give prospects clearer information and teams a connected sales workflow.' },
  { id:'professional', path:'/industries/professional-services', title:'Professional Services — Orsen Labs', description:'Bring client communication, internal knowledge and delivery together.' },
  { id:'growing', path:'/industries/growing-businesses', title:'Growing Businesses — Orsen Labs', description:'Start with a focused problem and connect more of your business as you grow.' },
  { id:'enterprise', path:'/industries/enterprise-teams', title:'Enterprise Teams — Orsen Labs', description:'Plan AI adoption around business objectives, existing systems and human oversight.' },
  { id:'work-with-us', path:'/work-with-us', title:'Work With Us — Orsen Labs', description:'Plan a defined project or ongoing support around your business needs.' },
  { id:'about', path:'/about', title:'About Orsen Labs', description:'One team across creative production, AI automation and custom business software.' },
  { id:'contact-page', path:'/contact', title:'Contact — Orsen Labs', description:'Share what you want to build or improve, or book a call with Orsen Labs.' },
  { id:'privacy', path:'/privacy-policy', title:'Privacy Policy — Orsen Labs', description:'How project inquiry information may be used. Draft policy supplied for review.' },
  { id:'terms', path:'/website-terms', title:'Website Terms — Orsen Labs', description:'Website information, project agreements and responsible use. Draft terms supplied for review.' },
];
export const legacyAutomationRoutes = new Map(automationProjects.map(({ slug }) => [
  '/blog/' + slug,
  '/portfolio/automation/' + slug,
]));

export const pagePath = location => location.split(/[?#]/, 1)[0];

export function inquiryHref(service) {
  return ['creative', 'agents', 'software'].includes(service)
    ? `/contact?service=${service}#inquiry`
    : undefined;
}

export function routeForPath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return routes.find(r => r.path === clean);
}
export function routeHref(target, currentPath = '/') {
  const [id, anchor] = target.split(':');
  const route = id === 'offer' ? {path:currentPath} : routes.find(r => r.id === id);
  return route ? route.path + (anchor ? '#' + encodeURIComponent(anchor) : '') : undefined;
}

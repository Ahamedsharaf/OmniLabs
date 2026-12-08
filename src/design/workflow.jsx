import { RouteAction } from "../components/RouteAction";
import { SiteNavigation } from "./navigation";

const stages = [
  {
    id: "discover",
    title: "Discover",
    copy: "We start with your goals, audience and existing tools. Whether you need a campaign, an automated process or a new application, we identify the problem, define the scope and agree on what success should look like.",
    deliverable: "A clear brief, scope and project direction",
  },
  {
    id: "design",
    title: "Design",
    copy: "We turn the brief into a direction you can see and discuss. That may be a creative concept or storyboard, an interface prototype, or a map showing how an automation moves information between people and tools.",
    deliverable: "A concept, prototype or workflow map to review",
  },
  {
    id: "build",
    title: "Build",
    copy: "We bring the approved direction to life: producing creative assets, building responsive software or connecting workflows and AI agents to the right systems. We share progress and a working version as the details come together.",
    deliverable: "A working version or creative draft",
  },
  {
    id: "review",
    title: "Review",
    copy: "We review the experience together against the agreed brief. For software, we look at usability and responsiveness; for automation, we consider real scenarios and handoffs; for creative work, we refine the message and presentation.",
    deliverable: "A reviewed and refined release",
  },
  {
    id: "launch",
    title: "Launch and improve",
    copy: "Once the work is ready, we support the launch and hand over the relevant files, access and guidance. We also discuss what to monitor after launch and any ongoing improvements or support your team needs.",
    deliverable: "Project handover and agreed next steps",
  },
];

const services = [
  { number: "01", title: "Creative & design", text: "From the first idea to the final assets, we shape campaigns, brand visuals and digital experiences around a clear message and the people you want to reach.", to: "creative", link: "Explore creative" },
  { number: "02", title: "AI & automation", text: "We map the work, connect the right tools and design practical automations or AI agents, with clear paths for people to review and handle exceptions.", to: "agents", link: "Explore automation" },
  { number: "03", title: "Applications & software", text: "We design and build websites, applications and business tools with thoughtful interfaces, responsive layouts and workflows tailored to the way your business operates.", to: "software", link: "Explore software" },
];

function WorkflowPage() {
  return (
    <article className="workflow-page">
      <SiteNavigation light />
      <header className="workflow-wrap workflow-heading">
        <div>
          <p className="workflow-page-name">How we work</p>
          <h1 tabIndex={-1}>How your project gets built</h1>
        </div>
        <p className="workflow-lede">From the first conversation to launch, see how we shape thoughtful creative, practical automation and software built around your business.</p>
      </header>

      <div className="workflow-wrap">
        <picture className="workflow-cover">
          <source srcSet="/images/workflow-conversation-720.webp 720w, /images/workflow-conversation-1440.webp 1440w" sizes="(max-width: 1440px) 92vw, 1320px" type="image/webp" />
          <img src="/images/workflow-conversation-1440.webp" alt="Two people sharing a moment in a warm, modern room" width="1440" height="810" fetchPriority="high" decoding="async" />
        </picture>
      </div>

      <section className="workflow-wrap workflow-expertise" aria-labelledby="workflow-expertise-heading">
        <div className="workflow-expertise-heading"><p>What we create</p><h2 id="workflow-expertise-heading">Different projects. The same care.</h2><p>Every project has different needs. We bring the right mix of creative thinking, technical detail and collaboration to the work.</p></div>
        <div className="workflow-service-grid">{services.map(service => <article className="workflow-service" key={service.number}><span>{service.number}</span><h3>{service.title}</h3><p>{service.text}</p><RouteAction to={service.to}>{service.link} <span aria-hidden="true">↗</span></RouteAction></article>)}</div>
      </section>

      <section id="process" className="workflow-wrap workflow-reader" aria-label="Project process">
        <nav className="workflow-contents" aria-label="Project stages">
          <p>On this page</p>
          <ol>
            {stages.map(({ id, title }) => (
              <li key={id}><RouteAction to={`workflow:${id}`}>{title}</RouteAction></li>
            ))}
          </ol>
        </nav>
        <div id="building" className="workflow-stages">
          {stages.map(({ id, title, copy, deliverable }) => (
            <section id={id} className="workflow-phase" aria-labelledby={`workflow-${id}`} key={id}>
              <h2 id={`workflow-${id}`} tabIndex={-1}>{title}</h2>
              <p>{copy}</p>
              <dl className="workflow-deliverable">
                <dt>You get</dt>
                <dd>{deliverable}</dd>
              </dl>
            </section>
          ))}
        </div>
      </section>
    </article>
  );
}

export { WorkflowPage };

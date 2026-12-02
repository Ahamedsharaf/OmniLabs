import { RouteAction } from "../components/RouteAction";
import { SiteNavigation } from "./navigation";
import { ProjectArtwork, SelectedProjects } from "./selected-projects";
import { Artwork } from "../components/Artwork";
import { automationProjects } from "../site/automation-projects.mjs";
import { bluenetProject } from "../site/software-projects.mjs";

function BlogPage() {
  return (
    <article className="journal-lead">
      <SiteNavigation light />
      <div className="journal-inner">
        <header className="journal-header">
          <div>
            <p className="journal-label">Orsen Labs Journal</p>
            <h1 tabIndex={-1}>Ideas from the work</h1>
          </div>
          <p className="journal-intro">Project stories and practical notes on where creative, automation, and software can help.</p>
        </header>
        <div className="journal-feature">
          <Artwork image="industry-business" data-node-label="Journal feature image" className="journal-feature-image"
            sizes="(max-width: 700px) 93vw, 620px" eager />
          <div className="journal-feature-copy">
            <h2>Where to start with an AI support assistant</h2>
            <p>Start with one question customers ask often, and map what should happen when it needs a person.</p>
            <a href="#ai-automation" className="text-link">Read the guide <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <SelectedProjects id="journal-projects" title="From the project archive" />
        <div className="journal-story" aria-label="Where to start with an AI support assistant">
          <section id="ai-automation" className="journal-section">
            <h2>Pick a question you can verify</h2>
            <p>Start with a request such as order status, appointment availability, or a document checklist. Identify the source that gives staff the current answer and who owns it.</p>
          </section>
          <section className="journal-section">
            <h2>Plan the handoff</h2>
            <p>Decide when the assistant should ask for one more detail and when a person should take over. Send the team the question, what the assistant checked, and what still needs a decision.</p>
          </section>
          <section className="journal-section">
            <h2>Test the difficult cases</h2>
            <p>Try out-of-date information, ambiguous requests, and missing details. Compare response time, repeat enquiries, and the quality of handoffs before expanding the workflow.</p>
          </section>
          <div className="journal-action">
            <RouteAction to="automation-case-studies" className="pill pill-dark">Automation projects</RouteAction>
          </div>
        </div>
      </div>
    </article>
  );
}

function ProjectStoryPage({ pageKey }) {
  const project = automationProjects.find(({ id }) => id === pageKey);
  const related = automationProjects.filter(({ id }) => id !== pageKey);
  return (
    <article className="project-story">
      <SiteNavigation darkScroll />
      <div className="project-story-inner">
        <header className="project-story-heading">
          <img className="project-story-partner" src={`/images/partner-logos/${project.theme}-wordmark.png`} alt={project.partner} width="520" height="160" />
          <h1 tabIndex={-1}>{project.headline}</h1>
          <p>An automation project for {project.partner}, by Orsen Labs.</p>
        </header>
        <figure className="project-story-hero" data-project-theme={project.theme}>
          <img src={`/images/project-partners/${project.theme}.webp`} alt="" fetchPriority="high" />
        </figure>
        <div className="project-story-layout">
          <div className="project-story-body">
            <section className="project-story-overview" aria-label="Project overview">
              <p>{project.summary}</p>
            </section>
            <section>
              <h2>Workflow design</h2>
              <p>{project.focus}</p>
            </section>
            <section>
              <h2>Where people step in</h2>
              <p>{project.oversight}</p>
            </section>
            <section>
              <h2>How to assess this workflow</h2>
              <p>{project.measure}</p>
            </section>
          </div>
          <aside className="project-story-facts" aria-labelledby="project-details-heading">
            <h2 id="project-details-heading">About the project</h2>
            <dl>
              <div><dt>Client</dt><dd>{project.partner}</dd></div>
              <div><dt>Service</dt><dd>AI Agents &amp; Automation</dd></div>
              <div><dt>Use case</dt><dd>{project.headline}</dd></div>
            </dl>
          </aside>
        </div>
        <section className="project-story-related" aria-labelledby="related-projects-heading">
          <div className="project-story-related-heading">
            <h2 id="related-projects-heading">More automation projects</h2>
            <RouteAction to="automation-case-studies" className="project-story-back">View all projects</RouteAction>
          </div>
          <div className="project-story-related-grid">
            {related.map(item => <RouteAction key={item.id} to={item.id} className="project-story-related-card" aria-label={`Read the ${item.partner} automation project`}>
              <ProjectArtwork project={item} />
                  <div className="project-story-related-copy"><h3>{item.headline}</h3></div>
            </RouteAction>)}
          </div>
        </section>
      </div>
    </article>
  );
}

function SoftwareStoryPage() {
  return (
    <article className="project-story project-story--software">
      <SiteNavigation darkScroll />
      <div className="project-story-inner">
        <header className="project-story-heading">
          <p className="software-story-name">{bluenetProject.name}</p>
          <h1 tabIndex={-1}>{bluenetProject.headline}</h1>
          <p>{bluenetProject.summary}</p>
          <a className="project-story-back" href={bluenetProject.liveUrl}>Open BlueNet</a>
        </header>
        <figure className="project-story-hero">
          <img {...bluenetProject.image} fetchPriority="high" decoding="async" />
        </figure>
        <div className="project-story-layout">
          <div className="project-story-body">
            <section>
              <h2>The challenge</h2>
              <p>Seafood buyers need to see what local sellers have available. Sellers need a way to list their catch and manage orders. Bluenet brings both tasks into one web app.</p>
            </section>
            <section>
              <h2>Building it</h2>
              <p>The public market lets buyers browse catches by seller and choose weight and preparation options when ordering. A separate portal lets sellers update listings, add photos, and manage orders.</p>
              <p>The price comparison page uses dated reports from the Central Bank of Sri Lanka. Each comparison shows its source and date so readers can put market changes in context.</p>
            </section>
            <section>
              <h2>What the app delivers</h2>
              <figure className="software-case-preview">
                <img {...bluenetProject.screenshot} loading="lazy" decoding="async" />
                <figcaption>BlueNet separates the public market from the fisherman’s workspace.</figcaption>
              </figure>
              <p>Buyers can browse and order in one place. Sellers can track listings and orders from their own workspace, while administrators can verify sellers and moderate listings.</p>
            </section>
          </div>
          <aside className="project-story-facts" aria-labelledby="software-project-details">
            <h2 id="software-project-details">About the project</h2>
            <dl>
              <div><dt>Product</dt><dd>Seafood marketplace</dd></div>
              <div><dt>Industry</dt><dd>Fisheries</dd></div>
              <div><dt>Platform</dt><dd>Web application</dd></div>
            </dl>
          </aside>
        </div>
        <div className="software-story-return">
          <RouteAction to="software-case-studies" className="project-story-back">All software case studies</RouteAction>
        </div>
      </div>
    </article>
  );
}

export { BlogPage, ProjectStoryPage, SoftwareStoryPage };

import { RouteAction } from "../components/RouteAction";
import { SiteNavigation } from "./navigation";
import { ProjectArtwork } from "./selected-projects";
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
            <h1 tabIndex={-1}>Making room for work that matters.</h1>
          </div>
          <p className="journal-intro">An example of how a team can rethink everyday work with connected tools and thoughtful automation.</p>
        </header>
        <p className="journal-example">Example case study</p>
        <section id="ai-automation" className="journal-section">
          <h2>When the small tasks add up</h2>
          <div>
            <p>A growing business can receive the same questions through its website, email, and social channels. Each message needs attention, but finding the right answer and passing it to the right person takes time.</p>
            <p>Imagine a customer support team handling enquiries across several systems. Information lives in different places, handovers happen manually, and the team spends much of the day repeating the same steps. As the volume grows, it becomes harder to respond consistently and make time for more complex requests.</p>
          </div>
        </section>
        <section className="journal-section">
          <h2>Starting with the workflow</h2>
          <div>
            <p>The first step is to understand what happens from the moment a question arrives. Together with the team, we map common requests, the information needed to answer them, and the moments when a person should take over.</p>
            <p>That map becomes the foundation for a focused first release. An assistant can help identify the enquiry, retrieve approved information, and prepare a response. When a request needs judgment or falls outside its scope, it can pass the conversation to the team with the relevant context.</p>
          </div>
        </section>
        <section className="journal-section">
          <h2>Building it together</h2>
          <div>
            <p>A useful system has to fit the way people already work. We would connect the assistant to the team's existing channels and knowledge sources, then test common scenarios alongside the people who use them every day.</p>
            <p>Reviews help the team refine responses, correct gaps in the source material, and decide which actions need approval. The process continues in small steps so that each improvement can be understood and assessed before the next one is introduced.</p>
          </div>
        </section>
        <section className="journal-section">
          <h2>What a better day can look like</h2>
          <div>
            <p>With routine enquiries handled through a clearer workflow, the team has more space to focus on conversations that need personal attention. Customers receive a more consistent experience, and staff can see when and why a request was passed to them.</p>
            <p>This is an illustrative example. A real project would include the organisation's own goals, implementation details, and verified outcomes.</p>
            <RouteAction to="automation-case-studies" className="pill pill-dark">Explore automation projects</RouteAction>
          </div>
        </section>
        <nav className="journal-more" aria-label="Explore related work">
          <RouteAction to="creative">AI Creative &amp; Marketing</RouteAction>
          <RouteAction to="agents">AI Agents &amp; Automation</RouteAction>
          <RouteAction to="software">Applications &amp; Business Software</RouteAction>
        </nav>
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
              <p className="project-story-demo-copy"><span>Sample copy</span> Add the background to this project here: the team’s needs, the challenge they wanted to solve, and the opportunity for automation.</p>
            </section>
            <section>
              <h2>Building it</h2>
              <p>{project.focus}</p>
              <p>{project.oversight}</p>
              <p className="project-story-demo-copy"><span>Sample copy</span> Add details about the tools, integrations and decisions behind this project here. Explain how the workflow was designed and how it fits into the team’s existing process.</p>
            </section>
            <section>
              <h2>What changed</h2>
              <p className="project-story-demo-label">Sample results — replace with verified figures</p>
              <ul>
                <li>XX% improvement in a key workflow metric.</li>
                <li>X hours saved across a typical week.</li>
              </ul>
              <p className="project-story-demo-copy"><span>Sample copy</span> Describe the project’s outcomes here, including how the workflow supports the team and what improvements were observed after launch.</p>
            </section>
            <div className="project-story-quotes" aria-label="Sample testimonials">
              <figure>
                <blockquote>“This is a sample testimonial. Add an approved client quote here describing the experience of working with Orsen Labs and the difference the project made for the team.”</blockquote>
                <figcaption>Sample testimonial · Replace with client name and role</figcaption>
              </figure>
              <figure>
                <blockquote>“Use this space for another approved quote about the process, collaboration and the results achieved. Replace this sample text with the client’s own words.”</blockquote>
                <figcaption>Sample testimonial · Replace with client name and role</figcaption>
              </figure>
            </div>
          </div>
          <aside className="project-story-facts" aria-labelledby="project-details-heading">
            <h2 id="project-details-heading">About the project</h2>
            <dl>
              <div><dt>Client</dt><dd>{project.partner}</dd></div>
              <div><dt>Service</dt><dd>AI Agents &amp; Automation</dd></div>
              <div><dt>Use case</dt><dd>{project.headline}</dd></div>
              <div><dt>Industry</dt><dd>To be added</dd></div>
              <div><dt>Channels</dt><dd>To be added</dd></div>
            </dl>
            <div className="project-story-facts-results">
              <h3>Results</h3>
              <p className="project-story-demo-label">Sample data</p>
              <p><strong>XX%</strong><span>Key metric</span></p>
              <p><strong>X hours</strong><span>Time saved</span></p>
            </div>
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

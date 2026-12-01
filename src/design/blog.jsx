import { RouteAction } from "../components/RouteAction";
import { SiteNavigation } from "./navigation";
import { ProjectArtwork, SelectedProjects } from "./selected-projects";
import { automationProjects } from "../site/automation-projects.mjs";

function BlogPage() {
  return <><section className="block min-h-[60vh] bg-[var(--omni-paper)] px-[60px] max-[1100px]:px-10 max-[700px]:px-[22px]">
    <SiteNavigation light />
    <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-8 py-24 max-[700px]:py-14">
      <div className="flex flex-col gap-4">
        <span className="text-sm uppercase tracking-[0.12em] text-[var(--omni-muted)]">Orsen Labs Journal</span>
        <h1 tabIndex={-1} className="max-w-[850px] text-[72px] font-light leading-[1.02] tracking-[-3px] text-[var(--nura-ink)] max-[700px]:text-[44px] max-[700px]:tracking-[-1.8px]">Ideas for work that moves forward.</h1>
        <p className="max-w-[560px] text-lg leading-relaxed text-[var(--omni-muted)]">Perspectives on AI marketing, helpful agents, and business software.</p>
      </div>
      <div className="grid grid-cols-3 gap-4 border-t border-[var(--omni-line)] pt-6 max-[700px]:grid-cols-1">
        <a className="min-h-36 rounded-2xl border border-[var(--omni-line)] p-6 text-xl text-[var(--nura-ink)] hover:bg-white" href="#ai-automation">AI and automation <span className="block pt-3 text-sm text-[var(--omni-muted)]">Explore our project stories</span></a>
        <a id="marketing-creative" className="min-h-36 rounded-2xl border border-[var(--omni-line)] p-6 text-xl text-[var(--nura-ink)] hover:bg-white" href="#marketing-creative">Marketing and creative <span className="block pt-3 text-sm text-[var(--omni-muted)]">Articles coming soon</span></a>
        <a id="business-software" className="min-h-36 rounded-2xl border border-[var(--omni-line)] p-6 text-xl text-[var(--nura-ink)] hover:bg-white" href="#business-software">Business software <span className="block pt-3 text-sm text-[var(--omni-muted)]">Articles coming soon</span></a>
      </div>
      <RouteAction to="contact-page" className="w-fit border-b border-[var(--nura-ink)] pb-1 text-[var(--nura-ink)]">Talk to our team ↗</RouteAction>
    </div>
  </section>
  <SelectedProjects id="ai-automation" title="Automation Projects" />
  </>;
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
            <RouteAction to="blog:ai-automation" className="project-story-back">View all projects</RouteAction>
          </div>
          <div className="project-story-related-grid">
            {related.map(item => <RouteAction key={item.id} to={item.id} className="project-story-related-card" aria-label={`Read the ${item.partner} automation project`}>
              <ProjectArtwork project={item} />
              <div className="project-story-related-copy"><span>{item.partner}</span><h3>{item.headline}</h3></div>
            </RouteAction>)}
          </div>
        </section>
      </div>
    </article>
  );
}

export { BlogPage, ProjectStoryPage };

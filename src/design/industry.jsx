import { Artwork } from "../components/Artwork";
import { RouteAction } from "../components/RouteAction";
import { industryPages } from "../site/industry-data.mjs";
import { SiteNavigation } from "./navigation";
import { IndustryCards } from "./industry-cards";
import { ProjectArtwork } from "./selected-projects";
import { automationProjects } from "../site/automation-projects.mjs";
import { bluenetProject } from "../site/software-projects.mjs";

function IndustryProject({ projectId }) {
  const software = projectId === bluenetProject.id;
  const project = software ? bluenetProject : automationProjects.find(item => item.id === projectId);
  return (
    <section className="industry-project" aria-labelledby="industry-project-heading">
      <div className="industry-wrap industry-project-layout">
        <div className="industry-project-copy">
          <p className="industry-project-label">{software ? project.name : project.partner} · {software ? "Business software" : "Automation"}</p>
          <h2 id="industry-project-heading">{project.headline}</h2>
          <p>{project.summary}</p>
          <RouteAction to={project.id} className="text-link">Read the project story <span aria-hidden="true">→</span></RouteAction>
        </div>
        {software
          ? <img className="industry-project-image" {...project.image} loading="lazy" decoding="async" />
          : <ProjectArtwork project={project} />}
      </div>
    </section>
  );
}

function IndustryIndex() {
  return (
    <div className="industry-page industry-index">
      <SiteNavigation light />
      <div className="industry-wrap">
        <header className="industry-index-heading">
          <h1 tabIndex={-1}>Industries</h1>
          <p>Explore how campaigns, AI assistants, and custom software can help with the work your team does every day.</p>
        </header>
        <section aria-labelledby="industry-directory-heading">
          <h2 id="industry-directory-heading" className="industry-directory-heading">Explore by industry</h2>
          <IndustryCards />
        </section>
      </div>
    </div>
  );
}

function IndustryPage({ pageKey }) {
  const industry = industryPages[pageKey];
  if (!industry) return <IndustryIndex />;

  return (
    <article className="industry-page">
      <section className="industry-hero" aria-labelledby="industry-title">
        <SiteNavigation darkScroll />
        <Artwork image={industry.image} className="industry-hero-image" data-node-label="Industry hero image" sizes="100vw" eager />
        <div className="industry-wrap industry-hero-copy">
          <RouteAction to="industries" className="industry-return">
            <span aria-hidden="true">←</span> Industries
          </RouteAction>
          <h1 id="industry-title" tabIndex={-1}>{industry.name}</h1>
          <p>{industry.intro}</p>
          <div className="industry-hero-actions">
            <a href="#industry-workflow-title" className="pill industry-pill-light">Explore workflows</a>
            <RouteAction to="contact-page" className="pill industry-pill-outline">Discuss a project</RouteAction>
          </div>
        </div>
      </section>

      <section className="industry-value" aria-labelledby="industry-value-title">
        <div className="industry-wrap industry-value-layout">
          <h2 id="industry-value-title">{industry.title}</h2>
          <ul className="industry-outcomes" role="list">
            {industry.outcomes.map(([title, description]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <IndustryProject projectId={industry.project} />

      <section className="industry-workflow" aria-labelledby="industry-workflow-title">
        <div className="industry-wrap">
          <div className="industry-workflow-layout">
            <div>
              <h2 id="industry-workflow-title">{industry.workflowTitle}</h2>
              <p className="industry-workflow-intro">{industry.workflowIntro}</p>
              <ul className="industry-workflow-rows" role="list">
                {industry.workflow.map(([title, description]) => (
                  <li key={title}>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </li>
                ))}
              </ul>
            </div>
            <figure className="industry-example">
              <figcaption>
                <span>Example workflow</span>
                <h3>{industry.example.title}</h3>
              </figcaption>
              <ol className="industry-example-steps" role="list">
                {industry.example.steps.map(([label, detail]) => (
                  <li key={label}>
                    <strong>{label}</strong>
                    <p>{detail}</p>
                  </li>
                ))}
              </ol>
              <div className="industry-example-measure">
                <strong>What to measure</strong>
                <p>{industry.measure}</p>
              </div>
            </figure>
          </div>
          <div className="industry-next">
            <div>
              <h2>Start with one workflow</h2>
              <p>Bring a bottleneck, a backlog, or a process your team repeats every week. We’ll help you plan where to start.</p>
            </div>
            <RouteAction to="contact-page" className="pill pill-dark">Talk through your workflow</RouteAction>
          </div>
        </div>
      </section>
      <section className="industry-related" aria-labelledby="industry-related-heading">
        <div className="industry-wrap">
          <div className="industry-section-heading">
            <h2 id="industry-related-heading">Explore other industries</h2>
            <RouteAction to="industries" className="text-link">See all industries <span aria-hidden="true">→</span></RouteAction>
          </div>
          <IndustryCards ids={industry.related} />
        </div>
      </section>
    </article>
  );
}

export { IndustryPage };

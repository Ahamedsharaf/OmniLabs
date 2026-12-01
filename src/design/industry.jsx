import { Artwork } from "../components/Artwork";
import { RouteAction } from "../components/RouteAction";
import { industryPages } from "../site/industry-data.mjs";
import { SiteNavigation } from "./navigation";

function IndustryPage({ pageKey }) {
  const industry = industryPages[pageKey];

  if (!industry) {
    return (
      <div className="industry-page">
        <section className="industry-index-hero">
          <SiteNavigation darkScroll />
          <div className="industry-wrap">
            <p className="industry-eyebrow">Industries</p>
            <h1 tabIndex={-1}>Built around the way you work.</h1>
            <p>Explore practical ideas for your customers, team, and operations.</p>
          </div>
        </section>
        <section className="industry-index-content">
          <div className="industry-wrap industry-index-grid">
            {Object.entries(industryPages).map(([id, item]) => (
              <RouteAction key={id} to={id} className="industry-index-link">
                <h2>{item.name}</h2>
                <p>{item.intro}</p>
                <span aria-hidden="true">↗</span>
              </RouteAction>
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="industry-page">
      <section className="industry-hero">
        <SiteNavigation darkScroll />
        <Artwork image={industry.image} className="industry-hero-image" sizes="100vw" eager />
        <div className="industry-hero-shade" />
        <div className="industry-wrap industry-hero-copy">
          <RouteAction to="industries" className="industry-eyebrow">Industries</RouteAction>
          <h1 tabIndex={-1}>{industry.name}</h1>
          <p>{industry.intro}</p>
        </div>
      </section>

      <section className="industry-value">
        <div className="industry-wrap">
          <div className="industry-value-heading">
            <h2>{industry.title}</h2>
            <p>Thoughtful creative, automation, and software for the work that matters.</p>
          </div>
          <div className="industry-outcomes">
            {industry.outcomes.map(([title, description]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="industry-workflow">
        <div className="industry-wrap industry-workflow-layout">
          <div>
            <h2>{industry.workflowTitle}</h2>
            <p className="industry-workflow-intro">{industry.workflowIntro}</p>
            <div className="industry-workflow-rows">
              {industry.workflow.map(([title, description]) => (
                <article key={title}>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="industry-workflow-visual" aria-hidden="true">
            <Artwork image={industry.image} className="industry-workflow-image" sizes="(max-width: 800px) 100vw, 42vw" />
          </div>
        </div>
      </section>

      <section className="industry-approach">
        <div className="industry-wrap industry-approach-layout">
          <h2>Built around your team.</h2>
          <div>
            <p>Start with a specific goal. We work with your team to shape the right combination of creative, automation, and software.</p>
            <RouteAction to="solutions" className="pill pill-dark">Explore our solutions</RouteAction>
          </div>
        </div>
      </section>
    </div>
  );
}

export { IndustryPage };

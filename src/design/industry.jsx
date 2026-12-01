import { Artwork } from "../components/Artwork";
import { RouteAction } from "../components/RouteAction";
import { industryPages } from "../site/industry-data.mjs";
import { SiteNavigation } from "./navigation";

function IndustryIndex() {
  return (
    <div className="industry-page industry-index">
      <SiteNavigation light />
      <div className="industry-wrap">
        <header className="industry-index-heading">
          <h1 tabIndex={-1}>Industries</h1>
          <p>Find practical ways to use creative, automation, and software in your industry.</p>
        </header>
        <nav className="industry-directory" aria-label="Explore industries">
          {Object.entries(industryPages).map(([id, item]) => (
            <RouteAction key={id} to={id} className="industry-directory-link">
              <div>
                <h2>{item.name}</h2>
                <p>{item.intro}</p>
              </div>
              <span aria-hidden="true">→</span>
            </RouteAction>
          ))}
        </nav>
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
        <Artwork image={industry.image} className="industry-hero-image" sizes="100vw" eager />
        <div className="industry-wrap industry-hero-copy">
          <RouteAction to="industries" className="industry-return">
            <span aria-hidden="true">←</span> Industries
          </RouteAction>
          <h1 id="industry-title" tabIndex={-1}>{industry.name}</h1>
          <p>{industry.intro}</p>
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
            </figure>
          </div>
          <div className="industry-next">
            <RouteAction to="solutions" className="pill pill-dark">Explore our solutions</RouteAction>
          </div>
        </div>
      </section>
    </article>
  );
}

export { IndustryPage };

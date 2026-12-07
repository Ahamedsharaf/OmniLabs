import { Artwork } from "../components/Artwork";
import { RouteAction } from "../components/RouteAction";
import { industryPages } from "../site/industry-data.mjs";
import { SiteNavigation } from "./navigation";
import { IndustryCards } from "./industry-cards";

function IndustryIndex() {
  return (
    <div className="industry-page industry-index">
      <SiteNavigation light />
      <div className="industry-wrap">
        <header className="industry-index-heading">
          <h1 id="industry-directory-heading" tabIndex={-1}>Industries</h1>
          <p>Campaigns, customer support, and business software for the way your industry works.</p>
        </header>
        <nav aria-labelledby="industry-directory-heading">
          <IndustryCards prioritize />
        </nav>
      </div>
    </div>
  );
}

function IndustryPage({ pageKey }) {
  const industry = industryPages[pageKey];
  if (!industry) return <IndustryIndex />;

  return (
    <article className="industry-page industry-detail">
      <SiteNavigation />
      <header className="industry-hero" aria-labelledby="industry-title">
        <Artwork image={industry.image} className="industry-hero-image" data-node-label="Industry hero image"
          sizes="100vw" eager />
        <div className="industry-wrap industry-hero-copy">
          <RouteAction to="industries" className="industry-return">Industries</RouteAction>
          <h1 id="industry-title" tabIndex={-1}>{industry.name}</h1>
          <p className="industry-hero-intro">{industry.intro}</p>
        </div>
      </header>

      <section className="industry-workflow" aria-labelledby="industry-workflow-title">
        <div className="industry-wrap industry-workflow-layout">
          <h2 id="industry-workflow-title">{industry.title}</h2>
          <ul className="industry-workflow-rows" role="list">
            {industry.workflow.map(([title, description]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {industry.example && (
        <section className="industry-example" aria-labelledby="industry-example-title">
          <div className="industry-wrap industry-example-layout">
            <div>
              <p className="industry-example-label">Example</p>
              <h2 id="industry-example-title">{industry.example.title}</h2>
            </div>
            <ol className="industry-example-steps">
              {industry.example.steps.map(([label, detail]) => (
                <li key={label}>
                  <h3>{label}</h3>
                  <p>{detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}
    </article>
  );
}

export { IndustryPage };

import { Artwork } from "../components/Artwork";
import { RouteAction } from "../components/RouteAction";
import { industryPages } from "../site/industry-data.mjs";

export function IndustryCards({ ids = Object.keys(industryPages) }) {
  return (
    <div className="industry-card-grid">
      {ids.map(id => {
        const industry = industryPages[id];
        return (
          <RouteAction key={id} to={id} className="industry-card">
            <Artwork image={industry.image} data-node-label="Industry card image" className="industry-card-image"
              sizes="(max-width: 620px) calc(100vw - 44px), (max-width: 900px) 46vw, 420px" />
            <div className="industry-card-copy">
              <h3>{industry.name}</h3>
              <p>{industry.title}</p>
            </div>
            <span className="industry-card-arrow" aria-hidden="true">→</span>
          </RouteAction>
        );
      })}
    </div>
  );
}

export function HomeIndustrySection() {
  return (
    <section className="industry-page industry-home" aria-labelledby="home-industries-heading">
      <div className="industry-wrap">
        <div className="industry-section-heading">
          <h2 id="home-industries-heading">Find a starting point for your industry</h2>
          <RouteAction to="industries" className="text-link">Explore all industries <span aria-hidden="true">→</span></RouteAction>
        </div>
        <IndustryCards ids={["retail", "hospitality", "realestate"]} />
      </div>
    </section>
  );
}

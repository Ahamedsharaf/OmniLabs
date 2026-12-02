import { Artwork } from "../components/Artwork";
import { RouteAction } from "../components/RouteAction";
import { industryPages } from "../site/industry-data.mjs";

export function IndustryCards({ ids = Object.keys(industryPages) }) {
  return (
    <ul className="industry-card-grid industry-directory" role="list">
      {ids.map(id => {
        const industry = industryPages[id];
        return (
          <li key={id}>
            <RouteAction to={id} className="industry-directory-link">
              <Artwork image={industry.image} data-node-label="Industry card image" className="industry-directory-image"
                sizes="(max-width: 620px) 92vw, (max-width: 920px) 46vw, 440px" />
              <span>{industry.name}</span>
            </RouteAction>
          </li>
        );
      })}
    </ul>
  );
}

export function HomeIndustrySection() {
  return (
    <section className="industry-page industry-home" aria-labelledby="home-industries-heading">
      <div className="industry-wrap">
        <div className="industry-section-heading">
          <h2 id="home-industries-heading">Industries</h2>
          <RouteAction to="industries" className="text-link">All industries</RouteAction>
        </div>
        <IndustryCards ids={["retail", "hospitality", "realestate"]} />
      </div>
    </section>
  );
}

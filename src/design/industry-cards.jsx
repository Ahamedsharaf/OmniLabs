import { Artwork } from "../components/Artwork";
import { RouteAction } from "../components/RouteAction";
import { industryPages } from "../site/industry-data.mjs";

export function IndustryCards({ ids = Object.keys(industryPages), heading: CardHeading = "h2", prioritize = false }) {
  return (
    <ul className="industry-card-grid industry-directory" role="list">
      {ids.map((id, index) => {
        const industry = industryPages[id];
        return (
          <li key={id}>
            <RouteAction to={id} className="industry-card">
              <Artwork image={industry.image} data-node-label="Industry card image" className="industry-card-image"
                eager={prioritize && index < 3} priority="auto"
                sizes="(max-width: 620px) 92vw, (max-width: 920px) 46vw, 440px" />
              <div className="industry-card-copy">
                <CardHeading>{industry.name}</CardHeading>
                <p>{industry.title}</p>
              </div>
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
        <IndustryCards ids={["retail", "hospitality", "realestate"]} heading="h3" />
      </div>
    </section>
  );
}

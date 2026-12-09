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

      <section className="industry-editorial">
        <div className="industry-wrap industry-editorial-intro"><p>Orsen Labs / Industries</p><div><h2>{industry.title}</h2><p>We bring artificial intelligence, creative innovation, and software engineering together to help businesses improve experiences, simplify operations, and grow with confidence.</p></div></div>
        <div className="industry-wrap"><div className="industry-services-heading"><p>What we do</p><h2>How we empower your business</h2></div>
          <div className="industry-services-grid">{industry.services.map(([title,description],i)=><article key={title}><span>{String(i+1).padStart(2,"0")}</span><div><h3>{title}</h3><p>{description}</p></div></article>)}</div>
        </div>
      </section>
      <section className="industry-impact"><div className="industry-wrap industry-impact-grid"><div><p>Designed for growth</p><h2>Engineering meaningful business impact</h2></div><ul>{industry.benefits.map(item=><li key={item}>{item}</li>)}</ul></div></section>
      <section className="industry-closing"><div className="industry-wrap industry-closing-grid"><h2>{industry.closing}</h2><div><p>Bring your ambition to life with intelligent systems, thoughtful design, and software built around your business.</p><RouteAction to="contact-page">Start a conversation ↗</RouteAction></div></div></section>
    </article>
  );
}

export { IndustryPage };

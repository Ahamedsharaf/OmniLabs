// Adapted from the user's approved Wonder export. Layout and copy retained.
import { VideoPreview } from "../components/VideoPreview";
import { Artwork } from "../components/Artwork";
import { RouteAction } from "../components/RouteAction";
import { SiteNavigation } from "./navigation";
import { SelectedProjects } from "./selected-projects";
import { portfolioCollections } from "../site/portfolio-collections";
import { bluenetProject } from "../site/software-projects.mjs";
import { SoftwareBrand } from "./software-brand";

const [creativeCollection, automationCollection] = portfolioCollections;
const portfolioVideoData = [
  {
    id: "commercial",
    title: "Commercial Ads",
    description: "Brand stories, product launches, and campaign films.",
    ratio: "16:9",
    items: [
      { title: "Brand film", image: "orange-motion" },
      { title: "Product launch", image: "monochrome-motion" },
      { title: "Campaign spot", image: "creative-workspace" },
      { title: "Brand story", image: "orange-motion" },
    ],
  },
  {
    id: "ugc",
    title: "UGC Ads",
    description: "Creator-style stories for social feeds.",
    ratio: "9:16",
    items: [
      { title: "Creator story", image: "forest-portrait" },
      { title: "Product demo", image: "forest-portrait" },
      { title: "Testimonial", image: "creative-workspace" },
      { title: "Social ad", image: "monochrome-motion" },
    ],
  },
  {
    id: "motion",
    title: "Motion Design",
    description: "Brand motion, explainers, and product stories.",
    ratio: "16:9",
    items: [
      { title: "Brand motion", image: "monochrome-motion" },
      { title: "Product explainer", image: "orange-motion" },
      { title: "Logo animation", image: "orange-motion" },
      { title: "Motion system", image: "monochrome-motion" },
    ],
  },
];

function PortfolioVideoCard({ item }) {
  const portrait = item.ratio === "9:16";
  return (
    <figure className="creative-project">
      <VideoPreview data-portrait={portrait} className="creative-project-poster" item={item} />
      <figcaption>{item.title} <span>· Demo</span></figcaption>
    </figure>
  );
}

function PortfolioCategoryItem({ item }) {
  return <RouteAction to={creativeCollection.id + ":" + item.id}>{item.title}</RouteAction>;
}

function CreativePortfolio() {
  return <>
    <nav className="portfolio-text-nav" aria-label="Creative categories">
      {portfolioVideoData.map(item => <PortfolioCategoryItem key={item.id} item={item} />)}
    </nav>
    {portfolioVideoData.map(({ id, title, ratio, items }) => (
      <section id={id} key={id} className="creative-category" aria-labelledby={id + "-heading"}>
        <h2 id={id + "-heading"} tabIndex={-1}>{title}</h2>
        <div className="creative-project-grid" data-portrait={ratio === "9:16"}>
          {items.map(item => <PortfolioVideoCard key={item.title} item={{ ...item, ratio }} />)}
        </div>
      </section>
    ))}
  </>;
}

const collectionDescriptions = {
  "automation-case-studies": "AI agents and connected workflows for customer conversations and everyday business operations.",
  "software-case-studies": "Case studies on the websites and business tools we build.",
};


const automationPortfolioProjects = [
  { name: "Y5 Hut", brand: "y5", logo: "/images/partner-logos/y5-wordmark.png", to: "project-y5-hut" },
  { name: "Vengmo", brand: "vengmo", to: "project-vengmo" },
  { name: "IndiCard", brand: "indicard", logo: "/images/partner-logos/indicard-wordmark.png", to: "project-indicard" },
];

function AutomationBrandGrid() {
  return <div className="software-project-grid automation-project-grid">
    {automationPortfolioProjects.map(project => (
      <RouteAction key={project.name}
        className={`software-project-card automation-project-card automation-project-card--${project.brand}`}
        to={project.to}
        aria-label={`View the ${project.name} AI automation case study`}>
        <div className={`software-brand-mark automation-brand-mark automation-brand-mark--${project.brand}`} aria-hidden="true">
          {project.logo
            ? <img src={project.logo} alt="" width="520" height="160" loading="lazy" decoding="async" />
            : <span>{project.name}</span>}
        </div>
      </RouteAction>
    ))}
  </div>;
}

const projectCollectionPreviews = [
  { id: "creative-videos", image: "campaign-window-still", description: "Campaign films, creator ads, and motion design." },
  { id: "automation-case-studies", image: "agents-studio", description: "Intake, handoffs, and workflows connected across tools." },
  { id: "software-case-studies", image: "retro-office-restored", description: "Web applications and custom tools for day-to-day operations." },
];

function ProjectCollections() {
  return (
    <div className="industry-page project-collections">
      <SiteNavigation light />
      <div className="industry-wrap">
        <header className="industry-index-heading">
          <h1 tabIndex={-1}>Projects</h1>
          <p>Campaigns, automation, and software by Orsen Labs.</p>
        </header>
        <div className="industry-card-grid">
          {projectCollectionPreviews.map(({ id, image, description }) => {
            const collection = portfolioCollections.find(item => item.id === id);
            return (
              <RouteAction key={id} to={id} className="industry-card">
                <Artwork image={image} className="industry-card-image"
                  sizes="(max-width: 620px) calc(100vw - 44px), (max-width: 920px) 46vw, 420px" />
                <div className="industry-card-copy">
                  <h2>{collection.title}</h2>
                  <p>{description}</p>
                </div>
              </RouteAction>
            );
          })}
        </div>
      </div>
      <SelectedProjects title="Selected automation projects" />
    </div>
  );
}

function PortfolioPage({ pageKey }) {
  if (pageKey === "portfolio") return <ProjectCollections />;
  const collection = portfolioCollections.find(({ id }) => id === pageKey) ?? creativeCollection;

  return (
    <div className="portfolio-page">
      <SiteNavigation darkScroll />
      <div className={`portfolio-shell${collection.service === "software" ? " portfolio-shell--software" : collection === automationCollection ? " portfolio-shell--automation" : ""}`}>
        <h1 tabIndex={-1}>{collection.title}</h1>
          <>
            {collectionDescriptions[collection.id] && <p className="portfolio-intro">{collectionDescriptions[collection.id]}</p>}
            {collection === creativeCollection && <CreativePortfolio />}
            {collection === automationCollection && <AutomationBrandGrid />}
            {collection.service === "software" && <div className="software-project-grid">
              <RouteAction className="software-project-card software-project-card--gedgo" to="project-gedgo" aria-label="View the GedGO case study">
                <SoftwareBrand brand="gedgo" />
              </RouteAction>
              <RouteAction className="software-project-card software-project-card--aftermagic" to="project-aftermagic" aria-label="View the Aftermagic AI case study">
                <SoftwareBrand brand="aftermagic" />
              </RouteAction>
              <RouteAction className="software-project-card imaad-brand-hero" to="project-imaadpharma" aria-label="View the Imaad Pharma case study"><img className="imaad-card-logo" src="/images/partner-logos/imaad-wordmark.png" alt="" /></RouteAction>
              <RouteAction className="software-project-card software-project-card--bluenet" to={bluenetProject.id} aria-label="View the Bluenet case study">
                <SoftwareBrand brand="bluenet" />
              </RouteAction>
            </div>}
            <nav className="portfolio-text-nav portfolio-more" aria-label="Other project collections">
              {portfolioCollections.filter(item => item.id !== collection.id).map(({ id, title }) => (
                <RouteAction key={id} to={id}>{title}</RouteAction>
              ))}
            </nav>
          </>
      </div>
    </div>
  );
}

export { portfolioVideoData, PortfolioVideoCard, PortfolioCategoryItem, PortfolioPage };

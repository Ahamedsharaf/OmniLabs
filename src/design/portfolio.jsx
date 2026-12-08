// Adapted from the user's approved Wonder export. Layout and copy retained.
import { VideoPreview } from "../components/VideoPreview";
import { Artwork } from "../components/Artwork";
import { RouteAction } from "../components/RouteAction";
import { SiteNavigation } from "./navigation";
import { SelectedProjects } from "./selected-projects";
import { portfolioCollections } from "../site/portfolio-collections";
import { bluenetProject } from "../site/software-projects.mjs";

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
  "automation-case-studies": "See how Orsen Labs approaches intake, handoffs, and connected workflows.",
  "software-case-studies": "Case studies on the websites and business tools we build.",
};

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
      <div className="portfolio-shell">
        <h1 tabIndex={-1}>{collection.title}</h1>
          <>
            {collectionDescriptions[collection.id] && <p className="portfolio-intro">{collectionDescriptions[collection.id]}</p>}
            {collection === creativeCollection && <CreativePortfolio />}
            {collection === automationCollection && <SelectedProjects showHeading={false} />}
            {collection.service === "software" && <>
              <RouteAction className="portfolio-case-link" to="project-gedgo">
                <img className="portfolio-case-image" src="/images/gedgo-case-1.svg" alt="" loading="lazy" decoding="async" />
                <h2>GedGO</h2>
                <p>A customer-focused e-commerce experience for phones, electronics, and accessories.</p>
                <span>Read the case study</span>
              </RouteAction>
              <RouteAction className="portfolio-case-link" to="project-aftermagic">
                <img className="portfolio-case-image" src="/images/aftermagic-case-01.webp" alt="" loading="lazy" decoding="async" />
                <h2>Aftermagic AI</h2>
                <p>A unified workspace for AI models, creative tools and voice.</p>
                <span>Read the case study</span>
              </RouteAction>
              <RouteAction className="portfolio-case-link" to={bluenetProject.id}>
                <img className="portfolio-case-image" {...bluenetProject.image} alt="" decoding="async" />
                <h2>{bluenetProject.name}</h2>
                <p>{bluenetProject.summary}</p>
                <span>Read the case study</span>
              </RouteAction>
            </>}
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

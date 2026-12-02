// Adapted from the user's approved Wonder export. Layout and copy retained.
import { PortfolioVideoCard } from "./creative-work";
import { campaignConcept, motionConcept, verticalConcepts } from "../site/creative-concepts.mjs";
import { Artwork } from "../components/Artwork";
import { RouteAction } from "../components/RouteAction";
import { SiteNavigation } from "./navigation";
import { SelectedProjects } from "./selected-projects";
import { portfolioCollections } from "../site/portfolio-collections";
import { bluenetProject } from "../site/software-projects.mjs";

const [creativeCollection, automationCollection] = portfolioCollections;
const portfolioVideoData = [
  { id: "commercial", title: "Campaign concepts", items: [campaignConcept] },
  { id: "ugc", title: "Vertical concepts", portrait: true, items: verticalConcepts },
  { id: "motion", title: "Motion studies", items: [motionConcept] },
];

function PortfolioCategoryItem({ item }) {
  return <RouteAction to={creativeCollection.id + ":" + item.id}>{item.title}</RouteAction>;
}

function CreativePortfolio() {
  return <>
    <p className="portfolio-intro">These are studio concepts. They show framing, mood, and motion for campaign and social formats.</p>
    <nav className="portfolio-text-nav" aria-label="Creative categories">
      {portfolioVideoData.map(item => <PortfolioCategoryItem key={item.id} item={item} />)}
    </nav>
    {portfolioVideoData.map(({ id, title, portrait, items }) => (
      <section id={id} key={id} className="creative-category" aria-labelledby={id + "-heading"}>
        <h2 id={id + "-heading"} tabIndex={-1}>{title}</h2>
        <div className="creative-project-grid" data-portrait={portrait}>
          {items.map(item => <PortfolioVideoCard key={item.title} item={item} />)}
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
            {collection.service === "software" && (
              <RouteAction className="portfolio-case-link" to={bluenetProject.id}>
                <img className="portfolio-case-image" {...bluenetProject.image} alt="" decoding="async" />
                <h2>{bluenetProject.name}</h2>
                <p>{bluenetProject.summary}</p>
                <span>Read the case study</span>
              </RouteAction>
            )}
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

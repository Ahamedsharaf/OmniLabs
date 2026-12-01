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
      <VideoPreview data-portrait={portrait} className="creative-project-poster" item={item}>
        <Artwork
          className="absolute inset-0 size-full"
          image={item.image}
          sizes={portrait
            ? "(max-width: 760px) calc(50vw - 26px), 340px"
            : "(max-width: 480px) calc(100vw - 44px), (max-width: 760px) calc(50vw - 26px), 340px"}
        />
      </VideoPreview>
      <figcaption>{item.title}</figcaption>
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
  "creative-videos": "Concept posters for commercials, creator-style ads, and motion design.",
  "automation-case-studies": "See how Orsen Labs approaches intake, handoffs, and connected workflows.",
  "software-case-studies": "Case studies on the websites and business tools we build.",
};

function PortfolioPage({ pageKey }) {
  const collection = portfolioCollections.find(({ id }) => id === pageKey);

  return (
    <div className="portfolio-page">
      <SiteNavigation darkScroll />
      <div className="portfolio-shell">
        {collection && <RouteAction className="portfolio-back" to="portfolio">All projects</RouteAction>}
        <h1 tabIndex={-1}>{collection?.title ?? "Projects"}</h1>
        {collection ? (
          <>
            <p className="portfolio-intro">{collectionDescriptions[collection.id]}</p>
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
        ) : (
          <nav className="portfolio-index" aria-label="Project collections">
            {portfolioCollections.map(({ id, title }) => (
              <RouteAction key={id} id={id} to={id}>{title}</RouteAction>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
}

export { portfolioVideoData, PortfolioVideoCard, PortfolioCategoryItem, PortfolioPage };

// Adapted from the user's approved Wonder export. Layout and copy retained.
import { VideoPreview } from "../components/VideoPreview";
import { Artwork } from "../components/Artwork";
import { RouteAction } from "../components/RouteAction";
import { SiteNavigation } from "./navigation";
import { SelectedProjects } from "./selected-projects";
import { portfolioCollections } from "../site/portfolio-collections";

const [creativeCollection, ...caseStudyCollections] = portfolioCollections;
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
            ? "(max-width: 1060px) calc(50vw - 30px), 315px"
            : "(max-width: 540px) calc(100vw - 44px), (max-width: 1060px) calc(50vw - 30px), 315px"}
        />
      </VideoPreview>
      <figcaption>{item.title}</figcaption>
    </figure>
  );
}

function PortfolioCategoryItem({ item }) {
  return <RouteAction to={"portfolio:" + item.id}>{item.title}</RouteAction>;
}

function CreativePortfolio() {
  return (
    <section id={creativeCollection.id} className="creative-portfolio portfolio-shell" aria-labelledby="creative-portfolio-heading">
      <header className="creative-portfolio-header">
        <div>
          <h2 id="creative-portfolio-heading" tabIndex={-1} className="portfolio-collection-title">{creativeCollection.title}</h2>
          <p>Explore concept posters for commercials, social ads, and motion design.</p>
        </div>
        <nav className="creative-category-nav" aria-label="Creative categories">
          {portfolioVideoData.map(item => <PortfolioCategoryItem key={item.id} item={item} />)}
        </nav>
      </header>
      {portfolioVideoData.map(({ id, title, description, ratio, items }) => (
        <section id={id} key={id} className="creative-category" aria-labelledby={id + "-heading"}>
          <header className="creative-category-heading">
            <h3 id={id + "-heading"} tabIndex={-1}>{title}</h3>
            <p>{description}</p>
          </header>
          <div className="creative-project-grid" data-portrait={ratio === "9:16"}>
            {items.map(item => <PortfolioVideoCard key={item.title} item={{ ...item, ratio }} />)}
          </div>
        </section>
      ))}
    </section>
  );
}

function PortfolioCaseStudies({ collection }) {
  const { id, title, format, service } = collection;
  return <section id={id} aria-labelledby={id + "-heading"} className="portfolio-case-studies px-[60px] py-[72px] max-[1100px]:px-10 max-[1100px]:py-12 max-[700px]:px-[22px]">
    <div className="portfolio-case-study-intro max-w-[1320px] mx-auto">
      <div>
        <span className="portfolio-collection-format">{format}</span>
        <h2 id={id + "-heading"} tabIndex={-1} className="portfolio-collection-title">{title}</h2>
      </div>
      <div className="portfolio-case-study-status">
        <p>Case studies will appear here when published.</p>
        <RouteAction to={service} className="text-link" aria-label={"Explore " + title}>
          Explore the service <span aria-hidden="true">↗</span>
        </RouteAction>
      </div>
    </div>
  </section>;
}

function PortfolioPage() {
  return <div data-node-label="Portfolio Desktop" className="portfolio-page">
    <SiteNavigation light />
    <header className="portfolio-shell portfolio-page-header">
      <div className="portfolio-lead">
        <h1 tabIndex={-1}>Projects</h1>
        <p>Explore creative concepts and selected work in AI automation and business software.</p>
      </div>
      <nav className="portfolio-collections" aria-label="Portfolio collections">
        {portfolioCollections.map(({ id, title }) => (
          <RouteAction key={id} to={"portfolio:" + id} className="portfolio-collection-link">{title}</RouteAction>
        ))}
      </nav>
    </header>
    <CreativePortfolio />
{caseStudyCollections.map(collection => collection.service === "agents"
  ? <SelectedProjects key={collection.id} id={collection.id} />
  : <PortfolioCaseStudies key={collection.id} collection={collection} />)}
<div data-node-label="Portfolio Workflow Link" className="block w-full pt-3 pb-[72px] [background-color:var(--nura-white)] [color:var(--nura-ink)] [font-family:var(--omni-interface-font)] px-[60px] max-[1100px]:px-10 max-[700px]:px-[22px] max-[1100px]:pb-12" data-artboard-style="ref-139">
  <div data-node-label="Portfolio Workflow Content" className="flex justify-between items-center pt-10 pb-0 border-t [border-top-color:var(--omni-line)] [border-bottom-color:var(--omni-line)] [border-left-color:var(--omni-line)] [border-right-color:var(--omni-line)] px-0 gap-8 max-[1100px]:flex-col max-[1100px]:items-start max-[1100px]:gap-6 max-[1100px]:pt-8" data-artboard-style="ref-140">
    <span data-node-label="Portfolio Workflow Heading" className="w-fit [color:var(--nura-ink)] [font-family:var(--omni-interface-font)] text-[44px] font-light not-italic leading-[1.1] tracking-[-1.8px] text-left [direction:ltr] break-normal [overflow-wrap:normal] block whitespace-normal max-[1100px]:text-[36px] max-[700px]:text-[32px] max-[700px]:tracking-[-1.3px]" data-artboard-style="ref-141">From idea to delivery.</span>
    <RouteAction data-node-label="Portfolio Workflow Action" className="inline-flex min-h-12 items-center [border-top-color:var(--nura-ink)] border-b [border-bottom-color:var(--nura-ink)] [border-left-color:var(--nura-ink)] [border-right-color:var(--nura-ink)] gap-3 cursor-pointer hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4" to="workflow" data-artboard-style="ref-142">
      <span data-node-label="Workflow Action Label" className="w-fit [color:var(--nura-ink)] [font-family:var(--omni-interface-font)] text-base font-normal not-italic leading-normal tracking-[0px] text-left [direction:ltr] break-normal [overflow-wrap:normal] block whitespace-normal" data-artboard-style="ref-143">Explore our workflow</span>
      <div data-node-label="SVG" className="size-[19px] block aspect-[1]" data-wonder-svg-host="true">
        <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%"><line x1="7" y1="17" x2="17" y2="7" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2px"></line><polyline points="7 7 17 7 17 17" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2px"></polyline></svg>
      </div>
    </RouteAction>
  </div>
</div></div>;
}
export { portfolioVideoData, PortfolioVideoCard, PortfolioCategoryItem, PortfolioPage };

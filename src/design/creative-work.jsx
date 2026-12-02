import { VideoPreview } from "../components/VideoPreview";
import { RouteAction } from "../components/RouteAction";
import { campaignConcept, motionConcept } from "../site/creative-concepts.mjs";

export function PortfolioVideoCard({ item }) {
  return (
    <figure className="creative-project">
      <VideoPreview data-portrait={item.ratio === "9:16"} className="creative-project-poster" item={item} />
      <figcaption>
        <strong>{item.title}</strong>
        <p>{item.description}</p>
      </figcaption>
    </figure>
  );
}

export function CreativeWorkPreview() {
  return (
    <section className="creative-work-preview" aria-labelledby="creative-work-title">
      <div className="home-card-container">
        <div className="creative-work-heading">
          <div>
            <h2 id="creative-work-title">Creative concept films</h2>
            <p>Studio samples for campaign and motion work.</p>
          </div>
          <RouteAction className="text-link" to="creative-videos">All creative work</RouteAction>
        </div>
        <div className="creative-project-grid">
          <PortfolioVideoCard item={campaignConcept} />
          <PortfolioVideoCard item={motionConcept} />
        </div>
      </div>
    </section>
  );
}

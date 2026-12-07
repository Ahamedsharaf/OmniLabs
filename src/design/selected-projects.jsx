import { Artwork } from "../components/Artwork";
import { RouteAction } from "../components/RouteAction";
import { automationProjects } from "../site/automation-projects.mjs";

function PartnerWordmark({ theme }) {
  return (
    <img
      className={`partner-wordmark partner-wordmark--${theme}`}
      src={`/images/partner-logos/${theme}-wordmark.png`}
      width="520"
      height="160"
      alt=""
      loading="lazy"
      decoding="async"
    />
  );
}

export function ProjectArtwork({ project }) {
  return (
    <div className="project-artwork" data-project-theme={project.theme} aria-hidden="true">
      <img className="project-backdrop" src={`/images/project-partners/${project.theme}.webp`} alt="" loading="lazy" decoding="async" />
      <div className="project-lockup">
        <PartnerWordmark theme={project.theme} />
      </div>
    </div>
  );
}

const creativeWork = [
  { title: "Commercial ads", detail: "Campaign films", image: "orange-motion", to: "creative-videos:commercial" },
  { title: "UGC ads", detail: "Creator-style stories", image: "forest-portrait", to: "creative-videos:ugc" },
  { title: "Motion design", detail: "Brand and product motion", image: "monochrome-motion", to: "creative-videos:motion" },
];

const softwareWork = [
  { title: "BlueNet", detail: "Seafood marketplace", src: "/images/bluenet-coastal-fishing.webp", to: "project-bluenet" },
  { title: "Software projects", detail: "Explore our work", src: "/images/bluenet-marketplace-preview.webp", to: "software-case-studies" },
  { title: "Business software", detail: "Explore our solutions", image: "retro-office-restored", to: "software" },
];

function WorkCard({ item, project }) {
  const title = project ? project.partner : item.title;
  const detail = project ? project.headline : item.detail;
  const to = project ? project.id : item.to;

  return (
    <li>
      <RouteAction to={to} className="selected-work-card">
        {project ? <ProjectArtwork project={project} /> : item.image ? (
          <Artwork image={item.image} className="selected-work-image" sizes="120px" />
        ) : (
          <div className="selected-work-image" aria-hidden="true"><img src={item.src} alt="" loading="lazy" decoding="async" /></div>
        )}
        <span className="selected-work-card-copy">
          <span className="selected-work-card-title">{title}</span>
          <span className="selected-work-card-detail">{detail}</span>
        </span>
        <span className="selected-work-card-arrow" aria-hidden="true">↗</span>
      </RouteAction>
    </li>
  );
}

function HomeSelectedWork({ id, title }) {
  return (
    <section id={id} className="home-card-section selected-work" aria-labelledby={`${id}-heading`}>
      <div className="home-card-container">
        <h2 id={`${id}-heading`} tabIndex={-1}>{title}</h2>
        <div className="selected-work-columns">
          <div className="selected-work-column">
            <h3>AI Ads</h3>
            <ul>{creativeWork.map(item => <WorkCard key={item.to} item={item} />)}</ul>
          </div>
          <div className="selected-work-column">
            <h3>Automation</h3>
            <ul>{automationProjects.slice(0, 3).map(project => <WorkCard key={project.id} project={project} />)}</ul>
          </div>
          <div className="selected-work-column">
            <h3>Software</h3>
            <ul>{softwareWork.map(item => <WorkCard key={item.to} item={item} />)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SelectedProjects({ id = "projects", title = "Automation Projects", showHeading = true, showOtherServices = false }) {
  if (showOtherServices) return <HomeSelectedWork id={id} title={title} />;

  return (
    <section id={id} className="home-card-section" aria-labelledby={showHeading ? id + "-heading" : undefined} aria-label={showHeading ? undefined : title}>
      <div className="home-card-container">
        {showHeading && <h2 id={id + "-heading"} tabIndex={-1}>{title}</h2>}
        <div className="home-card-grid">
          {automationProjects.map(project => (
            <RouteAction key={project.id} to={project.id} className="home-editorial-card" aria-label={`${project.partner} — ${project.headline}`}>
              <ProjectArtwork project={project} />
              <div className="home-card-copy" data-node-label="Project card copy">
                <h3 className="home-card-title">{project.headline}</h3>
              </div>
            </RouteAction>
          ))}
        </div>
      </div>
    </section>
  );
}

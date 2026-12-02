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

export function SelectedProjects({ id = "projects", title = "Automation Projects", showHeading = true }) {
  return (
    <section id={id} className="home-card-section" aria-labelledby={showHeading ? id + "-heading" : undefined} aria-label={showHeading ? undefined : title}>
      <div className="home-card-container">
        {showHeading && <h2 id={id + "-heading"} tabIndex={-1}>{title}</h2>}
        <div className="home-card-grid">
          {automationProjects.map(project => (
            <RouteAction key={project.id} to={project.id} className="home-editorial-card">
              <ProjectArtwork project={project} />
              <div className="home-card-copy" data-node-label="Project card copy">
                <span className="home-card-type">{project.partner}</span>
                <h3 className="home-card-title">{project.headline}</h3>
              </div>
            </RouteAction>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Artwork } from "../components/Artwork";
import { RouteAction } from "../components/RouteAction";
import { automationProjects } from "../site/automation-projects.mjs";
import { campaignConcept } from "../site/creative-concepts.mjs";
import { bluenetProject } from "../site/software-projects.mjs";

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

export function SelectedWork() {
  const [project] = automationProjects;

  return (
    <section id="projects" className="home-card-section" aria-labelledby="projects-heading">
      <div className="home-card-container">
        <h2 id="projects-heading" tabIndex={-1}>Selected work</h2>
        <div className="home-card-grid selected-work-grid">
          <RouteAction to="creative-videos:commercial" className="home-editorial-card">
            <Artwork image={campaignConcept.image} className="project-artwork" sizes="(max-width: 620px) 90vw, 33vw" />
            <div className="home-card-copy">
              <span className="home-card-type">AI Creative &amp; Marketing · Studio concept</span>
              <h3 className="home-card-title">{campaignConcept.title}</h3>
            </div>
          </RouteAction>
          <RouteAction to={project.id} className="home-editorial-card">
            <ProjectArtwork project={project} />
            <div className="home-card-copy">
              <span className="home-card-type">AI Agents &amp; Automation · {project.partner}</span>
              <h3 className="home-card-title">{project.headline}</h3>
            </div>
          </RouteAction>
          <RouteAction to={bluenetProject.id} className="home-editorial-card">
            <div className="project-artwork selected-work-software">
              <img {...bluenetProject.image} alt="" loading="lazy" decoding="async" />
            </div>
            <div className="home-card-copy">
              <span className="home-card-type">Applications &amp; Business Software · Bluenet</span>
              <h3 className="home-card-title">{bluenetProject.headline}</h3>
            </div>
          </RouteAction>
        </div>
      </div>
    </section>
  );
}

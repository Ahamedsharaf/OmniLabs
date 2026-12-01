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
        <img className="project-brand-master" src="/images/orsen-logo-white-640-v1.webp" alt="" width="640" height="111" loading="lazy" decoding="async" />
        <span className="project-lockup-divider">×</span>
        <PartnerWordmark theme={project.theme} />
      </div>
    </div>
  );
}

export function SelectedProjects({ id = "projects", title = "Automation case studies" }) {
  return (
    <section id={id} className="home-card-section" aria-labelledby={id + "-heading"}>
      <div className="home-card-container">
        <h2 id={id + "-heading"} tabIndex={-1}>{title}</h2>
        <div className="home-card-grid">
          {automationProjects.map(project => (
            <RouteAction key={project.id} to={project.id} className="home-editorial-card" aria-label={"Read the Orsen Labs and " + project.partner + " project story"}>
              <ProjectArtwork project={project} />
            </RouteAction>
          ))}
        </div>
      </div>
    </section>
  );
}

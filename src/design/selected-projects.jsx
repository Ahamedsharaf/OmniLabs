import { RouteAction } from "../components/RouteAction";
import { automationProjects } from "../site/automation-projects.mjs";

export function ProjectArtwork({ project }) {
  return (
    <div className="project-artwork" data-project-theme={project.theme} aria-hidden="true">
      <div className="project-lockup">
        <img src="/images/orsen-logo-white-640-v1.webp" alt="" width="640" height="111" loading="lazy" decoding="async" />
        <span className="project-lockup-divider">×</span>
        <span className="project-partner">
          {project.theme === "y5" ? <><strong>Y5</strong><span>HUT</span></> : project.partner}
        </span>
      </div>
    </div>
  );
}

export function SelectedProjects({ id = "projects", title = "Selected projects" }) {
  return (
    <section id={id} className="home-card-section" aria-labelledby={id + "-heading"}>
      <div className="home-card-container">
        <h2 id={id + "-heading"} tabIndex={-1}>{title}</h2>
        <div className="home-card-grid">
          {automationProjects.map(project => (
            <RouteAction key={project.id} to={project.id} className="home-editorial-card">
              <ProjectArtwork project={project} />
              <span className="home-card-title">Orsen Labs × {project.partner}</span>
              <span className="home-card-type">Automation project</span>
            </RouteAction>
          ))}
        </div>
      </div>
    </section>
  );
}

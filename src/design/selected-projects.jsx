import { RouteAction } from "../components/RouteAction";
import { automationProjects } from "../site/automation-projects.mjs";

export function ProjectArtwork({ project }) {
  return (
    <div className="project-artwork" data-project-theme={project.theme} aria-hidden="true">
      <div className="project-lockup">
        <img src="/images/orsen-logo-white-640-v1.webp" alt="" width="640" height="111" loading="lazy" decoding="async" />
        <span className="project-lockup-divider">×</span>
        <span className={"partner-logo partner-logo--" + project.theme}>
          {project.theme === "y5" && <>
            <svg className="partner-mark" viewBox="0 0 32 32" fill="none"><path d="M4 14.5 16 5l12 9.5M8 13v14h16V13M13 27v-8h6v8" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"/></svg>
            <span className="partner-y5-word"><strong>Y5</strong><span>HUT</span></span>
          </>}
          {project.theme === "smartx" && <>
            <svg className="partner-mark" viewBox="0 0 32 32" fill="none"><path d="M5 16 12.5 8.5 16 12l3.5-3.5L27 16l-7.5 7.5L16 20l-3.5 3.5L5 16Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/><path d="m12.5 12.5 7 7m0-7-7 7" stroke="currentColor" strokeWidth="1.5"/></svg>
            <span className="partner-smart-word">smart<span>X</span></span>
          </>}
          {project.theme === "indicard" && <>
            <svg className="partner-mark" viewBox="0 0 32 32" fill="none"><rect x="3.5" y="7" width="25" height="18" rx="4" stroke="currentColor" strokeWidth="2"/><path d="M4 13h24M9 19h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
            <span className="partner-indi-word">indi<span>card</span></span>
          </>}
          {project.theme === "imaad" && <>
            <svg className="partner-mark" viewBox="0 0 32 32" fill="none"><path d="M16 3v26M3 16h26M7 7l18 18M25 7 7 25" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/><circle cx="16" cy="16" r="5" fill="currentColor"/></svg>
            <span className="partner-imaad-word"><strong>imaad</strong><small>PHARMA</small></span>
          </>}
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
            <RouteAction key={project.id} to={project.id} className="home-editorial-card" aria-label={"Read the Orsen Labs and " + project.partner + " project story"}>
              <ProjectArtwork project={project} />
            </RouteAction>
          ))}
        </div>
      </div>
    </section>
  );
}

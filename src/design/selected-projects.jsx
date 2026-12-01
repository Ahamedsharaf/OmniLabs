import { RouteAction } from "../components/RouteAction";
import { automationProjects } from "../site/automation-projects.mjs";

function PartnerWordmark({ theme }) {
  if (theme === "y5") {
    return (
      <svg className="partner-wordmark partner-wordmark--y5" viewBox="0 0 205 72" focusable="false" aria-hidden="true">
        <text x="1" y="57" className="wordmark-y5-main">Y5</text>
        <text x="99" y="49" className="wordmark-y5-name">HUT</text>
      </svg>
    );
  }
  if (theme === "smartx") {
    return (
      <svg className="partner-wordmark partner-wordmark--smartx" viewBox="0 0 195 62" focusable="false" aria-hidden="true">
        <text x="0" y="46" className="wordmark-smart">Smart</text>
        <path className="wordmark-smart-x" d="m132 16 31 31m0-31-31 31" />
      </svg>
    );
  }
  if (theme === "indicard") {
    return (
      <svg className="partner-wordmark partner-wordmark--indicard" viewBox="0 0 230 70" focusable="false" aria-hidden="true">
        <text x="1" y="53" className="wordmark-indi-first">Indi</text>
        <text x="78" y="53" className="wordmark-indi-second">Card</text>
      </svg>
    );
  }
  if (theme === "imaad") {
    return (
      <svg className="partner-wordmark partner-wordmark--imaad" viewBox="0 0 220 74" focusable="false" aria-hidden="true">
        <text x="1" y="44" className="wordmark-imaad-main">imaad</text>
        <path className="wordmark-imaad-rule" d="M3 55h132" />
        <text x="4" y="70" className="wordmark-imaad-sub">PHARMA</text>
      </svg>
    );
  }
  return null;
}

export function ProjectArtwork({ project }) {
  return (
    <div className="project-artwork" data-project-theme={project.theme} aria-hidden="true">
      <div className="project-lockup">
        <img src="/images/orsen-logo-white-640-v1.webp" alt="" width="640" height="111" loading="lazy" decoding="async" />
        <span className="project-lockup-divider">×</span>
        <PartnerWordmark theme={project.theme} />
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

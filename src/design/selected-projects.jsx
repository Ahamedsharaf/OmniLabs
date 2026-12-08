import { useEffect, useRef, useState } from "react";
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
  { title: "AI commercials", detail: "Concept films and campaigns", to: "creative-videos:commercial" },
  { title: "Creator-style ads", detail: "Concepts for social feeds", to: "creative-videos:ugc" },
  { title: "Motion design", detail: "Brand and product motion", to: "creative-videos:motion" },
];

const softwareWork = [
  { title: "GedGO", detail: "E-commerce platform", to: "software-case-studies" },
  { title: "imaad Pharma", detail: "POS system", to: "software-case-studies" },
  { title: "Aftermagic", detail: "AI application", to: "software-case-studies" },
];

const homeAutomationWork = [
  { title: "Y5 Hut", detail: "Automated customer calls", to: "project-y5-hut" },
  { title: "Vengmo", detail: "Connecting machines in one CRM", to: "automation-case-studies" },
  { title: "IndiCard", detail: "Automated marketing", to: "project-indicard" },
];

function WorkCard({ item, project }) {
  const title = project ? project.partner : item.title;
  const detail = project ? project.headline : item.detail;
  const to = project ? project.id : item.to;

  return (
    <li>
      <RouteAction to={to} className="selected-work-card">
        <span className="selected-work-card-copy">
          <span className="selected-work-card-title">{title}</span>
          <span className="selected-work-card-detail">{detail}</span>
        </span>
        <span className="selected-work-card-arrow" aria-hidden="true">↗</span>
      </RouteAction>
    </li>
  );
}

const activeMarkers = [
  [1, 6],
  [0, 4],
  [2, 8],
  [1, 5],
  [3, 7],
  [0, 6],
  [1, 5],
  [2, 7],
  [0, 4],
];

function HomeSelectedWork({ id, title }) {
  const sectionRef = useRef(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    if (!sectionRef.current || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setHasEntered(true);
      observer.disconnect();
    }, { rootMargin: "0px 0px -40px 0px" });
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id={id} className="home-card-section selected-work" aria-labelledby={`${id}-heading`}>
      <div className="selected-work-scene" aria-hidden="true" data-entered={hasEntered}>
        <div className="selected-work-atmosphere" />
        <div className="selected-work-lattice">
          {activeMarkers.map((active, row) => (
            <div className="selected-work-marker-row" key={row}>
              {Array.from({ length: row % 2 ? 8 : 9 }, (_, column) => {
                const lit = active.includes(column);
                const delay = ((row * 3 + column * 2) % 11) * 260;
                return <span key={column} className={lit ? "selected-work-marker is-lit" : "selected-work-marker"}
                  style={lit ? { "--marker-delay": `${delay}ms` } : undefined} />;
              })}
            </div>
          ))}
        </div>
      </div>
      <div className="home-card-container">
        <h2 id={`${id}-heading`} tabIndex={-1}>{title}</h2>
        <div className="selected-work-columns">
          <div className="selected-work-column">
            <h3>AI Ads &amp; Creative</h3>
            <ul>{creativeWork.map(item => <WorkCard key={item.to} item={item} />)}</ul>
          </div>
          <div className="selected-work-column">
            <h3>AI &amp; Automation</h3>
            <ul>{homeAutomationWork.map(item => <WorkCard key={item.title} item={item} />)}</ul>
          </div>
          <div className="selected-work-column">
            <h3>Apps &amp; Software</h3>
            <ul>{softwareWork.map(item => <WorkCard key={item.title} item={item} />)}</ul>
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

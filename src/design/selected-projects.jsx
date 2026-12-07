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
  { title: "BlueNet", detail: "Seafood marketplace", to: "project-bluenet" },
  { title: "Software projects", detail: "Explore our work", to: "software-case-studies" },
  { title: "Business software", detail: "Explore our solutions", to: "software" },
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
  [1, 4, 8],
  [0, 3, 7],
  [2, 5, 9],
  [0, 4, 8],
  [1, 3, 7],
];

function HomeSelectedWork({ id, title }) {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!sectionRef.current) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id={id} className="home-card-section selected-work" aria-labelledby={`${id}-heading`}>
      <div className="selected-work-scene" aria-hidden="true" data-moving={inView && !paused}>
        <div className="selected-work-lattice">
          {activeMarkers.map((active, row) => (
            <div className="selected-work-marker-row" key={row}>
              {Array.from({ length: row % 2 ? 10 : 11 }, (_, column) => (
                <span key={column} className={active.includes(column) ? "selected-work-marker is-lit" : "selected-work-marker"}
                  style={{ "--marker-delay": `${-((row * 11 + column * 7) % 23) * .6}s` }} />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="home-card-container">
        <div className="selected-work-heading">
          <h2 id={`${id}-heading`} tabIndex={-1}>{title}</h2>
          <button type="button" className="selected-work-motion" onClick={() => setPaused(value => !value)}>
            {paused ? "Play motion" : "Pause motion"}
          </button>
        </div>
        <div className="selected-work-columns">
          <div className="selected-work-column">
            <h3>AI Ads &amp; Creative</h3>
            <ul>{creativeWork.map(item => <WorkCard key={item.to} item={item} />)}</ul>
          </div>
          <div className="selected-work-column">
            <h3>AI &amp; Automation</h3>
            <ul>{automationProjects.slice(0, 3).map(project => <WorkCard key={project.id} project={project} />)}</ul>
          </div>
          <div className="selected-work-column">
            <h3>Apps &amp; Software</h3>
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

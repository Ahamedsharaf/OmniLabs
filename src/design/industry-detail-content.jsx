import { RouteAction } from "../components/RouteAction";
import "./industry-detail-content.css";

export function IndustryDetailContent({ industry, details }) {
  return <>
    <section className="industry-story" aria-labelledby="industry-story-title">
      <div className="industry-wrap">
        <div className="industry-story-header">
          <div className="industry-section-label"><span aria-hidden="true" />A clearer way forward</div>
          <span className="industry-story-category">{industry.name}</span>
        </div>
        <div className="industry-story-grid">
          <h2 className="industry-story-title" id="industry-story-title">{industry.title}</h2>
          <div className="industry-story-copy">{details.intro.map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
        </div>
      </div>
    </section>

    <section className="industry-capabilities" aria-labelledby="industry-capabilities-title">
      <div className="industry-wrap">
        <div className="industry-capabilities-heading">
          <div><div className="industry-section-label"><span aria-hidden="true" />Our expertise</div><h2 id="industry-capabilities-title">How we empower your business</h2></div>
          <p>Creative thinking, intelligent systems, and software designed around your business.</p>
        </div>
        <div className="industry-capability-list">
          {details.services.map(([title, description, applications], index) => (
            <article className="industry-capability" key={title}>
              <div className="industry-capability-top"><span className="industry-capability-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><span className="industry-capability-rule" aria-hidden="true" /></div>
              <h3>{title}</h3>
              <div className="industry-capability-description"><p>{description}</p></div>
              <p className="industry-capability-applications">{applications}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="industry-journey" aria-labelledby="industry-journey-title">
      <div className="industry-wrap">
        <div className="industry-journey-heading">
          <div className="industry-section-label"><span aria-hidden="true" />{details.journey.label}</div>
          <div><h2 id="industry-journey-title">{details.journey.title}</h2><p>{details.journey.intro}</p></div>
        </div>
        <ol className="industry-journey-steps">
          {details.journey.steps.map(([title, description], index) => (
            <li key={title}><span className="industry-journey-number" aria-hidden="true">0{index + 1}</span><h3>{title}</h3><p>{description}</p></li>
          ))}
        </ol>
      </div>
    </section>

    <section className="industry-outcomes" aria-labelledby="industry-outcomes-title">
      <div className="industry-wrap industry-outcomes-grid">
        <div><div className="industry-section-label"><span aria-hidden="true" />Designed for growth</div><h2 id="industry-outcomes-title">{details.impactTitle}</h2><p>{details.impactIntro}</p></div>
        <ul>{details.benefits.map(benefit => <li key={benefit}><span aria-hidden="true">↗</span>{benefit}</li>)}</ul>
      </div>
    </section>

    <section className="industry-invitation" aria-labelledby="industry-invitation-title">
      <div className="industry-wrap industry-invitation-grid">
        <div><div className="industry-section-label"><span aria-hidden="true" />{details.closingLabel}</div><h2 id="industry-invitation-title">{industry.closing}</h2></div>
        <div><p>{details.closingBody}</p><RouteAction to="contact-page" className="industry-invitation-link">Talk about your project <span aria-hidden="true">↗</span></RouteAction></div>
      </div>
    </section>
  </>;
}

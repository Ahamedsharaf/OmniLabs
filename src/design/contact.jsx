import { Artwork } from "../components/Artwork";
import { ContactForm } from "../components/ContactForm";
import { RouteAction } from "../components/RouteAction";
import { siteConfig } from "../site/config";
import { useSite } from "../site/runtime";
import { SiteNavigation } from "./navigation";

function ContactActions({ mobile = false }) {
  return (
    <div className={`contact-choice ${mobile ? "contact-choice-mobile" : "contact-choice-desktop"}`}>
      <RouteAction to="offer:inquiry" className={`pill ${mobile ? "pill-light" : "pill-dark"}`}>Send a project inquiry</RouteAction>
      {siteConfig.calUrl && <a className="contact-booking-link" href={siteConfig.calUrl}>Book a 30-minute project call</a>}
    </div>
  );
}

function ContactPage() {
  const { search } = useSite();
  const service = new URLSearchParams(search).get("service") || "";
  return (
    <div className="contact-page">
      <SiteNavigation light />
      <div className="contact-layout">
        <div className="contact-image-panel">
          <Artwork image="studio-conversation" className="contact-image" sizes="(max-width: 800px) 100vw, 50vw" eager />
          <div className="contact-image-shade" />
          <div className="contact-image-copy">
            <h1 tabIndex={-1}>Let’s make something work.</h1>
            <p>Creative ideas, intelligent automation, and software built around your business.</p>
            <ContactActions mobile />
          </div>
        </div>
        <div className="contact-form-panel">
          <div className="contact-form-inner">
            {siteConfig.calUrl && (
              <section className="contact-booking" aria-labelledby="contact-booking-heading">
                <h2 id="contact-booking-heading">Let’s talk about your project</h2>
                <ul className="discovery-prompts">
                  <li><strong>Creative</strong><span>Bring a product or campaign.</span></li>
                  <li><strong>Automation</strong><span>Bring a task your team repeats.</span></li>
                  <li><strong>Software</strong><span>Bring a process you want in an app.</span></li>
                </ul>
                <ContactActions />
              </section>
            )}
            <h2 id="inquiry" tabIndex={-1}>Send a project inquiry</h2>
            <p className="contact-next-step">Tell us what you need. We’ll follow up by email about your project.</p>
            <ContactForm embedded screen={service} />
            <p className="contact-privacy">The Orsen Labs team uses your details to review and reply to your inquiry. See our <RouteAction to="privacy">Privacy Policy</RouteAction>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
export { ContactPage };

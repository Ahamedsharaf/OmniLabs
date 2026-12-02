import { Artwork } from "../components/Artwork";
import { ContactForm } from "../components/ContactForm";
import { RouteAction } from "../components/RouteAction";
import { siteConfig } from "../site/config";
import { SiteNavigation } from "./navigation";

function ContactPage() {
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
          </div>
        </div>
        <div id="inquiry" className="contact-form-panel">
          <div className="contact-form-inner">
            {siteConfig.calUrl && (
              <section className="contact-booking" aria-labelledby="contact-booking-heading">
                <h2 id="contact-booking-heading">Let’s talk about your project</h2>
                <ul className="discovery-prompts">
                  <li><strong>Creative</strong><span>Bring a product or campaign.</span></li>
                  <li><strong>Automation</strong><span>Bring a task your team repeats.</span></li>
                  <li><strong>Software</strong><span>Bring a process you want in an app.</span></li>
                </ul>
                <a className="pill pill-dark" href={siteConfig.calUrl}>Choose a time on Cal.com</a>
              </section>
            )}
            <h2>Send a project inquiry</h2>
            <ContactForm embedded />
            <p className="contact-privacy">The Orsen Labs team uses your details to review and reply to your inquiry. See our <RouteAction to="privacy">Privacy Policy</RouteAction>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
export { ContactPage };

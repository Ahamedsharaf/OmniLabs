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
                <h2 id="contact-booking-heading">Book an automation call</h2>
                <p>Bring one task your team repeats. We’ll discuss which steps can be automated and what your team should review.</p>
                <a className="pill pill-dark" href={siteConfig.calUrl}>Choose a time on Cal.com</a>
              </section>
            )}
            <h2>Send a project inquiry</h2>
            <ContactForm embedded />
            <p className="contact-privacy">For information about your details, see our <RouteAction to="privacy">Privacy Policy</RouteAction>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
export { ContactPage };

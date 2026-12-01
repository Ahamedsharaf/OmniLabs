import { Artwork } from "../components/Artwork";
import { ContactForm } from "../components/ContactForm";
import { RouteAction } from "../components/RouteAction";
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
            <h2>Start a conversation</h2>
            <p>Tell us a little about your project.</p>
            <ContactForm embedded />
            <p className="contact-privacy">For information about your details, see our <RouteAction to="privacy">Privacy Policy</RouteAction>.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
export { ContactPage };

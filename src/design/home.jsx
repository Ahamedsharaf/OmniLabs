// Adapted from the user's approved Wonder export. Layout and copy retained.
import { Artwork } from "../components/Artwork";
import { RouteAction } from "../components/RouteAction";
import { SiteNavigation } from "./navigation";
import { homeHero } from "../site/home-hero.mjs";
import { SelectedProjects } from "./selected-projects";

function Homepage() {
  return <div className="homepage" style={{ "--omni-paper": "#ffffff" }}>
  <section data-node-label="Cinematic Hero" aria-labelledby="home-heading" className="home-hero">
    <div data-node-label="Homepage Feature Frame" className="home-hero-frame">
      <header data-node-label="Enterprise Masthead" className="home-hero-header">
        <SiteNavigation />
      </header>
      <Artwork data-node-label="Window-side Hero Photograph" className="absolute inset-0 size-full"
        {...homeHero}
        eager />
      <div data-node-label="Hero Contrast Scrim" className="home-hero-shade" aria-hidden="true" />
      <div data-node-label="Hero Message" className="grid relative w-full max-w-[1320px] items-end grid-cols-[1.5fr_0.8fr] z-[10] mx-auto my-0 gap-[38px] max-[960px]:flex max-[960px]:flex-col max-[960px]:items-start max-[960px]:gap-6" data-artboard-style="ref-2">
        <h1 id="home-heading" data-node-label="Hero Headline" className="home-hero-headline" tabIndex={-1} aria-label="AI marketing, agents, and software that grow your business.">
          <span className="hero-line" data-node-label="Hero First Line"><span>AI marketing, agents,</span></span>
          <span className="hero-line" data-node-label="Hero Second Line"><span>and software that grow your business.</span></span>
        </h1>
        <div data-node-label="Hero Supporting Content" className="flex min-w-0 max-w-[380px] flex-col justify-self-end gap-5" data-artboard-style="ref-6">
          <span data-node-label="Hero Supporting Copy" className="[color:var(--nura-white)] [font-family:var(--omni-interface-font)] text-lg font-normal not-italic [-webkit-font-smoothing:antialiased] leading-[1.51] tracking-[0px] text-left [direction:ltr] break-normal [overflow-wrap:normal] block whitespace-normal max-[639px]:text-base" data-artboard-style="ref-7">We produce AI campaigns, build agents for everyday work, and develop software around your operations.</span>
          <div data-node-label="Hero Actions" className="flex flex-wrap items-center gap-2" data-artboard-style="ref-8">
            <RouteAction data-node-label="Explore Solutions Button" className="inline-flex w-fit min-h-[46px] shrink-0 justify-center items-center [background-color:var(--nura-white)] border-t border-b border-l border-r [color:var(--nura-ink)] text-[13px] font-medium leading-none rounded-full px-[17px] py-0 gap-2 border-transparent cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--omni-spruce)]" to="solutions" data-artboard-style="ref-9">
              <span data-node-label="Action Label" className="w-fit [color:var(--nura-ink)] [font-family:var(--omni-interface-font)] text-[13px] font-medium not-italic [-webkit-font-smoothing:antialiased] leading-none tracking-[0px] text-left [direction:ltr] break-normal [overflow-wrap:normal] block whitespace-nowrap" data-artboard-style="ref-10">Explore our solutions</span>
              <div data-node-label="Action Arrow Icon" className="size-[15px] block aspect-[1] shrink-0" data-wonder-svg-host="true">
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%"><line x1="12" y1="5" x2="12" y2="19" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2px"></line><polyline points="19 12 12 19 5 12" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2px"></polyline></svg>
              </div>
            </RouteAction><RouteAction data-node-label="Hero Contact Button" className="inline-flex w-fit min-h-[46px] shrink-0 justify-center items-center border-t [border-top-color:var(--omni-light-copy)] border-b [border-bottom-color:var(--omni-light-copy)] border-l [border-left-color:var(--omni-light-copy)] border-r [border-right-color:var(--omni-light-copy)] [color:var(--nura-white)] text-[13px] font-medium leading-none rounded-full px-[17px] py-0 gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--omni-spruce)]" to="contact-page" data-artboard-style="ref-11">
              <span data-node-label="Action Label" className="w-fit [color:var(--nura-white)] [font-family:var(--omni-interface-font)] text-[13px] font-medium not-italic [-webkit-font-smoothing:antialiased] leading-none tracking-[0px] text-left [direction:ltr] break-normal [overflow-wrap:normal] block whitespace-nowrap" data-artboard-style="ref-12">Let’s talk</span>
            </RouteAction>
          </div>
        </div>
      </div>


    </div>
  </section>
  <div data-node-label="Orsen Labs Introduction" className="home-intro" data-artboard-style="ref-13">
    <div data-node-label="Brand Statement Layout" className="flex w-full max-w-[1320px] flex-col items-center pt-0 pb-7 [border-top-color:var(--omni-line)] border-b [border-bottom-color:var(--omni-line)] [border-left-color:var(--omni-line)] [border-right-color:var(--omni-line)] px-0 mx-auto my-0" data-artboard-style="ref-14">
      <span data-node-label="Orsen Labs Brand Statement" className="w-fit [color:var(--nura-ink)] [font-family:var(--omni-interface-font)] text-3xl font-normal not-italic [-webkit-font-smoothing:antialiased] leading-tight tracking-[-1.38px] text-center [direction:ltr] break-normal [overflow-wrap:normal] block whitespace-normal" data-artboard-style="ref-15">Campaigns that connect. Systems that follow through.</span>
    </div>
  </div>
  <div data-node-label="Business Challenge Gallery" className="home-challenges" id="services">
    <div data-node-label="Challenge Gallery Content" className="flex w-full max-w-[1320px] flex-col mx-auto my-0 gap-[25px]" data-artboard-style="ref-16">
      <div data-node-label="Challenge Gallery Heading" className="flex flex-col items-start gap-2" data-artboard-style="ref-17">
        <h2 data-node-label="Business Challenges Headline" className="w-fit [color:var(--nura-ink)] [font-family:'ABC_Favorit',_Inter,_sans-serif] text-[62px] font-light not-italic [-webkit-font-smoothing:antialiased] leading-[1.055] tracking-[-3.41px] text-left [direction:ltr] break-normal [overflow-wrap:normal] block whitespace-normal max-[900px]:text-[50px] max-[639px]:text-[39px] max-[639px]:tracking-[-2px]" tabIndex={-1} data-artboard-style="ref-18">Solving the problems</h2>
      </div>
      <div data-node-label="Business Challenge Cards" className="grid grid-cols-[minmax(0px,_1fr)_minmax(0px,_1fr)_minmax(0px,_1fr)] gap-3.5 max-[639px]:grid-cols-1" data-artboard-style="ref-102">
        <RouteAction data-node-label="Business Challenge Concept" className="flex relative w-full min-w-0 min-h-[440px] flex-col justify-between [background-color:var(--nura-ink)] [color:var(--nura-white)] rounded-[18px] p-[22px] overflow-clip max-[1000px]:min-h-[338px] max-[639px]:min-h-[325px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--omni-spruce)]" to="creative" aria-label="Launch campaigns faster — AI Creative & Marketing" data-artboard-style="ref-19">
          <Artwork data-node-label="Creative Film Still" role="img" aria-label="Cinematic still of a man using a desk phone" className="absolute inset-0 size-full bg-cover bg-no-repeat [background-position:50%_50%]" image="creative-film-still" positionId="art-2" sizes="(max-width: 639px) max(335px, calc(100vw - 44px)), (max-width: 1100px) 350px, 440px"></Artwork>
          <div data-node-label="Challenge Photograph Contrast" className="inset-0 block absolute [background-image:linear-gradient(180deg,_var(--omni-cinema-scrim)_0%,_var(--omni-cinema-soft)_27%,_var(--omni-clear-shade)_52%,_var(--omni-clear-shade)_65%,_var(--omni-cinema-scrim)_100%)]"></div>
          <div data-node-label="Challenge Concept Header" className="flex relative min-w-0 justify-between items-start z-[10] gap-[7px]" data-artboard-style="ref-20">
            <span data-node-label="Challenge Concept Title" className="max-w-[273px] [color:var(--nura-white)] [font-family:'ABC_Favorit',_Inter,_sans-serif] text-[35px] font-light not-italic [-webkit-font-smoothing:antialiased] leading-[1.055] tracking-[-1.925px] text-left [direction:ltr] break-normal [overflow-wrap:normal] block whitespace-normal max-[1000px]:text-[25px] max-[639px]:text-[30px] max-[900px]:tracking-[-0.9px]" data-artboard-style="ref-21">Launch campaigns faster</span>
            <div data-node-label="Concept Link Control" className="size-9 flex shrink-0 justify-center items-center border-t [border-top-color:var(--omni-light-copy)] border-b [border-bottom-color:var(--omni-light-copy)] border-l [border-left-color:var(--omni-light-copy)] border-r [border-right-color:var(--omni-light-copy)] rounded-full">
              <div data-node-label="Concept Link Arrow" className="size-4 block aspect-[1] shrink-0" data-wonder-svg-host="true">
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%"><line x1="7" y1="17" x2="17" y2="7" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2px"></line><polyline points="7 7 17 7 17 17" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2px"></polyline></svg>
              </div>
            </div>
          </div>
        </RouteAction>
        <RouteAction data-node-label="Business Challenge Concept" className="flex relative w-full min-w-0 min-h-[440px] flex-col justify-between [background-color:var(--nura-ink)] [color:var(--nura-white)] rounded-[18px] p-[22px] overflow-clip max-[1000px]:min-h-[338px] max-[639px]:min-h-[325px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--omni-spruce)]" to="agents" aria-label="Automate customer support — AI Agents & Automation" data-artboard-style="ref-23">
          <Artwork data-node-label="Green Technology Film Still" className="size-full inset-0 block absolute max-w-full bg-cover bg-no-repeat [background-position-x:50%] [background-position-y:47%]" image="agents-film" positionId="art-3" sizes="(max-width: 1100px) 460px, 590px"></Artwork>
          <div data-node-label="Challenge Photograph Contrast" className="inset-0 block absolute [background-image:linear-gradient(180deg,_var(--omni-cinema-scrim)_0%,_var(--omni-cinema-soft)_27%,_var(--omni-clear-shade)_52%,_var(--omni-clear-shade)_65%,_var(--omni-cinema-scrim)_100%)]"></div>
          <div data-node-label="Challenge Concept Header" className="flex relative min-w-0 justify-between items-start z-[10] gap-[7px]" data-artboard-style="ref-24">
            <span data-node-label="Challenge Concept Title" className="max-w-[273px] [color:var(--nura-white)] [font-family:'ABC_Favorit',_Inter,_sans-serif] text-[35px] font-light not-italic [-webkit-font-smoothing:antialiased] leading-[1.055] tracking-[-1.925px] text-left [direction:ltr] break-normal [overflow-wrap:normal] block whitespace-normal max-[1000px]:text-[25px] max-[639px]:text-[30px] max-[900px]:tracking-[-0.9px]" data-artboard-style="ref-25">Automate customer support</span>
            <div data-node-label="Concept Link Control" className="size-9 flex shrink-0 justify-center items-center border-t [border-top-color:var(--omni-light-copy)] border-b [border-bottom-color:var(--omni-light-copy)] border-l [border-left-color:var(--omni-light-copy)] border-r [border-right-color:var(--omni-light-copy)] rounded-full">
              <div data-node-label="Concept Link Arrow" className="size-4 block aspect-[1] shrink-0" data-wonder-svg-host="true">
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%"><line x1="7" y1="17" x2="17" y2="7" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2px"></line><polyline points="7 7 17 7 17 17" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2px"></polyline></svg>
              </div>
            </div>
          </div>
        </RouteAction>
        <RouteAction data-node-label="Business Challenge Concept" className="flex relative w-full min-w-0 min-h-[440px] flex-col justify-between [background-color:var(--nura-ink)] [color:var(--nura-white)] rounded-[18px] p-[22px] overflow-clip max-[1000px]:min-h-[338px] max-[639px]:min-h-[325px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--omni-spruce)]" to="software" aria-label="Build websites and business apps — Applications & Business Software" data-artboard-style="ref-27">
          <Artwork data-node-label="Retro Office Photograph" className="absolute inset-0 size-full block max-w-full bg-cover bg-no-repeat [background-position:48%_50%]" image="retro-office-restored" positionId="art-4" sizes="640px"></Artwork>
          <div data-node-label="Challenge Photograph Contrast" className="inset-0 block absolute [background-image:linear-gradient(180deg,_var(--omni-cinema-scrim)_0%,_var(--omni-cinema-soft)_27%,_var(--omni-clear-shade)_52%,_var(--omni-clear-shade)_65%,_var(--omni-cinema-scrim)_100%)]"></div>
          <div data-node-label="Challenge Concept Header" className="flex relative min-w-0 justify-between items-start z-[10] gap-[7px]" data-artboard-style="ref-28">
            <span data-node-label="Challenge Concept Title" className="max-w-[273px] [color:var(--nura-white)] [font-family:'ABC_Favorit',_Inter,_sans-serif] text-[35px] font-light not-italic [-webkit-font-smoothing:antialiased] leading-[1.055] tracking-[-1.925px] text-left [direction:ltr] break-normal [overflow-wrap:normal] block whitespace-normal max-[1000px]:text-[25px] max-[639px]:text-[30px] max-[900px]:tracking-[-0.9px]" data-artboard-style="ref-29">Build websites and business apps</span>
            <div data-node-label="Concept Link Control" className="size-9 flex shrink-0 justify-center items-center border-t [border-top-color:var(--omni-light-copy)] border-b [border-bottom-color:var(--omni-light-copy)] border-l [border-left-color:var(--omni-light-copy)] border-r [border-right-color:var(--omni-light-copy)] rounded-full">
              <div data-node-label="Concept Link Arrow" className="size-4 block aspect-[1] shrink-0" data-wonder-svg-host="true">
                <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%"><line x1="7" y1="17" x2="17" y2="7" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2px"></line><polyline points="7 7 17 7 17 17" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2px"></polyline></svg>
              </div>
            </div>
          </div>
        </RouteAction>
      </div>
    </div>
  </div>
  <section className="solutions-overview" aria-labelledby="solutions-overview-heading">
    <div className="solutions-overview-inner">
      <h2 id="solutions-overview-heading" tabIndex={-1}>Solutions built for growth</h2>
      <div className="solutions-overview-grid">
        <RouteAction to="creative" className="solution-summary-card">
          <div className="solution-preview solution-preview--creative" aria-hidden="true">
            <div className="solution-preview-window">
              <div className="solution-preview-header">
                <span className="solution-preview-icon solution-preview-icon--film" />
                <strong>Campaign studio</strong>
              </div>
              <div className="solution-campaign-title">
                <strong>Product launch</strong>
                <span>In review</span>
              </div>
              <div className="solution-campaign-stages">
                <div>
                  <span className="solution-campaign-frame solution-campaign-frame--brief"><i /></span>
                  <span>Brief</span>
                </div>
                <div>
                  <span className="solution-campaign-frame solution-campaign-frame--storyboard"><i /><i /><i /><i /></span>
                  <span>Storyboard</span>
                </div>
                <div>
                  <span className="solution-campaign-frame solution-campaign-frame--edit"><i /></span>
                  <span>Final edit</span>
                </div>
              </div>
            </div>
          </div>
          <h3>AI Creative &amp; Marketing</h3>
          <p>Plan campaigns and produce ads, brand films, and social content.</p>
        </RouteAction>
        <RouteAction to="agents" className="solution-summary-card">
          <div className="solution-preview solution-preview--agents" aria-hidden="true">
            <div className="solution-preview-window">
              <div className="solution-preview-header">
                <span className="solution-preview-icon solution-preview-icon--message" />
                <strong>Support inbox</strong>
              </div>
              <div className="solution-preview-thread">
                <div className="solution-preview-message">
                  <span>Customer</span>
                  Where’s my order?
                </div>
                <div className="solution-preview-message solution-preview-message--agent">
                  <span>AI agent</span>
                  It’s on the way. Here’s your tracking link.
                </div>
              </div>
              <div className="solution-preview-edit">
                <span>Order status</span>
                <span className="solution-preview-status">Resolved</span>
              </div>
            </div>
          </div>
          <h3>AI Agents &amp; Automation</h3>
          <p>Answer routine questions and pass complex requests to your team.</p>
        </RouteAction>
        <RouteAction to="software" className="solution-summary-card">
          <div className="solution-preview solution-preview--software" aria-hidden="true">
            <div className="solution-preview-window">
              <div className="solution-preview-header">
                <span className="solution-preview-icon solution-preview-icon--workspace" />
                <strong>Business workspace</strong>
              </div>
              <div className="solution-preview-orders">
                <strong>Recent orders</strong>
                <div className="solution-preview-row"><span>#1044</span><span className="solution-preview-status solution-preview-status--neutral">New</span></div>
                <div className="solution-preview-row"><span>#1043</span><span className="solution-preview-status solution-preview-status--neutral">Packing</span></div>
                <div className="solution-preview-row"><span>#1042</span><span className="solution-preview-status">Shipped</span></div>
              </div>
            </div>
          </div>
          <h3>Applications &amp; Business Software</h3>
          <p>Build websites, apps, and internal tools around your operations.</p>
        </RouteAction>
        <RouteAction to="agents" className="solution-summary-card">
          <div className="solution-preview solution-preview--integrations" aria-hidden="true">
            <div className="solution-preview-window">
              <div className="solution-preview-header">
                <span className="solution-preview-icon solution-preview-icon--workflow" />
                <strong>Lead routing</strong>
              </div>
              <div className="solution-preview-flow">
                <span><i />Web form submitted</span>
                <span><i />CRM record created</span>
                <span><i />Team inbox notified</span>
              </div>
            </div>
          </div>
          <h3>Connected Workflows</h3>
          <p>Send leads from web forms to your CRM and team inbox automatically.</p>
        </RouteAction>
      </div>
    </div>
  </section>
  <section className="feature-showcase" aria-label="Automation and creative marketing">
    <div className="feature-showcase-stage">
      <div className="feature-showcase-grid">
        <article className="feature-showcase-card feature-showcase-card--automation">
          <img src="/images/automation-calls-repaired.webp" alt="" width="1536" height="1024" loading="lazy" decoding="async" />
          <div className="feature-showcase-content">
            <h3>Automate the busywork.<br />Make room for more.</h3>
            <p>Let AI take care of routine work so your team can focus on what matters.</p>
            <RouteAction to="agents" className="feature-showcase-link">Explore automation</RouteAction>
          </div>
        </article>
        <article className="feature-showcase-card feature-showcase-card--creative">
          <img src="/images/creative-marketing-studio.webp" alt="" width="1672" height="941" loading="lazy" decoding="async" />
          <div className="feature-showcase-content">
            <h3>Big ideas.<br />No million-dollar ad budget.</h3>
            <p>Create standout campaigns without a million-dollar production budget.</p>
            <RouteAction to="creative" className="feature-showcase-link">Explore creative marketing</RouteAction>
          </div>
        </article>
      </div>
    </div>
  </section>
  <SelectedProjects showHeading={false} />
  <div data-node-label="Industry Overview" className="block [background-color:var(--omni-paper)] [font-family:var(--omni-interface-font)] px-[60px] py-[69px] max-[1000px]:px-9 max-[639px]:px-[22px] max-[639px]:py-10" id="industries" data-artboard-style="ref-86">
    <div data-node-label="Industry Content" className="grid w-full max-w-[1320px] grid-cols-[0.82fr_1.18fr] mx-auto my-0 gap-10 max-[810px]:grid-cols-1 max-[810px]:gap-5" data-artboard-style="ref-87">
      <h2 data-node-label="Industry Display Type" className="w-fit [color:var(--nura-ink)] [font-family:'ABC_Favorit',_Inter,_sans-serif] text-[59px] font-light not-italic [-webkit-font-smoothing:antialiased] leading-[1.055] tracking-[-3.245px] text-left [direction:ltr] break-normal [overflow-wrap:normal] block whitespace-normal max-[639px]:text-[38px] max-[639px]:tracking-[-2px]" tabIndex={-1} data-artboard-style="ref-88">Industries</h2>
      <div data-node-label="Industry List" className="grid grid-cols-[minmax(0px,_1fr)_minmax(0px,_1fr)] gap-x-[22px]" data-artboard-style="ref-89">
        <div data-node-label="Industry Row" className="flex min-w-0 border-t [border-top-color:var(--omni-line)] [border-bottom-color:var(--omni-line)] [border-left-color:var(--omni-line)] [border-right-color:var(--omni-line)] px-0 py-[13px]" data-artboard-style="ref-90">
          <RouteAction data-node-label="Industry Name" className="w-fit [color:var(--nura-ink)] [font-family:var(--omni-interface-font)] text-xl font-normal not-italic [-webkit-font-smoothing:antialiased] leading-tight tracking-[-0.54px] text-left [direction:ltr] break-normal [overflow-wrap:normal] block whitespace-normal" to="retail" data-artboard-style="ref-91">Retail &amp; e-commerce</RouteAction>
        </div>
        <div data-node-label="Industry Row" className="flex min-w-0 border-t [border-top-color:var(--omni-line)] [border-bottom-color:var(--omni-line)] [border-left-color:var(--omni-line)] [border-right-color:var(--omni-line)] px-0 py-[13px]" data-artboard-style="ref-92">
          <RouteAction data-node-label="Industry Name" className="w-fit [color:var(--nura-ink)] [font-family:var(--omni-interface-font)] text-xl font-normal not-italic [-webkit-font-smoothing:antialiased] leading-tight tracking-[-0.54px] text-left [direction:ltr] break-normal [overflow-wrap:normal] block whitespace-normal" to="hospitality" data-artboard-style="ref-93">Hospitality &amp; travel</RouteAction>
        </div>
        <div data-node-label="Industry Row" className="flex min-w-0 border-t [border-top-color:var(--omni-line)] [border-bottom-color:var(--omni-line)] [border-left-color:var(--omni-line)] [border-right-color:var(--omni-line)] px-0 py-[13px]" data-artboard-style="ref-94">
          <RouteAction data-node-label="Industry Name" className="w-fit [color:var(--nura-ink)] [font-family:var(--omni-interface-font)] text-xl font-normal not-italic [-webkit-font-smoothing:antialiased] leading-tight tracking-[-0.54px] text-left [direction:ltr] break-normal [overflow-wrap:normal] block whitespace-normal" to="realestate" data-artboard-style="ref-95">Real estate</RouteAction>
        </div>
        <div data-node-label="Industry Row" className="flex min-w-0 border-t [border-top-color:var(--omni-line)] [border-bottom-color:var(--omni-line)] [border-left-color:var(--omni-line)] [border-right-color:var(--omni-line)] px-0 py-[13px]" data-artboard-style="ref-96">
          <RouteAction data-node-label="Industry Name" className="w-fit [color:var(--nura-ink)] [font-family:var(--omni-interface-font)] text-xl font-normal not-italic [-webkit-font-smoothing:antialiased] leading-tight tracking-[-0.54px] text-left [direction:ltr] break-normal [overflow-wrap:normal] block whitespace-normal" to="professional" data-artboard-style="ref-97">Professional services</RouteAction>
        </div>
        <div data-node-label="Industry Row" className="flex min-w-0 border-t [border-top-color:var(--omni-line)] [border-bottom-color:var(--omni-line)] [border-left-color:var(--omni-line)] [border-right-color:var(--omni-line)] px-0 py-[13px]" data-artboard-style="ref-98">
          <RouteAction data-node-label="Industry Name" className="w-fit [color:var(--nura-ink)] [font-family:var(--omni-interface-font)] text-xl font-normal not-italic [-webkit-font-smoothing:antialiased] leading-tight tracking-[-0.54px] text-left [direction:ltr] break-normal [overflow-wrap:normal] block whitespace-normal" to="growing" data-artboard-style="ref-99">Growing businesses</RouteAction>
        </div>
        <div data-node-label="Industry Row" className="flex min-w-0 border-t [border-top-color:var(--omni-line)] [border-bottom-color:var(--omni-line)] [border-left-color:var(--omni-line)] [border-right-color:var(--omni-line)] px-0 py-[13px]" data-artboard-style="ref-100">
          <RouteAction data-node-label="Industry Name" className="w-fit [color:var(--nura-ink)] [font-family:var(--omni-interface-font)] text-xl font-normal not-italic [-webkit-font-smoothing:antialiased] leading-tight tracking-[-0.54px] text-left [direction:ltr] break-normal [overflow-wrap:normal] block whitespace-normal" to="enterprise" data-artboard-style="ref-101">Enterprise teams</RouteAction>
        </div>
      </div>
    </div>
  </div>



  </div>;
}
export { Homepage };

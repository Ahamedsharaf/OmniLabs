import { RouteAction } from "../components/RouteAction";
import { SiteNavigation } from "./navigation";
import { ProjectArtwork } from "./selected-projects";
import { automationProjects } from "../site/automation-projects.mjs";
import { bluenetProject } from "../site/software-projects.mjs";
import { SoftwareBrand } from "./software-brand";

function BlogPage() {
  return (
    <article className="journal-lead">
      <SiteNavigation light />
      <div className="journal-inner">
        <header className="journal-header">
          <div>
            <p className="journal-label">Orsen Labs Journal</p>
            <h1 tabIndex={-1}>Ideas from the work</h1>
          </div>
          <p className="journal-intro">Practical ideas for using AI, automation and software to make everyday work better.</p>
        </header>
        <div className="journal-feature">
          <img src="/images/blog-ai-support-conversation.webp" alt="Two people talking in a bright, comfortable room" className="journal-feature-image" width="736" height="487" fetchPriority="high" decoding="async" />
          <div className="journal-feature-copy">
            <h2>Where to start with an AI support assistant</h2>
            <p>A practical guide to choosing the right first task, preparing useful answers, and keeping people in the loop.</p>
            <a href="#ai-automation" className="text-link">Read the guide <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <div className="journal-story" aria-label="Where to start with an AI support assistant">
          <section id="ai-automation" className="journal-section">
            <h2>Start with a real customer question</h2>
            <div><p>Look at the questions your team answers every day. Delivery information, opening hours and appointment availability are useful places to start because the answer can be checked against a reliable source.</p><p>Choose one clear task first. Define what a helpful answer looks like and what the assistant should do when it does not have enough information.</p></div>
          </section>
          <section className="journal-section">
            <h2>Give it dependable information</h2>
            <div><p>Bring together the information your team already trusts, such as product details, delivery policies or booking guidelines. Give someone ownership of keeping it current.</p><p>When an answer depends on live information, connect the assistant to the right system rather than relying on an old document. If it cannot verify an answer, it should say so and offer a next step.</p></div>
          </section>
          <section className="journal-section">
            <h2>Make the handoff feel natural</h2>
            <div><p>Some conversations need a person. Decide when the assistant should ask a follow-up question and when it should pass the customer to your team, including when a request is unclear or requires a decision.</p><p>A useful handoff gives the team the customer’s question and relevant context, so the customer does not have to start again.</p></div>
          </section>
          <section className="journal-section">
            <h2>Try it with real scenarios</h2>
            <div><p>Before expanding, work through common questions alongside more difficult cases: missing details, outdated information and unexpected requests. Review the answers and handoffs with the people who support customers every day.</p><p>Start with a small group, learn from their feedback and improve the experience before introducing more tasks.</p></div>
          </section>
          <section className="journal-section">
            <h2>Measure what matters</h2>
            <div><p>Track whether customers receive useful answers, how quickly they reach the right person and which questions still need attention. Review repeat enquiries and team feedback alongside response times.</p><p>A good assistant gives customers a clear path forward and gives your team more time for conversations that need a human touch.</p></div>
          </section>
          <div className="journal-action">
            <RouteAction to="automation-case-studies" className="pill pill-dark">Automation projects</RouteAction>
          </div>
        </div>
      </div>
    </article>
  );
}

function Y5StoryPage() {
  const facts = [["Client", "Y5 Hut"], ["Industry", "Growing Businesses"], ["Markets", "Sri Lanka and UAE"], ["Business Scale", "6+ Retail Branches"], ["Services", "AI Agents & Automation"], ["Focus", "Business Growth and Operational Efficiency"]];
  const metrics = [["Automated customer replies per month", "22,000+"], ["AI handled customer calls per month", "3,500+"], ["Monthly working hours saved", "350+"], ["Customer enquiry automation", "85%"], ["Faster customer response times", "95%"], ["Reduction in manual administrative work", "80%"], ["Voice call automation", "75%"], ["Customer support availability", "24/7"]];
  return <article className="project-story">
    <SiteNavigation darkScroll />
    <div className="project-story-inner">
      <header className="project-story-heading">
        <img className="project-story-partner" src="/images/partner-logos/y5-wordmark.png" alt="Y5 Hut" width="520" height="160" />
        <h1 tabIndex={-1}>Y5 Hut: Transforming Retail Through Intelligent Automation</h1>
        <p>Helping a growing retail business simplify operations, strengthen customer relationships, and scale across international markets.</p>
      </header>
      
      <div className="project-story-layout">
        <div className="project-story-body">
          <section><h2>About the business</h2><p>Y5 Hut is a growing mobile phone and electronics retailer with more than six branches across Sri Lanka and the UAE. With an expanding customer base and increasing operational demands, the business needed a smarter way to manage customer communication, employee attendance, and everyday operations.</p><p>Orsen Labs designed an intelligent automation ecosystem to support these requirements while creating a strong foundation for future growth.</p></section>
          <section className="y5-impact"><h2>Projected impact at a glance</h2><dl className="y5-impact-grid">{metrics.map(([name, value]) => <div className="y5-impact-stat" key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl><p className="y5-impact-note"><em>Performance figures represent estimated automation capacity and projected business outcomes rather than verified historical results.</em></p></section>
          <section><h2>The challenge</h2><p>As Y5 Hut expanded across multiple locations, managing thousands of customer enquiries, incoming calls, employee attendance records, and daily administrative tasks became increasingly demanding.</p><p>The business needed a solution that could handle growing operational requirements while maintaining consistent customer service and allowing employees to focus on meaningful business activities.</p></section>
          <section className="y5-solutions"><style>{`
.y5-solutions .y5-solutions-list { border-top: 1px solid rgba(255,255,255,.22); }
.y5-solutions .y5-solution { display: grid; grid-template-columns: 44px minmax(0,1fr); gap: 16px; padding: 28px 0; border-bottom: 1px solid rgba(255,255,255,.18); }
.y5-solutions .y5-solution-number { color: #9caeb5; font-size: 13px; line-height: 1.5; letter-spacing: .06em; padding-top: 5px; }
.project-story-body .y5-solutions h2 { margin-bottom: 28px; }
.project-story-body .y5-solutions .y5-solution h3 { color: #f4f5f3; font-size: clamp(19px,2vw,22px); font-weight: 500; line-height: 1.3; letter-spacing: -.025em; margin: 0 0 10px; }
.project-story-body .y5-solutions .y5-solution p { color: #bfc6c3; font-size: 16px; line-height: 1.6; margin: 0; max-width: 54ch; }
@media (max-width: 600px) { .y5-solutions .y5-solution { grid-template-columns: 30px minmax(0,1fr); gap: 12px; padding: 23px 0; } }
`}</style><h2>Our solution</h2><div className="y5-solutions-list">
            <div className="y5-solution"><span className="y5-solution-number">01</span><div><h3>Intelligent Customer Communication</h3><p>AI powered messaging systems designed to handle customer enquiries, provide product information, answer frequently asked questions, and deliver timely, personalized responses.</p></div></div>
            <div className="y5-solution"><span className="y5-solution-number">02</span><div><h3>Conversational AI Voice Agents</h3><p>Voice agents designed to manage incoming calls, assist with product enquiries, and connect customers with the appropriate team when necessary.</p></div></div>
            <div className="y5-solution"><span className="y5-solution-number">03</span><div><h3>Automated Workforce Management</h3><p>Attendance tracking, record management, and daily reporting across retail branches.</p></div></div>
            <div className="y5-solution"><span className="y5-solution-number">04</span><div><h3>Business Process Automation</h3><p>Workflows that simplify repetitive administrative tasks and improve consistency throughout daily operations.</p></div></div>
            <div className="y5-solution"><span className="y5-solution-number">05</span><div><h3>Connected Retail Operations</h3><p>A centralized automation approach that improves visibility and supports efficient business management across Sri Lanka and the UAE.</p></div></div>
          </div></section>
          <section><h2>Supporting business growth</h2><p>For Y5 Hut, automation is about more than saving time. It creates opportunities to serve more customers, improve employee productivity, and expand operations without significantly increasing administrative workloads.</p><p>With a projected capacity to manage over 22,000 customer replies and 3,500 customer calls every month, the business can respond to increasing demand while allowing its employees to focus on sales, customer relationships, and strategic growth.</p><p>The solution also creates opportunities to improve customer retention, reduce missed sales enquiries, optimize operational costs, and deliver a more consistent customer experience across every branch.</p></section>
          <section><h2>A foundation for future growth</h2><p>Orsen Labs helps Y5 Hut build a more connected, efficient, and scalable retail environment where intelligent technology supports people, simplifies operations, and creates new opportunities for business growth.</p><p><em>Performance figures represent estimated automation capacity and projected business outcomes rather than verified historical results.</em></p></section>
        </div>
        <aside className="project-story-facts" aria-labelledby="y5-project-details"><h2 id="y5-project-details">Project overview</h2><dl>{facts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl></aside>
      </div>
      <div className="software-story-return"><RouteAction to="automation-case-studies" className="project-story-back">All automation projects</RouteAction></div>
    </div>
  </article>;
}

function VengmoStoryPage() {
  const facts = [["Client","Vengmo"],["Industry","Retail & E-commerce"],["Market","Sri Lanka"],["Services","AI Agents, Automation & Business Software"],["Sector","Smart Retail Technology"],["Project Status","Launched"],["Focus","Digital Experience, Automation and Performance"]];
  const metrics = [["Reduction in manual workload","50%"],["Business process automation","85%"],["Improvement in digital loading speed","70%"],["Reduction in repetitive administrative tasks","80%"],["Operational efficiency improvement","65%"],["Automated customer enquiry handling","90%"],["Digital service availability","24/7"]];
  const solutions = [
    ["Creative Digital Experience","A premium digital experience designed to communicate Vengmo's technology through engaging visuals, thoughtful interactions, and modern product storytelling."],
    ["Intelligent Business Automation","Automated workflows designed to reduce repetitive workloads, simplify business processes, and improve operational efficiency."],
    ["High Performance Technology","Optimized digital systems focused on faster loading, seamless navigation, responsive interactions, and consistent performance across devices."],
    ["Customer Experience Automation","Intelligent customer communication designed to simplify enquiries, improve accessibility, and help potential customers and business partners receive relevant information more efficiently."],
    ["Scalable Business Infrastructure","A flexible digital foundation designed to support increasing customer demand, future vending locations, business partnerships, and long term expansion."]
  ];
  return <article className="project-story"><SiteNavigation darkScroll /><div className="project-story-inner">
    <header className="project-story-heading"><p className="software-story-name">Vengmo</p><h1 tabIndex={-1}>Vengmo: Bringing Intelligent Retail to Life</h1><p>Combining creative digital experiences, intelligent automation, and high performance technology to shape the future of retail in Sri Lanka.</p></header>
    <div className="project-story-layout"><div className="project-story-body">
      <section><h2>About the business</h2><p>Vengmo is an innovative smart vending technology business introducing a more convenient, accessible, and intelligent retail experience in Sri Lanka.</p><p>By combining connected vending machines, digital payments, and automated retail operations, Vengmo aims to make everyday purchasing easier while creating new business opportunities for entrepreneurs and commercial establishments.</p></section>
      <section className="y5-impact"><h2>Projected impact at a glance</h2><dl className="y5-impact-grid">{metrics.map(([name,value]) => <div className="y5-impact-stat" key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl><p className="y5-impact-note"><em>Performance figures represent projected improvements rather than independently verified operational results.</em></p></section>
      <section><h2>The challenge</h2><p>Introducing an innovative retail product requires more than advanced hardware. It requires a strong digital presence, efficient business processes, and an engaging customer experience that makes sophisticated technology easy to understand and use.</p><p>Vengmo needed a creative and scalable digital foundation that could support its launch, simplify operations, and communicate the value of intelligent retail technology to a wider audience.</p></section>
      <section className="y5-solutions"><h2>Our solution</h2><div className="y5-solutions-list">{solutions.map(([title,description],i)=><div className="y5-solution" key={title}><span className="y5-solution-number">{String(i+1).padStart(2,"0")}</span><div><h3>{title}</h3><p>{description}</p></div></div>)}</div></section>
      <section><h2>Creating value beyond technology</h2><p>The objective was not simply to introduce another digital platform. It was to create an experience that delivers genuine value to customers, business owners, and commercial partners.</p><p>By reducing manual workloads by a projected 50%, intelligent automation allows teams to spend more time on meaningful business activities, customer relationships, and growth.</p><p>Vengmo's retail model also creates opportunities for entrepreneurs to explore automated retail businesses while providing consumers with convenient access to everyday products.</p></section>
      <section><h2>Designed for the next generation of retail</h2><p>Through creativity, intelligent automation, and high quality software, Orsen Labs helps Vengmo establish a scalable digital foundation that connects technology with real business needs.</p><p>The result is a vision for smarter retail where convenience, efficiency, and innovation come together to create lasting value.</p><p><em>Performance figures represent projected improvements rather than independently verified operational results.</em></p></section>
    </div><aside className="project-story-facts"><h2>Project overview</h2><dl>{facts.map(([name,value])=><div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl></aside></div>
    <div className="software-story-return"><RouteAction to="automation-case-studies" className="project-story-back">All automation projects</RouteAction></div>
  </div></article>;
}

function IndiCardStoryPage() {
  const facts = [["Client","IndiCard"],["Industry","Retail & E-commerce"],["Market","International"],["Services","Applications, AI Agents & Business Automation"],["Sector","Cross Border E-commerce"],["Focus","Global Accessibility, Automation and Digital Commerce"]];
  const metrics = [["Reduction in manual order processing","85%"],["Improvement in platform loading speed","70%"],["Reduction in purchasing complexity","75%"],["Customer enquiry automation","90%"],["Improvement in operational efficiency","80%"],["Reduction in order processing time","65%"],["Digital shopping accessibility","24/7"]];
  const solutions = [["Global E-commerce Gateway","A unified digital platform designed to connect customers with international marketplaces and simplify access to products across different countries."],["Intelligent Order Automation","Automated workflows designed to streamline purchase requests, order processing, customer notifications, and order management."],["Creative Digital Experience","A modern and intuitive shopping experience focused on product discovery, accessibility, simplicity, and customer confidence."],["AI Powered Customer Assistance","Intelligent customer support designed to assist with product enquiries, purchasing guidance, order updates, and frequently asked questions."],["High Performance Architecture","Optimized digital infrastructure designed to deliver faster loading times, responsive interactions, and a seamless shopping experience across mobile and desktop devices."],["Scalable Commerce Infrastructure","A flexible technology foundation designed to accommodate new marketplaces, expanding product categories, international customers, and increasing transaction volumes."]];
  return <article className="project-story"><SiteNavigation darkScroll /><div className="project-story-inner">
    <header className="project-story-heading"><img className="project-story-partner" src="/images/partner-logos/indicard-wordmark.png" alt="IndiCard" width="520" height="160" /><h1 tabIndex={-1}>IndiCard: Connecting Consumers to Global Shopping</h1><p>Breaking geographical barriers through intelligent commerce, seamless digital experiences, and accessible international shopping.</p></header>
    <div className="project-story-layout"><div className="project-story-body">
      <section><h2>About the business</h2><p>IndiCard is an innovative e-commerce platform designed to make international online shopping more accessible.</p><p>The platform connects consumers with global marketplaces such as Amazon, Flipkart, Meesho, SHEIN, and other international shopping platforms, helping customers access products that may not be directly available in their countries.</p><p>By bringing international shopping opportunities into a unified digital experience, IndiCard aims to simplify how people discover, purchase, and access products from around the world.</p></section>
      <section className="y5-impact"><h2>Projected impact at a glance</h2><dl className="y5-impact-grid">{metrics.map(([name,value])=><div className="y5-impact-stat" key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl><p className="y5-impact-note"><em>Performance figures represent projected improvements rather than verified operational results. Marketplace access remains subject to regional availability and applicable purchasing and shipping requirements.</em></p></section>
      <section><h2>The challenge</h2><p>International online shopping often comes with geographical restrictions, payment limitations, shipping difficulties, and complicated purchasing processes.</p><p>Many customers are unable to purchase directly from popular international marketplaces because of regional availability or logistical barriers.</p><p>IndiCard needed an intelligent digital ecosystem that could simplify these challenges while delivering a reliable, accessible, and convenient shopping experience.</p></section>
      <section className="y5-solutions"><h2>Our solution</h2><div className="y5-solutions-list">{solutions.map(([title,description],i)=><div className="y5-solution" key={title}><span className="y5-solution-number">{String(i+1).padStart(2,"0")}</span><div><h3>{title}</h3><p>{description}</p></div></div>)}</div></section>
      <section><h2>Creating opportunities through global commerce</h2><p>IndiCard aims to make international shopping less dependent on geographical boundaries.</p><p>By simplifying access to global marketplaces, the platform creates opportunities for customers to discover a wider selection of products, explore competitive pricing, and purchase items that may be unavailable locally.</p><p>For the business, intelligent automation creates a foundation for handling increasing order volumes, reducing operational costs, improving customer satisfaction, and expanding into new markets.</p></section>
      <section><h2>Making the world more accessible</h2><p>At Orsen Labs, we believe technology should remove barriers rather than create them.</p><p>Through intelligent automation, creative digital experiences, and scalable business software, we help IndiCard bring international shopping closer to consumers and create a more connected global commerce experience.</p><p><em>Performance figures represent projected improvements rather than verified operational results. Marketplace access remains subject to regional availability and applicable purchasing and shipping requirements.</em></p></section>
    </div><aside className="project-story-facts"><h2>Project overview</h2><dl>{facts.map(([name,value])=><div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl></aside></div>
    <div className="software-story-return"><RouteAction to="automation-case-studies" className="project-story-back">All automation projects</RouteAction></div>
  </div></article>;
}

function ImaadStoryPage() {
  const facts=[["Client","Imaad Pharma"],["Industry","Healthcare & Pharmaceutical Retail"],["Services","Applications & Business Software"],["Project Type","Pharmacy POS System"],["Focus","Operational Efficiency, UI/UX and Customer Experience"]];
  const metrics=[["Faster billing and checkout","85%"],["Reduction in manual paperwork","90%"],["Reduction in administrative workload","75%"],["Improvement in inventory accuracy","95%"],["Reduction in customer waiting time","70%"]];
  const features=["Fast billing and invoice generation","Medicine inventory and stock management","Expiry date and batch tracking","Barcode scanning and product search","Customer and supplier management","Sales, expenses and profit reporting","Real time business dashboard"];
  return <article className="project-story"><SiteNavigation darkScroll /><div className="project-story-inner">
    <header className="project-story-heading"><div className="software-brand-hero imaad-brand-hero"><img src="/images/partner-logos/imaad-wordmark.png" alt="Imaad Pharma" /></div><h1 tabIndex={-1}>Imaad Pharma: A Smarter Pharmacy POS System</h1><p>Simplifying pharmacy operations through intuitive software, efficient inventory management, and seamless customer experiences.</p></header>
    <div className="project-story-layout"><div className="project-story-body">
      <section><h2>About the project</h2><p>Orsen Labs designed a comprehensive pharmacy POS system to simplify daily sales, medicine inventory, billing, and financial management within a single connected application.</p><p>The system focuses on making pharmacy operations faster, more accurate, and easier to manage.</p></section>
      <section><h2>Core features</h2><ul>{features.map(feature=><li key={feature}>{feature}</li>)}</ul></section>
      <section className="y5-impact"><h2>Projected business impact</h2><dl className="y5-impact-grid">{metrics.map(([name,value])=><div className="y5-impact-stat" key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl><p className="y5-impact-note"><em>Performance figures represent projected outcomes. Feature availability is subject to implementation verification.</em></p></section>
      <section><h2>Our approach</h2><p>Orsen Labs combined modern software engineering with intuitive UI/UX design to create a reliable and accessible POS experience.</p><p>From processing transactions to managing medicine stock, every interaction is designed to reduce complexity and help pharmacy staff deliver faster, more efficient customer service.</p></section>
      <section><h2>Supporting business growth</h2><p>The system provides greater visibility into daily sales, inventory levels, and financial performance, helping Imaad Pharma make informed business decisions and establish a strong foundation for future growth.</p></section>
    </div><aside className="project-story-facts"><h2>Project overview</h2><dl>{facts.map(([name,value])=><div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl></aside></div>
    <div className="software-story-return"><RouteAction to="software-case-studies" className="project-story-back">All software projects</RouteAction></div>
  </div></article>;
}

function ProjectStoryPage({ pageKey }) {
  if (pageKey === "project-imaadpharma") return <ImaadStoryPage />;
  if (pageKey === "project-indicard") return <IndiCardStoryPage />;
  if (pageKey === "project-vengmo") return <VengmoStoryPage />;
  if (pageKey === "project-y5-hut") return <Y5StoryPage />;
  const project = automationProjects.find(({ id }) => id === pageKey);
  const related = automationProjects.filter(({ id }) => id !== pageKey);
  return (
    <article className="project-story">
      <SiteNavigation darkScroll />
      <div className="project-story-inner">
        <header className="project-story-heading">
          <img className="project-story-partner" src={`/images/partner-logos/${project.theme}-wordmark.png`} alt={project.partner} width="520" height="160" />
          <h1 tabIndex={-1}>{project.headline}</h1>
          <p>An automation project for {project.partner}, by Orsen Labs.</p>
        </header>
        <figure className="project-story-hero" data-project-theme={project.theme}>
          <img src={`/images/project-partners/${project.theme}.webp`} alt="" fetchPriority="high" />
        </figure>
        <div className="project-story-layout">
          <div className="project-story-body">
            <section className="project-story-overview" aria-label="Project overview">
              <p>{project.summary}</p>
            </section>
            <section>
              <h2>Workflow design</h2>
              <p>{project.focus}</p>
            </section>
            <section>
              <h2>Where people step in</h2>
              <p>{project.oversight}</p>
            </section>
            <section>
              <h2>How to assess this workflow</h2>
              <p>{project.measure}</p>
            </section>
          </div>
          <aside className="project-story-facts" aria-labelledby="project-details-heading">
            <h2 id="project-details-heading">About the project</h2>
            <dl>
              <div><dt>Client</dt><dd>{project.partner}</dd></div>
              <div><dt>Service</dt><dd>AI Agents &amp; Automation</dd></div>
              <div><dt>Use case</dt><dd>{project.headline}</dd></div>
            </dl>
          </aside>
        </div>
        <section className="project-story-related" aria-labelledby="related-projects-heading">
          <div className="project-story-related-heading">
            <h2 id="related-projects-heading">More automation projects</h2>
            <RouteAction to="automation-case-studies" className="project-story-back">View all projects</RouteAction>
          </div>
          <div className="project-story-related-grid">
            {related.map(item => <RouteAction key={item.id} to={item.id} className="project-story-related-card" aria-label={`Read the ${item.partner} automation project`}>
              <ProjectArtwork project={item} />
                  <div className="project-story-related-copy"><h3>{item.headline}</h3></div>
            </RouteAction>)}
          </div>
        </section>
      </div>
    </article>
  );
}

function GedGOStoryPage() {
  const facts = [["Client","GedGO"],["Industry","Retail & E-commerce"],["Market","Sri Lanka"],["Services","Applications & Business Software"],["Focus","Customer Experience, UI/UX and Software Engineering"],["Project Status","Launched"],["Website","gedgo.lk"]];
  const metrics = [["Reduction in loading time","75%"],["Improvement in user experience","85%"],["Faster product discovery","80%"],["Reduction in checkout complexity","65%"],["Mobile browsing performance improvement","85%"]];
  const captions = ["GedGO homepage", "Browsing phones on GedGO", "A GedGO product page", "GedGO checkout"];
  return <article className="project-story"><SiteNavigation darkScroll /><div className="project-story-inner">
    <header className="project-story-heading"><div className="software-brand-hero software-project-card--gedgo"><SoftwareBrand brand="gedgo" /></div><h1 tabIndex={-1}>GedGO: Redefining the Digital Shopping Experience</h1><p>Creating an intuitive, accessible, and high performance e-commerce experience for modern consumers.</p><a className="project-story-back" href="https://gedgo.lk/">Visit gedgo.lk ↗</a></header>
    <div className="project-story-layout"><div className="project-story-body">
      <section><h2>About the business</h2><p>GedGO is a Sri Lankan e-commerce platform offering mobile phones, electronics, and technology accessories, with a focus on making online shopping convenient and accessible across the country.</p></section>
      <section className="y5-impact"><h2>Projected impact</h2><dl className="y5-impact-grid">{metrics.map(([name,value])=><div className="y5-impact-stat" key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl><p className="y5-impact-note"><em>Performance figures represent projected improvements rather than measured results.</em></p></section>
      <section><h2>Our approach</h2><p>Orsen Labs developed a modern e-commerce application with customer experience at the centre of every design decision.</p><p>From intuitive navigation and refined product layouts to seamless checkout and responsive mobile interfaces, every interaction is designed to make shopping effortless.</p><p>The platform simplifies product discovery, reduces unnecessary steps, and delivers a consistent digital experience across devices.</p></section>
      <section><h2>The shopping experience</h2>{captions.map((caption,i)=><figure className="software-case-preview" key={caption}><img src={`/images/gedgo-case-${[1, 2, 4, 3][i]}.svg`} alt={caption} loading="lazy" decoding="async" /><figcaption>{caption}</figcaption></figure>)}</section>
      <section><h2>Creating meaningful customer experiences</h2><p>By combining creative UI/UX design with modern software engineering, GedGO provides a shopping experience that feels natural, reliable, and accessible.</p><p>The platform establishes a strong foundation for customer engagement, brand trust, and sustainable business growth.</p><p><em>Performance figures represent projected improvements rather than measured results.</em></p></section>
    </div><aside className="project-story-facts"><h2>Project overview</h2><dl>{facts.map(([name,value])=><div key={name}><dt>{name}</dt><dd>{name === "Website" ? <a href="https://gedgo.lk/">gedgo.lk ↗</a> : value}</dd></div>)}</dl></aside></div>
    <div className="software-story-return"><RouteAction to="software-case-studies" className="project-story-back">All software projects</RouteAction></div>
  </div></article>;
}

function AftermagicStoryPage() {
  const facts = [["Client","Aftermagic AI"],["Industry","Artificial Intelligence & Technology"],["Market","Global"],["Services","Applications & Business Software"],["Project Type","Unified AI Platform"],["Focus","AI Accessibility, User Experience and Innovation"]];
  const metrics = [["Reduction in switching between AI platforms","90%"],["Improvement in workflow efficiency","80%"],["Reduction in content creation time","75%"],["Reduction in loading time","60%"],["Improvement in AI accessibility","85%"]];
  const capabilities = [["Large Language Models","Access multiple AI models"],["Generative AI","Image, video and content generation"],["Voice AI","Natural voice interactions"],["AI Agents","Intelligent task assistance"],["Unified Workspace","Multiple AI tools in one environment"],["Model Selection","Flexible access to different AI capabilities"]];
  const screens = ["New chat","Sign in","Account setup","Navigation","Apps and skills","Skill builder","Study session","Research report","Image generation","Document chat","Voice conversation","Saved library"];
  return <article className="project-story aftermagic-story"><SiteNavigation darkScroll /><div className="project-story-inner">
    <header className="project-story-heading"><div className="software-brand-hero software-project-card--aftermagic"><SoftwareBrand brand="aftermagic" /></div><h1 tabIndex={-1}>Aftermagic AI: One Platform for Every AI Experience</h1><p>Bringing advanced language models, generative AI, and voice intelligence together in one seamless digital experience.</p><a className="project-story-back" href="https://aftermagicai.com/">Visit aftermagicai.com ↗</a></header>
    <div className="project-story-layout"><div className="project-story-body">
      <section><h2>About the platform</h2><p>Aftermagic AI is a unified artificial intelligence platform designed to bring multiple AI technologies into a single, accessible workspace.</p><p>From advanced language models and intelligent conversations to image generation, video creation, and voice interactions, the platform simplifies how individuals, creators, and businesses access artificial intelligence.</p></section>
      <section><h2>Core capabilities</h2><dl className="aftermagic-capabilities">{capabilities.map(([name,value])=><div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl></section>
      <section className="y5-impact"><h2>Projected impact</h2><dl className="y5-impact-grid">{metrics.map(([name,value])=><div className="y5-impact-stat" key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl><p className="y5-impact-note"><em>Performance figures represent projected improvements rather than measured results.</em></p></section>
      <section><h2>Our approach</h2><p>Orsen Labs designed a unified software experience that brings diverse AI capabilities together through a minimal, intuitive, and responsive interface.</p><p>The platform focuses on simplifying complex AI technologies, allowing users to switch between models, generate creative content, interact through voice, and access intelligent tools without navigating multiple applications.</p></section>
      <section><h2>Inside the experience</h2><div className="aftermagic-gallery">{screens.map((name,i)=><figure key={name}><img src={`/images/aftermagic-case-${String(i+1).padStart(2,"0")}.webp`} alt={`Aftermagic mobile interface: ${name}`} loading="lazy" decoding="async" /><figcaption>{name}</figcaption></figure>)}</div></section>
      <section><h2>Making artificial intelligence more accessible</h2><p>Aftermagic AI is built around a simple idea: powerful artificial intelligence should be easy to access, effortless to use, and available within one connected experience.</p><p>Through modern software engineering and thoughtful UI/UX design, Orsen Labs helps create a scalable foundation for the next generation of AI experiences.</p><p><em>Performance figures represent projected improvements rather than measured results.</em></p></section>
    </div><aside className="project-story-facts"><h2>Project overview</h2><dl>{facts.map(([name,value])=><div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}<div><dt>Website</dt><dd><a href="https://aftermagicai.com/">aftermagicai.com ↗</a></dd></div></dl></aside></div>
    <div className="software-story-return"><RouteAction to="software-case-studies" className="project-story-back">All software projects</RouteAction></div>
  </div></article>;
}

function SoftwareStoryPage() {
  return (
    <article className="project-story project-story--software">
      <SiteNavigation darkScroll />
      <div className="project-story-inner">
        <header className="project-story-heading">
          <div className="software-brand-hero software-project-card--bluenet"><SoftwareBrand brand="bluenet" /></div>
          <h1 tabIndex={-1}>{bluenetProject.headline}</h1>
          <p>{bluenetProject.summary}</p>
          <a className="project-story-back" href={bluenetProject.liveUrl}>Open BlueNet</a>
        </header>
        <figure className="project-story-hero">
          <img {...bluenetProject.image} fetchPriority="high" decoding="async" />
        </figure>
        <div className="project-story-layout">
          <div className="project-story-body">
            <section>
              <h2>Connecting the coast</h2>
              <p>Bluenet brings local fishermen and seafood buyers together in one digital marketplace. Customers can discover available fish from local sellers, while sellers have a dedicated place to manage their listings and orders.</p>
              <p>The goal is a clearer, more convenient experience that makes it easier for customers to find local seafood and connect with the people who sell it.</p>
            </section>
            <section>
              <h2>Designed around everyday needs</h2>
              <p>The public market lets buyers browse catches by seller, choose a weight and preparation option, and place an order. A separate workspace helps sellers update their listings, add photos, and manage orders.</p>
              <p>Customers can also explore coastal stories, local information and marine weather in an experience designed to work across desktop and mobile.</p>
            </section>
            <section>
              <h2>A more connected marketplace</h2>
              <figure className="software-case-preview">
                <img {...bluenetProject.screenshot} loading="lazy" decoding="async" />
                <figcaption>BlueNet separates the public market from the fisherman’s workspace.</figcaption>
              </figure>
              <p>Buyers can browse and order in one place. Sellers can track listings and orders from their own workspace, while administrators can verify sellers and moderate listings. The result is a practical digital home for the local seafood community.</p>
            </section>
          </div>
          <aside className="project-story-facts" aria-labelledby="software-project-details">
            <h2 id="software-project-details">About the project</h2>
            <dl>
              <div><dt>Product</dt><dd>Seafood marketplace</dd></div>
              <div><dt>Industry</dt><dd>Fisheries</dd></div>
              <div><dt>Platform</dt><dd>Web application</dd></div>
            </dl>
          </aside>
        </div>
        <div className="software-story-return">
          <RouteAction to="software-case-studies" className="project-story-back">All software case studies</RouteAction>
        </div>
      </div>
    </article>
  );
}

export { BlogPage, ProjectStoryPage, SoftwareStoryPage, GedGOStoryPage, AftermagicStoryPage };

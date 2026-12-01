import { Artwork } from "../components/Artwork";
import { RouteAction } from "../components/RouteAction";
import { SiteNavigation } from "./navigation";

const stages = [
  {
    id: "discover",
    title: "Discover",
    copy: "We learn about your audience, your tools, and the problem you want to solve. Together we agree on the scope and how to judge the result.",
    deliverable: "An agreed project brief",
  },
  {
    id: "design",
    title: "Design",
    copy: "We turn the brief into something your team can review, such as a storyboard, a prototype, or a map of how the workflow will run.",
    deliverable: "A direction your team has reviewed",
  },
  {
    id: "build",
    title: "Build",
    copy: "We produce the campaign, build the application, or connect the automation to your tools. You can review a working version as the details come together.",
    deliverable: "A working version to try",
  },
  {
    id: "review",
    title: "Review",
    copy: "Your team tries the work in the situations it needs to handle. We gather feedback, fix what needs attention, and agree together when it’s ready.",
    deliverable: "An approved release",
  },
  {
    id: "launch",
    title: "Launch and improve",
    copy: "We launch the work and hand over the files, access, and instructions your team needs. We agree on any ongoing support and what to review after launch.",
    deliverable: "Your files, access, and handover guide",
  },
];

function WorkflowPage() {
  return (
    <article className="workflow-page">
      <SiteNavigation light />
      <header className="workflow-wrap workflow-heading">
        <div>
          <p className="workflow-page-name">How we work</p>
          <h1 tabIndex={-1}>From first brief to launch</h1>
        </div>
        <p className="workflow-lede">Work with one team from the first conversation through to a campaign, automation, or application your team can run.</p>
      </header>

      <div className="workflow-wrap">
        <Artwork image="monochrome-motion" className="workflow-cover" sizes="(max-width: 1440px) 92vw, 1320px" eager />
      </div>

      <section id="process" className="workflow-wrap workflow-reader" aria-label="Project process">
        <nav className="workflow-contents" aria-label="Project stages">
          <p>On this page</p>
          <ol>
            {stages.map(({ id, title }) => (
              <li key={id}><RouteAction to={`workflow:${id}`}>{title}</RouteAction></li>
            ))}
          </ol>
        </nav>
        <div id="building" className="workflow-stages">
          {stages.map(({ id, title, copy, deliverable }) => (
            <section id={id} className="workflow-phase" aria-labelledby={`workflow-${id}`} key={id}>
              <h2 id={`workflow-${id}`} tabIndex={-1}>{title}</h2>
              <p>{copy}</p>
              <dl className="workflow-deliverable">
                <dt>You get</dt>
                <dd>{deliverable}</dd>
              </dl>
            </section>
          ))}
        </div>
      </section>
    </article>
  );
}

export { WorkflowPage };

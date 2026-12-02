export const industryPages = {
  retail: {
    name: 'Retail & e‑commerce',
    image: 'industry-retail',
    title: 'Make every order easier to follow.',
    intro: 'Help shoppers find the right products, check their orders, and get answers across the channels they already use.',
    measure: 'Track how quickly shoppers get a useful answer and how often staff need to look up the same order.',
    outcomes: [
      ['A clearer customer journey', 'Make it easier to discover products, ask questions, and place orders.'],
      ['Connected operations', 'Bring customer conversations and everyday workflows into one clear process.'],
      ['Room to grow', 'Build around the channels and systems your team already uses.'],
    ],
    workflowTitle: 'From discovery to delivery',
    workflowIntro: 'Practical improvements across the moments that matter to your customers and your team.',
    workflow: [
      ['Campaigns and content', 'Create product stories and campaign assets for the channels your customers use.'],
      ['Customer support', 'Answer common questions and hand complex enquiries to your team.'],
      ['Orders and operations', 'Connect order information and internal workflows across your tools.'],
    ],
    example: {
      title: 'An order status enquiry',
      steps: [
        ['Receive the question', 'A shopper asks when their order will arrive.'],
        ['Look up the order', 'The assistant checks the latest fulfilment status.'],
        ['Reply or hand over', 'Share the delivery update or route an exception to staff.'],
      ],
    },
  },
  hospitality: {
    name: 'Hospitality & travel',
    image: 'industry-hospitality',
    title: 'Give guests a smoother arrival.',
    intro: 'Turn property enquiries into clearer bookings, answer common guest questions, and keep the front desk in the loop.',
    measure: 'Track how many arrival questions are answered before check-in and how long exceptions wait for staff.',
    outcomes: [
      ['A stronger first impression', 'Show guests what makes your destination or experience worth choosing.'],
      ['Helpful conversations', 'Make it easier to answer common questions and support bookings.'],
      ['A more connected team', 'Give staff the context they need to follow through.'],
    ],
    workflowTitle: 'From discovery to arrival',
    workflowIntro: 'Connect the details behind a smoother experience for guests and staff.',
    workflow: [
      ['Destination stories', 'Create campaigns and content that help guests discover your offering.'],
      ['Enquiries and bookings', 'Help guests find answers and reach the right person when needed.'],
      ['Guest operations', 'Bring booking details and team workflows into a clearer process.'],
    ],
    example: {
      title: 'A pre-arrival enquiry',
      steps: [
        ['Receive the question', 'A guest asks about arriving outside front desk hours.'],
        ['Check the booking', 'Look up the reservation and the property’s arrival instructions.'],
        ['Guide the guest', 'Share the next steps or ask the front desk to follow up.'],
      ],
    },
  },
  realestate: {
    name: 'Real estate',
    image: 'industry-realestate',
    title: 'Turn property interest into viewings.',
    intro: 'Build better listing experiences, gather the details behind each enquiry, and give agents a clear next step.',
    measure: 'Track the time from first enquiry to confirmed viewing and how many requests arrive with enough detail to act.',
    outcomes: [
      ['More compelling listings', 'Present properties with clear creative and useful information.'],
      ['Faster follow-through', 'Help prospective clients find answers and reach the right team.'],
      ['A clearer pipeline', 'Keep enquiry details and next steps together.'],
    ],
    workflowTitle: 'From discovery to viewing',
    workflowIntro: 'Support property teams through the full enquiry journey.',
    workflow: [
      ['Property marketing', 'Build landing pages and campaigns that make listings easier to explore.'],
      ['Enquiry handling', 'Capture questions, qualify interest, and organise follow-ups.'],
      ['Team coordination', 'Connect client information and viewing workflows to your existing tools.'],
    ],
    example: {
      title: 'A viewing request',
      steps: [
        ['Capture interest', 'A buyer requests a viewing from the property listing.'],
        ['Collect the details', 'Confirm the property, preferred times, and how to reach them.'],
        ['Notify the agent', 'Send the request and its context to the agent for confirmation.'],
      ],
    },
  },
  professional: {
    name: 'Professional services',
    image: 'industry-business',
    title: 'Get from client brief to action faster.',
    intro: 'Give clients a clearer way to share what they need, and give your team the context to start work without chasing details.',
    measure: 'Track how long briefs take to reach an owner and how often the team needs a second round of questions.',
    outcomes: [
      ['Clearer communication', 'Help clients find information and connect with the right person.'],
      ['Less repetitive work', 'Streamline routine intake and internal handovers.'],
      ['Better visibility', 'Give teams a shared view of the work in progress.'],
    ],
    workflowTitle: 'From first enquiry to delivery',
    workflowIntro: 'Make client work easier to manage without losing the personal touch.',
    workflow: [
      ['Client discovery', 'Communicate your expertise with clear campaigns and a useful website.'],
      ['Intake and handover', 'Collect project information and guide it to the right team.'],
      ['Delivery and collaboration', 'Connect client portals, knowledge, and project tools around your process.'],
    ],
    example: {
      title: 'A new client brief',
      steps: [
        ['Collect the brief', 'A client explains what they need through an intake form.'],
        ['Prepare a summary', 'Gather the scope, timeline, and questions in one place.'],
        ['Assign the review', 'Route the brief to the team that can assess it.'],
      ],
    },
  },
  growing: {
    name: 'Growing businesses',
    image: 'creative-workspace',
    title: 'Keep up as demand grows.',
    intro: 'Connect your campaigns, enquiries, and follow-ups so more demand doesn’t mean more manual work.',
    measure: 'Track response time, the share of enquiries assigned to an owner, and which campaigns generate useful leads.',
    outcomes: [
      ['A consistent presence', 'Create marketing that makes your business easier to understand.'],
      ['Time back for your team', 'Reduce the routine work that builds up as demand grows.'],
      ['A foundation to build on', 'Connect practical tools around the way your business operates.'],
    ],
    workflowTitle: 'From first idea to everyday work',
    workflowIntro: 'Start where the need is clearest and improve one workflow at a time.',
    workflow: [
      ['Reach your audience', 'Build campaigns, content, and landing pages around a clear goal.'],
      ['Respond to demand', 'Organise customer questions, leads, and follow-ups.'],
      ['Run with clarity', 'Bring important business information into useful tools and dashboards.'],
    ],
    example: {
      title: 'A lead from a campaign',
      steps: [
        ['Capture the enquiry', 'A visitor submits a question from a campaign landing page.'],
        ['Log the lead', 'Record the enquiry and its source in the team’s workspace.'],
        ['Prompt a follow-up', 'Notify the right person with the details they need to reply.'],
      ],
    },
  },
  enterprise: {
    name: 'Enterprise teams',
    image: 'agents-studio',
    title: 'Put AI to work across existing systems.',
    intro: 'Start with a defined workflow, connect approved information, and keep the people responsible for decisions involved.',
    measure: 'Track time to resolution, how often requests need escalation, and whether answers use approved guidance.',
    outcomes: [
      ['A focused starting point', 'Choose workflows with a clear purpose and accountable owners.'],
      ['Connected systems', 'Plan integrations around the tools and information teams already use.'],
      ['Human oversight', 'Keep review and handover part of the workflow.'],
    ],
    workflowTitle: 'From opportunity to operation',
    workflowIntro: 'Bring the right people, information, and systems together around a defined outcome.',
    workflow: [
      ['Find the opportunity', 'Map the work, constraints, and measures that matter to your team.'],
      ['Build and integrate', 'Develop a focused solution that fits your existing environment.'],
      ['Review and improve', 'Test with users, refine the workflow, and plan the next stage.'],
    ],
    example: {
      title: 'An internal support request',
      steps: [
        ['Receive the request', 'An employee submits a question in the service portal.'],
        ['Find approved guidance', 'Retrieve the relevant policy or support article.'],
        ['Route the exception', 'Send requests that need approval to the service owner.'],
      ],
    },
  },
};

export const industryPages = {
  retail: {
    name: 'Retail & e-commerce',
    image: 'industry-retail',
    title: 'Better support for busy stores.',
    intro: 'Help shoppers choose a product, track a delivery, or start a return. Give your team one place to handle the exceptions.',
    workflowTitle: 'Storefront and fulfilment',
    workflow: [
      ['Product launches', 'Create product photography, short videos, and storefront pages for a new range.'],
      ['Orders and returns', 'Answer delivery questions with live order data and send refunds that need approval to your team.'],
      ['Inventory and fulfilment', 'Flag stock discrepancies and delayed orders before they turn into support tickets.'],
    ],
  },
  hospitality: {
    name: 'Hospitality & travel',
    image: 'industry-hospitality',
    title: 'Good service before check-in.',
    intro: 'Help guests choose a stay, find their booking details, and get the right arrival instructions.',
    workflowTitle: 'Bookings and guest service',
    workflow: [
      ['Property marketing', 'Show rooms and experiences with property films, photography, and direct-booking pages.'],
      ['Guest enquiries', 'Answer questions about parking, check-in, and amenities using each property’s own information.'],
      ['Front desk handovers', 'Send late arrivals and special requests to staff with the booking details attached.'],
    ],
  },
  realestate: {
    name: 'Real estate',
    image: 'industry-realestate',
    title: 'From listing to viewing.',
    intro: 'Give buyers and tenants the information they need and help agents follow up while the property is still available.',
    workflowTitle: 'Listings, enquiries, and viewings',
    workflow: [
      ['Property listings', 'Build listing pages around the details people look for, including floor plans, price, and availability.'],
      ['Lead qualification', 'Capture budget, location, and move-in dates before assigning an enquiry to an agent.'],
      ['Viewing requests', 'Offer available times and record confirmed appointments against the right property.'],
    ],
  },
  professional: {
    name: 'Professional services',
    image: 'industry-business',
    title: 'Get a client brief ready to review.',
    intro: 'Collect the requirements and documents your team needs in one place, then send the brief to the right person.',
    workflowTitle: 'Managing client work',
    workflow: [
      ['Client intake', 'Collect deadlines, documents, and project requirements through forms tailored to the service.'],
      ['Document review', 'Summarise submitted files with links back to the source, ready for a specialist to review.'],
      ['Client portals', 'Let clients check progress, approve deliverables, and share files in one place.'],
    ],
  },
  growing: {
    name: 'Growing businesses',
    image: 'creative-workspace',
    title: 'Handle more enquiries with the team you have.',
    intro: 'Connect the campaigns that bring in leads with the tools your team uses to answer and follow up.',
    workflowTitle: 'Leads and follow-up',
    workflow: [
      ['Campaigns and landing pages', 'Build a page and the creative for a new offer, then track where enquiries come from.'],
      ['Enquiry routing', 'Record the source and request in your CRM and assign it to someone who can reply.'],
      ['Sales follow-up', 'Remind owners about unanswered enquiries and show what still needs attention.'],
    ],
  },
  enterprise: {
    name: 'Enterprise teams',
    image: 'studio-conversation',
    title: 'AI that fits the systems you run.',
    intro: 'Connect approved data and existing tools. Set what the assistant can do, who can approve an exception, and what gets recorded.',
    workflowTitle: 'Where AI can help',
    workflow: [
      ['Employee support', 'Answer policy questions from current internal documents and link each answer to its source.'],
      ['Document intake', 'Extract fields from invoices and forms, check them against existing records, and flag discrepancies for review.'],
      ['Service operations', 'Identify repeat requests, route exceptions to the responsible team, and keep the decision in the service record.'],
    ],
    example: {
      title: 'An employee asks for software access',
      steps: [
        ['Check the policy', 'Look up the approved software catalogue and the rules for the employee’s role.'],
        ['Prepare the request', 'Create a service desk ticket with the software name, business reason, and link to the relevant policy.'],
        ['Leave access with IT', 'Route the ticket to the designated approver. IT decides whether to grant access and records the decision.'],
      ],
    },
  },
};

// Orsen Labs: enrich only SEO service and article entries, preserving original layout.
// Safe to run repeatedly; do not replace user content or add sections/buttons.
export const enrichment = {
  "ai-voice-agents": [
    "For a retailer, for example, the assistant can check approved opening hours, ask what product a caller wants and record a callback request. For a hotel it might collect dates and party size before handing the booking to staff. Define exactly which actions are permitted, and never let the model guess stock or availability.",
    "Plan the phone number, call routing, supported languages and data fields before choosing a provider. In Sri Lanka, confirm local telephone-number availability and Sinhala, Tamil or English speech quality during a test call. The integration should retain the caller's reference number and route work to the right person.",
    "Build a short test set covering ordinary calls, noisy audio, difficult pronunciations, requests to speak to a human and outages. Record the result of each test, review failure patterns and use a defined fallback when the answer cannot be confirmed. Agree on data collection, consent and retention with the business.",
    "Estimate monthly usage by multiplying expected calls by average connected minutes, then by the applicable provider rates. Add telephony, integration maintenance and support. Ask for a quote that lists these components separately so you can compare a pilot against the cost of the current process."
  ],
  "whatsapp-automation": [
    "Start with the conversations that repeat most often: product availability, order status, opening hours, appointment requests and delivery questions. Each one should have a clear answer source and an escalation rule. A business should remain able to respond manually through its agreed messaging workflow.",
    "A typical workflow receives an incoming message, identifies the intent, checks a permitted customer or order record, sends a response and records the outcome. Integrate only with systems that provide authorized access; if an order cannot be found, ask for the missing reference or transfer the conversation.",
    "Separate service conversations from outbound marketing. Confirm the applicable WhatsApp Business Platform messaging rules, customer consent and template requirements before launch. Avoid bulk unsolicited messages; ensure customers can opt out where required and staff can take over a conversation.",
    "Begin with one queue, such as support or booking. Test the most common intents, mismatched order references and requests in each supported language. Review conversation outcomes and response quality before expanding to more departments. Platform and message charges depend on the selected provider and usage."
  ],
  "ai-video-production": [
    "Separate concept development from production: agree on the audience, message, visual direction, product details and call to action. Prepare a storyboard or shot list, then generate and edit only the approved shots. That creates a clear review point before investing in the final sequence.",
    "Plan outputs for the actual distribution channel: vertical short-form creative for social feeds, landscape versions for websites or presentations, and square or alternate cuts where needed. Include sound, subtitles, brand-safe typography and product visibility in the original brief rather than cropping an unsuitable master.",
    "Provide approved brand assets, product references and any required talent or voice permissions. Verify the final visuals against the actual product, especially packaging, logos, text and demonstrations. Establish who approves factual claims and what usage rights the final files include.",
    "To scope a video, specify the intended duration, number of versions, aspect ratios, source assets, voice and language requirements, revision rounds and delivery format. For a paid campaign, creative variations should test a defined hook or message rather than simply changing the visual style."
  ],
  "ai-ugc-ads": [
    "A creator-style ad can introduce a problem, demonstrate a product and close with an action in a short sequence. Use accurate product footage or approved reference images where the product is central. Write dialogue for the intended audience, not a generic script that could describe any brand.",
    "Test one meaningful variable at a time, such as the opening hook, pain point, demonstration or offer. Record the audience, version and campaign objective so the results remain comparable. Where the client supplies campaign data, review metrics such as hold rate, click-through rate and conversion performance.",
    "Do not present a fictional AI character as a genuine customer or fabricate a testimonial. A brand can use creator-style storytelling while clearly distinguishing demonstration, dramatization and real customer experience. Review advertising platform policies and disclosure requirements for the intended market.",
    "Prepare a brief with the product, audience, approved benefits, offer, references, deliverables and review process. For multilingual creative, adapt the script and delivery to the audience rather than simply translating the words. Review pronunciation, lip synchronization and product accuracy before delivery."
  ],
  "web-development": [
    "Define the main journey before drawing screens: for a service business it often starts with a visitor comparing an offering and ends with an inquiry; for e-commerce it may end with a purchase. Use clear navigation, responsive layouts, descriptive page titles and useful product or service information.",
    "Custom applications can connect forms, customer records, bookings, inventory and dashboards. Identify the source of truth for each record, permitted user roles and how updates are reconciled when a system is unavailable. Build an integration only when its benefit justifies the maintenance it introduces.",
    "Include keyboard access, mobile readability, secure forms, sensible loading behavior, crawlable public pages and error handling in the acceptance checklist. Test the website's most important actions on real device sizes and ensure no essential content depends on a fragile animation or interaction.",
    "A practical project brief covers the target customer, key screens, functions, existing integrations, content responsibilities, launch domain and ownership of the code. Agree on how the site will be hosted and maintained after launch. For a Sri Lankan business serving customers internationally, consider language, payment and support needs early."
  ],
  "business-process-automation": [
    "Document the existing process first: where a request enters, who checks it, which information is copied and how the work is marked complete. Choose a narrow workflow that is frequent, predictable and measurable. Avoid automating a process before fixing unclear ownership or inconsistent data.",
    "An example is moving a website lead into an approved CRM, assigning a responsible employee and recording the notification outcome. Another is sending a booking confirmation after checking availability. Each connected tool should have the appropriate access permissions and a documented source of truth.",
    "Decide what should happen when a record is missing, a request is duplicated or a connected service fails. Provide retries, an error log, notifications and a manual recovery path appropriate to the process. Never treat a successful automation run as proof that the business outcome was correct.",
    "Measure the current number of requests, average handling time, rework and response delay before a pilot. Compare the same metrics after launch, including exceptions and staff feedback. Use the findings to decide whether the next workflow is worth automating rather than expanding purely because a tool is available."
  ],
  "enterprise-ai-integration": [
    "Define the outcome and people responsible for it. An enterprise pilot might assist an internal support team with approved documentation, classify incoming requests or summarize a queue. Choose an activity with an existing baseline and a clear boundary around what the AI can do.",
    "Inventory the systems and knowledge sources involved, including the permissions, update frequency and account ownership for each connection. Use the smallest necessary access and keep actions that affect customers or financial records subject to appropriate human review. Plan how authorized staff can revoke access.",
    "Evaluate a representative test set before rollout. Include ordinary examples, ambiguous requests, missing knowledge and attempted out-of-scope actions. Review answer quality and failure recovery with process owners, not just whether the model responds quickly or sounds confident.",
    "Start with a limited group and agreed review period. Track adoption, task completion, incorrect outcomes, time spent reviewing answers and the cost of operating the integration. Document the handover, monitoring responsibilities, escalation rules and procedure for changing the system when business requirements evolve."
  ],
  "ai-voice-agent-cost": [
    "A one-time setup quote may include call flow design, integration development, approved knowledge preparation, language testing, deployment and training. Recurring expenses are different: they can include the telephone connection, model and speech services, hosting, monitoring and support. Ask which costs are included and which are usage-based.",
    "For illustration, a business receiving 1,000 connected calls that average three minutes would use about 3,000 connected minutes per month. Multiply that volume by each applicable per-minute rate and add fixed charges. This is a usage example, not an Orsen Labs price or a provider quotation.",
    "Account for calls that need a person, system failures, idle or transferred call time if billed, and periodic quality checks. Ask whether the provider bills differently for inbound and outbound calls or for international telephone numbers. Confirm the cost of local numbers and supported languages before committing.",
    "Share monthly call volume, average duration, supported languages, opening hours, desired actions, existing systems and human escalation needs. Request a pilot with measurable outcomes such as completed requests and accurate routing, then compare the actual usage against the forecast before expanding."
  ],
  "whatsapp-customer-support-automation": [
    "Read a representative sample of customer conversations and group them by intent. Start with questions that have stable, approved answers rather than requests that need negotiation or personal judgment. Identify how the conversation currently ends: an answer, booking, order update or staff callback.",
    "Sketch the workflow from message receipt to resolution. For a delivery-status question, for example, request the minimum identifier, look up the authorized order record and reply only with information that can be confirmed. If the record does not match, ask for clarification instead of inventing an answer.",
    "Provide a clear route to a staff member when a customer asks for one, when a reply is uncertain or when a process cannot be completed. The handoff should include the conversation summary and open task, without unnecessarily copying sensitive data. Test availability outside business hours.",
    "Before launch, record a baseline for response time, unresolved messages and average handling time. After launch, compare the same measures and review a sample of conversations for accuracy. Continue to monitor opt-outs, customer complaints, fallback rates and the quality of human escalations."
  ],
  "hotel-booking-automation": [
    "Create a list of routine questions such as check-in times, breakfast, parking, room types and amenity availability. Keep answers tied to the property's approved information, with a process for changing seasonal rates, policies or service hours. Avoid promising a room unless availability is confirmed.",
    "A booking workflow can collect dates, guest count and room preference, check the authorized reservation system, and direct the guest to the appropriate completion step. When rates or availability are not accessible, create a staff inquiry with the collected details rather than issuing a false confirmation.",
    "Prepare scenarios for changes, late arrivals, cancellations, accessibility requests and payment questions. Define which can be answered automatically and which require the reservations team. A guest must be able to reach staff for exceptional or sensitive situations, even when the normal process is automated.",
    "Compare pre-launch response times and missed inquiries with pilot results, including incorrect answers and unresolved bookings. Ask staff to review the guest experience in each supported language. A useful automation should reduce repeated work while keeping the hotel's actual policies and service quality intact."
  ],
  "real-estate-ai-automation": [
    "Begin with the inquiry form or messaging channel where leads actually arrive. Capture the preferred property type, area, budget range and contact preference only when relevant. Give each inquiry a reference so the agency can follow up without losing its source or repeatedly asking for the same details.",
    "Keep property listings tied to the agency's approved inventory or CRM. A property assistant should not invent prices, availability, amenities or ownership information. If a listing has been removed or cannot be confirmed, offer a staff follow-up or direct the customer to an updated listing.",
    "Route inquiries to the correct agent based on the property or agreed territory and record the next step. For viewing requests, use confirmed appointment availability and send a reminder only where permitted. If a buyer needs advice about a contract or financing, hand the request to an appropriate person.",
    "Track how many inquiries are captured, how quickly agents respond, how many appointments are confirmed and how often automation fails to route a request. Review lead quality and staff workload over the same period, rather than assuming that more messages automatically mean more sales."
  ],
  "ai-ugc-vs-traditional-production": [
    "Use creator-style content when the campaign calls for a direct, relatable explanation of a problem or product. Traditional production can be preferable when authentic locations, physical demonstrations, real participants or complex practical shots are essential. A campaign may also combine the two approaches.",
    "Evaluate the risk of misleading viewers. An AI-generated spokesperson should not pretend to be a verified purchaser, and synthetic product visuals must be checked against the real item. Real footage may be necessary for claims that depend on showing a genuine experience or test result.",
    "Compare the full scope: concept, number of shots, talent and asset permissions, brand references, voice, music licensing, approvals and distribution rights. Neither method automatically removes the need for creative direction, review or responsible disclosure where required.",
    "Select a small set of creatives with comparable campaign objectives and test them under similar conditions. Record production time, cost and creative quality alongside advertising results if available. The best workflow is the one that produces the required truthful message and performs against the stated goal."
  ],
  "integrate-ai-existing-business-systems": [
    "Choose a defined business process before selecting an AI model. Map the trigger, inputs, decisions, approved actions, owner and expected output. For example, an internal support assistant can answer routine questions from approved policies while sending unresolved requests to the service team.",
    "Identify the systems of record, who is authorized to read or update them, and how information is validated. Keep API permissions limited to the task and avoid connecting unrelated databases. Define what happens when the source record is missing or contradictory.",
    "Create representative tests covering common tasks, exceptions and out-of-scope requests. Begin with read-only or human-reviewed actions where possible and compare the output with the expected result. Add logging and a way to stop or reverse a workflow before enabling unattended operation.",
    "Compare task completion, response accuracy, review time, operating costs and exceptions with the original process. Review failures with the system owner and adjust the scope before adding more actions. Document the integration and nominate a person responsible for continued monitoring."
  ],
  "custom-software-vs-off-the-shelf": [
    "Write down required workflows, user roles, integrations, reporting, approvals and operational constraints before comparing products. Separate essential requirements from preferences. A standard tool may be suitable when the process can adapt to it, but an important missing capability might justify a custom component.",
    "Compare the total cost rather than just the initial price: configuration, licenses, migration, integration, training, support and the cost of changes over time. A custom build offers control over the workflow, but it also creates a responsibility to maintain the application and its dependencies.",
    "Ask how user access, backups, updates, security fixes and data exports will be handled. Check whether the chosen approach supports existing tools and who owns the code or data. Make a contingency plan for a supplier change or a failed integration.",
    "Pilot one important journey with the people who use it daily. Compare a configured standard tool and a custom prototype against the same acceptance criteria where practical. Record what worked, the unresolved requirements and the ongoing responsibilities before deciding on the larger investment."
  ]
};
export const socialImages = {
  "ai-voice-agents": "/images/agents-studio-1024.webp",
  "whatsapp-automation": "/images/agents-studio-1024.webp",
  "ai-video-production": "/images/creative-film-still-1440.webp",
  "ai-ugc-ads": "/images/creative-film-still-1440.webp",
  "web-development": "/images/retro-office-restored-1440.webp",
  "business-process-automation": "/images/agents-studio-1024.webp",
  "enterprise-ai-integration": "/images/agents-studio-1024.webp",
  "ai-voice-agent-cost": "/images/agents-studio-1024.webp",
  "whatsapp-customer-support-automation": "/images/agents-studio-1024.webp",
  "hotel-booking-automation": "/images/agents-studio-1024.webp",
  "real-estate-ai-automation": "/images/agents-studio-1024.webp",
  "ai-ugc-vs-traditional-production": "/images/creative-film-still-1440.webp",
  "integrate-ai-existing-business-systems": "/images/agents-studio-1024.webp",
  "custom-software-vs-off-the-shelf": "/images/retro-office-restored-1440.webp"
};
export const articleLinks = {
  "ai-voice-agent-cost": [
    "Explore AI voice agent services",
    "/ai-voice-agents"
  ],
  "whatsapp-customer-support-automation": [
    "Explore WhatsApp automation services",
    "/whatsapp-automation"
  ],
  "hotel-booking-automation": [
    "Explore business process automation",
    "/business-process-automation"
  ],
  "real-estate-ai-automation": [
    "Explore automation for real estate",
    "/industries/real-estate"
  ],
  "ai-ugc-vs-traditional-production": [
    "Explore AI UGC advertising",
    "/ai-ugc-ads"
  ],
  "integrate-ai-existing-business-systems": [
    "Explore enterprise AI integration",
    "/enterprise-ai-integration"
  ],
  "custom-software-vs-off-the-shelf": [
    "Explore custom web applications",
    "/web-development"
  ]
};
export function enrichSeoEntries(site){
  if(site?.version!==1 || !Array.isArray(site.entries) || !site.pages) throw new Error('Unsupported CMS document');
  const result=structuredClone(site);
  for(const entry of result.entries){
    if(!/^seo-(service|article)-/.test(entry.id)||!Object.hasOwn(enrichment,entry.slug))continue;
    const sections=enrichment[entry.slug];
    sections.forEach((addition,i)=>{
      const block=entry.blocks.find(b=>b.id===entry.id+'-section-'+i&&b.kind==='text');
      if(!block)throw new Error('Missing expected section '+entry.slug+' '+i);
      if(!block.text.includes(addition))block.text=block.text.trimEnd()+'\n\n'+addition;
    });
    const path=entry.kind==='blog'?'/blog/'+entry.slug:'/'+entry.slug;
    if(!result.pages[path])throw new Error('Missing page '+path);
    if(!result.pages[path].socialImage)result.pages[path].socialImage={src:socialImages[entry.slug]};
    if(entry.kind==='blog'&&Object.hasOwn(articleLinks,entry.slug)){
      const block=entry.blocks.find(b=>b.id===entry.id+'-related'&&b.kind==='button');
      if(!block)throw new Error('Missing related service '+entry.slug);
      const [title,href]=articleLinks[entry.slug];
      if(block.title==='Explore the related service'){block.title=title;block.href=href;}
    }
  }
  // Target the primary local-intent landing page without changing existing headings or layout.
  const local=result.pages['/solutions/agents-automation'];
  if(local?.title==='AI Agents & Business Automation Services | Orsen Labs')local.title='AI Automation Agency in Sri Lanka | Orsen Labs';
  if(local?.description==='Connect customer support, WhatsApp, AI voice agents and business workflows with practical automation and human oversight.')local.description='Orsen Labs designs AI agents, WhatsApp automation, voice assistants and connected workflows for businesses in Sri Lanka and worldwide.';
  const voice=result.pages['/ai-voice-agents'];
  if(voice?.description==='Design AI phone assistants that answer routine questions, capture inquiries and route complex requests to your team.')voice.description='AI voice agents for Sri Lankan businesses: automate routine calls, capture inquiries, route booking requests and hand off complex questions to your team.';
  return result;
}

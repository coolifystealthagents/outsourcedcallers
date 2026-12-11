export type CallingServiceDetail = {
  slug: string;
  title: string;
  description: string;
  audience: string;
  problem: string;
  heroImage: string;
  heroAlt: string;
  scope: string[];
  inputs: string[];
  workflow: { title: string; body: string }[];
  deliverables: string[];
  boundaries: string[];
  qualityControls: string[];
  scenarios: { title: string; body: string }[];
  faqs: { q: string; a: string }[];
  related: string[];
};

const hero = (name: string) => `/aug21-heroes/${name}.png`;

export const commercialHeroDimensions: Record<string, { width: number; height: number }> = {
  [hero('lead-qualification-evidence-strength-scale')]: { width: 1774, height: 887 },
  [hero('inbound-call-message-completeness-standard')]: { width: 1536, height: 1024 },
  [hero('appointment-setting-attendee-context-packet')]: { width: 1693, height: 929 },
  [hero('customer-follow-up-commitment-aging-review')]: { width: 1536, height: 1024 },
  [hero('filipino-caller-brief-version-control')]: { width: 1536, height: 1024 },
  [hero('survey-calling-refusal-capture-standard')]: { width: 1536, height: 1024 },
  [hero('win-back-contact-window-exit-rule')]: { width: 1693, height: 929 },
  [hero('renewal-reminder-objection-routing')]: { width: 1536, height: 1024 },
  [hero('order-confirmation-discrepancy-handoff')]: { width: 1693, height: 929 },
  [hero('database-verification-conflicting-source-review')]: { width: 1536, height: 1024 },
  [hero('call-quality-coaching-example-selection')]: { width: 1693, height: 929 },
  '/optimization/complaint-resolution-calls.webp': { width: 1376, height: 768 },
  '/optimization/customer-payment-reminder-calls.webp': { width: 1376, height: 768 },
  '/optimization/product-launch-announcement-calls.webp': { width: 1376, height: 768 },
};

export const commercialServices: CallingServiceDetail[] = [
  {
    slug: 'outbound-lead-qualification', title: 'Outbound Lead Qualification',
    description: 'Turn an approved prospect list into consistent fit notes and accountable sales handoffs.',
    audience: 'Sales teams with a defined customer profile, a permissioned contact list, and account executives who need usable conversation context.',
    problem: 'Raw dial counts hide whether the right person was reached, what evidence supports fit, and which next action a sales owner accepted.',
    heroImage: hero('lead-qualification-evidence-strength-scale'), heroAlt: 'Lead qualification evidence scale beside a reviewed calling record',
    scope: ['Review released records before dialing', 'Ask approved fit and timing questions', 'Record objections and contact preferences', 'Route qualified conversations to the named sales owner'],
    inputs: ['Approved list with source and suppression status', 'Customer profile and disqualifying conditions', 'Current opening, questions, and objection responses', 'CRM fields, handoff owner, and response target'],
    workflow: [{title:'Release the queue',body:'Check source, purpose, local contact window, suppression status, and record owner before any attempt.'},{title:'Run the conversation',body:'Use the approved opening, ask one question at a time, and distinguish stated facts from caller interpretation.'},{title:'Close the handoff',body:'Save the disposition, evidence, unresolved questions, next owner, and due time in the source of truth.'}],
    deliverables: ['Attempt and conversation ledger', 'Qualification evidence notes', 'Objection and preference log', 'Accepted handoff queue'],
    boundaries: ['Callers do not invent pricing or commercial terms', 'Fit judgment follows the approved criteria', 'Consent questions and sensitive requests go to the owner'],
    qualityControls: ['List source and suppression check', 'Required question sample review', 'CRM note to recording comparison', 'Handoff acceptance reconciliation'],
    scenarios: [{title:'Qualified with an open question',body:'The prospect meets the approved fit conditions but asks about contract terms. The caller records the question and routes it without making a promise.'},{title:'Friendly but outside the profile',body:'The contact is interested but fails a required condition. The caller records the evidence and leaves advancement to the sales owner.'}],
    faqs: [{q:'What counts as a qualified lead?',a:'Your approved criteria define qualification. The caller gathers evidence against those criteria and does not create a new definition during a call.'},{q:'Can callers discuss price?',a:'They may repeat approved information. Discounts, negotiation, custom terms, and commitments remain with an authorized sales owner.'},{q:'How should success be measured?',a:'Review accepted handoffs, note completeness, correct dispositions, contact preferences, and downstream meeting quality alongside conversation volume.'}],
    related: ['appointment-setting','database-verification-calls','call-quality-review'],
  },
  {
    slug: 'inbound-call-handling', title: 'Inbound Call Handling',
    description: 'Answer defined inbound queues, capture complete context, and route each caller to an accountable owner.',
    audience: 'Teams that need dependable first response for routine questions, messages, and transfers during published coverage windows.',
    problem: 'An answered call still fails when identity, urgency, callback details, or the receiving owner disappears between the greeting and the handoff.',
    heroImage: hero('inbound-call-message-completeness-standard'), heroAlt: 'Inbound call message fields arranged for a complete handoff',
    scope: ['Answer with the approved identity and greeting', 'Resolve routine questions from a current knowledge source', 'Capture callback and urgency details', 'Transfer or message according to the routing map'],
    inputs: ['Queue purpose and coverage schedule', 'Greeting and approved knowledge articles', 'Transfer directory and availability states', 'Urgency, privacy, and escalation rules'],
    workflow: [{title:'Identify the call',body:'Confirm the caller, callback route, stated purpose, and any identity step required before discussing account details.'},{title:'Use the routing rule',body:'Answer only from approved material, attempt a transfer when permitted, or prepare a complete message.'},{title:'Confirm ownership',body:'Record the outcome and make sure the receiving person or queue accepts urgent and promised follow up work.'}],
    deliverables: ['Inbound call and disposition log', 'Structured message records', 'Transfer outcome record', 'Urgent exception queue'],
    boundaries: ['No unsupported policy or account advice', 'Callers do not decide clinical, legal, financial, or safety matters', 'Sensitive changes use the client verification path'],
    qualityControls: ['Greeting and identity sample', 'Required message field check', 'Transfer acceptance audit', 'Urgent item response review'],
    scenarios: [{title:'Routine information request',body:'The caller asks for published hours. The specialist answers from the current article and records the resolved outcome.'},{title:'Urgent message without an answer',body:'The intended owner is unavailable. The specialist captures required context and uses the documented urgent fallback rather than guessing.'}],
    faqs: [{q:'Is this a full customer service function?',a:'It can cover a defined first response lane. Complex account actions, policy exceptions, and specialist decisions stay with your team.'},{q:'Can calls be transferred?',a:'Yes, when destinations, availability, context requirements, and a fallback message route are documented.'},{q:'What belongs in a message?',a:'Capture caller identity, verified callback detail, purpose, relevant context, urgency evidence, preferred response window, and receiving owner.'}],
    related: ['reception-overflow','customer-follow-up-calls','call-quality-review'],
  },
  {
    slug: 'appointment-setting', title: 'Appointment Setting',
    description: 'Book qualified conversations with clear purpose, attendee context, and calendar ownership.',
    audience: 'Sales and service teams with explicit booking criteria, controlled calendar access, and owners ready to accept meetings.',
    problem: 'Calendar volume is not useful when meetings lack fit, purpose, correct attendees, or a clean route for reschedules and no shows.',
    heroImage: hero('appointment-setting-attendee-context-packet'), heroAlt: 'Appointment attendee context packet prepared beside a calendar',
    scope: ['Confirm interest and approved booking criteria', 'Offer permitted calendar windows', 'Create events with required context', 'Send approved confirmations and reminders'],
    inputs: ['Qualification and booking rules', 'Calendar access and available meeting types', 'Attendee, duration, and time zone standards', 'Confirmation, reschedule, and no show templates'],
    workflow: [{title:'Establish purpose',body:'Confirm why the contact wants to meet, the required participants, and any unanswered question the owner must address.'},{title:'Place the meeting',body:'Offer only released slots, repeat the time zone, and create the event after the contact confirms.'},{title:'Protect attendance',body:'Send the approved confirmation, monitor changes, and return no shows or exceptions to the named queue.'}],
    deliverables: ['Qualified calendar events', 'Attendee context notes', 'Confirmation and reminder record', 'Reschedule and no show queue'],
    boundaries: ['Callers cannot override calendar rules', 'A booking does not authorize pricing or service promises', 'Qualification exceptions require owner approval'],
    qualityControls: ['Criteria evidence review', 'Date and time zone check', 'Event field completeness', 'Held meeting and owner feedback review'],
    scenarios: [{title:'Correct fit and correct attendees',body:'The caller confirms need, role, timing, and participants, then books an approved slot with a concise context note.'},{title:'Request outside calendar rules',body:'The prospect requests an unavailable format. The caller records the preference and asks the calendar owner to decide.'}],
    faqs: [{q:'Who controls calendar availability?',a:'Your calendar owner defines released slots, meeting types, buffers, and exception rules.'},{q:'Is a booked meeting automatically qualified?',a:'No. Qualification evidence should be visible, and held meeting quality should be reviewed separately from booking volume.'},{q:'Can the caller reschedule meetings?',a:'Yes, within approved windows and rules. Exceptions return to the calendar owner.'}],
    related: ['outbound-lead-qualification','customer-follow-up-calls','call-quality-review'],
  },
  {
    slug: 'customer-follow-up-calls', title: 'Customer Follow-Up Calls',
    description: 'Move approved customer commitments toward a documented answer, next action, or respectful close.',
    audience: 'Customer operations teams with an existing relationship, a defined follow up reason, and owners for unresolved requests.',
    problem: 'Follow up becomes noise when the original commitment, preferred channel, attempt limit, and next owner are missing.',
    heroImage: hero('customer-follow-up-commitment-aging-review'), heroAlt: 'Customer follow up commitments organized by age and owner',
    scope: ["Follow up on approved chatbot handoffs and eligible add-on campaigns using separate scripts, purposes, and dispositions.", 'Call from an approved commitment queue', 'Confirm the reason and current status', 'Capture a customer response or preferred next step', 'Route unresolved requests to the accountable team'],
    inputs: ['Original commitment and source note', 'Customer contact preference and permission state', 'Approved questions and resolution options', 'Attempt cadence, close rule, and owners'],
    workflow: [{title:'Validate the commitment',body:'Check the source, age, customer preference, and whether another team has already resolved the request.'},{title:'Make the follow up',body:'State the purpose, confirm only necessary context, and record the customer answer in their words.'},{title:'Set the next action',body:'Assign an owner and due time, or close the sequence under the approved unreachable or resolved rule.'}],
    deliverables: ['Commitment follow up queue', 'Customer response notes', 'Next action and owner register', 'Unreachable and exception report'],
    boundaries: ['No new promise without authority', 'Complaints and sensitive account requests follow escalation rules', 'Opt outs and channel preferences stop incompatible outreach'],
    qualityControls: ['Commitment source check', 'Attempt cadence audit', 'Next action ownership review', 'Closed sequence sample'],
    scenarios: [{
  "title": "A customer requests a human reply in chat",
  "body": "Before dialing, check the original conversation and whether the contact requested a call. Carry forward the product question and promised callback window. When permission is unclear, route the record to the chat owner for clarification."
}, {
  "title": "An account is eligible for a related add-on",
  "body": "Use the approved product language after confirming the account fits the campaign criteria. Record the customer’s use case and route interest to their account owner. Record a decline without changing the account’s current service."
}, {title:'Customer confirms completion',body:'The specialist verifies the intended outcome, records the confirmation, and closes the queue item with its source.'},{title:'Original promise cannot be met',body:'The specialist acknowledges the request, avoids a replacement promise, and routes it to the owner with a response time.'}],
    faqs: [{
  "q": "What goes into a chatbot follow-up record?",
  "a": "Include the original conversation reference, confirmed contact or permission state, unresolved question, promised response window, and the receiving owner."
}, {
  "q": "Can callers make an upgrade offer?",
  "a": "Use approved offer wording only for eligible accounts. The commercial owner handles terms, negotiations, and any change to the account."
}, {q:'What kinds of follow up can be supported?',a:'Defined post service, document, status, callback, and next step queues can be scoped when the caller has a clear purpose and owner.'},{q:'How many attempts should be made?',a:'Your policy should set the channel, timing, attempt limit, voicemail rule, and close state before launch.'},{q:'Can callers resolve complaints?',a:'They may complete approved routine steps. Remedies, disputes, refunds, and policy exceptions remain with authorized owners.'}],
    related: ['inbound-call-handling','renewal-reminder-calls','order-confirmation-calls'],
  },
  {
    slug: 'event-registration-calls', title: 'Event Registration Calls',
    description: 'Confirm event interest and registration details without losing attendee choices or exception ownership.',
    audience: 'Event teams with an approved invite list, clear attendance options, and a registration source of truth.',
    problem: 'Registration calls create rework when guest details, accessibility requests, consent, and capacity exceptions are recorded inconsistently.',
    heroImage: hero('filipino-caller-brief-version-control'), heroAlt: 'Current event calling brief and registration fields under version control',
    scope: ['Contact the released invitation list', 'Explain approved event facts', 'Capture registration and attendance choices', 'Route capacity and accommodation exceptions'],
    inputs: ['Invite source, audience, and suppression list', 'Current event brief and approved answers', 'Registration fields and attendance options', 'Capacity, accessibility, and escalation owners'],
    workflow: [{title:'Check the invitation',body:'Confirm the correct event, invite source, contact status, and current brief before calling.'},{title:'Record the choice',body:'Capture attendance, required guest details, and communication permission in the registration system.'},{title:'Reconcile the roster',body:'Compare call outcomes with registrations and send unresolved requests to the event owner.'}],
    deliverables: ['Registration outcome ledger', 'Confirmed attendee records', 'Decline and preference notes', 'Event exception queue'],
    boundaries: ['No capacity promise outside released inventory', 'Payment and refund questions go to authorized owners', 'Sensitive accessibility details use the minimum approved fields'],
    qualityControls: ['List and brief version check', 'Registration field validation', 'Roster reconciliation', 'Exception owner confirmation'],
    scenarios: [{title:'Attendee accepts',body:'The caller confirms the event, captures approved registration fields, and repeats the final date and location.'},{title:'Guest or access exception',body:'The caller records only necessary details and routes the request without promising accommodation or extra capacity.'}],
    faqs: [{q:'Can callers take payment?',a:'Only through a separately approved secure process. The normal lane routes payment questions to the designated system or owner.'},{q:'How are declines handled?',a:'Use clear decline and do not contact labels so the event team can distinguish this event response from broader preferences.'},{q:'Can waitlists be supported?',a:'Yes, when order, message, capacity release, and final approval rules are documented.'}],
    related: ['database-verification-calls','customer-follow-up-calls','survey-calling'],
  },
  {
    slug: 'survey-calling', title: 'Survey Calling',
    description: 'Collect responses with neutral wording, honest refusal records, and a reviewable sample process.',
    audience: 'Research, customer experience, and operations teams with approved questions, a defined sample, and a plan for interpreting results.',
    problem: 'Survey data becomes unreliable when callers lead respondents, replace refusals, skip questions, or mix research with selling.',
    heroImage: hero('survey-calling-refusal-capture-standard'), heroAlt: 'Survey refusal and completion states shown in a neutral response record',
    scope: ['Call the released sample', 'Read approved questions and response options', 'Record completes, partials, refusals, and unreachable outcomes', 'Escalate safeguarding or identity concerns'],
    inputs: ['Sample source and eligibility rule', 'Approved questionnaire and introduction', 'Skip logic and response coding guide', 'Consent, refusal, and retry rules'],
    workflow: [{title:'Prepare the sample',body:'Remove ineligible and suppressed records, assign stable identifiers, and confirm permitted contact windows.'},{title:'Administer neutrally',body:'Read the current wording, follow skip logic, and avoid interpreting or improving the respondent answer.'},{title:'Close the response',body:'Apply the honest completion state, retain required notes, and reconcile attempts with the released sample.'}],
    deliverables: ['Attempt level sample ledger', 'Coded response records', 'Refusal and partial completion log', 'Question and exception summary'],
    boundaries: ['Survey calls are not disguised sales calls', 'Callers do not fill missing answers', 'Analysis and policy decisions stay with the research owner'],
    qualityControls: ['Question version check', 'Neutrality sample review', 'Skip logic validation', 'Sample denominator reconciliation'],
    scenarios: [{title:'Partial interview',body:'The respondent stops midway. The caller honors the stop and records a partial response rather than marking a completion.'},{title:'Clarification request',body:'The respondent asks what a question means. The caller uses only the approved clarification and does not steer the answer.'}],
    faqs: [{q:'Can the script change during fieldwork?',a:'Only through controlled approval, versioning, and a clear effective time so responses remain interpretable.'},{q:'How are refusals recorded?',a:'Use a distinct refusal state, honor the applicable stop rule, and never replace the person with an invented response.'},{q:'Who interprets survey findings?',a:'Your research owner evaluates sampling, bias, uncertainty, and meaning. Callers collect under the approved protocol.'}],
    related: ['database-verification-calls','call-quality-review','event-registration-calls'],
  },
  {
    slug: 'win-back-campaign-support', title: 'Win-Back Campaign Support',
    description: 'Contact eligible former customers with controlled offers, suppression checks, and clear return signals.',
    audience: 'Retention teams with a defensible former customer segment, an approved message, and owners for commercial exceptions.',
    problem: 'Win back outreach creates risk when old records, unresolved complaints, opt outs, and unauthorized incentives enter the same queue.',
    heroImage: hero('win-back-contact-window-exit-rule'), heroAlt: 'Win back calling queue with contact windows and exit rules',
    scope: ['Review released former customer records', 'Use the approved return message and questions', 'Capture reason, interest, and objections', 'Route eligible return requests to the owner'],
    inputs: ['Segment definition, source date, and exclusions', 'Suppression and complaint status', 'Approved message, offer, and expiry', 'Outcome labels and return owner'],
    workflow: [{title:'Clean the segment',body:'Remove suppressed, ineligible, unresolved, and stale records before the queue is released.'},{title:'Explore the response',body:'State the reason for contact and record current interest and the customer stated reason without pressure.'},{title:'Route or close',body:'Send eligible interest to the owner or apply the correct no interest, opt out, or unreachable exit state.'}],
    deliverables: ['Released and excluded list record', 'Reason and objection notes', 'Return interest handoffs', 'Suppression and exit log'],
    boundaries: ['Only approved offers may be stated', 'Unresolved complaints return to customer care', 'Opt outs are recorded immediately'],
    qualityControls: ['Eligibility and suppression audit', 'Offer wording sample', 'Exit state review', 'Owner accepted return reconciliation'],
    scenarios: [{title:'Interested with a pricing request',body:'The former customer is open to returning but asks for a custom concession. The caller records interest and routes the request.'},{title:'Prior unresolved complaint',body:'The record shows an open complaint. It is excluded from campaign calling and returned to customer care.'}],
    faqs: [{q:'Who should be excluded?',a:'Exclude applicable opt outs, open complaints, unsuitable segments, unsupported records, and any categories your policy or advisers identify.'},{q:'Can callers negotiate?',a:'No. They can communicate an approved offer and route requests beyond it to an authorized owner.'},{q:'What should campaign reporting include?',a:'Show the released denominator, exclusions, attempts, conversations, current reasons, opt outs, accepted handoffs, and final outcomes.'}],
    related: ['renewal-reminder-calls','customer-follow-up-calls','outbound-lead-qualification'],
  },
  {
    slug: 'renewal-reminder-calls', title: 'Renewal Reminder Calls',
    description: 'Remind customers about upcoming renewals while keeping account and payment decisions with authorized owners.',
    audience: 'Subscription and account teams with reliable renewal dates, approved notices, and a route for account questions.',
    problem: 'A reminder becomes a harmful promise when dates, amounts, cancellation requests, objections, or payment status are unclear.',
    heroImage: hero('renewal-reminder-objection-routing'), heroAlt: 'Renewal reminder objections routed to the correct account owner',
    scope: ['Call approved upcoming renewal records', 'Share approved date and process information', 'Capture intent, questions, and contact preferences', 'Route account, payment, and cancellation requests'],
    inputs: ['Renewal source record and date', 'Approved reminder language and timing', 'Permitted account fields and identity step', 'Objection categories and account owners'],
    workflow: [{title:'Validate the notice',body:'Confirm the account match, renewal date, prior notices, preference, and whether the status has changed.'},{title:'Deliver the reminder',body:'Complete the approved identity step, state permitted facts, and record the customer response.'},{title:'Assign the request',body:'Route billing, terms, cancellation, dispute, and exception questions with a named response target.'}],
    deliverables: ['Renewal reminder attempt log', 'Customer intent and objection notes', 'Account request handoffs', 'Changed status exception queue'],
    boundaries: ['No cancellation or account change without authority', 'No collection of full payment credentials', 'Pricing and contractual interpretation stay internal'],
    qualityControls: ['Record date and status check', 'Identity and disclosure sample', 'Objection route audit', 'Post call account reconciliation'],
    scenarios: [{title:'Simple acknowledgement',body:'The customer confirms awareness. The caller records the response without describing it as a legal acceptance.'},{title:'Cancellation request',body:'The caller captures the request and routes it through the approved account process without claiming the account is cancelled.'}],
    faqs: [{q:'Can the caller renew an account?',a:'Only if a separately approved process grants that authority. The standard reminder lane records intent and routes account action.'},{q:'What if the account status changed?',a:'Stop the reminder, record the mismatch, and send it to the account owner before another attempt.'},{q:'Can payment details be taken by phone?',a:'Use only your approved secure payment process. Callers should not place sensitive credentials in notes.'}],
    related: ['customer-follow-up-calls','win-back-campaign-support','call-quality-review'],
  },
  {
    slug: 'order-confirmation-calls', title: 'Order Confirmation Calls',
    description: 'Confirm essential order details and route discrepancies before fulfillment decisions are made.',
    audience: 'Commerce and fulfillment teams that need a controlled verification step for selected orders or exceptions.',
    problem: 'A confirmation call causes errors when identity, item quantity, address, delivery expectations, and change authority are blurred.',
    heroImage: hero('order-confirmation-discrepancy-handoff'), heroAlt: 'Order confirmation discrepancy prepared for a fulfillment handoff',
    scope: ['Call records released for confirmation', 'Complete the approved identity step', 'Read back permitted order fields', 'Flag discrepancies and requested changes'],
    inputs: ['Order source and release reason', 'Fields permitted for readback', 'Identity, fraud, and privacy rules', 'Fulfillment exception owners and response times'],
    workflow: [{title:'Open the approved order',body:'Confirm the record source, reason for contact, current status, and the minimum fields needed.'},{title:'Read back and compare',body:'Verify identity and confirm each permitted item, quantity, or delivery detail separately.'},{title:'Hold discrepancies',body:'Record the customer words and route changes, suspected fraud, and fulfillment exceptions before release.'}],
    deliverables: ['Confirmation result record', 'Field level discrepancy notes', 'Requested change queue', 'Fulfillment handoff log'],
    boundaries: ['No unapproved order edits', 'No guarantee of inventory or delivery outcome', 'Sensitive payment data is not written into notes'],
    qualityControls: ['Order and person match check', 'Field by field readback sample', 'Discrepancy hold audit', 'Final order state reconciliation'],
    scenarios: [{title:'Order matches',body:'The customer confirms the approved fields. The caller records the result and follows the defined release path.'},{title:'Quantity mismatch',body:'The customer disputes the quantity. The caller records both values and pauses the order for fulfillment review.'}],
    faqs: [{q:'Which details should be confirmed?',a:'Use the smallest approved set needed for the order risk, such as item, quantity, or a masked delivery detail after identity verification.'},{q:'Can callers change an address?',a:'Only under an explicit verified change process. Otherwise they record the request and route it.'},{q:'What if fraud is suspected?',a:'Stop the routine flow and use the named restricted escalation path. The caller should not investigate independently.'}],
    related: ['database-verification-calls','customer-follow-up-calls','call-quality-review'],
  },
  {
    slug: 'database-verification-calls', title: 'Database Verification Calls',
    description: 'Verify selected record fields with a minimal access model and an accountable correction path.',
    audience: 'Data and operations teams with a defined field set, a valid contact reason, and owners for sensitive changes.',
    problem: 'Broad cleanup calls expose unnecessary data and create conflicts when the source, identity check, and final correction authority are unclear.',
    heroImage: hero('database-verification-conflicting-source-review'), heroAlt: 'Conflicting database sources compared before a verified correction',
    scope: ['Work only the approved verification queue', 'Confirm identity before reading saved details', 'Ask one approved field question at a time', 'Record change requests and conflicting evidence'],
    inputs: ['Queue reason, source, and field list', 'Approved identity and masking method', 'Allowed result and change states', 'Data owner, correction, and deletion routes'],
    workflow: [{title:'Limit the view',body:'Open only the released record and fields required for the stated verification purpose.'},{title:'Verify carefully',body:'Complete the approved identity step and capture confirmed, corrected, unknown, or refused for each field.'},{title:'Reconcile the record',body:'Apply only authorized routine updates and send sensitive, duplicate, disputed, or conflicting items to the data owner.'}],
    deliverables: ['Field verification ledger', 'Requested correction record', 'Conflict and duplicate queue', 'Final record review report'],
    boundaries: ['No passwords, security codes, or full payment details', 'Identity, merge, deletion, and consent changes stay with owners', 'Callers do not resolve conflicting sources by assumption'],
    qualityControls: ['Minimum field access review', 'Identity result check', 'Call note to saved field sample', 'Correction approval audit'],
    scenarios: [{title:'Routine contact field',body:'After the approved check, the customer confirms the displayed field. The specialist records its source and result.'},{title:'Conflicting identity evidence',body:'The spoken answer conflicts with the trusted record. The specialist stops and routes the evidence without changing account control.'}],
    faqs: [{q:'What should be verified?',a:'Only fields tied to the documented purpose and released queue. Unrelated customer data should remain hidden.'},{q:'Can every correction be entered immediately?',a:'No. Sensitive, disputed, identity, ownership, merge, deletion, and consent changes should follow owner review.'},{q:'How is quality checked?',a:'Compare the spoken answer or permitted transcript with the source note, result code, changed field, and final record state.'}],
    related: ['order-confirmation-calls','survey-calling','call-quality-review'],
  },
  {
    slug: 'reception-overflow', title: 'Reception Overflow',
    description: 'Protect unanswered call coverage with structured messages, controlled transfers, and urgent fallback routes.',
    audience: 'Small and distributed teams that need overflow or after hours reception without handing over every business decision.',
    problem: 'Overflow coverage fails when callers receive generic messages, blind transfers, or promises from someone without current context.',
    heroImage: hero('inbound-call-message-completeness-standard'), heroAlt: 'Reception message checklist showing owner, urgency, and callback fields',
    scope: ['Answer overflow calls under the business name', 'Use the current directory and routine answer guide', 'Capture complete callback messages', 'Apply transfer and urgent escalation rules'],
    inputs: ['Coverage windows and overflow trigger', 'Greeting, directory, and availability map', 'Message fields and routine knowledge source', 'Urgency examples and fallback contacts'],
    workflow: [{title:'Receive the overflow',body:'Identify the business and gather the caller purpose before selecting a transfer, answer, or message path.'},{title:'Preserve context',body:'Capture callback details, relevant facts, urgency evidence, preferred time, and the intended owner.'},{title:'Complete the route',body:'Confirm a warm transfer or send the structured message to the accepted queue and log the outcome.'}],
    deliverables: ['Overflow call ledger', 'Structured reception messages', 'Transfer acceptance record', 'Urgent escalation report'],
    boundaries: ['No claim that an unavailable person is present', 'No unsupported advice or business commitment', 'Emergencies use the client approved instruction'],
    qualityControls: ['Greeting and business identity check', 'Message completeness sample', 'Warm transfer context audit', 'Urgent response reconciliation'],
    scenarios: [{title:'Routine callback message',body:'The intended person is busy. The receptionist captures the required details, repeats them, and assigns the message correctly.'},{title:'Possible urgent issue',body:'The caller gives evidence matching the urgent rule. The receptionist uses the fallback path and does not diagnose the issue.'}],
    faqs: [{q:'How is overflow different from inbound support?',a:'Overflow focuses on coverage, basic information, routing, and messages. A broader inbound lane may own more defined resolutions.'},{q:'Can the receptionist make warm transfers?',a:'Yes, when the receiving destination, context introduction, acceptance rule, and fallback are documented.'},{q:'How are urgent calls handled?',a:'Use concrete examples, a contact order, response window, and fallback. The receptionist applies the rule rather than judging the underlying matter.'}],
    related: ['inbound-call-handling','customer-follow-up-calls','call-quality-review'],
  },
  {
    slug: 'call-quality-review', title: 'Call Quality Review',
    description: 'Review calls, notes, outcomes, and handoffs against an approved scorecard and correction loop.',
    audience: 'Calling leaders who need consistent evidence about accuracy, customer treatment, records, and escalation discipline.',
    problem: 'Quality programs become subjective when reviewers score tone alone, use different samples, or ignore the final CRM and handoff state.',
    heroImage: hero('call-quality-coaching-example-selection'), heroAlt: 'Call quality samples selected for a consistent coaching review',
    scope: ["Reconcile approved call outcome records to subsequent funnel stages and keep unanswered, booked, held, and accepted outcomes distinct.", 'Select calls under an approved sampling plan', 'Score current criteria with cited evidence', 'Compare conversations with notes and outcomes', 'Route defects and coaching examples'],
    inputs: ['Recording and review permissions', 'Scorecard, critical rules, and examples', 'Sampling method and queue population', 'Correction owners and coaching cadence'],
    workflow: [{title:'Select the sample',body:'Use the approved population and method so completed, failed, exceptional, and transferred calls can be represented.'},{title:'Review the evidence',body:'Score the conversation, required disclosures, note, disposition, and final handoff against current criteria.'},{title:'Close the correction',body:'Calibrate disputed scores, assign corrections, and verify that repeat defects change the brief or coaching plan.'}],
    deliverables: ['Call level scorecards', 'Evidence and defect register', 'Calibration notes', 'Coaching and correction queue'],
    boundaries: ['Review access follows recording and privacy rules', 'Reviewers do not invent policy from one call', 'Managers own employment and disciplinary decisions'],
    qualityControls: ['Sample population reconciliation', 'Reviewer calibration', 'Evidence citation check', 'Correction closure review'],
    scenarios: [{
  "title": "A booking is counted twice in the funnel",
  "body": "A follow-up call rebooks a meeting after the original contact cancels. Link both events to the same lead, keep the history intact, and mark only the held meeting under the agreed reporting rule."
}, {title:'Polite call with a bad record',body:'The conversation sounds helpful, but the disposition and next owner are wrong. The review scores the operational defect, not tone alone.'},{title:'Repeated unclear script step',body:'Several callers miss the same requirement. The pattern is routed for instruction design review as well as coaching.'}],
    faqs: [{
  "q": "Can we use call dispositions to report the lead journey?",
  "a": "Yes. Agree identity and stage definitions first, then link calls, handoffs, bookings, and sales acceptance by the CRM record. Report incomplete follow-through explicitly instead of inferring outcomes."
}, {q:'How many calls should be reviewed?',a:'Choose a defensible sample based on volume, risk, queue states, new work, and known exceptions rather than one fixed number.'},{q:'Should reviewers score tone?',a:'Tone can be one criterion, but accuracy, disclosure, note quality, outcome coding, and handoff completion also need evidence.'},{q:'What is calibration?',a:'Reviewers score the same examples, compare reasoning, resolve ambiguous criteria, and record the agreed interpretation before broader scoring.'}],
    related: ['outbound-lead-qualification','inbound-call-handling','appointment-setting'],
  },
  {
    slug: 'complaint-resolution-calls', title: 'Complaint Handling Calls',
    description: 'Give customer complaints a documented first response, clear escalation owner, and a record of what the customer was told.',
    audience: 'Customer operations teams with a defined complaint queue, a written remedy policy, and an owner for escalated cases.',
    problem: 'A customer who has already explained the problem should not need to repeat the story to every team. Keep the original concern, the customer’s requested outcome, and the approved next step in one case record.',
    scope: [
      'Record the complaint as the customer describes it and tighten the timeline using approved case history.',
      'Use the approved acknowledgment and de-escalation language. Carry out routine remedies only when the policy and role allow them.',
      'Assign unresolved requests to the owner who can make a decision and arrange any approved callback.',
    ],
    inputs: [
      'Complaint categories, urgency rules, and approved acknowledgment language',
      'Case history and verification steps for discussing account details',
      'Refund and remedy authority, escalation destinations, and callback expectations',
    ],
    workflow: [
      {title:'Read the existing case', body:'Check open tickets, prior promises and customer contact preferences before responding.'},
      {title:'Record the requested outcome', body:'Separate what the customer says happened, what the records show, and what they want to happen next. Escalate under the approved urgency rule.'},
      {title:'Track the owner’s disposition', body:'Record the decision owner and promised response window. Confirm accepted ownership before closing the calling task.'},
    ],
    deliverables: [
      'A case note with the complaint, timeline, prior commitments, and requested resolution',
      'A callback or escalation record with owner and deadline',
      'A review sample of repeated issues and unresolved cases',
    ],
    boundaries: [
      'Your authorized lead approves refunds, credits, and policy exceptions.',
      'Urgent or sensitive complaints follow your specialist route.',
      'The call record distinguishes an acknowledgment from a resolution.',
    ],
    qualityControls: [
      'Review customer language and case summaries for accuracy.',
      'Check promised callbacks against open records.',
      'Sample remedy wording against the policy version in use.',
    ],
    scenarios: [
      {title:'A late order with a prior promise', body:'The customer says a refund was promised. The caller finds an earlier note that only promised a review, acknowledges the confusion, and sends the case to the refund owner with both records.'},
      {title:'A second call for an unresolved problem', body:'The caller locates the open case, adds the new impact information, and checks the escalation date instead of opening a separate complaint.'},
    ],
    faqs: [
      {q:'Can a caller approve a refund?', a:'Your remedy policy defines any routine steps callers may execute. Exceptions and refund decisions outside that written policy go to the authorized owner.'},
      {q:'How is a second complaint call handled?', a:'Check for an open case before adding a new record. Capture any new evidence, retain earlier promises, and update the owner and callback instructions as needed.'},
      {q:'What should we review after launch?', a:'Sample case summaries, escalation acceptance, and due callbacks. Compare the outcome communicated to customers with the action the case owner accepted.'},
    ],
    related: [
      'inbound-call-handling',
      'customer-follow-up-calls',
      'call-quality-review',
    ],
    heroImage: '/optimization/complaint-resolution-calls.webp',
    heroAlt: 'A customer support professional at a phone desk',
  },
  {
    slug: 'customer-payment-reminder-calls', title: 'Customer Payment Reminder Calls',
    description: 'Run approved invoice reminder calls and route payment questions, disputed balances, and account exceptions to the billing team.',
    audience: 'Billing teams with approved business invoice reminders, a current account ledger, and a clear route for disputes.',
    problem: 'An invoice reminder can go wrong if the balance changed overnight or someone already disputed it. Start with the current ledger status and verify who is authorized to discuss the invoice before sharing details.',
    scope: [
      'Call approved invoice contacts in the permitted contact window and under the latest reminder script.',
      'Record a stated payment date, requested invoice copy, reported payment, or dispute with the appropriate disposition.',
      'Send reports of payment or disputes to billing for verification and pause further contact under the client’s rules.',
    ],
    inputs: [
      'Authorized invoice queue with statuses and permitted contacts',
      'Approved wording, verification steps, contact cadence and stop rules',
      'Secure payment route and dispute, payment, and escalation owners',
    ],
    workflow: [
      {title:'Release the day’s invoice queue', body:'Exclude paid, disputed, or suppressed records according to the client’s instructions and check for recent payments.'},
      {title:'Use approved reminder wording', body:'Identify the purpose after completing the verification step. Record the customer’s response as stated and provide approved billing directions.'},
      {title:'Hand the record back to billing', body:'Document the invoice, verified contact, outcome, and next owner. Separate an expected payment date from a payment confirmed in the ledger.'},
    ],
    deliverables: [
      'Attempt and outcome log with invoice references',
      'A separate list of disputed, paid-as-reported, and unreachable records',
      'Follow-up queue with stated dates and accountable owners',
    ],
    boundaries: [
      'Billing owns settlement terms, credits, disputes and collection decisions.',
      'Callers use approved payment routes and keep credentials out of call notes.',
      'Authorized client owners determine the permitted audience and contact rules.',
    ],
    qualityControls: [
      'Check the current balance and prior attempts before calling.',
      'Compare the disposition with the call note and pause code.',
      'Send conflicts between reported payment and the ledger to billing.',
    ],
    scenarios: [
      {title:'A customer reports a transfer', body:'Record the reported payment date and reference, stop further reminders under the policy, and hand the item to billing to verify receipt.'},
      {title:'A customer disputes a freight charge', body:'Capture the line in question and the customer’s explanation. Leave the amount as recorded and link the dispute to the billing owner.'},
    ],
    faqs: [
      {q:'What happens when a customer disputes the balance?', a:'The caller records the affected invoice or line and uses your approved pause and routing rule. Billing reviews the evidence and decides the next action.'},
      {q:'Can callers record a promised payment date?', a:'Yes, when the script permits it. Label it as a stated date and let billing confirm any receipt or payment plan in the system of record.'},
      {q:'How do calls avoid duplicating an email reminder?', a:'Use a shared activity record and an agreed cadence across channels. Review the latest invoice status and previous attempts before calling.'},
    ],
    related: [
      'customer-follow-up-calls',
      'order-confirmation-calls',
      'renewal-reminder-calls',
    ],
    heroImage: '/optimization/customer-payment-reminder-calls.webp',
    heroAlt: 'Colleagues reviewing a calling worklist at a support desk',
  },
  {
    slug: 'product-launch-announcement-calls', title: 'Product Launch Announcement Calls',
    description: 'Use client-approved launch calls to explain availability, capture interest, and hand relevant follow-up to the sales or account owner.',
    audience: 'Sales and account teams with a defined release, approved customer or prospect lists, and trained owners for questions and demos.',
    problem: 'Launch calling works best when each audience gets the right message and the receiving team sees what the contact asked about. Timing and permissions matter when different cohorts gain access at different points.',
    scope: [
      'Check the released audience, contact permissions, and current launch script.',
      'Explain the update using the approved materials and record specific questions, interest, and follow-up preferences.',
      'Route approved demo requests and relevant objections to the correct sales or account owner.',
    ],
    inputs: [
      'Audience source, eligibility criteria, and authorized call windows',
      'Dated launch script, supported product details, and escalation map',
      'Demo booking rules, CRM dispositions, and responsible account owners',
    ],
    workflow: [
      {title:'Release the right audience', body:'Label each list by product eligibility and script version. Exclude suppressed contacts and anyone outside the approved cohort.'},
      {title:'Confirm the reason to follow up', body:'Use the approved opening and ask which part of the release matters. Record interest, uncertainty, or a decline as separate outcomes.'},
      {title:'Send a usable handoff', body:'Attach the topic, stated need, selected next step, and relevant eligibility information so the owner knows what was discussed.'},
    ],
    deliverables: [
      'Launch outreach ledger with eligibility and current script version',
      'Interested-contact notes with the product detail or question they raised',
      'Demo requests and unresolved questions assigned to receiving owners',
    ],
    boundaries: [
      'Product owners approve launch facts, rollout dates and claims.',
      'Sales owns pricing, discounts, and custom terms.',
      'Caller outreach follows the client’s approved contact and suppression rules.',
    ],
    qualityControls: [
      'Review contact eligibility before dialing.',
      'Keep interest, qualified follow-up, and accepted demos as distinct outcomes.',
      'Sample notes after a launch-script revision to make sure the new wording was used.',
    ],
    scenarios: [
      {title:'A customer asks about a feature outside their plan', body:'The caller records the feature and current plan, uses the approved availability language, and hands the question to the account owner for a qualified answer.'},
      {title:'A prospect asks for a demonstration', body:'Capture the requested use case and intended attendees. Book only under approved rules or assign the request to the sales owner with a callback preference.'},
    ],
    faqs: [
      {q:'Can callers quote launch pricing?', a:'They can repeat current, approved information when the script allows it. Custom quotes, discounts, and rollout commitments stay with the authorized team.'},
      {q:'How do we handle different release dates by audience?', a:'Label the release cohorts and give each an effective script date. Hold contacts whose availability is uncertain and route questions to the release owner.'},
      {q:'What evidence does sales receive?', a:'The product or use case discussed, stated interest, any unanswered question, the contact’s follow-up preference, and the agreed next step, with the CRM record linked.'},
    ],
    related: [
      'outbound-lead-qualification',
      'appointment-setting',
      'customer-follow-up-calls',
    ],
    heroImage: '/optimization/product-launch-announcement-calls.webp',
    heroAlt: 'A caller using a phone at an office workstation',
  },
];

export const serviceBySlug: Record<string, CallingServiceDetail> = Object.fromEntries(
  commercialServices.map(service => [service.slug, service]),
);

export function getServiceBySlug(slug: string): CallingServiceDetail | undefined {
  return commercialServices.find(service => service.slug === slug);
}

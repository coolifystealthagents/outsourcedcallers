export const aug11BlogPosts: Array<{slug:string; title:string; excerpt:string; minutes:number; published:string}> = [






















];

export function makeAug11Detail(post: typeof aug11BlogPosts[number]) {
  return {
    published: post.published,
    mainKeyword: post.title,
    summary: `${post.title} helps a Filipino caller keep the conversation focused, capture the customer’s answer accurately, and make the next decision easy for the business owner to review.`,
    takeaways: ['Begin with the reason for contact and the approved record context.', 'Ask only the questions needed for the stated outcome.', 'Write the customer’s answer in plain language and label uncertainty.', 'Pause for identity concerns, sensitive requests, complaints, or unapproved commitments.', 'End with one clear next action, owner, and due point.'],
    decisionTable: [
      { lane: 'Before the call', caller: 'Checks the purpose, record, approved fields, and contact preference.', owner: 'Defines the audience, answer limits, and escalation path.', measure: 'The call has a stated reason' },
      { lane: 'During the call', caller: 'Uses short questions, listens carefully, and records the answer.', owner: 'Provides approved wording and decides what may be promised.', measure: 'The note matches the conversation' },
      { lane: 'Unclear request', caller: 'Stops, records the request neutrally, and routes it.', owner: 'Decides the response, account change, or follow-up.', measure: 'No guess becomes a commitment' },
      { lane: 'After the call', caller: 'Chooses one result and writes the next action.', owner: 'Reviews exceptions and confirms the responsible person.', measure: 'The handoff is actionable' },
    ],
    planningBands: [
      { label: 'Purpose', value: 'Clear', note: 'One reason per call' },
      { label: 'Questions', value: 'Needed', note: 'Keep the scope small' },
      { label: 'Result', value: 'Specific', note: 'Avoid vague notes' },
      { label: 'Next step', value: 'Owned', note: 'Add a due point' },
    ],
    sections: [
      { heading: 'Open with the reason for contact', paragraphs: [`A caller can use ${post.title.toLowerCase()} to explain the purpose before asking for details. Name the business, give the short reason, and ask whether this is a suitable time to continue. A clear opening gives the customer a fair chance to participate or decline.`, 'Keep the opening matched to the record. Do not add a claim, offer, deadline, or account detail that was not approved for this conversation.'] },
      { heading: 'Capture the answer, not an interpretation', paragraphs: ['Good notes preserve the customer’s words in a concise form and distinguish confirmed information from an assumption. Record what was answered, what was declined, and what still needs checking.', 'When the customer asks a question outside the approved answer, note the question and route it to the named owner. A careful handoff is more useful than a confident guess.'] },
      { heading: 'Make stop points visible', paragraphs: ['Identity concerns, opt-out requests, complaints, sensitive account changes, and unusual commitments deserve a visible stop point. The caller can record the request without deciding it.', 'Use a neutral result label and state who should respond. This protects the customer’s context and gives the owner enough information to act without replaying the whole call.'] },
      { heading: 'Review for usefulness', paragraphs: ['A manager reviewing a call should be able to answer four questions: why did we call, what did the customer say, what remains unresolved, and who owns the next action?', 'Check a small sample for accurate context, respectful language, complete notes, and clean handoffs. These signals matter more than raw attempt totals.'] },
    ],
    scripts: [{ title: 'Opening', text: 'I am calling about the item noted in our records. I will keep this brief and ask only what is needed for this request.' }, { title: 'Pause point', text: 'I want to make sure this is handled correctly. I will record your request and send it to the person who can review the next step.' }],
    workflow: [{ step: '1', title: 'Prepare', text: 'Confirm the purpose and the approved record context.' }, { step: '2', title: 'Ask', text: 'Use short questions and listen for the answer.' }, { step: '3', title: 'Record', text: 'Write the result and any unanswered question.' }, { step: '4', title: 'Route', text: 'Send sensitive or unclear matters to the named owner.' }, { step: '5', title: 'Close', text: 'State the next action and responsible person.' }],
    faqs: [{ q: 'What if the customer asks for an answer outside the caller’s scope?', a: 'Record the question accurately, explain that it needs review, and route it to the named owner without making a promise.' }, { q: 'What makes a call note useful?', a: 'It connects the reason for contact, the customer’s answer, the result, unresolved detail, next action, owner, and due point.' }],
    related: [{ label: 'Appointment setting service', href: '/services/appointment-setting' }, { label: 'Customer follow-up service', href: '/services/customer-follow-up-calls' }, { label: 'Call quality review service', href: '/services/call-quality-review' }],
    sources: [{ name: 'FCC Telephone Consumer Protection Act guidance', url: 'https://www.fcc.gov/general/telemarketing-and-telephone-consumer-protection-act' }, { name: 'FTC business guidance on data security', url: 'https://www.ftc.gov/business-guidance/privacy-security/data-security' }],
  };
}

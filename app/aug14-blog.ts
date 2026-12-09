type Aug14Seed = readonly [slug: string, title: string, excerpt: string, published: '2026-08-14', focus: string, angle: string, example: string];

const seeds: readonly Aug14Seed[] = [






















];

export const aug14BlogPosts = seeds.map(([slug, title, excerpt, published, focus, angle, example]) => ({
  slug, title, excerpt, published, focus, angle, example,
}));

export function makeAug14Detail(post: typeof aug14BlogPosts[number]) {
  return {
    published: '2026-08-14',
    mainKeyword: post.title,
    metaLabel: 'Philippines staffing blog',
    directAnswerHeading: `How to handle ${post.focus} well`,
    summary: `${post.title} works when the conversation stays focused on ${post.angle}. The Filipino caller records what the person actually says, keeps uncertainty visible, and routes decisions that belong to the business owner.`,
    takeaways: [
      `Define the purpose of ${post.focus} before the call begins.`,
      'Use only the approved context and questions needed for that purpose.',
      'Separate a confirmed answer, a request, a refusal, and an unresolved point.',
      'Stop for identity uncertainty, sensitive information, opt-outs, complaints, or unapproved commitments.',
      'Close with one result, one next action, one owner, and a realistic reply point.',
    ],
    decisionTable: [
      { lane: 'Purpose', caller: `Explains the reason for the ${post.focus} in plain language.`, owner: 'Defines the approved audience, wording, and intended result.', measure: 'The reason is clear before questions begin' },
      { lane: 'Evidence', caller: 'Uses the smallest relevant context and confirms rather than assumes.', owner: 'Chooses which fields may be shown and which stay out of scope.', measure: 'The note identifies what was actually established' },
      { lane: 'Exception', caller: 'Records the request or uncertainty and pauses before making a decision.', owner: 'Reviews sensitive, disputed, or incomplete matters.', measure: 'No guess becomes a commitment' },
      { lane: 'Handoff', caller: 'Sends the next person the purpose, answer, open point, and requested action.', owner: 'Owns the final reply, account change, or scheduling decision.', measure: 'Every open item has an accountable owner' },
    ],
    planningBands: [
      { label: 'Purpose', value: 'Narrow', note: `${post.focus} stays focused` },
      { label: 'Evidence', value: 'Clear', note: 'Fact stays separate from inference' },
      { label: 'Boundary', value: 'Visible', note: 'Stop points are easy to use' },
      { label: 'Next step', value: 'Owned', note: 'Name the responsible person' },
    ],
    sections: [
      { heading: `Start with the real question`, paragraphs: [`Before a Filipino caller begins ${post.focus}, write the one question the conversation should answer. For example, ${post.example}. A narrow question gives the customer a fair chance to continue or decline and gives the owner a fair basis for review.`, 'Do not use a broad label as a substitute for purpose. “Interested,” “urgent,” or “confirmed” can hide several different facts unless the record explains what the person actually meant.'] },
      { heading: 'Keep the customer’s words intact', paragraphs: [`The useful evidence in ${post.focus} is the customer’s stated answer, not the caller’s preferred interpretation. Ask one clear question, reflect the response when needed, and mark what remains unknown.`, 'If a person is uncertain, refuses, or asks a new question, preserve that state. A concise note can be warm and useful without claiming that a decision has already been made.'] },
      { heading: 'Use a firm boundary without sounding abrupt', paragraphs: ['A caller can acknowledge a request, record it accurately, and explain that a named owner must review the next step. This keeps the conversation respectful while preventing an unsupported promise.', 'Identity concerns, opt-outs, complaints, account changes, sensitive details, and policy exceptions are clear reasons to pause. A good handoff protects the person contacted and the business owner who must decide.'] },
      { heading: 'Make the next handoff self-contained', paragraphs: [`Read the finished note as if you were the owner receiving a ${post.focus} handoff for the first time. It should state why the call happened, what the person said, what remains open, and what response is expected.`, 'The strongest notes are brief without being vague. They preserve context so the customer does not have to repeat the same explanation to the next person.'] },
    ],
    scripts: [
      { title: 'Opening', text: `I am calling about ${post.focus}. I will keep this focused and ask only what is needed for this request.` },
      { title: 'Clarifying', text: 'I want to make sure I record your answer accurately. May I repeat the point I have so far?' },
      { title: 'Boundary', text: 'I can record that request, but I do not want to guess or promise a decision that belongs with the responsible owner.' },
    ],
    workflow: [
      { step: '1', title: 'Set purpose', text: `Write the intended outcome for ${post.focus}.` },
      { step: '2', title: 'Check context', text: 'Confirm the smallest useful record detail.' },
      { step: '3', title: 'Listen', text: 'Capture the answer, refusal, request, or uncertainty plainly.' },
      { step: '4', title: 'Route', text: 'Send sensitive or unresolved matters to the named owner.' },
      { step: '5', title: 'Close', text: 'Record the result, next action, owner, and reply point.' },
    ],
    faqs: [
      { q: `What makes ${post.focus} useful?`, a: 'It connects a clear reason for contact with the person’s answer, unresolved detail, and an accountable next action.' },
      { q: 'What if the caller cannot answer the next question?', a: 'Record the question neutrally, explain that it needs review, and route it to the named owner without making a promise.' },
      { q: 'How should a refusal be recorded?', a: 'Use the approved refusal or suppression label and preserve the person’s stated preference. Do not recast a refusal as a failed sales outcome.' },
    ],
    related: [{ label: 'Appointment setting service', href: '/services/appointment-setting' }, { label: 'Customer follow-up service', href: '/services/customer-follow-up-calls' }, { label: 'Call quality review service', href: '/services/call-quality-review' }],
    sources: [{ name: 'FCC Telephone Consumer Protection Act guidance', url: 'https://www.fcc.gov/general/telemarketing-and-telephone-consumer-protection-act' }, { name: 'FTC business guidance on data security', url: 'https://www.ftc.gov/business-guidance/privacy-security/data-security' }, { name: 'NIST Privacy Framework', url: 'https://www.nist.gov/privacy-framework' }],
  };
}

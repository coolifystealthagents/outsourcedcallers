type Aug13Seed = {
  slug: string;
  title: string;
  excerpt: string;
  published: '2026-08-13';
  focus: string;
  detail: string;
};

export const aug13BlogPosts: Aug13Seed[] = [






















];

export function makeAug13Detail(post: typeof aug13BlogPosts[number]) {
  const title = post.title;
  return {
    published: '2026-08-13',
    mainKeyword: title,
    summary: `${post.detail} For Outsourced Callers, the practical standard is to give Filipino callers a narrow brief, capture the customer’s own words, and make the next owner decision easy to see.`,
    takeaways: [
      `Define the purpose of the ${post.focus} before the conversation begins.`,
      'Use only the record fields and approved questions needed for that purpose.',
      'Separate a confirmed answer from an interpretation or an unresolved question.',
      'Stop for sensitive requests, identity uncertainty, complaints, opt-outs, or unapproved commitments.',
      'Close with one result, one next action, one owner, and a realistic reply point.',
    ],
    decisionTable: [
      { lane: 'Conversation purpose', caller: `Explains the ${post.focus} in plain language and checks that the person can continue.`, owner: 'Defines the audience, approved wording, and intended result.', measure: 'The reason is visible before questions begin' },
      { lane: 'Useful context', caller: 'Uses the smallest relevant record context and confirms rather than assumes.', owner: 'Chooses which fields may be shown and which must remain out of scope.', measure: 'No unrelated detail enters the call' },
      { lane: 'Customer answer', caller: 'Records the answer neutrally, including a refusal or uncertainty.', owner: 'Decides how disputed, sensitive, or incomplete answers are resolved.', measure: 'The note distinguishes fact from interpretation' },
      { lane: 'Next decision', caller: 'Routes the question or request with enough context to act.', owner: 'Owns commitments, account changes, exceptions, and final replies.', measure: 'Every open item has a named owner' },
    ],
    planningBands: [
      { label: 'Purpose', value: 'One', note: `${post.focus} stays focused` },
      { label: 'Context', value: 'Relevant', note: 'Use the smallest useful field set' },
      { label: 'Answer', value: 'Verbatim', note: 'Preserve the customer’s meaning' },
      { label: 'Next step', value: 'Owned', note: 'Name the responsible person' },
    ],
    sections: [
      { heading: `Start with the ${post.focus}`, paragraphs: [`Before a Filipino caller reaches out, write the one outcome this ${post.focus} should produce. The opening should explain why the business is calling and give the customer a fair chance to continue or decline.`, 'A narrow purpose protects the conversation from turning into an improvised survey. It also gives the reviewer a fair way to judge whether the call reached its intended result.'] },
      { heading: 'Keep evidence separate from assumption', paragraphs: [`The record may contain useful context for ${post.focus}, but context is not proof. Ask a short confirming question, preserve the answer in plain language, and mark anything that still needs checking.`, 'Avoid translating a hesitant answer into a confident label. The owner can decide what an uncertain answer means; the caller’s job is to make the uncertainty visible.'] },
      { heading: 'Make the boundary easy to use', paragraphs: ['A good boundary gives the caller a safe response when the person asks for something outside the approved brief. The caller can acknowledge the request, record it accurately, and explain that the responsible owner will review it.', 'Identity concerns, opt-out requests, sensitive account details, complaints, and promises about outcomes should be clear stop points. A pause is a successful handoff when it prevents a guess from becoming a commitment.'] },
      { heading: 'Review the note for the next person', paragraphs: [`Read the finished note as if you were the owner receiving a ${post.focus} handoff for the first time. It should answer why the call happened, what the person said, what remains open, and what should happen next.`, 'The strongest notes are concise without being vague. They preserve the customer’s purpose and give the next person a practical starting point.'] },
    ],
    scripts: [{ title: 'Opening', text: `I am calling about the ${post.focus} noted in our records. I will keep this focused and ask only what is needed for this request.` }, { title: 'Boundary', text: 'I want to record that accurately rather than guess. I will pass your request to the person who can review the next step.' }],
    workflow: [{ step: '1', title: 'Set purpose', text: `Write the intended outcome for the ${post.focus}.` }, { step: '2', title: 'Check context', text: 'Confirm the smallest useful record detail.' }, { step: '3', title: 'Listen', text: 'Capture the answer and any uncertainty plainly.' }, { step: '4', title: 'Route', text: 'Send sensitive or unresolved matters to the named owner.' }, { step: '5', title: 'Close', text: 'Record the result, next action, owner, and reply point.' }],
    faqs: [{ q: `What makes a ${post.focus} useful?`, a: 'It connects a clear reason for contact with the customer’s answer, unresolved detail, and an accountable next action.' }, { q: 'What should happen when the caller cannot answer?', a: 'Record the question neutrally, explain that it needs review, and route it to the named owner without making a promise.' }],
    related: [{ label: 'Appointment setting service', href: '/services/appointment-setting' }, { label: 'Customer follow-up service', href: '/services/customer-follow-up-calls' }, { label: 'Call quality review service', href: '/services/call-quality-review' }],
    sources: [{ name: 'FCC Telephone Consumer Protection Act guidance', url: 'https://www.fcc.gov/general/telemarketing-and-telephone-consumer-protection-act' }, { name: 'FTC business guidance on data security', url: 'https://www.ftc.gov/business-guidance/privacy-security/data-security' }],
  };
}

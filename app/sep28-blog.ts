import { makeBuyerGuideDetail, type Topic } from './sep18-blog';

const published = '2026-09-28';

type Sep28Topic = Topic & {
  lens: string;
  inputs: string;
  cases: string;
  sequence: string;
  review: string;
  decision: string;
};

const topics: Sep28Topic[] = [












];

function makeDistinctDetail(t: Sep28Topic) {
  const base = makeBuyerGuideDetail(t, published);
  const focusedNotes: Record<string,string[]> = {
    'lead-qualification-evidence-vs-inference': [
      'A qualification note should distinguish a quotation, a paraphrase, a source-system fact, and a caller conclusion. For example, "the project may start next quarter" is not the same evidence as an approved start date. A senior job title does not prove purchasing authority. A courteous conversation does not prove interest. Sales can still use these observations, but the note must label them honestly so the representative decides how much weight they deserve.',
      'Audit the verbs in each handoff. Said, confirmed, requested, and declined point to observable events. Appears, seems, likely, ready, and qualified often conceal an inference. The answer is not to ban judgment. It is to place judgment in a separate field, identify the fact that prompted it, and allow sales to accept or reject it without losing the prospect statement.',
      'When sales rejects a handoff, return the reason at field level. Missing authority evidence calls for a different repair than a false time frame or an unsupported budget score. That feedback updates the question, example, or rule that failed. It should not invite callers to write more confident summaries the next time the underlying answer remains uncertain.'
    ],
    'renewal-reminder-dispute-triage': [
      'Dispute triage begins when the customer challenges the date, amount, notice, service state, cancellation, credit, or account identity. The reminder script should stop at that point. The caller records the customer’s wording, selects the narrowest supported category, preserves the deadline, and transfers ownership. Repeating the scheduled reminder after a dispute appears can make a controlled queue feel careless and adversarial.',
      'Different disputes need different destinations. A cancellation already sent may require account-history review. An unfamiliar amount may belong with billing. A promised credit needs the owner of that promise. A duplicate account requires identity and record reconciliation. One generic escalation inbox hides those differences, so the routing table should name an accountable queue and acknowledgment window for each permitted category.',
      'Resolution must change the reminder state. The authorized owner records whether the renewal proceeds, pauses, changes, or closes, and which customer-facing statement is approved. The calling queue consumes that decision from the authoritative field. A comment saying "handled" is insufficient when the old reminder task remains active or another list import can recreate it.'
    ]
  };
  const custom = [
    {heading:'Frame this operating decision correctly',paragraphs:[`${t.lens} For this program, the working evidence includes ${t.inputs}. Write those items into the brief before records reach a caller. If one item is unavailable, name who will supply it and whether work may continue without it.`, `The buyer should test the policy against recognizable situations: ${t.cases}. These are not edge cases to hide until launch. They reveal whether the instruction gives the caller a safe action, a clear stop, and a named person who can decide.`]},
    {heading:'Build the workflow in observable steps',paragraphs:[`Use this sequence: ${t.sequence}. Give each transition a system field, timestamp, and owner. A reviewer should be able to reconstruct why the record moved without relying on memory or a private message.`, `The caller brief should use ordinary language and examples from this queue. Show which source controls, which statement may be made, which details belong in the note, and what must never be decided during the conversation. Practice both a normal case and a case that stops.`]},
    {heading:'Review records as connected evidence',paragraphs:[`During quality review, ${t.review}. Looking at only the audio or only the CRM row misses the handoff between them. The important question is whether the next owner received an accurate, usable account of what happened.`, `Review early work frequently enough to correct the instruction before a pattern spreads. Classify defects by cause: source data, unclear rule, tool behavior, caller execution, unavailable owner, or reporting logic. Different causes require different repairs, even when the final disposition looks the same.`]},
    {heading:'Decide whether the lane is ready to expand',paragraphs:[`The expansion rule is specific: ${t.decision}. Record that decision beside the sample size, dates, assumptions, defect counts, unresolved exceptions, and owner approval. A verbal impression of quality is not a release gate.`, `If the evidence fails, keep the same article, workflow, and queue identity while correcting the defect. Do not make the report look better by deleting difficult cases or redefining the denominator after work begins. A smaller honest release gives the buyer more control than a large ambiguous one.`]},
    {heading:'Give the outsourced caller a usable boundary',paragraphs:[`A caller can acknowledge a question, repeat an approved fact, capture the contact's words, and route the record. The caller should not fill a policy gap with confidence. The brief must show the exact phrase or action that pauses work and the route that resumes it.`, `Use named accounts and the smallest practical data view. Keep exports, deletion, administration, restricted fields, recordings, and bulk changes separate from ordinary call work. Access should match this lane and end when the assignment ends, even if the person continues on another client task.`]},
    {heading:'Close the loop with the business owner',paragraphs:[`At the end of each review period, reconcile eligible records, attempts, contacts, outcomes, suppressions, owner decisions, corrections, and open work. Age unresolved items by their real deadline. Free-text notes should support this view, not replace it.`, `The client remains responsible for policy, claims, commercial decisions, sensitive account actions, and the authoritative systems. OutsourcedCallers.com can help scope and staff a Philippines-based calling desk around the approved workflow. The client should approve the final brief, access, examples, and escalation owners before release.`]},
    {heading:'Use a topic-specific audit trail',paragraphs:[`${t.inputs}. Keep this evidence together under the same queue identity so an owner can compare the instruction with the record that the caller actually received. The audit should also retain the difficult situations used during testing: ${t.cases}.`, `${t.sequence}. The reviewer then applies this exact check: ${t.review}. The resulting release decision is equally specific: ${t.decision}. Preserve the decision and its evidence when the queue changes so later reviewers do not mistake a new operating condition for an already tested one.`]}
  ];
  if (focusedNotes[t.slug]) custom.splice(4,0,{heading:'Examine the decisive evidence',paragraphs:focusedNotes[t.slug]});
  return {...base, sections:custom, decisionTable:[], planningBands:[], scripts:[], workflow:[], faqs:[]};
}

export const sep28BlogPosts = topics.map(t => ({slug:t.slug,title:t.title,excerpt:t.excerpt,minutes:16,published,image:'/thank-you-hero.png'}));
export const sep28BlogDetails = Object.fromEntries(topics.map(t => [t.slug,makeDistinctDetail(t)]));

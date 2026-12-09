export type Topic = {
  slug: string; title: string; excerpt: string; question: string; buyer: string;
  queue: string; owner: string; evidence: string; boundary: string; example: string;
  metric: string; failure: string; service: string;
};

const published = '2026-09-18';

const topics: Topic[] = [












];

const sources = [
  {name:'Philippines National Privacy Commission, Data Privacy Act of 2012',url:'https://privacy.gov.ph/data-privacy-act/'},
  {name:'NIST Privacy Framework',url:'https://www.nist.gov/privacy-framework'},
  {name:'NIST Cybersecurity Framework 2.0',url:'https://www.nist.gov/cyberframework'},
  {name:'FTC guidance for complying with the Telemarketing Sales Rule',url:'https://www.ftc.gov/business-guidance/resources/complying-telemarketing-sales-rule'}
];

export function makeBuyerGuideDetail(t: Topic, publicationDate = published) {
  const sections = [
    {heading:'Start with the decision, not the vendor pitch',paragraphs:[
      `${t.question} Start by writing down the decision the business needs to make and the queue that decision affects. For ${t.buyer}, the working unit should be ${t.queue}. That is more useful than a broad request for "calling support" because a provider can see the work, the limits, and the handoff that must happen after each conversation.`,
      `Keep the buyer's responsibility visible. The ${t.owner} still owns policy, commercial commitments, sensitive account changes, and exceptions. Outsourcing transfers defined work, not accountability. A useful scope says what the caller may do, what evidence they may rely on, what they must record, and the exact point where an internal owner takes over.`
    ]},
    {heading:'Build the baseline from real queue evidence',paragraphs:[
      `Use current records rather than a clean hypothetical list. The minimum evidence for this decision is ${t.evidence}. Remove personal information from planning samples when it is not needed, but preserve the awkward cases that shape the workload. A sample made only of easy successes will understate training, review, and escalation needs.`,
      `Check how the queue is created and who can change it. Record age, duplicates, suppression state, time zone, missing fields, and prior attempts can alter the work before a caller speaks to anyone. If the source list cannot support a safe next action, fix the source or route it for review. Do not ask the caller to repair uncertain business rules during a live conversation.`
    ]},
    {heading:'Test the operating boundary with examples',paragraphs:[
      `${t.example} Ask the provider and the internal owner to walk through what the caller sees, says, records, and escalates. The answer should name a system field and an accountable person, not rely on "use good judgment" as the control.`,
      `${t.boundary} This is a firm stop because the client must be able to explain why a contact was called, what information was used, and who approved the next step. A caller can acknowledge a question and capture it accurately without deciding it. That distinction protects the customer conversation and makes the handoff reviewable.`
    ]},
    {heading:'Measure an outcome the next person can use',paragraphs:[
      `The central measure is ${t.metric}. Put the numerator, denominator, source system, reporting window, and exclusions beside the metric. Separate attempts, contacts, useful outcomes, refusals, suppressions, owner reviews, and unresolved records. One large activity number can hide a weak list or incomplete follow-up.`,
      `Review quality beside productivity. A fast caller who leaves vague notes creates work for the next person. A careful caller working a damaged list may appear slow while correctly stopping unsafe records. Compare the recording or approved evidence with the saved disposition, note, next action, owner, and due time. The systems should tell the same story.`
    ]},
    {heading:'Run a bounded proof before expanding',paragraphs:[
      `Release a small batch that includes common work and known exceptions. Decide in advance what will pause the test, who may correct the script, and how changed instructions reach every caller. Review early records closely enough to catch a bad field definition before it spreads across the full queue. Expansion should follow evidence that the workflow works, not pressure to consume the list.`,
      `The most likely planning error is ${t.failure}. Keep an assumptions register and give each assumption an owner. When actual handling time, contact patterns, review effort, or exception volume differs from the plan, update capacity and cost together. Do not preserve an attractive target by quietly removing difficult records from the report.`
    ]},
    {heading:'Protect personal information throughout the work',paragraphs:[
      `Calling records often contain personal information. The Philippines Data Privacy Act describes transparency, legitimate purpose, proportionality, accuracy, retention, security, and accountability principles. The client and provider should apply the laws and contractual duties that cover the actual people, numbers, locations, call purposes, and systems in the campaign. This guide is operational guidance, not legal advice.`,
      `Give each person a named account and only the fields needed for the released task. Control downloads, local storage, recordings, exports, and administrator rights separately. Set a retention rule for notes and audio, preserve suppression evidence in its authoritative system, review access on a schedule, and remove it promptly when the role or relationship ends.`
    ]},
    {heading:'Make the handoff part of the service',paragraphs:[
      `A completed call is not complete work when the next person cannot act. Require the note to show the source record, the contact's words where they matter, the approved disposition, any unresolved question, the next owner, and the due time. Keep the caller's observation separate from an internal decision made later.`,
      `Close each reporting period by reconciling open callbacks, owner questions, suppressions, complaints, failed records, and system mismatches. Age the exceptions instead of burying them in free text. The ${t.owner} should be able to see which decisions are blocking the queue and which instruction needs to change before another caller reaches the same situation.`
    ]},
    {heading:'Turn the review into a clear buying decision',paragraphs:[
      `Summarize the result in plain terms: what queue was tested, which rules were stable, what quality evidence passed, which exceptions remained, how much internal attention the work required, and what would change at a larger volume. Keep costs tied to the tested staffing and control model so the buyer does not compare unlike offers.`,
      `If the evidence is incomplete, narrow the release or extend the test. Do not fill gaps with promises about generic caller quality or national talent. A sound decision is specific to the call purpose, the client process, the selected people, and the controls around them. OutsourcedCallers.com can help scope a Philippines-based calling desk, while the client retains the final approval of access, scripts, policy, and customer commitments.`
    ]}
  ];
  return {
    published: publicationDate, mainKeyword:t.title, metaLabel:'Outsourced calling buyer guide',
    directAnswerHeading:t.question,
    summary:`Define ${t.queue}, keep the ${t.owner} accountable, test the workflow with real examples, and judge the provider on ${t.metric}. Expand only after the records, calls, notes, and handoffs agree.`,
    takeaways:[`Scope ${t.queue}.`,`Require ${t.evidence}.`,`Keep decisions with ${t.owner}.`,`Measure ${t.metric}.`],
    decisionTable:[
      {lane:'Scope',caller:'Reviews only the released queue and current brief.',owner:`The ${t.owner} defines purpose, access, and limits.`,measure:'Eligible work is identifiable'},
      {lane:'Call',caller:'Uses approved language and records attributable facts.',owner:'Maintains policy and approved answers.',measure:'No unsupported commitment'},
      {lane:'Exception',caller:'Pauses and routes the unresolved question.',owner:'Makes and records the decision.',measure:'One named next owner'},
      {lane:'Close',caller:'Reconciles outcome, note, and next action.',owner:'Reviews quality and changes the brief.',measure:t.metric}
    ],
    planningBands:[{label:'Queue',value:'Defined',note:t.queue},{label:'Evidence',value:'Named',note:'Source and record agree'},{label:'Boundary',value:'Written',note:t.owner},{label:'Review',value:'Sampled',note:t.metric}],
    sections,
    scripts:[
      {title:'Opening',text:'I am calling about the specific request in the record. Is now a suitable time to confirm the approved details?'},
      {title:'Boundary',text:'I can record that question accurately, but the named owner must make that decision.'},
      {title:'Close',text:'I have recorded the outcome, the next action, who owns it, and when the follow-up is due.'}
    ],
    workflow:[
      {step:'1',title:'Define',text:`Release ${t.queue}.`},{step:'2',title:'Test',text:'Work common cases and known exceptions.'},{step:'3',title:'Compare',text:'Check source, call, note, and outcome.'},{step:'4',title:'Repair',text:'Correct the rule or field causing the defect.'},{step:'5',title:'Decide',text:'Expand, narrow, or stop based on evidence.'}
    ],
    faqs:[
      {q:'What should the client decide before a provider starts?',a:`The client should approve the queue purpose, permitted records, script, access, dispositions, escalation owners, contact rules, and quality standard. The ${t.owner} remains accountable for decisions outside that brief.`},
      {q:'What is the most useful first metric?',a:`Use ${t.metric}. Report the eligible denominator and show exceptions rather than mixing them into a general activity count.`},
      {q:'When should the workflow pause?',a:`Pause when identity, permission, source data, suppression state, system availability, or owner authority is unclear. Also pause when the caller would need to ${t.boundary.charAt(0).toLowerCase()+t.boundary.slice(1)}`}
    ],
    related:[{label:t.title.includes('CRM')?'Database verification calls':'Outbound lead qualification',href:`/services/${t.service}`},{label:'Appointment setting',href:'/services/appointment-setting'},{label:'Plan a calling desk',href:'/contact-us'}],
    sources,image:'/thank-you-hero.png'
  };
}

export const sep18BlogPosts = topics.map(t => ({slug:t.slug,title:t.title,excerpt:t.excerpt,minutes:12,published,image:'/thank-you-hero.png'}));
export const sep18BlogDetails = Object.fromEntries(topics.map(t => [t.slug,makeBuyerGuideDetail(t)]));

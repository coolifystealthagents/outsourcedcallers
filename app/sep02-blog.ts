type Topic = { slug:string; title:string; excerpt:string; lane:string; situation:string; facts:string; owner:string; forbidden:string; opening:string; detail:string };

const topics: Topic[] = [












];

const sources = [
  {name:'NIST Privacy Framework',url:'https://www.nist.gov/privacy-framework'},
  {name:'FTC Telemarketing Sales Rule',url:'https://www.ftc.gov/legal-library/browse/rules/telemarketing-sales-rule'},
  {name:'National Privacy Commission of the Philippines',url:'https://privacy.gov.ph/data-privacy-act/'}
];

function makeDetail(t: Topic) {
  const paragraphs = [
    `${t.detail} Use this routine when ${t.situation}. In ${t.lane}, the caller's job is to preserve the record and make the next action obvious.`,
    `Start with the released call purpose and the fields the caller may use. Capture ${t.facts}. If the source and the conversation disagree, keep both versions rather than smoothing the conflict away.`,
    `Say what happened in plain language. Quote a short phrase when the exact wording affects the route. Otherwise, summarize the request without adding a motive, diagnosis, or prediction.`,
    `The caller must not ${t.forbidden}. That boundary belongs in the script, not only in a training deck, because the difficult moment happens while another person is waiting on the line.`,
    `Give the ${t.owner} a note that can be acted on without replaying the conversation. Include the record identifier, the new evidence, the unresolved decision, the requested response channel, and any real deadline.`,
    `Choose a specific queue state after the call. Awaiting owner review, correction requested, contact stopped, and closed are more useful than a generic escalated label. Add the owner and review due time.`,
    `At daily close, compare the note with the live queue. Confirm that restrictions reached the active list and that open decisions still have an owner. The note is only half the control; the system state must agree with it.`,
    `Coach this situation with one real example. Ask the caller to point to the source fact, the fact learned on the call, and the decision they deliberately left with the owner. Repair the exact field or script line that caused confusion.`,
    `For OutsourcedCallers.com teams, this split lets Filipino callers handle careful conversations and accountable notes while the client keeps authority over policy, accounts, pricing, sensitive data, and exceptions.`
  ];
  return {published:'2026-09-02',mainKeyword:t.title,metaLabel:'Philippines staffing blog',directAnswerHeading:`How to respond when ${t.situation}`,
    summary:paragraphs[0],takeaways:[`Record ${t.facts}.`,'Keep source data separate from the caller response.',`Route the unresolved decision to the ${t.owner}.`,'Reconcile the queue after review.'],
    decisionTable:[
      {lane:'Prepare',caller:'Checks purpose, permitted fields, and current source.',owner:'Releases the queue and boundary.',measure:'Source and script version are visible'},
      {lane:'Listen',caller:'Records the response without inference.',owner:'Defines which evidence changes the route.',measure:'Observed facts stay separate'},
      {lane:'Stop point',caller:'Uses the approved boundary and handoff.',owner:`The ${t.owner} decides the exception.`,measure:'No unsupported promise'},
      {lane:'Close',caller:'Checks the note against the queue.',owner:'Records the final decision and reason.',measure:'Queue and review state agree'}],
    planningBands:[{label:'Purpose',value:'Checked',note:t.lane},{label:'Evidence',value:'Named',note:'Source plus response'},{label:'Owner',value:'Assigned',note:t.owner},{label:'Queue',value:'Matched',note:'Final state'}],
    sections:[{heading:'Read the source before responding',paragraphs:paragraphs.slice(0,2)},{heading:'Record the difference without inventing context',paragraphs:paragraphs.slice(2,4)},{heading:'Send a decision-ready handoff',paragraphs:paragraphs.slice(4,6)},{heading:'Check the live queue at close',paragraphs:paragraphs.slice(6,7)},{heading:'Coach the boundary from a real call',paragraphs:paragraphs.slice(7)}],
    scripts:[{title:'Opening',text:t.opening},{title:'Boundary',text:'I can record the correction, but I cannot approve the account or policy change from this call.'},{title:'Close',text:`I have sent the open decision to the ${t.owner} through the approved route.`}],
    workflow:[{step:'1',title:'Check',text:'Read the released purpose and source.'},{step:'2',title:'Hear',text:'Capture the person\'s own words.'},{step:'3',title:'Separate',text:'Preserve both source and response.'},{step:'4',title:'Route',text:`Assign the decision to the ${t.owner}.`},{step:'5',title:'Match',text:'Reconcile the note and queue.'}],
    faqs:[{q:'What may the caller decide?',a:'The caller may choose the accurate call result and approved route. The business owner decides exceptions and authoritative changes.'},{q:'What belongs in the handoff?',a:`Include ${t.facts}, the unresolved decision, requested response, and named owner.`},{q:'What if the owner has not replied?',a:'Keep the record awaiting review, surface it in the exception report, and do not replace the owner decision with a caller guess.'}],
    related:[{label:'Appointment setting',href:'/services/appointment-setting'},{label:'Inbound call handling',href:'/services/inbound-call-handling'},{label:'Call quality review',href:'/services/call-quality-review'}],sources};
}

export const sep02BlogPosts = topics.map((t) => ({slug:t.slug,title:t.title,excerpt:t.excerpt,minutes:10,published:'2026-09-02',image:''}));
export const sep02BlogDetails = Object.fromEntries(topics.map((t) => [t.slug,makeDetail(t)]));

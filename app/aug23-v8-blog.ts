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
    `Prepare the queue for this case before a Filipino caller encounters it. The record should show the approved purpose, the source that supplied the contact, the latest review time, and the exact instruction that applies when ${t.situation}. A caller should not have to search a training folder while the person waits. Put the usable instruction beside the record and give it a version that a quality reviewer can identify later.`,
    `Keep identity checks proportional to the conversation. The caller needs enough assurance to avoid disclosing information to the wrong person, but should not collect extra personal data merely to make the note look complete. When identity remains uncertain, record the limit and move the item to the approved hold. The ${t.owner} can decide whether another verified channel is appropriate.`,
    `The result label should describe the observed state, not the result the team hoped to obtain. A positive tone does not turn an unresolved question into approval. A quick conversation does not prove the record is correct. For ${t.lane}, reviewers should be able to trace the label to a sentence, field, or system event that supports it. If they cannot, the label needs correction before the next action is released.`,
    `Write the note for the next person who has not heard the call. Put the purpose first, then the new information, the unresolved point, and the requested response. Separate a direct statement from the caller's interpretation. If an exact phrase changes the route, preserve only that short phrase and avoid copying unrelated personal detail. A concise evidence trail is more useful than a polished narrative that hides uncertainty.`,
    `Timing belongs in the control because calling queues keep moving. Record when the contact happened, when the owner should review it, and when any approved next attempt becomes eligible. A due point is not permission to call again. The queue must also show that contact preferences and suppression checks still allow the action. This distinction prevents an old reminder from overriding a newer request to stop or change channels.`,
    `Design the escalation so it can fail visibly. If the ${t.owner} is unavailable, the item should remain in a named review state with an alternate owner or a defined next review point. Do not send the same question through several channels and hope one person acts. Duplicate escalation can create contradictory answers, while an ownerless message can disappear. One accountable route gives the caller and reviewer a clear place to check.`,
    `Daily reporting should keep activity separate from resolution. Count the conversation as contact only under the queue's definition. Count the handoff as sent when the approved route accepts it. Count the issue as resolved only after the responsible owner records a decision or completed action. These distinctions stop a busy calling day from masking open work and make the report useful to the business that owns the queue.`,
    `Quality review should examine the difficult moment, not just the greeting and close. Listen or read around the point where ${t.situation}. Check whether the caller used the released wording, captured ${t.facts}, and avoided the prohibited action. Then compare the note with the queue state. A coaching comment should identify the exact choice to repeat or repair rather than offer a broad instruction to communicate better.`,
    `A script change needs controlled release. When this case exposes unclear wording, the business owner should approve a revised line, record why it changed, and remove the superseded version from active use. Filipino callers should acknowledge the new instruction before receiving affected records. Review the first few relevant contacts under the new version, because a sentence that reads clearly in a document can still create confusion in conversation.`,
    `Access should follow the role boundary. Show the caller only the fields, communication tools, and history needed to handle ${t.lane}. Restrict exports, sensitive account views, broad customer searches, and settings that change authoritative records unless the role explicitly requires them. Limited access is not a substitute for training, but it reduces the chance that a routine call becomes an unauthorized account or policy decision.`,
    `When the owner resolves the item, preserve the original evidence and append the decision. Do not rewrite the caller's note so it appears the answer was known during the conversation. The difference between what the caller knew and what the owner later decided helps managers test the brief fairly. It also reveals whether the same exception is recurring often enough to deserve a new queue rule, system field, or owner response standard.`,
    `Review a small sample of these cases at the end of the operating period. Look for repeated missing fields, conflicting source systems, delayed owner responses, stale scripts, and attempted contacts that should have remained held. The remedy should match the defect. Repair the intake when context is absent, the route when ownership is unclear, and the script when callers interpret the same instruction differently. More calling does not repair a broken release rule.`,
    `At daily close, compare the note with the live queue. Confirm that restrictions reached the active list and that open decisions still have an owner. The note is only half the control; the system state must agree with it.`,
    `Coach this situation with one real example. Ask the caller to point to the source fact, the fact learned on the call, and the decision they deliberately left with the owner. Repair the exact field or script line that caused confusion.`,
    `For OutsourcedCallers.com teams, this split lets Filipino callers handle careful conversations and accountable notes while the client keeps authority over policy, accounts, commercial terms, sensitive data, and exceptions.`
  ];
  return {published:'2026-08-23',mainKeyword:t.title,metaLabel:'Philippines staffing blog',directAnswerHeading:`How to respond when ${t.situation}`,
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

export const aug23V8BlogPosts = topics.map((t) => ({slug:t.slug,title:t.title,excerpt:t.excerpt,minutes:10,published:'2026-08-23',image:''}));
export const aug23V8BlogDetails = Object.fromEntries(topics.map((t) => [t.slug,makeDetail(t)]));

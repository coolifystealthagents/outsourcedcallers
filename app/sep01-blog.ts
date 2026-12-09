type Topic = { slug:string; title:string; excerpt:string; lane:string; trigger:string; evidence:string; owner:string; limit:string; opening:string };

const topics: Topic[] = [












];

const sources = [
  {name:'NIST Privacy Framework',url:'https://www.nist.gov/privacy-framework'},
  {name:'FTC Telemarketing Sales Rule',url:'https://www.ftc.gov/legal-library/browse/rules/telemarketing-sales-rule'},
  {name:'FCC consumer guidance on unwanted calls',url:'https://www.fcc.gov/consumers/guides/stop-unwanted-robocalls-and-texts'}
];

function makeDetail(topic: Topic) {
  const p = [
    `This ${topic.title.toLowerCase()} applies when ${topic.trigger}. In ${topic.lane}, the useful outcome is an accurate record and a clear next owner. Capture ${topic.evidence}.`,
    `Check the released queue before responding. Confirm the purpose, script version, contact preference, and fields the caller may see. If the record no longer supports this call, place it on hold and tell the ${topic.owner} why.`,
    `Use the person's own words for the disputed or changed detail. Keep the source value separate from what was heard on the call. That separation lets the next reviewer see whether the issue came from an old record, a misunderstanding, or a new request.`,
    `The caller must not ${topic.limit}. A natural conversation can still stay inside a firm boundary. State what can be recorded, then route the remaining decision without suggesting an outcome.`,
    `A usable note starts with the record identifier and call purpose. It then shows the evidence received, any uncertainty, the requested response, and the ${topic.owner}. Leave out background that the owner does not need to decide the next step.`,
    `Set a real status after the handoff: awaiting review, returned for clarification, approved action, declined action, or closed. Add the responsible person and due point. "Escalated" alone does not tell anyone whether the work reached the right desk.`,
    `During the daily close, compare the call note with the queue state. Check that the open request still has an owner and that a suppression or correction reached every relevant list. A completed note is not proof of a completed owner action.`,
    `Review one example after training and another after the caller encounters the situation live. If the same confusion returns, adjust the field definition, script line, or route. General reminders rarely repair a specific process gap.`,
    `For OutsourcedCallers.com teams, this division keeps Filipino callers responsible for careful communication and faithful records. The client retains decisions about accounts, policy, pricing, sensitive data, and exceptions. The handoff shows exactly where one responsibility ends and the next begins.`
  ];
  return {
    published:'2026-09-01', mainKeyword:topic.title, metaLabel:'Philippines staffing blog', directAnswerHeading:`What to do when ${topic.trigger}`,
    summary:p[0], takeaways:['Check the purpose and permitted fields first.',`Preserve ${topic.evidence}.`,'Keep observations separate from owner decisions.',`Send the unresolved action to the ${topic.owner}.`],
    decisionTable:[
      {lane:'Before contact',caller:'Checks the queue, purpose, and preferences.',owner:'Releases the brief and permitted fields.',measure:'Current source and script are visible'},
      {lane:'During contact',caller:'Records the person\'s words and uncertainty.',owner:'Defines the allowed response.',measure:'Evidence is separate from inference'},
      {lane:'At the boundary',caller:'Pauses and creates a complete handoff.',owner:`The ${topic.owner} decides the request.`,measure:'No unsupported commitment'},
      {lane:'After review',caller:'Uses the returned decision in later work.',owner:'Records the final state and reason.',measure:'Queue and owner state agree'}
    ],
    planningBands:[{label:'Purpose',value:'Released',note:topic.lane},{label:'Evidence',value:'Separated',note:'Source and call'},{label:'Decision',value:'Assigned',note:topic.owner},{label:'Close',value:'Reconciled',note:'Note and system state'}],
    sections:[
      {heading:'Check the released call purpose',paragraphs:p.slice(0,2)},
      {heading:'Write down evidence without filling gaps',paragraphs:p.slice(2,4)},
      {heading:'Build a handoff another person can use',paragraphs:p.slice(4,6)},
      {heading:'Reconcile the note with the final state',paragraphs:p.slice(6,7)},
      {heading:'Coach from a real example',paragraphs:p.slice(7)}
    ],
    scripts:[{title:'Opening',text:topic.opening},{title:'Boundary',text:'I can record that request, but I cannot approve the change from this call.'},{title:'Close',text:`I have sent the open point to the ${topic.owner} through the approved route.`}],
    workflow:[{step:'1',title:'Check',text:'Confirm purpose and access.'},{step:'2',title:'Listen',text:'Capture the person\'s wording.'},{step:'3',title:'Separate',text:'Keep source, response, and uncertainty distinct.'},{step:'4',title:'Route',text:`Assign the decision to the ${topic.owner}.`},{step:'5',title:'Reconcile',text:'Compare the note with the final state.'}],
    faqs:[{q:'What does the caller decide?',a:'The caller chooses the accurate result label and prepares the approved handoff. The business owner decides exceptions and system changes.'},{q:'How much context belongs in the note?',a:`Include the call purpose, ${topic.evidence}, uncertainty, requested response, and named owner.`},{q:'What if the owner does not respond?',a:'Keep the item in an awaiting-review state, surface it in the exception report, and do not substitute a caller decision.'}],
    related:[{label:'Appointment setting',href:'/services/appointment-setting'},{label:'Customer follow-up calls',href:'/services/customer-follow-up-calls'},{label:'Call quality review',href:'/services/call-quality-review'}], sources
  };
}

export const sep01BlogPosts = topics.map((topic) => ({slug:topic.slug,title:topic.title,excerpt:topic.excerpt,minutes:10,published:'2026-09-01',image:''}));
export const sep01BlogDetails = Object.fromEntries(topics.map((topic) => [topic.slug, makeDetail(topic)]));

type Topic={slug:string;title:string;excerpt:string;scenario:string;record:string;owner:string;stop:string};

const topics:Topic[]=[












];

const sources=[{name:'NIST Privacy Framework',url:'https://www.nist.gov/privacy-framework'},{name:'FTC Telemarketing Sales Rule',url:'https://www.ftc.gov/legal-library/browse/rules/telemarketing-sales-rule'},{name:'Philippines National Privacy Commission',url:'https://privacy.gov.ph/data-privacy-act/'}];
function detail(t:Topic){const p=[
 `Use this routine when ${t.scenario}. The immediate job is to keep the conversation accurate while protecting the decision that still belongs to the ${t.owner}.`,
 `Before responding, open the released brief and capture ${t.record}. Keep what the system said separate from what the person said; a neat note is not useful if it erases the conflict.`,
 `The caller must not ${t.stop}. Say the boundary plainly, record the unresolved question, and use the route already approved for this call lane.`,
 `A decision-ready handoff names the record, new evidence, requested outcome, true deadline, and ${t.owner}. Avoid labels such as urgent unless the caller’s own words or the operating rule supports them.`,
 `At shift close, compare the call note with the live queue. Confirm the restriction, owner, due time, and next permitted action. If the systems disagree, leave the record paused and surface the mismatch.`,
 `Coach the case from one real sample. Ask which fact was observed, which was inherited from the source, and which decision was deliberately left open. That makes feedback specific without rewarding guesses.`,
 `For OutsourcedCallers.com, this routine gives Filipino calling specialists a repeatable daily habit: prepare the record, speak within the brief, document the result, and send exceptions to the client owner.`];return {published:'2026-09-04',mainKeyword:t.title,metaLabel:'Philippines staffing blog',directAnswerHeading:`What to do when ${t.scenario}`,summary:p[0],takeaways:[`Capture ${t.record}.`,`Do not ${t.stop}.`,`Assign the open decision to the ${t.owner}.`,'Reconcile the note with the live queue.'],decisionTable:[{lane:'Prepare',caller:'Checks the source and approved brief.',owner:'Defines access and release rules.',measure:'Correct version is visible'},{lane:'Respond',caller:'Records observed facts without inference.',owner:'Sets the decision boundary.',measure:'Source and response stay separate'},{lane:'Handoff',caller:'Names the question, owner, and due time.',owner:`The ${t.owner} decides the exception.`,measure:'No unsupported promise'},{lane:'Close',caller:'Matches note, restriction, and queue.',owner:'Records the final disposition.',measure:'Systems agree'}],planningBands:[{label:'Source',value:'Checked',note:'Released record'},{label:'Boundary',value:'Stated',note:'No guesswork'},{label:'Owner',value:'Named',note:t.owner},{label:'Queue',value:'Matched',note:'Close review'}],sections:[{heading:'Read the released record first',paragraphs:p.slice(0,2)},{heading:'Hold the decision boundary',paragraphs:p.slice(2,3)},{heading:'Build a handoff someone can act on',paragraphs:p.slice(3,4)},{heading:'Reconcile the queue before close',paragraphs:p.slice(4,5)},{heading:'Coach from evidence',paragraphs:p.slice(5)}],scripts:[{title:'Pause',text:'I need to pause here because this decision is outside the approved call brief.'},{title:'Handoff',text:`I will record the facts and send the open question to the ${t.owner}.`},{title:'Close',text:'I have recorded what changed and the permitted next step.'}],workflow:[{step:'1',title:'Open',text:'Check the released source.'},{step:'2',title:'Compare',text:'Separate source and response.'},{step:'3',title:'Pause',text:'Apply the approved stop.'},{step:'4',title:'Route',text:`Assign the ${t.owner}.`},{step:'5',title:'Match',text:'Reconcile the queue.'}],faqs:[{q:'What can the caller decide?',a:'The caller can select the accurate result and approved route, but cannot make the owner decision.'},{q:'What makes the handoff useful?',a:`It includes ${t.record}, the unresolved question, an owner, and a real due time.`},{q:'What happens while review is pending?',a:'Keep the record in the defined review state and do not resume work until the authorized decision is recorded.'}],related:[{label:'Appointment setting',href:'/services/appointment-setting'},{label:'Inbound call handling',href:'/services/inbound-call-handling'},{label:'Call quality review',href:'/services/call-quality-review'}],sources,image:'/thank-you-hero.png'};}
export const sep04BlogPosts=topics.map(t=>({slug:t.slug,title:t.title,excerpt:t.excerpt,minutes:10,published:'2026-09-04',image:'/thank-you-hero.png'}));
export const sep04BlogDetails=Object.fromEntries(topics.map(t=>[t.slug,detail(t)]));

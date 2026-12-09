type Topic={slug:string;title:string;excerpt:string;scenario:string;record:string;owner:string;stop:string};

const topics:Topic[]=[












];

const sources=[{name:'NIST Privacy Framework',url:'https://www.nist.gov/privacy-framework'},{name:'FTC Telemarketing Sales Rule',url:'https://www.ftc.gov/legal-library/browse/rules/telemarketing-sales-rule'},{name:'Philippines National Privacy Commission',url:'https://privacy.gov.ph/data-privacy-act/'}];
function detail(t:Topic){const p=[
 `Use this routine when ${t.scenario}. The goal is a truthful record and a clean handoff, while the ${t.owner} keeps the decision that belongs with the business.`,
 `Open the released brief before responding. Capture ${t.record}. Mark which fact came from the system and which came from the person on the call so later reviewers can reconstruct the moment.`,
 `The caller must not ${t.stop}. State the boundary in ordinary language, acknowledge the request, and move the record into the approved review state.`,
 `Write a handoff that includes the record, the new evidence, the unresolved question, the requested outcome, a real deadline, and the ${t.owner}. Avoid urgency labels unless the operating rule or the person’s own words supports one.`,
 `Before shift close, compare the call note, queue, and restriction fields. If they disagree, keep the work paused and surface the mismatch rather than letting a tidy note hide an unsafe next action.`,
 `Coach from the actual call sample: identify the observed fact, the inherited system value, the decision left open, and the sentence used to explain the boundary. This produces specific feedback without rewarding confident guesses.`,
 `At OutsourcedCallers.com, this routine supports a dependable daily cadence for Filipino calling specialists: prepare, listen, document, route, and reconcile.`];return {published:'2026-09-07',mainKeyword:t.title,metaLabel:'Philippines staffing blog',directAnswerHeading:`What to do when ${t.scenario}`,summary:p[0],takeaways:[`Capture ${t.record}.`,`Do not ${t.stop}.`,`Give the open decision to the ${t.owner}.`,'Match the note to the live queue before close.'],decisionTable:[{lane:'Prepare',caller:'Checks the released brief and source.',owner:'Defines access and release rules.',measure:'Correct record is open'},{lane:'Listen',caller:'Separates the person’s words from system values.',owner:'Sets the decision boundary.',measure:'Evidence stays attributed'},{lane:'Handoff',caller:'Names the question, owner, and due time.',owner:`The ${t.owner} resolves the exception.`,measure:'No unsupported promise'},{lane:'Close',caller:'Matches the note, restriction, and queue.',owner:'Records the final disposition.',measure:'Systems agree'}],planningBands:[{label:'Source',value:'Checked',note:'Released record'},{label:'Boundary',value:'Clear',note:'No guesswork'},{label:'Owner',value:'Named',note:t.owner},{label:'Queue',value:'Matched',note:'Close review'}],sections:[{heading:'Start with the released record',paragraphs:p.slice(0,2)},{heading:'Explain the boundary without sounding evasive',paragraphs:p.slice(2,3)},{heading:'Make the handoff answerable',paragraphs:p.slice(3,4)},{heading:'Reconcile every system before close',paragraphs:p.slice(4,5)},{heading:'Coach the evidence, not the personality',paragraphs:p.slice(5)}],scripts:[{title:'Pause',text:'I can record that request, but I cannot make that change from this call brief.'},{title:'Handoff',text:`I will send the facts and open question to the ${t.owner}.`},{title:'Close',text:'I have noted what changed and the next permitted step.'}],workflow:[{step:'1',title:'Open',text:'Check the approved source.'},{step:'2',title:'Listen',text:'Attribute each new fact.'},{step:'3',title:'Pause',text:'Hold the stated boundary.'},{step:'4',title:'Route',text:`Assign the ${t.owner}.`},{step:'5',title:'Match',text:'Reconcile the queue.'}],faqs:[{q:'What can the caller decide?',a:'The caller can choose the accurate approved result and route, but cannot make the owner decision.'},{q:'What makes the note useful?',a:`It preserves ${t.record}, the open question, an owner, and a due time.`},{q:'What happens while review is pending?',a:'Keep the record in its defined review state and resume only after an authorized decision is recorded.'}],related:[{label:'Appointment setting',href:'/services/appointment-setting'},{label:'Customer follow-up calls',href:'/services/customer-follow-up-calls'},{label:'Call quality review',href:'/services/call-quality-review'}],sources,image:'/thank-you-hero.png'};}
export const sep07BlogPosts=topics.map(t=>({slug:t.slug,title:t.title,excerpt:t.excerpt,minutes:10,published:'2026-09-07',image:'/thank-you-hero.png'}));
export const sep07BlogDetails=Object.fromEntries(topics.map(t=>[t.slug,detail(t)]));

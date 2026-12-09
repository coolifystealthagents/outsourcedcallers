











export type Aug20Post = { slug:string; title:string; excerpt:string; minutes:number; published:string; focus:string; owner:string; image:string; body:string };

const articles: Aug20Post[] = [];
export const aug20BlogPosts = articles.map(({body,focus,owner,image,...post})=>post);
export const aug20BlogDetails = Object.fromEntries(articles.map((post) => {
  const paragraphs = post.body.split('\\n\\n');
  const sections = Array.from({length: 6}, (_, index) => ({ heading: ['Start with evidence','Ask a bounded question','Keep authority visible','Make the handoff useful','Review the resulting state','Improve the daily lane'][index], paragraphs: paragraphs.slice(index * 2, index * 2 + 2) }));
  return [post.slug, { published: post.published, mainKeyword: post.title, metaLabel: 'Philippines staffing blog', directAnswerHeading: 'How to run this calling lane with clear evidence', summary: paragraphs[0], takeaways: ['Release a named purpose and approved fields.','Separate observed answers from owner decisions.','Use truthful labels and visible stop conditions.','Route exceptions to the named owner.','Review notes beside the resulting system state.'], decisionTable: [{lane:'Purpose',caller:'Uses the released brief and explains the question.',owner:'Defines the approved purpose.',measure:'Every record has a reason'},{lane:'Evidence',caller:'Records source, answer, uncertainty, and refusal.',owner:'Decides whether evidence is sufficient.',measure:'The note can be checked'},{lane:'Boundary',caller:'Pauses at a sensitive or unsupported request.',owner:'Owns the exception.',measure:'No guess becomes a promise'},{lane:'Handoff',caller:'Sends result, open point, and owner.',owner:'Reviews and updates the workflow.',measure:'The next action is clear'}], planningBands: [{label:'Question',value:'One',note:post.focus},{label:'Evidence',value:'Named',note:'Source and answer stay visible'},{label:'Boundary',value:'Clear',note:'Pause before guessing'},{label:'Owner',value:'Named',note:post.owner}], sections, scripts: [{title:'Opening',text:'I am calling about the approved question and will keep this focused.'},{title:'Clarifying',text:'May I confirm the point you just described so I record it accurately?'},{title:'Boundary',text:`I can record that request, but ${post.owner} needs to decide the next step.`}], workflow: [{step:'1',title:'Prepare',text:'Check the source, purpose, fields, and release rules.'},{step:'2',title:'Ask',text:'Use neutral wording and capture the answer.'},{step:'3',title:'Label',text:'Choose a truthful result and preserve uncertainty.'},{step:'4',title:'Route',text:`Send the open decision to ${post.owner}.`},{step:'5',title:'Review',text:'Compare the note with the resulting system state.'}], faqs: [{q:'What makes this routine useful?',a:'It links one operating question to evidence, an unresolved point, and an accountable owner.'},{q:'What if the record is incomplete?',a:'Pause, record what is missing, and route the exception rather than guessing.'},{q:'What should a manager review?',a:'Review source fidelity, labels, boundaries, preferences, and the resulting queue state.'}], related: [{label:'Appointment setting service',href:'/services/appointment-setting'},{label:'Customer follow-up service',href:'/services/customer-follow-up-calls'},{label:'Call quality review service',href:'/services/call-quality-review'}], sources: [{name:'NIST Cybersecurity Framework',url:'https://www.nist.gov/cyberframework'},{name:'FTC data security guidance',url:'https://www.ftc.gov/business-guidance/privacy-security/data-security'},{name:'FCC consumer calling guidance',url:'https://www.fcc.gov/general/telemarketing-and-telephone-consumer-protection-act'}], image: post.image }];
}));

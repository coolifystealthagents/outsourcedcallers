import type { Detail } from './oct05-blog';

type Draft = {
  slug:string; title:string; excerpt:string; keyword:string; summary:string;
  service:string; sections:Array<{heading:string;paragraphs:string[]}>;
  takeaways:string[]; script:string; faq:{q:string;a:string};
};

const sourceRegister = [
  {name:'NIST Privacy Framework',url:'https://www.nist.gov/privacy-framework'},
  {name:'FTC: Protecting Personal Information',url:'https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business'},
  {name:'FTC: Complying with the Telemarketing Sales Rule',url:'https://www.ftc.gov/business-guidance/resources/complying-telemarketing-sales-rule'},
];

const drafts: Draft[] = [






];

function detail(d: Draft): Detail {
  return {
    published:'2026-10-06', mainKeyword:d.keyword, summary:d.summary, takeaways:d.takeaways,
    decisionTable:[
      {lane:'Standard',caller:'Follow the approved evidence and action rule',owner:'Maintain authority and resolve exceptions',measure:'Accepted actions with complete evidence'},
      {lane:'Uncertain',caller:'Preserve facts and use the hold route',owner:'Decide from authoritative sources',measure:'Uncertainty resolved without unsupported changes'},
      {lane:'Exception',caller:'Stop at the written boundary and escalate',owner:'Accept, decide, and close the handoff',measure:'Exceptions with named closure evidence'}
    ],
    planningBands:[
      {label:'Evidence',value:'Attributable',note:'Record source, time, scope, and confidence.'},
      {label:'Decision',value:'Authorized',note:'Keep caller actions inside written authority.'},
      {label:'Closure',value:'Reconciled',note:'Verify the authoritative state and owner acceptance.'}
    ],
    sections:d.sections,
    scripts:[{title:'Approved boundary',text:d.script}],
    workflow:[
      {step:'1',title:'Identify',text:'Confirm the record, purpose, and current state.'},
      {step:'2',title:'Evidence',text:'Capture attributable facts without unsupported inference.'},
      {step:'3',title:'Decide',text:'Apply the approved rule or route to its owner.'},
      {step:'4',title:'Handoff',text:'Transfer context, boundary, due time, and next action.'},
      {step:'5',title:'Reconcile',text:'Verify closure in the authoritative system.'}
    ],
    faqs:[d.faq],
    related:[{label:'Relevant calling service',href:`/services/${d.service}`},{label:'Call quality review',href:'/services/call-quality-review'},{label:'Plan the role',href:'/contact-us'}],
    sources:sourceRegister,
    banners:[{label:'Operating control',title:d.title,text:d.summary,href:'/contact-us',cta:'Scope the calling role'}],
    image:'/thank-you-hero.png'
  };
}

export const oct05Batch3Entries = drafts.map(d => ({slug:d.slug,title:d.title,excerpt:d.excerpt,detail:detail(d)}));

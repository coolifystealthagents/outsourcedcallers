type Topic={slug:string;title:string;excerpt:string;question:string;unit:string;comparison:string;limit:string;fields:string};
const topics:Topic[]=[





];
const sources='Sources: NIST Privacy Framework (https://www.nist.gov/privacy-framework); FTC Telemarketing Sales Rule (https://www.ftc.gov/legal-library/browse/rules/telemarketing-sales-rule); AAPOR Best Practices (https://aapor.org/standards-and-ethics/best-practices/); Philippines National Privacy Commission, Data Privacy Act guidance (https://privacy.gov.ph/data-privacy-act/).';
function body(t:Topic){return [`Published: September 8, 2026. This research note asks ${t.question}. It is a measurement design for OutsourcedCallers.com operations, not a claim that one practice is universally best.`,`Define the unit as ${t.unit}. Freeze eligibility, observation windows, and exclusion rules before reviewing outcomes. Include unsuccessful records so the dataset does not become a success-only story.`,`Collect ${t.fields}. Minimize identifiers, restrict access, set a retention period, and keep consent and suppression controls independent from the study dataset.`,`Compare ${t.comparison}. Publish counts and denominators for each group, show missing values, and use uncertainty intervals only when the sample and design support them.`,`Scope and limitations: this analysis can describe associations inside the released sample and period. ${t.limit}. Seasonality, source quality, customer mix, caller assignment, and workflow changes may also explain differences.`,`Pilot the codebook on a small sample. Have a second reviewer classify ambiguous records without seeing the first decision, then report exclusions, protocol changes, and unresolved disagreement.`,`Keep the operational conclusion narrow: use a finding to improve a field definition, choose the next controlled test, or identify a handoff for review. Do not turn an aggregate pattern into a promise about an individual call.`,sources];}
export const sep08ResearchPosts=topics.map(t=>({slug:t.slug,title:t.title,excerpt:t.excerpt,published:'2026-09-08',image:'/thank-you-hero.png',body:body(t)}));

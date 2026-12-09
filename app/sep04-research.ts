type Topic={slug:string;title:string;excerpt:string;question:string;unit:string;comparison:string;limit:string;fields:string};
const topics:Topic[]=[





];
const sources='Sources: NIST Privacy Framework (https://www.nist.gov/privacy-framework); FTC Telemarketing Sales Rule (https://www.ftc.gov/legal-library/browse/rules/telemarketing-sales-rule); AAPOR Best Practices (https://aapor.org/standards-and-ethics/best-practices/); Philippines Data Privacy Act guidance (https://privacy.gov.ph/data-privacy-act/).';
function body(t:Topic){return [`Published: September 4, 2026. This note asks ${t.question}. It is a measurement design for OutsourcedCallers.com operations, not a claim that one workflow is universally best.`,`Define the unit as ${t.unit}. Freeze eligibility rules before reviewing results, and include unsuccessful as well as successful contacts so the sample does not quietly become a success-only report.`,`Collect ${t.fields}. Minimize identifiers, restrict access, document retention, and preserve suppression or consent controls independently of the study dataset.`,`Compare ${t.comparison}. Report counts and denominators for every group. Use confidence intervals when the sample supports them, and show missingness rather than silently dropping incomplete records.`,`Evidence scope: the analysis can describe associations inside the released sample and period. ${t.limit}. Seasonality, list source, customer mix, caller assignment, and workflow changes may also explain an observed difference.`,`Run a small pilot and have a second reviewer test ambiguous classifications without seeing the first decision. Publish the codebook, exclusions, changes made after launch, and disagreements that remain unresolved.`,`Operational use should stay narrow: use the finding to choose the next controlled test, improve a field definition, or identify a handoff for review. Do not turn a descriptive difference into a promise about an individual call.`,sources];}
export const sep04ResearchPosts=topics.map(t=>({slug:t.slug,title:t.title,excerpt:t.excerpt,published:'2026-09-04',image:'/thank-you-hero.png',body:body(t)}));

import { buildResearchBody, type Source, type Study } from './sep18-run2-research';

const checked = '2026-09-23';
const privacy: Source = { title: 'NIST Privacy Framework', publisher: 'National Institute of Standards and Technology', url: 'https://www.nist.gov/privacy-framework', checked };
const security: Source = { title: 'Protecting Personal Information: A Guide for Business', publisher: 'Federal Trade Commission', url: 'https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business', checked };
const dpa: Source = { title: 'Republic Act No. 10173: Data Privacy Act of 2012', publisher: 'Official Gazette of the Republic of the Philippines', url: 'https://www.officialgazette.gov.ph/2012/08/15/republic-act-no-10173/', checked };
const tsr: Source = { title: 'Telemarketing Sales Rule', publisher: 'Federal Trade Commission', url: 'https://www.ftc.gov/legal-library/browse/rules/telemarketing-sales-rule', checked };
const calls: Source = { title: 'Unwanted Calls, Texts, and Faxes', publisher: 'Federal Communications Commission', url: 'https://www.fcc.gov/general/unwanted-calls-texts-and-faxes', checked };
const records: Source = { title: 'Records Management Regulations, Policy, and Guidance', publisher: 'National Archives and Records Administration', url: 'https://www.archives.gov/records-mgmt/policy', checked };

const studies: Study[] = [





];

export const sep23ResearchPosts = studies.map((study) => ({
  slug: study.slug,
  title: study.title,
  excerpt: study.excerpt,
  published: '2026-09-23' as const,
  image: '/thank-you-hero.png',
  body: buildResearchBody(study),
  handoff: { href: study.link, label: `Review ${study.service}`, text: `Use this protocol to define evidence, decision boundaries, and owner handoffs before planning ${study.service} with a Philippines-based team.` },
}));

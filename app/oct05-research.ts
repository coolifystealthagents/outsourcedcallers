import { type Source } from './sep18-run2-research';

const checked = '2026-10-05';
const privacy: Source = { title: 'NIST Privacy Framework', publisher: 'National Institute of Standards and Technology', url: 'https://www.nist.gov/privacy-framework', checked };
const security: Source = { title: 'Protecting Personal Information: A Guide for Business', publisher: 'Federal Trade Commission', url: 'https://www.ftc.gov/business-guidance/resources/protecting-personal-information-guide-business', checked };
const dpa: Source = { title: 'Republic Act No. 10173: Data Privacy Act of 2012', publisher: 'National Privacy Commission of the Philippines', url: 'https://privacy.gov.ph/data-privacy-act/', checked };
const tsr: Source = { title: 'Complying with the Telemarketing Sales Rule', publisher: 'Federal Trade Commission', url: 'https://www.ftc.gov/business-guidance/resources/complying-telemarketing-sales-rule', checked };
const calls: Source = { title: 'Unwanted Calls/Texts - Phone', publisher: 'Federal Communications Commission', url: 'https://consumercomplaints.fcc.gov/hc/en-us/articles/115002234203-Unwanted-Calls-Texts-Phone', checked };
const records: Source = { title: 'Records Management Regulations, Policy, and Guidance', publisher: 'National Archives and Records Administration', url: 'https://www.archives.gov/records-mgmt/policy', checked };
const aapor: Source = { title: 'Best Practices for Survey Research', publisher: 'American Association for Public Opinion Research', url: 'https://aapor.org/standards-and-ethics/best-practices/', checked };

type Article = {
  slug: string;
  title: string;
  excerpt: string;
  service: string;
  link: string;
  sources: Source[];
  body: string[];
};

const articles: Article[] = [





];

export const oct05ResearchPosts = articles.map((article) => ({
  slug: article.slug,
  title: article.title,
  excerpt: article.excerpt,
  published: '2026-10-06' as const,
  image: '/thank-you-hero.png',
  body: [
    ...article.body,
    `Sources: ${article.sources.map((source) => `${source.title} | ${source.publisher} | ${source.url} | checked ${source.checked}`).join(' || ')}`,
  ],
  handoff: {
    href: article.link,
    label: `Review ${article.service}`,
    text: `Use this research to define evidence, decision boundaries, and owner handoffs before planning ${article.service} with a Philippines-based team.`,
  },
}));

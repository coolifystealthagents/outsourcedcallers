import { sectionPhoto } from "../../../section-photos";
import serviceReviews from "../service-reviews.json";
import { callHandoffs } from '../call-handoffs';
import { callingEditorial } from '../calling-editorial';
import Image from 'next/image';
import '../call-directory.css';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header, Footer, JsonLd } from '../../components';
import { commercialHeroDimensions, commercialServices, getServiceBySlug } from '../../commercial-data';
import { servicePhotography } from '../../service-photography';
import '../../commercial.css';
import './calling-guide.css';

const base = 'https://outsourcedcallers.com';

export function generateStaticParams() {
  return commercialServices.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const service = getServiceBySlug((await params).slug);
  if (!service) return { title: 'Service not found', robots: { index: false, follow: false } };
  const url = `${base}/services/${service.slug}`;
  const image = { url: service.heroImage, ...commercialHeroDimensions[service.heroImage], alt: service.heroAlt };
  return {
    title: `${service.title} | Outsourced Callers`, description: service.description,
    alternates: { canonical: url },
    openGraph: { title: service.title, description: service.description, url, type: 'website', images: [image] },
    twitter: { card: 'summary_large_image', title: service.title, description: service.description, images: [image] },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const service = getServiceBySlug((await params).slug);
  if (!service) notFound();
  const bodyPhoto = sectionPhoto(service.slug, 0);
  const review = serviceReviews[service.slug as keyof typeof serviceReviews];
  const handoff = callHandoffs[service.slug];
  const editorial = callingEditorial[service.slug];
  const faqs = [...service.faqs, ...(handoff ? [{q:handoff.q,a:handoff.a}] : []), editorial.faq, {q:review.question,a:review.answer}];
  const url = `${base}/services/${service.slug}`;
  const related = service.related.map(getServiceBySlug).filter((item): item is NonNullable<typeof item> => Boolean(item));
  const schema = {
    '@context': 'https://schema.org', '@graph': [
      { '@type': 'WebPage', '@id': `${url}#page`, name: service.title, description: service.description, url, primaryImageOfPage: service.heroImage, mainEntity: { '@id': `${url}#service` } },
      { '@type': 'Service', '@id': `${url}#service`, name: service.title, description: service.description, url, areaServed: 'Worldwide', serviceType: 'Outsourced calling operations', provider: { '@type': 'Organization', name: 'Outsourced Callers', url: base } },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: faqs.map(faq => ({ '@type': 'Question', name: faq.q, acceptedAnswer: { '@type': 'Answer', text: faq.a } })) },
      { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: base }, { '@type': 'ListItem', position: 2, name: 'Services', item: `${base}/services` }, { '@type': 'ListItem', position: 3, name: service.title, item: url }] },
    ],
  };

  return <><Header /><main className="oc-commercial oc-service-guide" id="main-content" tabIndex={-1}><JsonLd data={schema} />
    <section className="oc-guide-hero">
      <div className="oc-shell oc-guide-hero-grid">
        <div className="oc-guide-hero-copy">
          <a className="oc-guide-back" href="/services">All calling services</a>
          <h1>{service.title}</h1><p className="oc-guide-lead">{service.description}</p>
          <div className="oc-guide-actions"><a className="oc-button" href="/contact">Discuss this calling service</a><a className="oc-guide-secondary" href="#scope">Explore the scope</a></div>
        </div>
        <figure className="oc-guide-hero-image"><Image unoptimized src={servicePhotography[service.slug].src} width={2000} height={1333} alt={servicePhotography[service.slug].alt} priority sizes="(max-width: 820px) 92vw, 48vw" /></figure>
      </div>
    </section>

    <nav className="oc-guide-nav" aria-label="On this page"><div className="oc-shell">
      <a href="#overview">Overview</a><a href="#scope">Scope</a><a href="#outcomes">Outcomes</a><a href="#workflow">Workflow</a><a href="#tools">Tools and fit</a><a href="#examples">Examples</a><a href="#faq">FAQ</a>
    </div></nav>

    <section className="oc-guide-section" id="overview"><div className="oc-shell oc-guide-overview">
      <h2>{editorial.heading}</h2><div className="oc-guide-prose"><p>{service.problem}</p><p>{editorial.overview}</p><p><strong>Best suited to:</strong> {service.audience}</p></div>
    </div></section>

    <section className="oc-guide-section oc-guide-scope" id="scope"><div className="oc-shell oc-guide-feature">
      <figure className="oc-guide-photo"><Image src={bodyPhoto.src} alt={bodyPhoto.alt} width={2048} height={1374} unoptimized sizes="(max-width: 820px) 92vw, 48vw" /><figcaption>Illustrative workplace scene</figcaption></figure>
      <div><h2>What your team can delegate</h2>
        <ul className="oc-guide-responsibilities">{editorial.tasks.map(task=><li key={task.title}><CheckIcon/><div><h3>{task.title}</h3><p>{task.body}</p></div></li>)}</ul>
      </div>
    </div></section>

    <section className="oc-guide-section" id="outcomes"><div className="oc-shell">
      <h2>Common challenges and how calling support helps</h2>
      <div className="oc-guide-trio">{editorial.challenges.map(challenge=><article key={challenge.title}><h3>{challenge.title}</h3><p>{challenge.body}</p></article>)}</div>
      <div className="oc-guide-pair oc-guide-records">
        <div><h3>Work in scope</h3><Checklist items={service.scope}/></div>
        <div><h3>Outputs your team can inspect</h3><Checklist items={service.deliverables}/></div>
      </div>
    </div></section>

    <section className="oc-guide-section oc-guide-dark" id="workflow"><div className="oc-shell">
      <h2>How the calling process works</h2>
      <div className="oc-guide-trio oc-guide-process">{service.workflow.map(step=><article key={step.title}><FlowIcon/><h3>{step.title}</h3><p>{step.body}</p></article>)}</div>
      <div className="oc-guide-preparation"><h3>What your team provides</h3><Checklist items={service.inputs}/></div>
    </div></section>

    <section className="oc-guide-section" id="tools"><div className="oc-shell oc-guide-pair oc-guide-fit">
      <div><h2>Tools and working environment</h2><p>Examples to discuss when defining the role. Confirm supported access, configurations and experience during intake.</p><Checklist items={editorial.tools}/></div>
      <div><h2>Industries and teams this can help</h2><Checklist items={editorial.fit}/></div>
    </div></section>

    <section className="oc-guide-section oc-guide-boundaries"><div className="oc-shell">
      <h2>Human decisions and quality checks</h2><div className="oc-guide-pair oc-guide-records">
        <div><h3>Decisions that remain with your team</h3><Checklist items={service.boundaries}/></div>
        <div><h3>Quality controls</h3><Checklist items={service.qualityControls}/></div>
      </div>
      <div className="oc-guide-review"><h3>Review the evidence and outcome</h3><p>{editorial.review}</p></div>
    </div></section>

    <section className="oc-guide-section" id="examples"><div className="oc-shell">
      <h2>How the work looks in practice</h2><div className="oc-guide-example-list">{service.scenarios.map(scenario=><article key={scenario.title}><h3>{scenario.title}</h3><p>{scenario.body}</p></article>)}</div>
      <div className="oc-guide-handoff">
        {handoff ? <div><h3>{handoff.title}</h3><p>{handoff.scenario}</p><h3>What the receiving team gets</h3><p>{handoff.output}</p></div> : null}
        <aside><p className="oc-guide-label">Illustrative example</p><h3 data-service-review="">{review.heading}</h3><p>{review.example}</p></aside>
      </div>
    </div></section>

    <section className="oc-guide-section oc-guide-faq" id="faq"><div className="oc-shell">
      <h2>Frequently asked questions</h2>{faqs.map(faq=><details key={faq.q} data-service-review-faq={faq.q === review.question ? '' : undefined}><summary>{faq.q}</summary><p>{faq.a}</p></details>)}
    </div></section>

    <section className="oc-guide-section" id="related"><div className="oc-shell"><h2>Related calling services</h2><div className="oc-guide-related">{related.map(item=><a href={`/services/${item.slug}`} key={item.slug}><h3>{item.title}</h3><p>{item.description}</p><span>Read the service guide</span></a>)}</div></div></section>

    <section className="oc-guide-section oc-final oc-guide-final"><div><h2>Plan your {service.title.toLowerCase()} workflow.</h2><p>Share your current call queue, approved language and receiving owner during a free discovery consultation.</p></div><div><a className="oc-button oc-button-light" href="/contact-us">Book a free discovery call</a></div></section>
  </main><Footer /></>;
}

function CheckIcon() {
  return <svg className="oc-guide-check" aria-hidden="true" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10"/><path d="m7 12 3 3 6-6"/></svg>;
}

function Checklist({items}:{items:string[]}) {
  return <ul className="oc-guide-checklist">{items.map(item=><li key={item}><CheckIcon/><span>{item}</span></li>)}</ul>;
}

function FlowIcon() {
  return <svg className="oc-guide-flow-icon" aria-hidden="true" viewBox="0 0 32 32" fill="none"><path d="M5 8h15m-15 8h22M5 24h15m3-12 4 4-4 4"/><circle cx="5" cy="8" r="2"/><circle cx="5" cy="24" r="2"/></svg>;
}

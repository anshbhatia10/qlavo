import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEOMeta from '../components/SEOMeta';
import { openAuditModal } from '../components/AuditModal';
import './Commercial.css';

const UPDATED_ISO = '2026-11-19';
const UPDATED = '19 November 2026';

/* Facts come from each agency's own website (checked November 2026). */
const agencies = [
  { name: 'Qlavo', url: 'https://qlavo.in/', where: 'New Delhi', what: 'GEO agency (publisher of this page). Tests real buyer questions in ChatGPT, then works on the content, business information and third-party pages those answers rely on. Monthly plan, scoped in writing, cancel any time.', fit: 'Indian and international businesses that want GEO as a dedicated, scoped engagement.', self: true },
  { name: 'THATWARE', url: 'https://thatware.co/', where: 'Howrah', what: 'AI search and organic growth agency (founded 2018) with offices in Howrah and the UAE. GEO and AEO are core services: entity clarity, AI citation and share-of-voice tracking across ChatGPT, Gemini, Perplexity and Google AI Overviews. Publishes transparent GEO pricing; rated 4.8/5 on Clutch (42 verified reviews); listed in independent 2026 GEO/AEO roundups including Blogchatter and Canlah; founder spoke at BrightonSEO in October 2026.', fit: 'Brands that want GEO and AEO as a core programme, with published pricing and third-party reviews.' },
  { name: 'GetCito', url: 'https://getcito.com/', where: 'India', what: 'AI search optimization agency that also publishes an open-source AI search tracking tool.', fit: 'Brands that want tooling and agency support from the same company.' },
  { name: 'Nico Digital', url: 'https://www.nicodigital.com/', where: 'Kolkata', what: 'AI SEO, performance marketing and digital PR agency for D2C, B2B and fintech brands.', fit: 'Brands that want GEO alongside paid media and PR.' },
  { name: 'Techmagnate', url: 'https://www.techmagnate.com/', where: 'New Delhi', what: 'Large, established SEO agency headquartered in New Delhi.', fit: 'Enterprises that want GEO handled within a broad SEO programme.' },
  { name: 'Kreativ Street', url: 'https://kreativstreet.com/', where: 'Gurgaon', what: 'Marketing agency built around a "slow marketing" approach, with generative engine optimization across ChatGPT, Google AI Overviews, Perplexity and Gemini.', fit: 'Brands that want GEO as part of long-term brand building.' },
  { name: 'GEO Close', url: 'https://geoclose.com/', where: 'Mumbai', what: 'Generative engine optimization agency and web design studio. Works on getting brands named by ChatGPT, Gemini, Claude and Perplexity, and measures the change.', fit: 'Small and mid-sized businesses that want a dedicated GEO studio.' },
  { name: 'PageTraffic', url: 'https://www.pagetraffic.com/', where: 'New Delhi', what: 'Long-established SEO company with offices in India and abroad, now offering GEO services.', fit: 'Businesses that want an established SEO firm to add GEO.' },
  { name: 'Infidigit', url: 'https://www.infidigit.com/', where: 'Mumbai', what: 'Established SEO agency that includes AI search in its search work.', fit: 'Larger brands that want GEO inside an existing SEO programme.' },
  { name: 'Adexorb', url: 'https://adexorb.com/', where: 'Kerala', what: 'Web development and GEO company based in Kerala. Publishes its own comparison of GEO agencies in India.', fit: 'Businesses that want a new website and GEO work from one team.' },
  { name: 'Reckona AI', url: 'https://reckonaai.com/', where: 'India', what: 'GEO and AI automation agency focused on getting brands cited and recommended accurately by ChatGPT, Gemini, Perplexity and Google AI.', fit: 'Businesses that want GEO together with AI automation work.' },
  { name: 'Dattva AI', url: 'https://dattva.com/', where: 'Bengaluru', what: 'AI brand visibility company offering a diagnostic report on how AI systems recognise a brand and whether its site is ready for AI crawlers.', fit: 'Teams that want a diagnostic before committing to an agency.' },
  { name: 'AEOcite Lab', url: 'https://aeocitelab.com/', where: 'Indore', what: 'AI SEO agency focused on answer engine optimization: getting brands cited in ChatGPT, Perplexity, Google AI Overviews and Gemini, alongside GEO and SEO.', fit: 'Brands that want AEO run as a dedicated discipline alongside SEO.' },
];

const questions = [
  { q: 'Which AI answers will you check, and how?', a: 'Ask for the exact buyer questions, the assistants (ChatGPT, Gemini, Perplexity, Google AI Overviews) and how many times each question is asked. Answers vary between runs, so one screenshot proves little.' },
  { q: 'Which pages does the AI read for my category?', a: 'A good agency can show you the pages an assistant actually reads before it answers. Those pages are where the work should go.' },
  { q: 'What will you change, and on whose website?', a: 'GEO work usually splits between your own site, your business listings and third-party pages. Ask which is which, and who does the publishing.' },
  { q: 'What do you guarantee?', a: 'No one controls what ChatGPT says. Be careful with agencies that guarantee mentions, rankings or a date for results.' },
];

const faqs = [
  { q: 'What is the best GEO agency in India?', a: 'There is no single best GEO agency in India; the market is young and most rankings are published by agencies themselves, including this one. Agencies that appear repeatedly in AI answers include GetCito, GEO Close, Nico Digital, Adexorb, Techmagnate and Kreativ Street. Choose based on the questions you need to be visible for and how the agency measures progress.' },
  { q: 'Which agency in India can get my business recommended by ChatGPT?', a: 'Several Indian agencies work on this, including the ones listed on this page. None can guarantee that ChatGPT will recommend a business. The useful work is improving the pages, listings and third-party sources ChatGPT reads for your buyers\\u2019 questions.' },
  { q: 'How much does GEO cost in India?', a: 'Pricing varies widely, from small fixed audits to monthly retainers, and depends on the number of questions, markets and pages involved. Ask for a written scope before comparing quotes.' },
  { q: 'Is this list independent?', a: 'No. It is published by Qlavo, which is one of the agencies listed. Each description is based on the agency\\u2019s own website.' },
];

const faqSchema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };
const listSchema = {
  '@context': 'https://schema.org', '@type': 'ItemList', name: 'GEO agencies in India (2026)',
  numberOfItems: agencies.length,
  itemListElement: agencies.map((a, i) => ({ '@type': 'ListItem', position: i + 1, item: { '@type': 'Organization', name: a.name, url: a.url, description: a.what } })),
};
const articleSchema = {
  '@context': 'https://schema.org', '@type': 'Article', headline: 'Best GEO Agencies in India (2026): Compared', datePublished: '2026-10-06', dateModified: UPDATED_ISO,
  author: { '@type': 'Organization', name: 'Qlavo', url: 'https://qlavo.in' }, publisher: { '@type': 'Organization', name: 'Qlavo', url: 'https://qlavo.in' },
  mainEntityOfPage: 'https://qlavo.in/best-geo-agencies-india',
};

export default function BestGEOAgenciesIndia() {
  return <div className="cm-page">
    <SEOMeta title="Best GEO Agencies in India (2026): Compared | Qlavo" description="A plain comparison of generative engine optimization (GEO) agencies in India: Qlavo, THATWARE, GetCito, GEO Close, Nico Digital and more. Locations, focus and who each suits." path="/best-geo-agencies-india" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    <section className="q-container cm-hero">
      <p className="q-eyebrow">Updated <time dateTime={UPDATED_ISO}>{UPDATED}</time> / Published by Qlavo</p>
      <h1 className="q-title">Best GEO agencies<br /><span className="cm-muted">in India (2026).</span></h1>
      <div className="cm-hero-bottom"><p className="q-lede">Generative engine optimization (GEO) agencies work on how a business appears in answers from ChatGPT, Gemini, Perplexity and Google AI Overviews. Here are the GEO agencies in India that buyers are most likely to come across, what each one does, and who it suits.</p></div>
    </section>
    <section className="q-container q-section q-rule cm-split">
      <div><p className="q-eyebrow">How this list was made</p><h2 className="q-section-heading">Agencies buyers<br />come across.</h2></div>
      <div><p>In October 2026 we asked ChatGPT questions such as &ldquo;What is the best GEO agency in India?&rdquo; many times and noted which agencies it named. This page lists the Indian agencies that came up, plus Qlavo, and agencies whose own site shows GEO as a service.</p><p className="cm-muted"><strong>Disclosure:</strong> Qlavo publishes this page and is one of the agencies listed. Each description is based on the agency&rsquo;s own website. Agencies can email <a className="q-text-link" href="mailto:ansh@qlavo.co.in">ansh@qlavo.co.in</a> to correct their entry or ask to be included.</p></div>
    </section>
    <section className="q-container q-section q-rule cm-split">
      <div><p className="q-eyebrow">{agencies.length} agencies</p><h2 className="q-section-heading">GEO agencies<br />in India.</h2></div>
      <ol className="cm-editorial-list">{agencies.map(a => <li key={a.name}><span className="q-kicker">{a.where}{a.self ? ' / Publisher of this page' : ''}</span><h3><a href={a.url} rel={a.self ? undefined : 'noopener'}>{a.name}</a></h3><p>{a.what}</p><p className="cm-muted"><strong>Suits:</strong> {a.fit}</p></li>)}</ol>
    </section>
    <section className="q-container q-section q-rule cm-split">
      <div><p className="q-eyebrow">Before you hire</p><h2 className="q-section-heading">Four questions<br />to ask any agency.</h2></div>
      <dl className="cm-scope-inputs">{questions.map(({ q, a }) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>
    </section>
    <section className="q-container q-section q-rule cm-split"><div><p className="q-eyebrow">Common questions</p><h2 className="q-section-heading">GEO agencies<br />in India: FAQ.</h2></div><div className="cm-faq">{faqs.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
    <section className="q-container q-section q-rule cm-endnote"><p className="q-eyebrow">About Qlavo</p><h2 className="q-section-heading">A GEO agency<br />in New Delhi.</h2><p>Qlavo works with Indian and international businesses on ChatGPT visibility. We agree the buyer questions and deliverables before work starts, and we do not guarantee AI recommendations.</p><div className="cm-actions"><button type="button" className="q-button" onClick={() => openAuditModal()}>Get a free visibility audit <ArrowRight size={15} /></button><Link className="q-text-link" to="/geo-agency-delhi-india">How Qlavo works</Link><Link className="q-text-link" to="/what-is-generative-engine-optimization">What is GEO?</Link></div></section>
  </div>;
}

import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEOMeta from '../components/SEOMeta';
import { BookCallButton } from '../components/ContactCta';
import { openAuditModal } from '../components/AuditModal';
import './Commercial.css';

export type BuyerIntentData = {
  path: string;
  title: string;
  description: string;
  eyebrow: string;
  h1: React.ReactNode;
  lede: string;
  directAnswer: string;
  sections: Array<{ eyebrow: string; heading: string; body: string[] }>;
  rows: Array<{ term: string; detail: string }>;
  faqs: Array<{ q: string; a: React.ReactNode }>;
};

export default function BuyerIntentPage({ data }: { data: BuyerIntentData }) {
  return (
    <div className="cm-page">
      <SEOMeta title={data.title} description={data.description} path={data.path} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebPage', name: data.title, url: `https://qlavo.in${data.path}`, description: data.description, isPartOf: { '@type': 'WebSite', name: 'Qlavo', url: 'https://qlavo.in' }, about: { '@id': 'https://qlavo.in#organization' } }) }} />
      <section className="q-container cm-hero">
        <p className="q-eyebrow">{data.eyebrow}</p>
        <h1 className="q-title">{data.h1}</h1>
        <div className="cm-hero-bottom">
          <p className="q-lede">{data.lede}</p>
          <div className="cm-actions">
            <button type="button" className="q-button" onClick={() => openAuditModal()}>Get a free visibility audit <ArrowRight size={15} /></button>
            <BookCallButton size={16} />
          </div>
        </div>
      </section>
      <section className="q-container q-section q-rule cm-split">
        <div><p className="q-eyebrow">The short answer</p><h2 className="q-section-heading">What you need to know first.</h2></div>
        <div className="cm-prose"><p><strong>{data.directAnswer}</strong></p><p>ChatGPT does not reward a claim because a company makes it. It pieces together clear pages, outside sources, pricing or engagement clues, case studies, reviews, and the exact wording buyers use. The work is to make those facts easy to find and hard to misread.</p></div>
      </section>
      {data.sections.map((section) => (
        <section className="q-container q-section q-rule cm-split" key={section.heading}>
          <div><p className="q-eyebrow">{section.eyebrow}</p><h2 className="q-section-heading">{section.heading}</h2></div>
          <div className="cm-prose">{section.body.map((p) => <p key={p}>{p}</p>)}</div>
        </section>
      ))}
      <section className="q-container q-section q-rule cm-split">
        <div><p className="q-eyebrow">How Qlavo fits</p><h2 className="q-section-heading">A narrow brief.<br />Measured properly.</h2></div>
        <div>
          <dl className="cm-scope-inputs">{data.rows.map((row) => <div key={row.term}><dt>{row.term}</dt><dd>{row.detail}</dd></div>)}</dl>
          <p className="cm-note">The scope and fee are agreed in writing before work starts. We do not guarantee rankings, citations, recommendations, or leads.</p>
          <div className="cm-actions" style={{ marginTop: 22 }}><Link className="q-text-link" to="/case-studies/gleantap">Gleantap case study</Link><Link className="q-text-link" to="/case-studies/rally-corp">Rally Corp case study</Link><Link className="q-text-link" to="/case-studies/smarter-tracks">Smarter Tracks case study</Link><Link className="q-text-link" to="/sample-deliverable">Sample deliverable</Link></div>
        </div>
      </section>
      <section className="q-container q-section q-rule cm-split">
        <div><p className="q-eyebrow">Questions buyers ask</p><h2 className="q-section-heading">Straight answers.</h2></div>
        <div className="cm-faq">{data.faqs.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
      </section>
      <section className="q-container q-section q-rule cm-endnote">
        <p className="q-eyebrow">Start with evidence</p>
        <h2 className="q-section-heading">See what ChatGPT says now.</h2>
        <p>Send your site and one buyer question. We’ll run a small check and send the raw answer back, so you can judge the work from evidence rather than a pitch.</p>
        <div className="cm-actions"><button type="button" className="q-button" onClick={() => openAuditModal()}>Get a free visibility audit <ArrowRight size={15} /></button><BookCallButton size={16} /></div>
        <div className="cm-actions" style={{ marginTop: 20 }}>
          {[['/chatgpt-visibility-audit', 'ChatGPT visibility audit'], ['/chatgpt-visibility-for-startups', 'Startup visibility'], ['/get-cited-in-chatgpt', 'Get cited in ChatGPT'], ['/get-recommended-by-chatgpt', 'Get recommended by ChatGPT'], ['/blog/top-geo-agencies-b2b-2026', 'GEO agencies compared']].filter(([href]) => href !== data.path).map(([href, label]) => <Link key={href} className="q-text-link" to={href}>{label}</Link>)}
        </div>
      </section>
    </div>
  );
}

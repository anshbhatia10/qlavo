import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import SEOMeta from '../components/SEOMeta';
import { openAuditModal } from '../components/AuditModal';
import './Commercial.css';
import './CaseStudy.css';

const TIMELINE: [string, string, string][] = [
  ['Start', '14 December', 'Work begins on five pages, one for each buyer question.'],
  ['Day 5', '19 December', 'All five pages are fact-checked, approved and live on gleantap.com.'],
  ['Day 8', '22 December', 'ChatGPT’s search can already find four of the five.'],
  ['Day 14', '28 December', 'Fifty fresh chats run live on a video call with Gleantap’s CEO. Gleantap is named in 48.'],
];

const RESULTS: [string, number, number][] = [
  ['best customer retention and SMS marketing software for family entertainment centers', 1, 10],
  ['best CRM for a family entertainment center with multiple locations', 0, 10],
  ['what’s the best text and email marketing tool for a trampoline park', 1, 10],
  ['what software can automatically follow up with birthday party inquiries for our arcade', 0, 8],
  ['alternatives to Patch Retention for family entertainment centers', 1, 10],
];

const WORK = [
  ['Read the searches behind each answer', 'ChatGPT turns a buyer’s question into its own web searches. We recorded those searches, the pages it opened and the companies it picked, across all 50 starting chats.'],
  ['Wrote one page per question', 'Five pages for gleantap.com, each answering one question directly, with a comparison table and published prices. Titles and headings follow the words ChatGPT was searching for.'],
  ['Checked every claim against its source', 'Facts about Gleantap came from Gleantap. Facts about other products came from their own websites. That check led to about 25 corrections before anything went live.'],
  ['Waited for the index, then measured', 'We checked whether ChatGPT’s search could find each page before testing the questions again.'],
];

export default function CaseStudyGleantap() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: 'Gleantap: from 3 of 50 to 48 of 50 ChatGPT answers in 14 days',
    datePublished: '2027-01-02',
    author: { '@type': 'Organization', name: 'Qlavo', url: 'https://qlavo.in' },
    publisher: { '@type': 'Organization', name: 'Qlavo', url: 'https://qlavo.in' },
    about: { '@type': 'Organization', name: 'Gleantap', url: 'https://gleantap.com' },
    mainEntityOfPage: 'https://qlavo.in/case-studies/gleantap',
  };
  return (
    <div className="cm-page cs-page">
      <SEOMeta
        title="Case Study: Gleantap on ChatGPT | Qlavo"
        description="Gleantap went from 3 of 50 to 48 of 50 ChatGPT answers in 14 days and won all five buyer questions, checked live on a call with its CEO."
        path="/case-studies/gleantap"
      />
      <Helmet><script type="application/ld+json">{JSON.stringify(jsonLd)}</script></Helmet>

      <section className="q-container cm-hero cs-hero">
        <p className="q-eyebrow">Case study / Gleantap</p>
        <h1 className="q-title">From 3 of 50 to 48 of 50.<br /><span className="cm-muted">In 14 days, our fastest result yet.</span></h1>
        <div className="cs-facts">
          <div><span className="q-kicker">Client</span><p>Gleantap, Inc., customer retention, SMS and email software for gyms, studios and family entertainment centers.</p></div>
          <div><span className="q-kicker">Engagement</span><p>Agreement signed 11 December 2026. Work on the pages ran from 14 December, with the final check on 28 December. ChatGPT only.</p></div>
          <div><span className="q-kicker">Result</span><p>All five buyer questions won, against a target of two. Four of them named Gleantap in 10 chats out of 10.</p></div>
        </div>
      </section>

      <section className="q-container q-section q-rule cs-section" aria-labelledby="cs-timeline">
        <div className="cs-grid">
          <h2 className="q-section-heading cs-h2" id="cs-timeline">The 14 days</h2>
          <ol className="cs-timeline">
            {TIMELINE.map(([day, date, text]) => (
              <li key={day}><div><strong>{day}</strong><span>{date}</span></div><p>{text}</p></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="q-container q-section q-rule cs-section" aria-labelledby="cs-start">
        <div className="cs-grid">
          <h2 className="q-section-heading cs-h2" id="cs-start">The starting point</h2>
          <div className="cs-body">
            <p>Trampoline parks, arcades and family entertainment centers ask ChatGPT which software to buy. It kept giving them the same names: ROLLER appeared in 48 of the 50 starting answers and CenterEdge in 43.</p>
            <p>On 11 December we asked five agreed buyer questions, ten times each, in fresh US chats on a free account. Gleantap was named in 3 of the 50 answers and won none of the questions.</p>
          </div>
        </div>
      </section>

      <section className="q-container q-section q-rule cs-section" aria-labelledby="cs-work">
        <div className="cs-grid">
          <h2 className="q-section-heading cs-h2" id="cs-work">What we did</h2>
          <ol className="cs-work">{WORK.map(([t, d], i) => <li key={t}><span className="q-kicker">0{i + 1}</span><div><h3>{t}</h3><p className="cm-muted">{d}</p></div></li>)}</ol>
        </div>
      </section>

      <section className="q-container q-section q-rule cs-section" aria-labelledby="cs-results">
        <div className="cs-grid">
          <h2 className="q-section-heading cs-h2" id="cs-results">The results</h2>
          <div className="cs-body">
            <p>Each figure is how many of ten fresh US chats named Gleantap. A question counts as won at 5 or more.</p>
            <div className="cs-table-wrap">
              <table className="cs-table cs-table-ba">
                <thead><tr><th scope="col">Buyer question</th><th scope="col">11 Dec</th><th scope="col">28 Dec</th></tr></thead>
                <tbody>
                  {RESULTS.map(([q, a, b]) => <tr key={q}><th scope="row">{q}</th><td>{a}/10</td><td>{b}/10</td></tr>)}
                  <tr><th scope="row">All 50 chats</th><td>3/50</td><td>48/50</td></tr>
                </tbody>
              </table>
            </div>
            <ul className="cs-points">
              <li>The final 50 chats ran on screen during the call, with ChatGPT’s memory and custom instructions off.</li>
              <li>No answer advised against Gleantap, and all 50 full answers were saved and sent to the client.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="q-container q-section q-rule cs-section" aria-labelledby="cs-limits">
        <div className="cs-grid">
          <h2 className="q-section-heading cs-h2" id="cs-limits">What to keep in mind</h2>
          <div className="cs-body">
            <p>Both misses were on the birthday party question. ChatGPT’s search still couldn’t find that page on the day of the final check, so the 8 of 10 came without it.</p>
            <p>This was one check on one day, and ChatGPT’s answers change. Gleantap also sells to a specific type of buyer, and a crowded market can take longer or not move at all. We do not guarantee a recommendation.</p>
          </div>
        </div>
      </section>

      <section className="q-container q-section q-rule cs-section cs-cta">
        <div className="cs-grid">
          <h2 className="q-section-heading cs-h2">Want the same check for your questions?</h2>
          <div className="cs-body">
            <p className="cm-muted">We run your ten buyer questions before we invoice, and tell you if fewer than four look winnable.</p>
            <div className="cs-cta-actions">
              <button type="button" className="q-button" onClick={() => openAuditModal()}>Get a free visibility audit <ArrowRight size={15} /></button>
              <Link className="q-text-link" to="/case-studies/rally-corp">Rally Corp case study</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

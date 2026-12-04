import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SEOMeta from '../components/SEOMeta';
import { BOOK_CALL_URL, ENQUIRE_EMAIL } from '../components/ContactCta';
import { AuditRequestForm, GptMark } from '../components/AuditModal';
import './Commercial.css';

const bookingUrl = 'https://calendly.com/anshnb07/30min?embed_domain=qlavo.in&embed_type=Inline&hide_event_type_details=1&background_color=ffffff&text_color=111111&primary_color=333333';

export default function Contact() {
  return (
    <div className="cm-page">
      <SEOMeta
        title="Contact Qlavo — Free ChatGPT Visibility Audit or Book a Call"
        description="Request a free ChatGPT visibility audit for your business, email Ansh directly, or book a 30-minute call. Headquartered in New Delhi, working worldwide."
        path="/contact"
      />

      <section className="q-container cm-contact-grid" aria-labelledby="contact-heading">
        <div>
          <p className="q-eyebrow">Contact Qlavo</p>
          <h1 className="q-title" id="contact-heading">Start with a free check.<br /><span className="cm-muted">Or book a quick call.</span></h1>
          <p className="q-lede">
            No sales pitch required. Drop your website and email here and I&rsquo;ll send you what ChatGPT actually says about your category within a day.
          </p>
          <div style={{ marginTop: 28 }}>
            <a className="cm-email q-text-link" href={`mailto:${ENQUIRE_EMAIL}`}>{ENQUIRE_EMAIL}</a>
            <p className="cm-note" style={{ marginTop: 12 }}>
              New Delhi, India &mdash; working with B2B companies worldwide. Scoping this for an agency client?{' '}
              <Link className="q-text-link" to="/partners">See white-label partnerships.</Link>
            </p>
          </div>
        </div>

        <div className="cm-contact-card">
          <span className="v2-finalmock-badge"><GptMark /> Free visibility audit</span>
          <h2>See what ChatGPT says about you.</h2>
          <p>We run your buyer questions in fresh chats (memory off) and email you the raw answers in 24 hours.</p>
          <AuditRequestForm source="contact-page" />
        </div>
      </section>

      <section className="q-container q-rule cm-booking" id="booking" aria-labelledby="booking-heading">
        <div className="cm-booking-intro">
          <p className="q-eyebrow">Prefer to talk live?</p>
          <h2 id="booking-heading">Grab 30 minutes with Ansh.</h2>
          <p>You don&rsquo;t need a finished brief. Bring your website and a rough sense of who buys from you, and we&rsquo;ll scope it together.</p>
        </div>
        <div className="cm-calendar-area">
          <a className="q-quiet-link cm-calendar-direct" href={BOOK_CALL_URL} target="_blank" rel="noopener noreferrer">
            Open directly in Calendly <ArrowUpRight size={14} />
          </a>
          <iframe className="cm-calendar" src={bookingUrl} title="Book a 30-minute discovery call with Ansh at Qlavo" loading="lazy" width="100%" height="740" />
          <p className="cm-note">
            Calendar not loading?{' '}
            <a className="q-text-link" href={BOOK_CALL_URL} target="_blank" rel="noopener noreferrer">
              Open the booking page directly <ArrowUpRight size={12} />
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}

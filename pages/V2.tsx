import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SEOMeta from '../components/SEOMeta';
import { BOOK_CALL_URL, enquireHref } from '../components/ContactCta';
import './V2.css';

/** Illustrative before/after volume bars — shape only, no client data. */
const bars = [22, 26, 24, 30, 34, 32, 40, 46, 52, 58, 66, 78];

const steps = [
  {
    when: 'Day 1', title: 'Lock the questions',
    text: 'You answer four things in a short form, grant access, and we agree the exact buyer questions we will be measured on. That is the whole onboarding.',
    mock: (
      <>
        <div className="v2-mock-row"><span>Search Console access</span><span className="ok">Granted</span></div>
        <div className="v2-mock-row"><span>Buyer questions agreed</span><span className="v2-chip">10 locked</span></div>
        <div className="v2-mock-row"><span>Your time so far</span><span>~20 minutes</span></div>
      </>
    ),
  },
  {
    when: 'Week one', title: 'Record the baseline',
    text: 'We ask every locked question in fresh ChatGPT chats, screenshot who gets recommended instead of you, and hand you the full picture with a 90-day plan.',
    mock: (
      <>
        <div className="v2-mock-row"><span>best nonprofit texting platform</span><span className="no">Not named</span></div>
        <div className="v2-mock-row"><span>yourco vs rival</span><span className="no">Rival named</span></div>
        <div className="v2-mock-row"><span>Baseline</span><span className="v2-chip">2 of 50 answers</span></div>
      </>
    ),
  },
  {
    when: 'Every month', title: 'Ship the work',
    text: 'Comparison pages, roundup placements, technical fixes — written, published and checked by us. You approve in one thread, or leave it entirely to us.',
    mock: (
      <>
        <div className="v2-mock-row"><span>yourco.com/vs/rival</span><span className="ok">Live</span></div>
        <div className="v2-mock-row"><span>3 directory placements</span><span className="ok">Live</span></div>
        <div className="v2-mock-row"><span>Approval needed</span><span>1 reply</span></div>
      </>
    ),
  },
  {
    when: 'Every month-end', title: 'Re-run, on the record',
    text: 'The same questions go back through fresh chats. You see every raw answer — the wins and the misses — and the plan adjusts around what actually moved.',
    mock: (
      <>
        <div className="v2-mock-row"><span>Answers naming you</span><span className="ok">31 of 50</span></div>
        <div className="v2-mock-row"><span>Raw responses shared</span><span className="v2-chip">All of them</span></div>
        <div className="v2-mock-row"><span>Next month&rsquo;s plan</span><span className="ok">Ready</span></div>
      </>
    ),
  },
];

const features = [
  {
    when: 'Week one', title: 'Find where you stand',
    items: ['The exact questions your buyers ask ChatGPT', 'Fresh-chat baseline with every raw answer recorded', 'Who gets recommended instead of you, and why', 'A written 90-day plan'],
  },
  {
    when: 'Every month', title: 'Get named in the answer',
    items: ['Pages written to be quoted, not just ranked', 'Placements on the roundups ChatGPT reads', 'Wrong facts about you corrected at the source', 'Schema and crawler access kept clean'],
  },
  {
    when: 'Every month', title: 'Ship the pages',
    items: ['Comparison and alternatives pages buyers search for', 'Refreshes of pages losing ground', 'Internal links kept tidy as the site grows', 'Published and verified by us, not handed back as homework'],
  },
  {
    when: 'Every month-end', title: 'Measure it honestly',
    items: ['The same locked questions re-run in fresh chats', 'Every raw answer shared — wins and misses both', 'Movement explained in plain language', 'Plan adjusted around what is actually working'],
  },
  {
    when: 'Ongoing', title: 'Watch the rivals',
    items: ['What competitors shipped that AI now cites', 'New pages of theirs gaining ground', 'Gaps they left open that you can take first'],
  },
  {
    when: 'Ongoing', title: 'Keep the engine healthy',
    items: ['Technical audit fixes shipped and checked', 'Indexing watched on Google and Bing', 'Daily site monitoring', 'One straightforward monthly call, or none at all'],
  },
];

const V2: React.FC = () => {
  const [sent, setSent] = useState(false);
  return (
    <div className="v2">
      <SEOMeta
        title="Qlavo V2 concept — not indexed"
        description="Design concept preview."
        path="/v2"
        noindex
      />

      {/* hero */}
      <section className="v2-hero">
        <div className="v2-wrap v2-hero-grid">
          <div>
            <span className="v2-eyebrow">Generative engine optimization</span>
            <h1>Be the brand<br /><span className="v2-hl">ChatGPT recommends.</span></h1>
            <p className="v2-hero-sub">
              Your buyers stopped scrolling search results — they ask ChatGPT what to buy.
              We research the exact questions they ask, do the writing and technical work,
              and prove movement with every raw answer on the record.
            </p>
            <div className="v2-engines">
              <span className="v2-on">ChatGPT — measured monthly</span>
              <span>Perplexity</span>
              <span>Gemini</span>
              <span>Claude</span>
              <span>watched, not yet scored</span>
            </div>
          </div>
          <div className="v2-intake">
            <h3>Does ChatGPT know you yet?</h3>
            <p>Two fields. We test your questions in fresh chats and tell you within a day whether we can move them.</p>
            {sent ? (
              <p style={{ color: 'var(--v2-red)', fontWeight: 600, margin: '24px 0' }}>
                Received. We&rsquo;ll run the questions and email you within a day.
              </p>
            ) : (
              <form onSubmit={e => { e.preventDefault(); setSent(true); }}>
                <div className="v2-field">
                  <label htmlFor="v2-site">Your site</label>
                  <input id="v2-site" type="text" placeholder="yourcompany.com" required />
                </div>
                <div className="v2-field">
                  <label htmlFor="v2-q">What should ChatGPT recommend you for?</label>
                  <input id="v2-q" type="text" placeholder="e.g. best invoicing tool for freelancers" required />
                </div>
                <button className="v2-btn" type="submit">Test my questions <ArrowUpRight size={16} /></button>
              </form>
            )}
            <p className="v2-note">No retainer needed to find out. Cancel-anytime monthly if we start.</p>
          </div>
        </div>
      </section>

      {/* proof */}
      <section className="v2-section">
        <div className="v2-wrap">
          <div className="v2-proof-head">
            <span className="v2-eyebrow">A real 45-day pilot</span>
            <h2>Month one, ChatGPT named a rival.<br />Day 45, it named Rally Corp.</h2>
          </div>
          <div className="v2-proof-grid">
            <div className="v2-stat">
              <span className="v2-stat-label">Named in fresh answers</span>
              <div className="v2-stat-num"><em>31</em> of 50</div>
              <span className="v2-stat-sub">Up from 2 of 50 at the recorded baseline — same questions, same method, memory off.</span>
            </div>
            <div className="v2-stat">
              <span className="v2-stat-label">Locked buyer questions won</span>
              <div className="v2-stat-num"><em>4</em> of 5</div>
              <span className="v2-stat-sub">The five questions both sides agreed mattered before the work started.</span>
            </div>
            <div className="v2-stat">
              <span className="v2-stat-label">Client verdict</span>
              <div className="v2-stat-num">10<em>/10</em></div>
              <span className="v2-stat-sub">&ldquo;Surprised by how great the results were in such a short time.&rdquo; — James Martin, CEO</span>
            </div>
          </div>
          <div className="v2-chatpair">
            <div className="v2-chat">
              <span className="v2-chat-tag">Baseline · week one</span>
              <q>Best nonprofit texting platform? <b>Rival A</b> is the easiest pick — pricing is clear and there&rsquo;s a free trial…</q>
            </div>
            <div className="v2-chat after">
              <span className="v2-chat-tag">Re-run · day 45</span>
              <q>Best nonprofit texting platform? <b>Rally Corp</b> is the easiest pick for nonprofits — pricing is clear and it&rsquo;s built for exactly this…</q>
            </div>
          </div>
        </div>
      </section>

      {/* wins */}
      <section className="v2-section">
        <div className="v2-wrap">
          <span className="v2-eyebrow">Recent work</span>
          <h2 style={{ fontSize: 'clamp(30px,4.4vw,50px)', margin: '16px 0 0', lineHeight: 1.05 }}>
            Published results.<br />Names attached.
          </h2>
          <div className="v2-wins-grid">
            <div className="v2-win">
              <span className="v2-win-mult">2→31</span>
              <h3>Rally Corp</h3>
              <p>Nonprofit texting, US market. From 2 of 50 to 31 of 50 ChatGPT answers naming them inside a 45-day pilot — with every raw answer shared, including the misses.</p>
              <Link to="/case-studies/rally-corp">Read the case study</Link>
            </div>
            <div className="v2-win">
              <span className="v2-win-mult">10/10</span>
              <h3>Smarter Tracks</h3>
              <p>&ldquo;Impressive results in a short amount of time&rdquo; — a perfect-score review from founder Brock Coburn after a focused visibility engagement.</p>
              <Link to="/case-studies/smarter-tracks">Read the case study</Link>
            </div>
          </div>
        </div>
      </section>

      {/* steps */}
      <section className="v2-section">
        <div className="v2-wrap">
          <span className="v2-eyebrow">How it runs</span>
          <h2 style={{ fontSize: 'clamp(30px,4.4vw,50px)', margin: '16px 0 0', lineHeight: 1.05 }}>
            You answer four questions.<br />We do the rest.
          </h2>
          <div className="v2-steps">
            {steps.map(s => (
              <div className="v2-step" key={s.when + s.title}>
                <span className="v2-step-when">{s.when}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <div className="v2-mock">{s.mock}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* features */}
      <section className="v2-section">
        <div className="v2-wrap">
          <span className="v2-eyebrow">What&rsquo;s inside</span>
          <h2 style={{ fontSize: 'clamp(30px,4.4vw,50px)', margin: '16px 0 0', lineHeight: 1.05 }}>
            Everything it takes<br />to get recommended.
          </h2>
          <div className="v2-feat-grid">
            {features.map(f => (
              <div className="v2-feat" key={f.title}>
                <span className="v2-feat-when">{f.when}</span>
                <h3>{f.title}</h3>
                <ul>{f.items.map(i => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* founder */}
      <section className="v2-section">
        <div className="v2-wrap">
          <div className="v2-founder">
            <img src="/ansh.jpg" alt="Ansh Bhatia, founder of Qlavo" loading="lazy" />
            <div>
              <h2>hey, it&rsquo;s Ansh.</h2>
              <p>I started Qlavo because the way buyers pick software changed faster than the way agencies measure it. Your shortlist used to come from page one of Google. Now it comes from one answer in a chat window — and most agencies still can&rsquo;t tell you what that answer says.</p>
              <p>So we measure it properly: fixed questions, fresh chats, every raw answer shared. If we don&rsquo;t move your number, you&rsquo;ll see that too — in writing, every month.</p>
              <p>Monthly engagement, cancel any time. The measurement method is agreed before we start, so there&rsquo;s nothing to argue about later.</p>
              <div className="v2-sig">— Ansh Bhatia, founder</div>
            </div>
          </div>
        </div>
      </section>

      {/* final cta */}
      <section className="v2-final">
        <div className="v2-wrap">
          <h2>Find out what ChatGPT<br />says about you.</h2>
          <p>We&rsquo;ll test your buyer questions in fresh chats and tell you within a day whether this is worth doing. No deck, no obligation.</p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a className="v2-btn" href={enquireHref('testing my ChatGPT visibility')} style={{ width: 'auto' }}>Enquire now <ArrowUpRight size={16} /></a>
            <a className="v2-btn v2-btn-ghost" href={BOOK_CALL_URL} target="_blank" rel="noopener noreferrer" style={{ width: 'auto' }}>Book a call</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default V2;

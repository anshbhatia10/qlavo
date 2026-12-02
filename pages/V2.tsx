import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Search, FileText, LineChart, Wrench, Eye, RefreshCw } from 'lucide-react';
import SEOMeta from '../components/SEOMeta';
import { BOOK_CALL_URL, enquireHref } from '../components/ContactCta';
import { Logo } from '../components/Logo';
import './V2.css';

const ENGINES = ['ChatGPT', 'Claude', 'Gemini', 'Perplexity', 'Grok'];

/** Rotating typewriter word in the hero headline. */
const useTypewriter = (words: string[]) => {
  const [text, setText] = useState('');
  useEffect(() => {
    let word = 0, char = 0, deleting = false, timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const w = words[word];
      if (!deleting) {
        char++;
        setText(w.slice(0, char));
        if (char === w.length) { deleting = true; timer = setTimeout(tick, 1800); return; }
        timer = setTimeout(tick, 90);
      } else {
        char--;
        setText(w.slice(0, char));
        if (char === 0) { deleting = false; word = (word + 1) % words.length; timer = setTimeout(tick, 350); return; }
        timer = setTimeout(tick, 45);
      }
    };
    timer = setTimeout(tick, 500);
    return () => clearTimeout(timer);
  }, [words]);
  return text;
};

const Sparkline: React.FC<{ points: number[]; color?: string }> = ({ points, color = '#fff' }) => {
  const max = Math.max(...points), min = Math.min(...points);
  const w = 260, h = 56;
  const pts = points.map((p, i) => `${(i / (points.length - 1)) * w},${h - 6 - ((p - min) / (max - min || 1)) * (h - 12)}`).join(' ');
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" aria-hidden="true">
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" opacity="0.95" />
    </svg>
  );
};

const V2: React.FC = () => {
  const typed = useTypewriter(ENGINES);
  return (
    <div className="v2">
      <SEOMeta title="Qlavo V2 concept — not indexed" description="Design concept preview." path="/v2" noindex />
      <nav className="v2-nav" aria-label="Concept preview">
        <Link to="/" className="v2-nav-brand"><Logo /> Qlavo</Link>
        <div className="v2-nav-links">
          <a href={enquireHref('working with Qlavo')} className="v2-btn v2-nav-cta">Enquire <ArrowUpRight size={13} /></a>
        </div>
      </nav>

      {/* ── hero ── */}
      <section className="v2-hero">
        {/* floating decorative cards */}
        <div className="v2-float blur" style={{ top: '12%', left: '4%', width: 170, transform: 'rotate(-6deg)' }}>
          <div className="v2-float-head">buyer questions</div>
          <div className="v2-bar" /><div className="v2-bar b2" /><div className="v2-bar b3" />
        </div>
        <div className="v2-float blur" style={{ top: '58%', left: '9%', width: 150, transform: 'rotate(4deg)' }}>
          <div className="v2-float-head">weekly clicks</div>
          <div className="v2-card-big" style={{ fontSize: 26 }}>3,104</div>
        </div>
        <div className="v2-float blur" style={{ top: '16%', right: '5%', width: 160, transform: 'rotate(5deg)' }}>
          <div className="v2-float-head">named in answers</div>
          <div className="v2-card-big" style={{ fontSize: 26 }}>31<span style={{ fontSize: 15, opacity: .5 }}> of 50</span></div>
        </div>
        <div className="v2-float blur" style={{ top: '62%', right: '9%', width: 148, transform: 'rotate(-4deg)' }}>
          <div className="v2-float-head">ai referrals</div>
          <div className="v2-bar b3" /><div className="v2-bar" /><div className="v2-bar b2" />
        </div>

        <div className="v2-wrap v2-hero-inner">
          <h1>
            Get your brand<br />recommended by{' '}
            <span className="v2-type-wrap">
              <span className="v2-type">{typed || '\u00a0'}</span><span className="v2-caret" />
            </span>
          </h1>
          <p className="v2-hero-sub">
            Your buyers stopped scrolling — they ask an AI what to buy.
            We research the exact questions they ask, do the writing and the technical work,
            and prove it moved with every raw answer on the record.
          </p>
          <div className="v2-hero-cta">
            <a className="v2-btn" href={enquireHref('testing my AI visibility')}>Test my questions <ArrowRight /></a>
          </div>
          <p className="v2-hero-note">two fields · answer within a day · no retainer needed to find out</p>
          <div className="v2-founders"><span>RESULTS PUBLISHED WITH NAMES ATTACHED</span></div>
          <div className="v2-founder-logos">
            <span>Rally Corp</span>
            <span>Smarter Tracks</span>
          </div>
        </div>
      </section>

      {/* ── proof ── */}
      <section className="v2-section">
        <div className="v2-wrap">
          <span className="v2-tag">A real 45-day pilot</span>
          <h2 className="v2-h2" style={{ marginTop: 16, maxWidth: 700 }}>
            Month one, ChatGPT named a rival. Day forty-five, it named <em>Rally Corp.</em>
          </h2>
          <div className="v2-proof-grid">
            <img className="v2-proof-img" src="/v2-retro-pc.png" alt="A vintage computer showing a chat answer" loading="lazy" />
            <div className="v2-proof-cards">
              <div className="v2-card">
                <div className="v2-card-head">
                  <span className="v2-card-title">Named in fresh answers</span>
                  <span className="v2-card-big">31<small style={{ fontSize: 18, opacity: .5 }}> of 50</small></span>
                </div>
                <div className="v2-ref-row"><span>Recorded baseline, week one</span><span className="n">2 of 50</span></div>
                <div className="v2-ref-row"><span>Re-run, day forty-five</span><span className="n hot">31 of 50</span></div>
                <div className="v2-ref-row"><span>Locked buyer questions won</span><span className="n hot">4 of 5</span></div>
              </div>
              <div className="v2-card">
                <div className="v2-card-head">
                  <span className="v2-card-title">Client verdict — all seven categories</span>
                  <span className="v2-card-big">10/10</span>
                </div>
                <div className="v2-ref-row"><span>&ldquo;Surprised by how great the results were in such a short time.&rdquo;</span></div>
                <div className="v2-ref-row"><span className="n">James Martin, CEO — full review published verbatim</span></div>
              </div>
            </div>
          </div>

          <div className="v2-chatpair">
            <div className="v2-chatbox">
              <span className="v2-when">Baseline · week one</span>
              <span className="q">&ldquo;Best nonprofit texting platform? <b className="rival">Rival A</b> is the easiest pick — pricing is clear and there&rsquo;s a free trial…&rdquo;</span>
            </div>
            <div className="v2-chatbox after">
              <span className="v2-when">Re-run · day forty-five</span>
              <span className="q">&ldquo;Best nonprofit texting platform? <b className="you">Rally Corp</b> is the easiest pick for nonprofits — it&rsquo;s built for exactly this…&rdquo;</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── wins ── */}
      <section className="v2-section" style={{ paddingTop: 40 }}>
        <div className="v2-wrap">
          <div className="v2-wins-head">
            <h2 className="v2-h2">Recent wins</h2>
            <p>ChatGPT and Google&rsquo;s AI answers read the pages that rank. We made our clients&rsquo; pages the ones worth reading — then measured what changed.</p>
          </div>
          <div className="v2-wins-grid">
            <div className="v2-win sage">
              <div className="v2-win-name">Rally Corp</div>
              <span className="v2-win-tag">Nonprofit texting · US market</span>
              <div className="v2-win-stat">2 of 50 to 31 of 50 answers in 45 days.</div>
              <div className="v2-win-inner">
                <span className="lab">Answers naming Rally · weekly fresh-chat runs</span>
                <div className="num">+29</div>
                <Sparkline points={[2, 2, 3, 4, 6, 9, 12, 15, 19, 24, 28, 31]} />
              </div>
              <p className="v2-win-quote">&ldquo;I was a bit surprised by how great the results were in such a short time. Job well done!&rdquo;</p>
              <span className="v2-win-who">James Martin, CEO — 10/10 in all seven review categories</span>
              <Link className="v2-win-link" to="/case-studies/rally-corp">Read the case study</Link>
            </div>
            <div className="v2-win peach">
              <div className="v2-win-name">Smarter Tracks</div>
              <span className="v2-win-tag">Fleet safety · focused engagement</span>
              <div className="v2-win-stat">A perfect-score review in a short amount of time.</div>
              <div className="v2-win-inner">
                <span className="lab">Review score · every category</span>
                <div className="num">10/10</div>
                <Sparkline points={[10, 10, 10, 10, 10, 10, 10, 10]} color="#ffd9a8" />
              </div>
              <p className="v2-win-quote">&ldquo;Impressive results in a short amount of time.&rdquo;</p>
              <span className="v2-win-who">Brock Coburn, Founder — review published verbatim</span>
              <Link className="v2-win-link" to="/case-studies/smarter-tracks">Read the case study</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── process on rose ── */}
      <section className="v2-section v2-process">
        <div className="v2-wrap">
          <div className="v2-process-head">
            <span className="v2-tag">How it runs</span>
            <h2 className="v2-h2">You answer four questions.<br /><em>We&rsquo;ll do the rest.</em></h2>
          </div>
          <div className="v2-steps">
            <div className="v2-step">
              <div className="v2-step-text">
                <span className="v2-tag">Day one</span>
                <h3>Lock the questions</h3>
                <p>A short form, access to your site and Search Console, and we agree the exact buyer questions we&rsquo;ll be measured on. That&rsquo;s the whole onboarding — about twenty minutes of your time.</p>
              </div>
              <div className="v2-mockcard">
                <div className="v2-mockcard-head"><span className="dots"><i /><i /><i /></span> kickoff — yourco.com</div>
                <div className="v2-mockcard-body">
                  <div className="v2-mock-row"><span>Search Console access</span><span className="ok">Granted</span></div>
                  <div className="v2-mock-row"><span>Buyer questions agreed</span><span className="ok">10 locked</span></div>
                  <div className="v2-mock-row"><span>Your time so far</span><span className="dim">~20 min</span></div>
                </div>
              </div>
            </div>
            <div className="v2-step">
              <div className="v2-step-text">
                <span className="v2-tag">Week one</span>
                <h3>Record the baseline</h3>
                <p>Every locked question goes through fresh ChatGPT chats. You see exactly who gets recommended instead of you, what the answers get wrong, and the written 90-day plan.</p>
              </div>
              <div className="v2-mockcard">
                <div className="v2-mockcard-head"><span className="dots"><i /><i /><i /></span> baseline — 50 fresh chats</div>
                <div className="v2-mockcard-body">
                  <div className="v2-mock-row"><span>best nonprofit texting platform</span><span className="no">Rival named</span></div>
                  <div className="v2-mock-row"><span>yourco vs rival</span><span className="no">Rival named</span></div>
                  <div className="v2-mock-row"><span>answers naming you</span><span className="dim">2 of 50</span></div>
                </div>
              </div>
            </div>
            <div className="v2-step">
              <div className="v2-step-text">
                <span className="v2-tag">Every month</span>
                <h3>We ship</h3>
                <p>Comparison pages, roundup placements, technical fixes — written, published and checked by us. You approve in one short thread, or leave it entirely to us.</p>
              </div>
              <div className="v2-mockcard">
                <div className="v2-mockcard-head"><span className="dots"><i /><i /><i /></span> # yourco — approvals</div>
                <div className="v2-mockcard-body">
                  <div className="v2-msg">
                    <div className="av a">Q</div>
                    <div>
                      <span className="who">Qlavo<span className="when">10:42</span></span>
                      <div className="txt">yourco.com/vs/rival is drafted — want a look before it ships?</div>
                    </div>
                  </div>
                  <div className="v2-msg">
                    <div className="av b">Y</div>
                    <div>
                      <span className="who">You<span className="when">10:47</span></span>
                      <div className="txt">looks good, ship it</div>
                    </div>
                  </div>
                  <div className="v2-msg">
                    <div className="av a">Q</div>
                    <div>
                      <span className="who">Qlavo<span className="when">10:51</span></span>
                      <div className="txt"><span className="hl">Live — yourco.com/vs/rival</span></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="v2-step">
              <div className="v2-step-text">
                <span className="v2-tag">Every month-end</span>
                <h3>Re-run, on the record</h3>
                <p>The same questions go back through fresh chats. You get every raw answer — the wins and the misses — and next month&rsquo;s plan adjusts around what actually moved.</p>
              </div>
              <div className="v2-mockcard">
                <div className="v2-mockcard-head"><span className="dots"><i /><i /><i /></span> month-end re-run</div>
                <div className="v2-mockcard-body">
                  <div className="v2-mock-row"><span>answers naming you</span><span className="ok">31 of 50</span></div>
                  <div className="v2-mock-row"><span>raw responses shared</span><span className="ok">All of them</span></div>
                  <div className="v2-mock-row"><span>next month&rsquo;s plan</span><span className="dim">Ready</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── features ── */}
      <section className="v2-section">
        <div className="v2-wrap">
          <div className="v2-feat-head">
            <span className="v2-tag">What&rsquo;s inside</span>
            <h2 className="v2-h2" style={{ marginTop: 14 }}>Everything it takes<br />to get <em>recommended.</em></h2>
          </div>
          <div className="v2-feat-grid">
            {[
              { icon: <Search />, bg: 'var(--lav)', when: 'Week one', title: 'Find where you stand', items: ['The exact questions your buyers ask', 'Fresh-chat baseline, every answer recorded', 'Who gets picked instead of you, and why', 'A written 90-day plan'] },
              { icon: <FileText />, bg: 'var(--sage)', when: 'Monthly', title: 'Get named in the answer', items: ['Pages written to be quoted, not just ranked', 'Placements on the roundups AI reads', 'Wrong facts corrected at the source', 'Schema and crawler access kept clean'] },
              { icon: <RefreshCw />, bg: 'var(--peach)', when: 'Monthly', title: 'Ship the pages', items: ['Comparison and alternatives pages', 'Refreshes of pages losing ground', 'Internal links kept tidy', 'Published by us — never homework for you'] },
              { icon: <LineChart />, bg: 'var(--sun)', when: 'Month-end', title: 'Measure it honestly', items: ['Same questions re-run in fresh chats', 'Every raw answer shared — wins and misses', 'Movement explained in plain language', 'Plan adjusts around what is working'] },
              { icon: <Eye />, bg: 'var(--rose)', when: 'Ongoing', title: 'Watch the rivals', items: ['What competitors shipped that AI now cites', 'New pages of theirs gaining ground', 'Gaps they left open that you can take first'] },
              { icon: <Wrench />, bg: '#f0d5d5', when: 'Ongoing', title: 'Keep the engine healthy', items: ['Technical audit fixes shipped and checked', 'Indexing watched on Google and Bing', 'Daily site monitoring', 'One short monthly call, or none at all'] },
            ].map(f => (
              <div className="v2-feat" key={f.title}>
                <div className="v2-feat-top">
                  <span className="v2-feat-chip" style={{ background: f.bg }}>{f.icon}</span>
                  <span className="v2-tag" style={{ fontSize: 10.5 }}>{f.when}</span>
                </div>
                <h3>{f.title}</h3>
                <ul>{f.items.map(i => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── founder ── */}
      <section className="v2-section" style={{ paddingTop: 40 }}>
        <div className="v2-wrap">
          <h2 className="v2-founder-head">
            hey, it&rsquo;s <img className="v2-face" src="/ansh.jpg" alt="Ansh Bhatia" /> Ansh :)
          </h2>
          <div className="v2-founder-body">
            <p>I started Qlavo because the way buyers pick software changed faster than the way agencies measure it. Your shortlist used to come from page one of Google. Now it comes from <b>one answer in a chat window</b> — and most agencies still can&rsquo;t tell you what that answer says.</p>
            <p>So we measure it properly: fixed questions, fresh chats, memory off, <b>every raw answer shared</b>. If we don&rsquo;t move your number, you&rsquo;ll see that too — in writing, every month. Ads rent attention by the click; a recommendation in the answer keeps selling after the work is done.</p>
            <p><b>Monthly engagement, cancel any time.</b> The measurement method is agreed before we start, so there&rsquo;s nothing to argue about later.</p>
            <div className="sig">— Ansh</div>
          </div>
        </div>
      </section>

      {/* ── offer + faq ── */}
      <section className="v2-section" style={{ paddingTop: 20 }}>
        <div className="v2-wrap v2-offer-grid">
          <div>
            <span className="v2-tag">The engagement</span>
            <div className="v2-offer-price">Monthly.<br />Cancel any time.<br /><small>scoped and quoted in writing</small></div>
            <p className="v2-offer-note">No annual lock-in, no black-box retainer. The questions, the method and the measurement are fixed before we start — then we do the work.</p>
            <a className="v2-btn" href={enquireHref('working with Qlavo')}>Get started <ArrowRight /></a>
          </div>
          <div>
            <div className="v2-incl">
              {[
                ['W1', 'Baseline of your buyer questions in fresh chats', 'week one', 'var(--lav)'],
                ['90', 'Written 90-day plan, agreed before work starts', 'week one', 'var(--sage)'],
                ['Pg', 'Comparison, alternatives and roundup pages shipped', 'monthly', 'var(--peach)'],
                ['Fx', 'Technical audit fixes, published and verified', 'monthly', 'var(--sun)'],
                ['Rr', 'Full re-run with every raw answer shared', 'month-end', 'var(--rose)'],
                ['Rv', 'Rival watch — what they shipped, what it got them', 'ongoing', '#f0d5d5'],
              ].map(([chip, t, w, bg]) => (
                <div className="v2-incl-row" key={t as string}>
                  <span className="sq" style={{ background: bg as string }}>{chip}</span>
                  <span className="t">{t}</span>
                  <span className="w">{w}</span>
                </div>
              ))}
            </div>
            <div className="v2-faq" style={{ marginTop: 48 }}>
              {[
                ['Is this SEO?', 'It overlaps, but the target is different. SEO chases positions on a results page; we measure whether an AI names you when your buyer asks. The work — pages, placements, technical health — looks familiar. The scoreboard doesn&rsquo;t.'],
                ['How do I know you&rsquo;re not grading your own homework?', 'The ten questions are locked before we start, the chats are fresh with memory off, and every raw answer is shared with you — including the ones where you don&rsquo;t appear.'],
                ['What if it doesn&rsquo;t work?', 'You&rsquo;ll see it in the numbers within the first month or two, in writing. It&rsquo;s a monthly engagement and you can cancel any time — there&rsquo;s no long contract hiding behind the results.'],
                ['Do you work with agencies?', 'Yes — white-label. Your client, our research, writing and monthly reporting behind the scenes, presented under your brand.'],
              ].map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <div className="ans">{a}</div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── final ── */}
      <section className="v2-final">
        <div className="v2-wrap">
          <h2>Find out what the answer<br /><em>says about you.</em></h2>
          <p>Tell us your site and what you should be recommended for. We&rsquo;ll test it in fresh chats and tell you within a day whether this is worth doing.</p>
          <a className="v2-btn" href={enquireHref('testing my AI visibility')}>Test my questions <ArrowRight /></a>
          <p className="v2-final-mono">or <a href={BOOK_CALL_URL} target="_blank" rel="noopener noreferrer" style={{ color: '#b8b3a8' }}>book twenty minutes with Ansh <ArrowUpRight size={11} style={{ verticalAlign: '-1px' }} /></a></p>
        </div>
      </section>
    </div>
  );
};

export default V2;

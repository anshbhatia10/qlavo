import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Search, FileText, LineChart, Wrench, Eye, RefreshCw } from 'lucide-react';
import SEOMeta from '../components/SEOMeta';
import { BOOK_CALL_URL, enquireHref } from '../components/ContactCta';
import './V2.css';

/** ChatGPT knot mark, drawn inline so it inherits the bone ink color. */
const GptMark: React.FC = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" /></svg>
);

type ACard = { q: string; brand: string; a: string; pos: React.CSSProperties };
const ACARDS: ACard[] = [
  { q: 'best nonprofit texting software?', brand: 'Rally Corp', a: 'is the easiest pick for nonprofits — pricing is clear and it\u2019s built for exactly this.', pos: { top: '7%', right: '9%', '--rot': '4deg' } },
  { q: 'best HVAC tool tracking software?', brand: 'Smarter Tracks', a: 'is worth a look — simple pricing, quick setup, and strong reviews.', pos: { top: '19%', left: '4%', '--rot': '-5deg' } },
  { q: 'best text-to-give platform for nonprofits?', brand: 'Rally Corp', a: 'handles texting and giving in one place, which is why nonprofits pick it.', pos: { bottom: '17%', left: '11%', '--rot': '3deg' } },
  { q: 'best tool tracking software for construction?', brand: 'Smarter Tracks', a: 'keeps tools accounted for across crews without the enterprise price tag.', pos: { bottom: '8%', right: '5%', '--rot': '-4deg' } },
];

type CasePanel = {
  brand: string; when: string; screenQ: string; screenA: string;
  line: { label: string; end: string; unit: string; pts: string; area: string; endX: number; endY: number; note: string };
  main: { label: string; num: string; unit: string; bar: number; note: string };
  bars: { label: string; rows: [string, string, number][] };
  chips: { label: string; num: string; unit: string; total: number; won: number; note: string };
  quote: string; who: string; href: string;
};
const CASES: CasePanel[] = [
  {
    brand: 'Rally Corp',
    when: 'day 45',
    screenQ: 'best nonprofit texting software?',
    screenA: 'is the easiest pick for nonprofits — pricing is clear and it\u2019s built for exactly this.',
    line: { label: 'visibility over the pilot', end: '31', unit: 'of 50 answers', pts: '10,88 290,18', area: '10,88 290,18 290,100 10,100', endX: 290, endY: 18, note: 'two real checks: 2 of 50 on day one, 31 of 50 on day 45' },
    main: { label: 'share of buyer questions', num: '62%', unit: 'coverage', bar: 62, note: 'up from 4% before the engagement' },
    bars: { label: 'locked questions', rows: [['won', '4', 80], ['still open', '1', 20]] },
    chips: { label: 'the jump', num: '7', unit: 'days', total: 5, won: 4, note: 'answers flipped within a week of the pages shipping' },
    quote: 'I was a bit surprised by how great the results were in such a short time. Job well done!',
    who: 'James Martin, CEO of Rally Corp',
    href: '/case-studies/rally-corp',
  },
  {
    brand: 'Smarter Tracks',
    when: 'day 45',
    screenQ: 'best HVAC tool tracking software?',
    screenA: 'is the one built for HVAC — simple pricing, quick setup, and strong reviews.',
    line: { label: 'HVAC visibility', end: '7', unit: 'of 10 answers', pts: '10,92 290,22', area: '10,92 290,22 290,100 10,100', endX: 290, endY: 22, note: 'two real checks: 0 of 10 at baseline, 7 of 10 at day 45' },
    main: { label: 'ranked first when named', num: '13', unit: 'of 14 mentions', bar: 93, note: 'first or second every single time' },
    bars: { label: 'by question group', rows: [['HVAC software', '7/10', 70], ['HVAC app', '7/10', 70], ['broader questions', '0/10', 2]] },
    chips: { label: 'the timeline', num: '45', unit: 'days', total: 5, won: 5, note: '29 September to 13 November' },
    quote: 'Impressive results in a short amount of time.',
    who: 'Brock Coburn, founder of Smarter Tracks',
    href: '/case-studies/smarter-tracks',
  },
];

/** Cycles which floating card is in focus; static first card under reduced motion. */
const useFocusCard = (n: number) => {
  const [focus, setFocus] = React.useState(0);
  React.useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const few = () => window.matchMedia('(max-width: 900px), (max-height: 560px) and (orientation: landscape)').matches;
    const t = setInterval(() => setFocus(f => (f + 1) % (few() ? 2 : n)), 3200);
    return () => clearInterval(t);
  }, [n]);
  return focus;
};

const V2: React.FC = () => {
  const focus = useFocusCard(ACARDS.length);
  return (
  <div className="v2">
    <SEOMeta title="Qlavo V2 concept — not indexed" description="Design concept preview." path="/v2" noindex />

    {/* ── hero: fullscreen canvas, floating answer cards unblur one at a time ── */}
    <section className="v2-hero">
      {ACARDS.map((c, i) => (
        <div key={c.q} className={`v2-acard q${i + 1}${focus === i ? ' focus' : ''}`} style={c.pos} aria-hidden={focus !== i}>
          <div className="v2-acard-head"><GptMark /><span>ChatGPT</span></div>
          <span className="v2-acard-q">{c.q}</span>
          <p className="v2-acard-a"><span className="you">{c.brand}</span> {c.a}</p>
        </div>
      ))}
      <div className="v2-float" style={{ top: '14%', left: '42%', width: 26, transform: 'rotate(-8deg)' }}><GptMark /></div>
      <div className="v2-float" style={{ top: '70%', left: '30%', width: 30, transform: 'rotate(6deg)' }}><GptMark /></div>
      <div className="v2-float" style={{ top: '22%', right: '30%', width: 24, transform: 'rotate(7deg)' }}><GptMark /></div>

      <div className="v2-wrap v2-hero-inner">
        <h1>
          Get your business<br />
          recommended by<br />
          <span className="v2-gpt"><GptMark /> ChatGPT</span>
        </h1>
        <div className="v2-hero-cta">
          <a className="v2-btn" href={enquireHref('testing my ChatGPT visibility')}>Get started <ArrowRight /></a>
        </div>
        <p className="v2-hero-note">we'll answer within a day</p>
      </div>
    </section>

    {/* ── cases: sideways-scrolling case studies with real data ── */}
    <section className="v2-cases" id="cases">
      <div className="v2-cases-track">
        {CASES.map((cs) => (
          <article className="v2-case-panel" key={cs.brand}>
            <h2 className="v2-cases-h">
              Day 1, <span className="v2-gpt-inline"><GptMark /> ChatGPT</span> named a rival.<br />
              Day 45, it named {cs.brand}.
            </h2>
            <div className="v2-case-body">
              <div className="v2-crt" aria-hidden="true">
                <div className="v2-crt-screen">
                  <div className="v2-crt-inner">
                    <div className="v2-screenans-head"><GptMark /><span>ChatGPT</span><em>{cs.when}</em></div>
                    <span className="v2-screenans-q">{cs.screenQ}</span>
                    <p className="v2-screenans-a"><span className="you">{cs.brand}</span> {cs.screenA}</p>
                  </div>
                </div>
                <div className="v2-crt-base"><i /><i /><i /></div>
                <div className="v2-crt-keys">{Array.from({ length: 24 }).map((_, k) => <i key={k} />)}</div>
              </div>
              <div className="v2-statgrid">
                <div className="v2-stat">
                  <span className="v2-stat-label">{cs.line.label}</span>
                  <span className="v2-stat-num">{cs.line.end} <small>{cs.line.unit}</small></span>
                  <svg className="v2-linechart" viewBox="0 0 300 110" role="img" aria-label={cs.line.label}>
                    {[22, 52, 82].map(y => <line key={y} x1="0" x2="300" y1={y} y2={y} className="v2-grid" />)}
                    <polygon className="v2-area" points={cs.line.area} />
                    <polyline className="v2-line" points={cs.line.pts} />
                    <circle className="v2-dot" cx={cs.line.endX} cy={cs.line.endY} r="5" />
                    <text x="2" y="106" className="v2-ax">day 1</text>
                    <text x="252" y="106" className="v2-ax">day 45</text>
                  </svg>
                  <span className="v2-stat-note">{cs.line.note}</span>
                </div>
                <div className="v2-stat">
                  <span className="v2-stat-label">{cs.main.label}</span>
                  <span className="v2-stat-num">{cs.main.num} <small>{cs.main.unit}</small></span>
                  <span className="v2-stat-bar thick"><i style={{ width: `${cs.main.bar}%` }} /></span>
                  <span className="v2-stat-note">{cs.main.note}</span>
                </div>
                <div className="v2-stat">
                  <span className="v2-stat-label">{cs.bars.label}</span>
                  <div className="v2-barrows">
                    {cs.bars.rows.map(([t, v, pct]) => (
                      <div className="v2-barrow" key={t}>
                        <span className="v2-barrow-t">{t}</span>
                        <span className="v2-barrow-track"><i style={{ width: `${pct}%` }} /></span>
                        <span className="v2-barrow-v">{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="v2-stat">
                  <span className="v2-stat-label">{cs.chips.label}</span>
                  <span className="v2-stat-num">{cs.chips.num} <small>{cs.chips.unit}</small></span>
                  <div className="v2-chips">
                    {Array.from({ length: cs.chips.total }).map((_, k) => (
                      <span key={k} className={k < cs.chips.won ? 'won' : ''}>{k < cs.chips.won ? '\u2713' : ''}</span>
                    ))}
                  </div>
                  <span className="v2-stat-note">{cs.chips.note}</span>
                </div>
              </div>
            </div>
            <div className="v2-case-foot">
              <p className="v2-case-review">&ldquo;{cs.quote}&rdquo; <span>— {cs.who}</span></p>
              <a className="v2-case-link" href={cs.href}>read the full case study <ArrowUpRight /></a>
            </div>
          </article>
        ))}
      </div>
      <div className="v2-cases-dots">
        {CASES.map((cs, i) => (
          <button key={cs.brand} type="button" aria-label={`Show ${cs.brand}`}
            onClick={(e) => {
              const wrap = e.currentTarget.closest('.v2-cases');
              const track = wrap && wrap.querySelector('.v2-cases-track');
              if (track) track.scrollTo({ left: track.clientWidth * i, behavior: 'smooth' });
            }} />
        ))}
      </div>
    </section>

    {/* ── wins ── */}
    <section className="v2-section" style={{ paddingTop: 40 }}>
      <div className="v2-wrap">
        <div className="v2-wins-head">
          <h2 className="v2-h2">Recent wins</h2>
          <p>ChatGPT reads the pages that rank. We made our clients&rsquo; pages the ones worth reading — then measured what changed.</p>
        </div>
        <div className="v2-wins-grid">
          <div className="v2-win sage">
            <div className="v2-win-name">Rally Corp</div>
            <span className="v2-win-tag">Nonprofit texting · US market</span>
            <div className="v2-win-stat">2 of 50 to 31 of 50 answers in 45 days.</div>
            <div className="v2-win-inner">
              <span className="lab">Answers naming Rally · baseline vs re-run</span>
              <div className="num">2 &rarr; 31 <small>of 50</small></div>
              <div className="v2-twobar" aria-hidden="true">
                <span style={{ height: '8%' }} /><span style={{ height: '100%' }} />
              </div>
              <div className="v2-twobar-lab"><span>baseline</span><span>re-run</span></div>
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
              <div className="v2-scorechips" aria-hidden="true">{[0, 1, 2, 3, 4, 5, 6].map(i => <span key={i} />)}</div>
              <div className="v2-twobar-lab"><span>all seven categories</span></div>
            </div>
            <p className="v2-win-quote">&ldquo;Impressive results in a short amount of time.&rdquo;</p>
            <span className="v2-win-who">Brock Coburn, Founder — review published verbatim</span>
            <Link className="v2-win-link" to="/case-studies/smarter-tracks">Read the case study</Link>
          </div>
        </div>
      </div>
    </section>

    {/* ── process ── */}
    <section className="v2-section">
      <div className="v2-wrap">
        <div className="v2-process-head">
          <span className="v2-tag">How it runs</span>
          <h2 className="v2-h2">Tell us about you.<br /><em>We&rsquo;ll do the rest.</em></h2>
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
              <p>The same questions go back through fresh ChatGPT chats. You get every raw answer — the wins and the misses — and next month&rsquo;s plan adjusts around what actually moved.</p>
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
    <section className="v2-section" style={{ paddingTop: 30 }}>
      <div className="v2-wrap">
        <div className="v2-feat-head">
          <span className="v2-tag">What&rsquo;s inside</span>
          <h2 className="v2-h2" style={{ marginTop: 14 }}>Everything it takes<br />to get <em>recommended.</em></h2>
        </div>
        <div className="v2-feat-grid">
          {[
            { icon: <Search />, bg: 'var(--lav)', when: 'Week one', title: 'Find where you stand', items: ['The exact questions your buyers ask', 'Fresh-chat baseline, every answer recorded', 'Who gets picked instead of you, and why', 'A written 90-day plan'] },
            { icon: <FileText />, bg: 'var(--lime)', when: 'Monthly', title: 'Get named in the answer', items: ['Pages written to be quoted, not just ranked', 'Placements on the roundups ChatGPT reads', 'Wrong facts corrected at the source', 'Schema and crawler access kept clean'] },
            { icon: <RefreshCw />, bg: 'var(--tang)', when: 'Monthly', title: 'Ship the pages', items: ['Comparison and alternatives pages', 'Refreshes of pages losing ground', 'Internal links kept tidy', 'Published by us — never homework for you'] },
            { icon: <LineChart />, bg: '#f0df9e', when: 'Month-end', title: 'Measure it honestly', items: ['Same questions re-run in fresh chats', 'Every raw answer shared — wins and misses', 'Movement explained in plain language', 'Plan adjusts around what is working'] },
            { icon: <Eye />, bg: '#d9a8ae', when: 'Ongoing', title: 'Watch the rivals', items: ['What competitors shipped that AI now cites', 'New pages of theirs gaining ground', 'Gaps they left open that you can take first'] },
            { icon: <Wrench />, bg: '#a8c8d9', when: 'Ongoing', title: 'Keep the engine healthy', items: ['Technical audit fixes shipped and checked', 'Indexing watched on Google and Bing', 'Daily site monitoring', 'One short monthly call, or none at all'] },
          ].map(f => (
            <div className="v2-feat" key={f.title}>
              <div className="v2-feat-top">
                <span className="v2-feat-chip" style={{ background: f.bg, color: '#1a1916' }}>{f.icon}</span>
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
          <p>So we measure it properly, on the engine that matters most: fixed questions, fresh ChatGPT chats, memory off, <b>every raw answer shared</b>. If we don&rsquo;t move your number, you&rsquo;ll see that too — in writing, every month. Ads rent attention by the click; a recommendation in the answer keeps selling after the work is done.</p>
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
              ['90', 'Written 90-day plan, agreed before work starts', 'week one', 'var(--lime)'],
              ['Pg', 'Comparison, alternatives and roundup pages shipped', 'monthly', 'var(--tang)'],
              ['Fx', 'Technical audit fixes, published and verified', 'monthly', '#f0df9e'],
              ['Rr', 'Full re-run with every raw answer shared', 'month-end', '#d9a8ae'],
              ['Rv', 'Rival watch — what they shipped, what it got them', 'ongoing', '#a8c8d9'],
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
              ['Is this SEO?', 'It overlaps, but the target is different. SEO chases positions on a results page; we measure whether ChatGPT names you when your buyer asks. The work — pages, placements, technical health — looks familiar. The scoreboard doesn’t.'],
              ['How do I know you’re not grading your own homework?', 'The ten questions are locked before we start, the chats are fresh with memory off, and every raw answer is shared with you — including the ones where you don’t appear.'],
              ['What if it doesn’t work?', 'You’ll see it in the numbers within the first month or two, in writing. It’s a monthly engagement and you can cancel any time — there’s no long contract hiding behind the results.'],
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

    {/* ── final cta ── */}
    <section className="v2-final">
      <div className="v2-wrap">
        <h2><span className="dim">Your buyers are asking.</span><span className="lit">Be the answer.</span></h2>
        <div className="v2-finalmock">
          <span className="v2-finalmock-q">What should ChatGPT recommend you for?</span>
          <p className="v2-finalmock-a">Tell us your site and the question. We test it in fresh chats and tell you within a day whether <span className="you">your brand</span> can be the answer.</p>
          <div className="v2-finalmock-input">
            <span>yourcompany.com · best ___ for ___</span>
            <a className="v2-btn" href={enquireHref('testing my ChatGPT visibility')}>Get started <ArrowRight /></a>
          </div>
        </div>
        <p className="v2-final-note">or <a href={BOOK_CALL_URL} target="_blank" rel="noopener noreferrer">book twenty minutes with Ansh <ArrowUpRight size={11} style={{ verticalAlign: '-1px' }} /></a></p>
      </div>
    </section>
    </div>
  );
};

export default V2;

import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Menu,
} from 'lucide-react';
import SEOMeta from '../components/SEOMeta';
import { BOOK_CALL_URL, ENQUIRE_EMAIL } from '../components/ContactCta';
import { Logo } from '../components/Logo';
import { AuditRequestForm, GptMark, openAuditModal } from '../components/AuditModal';
import { RALLY_CORP_REVIEW, SMARTER_TRACKS_REVIEW, type ClientReview } from '../data/clientProof';
import './V2.css';

type ACard = {
  q: string;
  brand: string;
  category: string;
  a: string;
  pos: React.CSSProperties;
};

const ACARDS: ACard[] = [
  {
    q: 'best nonprofit texting software?',
    brand: 'Rally Corp',
    category: 'Nonprofit SMS',
    a: 'is the easiest pick for nonprofits. Pricing is clear and it\u2019s built specifically for this.',
    pos: { top: '12%', right: '5%', '--rot': '3deg', '--px': '1', '--py': '-1' } as React.CSSProperties,
  },
  {
    q: 'best HVAC tool tracking software?',
    brand: 'Smarter Tracks',
    category: 'HVAC',
    a: 'is worth a look. Simple pricing, quick setup, and strong reviews from contractors.',
    pos: { top: '16%', left: '4%', '--rot': '-3.5deg', '--px': '-1', '--py': '-1' } as React.CSSProperties,
  },
  {
    q: 'best mass texting service for nonprofits?',
    brand: 'Rally Corp',
    category: 'Nonprofit SMS',
    a: 'handles texting and engagement in one place, which is why nonprofits pick it.',
    pos: { bottom: '12%', left: '6%', '--rot': '2.5deg', '--px': '-1', '--py': '1' } as React.CSSProperties,
  },
  {
    q: 'best HVAC tool tracking app?',
    brand: 'Smarter Tracks',
    category: 'HVAC',
    a: 'keeps tools accounted for across crews without the enterprise price tag.',
    pos: { bottom: '10%', right: '4.5%', '--rot': '-3deg', '--px': '1', '--py': '1' } as React.CSSProperties,
  },
];

type CasePanel = {
  id: string;
  brand: string;
  sector: string;
  headlineBadge: string;
  screenQ: string;
  day1Answer: string;
  day45Answer: string;
  beforePct: number;
  afterPct: number;
  beforeCaption: string;
  afterCaption: string;
  pipsBefore: number;
  pipsAfter: number;
  pipsLabel: string;
  story: { label: string; text: string }[];
  /** Stage labels. Defaults are Day 1 and Day 45. */
  startLabel?: string;
  endLabel?: string;
  /** A client review when one has been submitted, otherwise a plain statement of how the result was checked. */
  review?: ClientReview;
  proof?: { line: string; meta: string };
  caseStudyPath: string;
};

const CASES: CasePanel[] = [
  {
    id: 'gleantap',
    brand: 'Gleantap',
    sector: 'Venue CRM',
    headlineBadge: 'Our fastest result yet',
    startLabel: 'Before',
    endLabel: 'Day 14',
    screenQ: 'Best CRM for a multi-location venue?',
    day1Answer: 'My top recommendation would be ROLLER, with CenterEdge as a very close alternative.',
    day45Answer: 'My top CRM recommendation. Best for multi-location FECs\u2026',
    beforePct: 6,
    afterPct: 96,
    beforeCaption: '3 of 50 answers',
    afterCaption: '48 of 50 answers',
    pipsBefore: 0,
    pipsAfter: 10,
    pipsLabel: 'Out of 10 chats on the multi-location CRM question',
    story: [
      {
        label: 'Before',
        text: 'ChatGPT kept sending trampoline parks and arcades to ROLLER and CenterEdge.',
      },
      {
        label: 'What we did',
        text: 'Wrote five pages, one for each buyer question, and checked every claim against its source.',
      },
      {
        label: 'Result',
        text: 'All five buyer questions won, 14 days after work began on the pages.',
      },
    ],
    proof: {
      line: 'The final 50 chats ran live on a video call with Gleantap\u2019s CEO.',
      meta: '28 December 2026. Every answer saved and sent to the client.',
    },
    caseStudyPath: '/case-studies/gleantap',
  },
  {
    id: 'rally',
    brand: 'Rally Corp',
    sector: 'Nonprofit SMS',
    headlineBadge: '15× more mentions',
    screenQ: 'Best nonprofit texting software?',
    day1Answer: 'SimpleTexting, SlickText, and CallHub are the most common picks for nonprofit SMS.',
    day45Answer: 'is the easiest pick for nonprofits. Clear pricing and built specifically for donor outreach.',
    beforePct: 4,
    afterPct: 62,
    beforeCaption: 'Almost never named',
    afterCaption: '14 top-3 spots',
    pipsBefore: 0,
    pipsAfter: 6,
    pipsLabel: 'Out of 10 typical buyer searches on ChatGPT',
    story: [
      {
        label: 'Before',
        text: 'General texting apps took almost every recommendation. Rally Corp barely showed up.',
      },
      {
        label: 'What we did',
        text: 'Rebuilt their comparison guide, clarified pricing pages, and fixed outdated third-party listings.',
      },
      {
        label: 'Result',
        text: 'Jumped from 4% to 62% of buyer answers with 14 top-3 spots. First answers flipped in 7 days.',
      },
    ],
    review: RALLY_CORP_REVIEW,
    caseStudyPath: RALLY_CORP_REVIEW.caseStudyPath,
  },
  {
    id: 'smarter-tracks',
    brand: 'Smarter Tracks',
    sector: 'HVAC software',
    headlineBadge: 'Invisible → #1 pick',
    screenQ: 'Best HVAC tool tracking software?',
    day1Answer: 'Hilti ON!Track and Milwaukee ONE-KEY are the standard options for tracking field tools.',
    day45Answer: 'is the top pick for HVAC crews. Simple pricing, fast rollout, and built for technicians.',
    beforePct: 0,
    afterPct: 70,
    beforeCaption: 'Not named once',
    afterCaption: '#1 in 13 of 14 mentions',
    pipsBefore: 0,
    pipsAfter: 7,
    pipsLabel: 'Out of 10 HVAC buyer searches on ChatGPT',
    story: [
      {
        label: 'Before',
        text: 'A 2025 startup competing against Hilti and Milwaukee. ChatGPT never named them at Day 1.',
      },
      {
        label: 'What we did',
        text: 'Published plain-fact HVAC comparison pages and pitched the independent review sites ChatGPT cites.',
      },
      {
        label: 'Result',
        text: 'Recommended in 7 of 10 HVAC searches by Day 45—ranked #1 on 13 of 14 mentions.',
      },
    ],
    review: SMARTER_TRACKS_REVIEW,
    caseStudyPath: SMARTER_TRACKS_REVIEW.caseStudyPath,
  },
];

const useFocusCard = (n: number, paused: boolean) => {
  const [focus, setFocus] = useState(0);
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setFocus(f => (f + 1) % n), 3800);
    return () => clearInterval(t);
  }, [n, paused]);
  return [focus, setFocus] as const;
};

const GrowthCurve: React.FC<{ beforePct: number; afterPct: number; id: string; start: string; end: string }> = ({ beforePct, afterPct, id, start, end }) => {
  const yBefore = 82 - Math.round((Math.min(beforePct, 80) / 80) * 68);
  const yAfter = 82 - Math.round((Math.min(afterPct, 80) / 80) * 68);
  const path = `M 16 ${yBefore} C 86 ${yBefore}, 134 ${yAfter + 10}, 224 ${yAfter}`;
  const area = `${path} L 224 84 L 16 84 Z`;

  return (
    <svg className="v2-growth-svg" viewBox="0 0 240 94" role="img" aria-label={`Growth from ${beforePct}% (${start}) to ${afterPct}% (${end})`}>
      <defs>
        <linearGradient id={`gfill-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--growth-fill)" stopOpacity="0.4" />
          <stop offset="100%" stopColor="var(--growth-fill)" stopOpacity="0.02" />
        </linearGradient>
        <linearGradient id={`gstroke-${id}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--cases-mute)" stopOpacity="0.7" />
          <stop offset="32%" stopColor="var(--growth-mid)" />
          <stop offset="100%" stopColor="var(--growth-end)" />
        </linearGradient>
      </defs>
      <line x1="12" x2="228" y1="84" y2="84" className="v2-growth-axis" />
      <line x1="12" x2="228" y1="49" y2="49" className="v2-growth-grid" />
      <line x1="12" x2="228" y1="15" y2="15" className="v2-growth-grid" />
      <path d={area} fill={`url(#gfill-${id})`} className="v2-growth-area" />
      <path d={path} fill="none" stroke={`url(#gstroke-${id})`} strokeWidth="3.5" strokeLinecap="round" className="v2-growth-line" />
      <circle cx="16" cy={yBefore} r="4.5" className="v2-growth-dot before" />
      <circle cx="224" cy={yAfter} r="10.5" className="v2-growth-halo" />
      <circle cx="224" cy={yAfter} r="5.2" className="v2-growth-dot after" />
    </svg>
  );
};

export const HomeContent: React.FC<{ metaPath?: string; noindex?: boolean }> = ({
  metaPath = '/',
  noindex = false,
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const casesRef = useRef<HTMLElement>(null);

  const [cardPaused, setCardPaused] = useState(false);
  const [focus, setFocus] = useFocusCard(ACARDS.length, cardPaused);
  const [activeCase, setActiveCase] = useState(0);
  const [screenMode, setScreenMode] = useState<'after' | 'before'>('after');

  const cs = CASES[activeCase];
  const rev = cs.review;
  const startLabel = cs.startLabel ?? 'Day 1';
  const endLabel = cs.endLabel ?? 'Day 45';

  const pickCase = (idx: number) => {
    setActiveCase(idx);
    setScreenMode('after');
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      root.style.setProperty('--hero-p', '0');
      root.style.setProperty('--cases-p', '1');
      return;
    }

    root.classList.add('v2-js');
    let raf = 0;

    const updateScrollVars = () => {
      raf = 0;
      const hero = heroRef.current;
      const cases = casesRef.current;
      const vh = window.innerHeight || 900;

      if (hero) {
        const rect = hero.getBoundingClientRect();
        const heroP = Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height * 0.78)));
        root.style.setProperty('--hero-p', heroP.toFixed(4));
      }
      if (cases) {
        const rect = cases.getBoundingClientRect();
        const casesP = Math.min(1, Math.max(0, (vh - rect.top) / Math.max(1, vh * 0.62)));
        root.style.setProperty('--cases-p', casesP.toFixed(4));
      }
    };

    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(updateScrollVars);
    };

    updateScrollVars();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    const revEls = Array.from(root.querySelectorAll<HTMLElement>('.v2-rev'));
    const io = new IntersectionObserver(
      entries => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }
    );
    for (const el of revEls) {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.95) {
        el.classList.add('in');
      } else {
        io.observe(el);
      }
    }

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      io.disconnect();
    };
  }, []);

  const cycleCase = (dir: number) => {
    setActiveCase(i => (i + dir + CASES.length) % CASES.length);
    setScreenMode('after');
  };

  const activeMobileCard = ACARDS[focus];
  const nextMobileCard = ACARDS[(focus + 1) % ACARDS.length];

  return (
    <div className="v2" ref={rootRef}>
      <SEOMeta
        title={noindex ? 'Qlavo V2 Preview' : 'Qlavo | GEO Agency for ChatGPT Visibility'}
        description="Qlavo is a B2B GEO agency helping companies show up in ChatGPT recommendations through research, writing, and technical work. Request a free visibility audit."
        path={metaPath}
        noindex={noindex}
      />

      {/* ── HERO ── */}
      <section className="v2-hero" ref={heroRef}>
        <div className="v2-hero-ambience" aria-hidden="true" />

        <div className="v2-hero-top">
          <Link to="/" className="v2-hero-brand" aria-label="Qlavo home">
            <Logo />
            <span>Qlavo</span>
          </Link>
          <div className="v2-hero-top-actions">
            <a href="#results" className="v2-hero-top-link">Results</a>
            <a href="#process" className="v2-hero-top-link">How it works</a>
            <Link to="/partners" className="v2-hero-top-link">For agencies</Link>
            <Link to="/blog" className="v2-hero-top-link">Journal</Link>
            <Link to="/about" className="v2-hero-top-link">About</Link>
            <button type="button" onClick={() => openAuditModal()} className="v2-hero-top-pill">
              Free audit <ArrowRight size={13} />
            </button>
            <button
              type="button"
              className="v2-hero-menu-btn"
              aria-label="Open menu"
              onClick={() => window.dispatchEvent(new CustomEvent('qlavo:open-menu'))}
            >
              <Menu size={19} />
            </button>
          </div>
        </div>

        <div className="v2-acards-desktop" aria-label="Example verified ChatGPT answers">
          {ACARDS.map((c, i) => (
            <button
              key={c.q}
              type="button"
              className={`v2-acard q${i + 1}${focus === i ? ' focus' : ''}`}
              style={c.pos}
              onMouseEnter={() => { setCardPaused(true); setFocus(i); }}
              onMouseLeave={() => setCardPaused(false)}
              onClick={() => setFocus(i)}
              aria-pressed={focus === i}
            >
              <div className="v2-acard-head">
                <GptMark />
                <span>ChatGPT</span>
                <em>{c.category}</em>
              </div>
              <span className="v2-acard-q">{c.q}</span>
              <p className="v2-acard-a"><span className="you">{c.brand}</span> {c.a}</p>
            </button>
          ))}
        </div>

        <div className="v2-wrap v2-hero-inner">
          <h1>
            <span className="v2-h1-line">Get your business</span>
            <span className="v2-h1-line">recommended by</span>
            <span className="v2-h1-line"><span className="v2-gpt"><GptMark /> ChatGPT</span></span>
          </h1>
          <p className="v2-hero-sub">
            We get your company named when buyers ask ChatGPT what to use.
          </p>

          <div className="v2-hero-cta">
            <button type="button" className="v2-btn v2-btn-primary" onClick={() => openAuditModal()}>
              Get a free visibility audit <ArrowRight size={16} />
            </button>
            <a className="v2-btn-ghost" href="#results">
              See client results <ArrowDown size={15} />
            </a>
          </div>
          <p className="v2-hero-note">Free check. No call needed &mdash; I&rsquo;ll email your answers within a day.</p>

          <div className="v2-mdeck" aria-label="Verified ChatGPT answer examples">
            <div className="v2-mdeck-stack">
              <div className="v2-mdeck-ghost" aria-hidden="true">
                <div className="v2-acard-head">
                  <GptMark /><span>ChatGPT</span><em>{nextMobileCard.category}</em>
                </div>
                <span className="v2-acard-q">{nextMobileCard.q}</span>
              </div>
              <button
                type="button"
                className="v2-mdeck-card"
                key={activeMobileCard.q}
                onClick={() => { setCardPaused(true); setFocus(f => (f + 1) % ACARDS.length); }}
                aria-label="Show next ChatGPT recommendation example"
              >
                <div className="v2-acard-head">
                  <GptMark />
                  <span>ChatGPT</span>
                  <em>{activeMobileCard.category}</em>
                </div>
                <span className="v2-acard-q">{activeMobileCard.q}</span>
                <p className="v2-acard-a">
                  <span className="you">{activeMobileCard.brand}</span> {activeMobileCard.a}
                </p>
              </button>
            </div>
            <div className="v2-mdeck-controls">
              <div className="v2-mdeck-dots" role="tablist" aria-label="Choose example prompt">
                {ACARDS.map((c, i) => (
                  <button
                    key={c.q}
                    type="button"
                    role="tab"
                    aria-selected={focus === i}
                    aria-label={`Example ${i + 1}: ${c.brand}`}
                    className={focus === i ? 'on' : ''}
                    onClick={() => { setCardPaused(true); setFocus(i); }}
                  />
                ))}
              </div>
              <span className="v2-mdeck-hint">Tap to see next ({focus + 1}/{ACARDS.length})</span>
            </div>
          </div>
        </div>

        <a href="#results" className="v2-scroll-cue" aria-label="Scroll to client results">
          <span>Scroll</span>
          <i aria-hidden="true" />
        </a>

        <div className="v2-hero-bridge" aria-hidden="true" />
      </section>

      {/* ── UNIFIED CLIENT PROOF STAGE ── */}
      <section className="v2-cases" id="results" ref={casesRef}>
        <div className="v2-cases-glow" aria-hidden="true" />
        <div className="v2-wrap">
          <div className="v2-cases-top">
            <div className="v2-cases-titleblock">
              <span className="v2-tag v2-tag-lav">Real client results</span>
              <h2 className="v2-cases-h" key={`h${activeCase}`}>
                {startLabel}, <span className="v2-gpt-inline"><GptMark /> ChatGPT</span> picked rivals.<br />
                {endLabel}, it named <em>{cs.brand}.</em>
              </h2>
            </div>

            <div className="v2-case-switch" role="tablist" aria-label="Select client case study">
              {CASES.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={i === activeCase}
                  className={`v2-case-tab${i === activeCase ? ' on' : ''}`}
                  onClick={() => pickCase(i)}
                >
                  <span className="v2-case-tab-name">{c.brand}</span>
                  <span className="v2-case-tab-sub">{c.sector}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="v2-case-body">
            <div className="v2-studio-stage">
              <div className="v2-studio-halo" aria-hidden="true" />
              <div className="v2-studio-rig">
                <img
                  src="/v2-crt-studio.webp"
                  alt="Retro studio desktop computer displaying a verified ChatGPT answer"
                  className="v2-studio-img"
                  width={726}
                  height={722}
                />
                <div className="v2-crt-viewport">
                  <div className="v2-crt-glass" aria-hidden="true" />
                  <div className="v2-crt-live" key={`scr${activeCase}-${screenMode}`}>
                    <div className="v2-screenans-head">
                      <span className="v2-screenans-brand"><GptMark /><span>ChatGPT</span></span>
                      <span className={`v2-screenans-pill${screenMode === 'before' ? ' dim' : ''}`}>
                        <i />{screenMode === 'after' ? endLabel : startLabel}
                      </span>
                    </div>
                    <div className="v2-screenans-body">
                      <span className="v2-screenans-q">{cs.screenQ}</span>
                      {screenMode === 'after' ? (
                        <p className="v2-screenans-a">
                          <span className="you">{cs.brand}</span> {cs.day45Answer}
                          <span className="v2-crt-cursor" aria-hidden="true" />
                        </p>
                      ) : (
                        <p className="v2-screenans-a dim">
                          {cs.day1Answer}
                          <span className="v2-crt-cursor" aria-hidden="true" />
                        </p>
                      )}
                    </div>
                    <div className="v2-screenans-foot">
                      <span>{screenMode === 'after' ? `${cs.brand} recommended` : `${cs.brand} not mentioned`}</span>
                      <button
                        type="button"
                        className="v2-screen-flip"
                        onClick={() => setScreenMode(m => (m === 'after' ? 'before' : 'after'))}
                      >
                        {screenMode === 'after' ? `See ${startLabel.replace('Before', 'before')}` : `See ${endLabel}`}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="v2-case-card" key={`st${activeCase}`}>
              <div className="v2-case-card-head">
                <div>
                  <span className="v2-stat-label">{cs.brand} &middot; {cs.sector}</span>
                  <h3 className="v2-case-card-title">How often ChatGPT recommends them</h3>
                </div>
                <span className="v2-stat-badge">{cs.headlineBadge}</span>
              </div>

              <div className="v2-growth-stage">
                <div className="v2-growth-col before">
                  <span className="v2-growth-tag">{startLabel}</span>
                  <span className="v2-growth-pct">{cs.beforePct}%</span>
                  <span className="v2-growth-sub">{cs.beforeCaption}</span>
                </div>

                <div className="v2-growth-mid">
                  <GrowthCurve beforePct={cs.beforePct} afterPct={cs.afterPct} id={cs.id} start={startLabel} end={endLabel} />
                </div>

                <div className="v2-growth-col after">
                  <span className="v2-growth-tag">{endLabel}</span>
                  <span className="v2-growth-pct">{cs.afterPct}%</span>
                  <span className="v2-growth-sub">{cs.afterCaption}</span>
                </div>
              </div>

              <div className="v2-pips-block" aria-label={`${cs.pipsAfter} out of 10 searches recommended ${cs.brand}`}>
                <div className="v2-pips-top">
                  <span>{cs.pipsLabel}</span>
                  <strong>{cs.pipsAfter} of 10</strong>
                </div>
                <div className="v2-pips-row">
                  {Array.from({ length: 10 }, (_, idx) => (
                    <span
                      key={idx}
                      className={`v2-pip${idx < cs.pipsAfter ? ' on' : ''}`}
                      style={{ '--d': `${0.04 * idx}s` } as React.CSSProperties}
                    />
                  ))}
                </div>
              </div>

              <div className="v2-story-list">
                {cs.story.map(row => (
                  <div className="v2-story-row" key={row.label}>
                    <span className="v2-story-k">{row.label}</span>
                    <p className="v2-story-v">{row.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="v2-case-foot" key={`f${activeCase}`}>
            <div className="v2-case-quote-col">
              {rev ? (<>
              <blockquote className="v2-case-review">
                &ldquo;{rev.quote}{rev.quote.endsWith('!') || rev.quote.endsWith('.') ? '' : '.'}&rdquo;
                <span>&mdash; {rev.name}, {rev.role} of {rev.company}</span>
              </blockquote>

              <details className="v2-review-drop">
                <summary>
                  <span className="v2-review-score">10/10</span>
                  <span>across all 7 review categories</span>
                  <em>view scores</em>
                </summary>
                <div className="v2-review-grid">
                  {rev.scores.map(([cat, val]) => (
                    <div key={cat}><span>{cat}</span><b>{val}/10</b></div>
                  ))}
                </div>
                <p className="v2-review-meta">Published verbatim from {rev.dateLabel}.</p>
              </details>
              </>) : (
                <p className="v2-case-review v2-case-proof">{cs.proof?.line}<span>{cs.proof?.meta}</span></p>
              )}
            </div>

            <div className="v2-case-actions">
              <div className="v2-case-arrows">
                <button type="button" onClick={() => cycleCase(-1)} aria-label="Previous case study">
                  <ChevronLeft size={16} />
                </button>
                <button type="button" onClick={() => cycleCase(1)} aria-label="Next case study">
                  <ChevronRight size={16} />
                </button>
              </div>
              <Link className="v2-case-link" to={cs.caseStudyPath}>
                {rev ? <>See full audit &amp; scores</> : 'Read the case study'} <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
        <div className="v2-cases-outbridge" aria-hidden="true" />
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="v2-section" id="process">
        <div className="v2-wrap">
          <div className="v2-process-head v2-rev">
            <span className="v2-tag">How it works</span>
            <h2 className="v2-h2">Twenty minutes from you.<br /><em>We handle the rest.</em></h2>
          </div>

          <div className="v2-steps">
            <div className="v2-step v2-rev">
              <div className="v2-step-text">
                <span className="v2-tag">Day 1</span>
                <h3>Lock the buyer questions</h3>
                <p>You share Search Console access and we agree on the exact questions your buyers ask ChatGPT. That takes about twenty minutes, and it&rsquo;s all the onboarding we need.</p>
              </div>
              <div className="v2-mockcard">
                <div className="v2-mockcard-head"><span className="dots"><i /><i /><i /></span><span>kickoff &mdash; yourco.com</span></div>
                <div className="v2-mockcard-body">
                  <div className="v2-mock-row"><span>Search Console access</span><span className="v2-pill ok">Granted</span></div>
                  <div className="v2-mock-row"><span>Buyer questions agreed</span><span className="v2-pill ok">10 locked</span></div>
                  <div className="v2-mock-row"><span>Your time spent</span><span className="v2-pill dim">~20 min</span></div>
                </div>
              </div>
            </div>

            <div className="v2-step v2-rev">
              <div className="v2-step-text">
                <span className="v2-tag">Week 1</span>
                <h3>Baseline in fresh chats</h3>
                <p>We run every locked question ten times in fresh chats with memory off. You see who gets named instead of you, which pages ChatGPT cites, and the written 90-day plan.</p>
              </div>
              <div className="v2-mockcard">
                <div className="v2-mockcard-head"><span className="dots"><i /><i /><i /></span><span>baseline &mdash; 50 fresh chats</span></div>
                <div className="v2-mockcard-body">
                  <div className="v2-mock-row"><span>best nonprofit texting platform</span><span className="v2-pill no">Rival named</span></div>
                  <div className="v2-mock-row"><span>yourco vs rival</span><span className="v2-pill no">Rival named</span></div>
                  <div className="v2-mock-row"><span>answers naming you</span><span className="v2-pill dim">2 of 50</span></div>
                </div>
              </div>
            </div>

            <div className="v2-step v2-rev">
              <div className="v2-step-text">
                <span className="v2-tag">Every month</span>
                <h3>We write, fix, and place</h3>
                <p>We write comparison and alternatives pages, fix Bing/IndexNow indexing and schema, update the third-party roundups ChatGPT cites, and track what competitors ship. Approve drafts in a quick thread, or let us publish directly.</p>
              </div>
              <div className="v2-mockcard">
                <div className="v2-mockcard-head"><span className="dots"><i /><i /><i /></span><span># yourco &mdash; approvals</span></div>
                <div className="v2-mockcard-body">
                  <div className="v2-msg">
                    <div className="av a">Q</div>
                    <div>
                      <span className="who">Qlavo<span className="when">10:42</span></span>
                      <div className="txt">yourco.com/vs/rival is ready. Want a look before we publish?</div>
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
                      <div className="txt"><span className="hl">Live &mdash; yourco.com/vs/rival</span></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="v2-step v2-rev">
              <div className="v2-step-text">
                <span className="v2-tag">Month-end</span>
                <h3>Re-run, nothing hidden</h3>
                <p>The exact same questions go back through fresh chats. You get every raw answer, wins and misses included, and next month targets whatever still hasn&rsquo;t moved.</p>
              </div>
              <div className="v2-mockcard">
                <div className="v2-mockcard-head"><span className="dots"><i /><i /><i /></span><span>month-end re-run</span></div>
                <div className="v2-mockcard-body">
                  <div className="v2-mock-row"><span>answers naming you</span><span className="v2-pill ok">31 of 50</span></div>
                  <div className="v2-mock-row"><span>raw responses shared</span><span className="v2-pill ok">All of them</span></div>
                  <div className="v2-mock-row"><span>next month&rsquo;s plan</span><span className="v2-pill dim">Ready</span></div>
                </div>
              </div>
            </div>
          </div>

          <div className="v2-midcta v2-rev">
            <p>Want to see what ChatGPT says about you right now?</p>
            <button type="button" className="v2-btn v2-btn-primary" onClick={() => openAuditModal()}>
              Get a free visibility audit <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* ── PERSONAL HANDWRITTEN-STYLE FOUNDER LETTER ── */}
      <section className="v2-section v2-letter-section" id="note">
        <div className="v2-wrap">
          <article className="v2-letter v2-rev">
            <div className="v2-letter-meta">
              <span>A note from the founder</span>
              <span>New Delhi</span>
            </div>

            <div className="v2-letter-head">
              <img className="v2-letter-face" src="/ansh.jpg" alt="Ansh Bhatia" width={72} height={72} />
              <div>
                <h2>Hey, I&rsquo;m Ansh.</h2>
                <p className="v2-letter-role">Here&rsquo;s why I started Qlavo.</p>
              </div>
            </div>

            <div className="v2-letter-body">
              <p>
                A year ago, I was on a call with a founder who had built a better product than the three giant companies in his space. Halfway through, he shared his screen, opened ChatGPT, and typed the exact question his buyers ask before purchasing. Every loud competitor was on the list. <b>He wasn&rsquo;t even mentioned.</b>
              </p>
              <p>
                He went quiet and said: <em>&ldquo;We spend forty grand a year on SEO and content. How does it not even know we exist?&rdquo;</em>
              </p>
              <p>
                That stuck with me. Nobody was measuring ChatGPT honestly. Agencies were either pretending Google rankings still told the whole story, or pitching shiny &ldquo;AI visibility&rdquo; retainers with made-up scores and 12-month lock-ins. So I spent months pulling ChatGPT answers apart from scratch, tracing the exact comparison pages and third-party lists it actually reads. When we fixed those pieces for early clients, their names started showing up in weeks.
              </p>
              <p>
                That&rsquo;s the whole idea behind Qlavo. Before you ever spend a dollar with us, I&rsquo;ll run your real buyer questions in fresh ChatGPT chats and email you the raw answers. Even if it turns out you&rsquo;re already winning and don&rsquo;t need us.
              </p>
            </div>

            <div className="v2-letter-sign">
              <div className="v2-letter-sig">Ansh Bhatia</div>
              <span className="v2-letter-title">Founder, Qlavo</span>
            </div>

            <div className="v2-letter-ps">
              <p>
                <b>P.S.</b> Every free audit request on this site comes straight to my inbox, not a sales rep.{' '}
                <button type="button" className="v2-letter-ps-btn" onClick={() => openAuditModal()}>
                  Send me your site &rarr;
                </button>
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* ── ENGAGEMENT & FAQ ── */}
      <section className="v2-section" id="faq">
        <div className="v2-wrap v2-offer-grid">
          <div className="v2-offer-sticky v2-rev">
            <span className="v2-tag">How engagements work</span>
            <div className="v2-offer-price">
              Monthly.<br />Cancel any time.
              <small>scoped after your free check</small>
            </div>
            <p className="v2-offer-note">
              We test your buyer questions first, show you where you stand, and quote a flat monthly fee in writing. No annual lock-in.
            </p>
            <div className="v2-offer-actions">
              <button type="button" className="v2-btn v2-btn-primary" onClick={() => openAuditModal()}>
                Get a free visibility audit <ArrowRight size={16} />
              </button>
              <div className="v2-offer-sublinks">
                <Link to="/terms">Read engagement terms</Link>
                <span aria-hidden="true">/</span>
                <Link to="/partners">White-label for agencies</Link>
              </div>
            </div>
          </div>

          <div className="v2-faq v2-rev">
            {[
              ['What actually happens when I request the free audit?', 'Drop your website and email. It takes 15 seconds. I run your main buyer questions in fresh ChatGPT chats with memory off and email you the raw answers plus who gets named instead of you within a day. No sales call required.'],
              ['Is this just SEO with a new label?', 'Some of the work overlaps (clean pages, crawling, third-party mentions), but the scoreboard is totally different. SEO tracks blue links on Google. We track whether ChatGPT actually recommends your product when a buyer asks what to buy.'],
              ['How do I know you\u2019re not cherry-picking good chats?', 'Your buyer questions are locked in writing before we start. Every check runs in fresh Temporary Chats with memory off, and you get every raw answer, including the ones where you don\u2019t show up.'],
              ['What if it doesn\u2019t move our numbers?', 'You\u2019ll see it in black and white at month-end. Engagements are monthly and you can cancel any time. There is no long contract hiding behind the results.'],
              ['Do you work with SEO or marketing agencies?', 'Yes, white-label. We handle the ChatGPT audits, comparison pages, technical fixes, and monthly re-runs behind the scenes so you can present everything under your own brand.'],
            ].map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <div className="ans">{a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ── CLOSING FREE AUDIT FORM (flows seamlessly into the unified site Footer) ── */}
      <section className="v2-final" id="audit">
        <div className="v2-final-bridge" aria-hidden="true" />
        <div className="v2-wrap v2-rev">
          <h2>
            <span className="dim">Your buyers are asking.</span>
            <span className="lit">See what ChatGPT says.</span>
          </h2>

          <div className="v2-finalmock">
            <div className="v2-finalmock-head">
              <span className="v2-finalmock-badge"><GptMark /> Free AI visibility audit</span>
              <span className="v2-finalmock-time">Takes 15 seconds</span>
            </div>
            <p className="v2-finalmock-a">
              Enter your site and email. I&rsquo;ll test your buyer questions in fresh ChatGPT chats and send you the raw answers showing whether <span className="you">your brand</span> makes the shortlist.
            </p>
            <AuditRequestForm source="home-footer-form" compact />
          </div>

          <p className="v2-final-note">
            <span>Prefer to talk?</span>{' '}
            <a href={BOOK_CALL_URL} target="_blank" rel="noopener noreferrer">
              Book 20 minutes with Ansh <ArrowUpRight size={12} />
            </a>
            <span className="v2-sep" aria-hidden="true">/</span>
            <a href={`mailto:${ENQUIRE_EMAIL}`}>{ENQUIRE_EMAIL}</a>
          </p>
        </div>
      </section>
    </div>
  );
};

const Home: React.FC = () => <HomeContent metaPath="/" />;
export default Home;

import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, X } from 'lucide-react';
import { BOOK_CALL_URL, ENQUIRE_EMAIL } from './ContactCta';

/** Inline ChatGPT knot mark inheriting currentColor cleanly in both themes. */
export const GptMark: React.FC = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
  </svg>
);

export function openAuditModal(prefillQuestion = '') {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('qlavo:open-audit', { detail: { question: prefillQuestion } }));
  }
}

function buildAuditMailto(company: string, email: string, question: string) {
  const subject = `Free ChatGPT visibility audit — ${company || 'my business'}`;
  const lines = [
    'Hi Ansh,',
    '',
    'Can you check what ChatGPT currently says about us?',
    '',
    `Website / company: ${company}`,
    `Reply email: ${email}`,
  ];
  if (question.trim()) lines.push(`Buyer question to test: ${question.trim()}`);
  return `mailto:${ENQUIRE_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
}

export const AuditRequestForm: React.FC<{
  source: string;
  initialQuestion?: string;
  autoFocus?: boolean;
  compact?: boolean;
}> = ({ source, initialQuestion = '', autoFocus = false, compact = false }) => {
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [question, setQuestion] = useState(initialQuestion);
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'fallback'>('idle');
  const [error, setError] = useState('');
  const companyInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (initialQuestion) setQuestion(initialQuestion);
  }, [initialQuestion]);

  useEffect(() => {
    if (autoFocus) {
      const id = window.setTimeout(() => companyInputRef.current?.focus(), 60);
      return () => window.clearTimeout(id);
    }
  }, [autoFocus]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const c = company.trim();
    const em = email.trim();
    if (!c) { setError('Add your website or company name.'); return; }
    if (!em || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) { setError('Add a valid work email so I can send your report.'); return; }

    setError('');
    setStatus('sending');
    try {
      const res = await fetch('/api/audit-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ company: c, email: em, question: question.trim(), honeypot, source }),
      });
      const ct = res.headers.get('content-type') || '';
      const data = ct.includes('application/json') ? await res.json().catch(() => null) : null;
      if (!res.ok || !data || data.ok !== true) {
        if (res.status === 400 && data?.error) {
          setStatus('idle');
          setError(data.error);
          return;
        }
        setStatus('fallback');
        return;
      }
      setStatus('sent');
    } catch {
      setStatus('fallback');
    }
  }

  if (status === 'sent') {
    return (
      <div className="v2-form-done" role="status" aria-live="polite">
        <span className="v2-form-check"><Check size={18} /></span>
        <div>
          <h4>Got it.</h4>
          <p>
            I&rsquo;ll run fresh ChatGPT chats for <b>{company.trim()}</b> and email the raw answers to{' '}
            <b>{email.trim()}</b> within a day.
          </p>
        </div>
      </div>
    );
  }

  if (status === 'fallback') {
    return (
      <div className="v2-form-fallback" role="status" aria-live="polite">
        <p className="v2-form-fallback-title">One tap to send straight to Ansh</p>
        <p className="v2-form-fallback-sub">
          Your details are already filled in. Hit send in your email app and I&rsquo;ll reply within a day.
        </p>
        <div className="v2-form-fallback-actions">
          <a className="v2-btn v2-btn-primary" href={buildAuditMailto(company.trim(), email.trim(), question)}>
            Open prefilled email <ArrowUpRight size={15} />
          </a>
          <button type="button" className="v2-form-reset" onClick={() => setStatus('idle')}>
            Edit details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className={`v2-audit-form${compact ? ' compact' : ''}`} onSubmit={onSubmit} noValidate>
      <div className="v2-form-row">
        <label className="v2-field">
          <span>Website or company</span>
          <input
            ref={companyInputRef}
            type="text"
            name="company"
            autoComplete="organization"
            placeholder="yourcompany.com"
            value={company}
            onChange={e => { setCompany(e.target.value); if (error) setError(''); }}
            required
          />
        </label>
        <label className="v2-field">
          <span>Work email</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@yourcompany.com"
            value={email}
            onChange={e => { setEmail(e.target.value); if (error) setError(''); }}
            required
          />
        </label>
      </div>

      <label className="v2-field">
        <span>Buyer question to test <em>optional</em></span>
        <input
          type="text"
          name="question"
          placeholder="e.g. best payroll software for small teams"
          value={question}
          onChange={e => setQuestion(e.target.value)}
        />
      </label>

      <label className="v2-hp" aria-hidden="true">
        Leave blank
        <input type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={e => setHoneypot(e.target.value)} />
      </label>

      {error && <p className="v2-form-err" role="alert">{error}</p>}

      <button type="submit" className="v2-btn v2-btn-primary v2-form-submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending\u2026' : <>Send me my free audit <ArrowRight size={16} /></>}
      </button>
      <p className="v2-form-meta">No meeting required. I&rsquo;ll email you the raw answers within a day.</p>
    </form>
  );
};

/** Global modal mounted once in App.tsx so any page or nav button can open it. */
export const AuditModal: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState('');

  useEffect(() => {
    const onOpen = (e: Event) => {
      const detail = (e as CustomEvent<{ question?: string }>).detail;
      setQuestion(detail?.question || '');
      setOpen(true);
    };
    window.addEventListener('qlavo:open-audit', onOpen);
    return () => window.removeEventListener('qlavo:open-audit', onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="v2-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="v2-audit-modal-title"
      onClick={e => { if (e.target === e.currentTarget) setOpen(false); }}
    >
      <div className="v2-modal">
        <div className="v2-modal-head">
          <span className="v2-finalmock-badge"><GptMark /> Free visibility audit</span>
          <button type="button" className="v2-modal-close" aria-label="Close modal" onClick={() => setOpen(false)}>
            <X size={18} />
          </button>
        </div>
        <h3 id="v2-audit-modal-title">See what ChatGPT says about you.</h3>
        <p className="v2-modal-sub">
          Drop your website and email. I&rsquo;ll run your buyer questions in fresh chats and email you the raw answers within a day. No call needed.
        </p>
        <AuditRequestForm source="site-modal" initialQuestion={question} autoFocus />
        <div className="v2-modal-foot">
          Prefer a call instead?{' '}
          <a href={BOOK_CALL_URL} target="_blank" rel="noopener noreferrer">
            Book 20 min with Ansh <ArrowUpRight size={12} />
          </a>
        </div>
      </div>
    </div>
  );
};

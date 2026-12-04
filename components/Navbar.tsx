import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react';
import { BOOK_CALL_URL } from './ContactCta';
import { Logo } from './Logo';
import { openAuditModal } from './AuditModal';

/** Unified warm-editorial navigation across every Qlavo route.
 *  On the homepage (/ and /v2), the hero carries its own quiet top bar at y=0 and this
 *  frosted bar glides in on scroll. On all inner pages, it stays visible from y=0.
 *  Mobile drawer lives outside the blurred bar so backdrop-filter never traps fixed height. */
const Navbar: React.FC<{ scrolled?: boolean }> = () => {
  const { pathname } = useLocation();
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const isHome = cleanPath === '/' || cleanPath === '/v2';

  const [shown, setShown] = useState(!isHome);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isHome) {
      setShown(true);
      return;
    }
    const onScroll = () => setShown(window.scrollY > 90);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  useEffect(() => {
    const onOpenMenu = () => setMenuOpen(true);
    window.addEventListener('qlavo:open-menu', onOpenMenu);
    return () => window.removeEventListener('qlavo:open-menu', onOpenMenu);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false); };
    const onResize = () => { if (window.innerWidth > 960) setMenuOpen(false); };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  const resultsHref = isHome ? '#results' : '/#results';
  const processHref = isHome ? '#process' : '/#process';
  const faqHref = isHome ? '#faq' : '/#faq';

  const handleAuditClick = () => {
    setMenuOpen(false);
    openAuditModal();
  };

  return (
    <>
      <header className={`v2-nav${shown ? ' shown' : ''}`}>
        <div className="v2-nav-inner">
          <Link to="/" className="v2-nav-brand" aria-label="Qlavo home">
            <Logo />
            <span>Qlavo</span>
          </Link>
          <nav className="v2-nav-anchors" aria-label="Primary">
            {isHome ? (
              <>
                <a href={resultsHref}>Results</a>
                <a href={processHref}>How it works</a>
              </>
            ) : (
              <>
                <Link to={resultsHref}>Results</Link>
                <Link to={processHref}>How it works</Link>
              </>
            )}
            <Link to="/partners" aria-current={cleanPath === '/partners' ? 'page' : undefined}>For agencies</Link>
            <Link to="/blog" aria-current={cleanPath === '/blog' ? 'page' : undefined}>Journal</Link>
            <Link to="/about" aria-current={cleanPath === '/about' ? 'page' : undefined}>About</Link>
          </nav>
          <div className="v2-nav-links">
            <button type="button" onClick={handleAuditClick} className="v2-btn v2-nav-cta">
              Free audit <ArrowRight size={14} />
            </button>
            <button
              type="button"
              className="v2-menu-btn"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(v => !v)}
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div className="v2-msheet" role="dialog" aria-modal="true" aria-label="Site navigation">
          <div className="v2-msheet-top">
            <Link to="/" className="v2-nav-brand" onClick={() => setMenuOpen(false)}>
              <Logo />
              <span>Qlavo</span>
            </Link>
            <button type="button" className="v2-menu-btn" aria-label="Close menu" onClick={() => setMenuOpen(false)}>
              <X size={20} />
            </button>
          </div>

          <nav className="v2-msheet-links" aria-label="Mobile">
            <Link to="/#results" onClick={() => setMenuOpen(false)}>Client results</Link>
            <Link to="/#process" onClick={() => setMenuOpen(false)}>How it works</Link>
            <Link to={faqHref} onClick={() => setMenuOpen(false)}>Pricing &amp; FAQ</Link>
            <Link to="/partners" onClick={() => setMenuOpen(false)}>For agencies</Link>
            <Link to="/about" onClick={() => setMenuOpen(false)}>About Qlavo</Link>
            <Link to="/blog" onClick={() => setMenuOpen(false)}>Journal</Link>
            <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
          </nav>

          <div className="v2-msheet-actions">
            <button type="button" className="v2-btn v2-msheet-primary" onClick={handleAuditClick}>
              Get a free visibility audit <ArrowRight size={16} />
            </button>
            <a
              href={BOOK_CALL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="v2-btn-ghost v2-msheet-secondary"
              onClick={() => setMenuOpen(false)}
            >
              Book a 20-min call <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { enquireHref } from './ContactCta';
import { Logo } from './Logo';

/** Light-on-dark minimal nav for the /v2 concept page. Rendered outside <main> so the skip
 *  link bypasses it. Hidden above the fold of the hero and slides in once the user scrolls. */
const V2Nav: React.FC = () => {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <nav className={`v2-nav${shown ? ' shown' : ''}`} aria-label="Concept preview">
      <Link to="/" className="v2-nav-brand"><Logo /> Qlavo</Link>
      <div className="v2-nav-links">
        <a href={enquireHref('working with Qlavo')} className="v2-btn v2-nav-cta">Enquire <ArrowUpRight size={13} /></a>
      </div>
    </nav>
  );
};

export default V2Nav;

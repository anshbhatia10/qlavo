import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { enquireHref } from './ContactCta';
import { Logo } from './Logo';

/** Light minimal nav for the /v2 concept page; rendered outside <main> so the skip link bypasses it. */
const V2Nav: React.FC = () => (
  <nav className="v2-nav" aria-label="Concept preview">
    <Link to="/" className="v2-nav-brand"><Logo /> Qlavo</Link>
    <div className="v2-nav-links">
      <a href={enquireHref('working with Qlavo')} className="v2-btn v2-nav-cta">Enquire <ArrowUpRight size={13} /></a>
    </div>
  </nav>
);

export default V2Nav;

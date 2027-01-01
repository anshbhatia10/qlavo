import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ENQUIRE_EMAIL } from './ContactCta';
import { Logo } from './Logo';

/** Unified production footer shared across every route on qlavo.in. */
const Footer: React.FC = () => (
  <footer className="v2-footer">
    <div className="v2-wrap">
      <div className="v2-footer-grid">
        <div className="v2-footer-brandcol">
          <Link to="/" className="v2-footer-brand" aria-label="Qlavo home">
            <Logo /> Qlavo
          </Link>
          <p>
            Independent GEO agency helping B2B companies show up in ChatGPT answers. Based in New Delhi, working worldwide.
          </p>
          <a className="v2-footer-mail" href={`mailto:${ENQUIRE_EMAIL}`}>
            {ENQUIRE_EMAIL} <ArrowUpRight size={12} />
          </a>
        </div>

        <nav className="v2-footer-col" aria-label="Work with us">
          <h3>Work with us</h3>
          <Link to="/chatgpt-visibility-audit">ChatGPT visibility audit</Link>
          <Link to="/chatgpt-visibility-for-startups">For startups</Link>
          <Link to="/get-cited-in-chatgpt">Get cited in ChatGPT</Link>
          <Link to="/get-recommended-by-chatgpt">Get recommended by ChatGPT</Link>
          <Link to="/#results">Client results</Link>
          <Link to="/case-studies/gleantap">Gleantap case study</Link>
          <Link to="/case-studies/rally-corp">Rally Corp case study</Link>
          <Link to="/case-studies/smarter-tracks">Smarter Tracks case study</Link>
          <Link to="/partners">For agencies</Link>
          <Link to="/about">About Qlavo</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <nav className="v2-footer-col" aria-label="Read and explore">
          <h3>Resources</h3>
          <Link to="/what-is-generative-engine-optimization">What is GEO?</Link>
          <Link to="/geo-vs-seo-vs-aeo-differences">GEO vs SEO</Link>
          <Link to="/geo-resources">GEO resources</Link>
          <Link to="/blog">Journal</Link>
          <Link to="/terms">Terms of engagement</Link>
        </nav>
      </div>

      <div className="v2-footer-bottom">
        <a
          className="v2-geo-badge"
          href="https://geoagencies.com/agency/qlavo"
          target="_blank"
          rel="nofollow noopener noreferrer"
        >
          <img src="https://geoagencies.com/badge/listed-dark.svg" alt="Listed on GEO Agencies" width="150" height="42" />
        </a>
        <span className="v2-footer-legal">
          &copy; 2026 Qlavo &nbsp;/&nbsp; <Link to="/terms">Terms</Link> &nbsp;/&nbsp; <Link to="/privacy">Privacy</Link> &nbsp;/&nbsp; <Link to="/refund-policy">Refunds</Link>
        </span>
        <a
          className="v2-footer-social"
          href="https://www.linkedin.com/company/qlavo/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn <ArrowUpRight size={12} />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;

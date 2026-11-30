import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowUpRight } from 'lucide-react';
import Container from '../common/Container';
import tanvoxLogo from '../../assets/images/logo-tan.png';
import './Footer.css';

const LinkedinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.64 1.64 0 0 0 1.64-1.64c0-.9-.74-1.64-1.64-1.64a1.64 1.64 0 0 0-1.64 1.64c0 .9.74 1.64 1.64 1.64m1.4 9.74v-8.37H5.06v8.37h2.8Z"/>
  </svg>
);

const TwitterIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const GithubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
  </svg>
);

const Footer = () => {
  return (
    <footer className="tnx-footer">
      <Container>
        <div className="tnx-footer__top">
          {/* Brand Info */}
          <div className="tnx-footer__brand-col">
            <Link to="/" className="tnx-footer__brand" aria-label="Tanvox Home">
              <img
                src={tanvoxLogo}
                alt="Tanvox Technologies"
                className="tnx-footer__logo"
              />
            </Link>
            <p className="tnx-footer__tagline">
              Advanced modular monolithic architectures & intelligent SaaS platforms engineered for mission-critical enterprise scale.
            </p>
            <div className="tnx-footer__certifications">
              <span className="tnx-footer__cert-badge">
                <ShieldCheck size={14} /> SOC2 Type II Certified
              </span>
              <span className="tnx-footer__cert-badge">
                <ShieldCheck size={14} /> ISO 27001
              </span>
            </div>
          </div>

          {/* Column 1: Products */}
          <div className="tnx-footer__col">
            <h4 className="tnx-footer__col-title">Platforms</h4>
            <ul className="tnx-footer__list">
              <li>
                <Link to="/products/rennto" className="tnx-footer__link">
                  Rennto <span className="tnx-footer__link-tag">Mobility</span>
                </Link>
              </li>
              <li>
                <Link to="/products/txpathwing" className="tnx-footer__link">
                  TxPathWing <span className="tnx-footer__link-tag">Routing</span>
                </Link>
              </li>
              <li>
                <Link to="/products/uniflue" className="tnx-footer__link">
                  Uniflue <span className="tnx-footer__link-tag">iPaaS</span>
                </Link>
              </li>
              <li>
                <Link to="/products" className="tnx-footer__link">
                  All Products
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Services */}
          <div className="tnx-footer__col">
            <h4 className="tnx-footer__col-title">Engineering</h4>
            <ul className="tnx-footer__list">
              <li>
                <Link to="/services" className="tnx-footer__link">
                  Custom Software
                </Link>
              </li>
              <li>
                <Link to="/services" className="tnx-footer__link">
                  Cloud & DevOps
                </Link>
              </li>
              <li>
                <Link to="/services" className="tnx-footer__link">
                  AI & ML Solutions
                </Link>
              </li>
              <li>
                <Link to="/services" className="tnx-footer__link">
                  Enterprise Modernization
                </Link>
              </li>
              <li>
                <Link to="/services" className="tnx-footer__link">
                  Cybersecurity Audits
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="tnx-footer__col">
            <h4 className="tnx-footer__col-title">Company</h4>
            <ul className="tnx-footer__list">
              <li>
                <Link to="/about" className="tnx-footer__link">About Tanvox</Link>
              </li>
              <li>
                <Link to="/industries" className="tnx-footer__link">Industries</Link>
              </li>
              <li>
                <Link to="/case-studies" className="tnx-footer__link">Case Studies</Link>
              </li>
              <li>
                <Link to="/get-quote" className="tnx-footer__link">Request Quote</Link>
              </li>
              <li>
                <Link to="/contact" className="tnx-footer__link">Contact</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="tnx-footer__bottom">
          <p className="tnx-footer__copyright">
            &copy; {new Date().getFullYear()} Tanvox Technologies Inc. All rights reserved. Built with modular monolithic excellence.
          </p>

          <div className="tnx-footer__socials">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="tnx-footer__social-link" aria-label="LinkedIn">
              <LinkedinIcon />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="tnx-footer__social-link" aria-label="Twitter">
              <TwitterIcon />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="tnx-footer__social-link" aria-label="GitHub">
              <GithubIcon />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;

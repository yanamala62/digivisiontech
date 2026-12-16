import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FOOTER_DOMAINS, FOOTER_LEGAL_LINKS, FOOTER_QUICK_LINKS } from '../../data/navigationData';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { subscribeNewsletter } from '../../store/slices/formsSlice';
import { MakeInIndiaBadgeSvg } from '../common/MatrixIllustrations';
import { ORIGINAL_BRAND } from '../../utils/illustrationUri';
import './Footer.css';

export const Footer: React.FC = () => {
  const dispatch = useAppDispatch();
  const newsletterMessage = useAppSelector((s) => s.forms.newsletterMessage);
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!consent) {
      setError('Please agree to the Privacy Policy.');
      return;
    }
    setError('');
    dispatch(subscribeNewsletter(email));
    setEmail('');
  };

  return (
    <footer className="mx-footer" data-testid="site-footer">
      <div className="mx-container">
        <div className="mx-footer-grid">
          <div className="mx-footer-col">
            <h3>Contact Info</h3>
            <a href="mailto:inquiry@digivisiontech.com" className="mx-footer-contact-row">
              <img src={ORIGINAL_BRAND.envelopeIcon} alt="Email" width={18} height={18} />
              <span>inquiry@digivisiontech.com</span>
            </a>
            <a href="tel:18002587747" className="mx-footer-contact-row">
              <img src={ORIGINAL_BRAND.phoneIcon} alt="Phone" width={18} height={18} />
              <span>1800-258-7747 (Ext. 1)</span>
            </a>
            <div className="mx-social-row" aria-label="Social Media Links">
              <Link to="/contact-us/" className="mx-social-pill li" aria-label="Linkedin">
                in
              </Link>
              <Link to="/contact-us/" className="mx-social-pill fb" aria-label="Facebook">
                f
              </Link>
              <Link to="/videos/" className="mx-social-pill yt" aria-label="Youtube">
                ▶
              </Link>
              <Link to="/contact-us/" className="mx-social-pill ig" aria-label="Instagram">
                ig
              </Link>
              <Link to="/contact-us/" className="mx-social-pill tw" aria-label="Twitter">
                X
              </Link>
            </div>
          </div>

          <div className="mx-footer-col">
            <h3>Domains</h3>
            <ul className="mx-footer-list">
              {FOOTER_DOMAINS.map((item) => (
                <li key={item.path}>
                  <Link to={item.path}>
                    <ArrowRight size={13} color="#00a0ab" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mx-footer-col">
            <h3>Quick Links</h3>
            <ul className="mx-footer-list">
              {FOOTER_QUICK_LINKS.map((item) => (
                <li key={item.path}>
                  <Link to={item.path}>
                    <ArrowRight size={13} color="#00a0ab" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mx-footer-col">
            <h3>Subscribe to Newsletter</h3>
            <form className="mx-newsletter-form" onSubmit={handleSubscribe}>
              <label className="mx-nl-label">
                Email <span className="mx-req">(Required)</span>
                <input
                  type="email"
                  placeholder="Enter Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  data-testid="newsletter-email-input"
                />
              </label>
              <label className="mx-nl-consent">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  data-testid="newsletter-consent-checkbox"
                />
                <span>
                  I acknowledge that I have read and agree to the{' '}
                  <Link to="/privacy-policy/" className="mx-teal-link">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
              {error && <p className="mx-nl-error">{error}</p>}
              {newsletterMessage && (
                <p className="mx-nl-success" data-testid="newsletter-success">
                  {newsletterMessage}
                </p>
              )}
              <button type="submit" className="mx-btn-primary mx-nl-btn" data-testid="newsletter-submit-btn">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mx-footer-badges">
          <Link to="/about-us/make-in-india/" className="mx-mii-badge">
            <MakeInIndiaBadgeSvg />
          </Link>
          <div className="mx-cert-group">
            {ORIGINAL_BRAND.certBadges.map((b) => (
              <Link key={b.label} to="/certificates/" className="mx-cert-pill">
                <img src={b.src} alt={b.label} className="mx-cert-img" />
              </Link>
            ))}
          </div>
        </div>

        <div className="mx-footer-bottom">
          <p>© 2026 Digivision Technologies. All Rights Reserved</p>
          <ul className="mx-legal-links">
            {FOOTER_LEGAL_LINKS.map((item) => (
              <li key={item.path}>
                <Link to={item.path}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

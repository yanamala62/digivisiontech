import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FOOTER_DOMAINS, FOOTER_LEGAL_LINKS, FOOTER_QUICK_LINKS } from '../../data/navigationData';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { subscribeNewsletter } from '../../store/slices/formsSlice';
import { ORIGINAL_BRAND } from '../../utils/illustrationUri';
import { sendFormEmail } from '../../utils/sendFormEmail';
import './Footer.css';

export const Footer: React.FC = () => {
  const dispatch = useAppDispatch();
  const newsletterMessage = useAppSelector((s) => s.forms.newsletterMessage);
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [consent, setConsent] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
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
    setSubmitting(true);
    try {
      await sendFormEmail({
        subject: `New Newsletter Subscriber - ${email.trim()}`,
        replyTo: email.trim(),
        honeypot: website,
        fields: {
          subscriberEmail: email.trim(),
          source: 'Footer Newsletter',
        },
      });
      dispatch(subscribeNewsletter(email));
      setEmail('');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Subscription failed.';
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="mx-footer" data-testid="site-footer">
      <div className="mx-container">
        <div className="mx-footer-grid">
          <div className="mx-footer-col">
            <h3>Contact Info</h3>
            <a href="mailto:info@digivisiontechnologies.com" className="mx-footer-contact-row">
              <img src={ORIGINAL_BRAND.envelopeIcon} alt="Email" width={18} height={18} />
              <span>info@digivisiontechnologies.com</span>
            </a>
            <a href="mailto:contact@digivisiontechnologies.com" className="mx-footer-contact-row">
              <img src={ORIGINAL_BRAND.envelopeIcon} alt="Contact Email" width={18} height={18} />
              <span>contact@digivisiontechnologies.com</span>
            </a>
            <a href="mailto:support@digivisiontechnologies.com" className="mx-footer-contact-row">
              <img src={ORIGINAL_BRAND.envelopeIcon} alt="Support Email" width={18} height={18} />
              <span>support@digivisiontechnologies.com</span>
            </a>
            <a href="tel:+919494994834" className="mx-footer-contact-row">
              <img src={ORIGINAL_BRAND.phoneIcon} alt="Phone" width={18} height={18} />
              <span>+91 94949 94834</span>
            </a>
            <a href="tel:+918688829129" className="mx-footer-contact-row">
              <img src={ORIGINAL_BRAND.phoneIcon} alt="Alternative Phone" width={18} height={18} />
              <span>+91 86888 29129</span>
            </a>
            <p className="mx-footer-contact-row" style={{ alignItems: 'flex-start', marginTop: 12 }}>
              <span>IG B-90, As Rao Nagar, Hyderabad, State: 36, Telangana</span>
            </p>
            <p className="mx-footer-contact-row" style={{ alignItems: 'flex-start' }}>
              <span>1-41, Podalada, Razole Mandal, East Godavari - 533249, Andhra Pradesh</span>
            </p>
          </div>

          <div className="mx-footer-col">
            <h3>Domains</h3>
            <ul className="mx-footer-list">
              {FOOTER_DOMAINS.map((item) => (
                <li key={item.path}>
                  <Link to={item.path}>
                    <ArrowRight size={13} color="#6CC24A" />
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
                    <ArrowRight size={13} color="#6CC24A" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mx-footer-col">
            <h3>Subscribe to Newsletter</h3>
            <form className="mx-newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="text"
                name="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
              />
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
                  <strong className="mx-teal-link">Privacy Policy</strong>.
                </span>
              </label>
              {error && <p className="mx-nl-error">{error}</p>}
              {newsletterMessage && (
                <p className="mx-nl-success" data-testid="newsletter-success">
                  {newsletterMessage}
                </p>
              )}
              <button
                type="submit"
                className="mx-btn-primary mx-nl-btn"
                disabled={submitting}
                data-testid="newsletter-submit-btn"
              >
                {submitting ? 'Subscribing...' : 'Subscribe'}
              </button>
            </form>
          </div>
        </div>

        <div className="mx-footer-bottom">
          <p>© 2026 Digivision Technologies. All Rights Reserved</p>
          <ul className="mx-legal-links">
            {FOOTER_LEGAL_LINKS.map((item) => (
              <li key={item.path}>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

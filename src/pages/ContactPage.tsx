import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { resetContactStatus, submitContactForm } from '../store/slices/formsSlice';
import { sendFormEmail } from '../utils/sendFormEmail';
import './DetailPages.css';

export const ContactPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const lastContactId = useAppSelector((s) => s.forms.lastContactId);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [domain, setDomain] = useState('Access Control & Time-Attendance');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError('Name, Email, and Phone are required.');
      return;
    }
    setError('');
    setSubmitting(true);
    try {
      await sendFormEmail({
        subject: `New Website Inquiry (${domain}) - ${name.trim()}`,
        replyTo: email.trim(),
        honeypot: website,
        fields: {
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          company: company.trim() || 'Not provided',
          domain,
          message: message.trim() || 'No additional requirements specified',
        },
      });
      dispatch(
        submitContactForm({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          company: company.trim(),
          domain,
          message: message.trim(),
        }),
      );
      setName('');
      setEmail('');
      setPhone('');
      setCompany('');
      setMessage('');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to send inquiry right now.';
      setError(`${msg} You can also email us directly at contact@digivisiontechnologies.com.`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div data-testid="contact-page">
      <section className="mx-detail-hero">
        <div className="mx-container">
          <nav className="mx-breadcrumb">
            <Link to="/">Home</Link>
            <span>»</span>
            <span>Contact Us</span>
          </nav>
          <h1>Contact Digivision Technologies</h1>
          <p className="mx-detail-sub">
            Connect with our sales engineers, regional offices, and 24x7 support team.
          </p>
        </div>
      </section>

      <section className="mx-detail-section">
        <div className="mx-container mx-contact-grid">
          <div className="mx-contact-info-card">
            <h2>Offices &amp; Contact</h2>
            <p className="mx-footer-contact-row">
              <MapPin size={18} color="#0A6BD6" style={{ marginTop: 3, flexShrink: 0 }} />
              <span>
                <strong>Telangana:</strong> IG B-90, As Rao Nagar, Hyderabad, State: 36, Telangana
              </span>
            </p>
            <p className="mx-footer-contact-row">
              <MapPin size={18} color="#0A6BD6" style={{ marginTop: 3, flexShrink: 0 }} />
              <span>
                <strong>Andhra Pradesh:</strong> 1-41, Podalada, Razole Mandal, East Godavari - 533249, Andhra Pradesh
              </span>
            </p>
            <a href="mailto:info@digivisiontechnologies.com" className="mx-footer-contact-row">
              <Mail size={18} color="#0A6BD6" style={{ flexShrink: 0, marginTop: 3 }} />
              <span>
                <strong>General:</strong> info@digivisiontechnologies.com
              </span>
            </a>
            <a href="mailto:contact@digivisiontechnologies.com" className="mx-footer-contact-row">
              <Mail size={18} color="#0A6BD6" style={{ flexShrink: 0, marginTop: 3 }} />
              <span>
                <strong>Contact:</strong> contact@digivisiontechnologies.com
              </span>
            </a>
            <a href="mailto:support@digivisiontechnologies.com" className="mx-footer-contact-row">
              <Mail size={18} color="#0A6BD6" style={{ flexShrink: 0, marginTop: 3 }} />
              <span>
                <strong>Support:</strong> support@digivisiontechnologies.com
              </span>
            </a>
            <a href="tel:+919494994834" className="mx-footer-contact-row">
              <Phone size={18} color="#0A6BD6" style={{ flexShrink: 0 }} />
              <span>+91 94949 94834</span>
            </a>
            <a href="tel:+918688829129" className="mx-footer-contact-row">
              <Phone size={18} color="#0A6BD6" style={{ flexShrink: 0 }} />
              <span>+91 86888 29129</span>
            </a>
            <hr style={{ border: 0, borderTop: '1px solid #e5e7eb', margin: '18px 0' }} />
            <h3>Our Reach</h3>
            <p>Delivering 1,000+ projects across 60+ security and telecom products for thousands of customers.</p>
          </div>

          <div className="mx-contact-form-card">
            {lastContactId ? (
              <div className="mx-modal-success" data-testid="contact-success">
                <CheckCircle2 size={44} color="#6CC24A" />
                <h4>Message Received</h4>
                <p>Ticket ID: <strong>{lastContactId}</strong>. Our regional manager will reply shortly.</p>
                <button type="button" className="mx-btn-outline" onClick={() => dispatch(resetContactStatus())}>
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form className="mx-inquiry-form" onSubmit={handleSubmit}>
                <h2>Send Us an Inquiry</h2>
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
                {error && <div className="mx-form-error">{error}</div>}
                <div className="mx-form-grid">
                  <label>
                    Full Name*
                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
                  </label>
                  <label>
                    Business Email*
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                  </label>
                  <label>
                    Phone Number*
                    <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} required />
                  </label>
                  <label>
                    Company Name
                    <input type="text" value={company} onChange={(e) => setCompany(e.target.value)} />
                  </label>
                </div>
                <label className="mx-form-block">
                  Solution Domain
                  <select value={domain} onChange={(e) => setDomain(e.target.value)}>
                    <option>Access Control &amp; Time-Attendance</option>
                    <option>IP Video Surveillance</option>
                    <option>Enterprise Telecom &amp; UC</option>
                    <option>Partnership Inquiry</option>
                  </select>
                </label>
                <label className="mx-form-block">
                  Project Requirements
                  <textarea rows={4} value={message} onChange={(e) => setMessage(e.target.value)} />
                </label>
                <div className="mx-modal-actions">
                  <button
                    type="submit"
                    className="mx-btn-primary"
                    disabled={submitting}
                    data-testid="contact-submit-btn"
                  >
                    {submitting ? 'Sending...' : 'Submit Message'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

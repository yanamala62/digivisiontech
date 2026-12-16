import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { resetContactStatus, submitContactForm } from '../store/slices/formsSlice';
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
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError('Name, Email, and Phone are required.');
      return;
    }
    setError('');
    dispatch(submitContactForm({ name, email, phone, company, domain, message }));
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
            <h2>Headquarters &amp; Helpline</h2>
            <p className="mx-footer-contact-row">
              <MapPin size={18} color="#0A6BD6" />
              <span>394-GIDC, Makarpura, Vadodara - 390010, Gujarat, India</span>
            </p>
            <p className="mx-footer-contact-row">
              <Mail size={18} color="#0A6BD6" />
              <span>inquiry@digivisiontech.com</span>
            </p>
            <p className="mx-footer-contact-row">
              <Phone size={18} color="#0A6BD6" />
              <span>1800-258-7747 (Ext. 1)</span>
            </p>
            <hr style={{ border: 0, borderTop: '1px solid #e5e7eb', margin: '18px 0' }} />
            <h3>Global Support</h3>
            <p>Serving 1M+ customers across 50+ countries through 4,000+ certified partners.</p>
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
                  <button type="submit" className="mx-btn-primary" data-testid="contact-submit-btn">
                    Submit Message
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

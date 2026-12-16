import React, { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { closeQuickInquiry } from '../../store/slices/navigationSlice';
import { resetQuickInquiryStatus, submitQuickInquiry } from '../../store/slices/formsSlice';
import './Modals.css';

const INDUSTRIES = [
  'Manufacturing',
  'BFSI',
  'Healthcare',
  'Education',
  'Retail',
  'Railway & Transportation',
  'Hospitality',
  'Power and Energy',
  'Defence & Paramilitary',
  'IT & ITES / Call Center',
  'Government',
];

const INTEREST_OPTIONS = [
  'IP Video Surveillance',
  'Access Control',
  'Time-Attendance',
  'Telecom & UC',
];

export const QuickInquiryModal: React.FC = () => {
  const dispatch = useAppDispatch();
  const { quickInquiryOpen, quickInquiryContext } = useAppSelector((s) => s.navigation);
  const { lastInquiryId } = useAppSelector((s) => s.forms);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [usageType, setUsageType] = useState('Own Use');
  const [contactNumber, setContactNumber] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [industry, setIndustry] = useState('Manufacturing');
  const [customerRole, setCustomerRole] = useState<'End-customer' | 'Partner / System Integrator'>('End-customer');
  const [interests, setInterests] = useState<string[]>(['Access Control']);
  const [inquiryDetails, setInquiryDetails] = useState('');
  const [consent, setConsent] = useState(true);
  const [error, setError] = useState('');

  if (!quickInquiryOpen) return null;

  const toggleInterest = (item: string) => {
    setInterests((prev) => (prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]));
  };

  const handleClose = () => {
    dispatch(resetQuickInquiryStatus());
    dispatch(closeQuickInquiry());
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !lastName.trim() || !companyName.trim() || !contactNumber.trim() || !email.trim() || !city.trim()) {
      setError('Please fill in all required fields marked with *.');
      return;
    }
    if (!consent) {
      setError('Please accept the Terms of Use & Privacy Policy authorization.');
      return;
    }
    setError('');
    dispatch(
      submitQuickInquiry({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        companyName: companyName.trim(),
        usageType,
        contactNumber: contactNumber.trim(),
        email: email.trim(),
        city: city.trim(),
        industry,
        customerRole,
        interests,
        inquiryDetails: inquiryDetails.trim() || `Context: ${quickInquiryContext}`,
        consent,
      }),
    );
  };

  return (
    <div className="mx-modal-backdrop" role="dialog" aria-modal="true" aria-label="Quick Inquiry" data-testid="quick-inquiry-modal">
      <div className="mx-modal-card">
        <div className="mx-modal-header">
          <div>
            <h3>Quick Inquiry</h3>
            <p>Topic: {quickInquiryContext}</p>
          </div>
          <button type="button" className="mx-modal-close" aria-label="Close inquiry modal" onClick={handleClose}>
            <X size={20} />
          </button>
        </div>

        {lastInquiryId ? (
          <div className="mx-modal-success" data-testid="inquiry-success">
            <CheckCircle2 size={46} color="#6CC24A" />
            <h4>Inquiry Submitted Successfully</h4>
            <p>
              Reference ID: <strong>{lastInquiryId}</strong>. Our Digivision Technologies solution specialist will contact you shortly.
            </p>
            <button type="button" className="mx-btn-primary" onClick={handleClose}>
              Done
            </button>
          </div>
        ) : (
          <form className="mx-inquiry-form" onSubmit={handleSubmit}>
            {error && <div className="mx-form-error">{error}</div>}
            <div className="mx-form-grid">
              <label>
                First Name*
                <input
                  type="text"
                  placeholder="First Name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                />
              </label>
              <label>
                Last Name*
                <input
                  type="text"
                  placeholder="Last Name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                />
              </label>
              <label>
                Company Name*
                <input
                  type="text"
                  placeholder="Company Name"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  required
                />
              </label>
              <label>
                Is it for reselling or your own use?*
                <select value={usageType} onChange={(e) => setUsageType(e.target.value)}>
                  <option value="Own Use">Own Use</option>
                  <option value="Reselling">Reselling</option>
                </select>
              </label>
              <label>
                Contact Number*
                <input
                  type="tel"
                  placeholder="Contact Number"
                  value={contactNumber}
                  onChange={(e) => setContactNumber(e.target.value)}
                  required
                />
              </label>
              <label>
                Business Email Address*
                <input
                  type="email"
                  placeholder="Business Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </label>
              <label>
                City*
                <input
                  type="text"
                  placeholder="City"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  required
                />
              </label>
              <label>
                Select Your Industry*
                <select value={industry} onChange={(e) => setIndustry(e.target.value)}>
                  {INDUSTRIES.map((ind) => (
                    <option key={ind} value={ind}>
                      {ind}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="mx-form-block">
              <span className="mx-form-label">Customer Type</span>
              <div className="mx-inline-options">
                {(['End-customer', 'Partner / System Integrator'] as const).map((role) => (
                  <label key={role} className="mx-inline-choice">
                    <input
                      type="radio"
                      name="customerRole"
                      checked={customerRole === role}
                      onChange={() => setCustomerRole(role)}
                    />
                    <span>{role}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="mx-form-block">
              <span className="mx-form-label">Domains of Interest</span>
              <div className="mx-inline-options">
                {INTEREST_OPTIONS.map((opt) => (
                  <label key={opt} className="mx-inline-choice">
                    <input
                      type="checkbox"
                      checked={interests.includes(opt)}
                      onChange={() => toggleInterest(opt)}
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </div>

            <label className="mx-form-block">
              Inquiry Details*
              <textarea
                rows={3}
                placeholder="Share door count, cameras, users, or deployment requirements..."
                value={inquiryDetails}
                onChange={(e) => setInquiryDetails(e.target.value)}
              />
            </label>

            <label className="mx-consent-row">
              <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} />
              <span>
                I hereby authorize Digivision Technologies to send me communications and updates and I agree to the Terms of Use &amp; Privacy Policy.
              </span>
            </label>

            <div className="mx-modal-actions">
              <button type="button" className="mx-btn-outline" onClick={handleClose}>
                Cancel
              </button>
              <button type="submit" className="mx-btn-primary" data-testid="inquiry-submit-btn">
                Submit Inquiry
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

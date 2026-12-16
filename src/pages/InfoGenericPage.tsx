import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { openQuickInquiry } from '../store/slices/navigationSlice';
import './DetailPages.css';

function prettifyPath(pathname: string): string {
  const clean = pathname.replace(/^\/+|\/+$/g, '').split('/').pop() || 'Overview';
  return clean
    .split('-')
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : ''))
    .join(' ');
}

export const InfoGenericPage: React.FC = () => {
  const location = useLocation();
  const dispatch = useAppDispatch();
  const infoPages = useAppSelector((s) => s.catalog.infoPages);
  const normalized = location.pathname.endsWith('/') ? location.pathname : `${location.pathname}/`;
  const page = infoPages[normalized];

  const title = page ? page.title : prettifyPath(location.pathname);
  const subtitle = page
    ? page.subtitle
    : 'Digivision Technologies Enterprise Documentation, Resources & Corporate Information';
  const breadcrumb = page ? page.breadcrumb : `Resources » ${title}`;

  return (
    <div data-testid="info-generic-page">
      <section className="mx-detail-hero">
        <div className="mx-container">
          <nav className="mx-breadcrumb">
            <Link to="/">Home</Link>
            <span>»</span>
            <span>{breadcrumb}</span>
          </nav>
          <h1>{title}</h1>
          <p className="mx-detail-sub">{subtitle}</p>
          <button
            type="button"
            className="mx-btn-primary"
            onClick={() => dispatch(openQuickInquiry(`Inquiry: ${title}`))}
          >
            Request Information
          </button>
        </div>
      </section>

      <section className="mx-detail-section">
        <div className="mx-container">
          {page ? (
            <>
              {page.sections.map((sec) => (
                <div key={sec.heading} style={{ marginBottom: 28 }}>
                  <h2>{sec.heading}</h2>
                  <p>{sec.body}</p>
                  {sec.bullets && (
                    <ul className="mx-bullet-list">
                      {sec.bullets.map((b) => (
                        <li key={b}>
                          <CheckCircle2 size={18} color="#00a0ab" style={{ marginTop: 3, flexShrink: 0 }} />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
              {page.cards && (
                <div className="mx-features-grid">
                  {page.cards.map((c) => (
                    <div key={c.title} className="mx-feature-box">
                      {c.tag && <span className="mx-diagram-badge">{c.tag}</span>}
                      <h3>{c.title}</h3>
                      <p>{c.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="mx-features-grid">
              <div className="mx-feature-box">
                <h3>Digivision Technologies Product Catalogue</h3>
                <p>Download the complete Digivision Technologies product catalogue PDF across COSEC, SATATYA, and ETERNITY lines.</p>
                <a
                  href="/Digivision_Technologies_Catalog.pdf"
                  download="Digivision_Technologies_Catalog.pdf"
                  className="mx-read-more"
                  data-testid="resources-download-catalogue"
                >
                  Download Catalogue (PDF)
                </a>
              </div>
              <div className="mx-feature-box">
                <h3>Solution Architectures</h3>
                <p>Explore end-to-end deployment topologies for enterprises and government.</p>
                <Link to="/solution/access-control-solution/" className="mx-read-more">
                  View Access Control Solution
                </Link>
              </div>
              <div className="mx-feature-box">
                <h3>Need Assistance?</h3>
                <p>Connect with Digivision Technologies technical experts or request a live product walkthrough.</p>
                <Link to="/contact-us/" className="mx-read-more">
                  Contact Support
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { openQuickInquiry } from '../store/slices/navigationSlice';
import './DetailPages.css';

export const CaseStudyDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const dispatch = useAppDispatch();
  const caseStudies = useAppSelector((s) => s.catalog.caseStudies);

  if (!slug) {
    return (
      <div data-testid="case-studies-list-page">
        <section className="mx-detail-hero">
          <div className="mx-container">
            <nav className="mx-breadcrumb">
              <Link to="/">Home</Link>
              <span>»</span>
              <span>Resources</span>
              <span>»</span>
              <span>Case Studies</span>
            </nav>
            <h1>Enterprise Customer Case Studies</h1>
            <p className="mx-detail-sub">
              Proven deployments across Education, Defence, Retail, Manufacturing, and BFSI.
            </p>
          </div>
        </section>
        <section className="mx-detail-section">
          <div className="mx-container">
            <div className="mx-features-grid">
              {caseStudies.map((cs) => (
                <Link key={cs.id} to={cs.path} className="mx-feature-box">
                  <span className="mx-diagram-badge">{cs.industry}</span>
                  <h3>{cs.title}</h3>
                  <p>{cs.summary}</p>
                  <span className="mx-read-more" style={{ marginTop: 10 }}>
                    Read Full Story <ArrowRight size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  const cs = caseStudies.find((c) => c.slug === slug) || caseStudies[0];

  return (
    <div data-testid="case-study-detail-page">
      <section className="mx-detail-hero">
        <div className="mx-container">
          <nav className="mx-breadcrumb">
            <Link to="/">Home</Link>
            <span>»</span>
            <Link to="/resources/case-studies/">Case Studies</Link>
            <span>»</span>
            <span>{cs.industry}</span>
          </nav>
          <h1>{cs.title}</h1>
          <p className="mx-detail-sub">
            {cs.industry} • {cs.location}
          </p>
          <button
            type="button"
            className="mx-btn-primary"
            onClick={() => dispatch(openQuickInquiry(`Similar Deployment Inquiry: ${cs.industry}`))}
          >
            Request Similar Solution
          </button>
        </div>
      </section>

      <section className="mx-detail-section">
        <div className="mx-container">
          <h2>Executive Summary</h2>
          <p>{cs.summary}</p>
          <div className="mx-features-grid" style={{ marginTop: 24 }}>
            <div className="mx-feature-box">
              <h3>Challenge</h3>
              <p>{cs.challenge}</p>
            </div>
            <div className="mx-feature-box">
              <h3>Digivision Technologies Solution</h3>
              <p>{cs.solution}</p>
            </div>
            <div className="mx-feature-box">
              <h3>Measured Impact</h3>
              <ul className="mx-bullet-list">
                {cs.impact.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} color="#0A6BD6" style={{ marginTop: 3, flexShrink: 0 }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

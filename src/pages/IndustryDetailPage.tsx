import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { openQuickInquiry } from '../store/slices/navigationSlice';
import { ArchitectureDiagramSvg, CardIllustrationSvg } from '../components/common/MatrixIllustrations';
import './DetailPages.css';

export const IndustryDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const dispatch = useAppDispatch();
  const { industries, solutions } = useAppSelector((s) => s.catalog);
  const industry = industries.find((i) => i.slug === slug) || industries[0];

  return (
    <div data-testid="industry-detail-page">
      <section className="mx-detail-hero">
        <div className="mx-container mx-detail-hero-grid">
          <div>
            <nav className="mx-breadcrumb">
              <Link to="/">Home</Link>
              <span>»</span>
              <span>Industries</span>
              <span>»</span>
              <span>{industry.title}</span>
            </nav>
            <h1>Digivision Technologies Solutions for {industry.title}</h1>
            <p className="mx-detail-sub">{industry.summary}</p>
            <button
              type="button"
              className="mx-btn-primary"
              onClick={() => dispatch(openQuickInquiry(`Industry Inquiry: ${industry.title}`))}
            >
              Request Industry Consultation
            </button>
          </div>
          <div className="mx-offering-visual">
            <CardIllustrationSvg variant="central" label={industry.title} />
          </div>
        </div>
      </section>

      <section className="mx-detail-section">
        <div className="mx-container">
          <h2>Key {industry.title} Security &amp; Operational Challenges</h2>
          <ul className="mx-bullet-list">
            {industry.challenges.map((ch) => (
              <li key={ch}>
                <CheckCircle2 size={18} color="#00a0ab" style={{ marginTop: 3, flexShrink: 0 }} />
                <span>{ch}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-detail-section alt">
        <div className="mx-container">
          <h2>Recommended Architecture</h2>
          <ArchitectureDiagramSvg
            title={`${industry.title} Integrated Deployment`}
            nodes={solutions[0].diagramNodes}
          />
          <div className="mx-features-grid" style={{ marginTop: 28 }}>
            {industry.recommendedSolutions.map((rec) => (
              <Link key={rec.path} to={rec.path} className="mx-feature-box">
                <h3>{rec.title}</h3>
                <p>Recommended Digivision Technologies deployment module for {industry.title}.</p>
                <span className="mx-read-more" style={{ marginTop: 10 }}>
                  Explore <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

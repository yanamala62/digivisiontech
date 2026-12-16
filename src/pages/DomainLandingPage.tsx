import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { DomainKey } from '../types/site';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { openQuickInquiry } from '../store/slices/navigationSlice';
import { ArchitectureDiagramSvg, CardIllustrationSvg } from '../components/common/MatrixIllustrations';
import './DetailPages.css';

const DOMAIN_META: Record<DomainKey, { title: string; subtitle: string }> = {
  'video-surveillance': {
    title: 'IP Video Surveillance Solutions & Products',
    subtitle: 'Cyber-Secure SATATYA IP Cameras, NVRs & Enterprise VMS',
  },
  'access-control': {
    title: 'Access Control Solutions & Products',
    subtitle: 'Biometric Face, Fingerprint, RFID & BLE Enterprise Access Control',
  },
  'time-attendance': {
    title: 'Time-Attendance Solutions & Products',
    subtitle: 'Automated Workforce Tracking, ESS, Mobile & Payroll Integration',
  },
  telecom: {
    title: 'Enterprise Telecom Solutions & Products',
    subtitle: 'ETERNITY IP-PBXs, Media Gateways, UC Servers & SPARSH Phones',
  },
};

export const DomainLandingPage: React.FC<{ domain: DomainKey }> = ({ domain }) => {
  const dispatch = useAppDispatch();
  const { solutions, products } = useAppSelector((s) => s.catalog);
  const meta = DOMAIN_META[domain];

  const domainSolutions = solutions.filter((s) => s.domain === domain);
  const domainProducts = products.filter((p) => p.domains.includes(domain));

  return (
    <div data-testid={`domain-page-${domain}`}>
      <section className="mx-detail-hero">
        <div className="mx-container mx-detail-hero-grid">
          <div>
            <nav className="mx-breadcrumb">
              <Link to="/">Home</Link>
              <span>»</span>
              <span>{meta.title}</span>
            </nav>
            <h1>{meta.title}</h1>
            <p className="mx-detail-sub">{meta.subtitle}</p>
            <button
              type="button"
              className="mx-btn-primary"
              onClick={() => dispatch(openQuickInquiry(`Domain Quote: ${meta.title}`))}
            >
              Request a Quote
            </button>
          </div>
          <div className="mx-offering-visual">
            <CardIllustrationSvg variant={domain} label={meta.title} />
          </div>
        </div>
      </section>

      <section className="mx-detail-section">
        <div className="mx-container">
          <h2>Solutions in {meta.title}</h2>
          <div className="mx-features-grid">
            {domainSolutions.map((sol) => (
              <Link key={sol.id} to={sol.path} className="mx-feature-box">
                <CardIllustrationSvg variant={sol.iconKey} label={sol.title} />
                <h3>{sol.title}</h3>
                <p>{sol.subtitle}</p>
                <span className="mx-read-more" style={{ marginTop: 10 }}>
                  View Solution <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {domainSolutions[0] && (
        <section className="mx-detail-section alt">
          <div className="mx-container">
            <h2>Domain Architecture Diagram</h2>
            <ArchitectureDiagramSvg
              title={`${meta.title} Reference Architecture`}
              nodes={domainSolutions[0].diagramNodes}
            />
          </div>
        </section>
      )}

      <section className="mx-detail-section">
        <div className="mx-container">
          <h2>Products</h2>
          <div className="mx-features-grid">
            {domainProducts.map((prod) => (
              <Link key={prod.id} to={prod.path} className="mx-feature-box">
                <CardIllustrationSvg variant={prod.slug} label={prod.shortTitle} />
                <h3>{prod.title}</h3>
                <p>{prod.subtitle}</p>
                <span className="mx-read-more" style={{ marginTop: 10 }}>
                  View Specifications <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

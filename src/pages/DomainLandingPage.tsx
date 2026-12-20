import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { DomainKey } from '../types/site';
import { useAppSelector } from '../store/hooks';
import { ArchitectureDiagramSvg, CardIllustrationSvg } from '../components/common/MatrixIllustrations';
import { NETWORKING_SCENARIOS, SOLUTION_MEDIA } from '../data/subpageMediaMap';
import {
  AnimatedCoverageBanner,
  CeilingApShowcase,
  DuoApShowcase,
  PaintableCoverShowcase,
  RevealOnScroll,
  Wifi7LineupSection,
} from '../components/networking/WifiShowcaseSections';
import './DetailPages.css';

const DOMAIN_META: Record<DomainKey, { title: string; subtitle: string }> = {
  'video-surveillance': {
    title: 'IP Video Surveillance Solutions & Products',
    subtitle: 'Cyber-Secure IP Cameras, NVRs & Enterprise VMS',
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
    subtitle: 'Hybrid IP-PBXs, Media Gateways, UC Servers & IP Phones',
  },
  'wifi-networking': {
    title: 'Wi-Fi & Networking Solutions & Products',
    subtitle: 'Cloud-Managed Wi-Fi 7/6 Access Points, Managed PoE Switches, VPN Gateways & SDN Controllers',
  },
};

export const DomainLandingPage: React.FC<{ domain: DomainKey }> = ({ domain }) => {
  const { solutions, products } = useAppSelector((s) => s.catalog);
  const meta = DOMAIN_META[domain];

  const domainSolutions = solutions.filter((s) => s.domain === domain);
  const domainProducts = products.filter((p) => p.domains.includes(domain));
  const domainLeadMedia = domainSolutions[0] ? SOLUTION_MEDIA[domainSolutions[0].slug] : undefined;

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
            <Link to="/contact-us/" className="mx-btn-primary">
              Contact Us
            </Link>
          </div>
          <div className="mx-offering-visual">
            <CardIllustrationSvg
              variant={domain}
              imageSrc={domainLeadMedia?.hero}
              label={meta.title}
            />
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

      {domain === 'wifi-networking' && (
        <>
          <section className="mx-detail-section alt" data-testid="wifi-ap-showcase">
            <div className="mx-container">
              <CeilingApShowcase />
              <DuoApShowcase />
            </div>
          </section>

          <section className="mx-detail-section" data-testid="wifi7-lineup-wrap">
            <div className="mx-container">
              <Wifi7LineupSection />
            </div>
          </section>

          <section className="mx-detail-section alt" data-testid="wifi-paintable-showcase">
            <div className="mx-container">
              <PaintableCoverShowcase />
            </div>
          </section>

          <section className="mx-detail-section" data-testid="wifi-coverage-showcase">
            <div className="mx-container">
              <RevealOnScroll className="mx-scenarios-header">
                <h2>Omnidirectional Outdoor &amp; Multi-Band Coverage</h2>
                <p>
                  Eliminate wireless dead zones across pools, courtyards, business parks, campuses,
                  and warehouses with cloud-managed indoor/outdoor access points and PtP/PtMP bridges.
                </p>
              </RevealOnScroll>
              <AnimatedCoverageBanner />

              <RevealOnScroll className="mx-scenarios-header" >
                <div style={{ marginTop: 48 }}>
                  <h2>Perfect for Outbuilding &amp; Enterprise Wi-Fi Coverage</h2>
                </div>
              </RevealOnScroll>
              <div className="mx-scenarios-grid">
                {NETWORKING_SCENARIOS.map((sc, idx) => (
                  <RevealOnScroll key={sc.label} delayMs={idx * 70}>
                    <figure className="mx-scenario-card">
                      <div className="mx-scenario-img-wrap">
                        <img src={sc.image} alt={sc.label} className="mx-scenario-img" />
                      </div>
                      <figcaption className="mx-scenario-caption">{sc.label}</figcaption>
                    </figure>
                  </RevealOnScroll>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {domain !== 'wifi-networking' && domainSolutions[0] && (
        <section className="mx-detail-section alt">
          <div className="mx-container">
            <h2>Domain Architecture Diagram</h2>
            <ArchitectureDiagramSvg
              title={`${meta.title} Reference Architecture`}
              nodes={domainSolutions[0].diagramNodes}
              imageSrc={domainLeadMedia?.overviewDiagram || domainLeadMedia?.diagrams[0]}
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

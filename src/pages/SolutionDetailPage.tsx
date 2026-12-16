import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { openQuickInquiry } from '../store/slices/navigationSlice';
import { ArchitectureDiagramSvg, CardIllustrationSvg, ClientLogoBadge } from '../components/common/MatrixIllustrations';
import { DETAIL_DIAGRAMS } from '../utils/illustrationUri';
import './DetailPages.css';

export const SolutionDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const dispatch = useAppDispatch();
  const { solutions, clientLogos } = useAppSelector((s) => s.catalog);

  const solution = solutions.find((s) => s.slug === slug) || solutions[0];
  const resIcons = [
    DETAIL_DIAGRAMS.resources.presentation,
    DETAIL_DIAGRAMS.resources.brochure,
    DETAIL_DIAGRAMS.resources.caseStudy,
  ];

  return (
    <div data-testid="solution-detail-page">
      <section className="mx-detail-hero">
        <div className="mx-container mx-detail-hero-grid">
          <div>
            <nav className="mx-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span>»</span>
              <span>Solution</span>
              <span>»</span>
              <span>{solution.title}</span>
            </nav>
            <h1>{solution.title}</h1>
            <p className="mx-detail-sub">{solution.subtitle}</p>
            <button
              type="button"
              className="mx-btn-primary"
              onClick={() => dispatch(openQuickInquiry(`Quote Request: ${solution.title}`))}
              data-testid="detail-request-quote"
            >
              Request a Quote
            </button>
          </div>
          <div className="mx-offering-visual">
            <CardIllustrationSvg variant={solution.slug} label={solution.title} />
          </div>
        </div>
      </section>

      <nav className="mx-anchor-bar" aria-label="Page sections">
        <div className="mx-container">
          <ul className="mx-anchor-list">
            <li><a href="#Overview">Overview</a></li>
            <li><a href="#WhatDigivisionOffers">What Digivision Technologies Offers</a></li>
            <li><a href="#Features">Features</a></li>
            <li><a href="#ProcessDiagram">Process Diagram</a></li>
            <li><a href="#Customers">Customers</a></li>
            <li><a href="#Resources">Resources</a></li>
          </ul>
        </div>
      </nav>

      <section id="Overview" className="mx-detail-section">
        <div className="mx-container">
          <h2>Overview</h2>
          {solution.overview.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>

      <section id="WhatDigivisionOffers" className="mx-detail-section alt">
        <div className="mx-container">
          <h2>What Digivision Technologies Offers</h2>
          <ArchitectureDiagramSvg
            title={`${solution.title} Overview`}
            nodes={solution.diagramNodes}
            diagramKind="overview"
          />

          {solution.offerings.map((off, idx) => (
            <div key={off.title} className={`mx-offering-row ${idx % 2 === 1 ? 'reverse' : ''}`}>
              <div>
                <h3>{off.title}</h3>
                {off.paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <div className="mx-offering-visual">
                <CardIllustrationSvg variant={off.visualKey} label={off.title} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="Features" className="mx-detail-section">
        <div className="mx-container">
          <h2>Features</h2>
          <div className="mx-features-grid">
            {solution.features.map((feat, idx) => (
              <div key={feat.title} className="mx-feature-box">
                <img
                  src={DETAIL_DIAGRAMS.solutionFeatures[idx % DETAIL_DIAGRAMS.solutionFeatures.length]}
                  alt={feat.title}
                  width={46}
                  height={46}
                />
                <h3>{feat.title}</h3>
                <p>{feat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="ProcessDiagram" className="mx-detail-section alt">
        <div className="mx-container">
          <h2>Process Diagram</h2>
          <ArchitectureDiagramSvg
            title={`${solution.title} End-to-End Flow`}
            nodes={solution.diagramNodes}
            diagramKind="process"
          />
        </div>
      </section>

      <section id="Customers" className="mx-detail-section">
        <div className="mx-container">
          <h2>Customers</h2>
          <div className="mx-logos-row">
            {clientLogos.slice(0, 6).map((c) => (
              <ClientLogoBadge key={c} name={c} />
            ))}
          </div>
        </div>
      </section>

      <section id="Resources" className="mx-detail-section alt">
        <div className="mx-container">
          <h2>Resources</h2>
          <div className="mx-resources-grid">
            {['Solution Presentation', 'Technical Brochure', 'Deployment Case Studies'].map((res, idx) => (
              <div key={res} className="mx-resource-card">
                <img src={resIcons[idx]} alt={res} width={44} height={44} />
                <h3>{res}</h3>
                <p>Download detailed specifications, architecture topology, and ROI overview for {solution.title}.</p>
                {res === 'Technical Brochure' ? (
                  <a
                    href="/Digivision_Technologies_Catalog.pdf"
                    download="Digivision_Technologies_Catalog.pdf"
                    className="mx-btn-outline"
                  >
                    <CheckCircle2 size={15} />
                    <span>Download Catalogue</span>
                    <ArrowRight size={15} />
                  </a>
                ) : (
                  <button
                    type="button"
                    className="mx-btn-outline"
                    onClick={() => dispatch(openQuickInquiry(`Download ${res}: ${solution.title}`))}
                  >
                    <CheckCircle2 size={15} />
                    <span>Request Document</span>
                    <ArrowRight size={15} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ChevronDown, ChevronRight } from 'lucide-react';
import { useAppSelector } from '../store/hooks';
import { CardIllustrationSvg, ProductInterfaceDiagramSvg } from '../components/common/MatrixIllustrations';
import { DETAIL_DIAGRAMS } from '../utils/illustrationUri';
import { PRODUCT_MEDIA } from '../data/subpageMediaMap';
import {
  AnimatedCoverageBanner,
  CeilingApShowcase,
  NetworkingArchitectureShowcase,
  PaintableCoverShowcase,
  RevealOnScroll,
} from '../components/networking/WifiShowcaseSections';
import './DetailPages.css';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const products = useAppSelector((s) => s.catalog.products);
  const product = products.find((p) => p.slug === slug) || products[0];
  const media = PRODUCT_MEDIA[product.slug];

  const [diagramMode, setDiagramMode] = useState<'hardware' | 'topology'>('hardware');
  const [openSpecGroup, setOpenSpecGroup] = useState<string>(product.specs[0]?.group || '');

  const resIcons = [
    DETAIL_DIAGRAMS.resources.brochure,
    DETAIL_DIAGRAMS.resources.presentation,
    DETAIL_DIAGRAMS.resources.caseStudy,
  ];

  return (
    <div data-testid="product-detail-page">
      <section className="mx-detail-hero">
        <div className="mx-container mx-detail-hero-grid">
          <div>
            <nav className="mx-breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <span>»</span>
              <span>Products</span>
              <span>»</span>
              <span>{product.shortTitle}</span>
            </nav>
            <h1>{product.title}</h1>
            <p className="mx-detail-sub">{product.subtitle}</p>
            <Link to="/contact-us/" className="mx-btn-primary" data-testid="detail-request-quote">
              Contact Us
            </Link>
          </div>
          <div className="mx-offering-visual">
            <CardIllustrationSvg
              variant={product.slug}
              imageSrc={media?.hero}
              label={product.shortTitle}
            />
          </div>
        </div>
      </section>

      <nav className="mx-anchor-bar" aria-label="Product sections">
        <div className="mx-container">
          <ul className="mx-anchor-list">
            <li><a href="#Overview">Overview</a></li>
            <li><a href="#USPs">USPs</a></li>
            <li><a href="#Features">Features</a></li>
            <li><a href="#Applications">Applications</a></li>
            {product.category !== 'wifi-networking' && (
              <li><a href="#Diagram">Diagram</a></li>
            )}
            <li><a href="#Specifications">Specifications</a></li>
            <li><a href="#Resources">Resources</a></li>
          </ul>
        </div>
      </nav>

      <section id="Overview" className="mx-detail-section">
        <div className="mx-container">
          <h2>Overview</h2>
          <p>{product.overview}</p>
        </div>
      </section>

      {media && (media.architectureVariant || media.scenarioSheetImage || (media.scenarios && media.scenarios.length > 0)) && (
        <section id="DeploymentScenarios" className="mx-detail-section" data-testid="deployment-scenarios">
          <div className="mx-container">
            {product.slug === 'wifi7-ceiling-mount-access-points' && (
              <div style={{ marginBottom: 42 }}>
                <CeilingApShowcase compact />
              </div>
            )}
            {product.slug === 'in-wall-plate-wifi-access-points' && (
              <div style={{ marginBottom: 42 }}>
                <PaintableCoverShowcase />
              </div>
            )}
            {product.slug === 'outdoor-wifi-and-wireless-bridges' && (
              <div style={{ marginBottom: 42 }}>
                <AnimatedCoverageBanner />
              </div>
            )}

            {media.architectureVariant ? (
              <NetworkingArchitectureShowcase variant={media.architectureVariant} />
            ) : media.scenarioSheetImage ? (
              <>
                <RevealOnScroll className="mx-scenarios-header">
                  <h2>{media.scenarioHeading || 'Ideal Deployment Environments'}</h2>
                  {media.scenarioSubtitle && <p>{media.scenarioSubtitle}</p>}
                </RevealOnScroll>
                <RevealOnScroll className="wf-scenario-sheet-wrap">
                  <img
                    src={media.scenarioSheetImage}
                    alt={media.scenarioHeading || 'Ideal Deployment Environments'}
                    className="wf-scenario-sheet-img"
                  />
                </RevealOnScroll>
              </>
            ) : (
              <>
                <RevealOnScroll className="mx-scenarios-header">
                  <h2>{media.scenarioHeading || 'Ideal Deployment Environments'}</h2>
                  {media.scenarioSubtitle && <p>{media.scenarioSubtitle}</p>}
                </RevealOnScroll>
                <div className="mx-scenarios-grid">
                  {media.scenarios!.map((sc, idx) => (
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
              </>
            )}
          </div>
        </section>
      )}

      <section id="USPs" className="mx-detail-section alt">
        <div className="mx-container">
          <h2>USPs</h2>
          {product.usps.map((usp, idx) => (
            <div key={usp.title} className={`mx-offering-row ${idx % 2 === 1 ? 'reverse' : ''}`}>
              <div>
                <h3>{usp.title}</h3>
                <ul className="mx-bullet-list">
                  {usp.bullets.map((b) => (
                    <li key={b}>
                      <ChevronRight size={17} color="#0A6BD6" style={{ marginTop: 4, flexShrink: 0 }} />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mx-offering-visual">
                <CardIllustrationSvg
                  variant={usp.visualKey}
                  imageSrc={media?.usps[idx]}
                  label={usp.title}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="Features" className="mx-detail-section">
        <div className="mx-container">
          <h2>Features</h2>
          <div className="mx-features-grid">
            {product.features.map((feat, idx) => (
              <div key={feat.title} className="mx-feature-box">
                <img
                  src={
                    media?.features[idx] ||
                    DETAIL_DIAGRAMS.productFeatures[idx % DETAIL_DIAGRAMS.productFeatures.length]
                  }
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

      <section id="Applications" className="mx-detail-section alt">
        <div className="mx-container">
          <h2>Applications</h2>
          <div className="mx-features-grid">
            {product.applications.map((app) => (
              <Link key={app.title} to={app.path} className="mx-feature-box">
                <h3>{app.title}</h3>
                <p>Explore how {product.shortTitle} powers {app.title} deployments.</p>
                <span className="mx-read-more" style={{ marginTop: 10 }}>
                  Explore Solution <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {product.category !== 'wifi-networking' && (
        <section id="Diagram" className="mx-detail-section">
          <div className="mx-container">
            <h2>Interface Diagram</h2>
            {(!media || media.diagrams.length >= 2 || media.diagrams.length === 0) && (
              <div className="mx-tabs-bar" style={{ justifyContent: 'flex-start' }}>
                <button
                  type="button"
                  className={`mx-tab-btn ${diagramMode === 'hardware' ? 'is-active' : ''}`}
                  onClick={() => setDiagramMode('hardware')}
                  data-testid="diagram-tab-hardware"
                >
                  {product.slug === 'cosec-argo-face-door-controllers'
                    ? 'Interface Diagram (Model 300)'
                    : 'Architecture Diagram 1'}
                </button>
                <button
                  type="button"
                  className={`mx-tab-btn ${diagramMode === 'topology' ? 'is-active' : ''}`}
                  onClick={() => setDiagramMode('topology')}
                  data-testid="diagram-tab-topology"
                >
                  {product.slug === 'cosec-argo-face-door-controllers'
                    ? 'Interface Diagram (Model 210)'
                    : 'Architecture Diagram 2'}
                </button>
              </div>
            )}
            <ProductInterfaceDiagramSvg
              productTitle={product.shortTitle}
              variant={product.diagramVariant}
              mode={diagramMode}
              imageSrc={
                media?.diagrams.length
                  ? diagramMode === 'hardware'
                    ? media.diagrams[0]
                    : media.diagrams[1] || media.diagrams[0]
                  : undefined
              }
              badgeLabel={
                product.slug === 'cosec-argo-face-door-controllers'
                  ? undefined
                  : 'ARCHITECTURE / INTERFACE DIAGRAM'
              }
            />
          </div>
        </section>
      )}

      <section id="Specifications" className="mx-detail-section alt">
        <div className="mx-container">
          <h2>Technical Specifications</h2>
          {product.specs.map((grp) => {
            const open = openSpecGroup === grp.group;
            return (
              <div key={grp.group} className="mx-spec-group">
                <button
                  type="button"
                  className="mx-spec-group-header"
                  onClick={() => setOpenSpecGroup(open ? '' : grp.group)}
                >
                  <span>{grp.group}</span>
                  <ChevronDown size={18} />
                </button>
                {open && (
                  <table className="mx-spec-table">
                    <tbody>
                      {grp.rows.map((r) => (
                        <tr key={r.label}>
                          <td>{r.label}</td>
                          <td>{r.value}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            );
          })}

          <div className="mx-compliance-strip">
            {DETAIL_DIAGRAMS.compliance.map((c) => (
              <img key={c.alt} src={c.src} alt={c.alt} className="mx-compliance-img" />
            ))}
          </div>
        </div>
      </section>

      <section id="Resources" className="mx-detail-section">
        <div className="mx-container">
          <h2>Resources</h2>
          <div className="mx-resources-grid">
            {['Product Datasheet', 'Installation Manual', 'Product Brochure'].map((doc, idx) => (
              <div key={doc} className="mx-resource-card">
                <img src={resIcons[idx]} alt={doc} width={44} height={44} />
                <h3>{doc}</h3>
                <p>Technical documentation for {product.shortTitle}.</p>
                {doc === 'Product Brochure' ? (
                  <a
                    href="/Digivision_Technologies_Catalog.pdf"
                    download="Digivision_Technologies_Catalog.pdf"
                    className="mx-btn-outline"
                  >
                    Download Catalogue
                  </a>
                ) : (
                  <Link to="/contact-us/" className="mx-btn-outline">
                    Contact Us
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

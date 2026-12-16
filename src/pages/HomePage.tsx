import React, { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight, Download } from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  nextHeroSlide,
  prevHeroSlide,
  setActiveProductTab,
  setActiveSolutionTab,
  setHeroSlide,
  setTestimonialIndex,
  shiftCaseStudies,
  shiftClientLogos,
  shiftProductCarousel,
  shiftSolutionCarousel,
  shiftTestimonials,
} from '../store/slices/homeSlice';
import { SOLUTION_TABS } from '../data/solutionsData';
import { PRODUCT_TABS } from '../data/productsData';
import { CardIllustrationSvg, ClientLogoBadge } from '../components/common/MatrixIllustrations';
import {
  INDUSTRY_ICON_IMAGES,
  MEDIA_CARD_IMAGES,
  ORIGINAL_BRAND,
  STATS_ICON_IMAGES,
  getCaseStudyImage,
  getHeroSlideImage,
} from '../utils/illustrationUri';
import './HomePage.css';

function windowSlice<T>(items: T[], offset: number, count: number): T[] {
  if (items.length <= count) return items;
  const out: T[] = [];
  for (let i = 0; i < count; i += 1) {
    out.push(items[(offset + i) % items.length]);
  }
  return out;
}

function renderHeroHighlighted(text: string): React.ReactNode {
  const parts = text.split(/(Security|Telecom|Surveillance|Access)/gi);
  return parts.map((part, i) =>
    /^(Security|Telecom|Surveillance|Access)$/i.test(part) ? (
      <span key={i} className="mx-hero-cyan">
        {part}
      </span>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    ),
  );
}

export const HomePage: React.FC = () => {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const {
    heroSlides,
    solutions,
    products,
    industries,
    caseStudies,
    testimonials,
    clientLogos,
    stats,
    mediaHighlights,
  } = useAppSelector((s) => s.catalog);
  const {
    heroSlideIndex,
    activeSolutionTab,
    solutionCarouselOffset,
    activeProductTab,
    productCarouselOffset,
    caseStudyOffset,
    testimonialIndex,
    clientLogoOffset,
  } = useAppSelector((s) => s.home);

  useEffect(() => {
    if (location.hash === '#AccessControTimeAttendance_Product') {
      dispatch(setActiveProductTab('access-control-time-attendance'));
      const el = document.getElementById('AccessControTimeAttendance_Product');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [location.hash, dispatch]);

  const currentHero = heroSlides[heroSlideIndex] || heroSlides[0];
  const filteredSolutions = solutions.filter((s) => s.domain === activeSolutionTab);
  const visibleSolutions = windowSlice(filteredSolutions, solutionCarouselOffset, 4);

  const filteredProducts = products.filter((p) => p.category === activeProductTab);
  const visibleProducts = windowSlice(filteredProducts, productCarouselOffset, 4);

  const visibleCaseStudies = windowSlice(caseStudies, caseStudyOffset, 3);
  const visibleLogos = windowSlice(clientLogos, clientLogoOffset, 6);
  const activeTestimonial = testimonials[testimonialIndex] || testimonials[0];

  const pausedRef = useRef({
    hero: false,
    solutions: false,
    products: false,
    cases: false,
    testimonials: false,
    logos: false,
  });

  useEffect(() => {
    const heroTimer = window.setInterval(() => {
      if (!pausedRef.current.hero && heroSlides.length > 1) {
        dispatch(nextHeroSlide(heroSlides.length));
      }
    }, 5000);

    const solTimer = window.setInterval(() => {
      if (!pausedRef.current.solutions && filteredSolutions.length > 4) {
        dispatch(shiftSolutionCarousel({ delta: 1, total: filteredSolutions.length }));
      }
    }, 4500);

    const prodTimer = window.setInterval(() => {
      if (!pausedRef.current.products && filteredProducts.length > 4) {
        dispatch(shiftProductCarousel({ delta: 1, total: filteredProducts.length }));
      }
    }, 5000);

    const caseTimer = window.setInterval(() => {
      if (!pausedRef.current.cases && caseStudies.length > 3) {
        dispatch(shiftCaseStudies({ delta: 1, total: caseStudies.length }));
      }
    }, 5500);

    const testTimer = window.setInterval(() => {
      if (!pausedRef.current.testimonials && testimonials.length > 1) {
        dispatch(shiftTestimonials({ delta: 1, total: testimonials.length }));
      }
    }, 6000);

    const logoTimer = window.setInterval(() => {
      if (!pausedRef.current.logos && clientLogos.length > 6) {
        dispatch(shiftClientLogos({ delta: 1, total: clientLogos.length }));
      }
    }, 4000);

    return () => {
      window.clearInterval(heroTimer);
      window.clearInterval(solTimer);
      window.clearInterval(prodTimer);
      window.clearInterval(caseTimer);
      window.clearInterval(testTimer);
      window.clearInterval(logoTimer);
    };
  }, [
    dispatch,
    heroSlides.length,
    filteredSolutions.length,
    filteredProducts.length,
    caseStudies.length,
    testimonials.length,
    clientLogos.length,
  ]);
  const activeProductDomainPath =
    activeProductTab === 'video-surveillance'
      ? '/video-surveillance/'
      : activeProductTab === 'telecom'
        ? '/telecom/'
        : '/access-control/';

  return (
    <div className="mx-home">
      {/* 1. Hero Banner Carousel */}
      <section
        className="mx-hero-banner-wrap"
        data-testid="hero-section"
        onMouseEnter={() => { pausedRef.current.hero = true; }}
        onMouseLeave={() => { pausedRef.current.hero = false; }}
      >
        <div className="mx-container mx-hero-grid">
          <div className="mx-hero-copy">
            <span className="mx-hero-badge">{currentHero.badge}</span>
            <h2 className="mx-hero-headline">
              {renderHeroHighlighted(currentHero.title)}{' '}
              {renderHeroHighlighted(currentHero.highlight)}
            </h2>
            <p className="mx-hero-sub">{currentHero.subtitle}</p>
            <div className="mx-hero-actions">
              <Link to={currentHero.ctaPath} className="mx-btn-primary">
                <span>{currentHero.ctaLabel}</span>
                <ArrowRight size={16} />
              </Link>
              <Link to="/contact-us/" className="mx-btn-hero-secondary">
                <span>Contact Us</span>
              </Link>
            </div>
          </div>

          <Link
            to={currentHero.ctaPath}
            className="mx-hero-banner-link"
            aria-label={`${currentHero.title} ${currentHero.highlight}`}
          >
            <img
              src={getHeroSlideImage(currentHero.id)}
              alt={`${currentHero.title} ${currentHero.highlight}`}
              className="mx-hero-banner-img"
            />
          </Link>
        </div>

        <button
          type="button"
          className="mx-hero-arrow left"
          aria-label="Previous hero slide"
          onClick={() => dispatch(prevHeroSlide(heroSlides.length))}
        >
          <ChevronLeft size={22} />
        </button>
        <button
          type="button"
          className="mx-hero-arrow right"
          aria-label="Next hero slide"
          onClick={() => dispatch(nextHeroSlide(heroSlides.length))}
        >
          <ChevronRight size={22} />
        </button>

        <div className="mx-hero-dots">
          {heroSlides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Go to slide ${idx + 1}`}
              className={`mx-dot ${idx === heroSlideIndex ? 'is-active' : ''}`}
              onClick={() => dispatch(setHeroSlide(idx))}
            />
          ))}
        </div>
      </section>

      {/* 2. Solutions Section */}
      <section className="mx-section" data-testid="solutions-section">
        <div className="mx-container">
          <h1 className="mx-main-h1">
            <span>Driving Transformation with</span> Innovative Solutions
          </h1>
          <p className="mx-lead-copy">
            Supercharge Your Business’s Operational Efficiency. From Ensuring Proactive Security to Enabling Seamless Collaboration and Boosting Productivity, our Innovative Offerings Drive Transformative Results.
          </p>

          <div className="mx-tabs-bar" role="tablist" aria-label="Solutions domains">
            {SOLUTION_TABS.map((tab) => {
              const selected = activeSolutionTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`mx-tab-btn ${selected ? 'is-active' : ''}`}
                  onClick={() => dispatch(setActiveSolutionTab(tab.key))}
                  data-testid={`solution-tab-${tab.key}`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            className="mx-carousel-wrap"
            onMouseEnter={() => { pausedRef.current.solutions = true; }}
            onMouseLeave={() => { pausedRef.current.solutions = false; }}
          >
            <button
              type="button"
              className="mx-carousel-nav prev"
              aria-label="previous solution slide"
              onClick={() =>
                dispatch(shiftSolutionCarousel({ delta: -1, total: filteredSolutions.length }))
              }
            >
              <ChevronLeft size={20} />
            </button>

            <div className="mx-cards-grid-4" role="tabpanel">
              {visibleSolutions.map((sol) => (
                <Link key={sol.id} to={sol.path} className="mx-feature-card" data-testid={`solution-card-${sol.slug}`}>
                  <div className="mx-card-thumb">
                    <CardIllustrationSvg variant={sol.slug} label={sol.title} />
                  </div>
                  <div className="mx-card-body">
                    <h3>{sol.title}</h3>
                    <span className="mx-card-arrow">
                      <ArrowRight size={16} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            <button
              type="button"
              className="mx-carousel-nav next"
              aria-label="next solution slide"
              onClick={() =>
                dispatch(shiftSolutionCarousel({ delta: 1, total: filteredSolutions.length }))
              }
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* 3. Our Products Section */}
      <section
        id="AccessControTimeAttendance_Product"
        className="mx-section mx-bg-light"
        data-testid="products-section"
      >
        <div className="mx-container">
          <h2 className="mx-section-heading">Our Products</h2>

          <div className="mx-tabs-bar" role="tablist" aria-label="Product categories">
            {PRODUCT_TABS.map((tab) => {
              const selected = activeProductTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  className={`mx-tab-btn ${selected ? 'is-active' : ''}`}
                  onClick={() => dispatch(setActiveProductTab(tab.key))}
                  data-testid={`product-tab-${tab.key}`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            className="mx-carousel-wrap"
            onMouseEnter={() => { pausedRef.current.products = true; }}
            onMouseLeave={() => { pausedRef.current.products = false; }}
          >
            <button
              type="button"
              className="mx-carousel-nav prev"
              aria-label="previous product slide"
              onClick={() =>
                dispatch(shiftProductCarousel({ delta: -1, total: filteredProducts.length }))
              }
            >
              <ChevronLeft size={20} />
            </button>

            <div className="mx-cards-grid-4" role="tabpanel">
              {visibleProducts.map((prod) => (
                <Link key={prod.id} to={prod.path} className="mx-product-card" data-testid={`product-card-${prod.slug}`}>
                  <div className="mx-card-thumb">
                    <CardIllustrationSvg variant={prod.slug} label={prod.shortTitle} />
                  </div>
                  <div className="mx-product-card-footer">
                    <h3>{prod.title}</h3>
                  </div>
                </Link>
              ))}
            </div>

            <button
              type="button"
              className="mx-carousel-nav next"
              aria-label="next product slide"
              onClick={() =>
                dispatch(shiftProductCarousel({ delta: 1, total: filteredProducts.length }))
              }
            >
              <ChevronRight size={20} />
            </button>
          </div>

          <div className="mx-center-cta">
            <Link
              to={activeProductDomainPath}
              className="mx-btn-blue"
              data-testid="view-all-products-btn"
            >
              <span>View All Products</span>
              <ArrowRight size={16} />
            </Link>
            <a
              href="/Digivision_Technologies_Catalog.pdf"
              download="Digivision_Technologies_Catalog.pdf"
              className="mx-btn-primary"
              data-testid="download-catalogue-btn"
            >
              <Download size={16} />
              <span>Download Catalogue</span>
            </a>
          </div>
        </div>
      </section>

      {/* 4. Industries Grid */}
      <section className="mx-section" data-testid="industries-section">
        <div className="mx-container">
          <h2 className="mx-section-heading">Industries</h2>
          <div className="mx-industries-grid">
            {industries.map((ind) => (
              <Link
                key={ind.id}
                to={ind.path}
                className="mx-industry-tile"
                data-testid={`industry-card-${ind.slug}`}
              >
                <div className="mx-industry-icon">
                  <img
                    src={INDUSTRY_ICON_IMAGES[ind.slug] || INDUSTRY_ICON_IMAGES.government}
                    alt={`${ind.title} icon`}
                    width={40}
                    height={40}
                    className="mx-industry-svg"
                  />
                </div>
                <h5>{ind.title}</h5>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Case Studies */}
      <section className="mx-section mx-bg-light" data-testid="case-studies-section">
        <div className="mx-container">
          <h2 className="mx-section-heading">Case Studies</h2>
          <div
            className="mx-carousel-wrap"
            onMouseEnter={() => { pausedRef.current.cases = true; }}
            onMouseLeave={() => { pausedRef.current.cases = false; }}
          >
            <button
              type="button"
              className="mx-carousel-nav prev"
              aria-label="Previous case study"
              onClick={() =>
                dispatch(shiftCaseStudies({ delta: -1, total: caseStudies.length }))
              }
            >
              <ChevronLeft size={20} />
            </button>

            <div className="mx-cards-grid-3">
              {visibleCaseStudies.map((cs) => (
                <Link key={cs.id} to={cs.path} className="mx-case-card" data-testid={`case-study-card-${cs.slug}`}>
                  <div className="mx-case-photo-wrap">
                    <img
                      src={getCaseStudyImage(cs.slug)}
                      alt={cs.title}
                      width={400}
                      height={190}
                      className="mx-case-img"
                    />
                  </div>
                  <div className="mx-case-body">
                    <h3>{cs.title}</h3>
                    <span className="mx-read-more">
                      Read Case Study <ArrowRight size={14} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            <button
              type="button"
              className="mx-carousel-nav next"
              aria-label="Next case study"
              onClick={() =>
                dispatch(shiftCaseStudies({ delta: 1, total: caseStudies.length }))
              }
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </section>

      {/* 6. Testimonials + Client Logos */}
      <section className="mx-section" data-testid="testimonials-section">
        <div className="mx-container">
          <div
            className="mx-testimonial-box"
            onMouseEnter={() => { pausedRef.current.testimonials = true; }}
            onMouseLeave={() => { pausedRef.current.testimonials = false; }}
          >
            <img src={ORIGINAL_BRAND.quoteIcon} alt="Quote" width={36} height={36} className="mx-quote-img" />
            <div className="mx-testimonial-controls">
              <button
                type="button"
                className="mx-carousel-nav prev"
                aria-label="Previous testimonial"
                onClick={() =>
                  dispatch(shiftTestimonials({ delta: -1, total: testimonials.length }))
                }
              >
                <ChevronLeft size={18} />
              </button>
              <p className="mx-testimonial-quote">{activeTestimonial.quote}</p>
              <button
                type="button"
                className="mx-carousel-nav next"
                aria-label="Next testimonial"
                onClick={() =>
                  dispatch(shiftTestimonials({ delta: 1, total: testimonials.length }))
                }
              >
                <ChevronRight size={18} />
              </button>
            </div>
            <div className="mx-testimonial-author">
              <strong>{activeTestimonial.author}</strong>
              <span>{activeTestimonial.role}</span>
            </div>
            <div className="mx-testimonial-dots">
              {testimonials.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  aria-label={`Testimonial ${idx + 1}`}
                  className={`mx-dot dark ${idx === testimonialIndex ? 'is-active' : ''}`}
                  onClick={() => dispatch(setTestimonialIndex(idx))}
                />
              ))}
            </div>
          </div>

          <div
            className="mx-logos-strip"
            onMouseEnter={() => { pausedRef.current.logos = true; }}
            onMouseLeave={() => { pausedRef.current.logos = false; }}
          >
            <button
              type="button"
              className="mx-carousel-nav prev"
              aria-label="Previous client logos"
              onClick={() => dispatch(shiftClientLogos({ delta: -1, total: clientLogos.length }))}
            >
              <ChevronLeft size={18} />
            </button>
            <div className="mx-logos-row">
              {visibleLogos.map((logo) => (
                <ClientLogoBadge key={logo} name={logo} />
              ))}
            </div>
            <button
              type="button"
              className="mx-carousel-nav next"
              aria-label="Next client logos"
              onClick={() => dispatch(shiftClientLogos({ delta: 1, total: clientLogos.length }))}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* 7. 30+ Years Experience + Stats */}
      <section className="mx-section mx-bg-light" data-testid="experience-section">
        <div className="mx-container">
          <div className="mx-experience-grid">
            <div>
              <h2 className="mx-exp-heading">
                Over 30+ Years of Experience in Delivering Reliable Security and Telecom Solutions
              </h2>
              <p>
                Established in 1991, Digivision Technologies is a leader in Security and Telecom solutions for modern organizations. From advanced IP cameras to robust office phone systems and innovative biometric attendance solutions, Digivision Technologies offers a comprehensive range of solutions for IP Video Surveillance, Access Control, Time-Attendance, and Telecom applications.
              </p>
              <p>
                With an extensive global clientele of over 1 million+ satisfied customers, Digivision Technologies has established an unwavering reputation for delivering exceptional solutions.
              </p>
              <Link to="/about-us/about-digivision/" className="mx-btn-primary">
                <span>Know More</span>
                <ArrowRight size={16} />
              </Link>
            </div>

            <Link to="/about-us/make-in-india/" className="mx-video-preview-card">
              <img
                src={ORIGINAL_BRAND.manufacturingCenter}
                alt="Digivision Technologies Manufacturing Center"
                width={460}
                height={270}
                className="mx-video-img"
              />
              <img
                src={ORIGINAL_BRAND.playIcon}
                alt="Play video"
                width={64}
                height={64}
                className="mx-play-badge-img"
              />
            </Link>
          </div>

          <div className="mx-stats-grid">
            {stats.map((st) => (
              <div key={st.id} className="mx-stat-card">
                <div className="mx-stat-icon">
                  <img
                    src={STATS_ICON_IMAGES[st.icon]}
                    alt={st.label}
                    width={46}
                    height={46}
                    className="mx-stat-svg"
                  />
                </div>
                <div className="mx-stat-val">{st.value}</div>
                <div className="mx-stat-lbl">{st.label}</div>
              </div>
            ))}
          </div>

          {/* 8. Media Highlights */}
          <div className="mx-media-grid">
            {mediaHighlights.map((m) => (
              <Link key={m.id} to={m.path} className="mx-media-card" data-testid={`media-card-${m.id}`}>
                <div className="mx-media-photo-wrap">
                  <img
                    src={MEDIA_CARD_IMAGES[m.id]}
                    alt={m.title}
                    width={240}
                    height={145}
                    className="mx-media-img"
                  />
                </div>
                <div className="mx-media-text">
                  <h3>{m.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

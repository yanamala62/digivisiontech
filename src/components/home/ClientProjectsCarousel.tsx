import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Factory,
  Headphones,
  Layers,
  MapPin,
  Pause,
  Play,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { ClientProjectItem } from '../../types/site';
import './ClientProjectsCarousel.css';

interface ClientProjectsCarouselProps {
  projects: ClientProjectItem[];
}

function renderIndustryIcon(iconKey: ClientProjectItem['iconKey']) {
  switch (iconKey) {
    case 'smart-home':
      return <Cpu size={22} />;
    case 'industrial':
      return <Factory size={22} />;
    case 'civil':
      return <Building2 size={22} />;
    case 'manufacturing':
      return <Layers size={22} />;
    case 'corporate':
    default:
      return <Server size={22} />;
  }
}

export const ClientProjectsCarousel: React.FC<ClientProjectsCarouselProps> = ({ projects }) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const offsetRef = useRef(0);
  const isHoveredRef = useRef(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);

  const getStepWidth = useCallback(() => {
    const firstCard = trackRef.current?.firstElementChild as HTMLElement | null;
    if (!firstCard) return 376;
    return firstCard.getBoundingClientRect().width + 20;
  }, []);

  const applyTransform = useCallback((nextOffset: number) => {
    const track = trackRef.current;
    if (!track) return;
    const halfWidth = track.scrollWidth / 2;
    if (halfWidth <= 0) return;

    const normalized = ((nextOffset % halfWidth) + halfWidth) % halfWidth;
    offsetRef.current = normalized;
    track.style.transform = `translate3d(-${normalized.toFixed(2)}px, 0, 0)`;

    const cardCount = projects.length;
    if (cardCount > 0) {
      const step = getStepWidth();
      const approxIdx = Math.floor((normalized + step * 0.35) / step) % cardCount;
      setActiveIndex((prev) => (prev === approxIdx ? prev : approxIdx));
    }
  }, [getStepWidth, projects.length]);

  useEffect(() => {
    if (!isAutoPlaying || projects.length === 0) return undefined;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return undefined;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(now - lastTime, 64);
      lastTime = now;

      if (!isHoveredRef.current) {
        // Smooth 38px/sec continuous auto-roll
        applyTransform(offsetRef.current + dt * 0.038);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [applyTransform, isAutoPlaying, projects.length]);

  const handleStep = (direction: -1 | 1) => {
    applyTransform(offsetRef.current + direction * getStepWidth());
  };

  const handleJumpTo = (idx: number) => {
    setActiveIndex(idx);
    applyTransform(idx * getStepWidth());
  };

  const duplicatedProjects = [...projects, ...projects];

  return (
    <div className="dv-projects-showcase" data-testid="client-projects-carousel">
      <div className="dv-projects-glow" aria-hidden="true" />

      <div className="dv-projects-header">
        <div className="dv-projects-heading-group">
          <span className="dv-projects-eyebrow">
            <span className="dv-live-dot" aria-hidden="true" />
            COMPLETED PROJECTS &amp; CONTINUOUS SUPPORT
          </span>
          <h2 className="dv-projects-title">
            Trusted by Organizations <span>Across Telangana</span>
          </h2>
          <p className="dv-projects-subtitle">
            Turnkey surveillance, biometric access control, time-attendance, and enterprise networking
            projects delivered end-to-end—backed by ongoing AMC and proactive technical support.
          </p>
        </div>

        <div className="dv-projects-controls" aria-label="Client projects carousel controls">
          <button
            type="button"
            className="dv-ctrl-pill"
            onClick={() => setIsAutoPlaying((prev) => !prev)}
            aria-label={isAutoPlaying ? 'Pause auto-rolling carousel' : 'Resume auto-rolling carousel'}
            data-testid="projects-autoplay-toggle"
          >
            {isAutoPlaying ? <Pause size={15} /> : <Play size={15} />}
            <span>{isAutoPlaying ? 'Auto-Rolling' : 'Paused'}</span>
          </button>
          <button
            type="button"
            className="dv-ctrl-circle"
            aria-label="Previous client project"
            onClick={() => handleStep(-1)}
            data-testid="projects-prev-btn"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            className="dv-ctrl-circle"
            aria-label="Next client project"
            onClick={() => handleStep(1)}
            data-testid="projects-next-btn"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="dv-trust-strip">
        <div className="dv-trust-item">
          <CheckCircle2 size={16} />
          <span>End-to-End Site Execution</span>
        </div>
        <div className="dv-trust-item">
          <Headphones size={16} />
          <span>Continuous AMC &amp; Remote Support</span>
        </div>
        <div className="dv-trust-item">
          <ShieldCheck size={16} />
          <span>Long-Term Enterprise Reliability</span>
        </div>
      </div>

      <div
        className="dv-marquee-viewport"
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
        }}
        onFocusCapture={() => {
          isHoveredRef.current = true;
        }}
        onBlurCapture={() => {
          isHoveredRef.current = false;
        }}
      >
        <div ref={trackRef} className="dv-marquee-track">
          {duplicatedProjects.map((proj, idx) => {
            const isClone = idx >= projects.length;
            return (
              <article
                key={`${proj.id}-${idx}`}
                className="dv-project-card"
                aria-hidden={isClone}
                data-testid={isClone ? undefined : `client-project-card-${proj.id}`}
                style={{ '--dv-accent': proj.accentColor } as React.CSSProperties}
              >
                <div className="dv-project-card-top">
                  <div className="dv-project-icon-box" aria-hidden="true">
                    {renderIndustryIcon(proj.iconKey)}
                  </div>
                  <span className="dv-status-badge">
                    <span className="dv-status-dot" aria-hidden="true" />
                    {proj.statusLabel}
                  </span>
                </div>

                <div className="dv-project-identity">
                  <h3>{proj.companyName}</h3>
                  <p className="dv-project-industry">{proj.industry}</p>
                  <div className="dv-project-location">
                    <MapPin size={13} />
                    <span>{proj.location}</span>
                  </div>
                </div>

                <p className="dv-project-summary">{proj.projectSummary}</p>

                <div className="dv-project-tags">
                  {proj.services.map((srv) => (
                    <span key={srv} className="dv-project-tag">
                      {srv}
                    </span>
                  ))}
                </div>

                <div className="dv-project-footer">
                  <Link
                    to="/contact-us/"
                    className="dv-project-cta"
                    tabIndex={isClone ? -1 : undefined}
                  >
                    <span>Request Similar Setup</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="dv-company-pills" role="tablist" aria-label="Featured client organizations">
        {projects.map((proj, idx) => (
          <button
            key={proj.id}
            type="button"
            role="tab"
            aria-selected={idx === activeIndex}
            className={`dv-company-pill ${idx === activeIndex ? 'is-active' : ''}`}
            onClick={() => handleJumpTo(idx)}
          >
            {proj.companyName}
          </button>
        ))}
      </div>
    </div>
  );
};

import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { PaintRoller, Pause, Play } from 'lucide-react';
import './WifiShowcaseSections.css';

export interface PaintFinish {
  id: string;
  label: string;
  color: string;
  surface: string;
  accent: string;
}

const PAINT_FINISHES: PaintFinish[] = [
  {
    id: 'forest',
    label: 'Forest Green',
    color: '#1b4332',
    surface: 'linear-gradient(155deg, #214e3a 0%, #163628 100%)',
    accent: '#34d399',
  },
  {
    id: 'white',
    label: 'Matte White',
    color: '#f1f5f9',
    surface: 'linear-gradient(155deg, #f8fafc 0%, #e2e8f0 100%)',
    accent: '#0a6bd6',
  },
  {
    id: 'oak',
    label: 'Warm Oak',
    color: '#9c6644',
    surface: 'linear-gradient(155deg, #b07a52 0%, #83512f 100%)',
    accent: '#6cc24a',
  },
  {
    id: 'slate',
    label: 'Charcoal Slate',
    color: '#2c353f',
    surface: 'linear-gradient(155deg, #3c4652 0%, #1f2730 100%)',
    accent: '#38bdf8',
  },
  {
    id: 'navy',
    label: 'Ocean Navy',
    color: '#14315c',
    surface: 'linear-gradient(155deg, #1a4078 0%, #0d2342 100%)',
    accent: '#22d3ee',
  },
];

export const RevealOnScroll: React.FC<{
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}> = ({ children, className = '', delayMs = 0 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`wf-reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
};

export const CeilingApShowcase: React.FC<{
  compact?: boolean;
}> = ({ compact = false }) => (
  <RevealOnScroll className={`wf-ceiling-banner ${compact ? 'is-compact' : ''}`}>
    <div className="wf-ceiling-copy">
      <h2>Ceiling Mount Access Points</h2>
      <p>Slim design with high performance &amp; seamless multi-band roaming</p>
    </div>

    <div className="wf-ceiling-stage" aria-hidden="true">
      <div className="wf-ceiling-ring wf-ring-1" />
      <div className="wf-ceiling-ring wf-ring-2" />
      <div className="wf-ceiling-ring wf-ring-3" />

      <div className="wf-ceiling-ap-unit">
        <div className="wf-ceiling-ap-fins" />
        <div className="wf-ceiling-ap-body">
          <div className="wf-ceiling-ap-center">
            <span className="wf-led-dot" />
          </div>
        </div>
      </div>
    </div>

    {!compact && (
      <Link to="/product/wifi7-ceiling-mount-access-points/" className="wf-ghost-cta">
        Explore Ceiling APs
      </Link>
    )}
  </RevealOnScroll>
);

export const DuoApShowcase: React.FC = () => (
  <div className="wf-duo-grid">
    <RevealOnScroll className="wf-duo-card is-wallplate">
      <div className="wf-duo-copy">
        <h3>Wall-Plate Access Points</h3>
        <p>Wall mounted with easy installation</p>
      </div>
      <div className="wf-duo-visual" aria-hidden="true">
        <div className="wf-ellipse-wave wf-ew-1" />
        <div className="wf-ellipse-wave wf-ew-2" />
        <div className="wf-ellipse-wave wf-ew-3" />
        <div className="wf-wallplate-device">
          <span className="wf-wallplate-led" />
        </div>
      </div>
      <Link to="/product/in-wall-plate-wifi-access-points/" className="wf-card-link">
        Learn more →
      </Link>
    </RevealOnScroll>

    <RevealOnScroll className="wf-duo-card is-outdoor" delayMs={120}>
      <div className="wf-duo-copy">
        <h3>Outdoor Access Points</h3>
        <p>Reliable IP67 Wi-Fi for the outdoors</p>
      </div>
      <div className="wf-duo-visual" aria-hidden="true">
        <div className="wf-ellipse-wave wf-ew-1" />
        <div className="wf-ellipse-wave wf-ew-2" />
        <div className="wf-ellipse-wave wf-ew-3" />
        <div className="wf-outdoor-mount">
          <div className="wf-outdoor-pole" />
          <div className="wf-outdoor-device">
            <div className="wf-outdoor-frame" />
          </div>
          <div className="wf-outdoor-cable" />
        </div>
      </div>
      <Link to="/product/outdoor-wifi-and-wireless-bridges/" className="wf-card-link">
        Learn more →
      </Link>
    </RevealOnScroll>
  </div>
);

export const PaintableCoverShowcase: React.FC = () => {
  const [selected, setSelected] = useState<PaintFinish>(PAINT_FINISHES[0]);
  const [playing, setPlaying] = useState(true);
  const [paintLevel, setPaintLevel] = useState(52);

  useEffect(() => {
    setPaintLevel(100);
    const t = window.setTimeout(() => setPaintLevel(52), 950);
    return () => window.clearTimeout(t);
  }, [selected.id]);

  return (
    <div className="wf-paint-stack">
      <RevealOnScroll className="wf-paint-banner" >
        <div
          className="wf-paint-bg"
          style={{ background: selected.surface }}
        />
        <div className="wf-paint-inner">
          <div className="wf-paint-copy">
            <span className="wf-eyebrow" style={{ color: selected.accent }}>
              Seamless Architectural Design
            </span>
            <h2>
              Wi-Fi 7 Wall-Plate AP with{' '}
              <span style={{ color: selected.accent }}>Paintable Cover</span>
            </h2>
            <p>
              Blend high-speed multi-gigabit Wi-Fi directly into lobbies, executive rooms,
              and modern interiors with a snap-on paintable faceplate.
            </p>

            <div className="wf-swatch-row" role="group" aria-label="Select cover paint finish">
              {PAINT_FINISHES.map((finish) => {
                const active = finish.id === selected.id;
                return (
                  <button
                    key={finish.id}
                    type="button"
                    className={`wf-swatch-btn ${active ? 'is-active' : ''}`}
                    onClick={() => setSelected(finish)}
                    aria-label={finish.label}
                    aria-pressed={active}
                    title={finish.label}
                  >
                    <span
                      className="wf-swatch-dot"
                      style={{ background: finish.color }}
                    />
                    <span className="wf-swatch-label">{finish.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="wf-paint-stage">
            <div className="wf-paint-ap" aria-label={`Wall-plate access point painted ${selected.label}`}>
              <div className="wf-paint-ap-vents" />
              <div
                className="wf-paint-coat"
                style={{
                  height: `${paintLevel}%`,
                  background: selected.color,
                }}
              />
              <span
                className="wf-paint-led"
                style={{ background: selected.id === 'white' ? '#0a6bd6' : '#fef9c3' }}
              />
            </div>

            <div className="wf-paint-badge">
              <PaintRoller size={26} strokeWidth={1.6} />
              <span>Paintable Cover</span>
            </div>
          </div>
        </div>
      </RevealOnScroll>

      <RevealOnScroll className="wf-wood-scene" delayMs={100}>
        <div className="wf-wood-wall">
          <div className="wf-wood-room-peek" aria-hidden="true" />
          <div className="wf-wood-panel-zone">
            <div className={`wf-dot-wave-field ${playing ? 'is-playing' : 'is-paused'}`} aria-hidden="true">
              <div className="wf-dot-ring wf-dr-1" />
              <div className="wf-dot-ring wf-dr-2" />
              <div className="wf-dot-ring wf-dr-3" />
              <div className="wf-wood-ap" style={{ background: selected.color === '#f1f5f9' ? '#d6b48e' : '#b27b48' }}>
                <span className="wf-wood-ap-led" />
              </div>
            </div>
          </div>
          <div className="wf-wood-caption">
            <strong>Discreet In-Wall Coverage</strong>
            <span>Matches wood paneling, painted drywall &amp; modern hospitality suites</span>
          </div>
          <button
            type="button"
            className="wf-pause-btn"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause signal animation' : 'Play signal animation'}
            data-testid="toggle-signal-animation"
          >
            {playing ? <Pause size={16} /> : <Play size={16} />}
          </button>
        </div>
      </RevealOnScroll>
    </div>
  );
};

export const AnimatedCoverageBanner: React.FC = () => {
  const [playing, setPlaying] = useState(true);
  return (
    <RevealOnScroll className="wf-coverage-wrap">
      <div className="wf-coverage-frame">
        <img
          src="/assets/networking/outdoor-wifi-coverage.jpg"
          alt="Aerial outdoor Wi-Fi coverage illustration"
        />
        <div className={`wf-coverage-pulse-layer ${playing ? 'is-playing' : 'is-paused'}`} aria-hidden="true">
          <span className="wf-cov-ring wf-cov-1" />
          <span className="wf-cov-ring wf-cov-2" />
          <span className="wf-cov-ring wf-cov-3" />
          <span className="wf-cov-pill">2.4 GHz • 5 GHz • 6 GHz</span>
        </div>
        <button
          type="button"
          className="wf-pause-btn"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? 'Pause coverage animation' : 'Play coverage animation'}
          data-testid="toggle-coverage-animation"
        >
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
      </div>
    </RevealOnScroll>
  );
};

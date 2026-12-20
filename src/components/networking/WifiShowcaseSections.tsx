import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2,
  Camera,
  Cloud,
  Globe,
  Hotel,
  MonitorSmartphone,
  Network,
  PaintRoller,
  Pause,
  Phone,
  Play,
  Radio,
  Router,
  ShieldCheck,
  Smartphone,
  Wifi,
} from 'lucide-react';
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

export const NetworkingArchitectureShowcase: React.FC<{
  variant: 'enterprise' | 'cloud-sdn';
}> = ({ variant }) => {
  if (variant === 'cloud-sdn') {
    const sites = [
      {
        title: 'Head Office',
        icon: Building2,
        chain: 'VPN Gateway → PoE+ Switch → Ceiling APs',
        tag: 'Primary Site',
      },
      {
        title: 'Branch Offices',
        icon: Router,
        chain: 'Site-to-Site VPN → Staff & Guest Wi-Fi',
        tag: 'Auto-VPN',
      },
      {
        title: 'Hospitality & Campus',
        icon: Hotel,
        chain: 'Captive Portal / PPSK → Wall-Plate APs',
        tag: 'High Density',
      },
      {
        title: 'Outdoor & Yards',
        icon: Radio,
        chain: 'IP67 APs & PtP / PtMP Wireless Bridges',
        tag: 'Long Range',
      },
    ];

    return (
      <RevealOnScroll className="wf-arch-panel">
        <div className="wf-arch-header" data-testid="networking-arch-cloud">
          <span className="wf-arch-badge">CLOUD-MANAGED SDN ARCHITECTURE</span>
          <h2>Unified Multi-Site Control from One Dashboard</h2>
          <p>
            Provision, monitor, and optimize gateways, PoE+ switches, and access points across
            every branch and campus over encrypted cloud tunnels.
          </p>
        </div>

        <div className="wf-arch-flow">
          <div className="wf-arch-node is-cloud">
            <div className="wf-arch-node-icon">
              <Cloud size={26} />
            </div>
            <div>
              <h3>SDN Cloud Management Controller</h3>
              <p>Zero-Touch Provisioning • Firmware Scheduling • Role-Based Access • Multi-Tenant</p>
            </div>
            <span className="wf-arch-live-pill">
              <span className="wf-arch-live-dot" />
              Live Telemetry
            </span>
          </div>

          <div className="wf-arch-connector" aria-hidden="true">
            <span className="wf-arch-pulse-line" />
            <span className="wf-arch-conn-label">Encrypted HTTPS / Management Tunnels</span>
          </div>

          <div className="wf-arch-sites-grid">
            {sites.map((site) => {
              const Icon = site.icon;
              return (
                <div key={site.title} className="wf-arch-site-card">
                  <div className="wf-arch-site-top">
                    <span className="wf-arch-site-icon">
                      <Icon size={20} />
                    </span>
                    <span className="wf-arch-tag">{site.tag}</span>
                  </div>
                  <h4>{site.title}</h4>
                  <p>{site.chain}</p>
                </div>
              );
            })}
          </div>

          <div className="wf-arch-admin-strip">
            <div className="wf-arch-admin-item">
              <MonitorSmartphone size={18} />
              <span>Unified Web Console &amp; Floor-Plan Heatmaps</span>
            </div>
            <div className="wf-arch-admin-item">
              <Smartphone size={18} />
              <span>Mobile App Setup &amp; Instant Alerts</span>
            </div>
            <div className="wf-arch-admin-item">
              <ShieldCheck size={18} />
              <span>Encrypted Config Backup &amp; Audit Logs</span>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    );
  }

  const endpoints = [
    {
      title: 'Ceiling-Mount Wi-Fi 7/6 APs',
      sub: 'Open offices, boardrooms & seamless roaming',
      vlan: 'VLAN 10 • Staff / VLAN 20 • Guest',
      icon: Wifi,
    },
    {
      title: 'In-Wall Plate APs',
      sub: 'Private cabins, suites & Gigabit pass-through',
      vlan: 'VLAN 20 • Isolated PPSK',
      icon: Hotel,
    },
    {
      title: 'IP Phones & Conferencing',
      sub: 'Crystal-clear VoIP with QoS prioritization',
      vlan: 'VLAN 30 • Voice Priority',
      icon: Phone,
    },
    {
      title: 'IP Cameras & Access Control',
      sub: '24×7 PoE power, NVRs & biometric readers',
      vlan: 'VLAN 40 • Surveillance Security',
      icon: Camera,
    },
  ];

  return (
    <RevealOnScroll className="wf-arch-panel">
      <div className="wf-arch-header" data-testid="networking-arch-enterprise">
        <span className="wf-arch-badge">ENTERPRISE OFFICE ARCHITECTURE</span>
        <h2>End-to-End Secure Office Network Topology</h2>
        <p>
          Segmented VLANs, dual-WAN failover, and managed PoE+ switching unify staff Wi-Fi,
          guest portals, VoIP phones, and IP surveillance on one resilient backbone.
        </p>
      </div>

      <div className="wf-arch-flow">
        <div className="wf-arch-wan-row">
          <div className="wf-arch-node is-wan">
            <div className="wf-arch-node-icon">
              <Globe size={22} />
            </div>
            <div>
              <h3>ISP 1 — Primary Fiber WAN</h3>
              <p>High-bandwidth dedicated internet uplink</p>
            </div>
          </div>
          <div className="wf-arch-node is-wan">
            <div className="wf-arch-node-icon">
              <Globe size={22} />
            </div>
            <div>
              <h3>ISP 2 — Failover / Backup WAN</h3>
              <p>Automatic load balancing &amp; zero downtime</p>
            </div>
          </div>
        </div>

        <div className="wf-arch-connector" aria-hidden="true">
          <span className="wf-arch-pulse-line" />
        </div>

        <div className="wf-arch-node is-gateway">
          <div className="wf-arch-node-icon">
            <ShieldCheck size={24} />
          </div>
          <div>
            <h3>Multi-WAN VPN Security Gateway</h3>
            <p>SPI Firewall • IPSec / SSL Site-to-Site VPN • Bandwidth Control • Threat Defense</p>
          </div>
        </div>

        <div className="wf-arch-connector" aria-hidden="true">
          <span className="wf-arch-pulse-line" />
          <span className="wf-arch-conn-label">10G SFP+ Fiber / Multi-Gigabit Trunk</span>
        </div>

        <div className="wf-arch-node is-switch">
          <div className="wf-arch-node-icon">
            <Network size={24} />
          </div>
          <div>
            <h3>Core L2+/L3 Managed PoE+ Switch</h3>
            <p>PoE+ / PoE++ Power Budget • IEEE 802.1Q VLAN Segmentation • PoE Auto Recovery • QoS</p>
          </div>
        </div>

        <div className="wf-arch-connector" aria-hidden="true">
          <span className="wf-arch-pulse-line" />
        </div>

          <div className="wf-arch-sites-grid">
          {endpoints.map((ep) => {
            const Icon = ep.icon;
            return (
              <div key={ep.title} className="wf-arch-site-card">
                <div className="wf-arch-site-top">
                  <span className="wf-arch-site-icon">
                    <Icon size={20} />
                  </span>
                </div>
                <h4>{ep.title}</h4>
                <p>{ep.sub}</p>
                <span className="wf-arch-vlan">{ep.vlan}</span>
              </div>
            );
          })}
        </div>
      </div>
    </RevealOnScroll>
  );
};

type Wifi7Category = 'all' | 'ceiling' | 'wall-plate' | 'outdoor';

interface Wifi7Model {
  model: string;
  speed: string;
  category: Exclude<Wifi7Category, 'all'>;
  categoryLabel: string;
  title: string;
  specs: string[];
  image: string;
  path: string;
}

const WIFI7_MODELS: Wifi7Model[] = [
  {
    model: 'EAP787',
    speed: 'BE15000',
    category: 'ceiling',
    categoryLabel: 'Ceiling Mount',
    title: 'BE15000 Tri-Band Wi-Fi 7 Access Point',
    specs: ['10G PoE++ Port', '320 MHz • 4K-QAM', 'MLO & Preamble Puncturing'],
    image: '/assets/networking/wifi7-ceiling-studio.jpg',
    path: '/product/wifi7-ceiling-mount-access-points/',
  },
  {
    model: 'EAP773',
    speed: 'BE11000',
    category: 'ceiling',
    categoryLabel: 'Ceiling Mount',
    title: 'BE11000 Tri-Band Wi-Fi 7 Access Point',
    specs: ['10G PoE+ Port', '6 GHz + 5 GHz + 2.4 GHz', 'Ultra-Slim Ceiling Design'],
    image: '/assets/networking/wifi7-ceiling-studio.jpg',
    path: '/product/wifi7-ceiling-mount-access-points/',
  },
  {
    model: 'EAP772',
    speed: 'BE11000',
    category: 'ceiling',
    categoryLabel: 'Ceiling Mount',
    title: 'BE11000 Tri-Band Wi-Fi 7 Access Point',
    specs: ['2.5G PoE+ Port', 'High-Density Enterprise', 'Mesh & Seamless Roaming'],
    image: '/assets/networking/enterprise-office-wifi.jpg',
    path: '/product/wifi7-ceiling-mount-access-points/',
  },
  {
    model: 'EAP770',
    speed: 'BE11000',
    category: 'ceiling',
    categoryLabel: 'Ceiling Mount',
    title: 'BE11000 Tri-Band Wi-Fi 7 Access Point',
    specs: ['10G PoE+ Uplink', '320 MHz Channels', 'Centralized Cloud SDN'],
    image: '/assets/networking/high-density-campus-wifi.jpg',
    path: '/product/wifi7-ceiling-mount-access-points/',
  },
  {
    model: 'EAP723',
    speed: 'BE5000',
    category: 'ceiling',
    categoryLabel: 'Ceiling Mount',
    title: 'BE5000 Dual-Band Wi-Fi 7 Access Point',
    specs: ['2.5G PoE+ Port', 'Compact Office Footprint', '4K-QAM & MLO Ready'],
    image: '/assets/networking/wifi7-ceiling-studio.jpg',
    path: '/product/wifi7-ceiling-mount-access-points/',
  },
  {
    model: 'EAP775-Wall',
    speed: 'BE11000',
    category: 'wall-plate',
    categoryLabel: 'Wall-Plate',
    title: 'BE11000 Wall-Plate Wi-Fi 7 Access Point',
    specs: ['Paintable Snap-On Cover', '2× 2.5G + 3× Gigabit Ports', 'Tri-Band 6 GHz Support'],
    image: '/assets/networking/wifi7-wallplate-studio.jpg',
    path: '/product/in-wall-plate-wifi-access-points/',
  },
  {
    model: 'EAP725-Wall',
    speed: 'BE5000',
    category: 'wall-plate',
    categoryLabel: 'Wall-Plate',
    title: 'BE5000 Wall-Plate Wi-Fi 7 Access Point',
    specs: ['2× 2.5G + 2× Gigabit Ports', 'Hotel & MDU Room Fit', 'PPSK Per-Room Security'],
    image: '/assets/networking/hospitality-mdu-wifi.jpg',
    path: '/product/in-wall-plate-wifi-access-points/',
  },
  {
    model: 'EAP772-Outdoor',
    speed: 'BE11000',
    category: 'outdoor',
    categoryLabel: 'Outdoor',
    title: 'BE11000 Tri-Band Outdoor/Indoor Wi-Fi 7 AP',
    specs: ['IP67 Weatherproof', 'Omnidirectional Coverage', '2.5G PoE+ • Mesh Ready'],
    image: '/assets/networking/wifi7-outdoor-studio.jpg',
    path: '/product/outdoor-wifi-and-wireless-bridges/',
  },
];

const WIFI7_TABS: Array<{ key: Wifi7Category; label: string }> = [
  { key: 'all', label: 'All Models' },
  { key: 'ceiling', label: 'Ceiling Mount' },
  { key: 'wall-plate', label: 'Wall-Plate' },
  { key: 'outdoor', label: 'Outdoor' },
];

export const Wifi7LineupSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Wifi7Category>('all');
  const visible =
    activeTab === 'all'
      ? WIFI7_MODELS
      : WIFI7_MODELS.filter((m) => m.category === activeTab);

  return (
    <RevealOnScroll className="wf-lineup-wrap">
      <div className="wf-lineup-header" data-testid="wifi7-lineup-section">
        <span className="wf-lineup-eyebrow">NEXT-GEN WIRELESS LINEUP</span>
        <h2>All Wi-Fi 7 Access Points</h2>
        <p>
          Engineered with 320 MHz bandwidth, 4K-QAM, Multi-Link Operation (MLO), Preamble
          Puncturing, and 2.5G / 10G PoE+ uplinks.
        </p>

        <div className="wf-lineup-tabs" role="tablist" aria-label="Filter Wi-Fi 7 access points">
          {WIFI7_TABS.map((tab) => {
            const active = activeTab === tab.key;
            const count =
              tab.key === 'all'
                ? WIFI7_MODELS.length
                : WIFI7_MODELS.filter((m) => m.category === tab.key).length;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                className={`wf-lineup-tab ${active ? 'is-active' : ''}`}
                onClick={() => setActiveTab(tab.key)}
                data-testid={`wifi7-tab-${tab.key}`}
              >
                <span>{tab.label}</span>
                <span className="wf-lineup-count">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="wf-lineup-grid" role="tabpanel">
        {visible.map((item) => (
          <Link key={item.model} to={item.path} className="wf-lineup-card">
            <div className="wf-lineup-img-wrap">
              <img src={item.image} alt={`${item.model} ${item.title}`} className="wf-lineup-img" />
              <span className="wf-lineup-speed">{item.speed}</span>
              <span className="wf-lineup-cat">{item.categoryLabel}</span>
            </div>
            <div className="wf-lineup-body">
              <h3>{item.model}</h3>
              <p className="wf-lineup-title">{item.title}</p>
              <ul className="wf-lineup-specs">
                {item.specs.map((spec) => (
                  <li key={spec}>{spec}</li>
                ))}
              </ul>
              <span className="wf-lineup-cta">View Details →</span>
            </div>
          </Link>
        ))}
      </div>
    </RevealOnScroll>
  );
};

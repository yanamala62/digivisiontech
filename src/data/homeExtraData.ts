import { CaseStudyItem, ClientProjectItem, HeroSlide, IndustryItem, InfoPageData } from '../types/site';

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    title: 'Empowering End-to-End',
    highlight: 'Enterprise Security & Telecom',
    subtitle:
      'Integrated IP Video Surveillance, Biometric Access Control, Time-Attendance, and Unified Communication engineered in India for global enterprises.',
    ctaLabel: 'Explore Solutions',
    ctaPath: '/solution/access-control-solution/',
    theme: 'teal',
  },
  {
    id: 'slide-2',
    title: 'Make in India',
    highlight: 'Indigenous R&D & Manufacturing',
    subtitle:
      'Designed, developed, and manufactured in India with strict cybersecurity compliance, world-class SMT production lines, and global certifications.',
    ctaLabel: 'Discover Make in India',
    ctaPath: '/about-us/make-in-india/',
    theme: 'navy',
    badge: 'Make in India Certified',
  },
  {
    id: 'slide-3',
    title: 'Brand Identity',
    highlight: 'Has Evolved',
    subtitle:
      'Built on purposeful innovation and engineering excellence, our evolved Digivision Technologies identity reflects who we are today and the future we are shaping.',
    ctaLabel: 'About Digivision Technologies',
    ctaPath: '/about-us/about-digivision/',
    theme: 'slate',
    badge: 'Digivision Technologies',
  },
  {
    id: 'slide-4',
    title: 'STQC & IoTSCS-ER',
    highlight: 'Cyber-Secure Video Surveillance',
    subtitle:
      'Digivision Technologies SATATYA Network Cameras and NVRs achieve IoTSCS-ER compliance with STQC certification for critical government and enterprise deployments.',
    ctaLabel: 'View Video Surveillance',
    ctaPath: '/video-surveillance/',
    theme: 'emerald',
    badge: 'STQC Certified',
  },
];

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    id: 'ind-1',
    slug: 'railway',
    title: 'Railway',
    path: '/industry/railway/',
    clickable: true,
    summary:
      'Cyber-secure IP video surveillance, ruggedized rolling-stock cameras, and centralized station monitoring engineered for high-traffic railway networks.',
    challenges: [
      'Continuous vibration, dust, and extreme temperatures across coaches and platforms',
      'Centralized real-time monitoring across hundreds of stations over limited WAN links',
      'Instant incident forensic retrieval for passenger and freight security',
    ],
    recommendedSolutions: [
      { title: 'Centralized Video Surveillance', path: '/solution/centralized-video-surveillance-solution/' },
      { title: 'Ruggedized Network Cameras', path: '/product/ruggedized-network-cameras/' },
      { title: 'SATATYA SAMAS VMS', path: '/product/satatya-samas-video-management-system/' },
    ],
  },
  {
    id: 'ind-2',
    slug: 'manufacturing',
    title: 'Manufacturing',
    path: '/industry/manufacturing/',
    clickable: true,
    summary:
      'End-to-end plant security combining perimeter CCTV, weighbridge video stamping, shop-floor job costing, and contract worker attendance.',
    challenges: [
      'Managing multi-shift permanent and contractual workforces accurately',
      'Preventing material pilferage at weighbridges and loading bays',
      'Enforcing safety compliance passes at hazardous plant zones',
    ],
    recommendedSolutions: [
      { title: 'Contracts Worker Management', path: '/solution/contract-workers-management-solution/' },
      { title: 'Weighbridge Integration', path: '/solution/weighbridge-monitoring-solution/' },
      { title: 'Job Processing and Costing', path: '/solution/job-processing-and-costing-solution/' },
    ],
  },
  {
    id: 'ind-3',
    slug: 'bfsi',
    title: 'BFSI',
    path: '/industry/bfsi/',
    clickable: true,
    summary:
      'Vault-grade dual authentication, Man-Trap access control, branch NVR surveillance, and secure enterprise telephony for banks and financial institutions.',
    challenges: [
      'Strict RBI/regulatory surveillance retention and branch audit requirements',
      'Controlling access to currency chests, server rooms, and safe deposit vaults',
      'Centralized visibility across hundreds of distributed branches and ATMs',
    ],
    recommendedSolutions: [
      { title: 'Data Centre Access Control', path: '/solution/data-centre-access-control-solution/' },
      { title: 'Centralized Video Surveillance', path: '/solution/centralized-video-surveillance-solution/' },
      { title: 'Multi-location Communication', path: '/solution/multi-location-communication-solution/' },
    ],
  },
  {
    id: 'ind-4',
    slug: 'retail',
    title: 'Retail',
    path: '/industry/retail/',
    clickable: true,
    summary:
      'Multi-store IP surveillance, cloud attendance for retail associates, and unified telecom connecting flagship showrooms with central warehouses.',
    challenges: [
      'Monitoring point-of-sale counters and inventory rooms across hundreds of outlets',
      'Tracking store opening/closing staff shifts across geographies',
      'Maintaining crisp customer service lines with zero missed calls',
    ],
    recommendedSolutions: [
      { title: 'COSEC VYOM Cloud', path: '/product/cosec-vyom/' },
      { title: 'Mini Dome Network Cameras', path: '/product/mini-dome-ip-cameras/' },
      { title: 'Hybrid Communication', path: '/solution/hybrid-communication-solution/' },
    ],
  },
  {
    id: 'ind-5',
    slug: 'hospitality',
    title: 'Hospitality',
    path: '/industry/hospitality/',
    clickable: true,
    summary:
      'Seamless guest communication, elevator floor access control, staff shift rostering, and discreet back-of-house security for hotels and resorts.',
    challenges: [
      'Delivering reliable guest room telephony integrated with PMS systems',
      'Segregating guest floors from staff service zones and executive lounges',
      'Tracking seasonal and multi-shift housekeeping staff attendance',
    ],
    recommendedSolutions: [
      { title: 'Elevator Access Control', path: '/solution/elevator-access-control-solution/' },
      { title: 'Unified Communication', path: '/solution/business-unified-communication-solution/' },
      { title: 'Time-Attendance', path: '/solution/time-attendance-solution/' },
    ],
  },
  {
    id: 'ind-6',
    slug: 'power',
    title: 'Power and Energy',
    path: '/industry/power/',
    clickable: true,
    summary:
      'Perimeter intrusion protection, hazardous-area access control, and resilient multi-site voice communication for power plants and substations.',
    challenges: [
      'Securing remote unattended substations and long boundary perimeters',
      'Controlling access to high-voltage control rooms via 2-Person rules',
      'Operating reliably in harsh dust, heat, and industrial RF environments',
    ],
    recommendedSolutions: [
      { title: 'Perimeter Security', path: '/solution/perimeter-security-solution/' },
      { title: 'Access Control', path: '/solution/access-control-solution/' },
      { title: 'Universal Media Gateway', path: '/solution/universal-media-gateway-solution/' },
    ],
  },
  {
    id: 'ind-7',
    slug: 'education',
    title: 'Education',
    path: '/industry/education/',
    clickable: true,
    summary:
      'Campus-wide surveillance, library and lab access control, hostel visitor tracking, and faculty attendance for schools and universities.',
    challenges: [
      'Ensuring student safety across sprawling campuses, gates, and hostels',
      'Managing high-volume peak-hour attendance for students and faculty',
      'Controlling access to examination vaults and research laboratories',
    ],
    recommendedSolutions: [
      { title: 'Visitor Management', path: '/solution/visitor-management-solution/' },
      { title: 'Cafeteria Management', path: '/solution/cafeteria-management-solution/' },
      { title: 'Project Bullet Network Cameras', path: '/product/project-series-bullet-ip-cameras/' },
    ],
  },
  {
    id: 'ind-8',
    slug: 'healthcare',
    title: 'Healthcare',
    path: '/industry/healthcare/',
    clickable: true,
    summary:
      'Touchless facial recognition for sterile ICU/OT doors, 24/7 nursing shift management, and reliable intercom communication for hospitals.',
    challenges: [
      'Enforcing hygienic touchless access into ICUs, pharmacies, and blood banks',
      'Managing complex 24x7 rotational doctor and nursing rosters',
      'Protecting patient records and sensitive medical storage zones',
    ],
    recommendedSolutions: [
      { title: 'COSEC ARGO FACE', path: '/product/cosec-argo-face-door-controllers/' },
      { title: 'Time-Attendance', path: '/solution/time-attendance-solution/' },
      { title: 'Integration with Video Surveillance', path: '/solution/video-surveillance-integration-solution/' },
    ],
  },
  {
    id: 'ind-9',
    slug: 'defence',
    title: 'Defence & Paramilitary',
    path: '/industry/defence/',
    clickable: true,
    summary:
      'Indigenous cyber-hardened surveillance, high-security biometric perimeter gates, and encrypted voice communication built for national defense.',
    challenges: [
      'Zero foreign-origin backdoor risk with STQC-compliant indigenous hardware',
      'Strict armory and command-center multi-factor access control',
      'Continuous operation across extreme border altitudes and climates',
    ],
    recommendedSolutions: [
      { title: 'Make in India', path: '/about-us/make-in-india/' },
      { title: 'Perimeter Security', path: '/solution/perimeter-security-solution/' },
      { title: 'Data Centre Access Control', path: '/solution/data-centre-access-control-solution/' },
    ],
  },
  {
    id: 'ind-10',
    slug: 'call-center',
    title: 'Call Center',
    path: '/industry/call-center/',
    clickable: true,
    summary:
      'High-density VoIP gateways, IP-PBX routing, floor access segregation, and agent shift adherence tracking for BPO and contact centers.',
    challenges: [
      'Handling thousands of concurrent SIP/PRI voice channels with zero drop',
      'Enforcing client-zone security compliance (PCI-DSS / ISO 27001) on BPO floors',
      'Tracking shift adherence, breaks, and overtime across 24/7 teams',
    ],
    recommendedSolutions: [
      { title: 'Universal Media Gateway', path: '/solution/universal-media-gateway-solution/' },
      { title: 'Access Control', path: '/solution/access-control-solution/' },
      { title: 'Employee Self Service', path: '/solution/employee-self-service-solution/' },
    ],
  },
  {
    id: 'ind-11',
    slug: 'it-ites',
    title: 'IT & ITES',
    path: '/industry/it-ites/',
    clickable: false,
    summary: 'Smart campus access control, mobile BLE entry, and hybrid attendance for tech parks and software campuses.',
    challenges: ['Hybrid work attendance tracking', 'Multi-tenant floor segregation'],
    recommendedSolutions: [{ title: 'COSEC APTA Mobile', path: '/product/cosec-apta-mobile-app/' }],
  },
  {
    id: 'ind-12',
    slug: 'construction',
    title: 'Construction',
    path: '/industry/construction/',
    clickable: false,
    summary: 'Ruggedized site attendance, contractor headcount compliance, and mobile field check-ins.',
    challenges: ['Tracking multi-vendor site labor', 'Harsh outdoor dust and rain conditions'],
    recommendedSolutions: [{ title: 'Contracts Worker Management', path: '/solution/contract-workers-management-solution/' }],
  },
  {
    id: 'ind-13',
    slug: 'transportation',
    title: 'Transportation',
    path: '/industry/transportation/',
    clickable: false,
    summary: 'Fleet yard ANPR, weighbridge monitoring, and depot security solutions.',
    challenges: ['Automated gate vehicle turnaround', 'Depot perimeter security'],
    recommendedSolutions: [{ title: 'ANPR Solution', path: '/solution/automatic-number-plate-recognition/' }],
  },
  {
    id: 'ind-14',
    slug: 'government',
    title: 'Government',
    path: '/industry/government/',
    clickable: false,
    summary: 'STQC-compliant surveillance and Aadhaar/biometric attendance for public sector institutions.',
    challenges: ['Public procurement compliance', 'Multi-department visitor control'],
    recommendedSolutions: [{ title: 'Make in India', path: '/about-us/make-in-india/' }],
  },
];

export const CASE_STUDIES_DATA: CaseStudyItem[] = [
  {
    id: 'cs-1',
    slug: 'prominent-ielts-exam-institute-enhances-trust-in-digivision-technologies',
    title: 'Prominent IELTS Exam Institute Enhances Trust and Transparency Using Digivision Technologies Video Surveillance Solutions',
    path: '/case-studies/prominent-ielts-exam-institute-enhances-trust-in-digivision-technologies/',
    industry: 'Education',
    location: 'Pan-India Exam Centers',
    summary: 'High-clarity audio-video surveillance across examination halls ensuring strict test integrity and centralized audit review.',
    challenge: 'Ensuring tamper-proof monitoring across simultaneous exam rooms with synchronized crystal-clear audio and video.',
    solution: 'Deployed Digivision Technologies SATATYA Dome IP cameras and centralized NVRs with role-based live audit streaming.',
    impact: ['100% exam room coverage with synchronized audio', 'Zero disputed examination audits', 'Centralized HQ oversight across centers'],
  },
  {
    id: 'cs-2',
    slug: 'digivision-video-surveillance-earns-the-trust-of-the-department-that-is-responsible-for-securing-the-nation',
    title: 'Digivision Technologies Video Surveillance Earns the Trust of The Department That is Responsible for Securing the Nation',
    path: '/case-studies/digivision-video-surveillance-earns-the-trust-of-the-department-that-is-responsible-for-securing-the-nation/',
    industry: 'Defence & Paramilitary',
    location: 'Strategic Border Installations',
    summary: 'Indigenous STQC-ready surveillance deployment providing round-the-clock perimeter awareness in extreme terrain.',
    challenge: 'Operating reliably in sub-zero temperatures while guaranteeing complete supply-chain cybersecurity.',
    solution: 'Installed Make-in-India Digivision Technologies Ruggedized Bullet and PTZ IR cameras managed via hardened SATATYA VMS.',
    impact: ['100% indigenous cyber-compliant hardware', '24/7 perimeter visibility in harsh weather', 'Instant intrusion alert escalation'],
  },
  {
    id: 'cs-3',
    slug: 'security-video-surveillance-for-prison-department-case-study',
    title: 'Digivision Technologies Security Video Surveillance Solution protects the Prison department against inmate movements',
    path: '/case-studies/security-video-surveillance-for-prison-department-case-study/',
    industry: 'Government',
    location: 'State Correctional Facilities',
    summary: 'Vandal-resistant cameras and continuous failover recording protecting sensitive perimeter and cell-block corridors.',
    challenge: 'Eliminating blind spots across high-security corridors while resisting tampering and physical impact.',
    solution: 'Deployed IK10 vandal-resistant dome cameras with redundant SATATYA enterprise NVRs and tripwire analytics.',
    impact: ['Zero blind spots across perimeter walls', 'N+1 failover recording uptime', 'Sub-second forensic clip retrieval'],
  },
  {
    id: 'cs-4',
    slug: 'surveillance-camera-system-for-diamond-marketplace',
    title: 'A Global Marketplace Ensures Glare-free Diamond Inspections with Digivision Technologies Surveillance Camera System',
    path: '/case-studies/surveillance-camera-system-for-diamond-marketplace/',
    industry: 'BFSI / High-Value Trade',
    location: 'Surat & Mumbai Bourses',
    summary: 'Ultra-high-definition glare-free camera optics capturing fine parcel inspections with complete transaction traceability.',
    challenge: 'Overhead showroom lighting caused severe glare during millimeter-level diamond grading inspections.',
    solution: 'Configured Digivision Technologies WDR-tuned IP Dome cameras calibrated for inspection tables and vault corridors.',
    impact: ['Glare-free 4K inspection recording', '90-day tamper-proof audit retention', 'Integrated vault access correlation'],
  },
  {
    id: 'cs-5',
    slug: 'indias-largest-eyewear-chain-secures-1500-retail-outlets-with-digivision-ip-cameras-and-nvrs',
    title: 'India’s Largest Eyewear Chain Secures 1500+ Retail Outlets with Digivision Technologies IP Cameras and NVRs',
    path: '/case-studies/indias-largest-eyewear-chain-secures-1500-retail-outlets-with-digivision-ip-cameras-and-nvrs/',
    industry: 'Retail',
    location: '1500+ Cities Across India',
    summary: 'Standardized multi-store surveillance connecting 1,500+ retail showrooms to one central corporate monitoring hub.',
    challenge: 'Managing thousands of branch devices over varied broadband links with minimal on-site IT support.',
    solution: 'Rolled out Digivision Technologies Mini Dome cameras and compact NVRs federated under SATATYA SAMAS.',
    impact: ['1500+ outlets monitored centrally', '45% reduction in branch WAN bandwidth', 'Automated NVR health alerts'],
  },
  {
    id: 'cs-6',
    slug: 'enterprise-vms-for-pharmaceutical-case-study',
    title: 'A Leading Pharmaceutical Company Trusts Digivision Technologies SATATYA SAMAS – Enterprise VMS for its Centralized Video Surveillance Requirements',
    path: '/case-studies/enterprise-vms-for-pharmaceutical-case-study/',
    industry: 'Manufacturing / Pharma',
    location: 'Multi-Plant Pharma Campus',
    summary: 'FDA/GMP audit-ready surveillance and cleanroom access integration across R&D labs and manufacturing lines.',
    challenge: 'Meeting strict pharmaceutical compliance audits across multiple cleanrooms, warehouses, and gates.',
    solution: 'Implemented SATATYA SAMAS Enterprise VMS integrated with COSEC access control across all plants.',
    impact: ['Full GMP/audit video traceability', 'Unified camera + door event timeline', 'Zero unplanned VMS downtime'],
  },
];

export const CLIENT_PROJECTS_DATA: ClientProjectItem[] = [
  {
    id: 'cp-otton',
    companyName: 'Otton Technologies Pvt Ltd',
    industry: 'Smart Home Automation & Home Theater',
    location: 'VIP Hills, Jaihind Enclave, Hyderabad',
    statusLabel: 'Project Completed • Ongoing Support',
    projectSummary:
      'Deployed integrated HD IP video surveillance, smart door access control, and structured enterprise networking—backed by continuous technical maintenance and proactive health checks.',
    services: ['IP Video Surveillance', 'Smart Access Control', 'Structured Networking', 'AMC Support'],
    iconKey: 'smart-home',
    accentColor: '#00C8F5',
  },
  {
    id: 'cp-srisri',
    companyName: 'Sri Sri Engineering Enterprises',
    industry: 'Industrial & Welding Supply',
    location: 'IDA Jeedimetla, Hyderabad',
    statusLabel: 'Project Completed • Ongoing Support',
    projectSummary:
      'Implemented multi-zone CCTV monitoring across showroom floors and warehouse bays alongside biometric attendance tracking, with continuous on-site and remote support.',
    services: ['Showroom & Bay CCTV', 'Biometric Attendance', 'NVR Recording', 'AMC Support'],
    iconKey: 'industrial',
    accentColor: '#6CC24A',
  },
  {
    id: 'cp-chowder',
    companyName: 'Sri K Chowder Reddy and Co',
    industry: 'Civil Engineering & Construction',
    location: 'Narsingi, Gandipet, Hyderabad',
    statusLabel: 'Project Completed • Ongoing Support',
    projectSummary:
      'Delivered centralized IP surveillance, workforce time-attendance, and reliable office telecom infrastructure—supported continuously for uninterrupted project operations.',
    services: ['Site & Office CCTV', 'Time-Attendance', 'Telecom & Intercom', 'AMC Support'],
    iconKey: 'civil',
    accentColor: '#E0B65A',
  },
  {
    id: 'cp-sreecraft',
    companyName: 'Sree Craft',
    industry: 'Modular Home Builder & Manufacturing',
    location: 'Dundigal, Hyderabad',
    statusLabel: 'Project Completed • Ongoing Support',
    projectSummary:
      'Installed high-definition factory floor and perimeter surveillance with automated shift attendance across modular production units, backed by dedicated AMC support.',
    services: ['Factory Floor CCTV', 'Workforce Attendance', 'Perimeter Security', 'AMC Support'],
    iconKey: 'manufacturing',
    accentColor: '#38BDF8',
  },
  {
    id: 'cp-satcon',
    companyName: 'Satcon Technologies Private Limited',
    industry: 'Corporate Technology Office',
    location: 'Hyderabad, Telangana',
    statusLabel: 'Project Completed • Ongoing Support',
    projectSummary:
      'Executed multi-zone corporate access control, HD office video surveillance, and structured IT connectivity—maintained through rapid-response continuous technical support.',
    services: ['Biometric Access Control', 'Enterprise IP CCTV', 'Structured Cabling', 'AMC Support'],
    iconKey: 'corporate',
    accentColor: '#0A6BD6',
  },
  {
    id: 'cp-yelement',
    companyName: 'Y-Element Engineering',
    industry: 'Government Tender & Engineering Solutions',
    location: 'India',
    statusLabel: 'Project Completed • Ongoing Support',
    projectSummary:
      'Delivered reliable IP video surveillance, workforce attendance, and structured networking infrastructure for engineering and tender-driven operations—backed by ongoing technical support.',
    services: ['IP Video Surveillance', 'Biometric Attendance', 'Structured Networking', 'AMC Support'],
    iconKey: 'industrial',
    accentColor: '#F59E0B',
  },
  {
    id: 'cp-zenline',
    companyName: 'Zenline Corporate Office',
    industry: 'Metal Construction & Custom Fabrication',
    location: 'Kavuri Hills, Madhapur, Hyderabad',
    statusLabel: 'Project Completed • Ongoing Support',
    projectSummary:
      'Implemented office IP video surveillance, controlled door access, and structured enterprise connectivity for building components and custom fabrication operations—with continuous maintenance and support.',
    services: ['Office IP CCTV', 'Access Control', 'Structured Networking', 'AMC Support'],
    iconKey: 'civil',
    accentColor: '#A855F7',
  },
  {
    id: 'cp-envato',
    companyName: 'Envato Lifestyle',
    industry: 'Lifestyle & Corporate Office',
    location: 'Kakatiya Hills, Madhapur, Hyderabad',
    statusLabel: 'Project Completed • Ongoing Support',
    projectSummary:
      'Deployed HD indoor video surveillance, biometric access and attendance systems, and reliable office networking—supported continuously for smooth day-to-day operations.',
    services: ['Indoor IP CCTV', 'Biometric Access Control', 'Office Networking', 'AMC Support'],
    iconKey: 'corporate',
    accentColor: '#14B8A6',
  },
  {
    id: 'cp-chfw',
    companyName: 'The Commissioner Of Health & Family Welfare',
    industry: 'Government Healthcare Department',
    location: 'Andhra Pradesh',
    statusLabel: 'Project Completed • Ongoing Support',
    projectSummary:
      'Deployed dependable IP video surveillance, biometric attendance, and structured networking solutions for public healthcare administration—backed by continuous technical support.',
    services: ['Video Conferencing','Sound Systems', 'IP Video Surveillance', 'Structured Networking', 'AMC Support'],
    iconKey: 'corporate',
    accentColor: '#22C55E',
  },
];

export const CLIENT_LOGOS = [
  'CP Plus',
  'Hikvision',
  'Prama',
  'Matrix',
  'Honeywell',
  'UniFi',
  'TP-Link',
  'D-Link',
  'CommScope',
];

export const STATS_COUNTERS = [
  { id: 'stat-1', value: '1,000+', label: 'Projects Delivered', icon: 'globe' },
  { id: 'stat-2', value: '60+', label: 'Products', icon: 'handshake' },
  { id: 'stat-3', value: 'Thousands+', label: 'Happy Customers', icon: 'users' },
];

export const MEDIA_HIGHLIGHTS = [
  { id: 'med-3', title: 'Events', path: '/about-us/events/', tag: 'Exhibitions & Expos', badge: 'IFSEC / Secutech' },
  { id: 'med-4', title: 'News', path: '/about-us/newsroom/', tag: 'Press Releases', badge: 'STQC Updates' },
  { id: 'med-5', title: 'Blogs', path: '/blogs/', tag: 'Technical Insights', badge: 'Security & Telecom' },
];

export const INFO_PAGES: Record<string, InfoPageData> = {
  '/partner/become-a-partner/': {
    slug: 'become-a-partner',
    path: '/partner/become-a-partner/',
    breadcrumb: 'Partners » Become a Partner',
    title: 'Become a Digivision Technologies Partner',
    subtitle: 'Grow with a 4,000+ Global Channel Ecosystem Across 50+ Countries',
    category: 'Partners',
    sections: [
      {
        heading: 'Why Partner with Digivision Technologies',
        body: 'Digivision Technologies empowers system integrators, value-added resellers, and regional distributors with high-margin indigenous security and telecom portfolios backed by dedicated pre-sales engineering and training.',
        bullets: [
          'Structured deal registration and partner margin protection',
          'Access to Digivision Technologies LMS technical certifications and live demo labs',
          'Co-marketing collateral, joint customer workshops, and priority RMA support',
        ],
      },
    ],
    cards: [
      { title: 'Authorized Reseller', description: 'Ideal for regional IT & security integrators deploying SMB and mid-market projects.', tag: 'Silver Tier' },
      { title: 'Enterprise Solution Partner', description: 'Designed for multi-site system integrators handling large COSEC and SATATYA rollouts.', tag: 'Gold Tier' },
      { title: 'National Distributor', description: 'High-volume stockists enabling rapid pan-country hardware fulfillment.', tag: 'Platinum Tier' },
    ],
  },
  '/partner/technology-partners/': {
    slug: 'technology-partners',
    path: '/partner/technology-partners/',
    breadcrumb: 'Partners » Technology Partner',
    title: 'Technology Partners & Integrations',
    subtitle: 'Open APIs and Certified Integrations Across HRMS, ERP, Elevator & BMS Platforms',
    category: 'Partners',
    sections: [
      {
        heading: 'Built for Interoperability',
        body: 'Digivision Technologies COSEC, SATATYA, and ETERNITY platforms offer REST APIs, SDKs, ONVIF Profile S/G/T, and native connectors for enterprise software stacks.',
        bullets: ['SAP, Oracle PeopleSoft, Workday & Tally HRMS connectors', 'KONE, Schindler & Otis elevator destination dispatch integration', 'ONVIF & third-party fire alarm / BMS relay compatibility'],
      },
    ],
  },
  '/partner/locate-a-partner/': {
    slug: 'locate-a-partner',
    path: '/partner/locate-a-partner/',
    breadcrumb: 'Partners » Locate a Partner',
    title: 'Locate a Digivision Technologies Partner',
    subtitle: 'Find Certified System Integrators & Distributors Near You',
    category: 'Partners',
    sections: [
      {
        heading: 'Global Partner Footprint',
        body: 'Connect with over 4,000+ certified Digivision Technologies partners across India, Middle East, Africa, Europe, Asia-Pacific, and the Americas for installation and AMC support.',
      },
    ],
    cards: [
      { title: 'Telangana & Andhra Pradesh Hub', description: 'Hyderabad (As Rao Nagar) and East Godavari (Podalada, Razole) — Enterprise Security & Telecom Integrators.', tag: 'South India' },
      { title: 'North & South India Hub', description: 'Delhi NCR, Bengaluru, Chennai, Hyderabad — Government & IT Campus Specialists.', tag: 'India North/South' },
      { title: 'MEA, APAC & Europe Partners', description: 'Dubai, Riyadh, Nairobi, Singapore, London — Certified Global Distributors.', tag: 'International' },
    ],
  },
  '/partner/partner-portal/': {
    slug: 'partner-portal',
    path: '/partner/partner-portal/',
    breadcrumb: 'Partners » Partner Portal',
    title: 'Digivision Technologies Partner Portal',
    subtitle: 'Central Hub for Deal Registration, Price Lists & Marketing Kits',
    category: 'Partners',
    sections: [
      {
        heading: 'Self-Service Partner Resources',
        body: 'Log in to manage active project registrations, download updated technical datasheets, track RMA tickets, and schedule pre-sales solution architecture reviews.',
      },
    ],
  },
  '/support/support-center/': {
    slug: 'support-center',
    path: '/support/support-center/',
    breadcrumb: 'Support » Support Center',
    title: 'Digivision Technologies Technical Support Center',
    subtitle: '24x7 Assistance, RMA Tracking & Remote Troubleshooting',
    category: 'Support',
    sections: [
      {
        heading: 'Multi-Channel Technical Support',
        body: 'Reach Digivision Technologies support engineers via helpline +91 94949 94834 / +91 86888 29129, email support@digivisiontechnologies.com, or live remote diagnostics for rapid resolution.',
        bullets: ['Dedicated escalation matrix for enterprise SLA accounts', 'Hardware warranty and advance replacement tracking', 'Remote firmware verification and configuration health checks'],
      },
    ],
  },
  '/about-us/make-in-india/': {
    slug: 'make-in-india',
    path: '/about-us/make-in-india/',
    breadcrumb: 'About Us » Make in India',
    title: 'Make in India — Indigenous Innovation',
    subtitle: '100% Designed, Engineered & Manufactured in India',
    category: 'About Us',
    sections: [
      {
        heading: 'End-to-End R&D and Manufacturing Excellence',
        body: 'From system architecture and embedded firmware to rigorous quality testing across our Telangana and Andhra Pradesh integration centers, Digivision Technologies builds and deploys solutions with complete supply-chain transparency.',
        bullets: [
          '250+ R&D engineers across hardware, embedded firmware, AI vision, and cloud',
          'Automated SMT lines, burn-in chambers, and ISO-certified quality labs',
          'STQC and IoTSCS-ER compliant cyber-secure architecture',
        ],
      },
    ],
  },
  '/about-us/about-digivision/': {
    slug: 'about-digivision',
    path: '/about-us/about-digivision/',
    breadcrumb: 'About Us » Company Profile',
    title: 'About Digivision Technologies',
    subtitle: 'Over 30+ Years of Engineering Reliable Security and Telecom Solutions',
    category: 'About Us',
    sections: [
      {
        heading: 'Established in 1991',
        body: 'Digivision Technologies is a global leader in Video Surveillance, Access Control, Time-Attendance, and Telecom solutions trusted by over 1 million+ organizations across 50+ countries.',
        bullets: ['Offices in Hyderabad (Telangana) and East Godavari (Andhra Pradesh)', '1,000+ projects delivered across 60+ enterprise security and telecom products'],
      },
    ],
  },
  '/about-us/meet-the-leadership-team/': {
    slug: 'meet-the-leadership-team',
    path: '/about-us/meet-the-leadership-team/',
    breadcrumb: 'About Us » Meet the Team',
    title: 'Meet the Leadership Team',
    subtitle: 'Engineering-Led Vision Driving Global Security & Telecom',
    category: 'About Us',
    sections: [
      {
        heading: 'Leadership Philosophy',
        body: 'Digivision Technologies is led by technologists and industry veterans committed to long-term R&D investment, ethical business practices, and customer-centric engineering.',
      },
    ],
    cards: [
      { title: 'M Shiva Krishna', description: "Chief Executive Officer — Leading Digivision Technologies' vision in security, surveillance, access control, and telecom innovation.", tag: 'CEO' },
      { title: 'Engineering & R&D Leadership', description: 'Leading 250+ engineers across Embedded Systems, Cloud Platforms, and Video AI.', tag: 'R&D' },
      { title: 'Global Sales & Channel Leadership', description: 'Expanding Digivision Technologies footprint across 50+ countries and 4,000+ partner organizations.', tag: 'Global Ops' },
    ],
  },
  '/about-us/career/': {
    slug: 'career',
    path: '/about-us/career/',
    breadcrumb: 'About Us » Career',
    title: 'Careers at Digivision Technologies',
    subtitle: 'Build Indigenous Deep-Tech Products Used by 1M+ Organizations',
    category: 'About Us',
    sections: [
      {
        heading: 'Open Engineering & Business Roles',
        body: 'Join high-ownership teams working on Embedded Linux, Computer Vision, Cloud Microservices, React/TypeScript portals, and Enterprise Telecom.',
      },
    ],
    cards: [
      { title: 'Embedded Firmware Engineer', description: 'C/C++, RTOS, Linux drivers for biometric controllers and IP cameras.', tag: 'Hyderabad / Telangana' },
      { title: 'Full Stack Cloud Developer', description: 'React, Redux, Node.js, and scalable cloud microservices for COSEC VYOM.', tag: 'Hyderabad / AP' },
      { title: 'Pre-Sales Solution Architect', description: 'Design large-scale enterprise CCTV, Access Control, and UC architectures.', tag: 'Mumbai / Delhi' },
    ],
  },
};

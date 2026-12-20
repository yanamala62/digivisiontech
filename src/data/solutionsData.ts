import { SolutionItem, DomainKey } from '../types/site';

interface SolutionSeed {
  slug: string;
  domain: DomainKey;
  title: string;
  subtitle: string;
  iconKey: string;
  summary: string;
  extraParagraph: string;
  offerings: { title: string; body: string; visualKey: string }[];
  diagramNodes: SolutionItem['diagramNodes'];
}

const SEEDS: SolutionSeed[] = [
  // Video Surveillance
  {
    slug: 'parking-management-solution',
    domain: 'video-surveillance',
    title: 'Parking Management',
    subtitle: 'Automated Entry, Exit & Bay Occupancy Monitoring',
    iconKey: 'parking',
    summary:
      'Digivision Technologies Parking Management Solution combines ANPR cameras, boom barriers, and centralized SATATYA VMS analytics to automate vehicle verification, eliminate congestion at gates, and maintain auditable entry/exit logs.',
    extraParagraph:
      'Administrators gain real-time occupancy dashboards, instant VIP/whitelist gate opening, and seamless integration with COSEC Access Control credentials.',
    offerings: [
      {
        title: 'Automated Boom Barrier & ANPR Triggering',
        body: 'Recognize license plates in under a second across day and night conditions and trigger barrier relays automatically for registered vehicles.',
        visualKey: 'anpr',
      },
      {
        title: 'Centralized Multi-Zone Parking Console',
        body: 'Track slot availability across basement, visitor, and fleet zones from one browser-based dashboard with instant alerts on unauthorized parking.',
        visualKey: 'central',
      },
    ],
    diagramNodes: [
      { id: 'n1', label: 'ANPR IP Camera', sublabel: 'Gate Capture', layer: 'edge' },
      { id: 'n2', label: 'COSEC Controller', sublabel: 'Barrier & RFID Relay', layer: 'controller' },
      { id: 'n3', label: 'SATATYA SAMAS', sublabel: 'Plate Analytics & Logs', layer: 'server' },
      { id: 'n4', label: 'Security Desk', sublabel: 'Live Bay Console', layer: 'client' },
    ],
  },
  {
    slug: 'weighbridge-monitoring-solution',
    domain: 'video-surveillance',
    title: 'Weighbridge Integration',
    subtitle: 'Tamper-Proof Weight Stamp & Video Evidence',
    iconKey: 'weighbridge',
    summary:
      'Digivision Technologies Weighbridge Monitoring links industrial weight indicators directly with IP cameras and NVR channels to overlay exact weight, vehicle number, and timestamp directly onto recorded footage.',
    extraParagraph:
      'Prevent pilferage and billing discrepancies across mines, cement plants, logistics hubs, and manufacturing gates with automated snapshot audit trails.',
    offerings: [
      {
        title: 'Live Weight Overlay & Snapshot Capture',
        body: 'Capture front, rear, and cabin camera feeds synchronously whenever a vehicle stabilizes on the weighbridge platform.',
        visualKey: 'weighbridge',
      },
      {
        title: 'ERP & Audit Report Export',
        body: 'Export signed video clips and CSV/PDF weighment records directly to plant ERP and compliance teams.',
        visualKey: 'reports',
      },
    ],
    diagramNodes: [
      { id: 'n1', label: 'Weighbridge Indicator', sublabel: 'RS232 / TCP Data', layer: 'edge' },
      { id: 'n2', label: 'Dome & Bullet Cams', sublabel: 'Multi-Angle Video', layer: 'controller' },
      { id: 'n3', label: 'SATATYA NVR / VMS', sublabel: 'OSD Weight Burn-In', layer: 'server' },
      { id: 'n4', label: 'Plant ERP & Audit', sublabel: 'Clip + Slip Archive', layer: 'client' },
    ],
  },
  {
    slug: 'perimeter-security-solution',
    domain: 'video-surveillance',
    title: 'Perimeter Security',
    subtitle: 'Proactive Intrusion Detection for Critical Boundaries',
    iconKey: 'perimeter',
    summary:
      'Digivision Technologies Perimeter Security protects expansive industrial campuses, substations, and defense facilities using intelligent tripwire, intrusion, and loitering analytics paired with automated hooter and lighting triggers.',
    extraParagraph:
      'Reduce false alarms caused by weather or animals while empowering guard posts with instant event popups and PTZ auto-tracking.',
    offerings: [
      {
        title: 'Virtual Fence & Line-Crossing Analytics',
        body: 'Define multi-zone virtual perimeters with scheduled arming rules and instant real-time escalation to security control rooms.',
        visualKey: 'perimeter',
      },
      {
        title: 'PTZ Auto-Tracking & Deterrence',
        body: 'Automatically slew high-zoom PTZ cameras toward triggered fence zones and activate deterrence sirens or floodlights.',
        visualKey: 'ptz',
      },
    ],
    diagramNodes: [
      { id: 'n1', label: 'Perimeter Bullet & PTZ', sublabel: 'IR Night Vision', layer: 'edge' },
      { id: 'n2', label: 'IO Alarm Relay', sublabel: 'Hooter & Floodlight', layer: 'controller' },
      { id: 'n3', label: 'SATATYA VMS Engine', sublabel: 'Tripwire & Intrusion', layer: 'server' },
      { id: 'n4', label: 'Command Center', sublabel: 'Instant Event Popup', layer: 'client' },
    ],
  },
  {
    slug: 'access-control-integration-solution',
    domain: 'video-surveillance',
    title: 'Integration with Access Control',
    subtitle: 'Unified Video & Door Event Verification',
    iconKey: 'integration',
    summary:
      'Link Digivision Technologies Video Surveillance with COSEC Access Control to pair every door punch, forced-entry alert, or tailgating event with synchronized video playback.',
    extraParagraph:
      'Operators verify cardholder identity visually from one unified screen and trigger remote door overrides during emergencies.',
    offerings: [
      {
        title: 'Event-Tagged Video Bookmarks',
        body: 'Click any access denied, door forced, or invalid credential event to jump straight to pre- and post-event camera footage.',
        visualKey: 'integration',
      },
      {
        title: 'Single-Pane Security Monitoring',
        body: 'Combine live camera tiles with live access logs and remote door unlock controls for SOC operators.',
        visualKey: 'central',
      },
    ],
    diagramNodes: [
      { id: 'n1', label: 'COSEC Door Controller', sublabel: 'Biometric & RFID', layer: 'edge' },
      { id: 'n2', label: 'Door Dome Camera', sublabel: 'Pre/Post Buffer', layer: 'controller' },
      { id: 'n3', label: 'Unified VMS + COSEC', sublabel: 'Event Correlation', layer: 'server' },
      { id: 'n4', label: 'SOC Operator Console', sublabel: 'Verify & Override', layer: 'client' },
    ],
  },
  {
    slug: 'automatic-number-plate-recognition',
    domain: 'video-surveillance',
    title: 'Automatic Number Plate Recognition',
    subtitle: 'High-Accuracy License Plate Capture & Watchlists',
    iconKey: 'anpr',
    summary:
      'Digivision Technologies ANPR automatically captures, parses, and indexes vehicle number plates in real time across highways, toll plazas, campuses, and corporate gates.',
    extraParagraph:
      'Search historical vehicle movements in seconds and trigger instant blacklist or VIP notifications via SMS, email, and VMS alerts.',
    offerings: [
      {
        title: 'Real-Time OCR & Whitelist/Blacklist Rules',
        body: 'High-speed shutter cameras capture sharp plates under headlight glare, triggering automated gate actions or security alerts.',
        visualKey: 'anpr',
      },
      {
        title: 'Forensic Plate Search & Analytics',
        body: 'Filter hours of traffic by partial plate number, lane, direction, or timestamp with instant snapshot export.',
        visualKey: 'reports',
      },
    ],
    diagramNodes: [
      { id: 'n1', label: 'ANPR Shutter Camera', sublabel: 'IR Glare Filter', layer: 'edge' },
      { id: 'n2', label: 'Edge / VMS OCR', sublabel: 'Plate Extraction', layer: 'controller' },
      { id: 'n3', label: 'Watchlist Database', sublabel: 'VIP / Blacklist Match', layer: 'server' },
      { id: 'n4', label: 'Gate & Security UI', sublabel: 'Live Alerts & Search', layer: 'client' },
    ],
  },
  {
    slug: 'centralized-video-surveillance-solution',
    domain: 'video-surveillance',
    title: 'Centralized Video Surveillance',
    subtitle: 'Enterprise Multi-Site Monitoring with SATATYA SAMAS',
    iconKey: 'central',
    summary:
      'Monitor thousands of IP cameras and distributed NVRs across branches, warehouses, and retail stores from one resilient, failover-ready centralized VMS.',
    extraParagraph:
      'Built on adaptive streaming and role-based access control, Digivision Technologies SAMAS optimizes WAN bandwidth while guaranteeing zero video loss.',
    offerings: [
      {
        title: 'Multi-Site Federation & N+1 Failover',
        body: 'Connect regional NVRs seamlessly to a central management server with automatic failover recording and health diagnostics.',
        visualKey: 'central',
      },
      {
        title: 'Interactive E-Maps & Video Walls',
        body: 'Navigate floorplans and multi-city GIS maps with live camera status indicators and instant video wall routing.',
        visualKey: 'scalability',
      },
    ],
    diagramNodes: [
      { id: 'n1', label: 'Branch IP Cameras', sublabel: 'Multi-Location Sites', layer: 'edge' },
      { id: 'n2', label: 'Edge SATATYA NVRs', sublabel: 'Local Redundant Store', layer: 'controller' },
      { id: 'n3', label: 'SATATYA SAMAS Core', sublabel: 'Central VMS + Failover', layer: 'server' },
      { id: 'n4', label: 'HQ Video Wall', sublabel: 'E-Maps & Web Client', layer: 'client' },
    ],
  },

  // Access Control
  {
    slug: 'access-control-solution',
    domain: 'access-control',
    title: 'New-age Access Control',
    subtitle: 'for Enterprises',
    iconKey: 'access',
    summary:
      'Available as an on-premise as well as an on-cloud solution, Digivision Technologies offers an adaptive, modular, and scalable Access Control solution designed to meet the access control needs of organizations of any size, location, layout, and operating hours. With features like Anti-Passback, 2-Person rule, First-In User, Blocked Users, Door Auto Re-lock, Guard Tour, Man-Trap, and Smart Card-based Identification, Digivision Technologies Access Control Solution ensures foolproof security for physical assets and personnel safety.',
    extraParagraph:
      'Digivision Technologies’ comprehensive access control solution combines flexible software and durable hardware, ensuring flawless authentication and authorization across up to 65,000 devices and 1,000,000 users.',
    offerings: [
      {
        title: 'User, Zone, and Time-based Access Control',
        body: 'Exercise precise control over who can enter specific Access Zones and when, enforcing strict departmental boundaries and time-based policies.',
        visualKey: 'zones',
      },
      {
        title: 'Higher Scalability and Reliability',
        body: 'Cutting-edge IP-based architecture reduces wiring complexity and scales effortlessly up to 65,000 devices and 1,000,000 users.',
        visualKey: 'scalability',
      },
      {
        title: 'Advanced Access Control Features for Sensitive Areas',
        body: 'Safeguard critical infrastructure with First-In User, 2-Person Rule, Dead-man Zone, Anti-Passback, and Man-Trap interlocks.',
        visualKey: 'security',
      },
      {
        title: 'Instant Notifications on Exceptions',
        body: 'Receive real-time WhatsApp, SMS, and Email notifications on access policy violations, tailgating, or forced door alarms.',
        visualKey: 'alerts',
      },
      {
        title: 'Integration with Fire Alarm and Video Surveillance',
        body: 'Open platform integration automatically unlocks all emergency exit doors on fire triggers and records synchronized surveillance clips.',
        visualKey: 'integration',
      },
    ],
    diagramNodes: [
      { id: 'n1', label: 'COSEC Door Controllers', sublabel: 'Face / Finger / RFID / BLE', layer: 'edge' },
      { id: 'n2', label: 'COSEC PANEL200P', sublabel: 'IP Zone & Interlock Hub', layer: 'controller' },
      { id: 'n3', label: 'COSEC CENTRA / VYOM', sublabel: 'On-Premise or Cloud Core', layer: 'server' },
      { id: 'n4', label: 'Admin & Security Apps', sublabel: 'Live Alerts & Reports', layer: 'client' },
    ],
  },
  {
    slug: 'elevator-access-control-solution',
    domain: 'access-control',
    title: 'Elevator Access Control',
    subtitle: 'Floor-Level Biometric & Card Authorization',
    iconKey: 'elevator',
    summary:
      'Restrict elevator travel to authorized floors only by integrating COSEC door controllers and IO800 expansion modules with elevator control panels.',
    extraParagraph:
      'Ideal for multi-tenant corporate towers, luxury apartments, R&D labs, and hotels requiring floor-by-floor visitor and employee segregation.',
    offerings: [
      {
        title: 'Dynamic Floor Permissions per User',
        body: 'Assign floor access schedules by employee role or visitor pass so unauthorized buttons remain disabled inside the cabin.',
        visualKey: 'elevator',
      },
      {
        title: 'Fire Mode & VIP Bypass Support',
        body: 'Automatically release floor locks during fire emergencies and support VIP direct-floor call overrides.',
        visualKey: 'security',
      },
    ],
    diagramNodes: [
      { id: 'n1', label: 'Cabin Reader / Controller', sublabel: 'Face / Card / Mobile', layer: 'edge' },
      { id: 'n2', label: 'COSEC ARC IO800', sublabel: 'Floor Relay Matrix', layer: 'controller' },
      { id: 'n3', label: 'COSEC Server', sublabel: 'Floor Policy Rules', layer: 'server' },
      { id: 'n4', label: 'Elevator Panel', sublabel: 'Authorized Floor Buttons', layer: 'client' },
    ],
  },
  {
    slug: 'single-location-access-control-solution',
    domain: 'access-control',
    title: 'Access Control for Single Location',
    subtitle: 'Cost-Effective Security for SMBs & Branch Offices',
    iconKey: 'single-location',
    summary:
      'Tailored for single-site offices, clinics, and retail stores seeking enterprise-grade biometric access control without heavy server infrastructure.',
    extraParagraph:
      'Deploy with COSEC VYOM cloud or embedded panel management for rapid setup, mobile credentials, and instant attendance synchronization.',
    offerings: [
      {
        title: 'Zero-Server Cloud or Panel Deployment',
        body: 'Start with a single door and expand seamlessly over PoE+ Ethernet without complex dedicated IT server rooms.',
        visualKey: 'scalability',
      },
      {
        title: 'Unified Access + Attendance Logs',
        body: 'Use the exact same entry punches for both door security and automated daily attendance tracking.',
        visualKey: 'zones',
      },
    ],
    diagramNodes: [
      { id: 'n1', label: 'COSEC PATH / ARGO', sublabel: 'PoE+ Door Device', layer: 'edge' },
      { id: 'n2', label: 'EM Lock & Exit Switch', sublabel: 'Door Hardware', layer: 'controller' },
      { id: 'n3', label: 'COSEC VYOM Cloud', sublabel: 'Zero-Server Management', layer: 'server' },
      { id: 'n4', label: 'HR & Admin Browser', sublabel: 'Instant Logs & Alerts', layer: 'client' },
    ],
  },
  {
    slug: 'visitor-management-solution',
    domain: 'access-control',
    title: 'Visitor Management',
    subtitle: 'Pre-Registration, QR Passes & Host Approvals',
    iconKey: 'visitor',
    summary:
      'Digitize lobby security with host-approved visitor pre-registration, ID scanning, QR/RFID temporary passes, and real-time overstay alerts.',
    extraParagraph:
      'Eliminate paper logbooks while ensuring visitors can only access approved zones during their scheduled meeting window.',
    offerings: [
      {
        title: 'Self-Service Kiosk & QR Pass Entry',
        body: 'Visitors check in swiftly with pre-approved QR codes or reception badge printing with photo and NDA capture.',
        visualKey: 'visitor',
      },
      {
        title: 'Host Notifications & Overstay Tracking',
        body: 'Notify hosts instantly on arrival and alert security if a visitor exceeds permitted premises duration.',
        visualKey: 'alerts',
      },
    ],
    diagramNodes: [
      { id: 'n1', label: 'Reception / Kiosk', sublabel: 'ID Scan & QR Print', layer: 'edge' },
      { id: 'n2', label: 'Turnstile / Lobby Door', sublabel: 'QR & RFID Verification', layer: 'controller' },
      { id: 'n3', label: 'COSEC Visitor Module', sublabel: 'Host Approval Engine', layer: 'server' },
      { id: 'n4', label: 'Host & Security App', sublabel: 'Live Visitor Muster', layer: 'client' },
    ],
  },
  {
    slug: 'data-centre-access-control-solution',
    domain: 'access-control',
    title: 'Data Centre Access Control',
    subtitle: 'Multi-Layer Man-Trap & Dual-Custody Security',
    iconKey: 'datacenter',
    summary:
      'Protect mission-critical server halls and rack cages with multi-factor biometrics, Man-Trap interlocking doors, 2-Person rules, and real-time audit compliance.',
    extraParagraph:
      'Every entry into sensitive server cages is logged with dual authentication and correlated video evidence for ISO 27001 and SOC 2 audits.',
    offerings: [
      {
        title: 'Man-Trap & 2-Person Custody Rules',
        body: 'Enforce airlock door interlocking and require two authorized engineers simultaneously to unlock high-security cages.',
        visualKey: 'security',
      },
      {
        title: 'Dead-Man Zone & Anti-Passback',
        body: 'Prevent badge sharing and monitor lone technicians inside restricted server zones with automated safety timers.',
        visualKey: 'zones',
      },
    ],
    diagramNodes: [
      { id: 'n1', label: 'Dual Biometric Readers', sublabel: 'Face + Card / Finger', layer: 'edge' },
      { id: 'n2', label: 'Man-Trap Interlock', sublabel: '2-Person Rule Relay', layer: 'controller' },
      { id: 'n3', label: 'COSEC CENTRA Core', sublabel: 'Audit & Compliance', layer: 'server' },
      { id: 'n4', label: 'DCIM & Security Desk', sublabel: 'Zone Headcount View', layer: 'client' },
    ],
  },
  {
    slug: 'video-surveillance-integration-solution',
    domain: 'access-control',
    title: 'Integration with Video Surveillance',
    subtitle: 'Visual Verification for Every Access Event',
    iconKey: 'integration',
    summary:
      'Connect COSEC Access Control seamlessly with SATATYA VMS or third-party ONVIF cameras to attach live snapshots and video clips to every door event.',
    extraParagraph:
      'Security teams spot tailgating, unauthorized badge usage, and door-ajar incidents immediately from one unified workspace.',
    offerings: [
      {
        title: 'Live Popups on Access Exceptions',
        body: 'Trigger camera popups automatically whenever an invalid badge, forced door, or duress PIN is detected.',
        visualKey: 'integration',
      },
      {
        title: 'Synchronized Event Audit Trail',
        body: 'Review biometric logs alongside timestamped video clips during incident investigations.',
        visualKey: 'reports',
      },
    ],
    diagramNodes: [
      { id: 'n1', label: 'COSEC Reader', sublabel: 'Access Event Trigger', layer: 'edge' },
      { id: 'n2', label: 'IP Camera Stream', sublabel: 'ONVIF / SATATYA', layer: 'controller' },
      { id: 'n3', label: 'COSEC + VMS Bridge', sublabel: 'Snapshot & Clip Link', layer: 'server' },
      { id: 'n4', label: 'Unified Control UI', sublabel: 'Visual Audit Playback', layer: 'client' },
    ],
  },

  // Time-Attendance
  {
    slug: 'time-attendance-solution',
    domain: 'time-attendance',
    title: 'Time-Attendance',
    subtitle: 'Automated Workforce Tracking & Payroll Integration',
    iconKey: 'attendance',
    summary:
      'Digivision Technologies COSEC Time-Attendance automates shift scheduling, overtime calculation, leave workflows, and biometric attendance capture across distributed branches.',
    extraParagraph:
      'Eliminate manual timesheet errors and export clean attendance data directly to SAP, Tally, PeopleSoft, and custom HRMS/payroll platforms.',
    offerings: [
      {
        title: 'Flexible Shifts, Policies & Overtime Rules',
        body: 'Configure rotating shifts, grace periods, late-mark deductions, comp-off rules, and multi-location holiday calendars effortlessly.',
        visualKey: 'attendance',
      },
      {
        title: 'Seamless HRMS & Payroll Integration',
        body: 'Sync attendance summaries via REST APIs, database views, or scheduled exports directly into enterprise payroll engines.',
        visualKey: 'reports',
      },
    ],
    diagramNodes: [
      { id: 'n1', label: 'Biometric & Mobile Punch', sublabel: 'ARGO / VEGA / APTA App', layer: 'edge' },
      { id: 'n2', label: 'Real-Time Push Engine', sublabel: 'HTTPS Data Sync', layer: 'controller' },
      { id: 'n3', label: 'COSEC Time-Attendance', sublabel: 'Shifts, Leave & OT Rules', layer: 'server' },
      { id: 'n4', label: 'Payroll & HRMS API', sublabel: 'SAP / Tally / Workday', layer: 'client' },
    ],
  },
  {
    slug: 'cafeteria-management-solution',
    domain: 'time-attendance',
    title: 'Cafeteria Management',
    subtitle: 'Cashless Meal Vouchers & Subsidy Tracking',
    iconKey: 'cafeteria',
    summary:
      'Streamline corporate and factory canteens with biometric or RFID meal verification, prepaid/postpaid balances, and automated payroll deductions.',
    extraParagraph:
      'Prevent duplicate meal claims, forecast daily catering demand accurately, and support multi-vendor menu counters.',
    offerings: [
      {
        title: 'Biometric Cashless Meal Dispensing',
        body: 'Employees tap card or face at canteen terminals to print meal tokens instantly with zero cash handling.',
        visualKey: 'cafeteria',
      },
      {
        title: 'Subsidy & Vendor Settlement Reports',
        body: 'Automate employer meal subsidies and monthly vendor billing summaries across shifts.',
        visualKey: 'reports',
      },
    ],
    diagramNodes: [
      { id: 'n1', label: 'Canteen Terminal + Printer', sublabel: 'Face / RFID Tap', layer: 'edge' },
      { id: 'n2', label: 'Meal Quota Check', sublabel: 'Shift & Menu Validation', layer: 'controller' },
      { id: 'n3', label: 'COSEC Cafeteria Core', sublabel: 'Subsidy & Balance Ledger', layer: 'server' },
      { id: 'n4', label: 'Payroll & Vendor Portal', sublabel: 'Automated Billing', layer: 'client' },
    ],
  },
  {
    slug: 'job-processing-and-costing-solution',
    domain: 'time-attendance',
    title: 'Job Processing and Costing',
    subtitle: 'Track Labor Hours & Costs per Project or Work Order',
    iconKey: 'job-costing',
    summary:
      'Measure exact man-hours spent across shop-floor jobs, manufacturing batches, or client projects using barcode/RFID terminal punches.',
    extraParagraph:
      'Gain accurate unit labor costing, identify production bottlenecks, and compare estimated vs. actual job hours in real time.',
    offerings: [
      {
        title: 'Job-Code Punching at Shop-Floor Terminals',
        body: 'Operators select active job codes at COSEC devices to log task start, pause, and completion durations accurately.',
        visualKey: 'job-costing',
      },
      {
        title: 'Project Profitability & Efficiency Dashboards',
        body: 'Break down direct labor cost per batch, department, and shift for ERP cost accounting.',
        visualKey: 'reports',
      },
    ],
    diagramNodes: [
      { id: 'n1', label: 'Shop-Floor Terminal', sublabel: 'Job Code + Biometric', layer: 'edge' },
      { id: 'n2', label: 'Work Order Tracker', sublabel: 'Start / Stop Timestamps', layer: 'controller' },
      { id: 'n3', label: 'COSEC Costing Engine', sublabel: 'Rate & Hour Rollup', layer: 'server' },
      { id: 'n4', label: 'Finance & ERP Reports', sublabel: 'Batch Cost Analytics', layer: 'client' },
    ],
  },
  {
    slug: 'field-visit-management-solution',
    domain: 'time-attendance',
    title: 'Field Visit Management',
    subtitle: 'GPS Geo-Fenced Check-Ins for Mobile Teams',
    iconKey: 'field-visit',
    summary:
      'Empower sales, service, and field engineers to mark geo-tagged attendance and client visit check-ins directly from the COSEC APTA mobile app.',
    extraParagraph:
      'Managers track real-time field route logs, client visit timestamps, and travel mileage reimbursements from one unified portal.',
    offerings: [
      {
        title: 'GPS Geo-Fencing & Selfie Verification',
        body: 'Verify field staff check-ins within designated client site coordinates with instant GPS coordinates.',
        visualKey: 'mobile',
      },
      {
        title: 'Visit History & Expense Audits',
        body: 'Generate route summaries and verified client visit logs for transparent field team operations.',
        visualKey: 'reports',
      },
    ],
    diagramNodes: [
      { id: 'n1', label: 'COSEC APTA Mobile', sublabel: 'GPS + Geo-Fence Punch', layer: 'edge' },
      { id: 'n2', label: 'Encrypted Cloud Sync', sublabel: 'Location & Time Stamp', layer: 'controller' },
      { id: 'n3', label: 'COSEC Field Module', sublabel: 'Route & Visit Logs', layer: 'server' },
      { id: 'n4', label: 'Manager Dashboard', sublabel: 'Live Map & Approvals', layer: 'client' },
    ],
  },
  {
    slug: 'cosec-mobile-app-for-attendance-solution',
    domain: 'time-attendance',
    title: 'Mobile Application Solution',
    subtitle: 'COSEC APTA: Attendance, Leave & BLE Door Access',
    iconKey: 'mobile',
    summary:
      'Put attendance, shift schedules, leave approvals, and smartphone Bluetooth door unlocking into every employee’s pocket with COSEC APTA.',
    extraParagraph:
      'Supports iOS and Android with real-time push notifications, punch regularization requests, and manager approval workflows.',
    offerings: [
      {
        title: 'Touchless BLE Smartphone Door Entry',
        body: 'Unlock COSEC doors using encrypted Bluetooth Low Energy credentials without carrying physical RFID cards.',
        visualKey: 'mobile',
      },
      {
        title: 'On-the-Go Leave & Shift Approvals',
        body: 'Employees apply for leave or regularization in seconds while managers approve with one tap.',
        visualKey: 'attendance',
      },
    ],
    diagramNodes: [
      { id: 'n1', label: 'COSEC APTA App', sublabel: 'iOS / Android + BLE', layer: 'edge' },
      { id: 'n2', label: 'ARGO / ATOM Reader', sublabel: 'Encrypted BLE Handshake', layer: 'controller' },
      { id: 'n3', label: 'COSEC Server / Cloud', sublabel: 'ESS & Push Engine', layer: 'server' },
      { id: 'n4', label: 'HR & Manager Portal', sublabel: 'Instant Sync', layer: 'client' },
    ],
  },
  {
    slug: 'employee-self-service-solution',
    domain: 'time-attendance',
    title: 'Employee Self Service',
    subtitle: 'Web & Mobile Portal for Transparent Workforce Ops',
    iconKey: 'ess',
    summary:
      'Reduce HR administrative overhead by letting employees view daily punches, leave balances, shift rosters, and overtime logs through a dedicated self-service portal.',
    extraParagraph:
      'Multi-level approval hierarchies automate leave, outdoor duty, and shift-swap workflows with complete audit visibility.',
    offerings: [
      {
        title: 'Self-Service Attendance & Leave Balances',
        body: 'Real-time visibility into monthly attendance calendars, accrued leave balances, and holiday lists.',
        visualKey: 'attendance',
      },
      {
        title: 'Configurable Multi-Level Approval Matrix',
        body: 'Route requests automatically through team leads, department heads, and HR with email/mobile alerts.',
        visualKey: 'reports',
      },
    ],
    diagramNodes: [
      { id: 'n1', label: 'Employee Web / App', sublabel: 'Leave & Punch Request', layer: 'edge' },
      { id: 'n2', label: 'Approval Workflow', sublabel: 'Manager Escalation', layer: 'controller' },
      { id: 'n3', label: 'COSEC ESS Engine', sublabel: 'Policy & Balance Check', layer: 'server' },
      { id: 'n4', label: 'Payroll Sync', sublabel: 'Approved Timesheets', layer: 'client' },
    ],
  },
  {
    slug: 'contract-workers-management-solution',
    domain: 'time-attendance',
    title: 'Contracts Worker Management',
    subtitle: 'Compliance, Safety Gate Passes & Contractor Billing',
    iconKey: 'contractor',
    summary:
      'Manage third-party contractors, daily wage workers, safety induction validity, and contractor-wise attendance billing across plants and construction sites.',
    extraParagraph:
      'Automatically block gate entry when safety passes or statutory compliance documents expire, protecting organizations from regulatory risk.',
    offerings: [
      {
        title: 'Statutory & Safety Pass Enforcement',
        body: 'Link labor licenses, ESIC/PF records, and safety training expiry dates directly to turnstile access permissions.',
        visualKey: 'security',
      },
      {
        title: 'Contractor-Wise Man-Day Billing',
        body: 'Reconcile contractor invoices effortlessly with verified biometric shift and overtime counts.',
        visualKey: 'reports',
      },
    ],
    diagramNodes: [
      { id: 'n1', label: 'Plant Turnstile + Biometric', sublabel: 'Worker Check-In', layer: 'edge' },
      { id: 'n2', label: 'Compliance Gate Check', sublabel: 'Pass & Safety Expiry', layer: 'controller' },
      { id: 'n3', label: 'COSEC Contractor Hub', sublabel: 'Vendor & Shift Tally', layer: 'server' },
      { id: 'n4', label: 'HR & Procurement', sublabel: 'Verified Vendor Invoices', layer: 'client' },
    ],
  },

  // Telecom
  {
    slug: 'fixed-media-gateways',
    domain: 'telecom',
    title: 'Fixed Media Gateways',
    subtitle: 'Seamless Legacy PSTN, PRI & FXS/FXO to VoIP Bridging',
    iconKey: 'gateway',
    summary:
      'Digivision Technologies SETU Fixed Media Gateways connect legacy analog trunks, phones, and PRI lines to modern IP-PBXs and SIP trunks without replacing existing cabling.',
    extraParagraph:
      'Designed for high voice clarity, least-cost routing, and survivability across corporate offices and service providers.',
    offerings: [
      {
        title: 'SIP to FXO/FXS/PRI Conversion',
        body: 'Bridge existing analog extensions and ISDN PRI trunks cleanly onto VoIP networks with T.38 fax and caller ID support.',
        visualKey: 'telecom',
      },
      {
        title: 'Least-Cost Routing & Failover',
        body: 'Route calls dynamically over the lowest-cost trunk with automatic fallback during ISP outages.',
        visualKey: 'scalability',
      },
    ],
    diagramNodes: [
      { id: 'n1', label: 'PSTN / PRI / Analog', sublabel: 'Legacy Trunks & Phones', layer: 'edge' },
      { id: 'n2', label: 'Digivision SETU Gateway', sublabel: 'SIP <-> TDM Media Bridge', layer: 'controller' },
      { id: 'n3', label: 'IP-PBX / SIP Trunk', sublabel: 'Core Call Routing', layer: 'server' },
      { id: 'n4', label: 'Enterprise Endpoints', sublabel: 'IP Phones & Softphones', layer: 'client' },
    ],
  },
  {
    slug: 'hybrid-communication-solution',
    domain: 'telecom',
    title: 'Hybrid Communication',
    subtitle: 'Blend Analog, TDM, GSM & IP Telephony in One System',
    iconKey: 'hybrid',
    summary:
      'Digivision Technologies ETERNITY Hybrid IP-PBX platforms let organizations transition to IP telephony at their own pace while preserving existing analog and digital desk phones.',
    extraParagraph:
      'Unified dial plans, voicemail-to-email, and mobile softphone extensions run concurrently on a single modular chassis.',
    offerings: [
      {
        title: 'Modular Universal Slot Architecture',
        body: 'Mix FXS, FXO, PRI, GSM/4G, and IP trunks in one chassis tailored to branch or HQ capacity.',
        visualKey: 'telecom',
      },
      {
        title: 'Zero-Disruption IP Migration',
        body: 'Add SIP extensions and remote branches incrementally while keeping reliable analog phones operational.',
        visualKey: 'scalability',
      },
    ],
    diagramNodes: [
      { id: 'n1', label: 'Analog + IP + Mobile', sublabel: 'Mixed Endpoints', layer: 'edge' },
      { id: 'n2', label: 'ETERNITY IP-PBX', sublabel: 'Hybrid Switching Matrix', layer: 'controller' },
      { id: 'n3', label: 'PRI / SIP / 4G Trunks', sublabel: 'Multi-Network Uplinks', layer: 'server' },
      { id: 'n4', label: 'Branch & HQ Teams', sublabel: 'Unified Dial Plan', layer: 'client' },
    ],
  },
  {
    slug: 'universal-media-gateway-solution',
    domain: 'telecom',
    title: 'Universal Media Gateway',
    subtitle: 'Any-to-Any Network Interoperability with SARVAM UMG',
    iconKey: 'umg',
    summary:
      'SARVAM UMG acts as an intelligent universal media gateway interconnecting GSM/LTE, PRI, T1/E1, FXO, FXS, and SIP networks with smart routing.',
    extraParagraph:
      'Engineered for contact centers, multi-carrier enterprises, and legacy PBX modernization with rack-mount reliability.',
    offerings: [
      {
        title: 'All-in-One Any-to-Any Bridging',
        body: 'Eliminate standalone gateway boxes by consolidating TDM, wireless, and VoIP interfaces into one chassis.',
        visualKey: 'telecom',
      },
      {
        title: 'Intelligent CLI & LCR Routing',
        body: 'Optimize telecom spend with time-based, prefix-based, and port-rotation routing rules.',
        visualKey: 'reports',
      },
    ],
    diagramNodes: [
      { id: 'n1', label: 'SIP / VoIP Trunks', sublabel: 'Cloud & On-Premise', layer: 'edge' },
      { id: 'n2', label: 'SARVAM UMG Chassis', sublabel: 'Transcoding & Routing', layer: 'controller' },
      { id: 'n3', label: 'PRI / GSM / FXS Ports', sublabel: 'Carrier Diversity', layer: 'server' },
      { id: 'n4', label: 'Call Center / PBX', sublabel: 'High-Availability Voice', layer: 'client' },
    ],
  },
  {
    slug: 'multi-location-communication-solution',
    domain: 'telecom',
    title: 'Multi-location Communication',
    subtitle: 'Connect Distributed Branches Under One Dial Plan',
    iconKey: 'multi-location',
    summary:
      'Unite headquarters, regional offices, factories, and warehouses with 4-digit inter-branch extension dialing and centralized call routing.',
    extraParagraph:
      'Route inter-office calls over existing IP/MPLS links at zero toll cost with centralized voicemail and automated failover.',
    offerings: [
      {
        title: 'Peer-to-Peer & Hub-Spoke SIP Networking',
        body: 'Dial colleagues across cities by simple extension number with transparent caller ID and call transfer.',
        visualKey: 'telecom',
      },
      {
        title: 'Local PSTN Survivability',
        body: 'Each branch retains local trunk backup so calls never drop even if the central WAN link goes down.',
        visualKey: 'scalability',
      },
    ],
    diagramNodes: [
      { id: 'n1', label: 'Branch Offices', sublabel: 'Local IP-PBX / Gateways', layer: 'edge' },
      { id: 'n2', label: 'MPLS / VPN Backbone', sublabel: 'Encrypted SIP Trunks', layer: 'controller' },
      { id: 'n3', label: 'HQ ETERNITY Core', sublabel: 'Central Dial Plan', layer: 'server' },
      { id: 'n4', label: 'Global Extensions', sublabel: 'Zero-Toll Calling', layer: 'client' },
    ],
  },
  {
    slug: 'business-unified-communication-solution',
    domain: 'telecom',
    title: 'Unified Communication',
    subtitle: 'Voice, Presence, Conferencing & Collaboration',
    iconKey: 'uc',
    summary:
      'SARVAM UCS unifies desk phones, mobile softphones, audio conferencing, presence status, and corporate directories into one cohesive communication hub.',
    extraParagraph:
      'Boost team responsiveness with multi-party conferences, auto-attendant IVR, and unified messaging across devices.',
    offerings: [
      {
        title: 'One Number Across Desk & Mobile',
        body: 'Ring desk phone and VARTA softphone simultaneously so critical customer calls are never missed.',
        visualKey: 'mobile',
      },
      {
        title: 'Built-in Conferencing & Auto-Attendant',
        body: 'Host instant multi-party audio bridges and intelligent multi-level IVR call routing.',
        visualKey: 'telecom',
      },
    ],
    diagramNodes: [
      { id: 'n1', label: 'SPARSH IP Phones', sublabel: 'HD Desk Endpoints', layer: 'edge' },
      { id: 'n2', label: 'SARVAM UCS Server', sublabel: 'Presence, IVR & Bridge', layer: 'controller' },
      { id: 'n3', label: 'Corporate LDAP / CRM', sublabel: 'Directory Sync', layer: 'server' },
      { id: 'n4', label: 'VARTA Softphones', sublabel: 'Desktop & Mobile UC', layer: 'client' },
    ],
  },
  {
    slug: 'enterprise-mobility-solution',
    domain: 'telecom',
    title: 'Mobility',
    subtitle: 'Take Your Office Extension Anywhere with VARTA',
    iconKey: 'mobility',
    summary:
      'Digivision Technologies Enterprise Mobility turns smartphones and laptops into full-featured office extensions over Wi-Fi and 4G/5G networks.',
    extraParagraph:
      'Remote employees make and receive business calls displaying the corporate caller ID while keeping personal numbers private.',
    offerings: [
      {
        title: 'VARTA Softphone Collaboration',
        body: 'HD VoIP calling, instant corporate directory lookup, call transfer, and presence indicators on iOS, Android, and Windows.',
        visualKey: 'mobile',
      },
      {
        title: 'Secure TLS/SRTP Encryption',
        body: 'Protect remote voice traffic over public Wi-Fi and cellular networks with enterprise encryption.',
        visualKey: 'security',
      },
    ],
    diagramNodes: [
      { id: 'n1', label: 'Mobile & Laptop Users', sublabel: 'VARTA UC Client', layer: 'edge' },
      { id: 'n2', label: 'TLS / SRTP Tunnel', sublabel: '4G/5G & Wi-Fi', layer: 'controller' },
      { id: 'n3', label: 'PRASAR / ETERNITY', sublabel: 'Corporate PBX Core', layer: 'server' },
      { id: 'n4', label: 'Customers & Teams', sublabel: 'Single Business Identity', layer: 'client' },
    ],
  },
  // Wi-Fi & Networking
  {
    slug: 'enterprise-office-wifi-solution',
    domain: 'wifi-networking',
    title: 'Enterprise & Office Wi-Fi',
    subtitle: 'Unified Staff Wi-Fi, Guest Access, VoIP & CCTV Networking',
    iconKey: 'enterprise-office-wifi-solution',
    summary:
      'Digivision Technologies Enterprise & Office Wi-Fi delivers seamless multi-gigabit wireless and wired connectivity tailored for modern offices—combining ceiling-mount Wi-Fi 7/6 access points, managed PoE switches, and Multi-WAN VPN gateways.',
    extraParagraph:
      'Keep corporate data, VoIP calls, biometric devices, and IP surveillance cleanly segmented with VLAN isolation, QoS prioritization, and centralized cloud monitoring.',
    offerings: [
      {
        title: 'Seamless Roaming & Staff / Guest Segmentation',
        body: 'Deploy ceiling-mount Wi-Fi 7/6 APs with fast roaming (802.11k/v/r), captive portal guest authentication, and strict VLAN isolation between staff, guest, and IoT traffic.',
        visualKey: 'wifi-ap',
      },
      {
        title: 'Unified Multi-WAN Routing & VPN Security',
        body: 'Combine dual-fiber ISP load balancing, automatic 4G/5G failover, IPSec/SSL VPN tunnels, and deep packet inspection to keep branch and HQ offices always connected.',
        visualKey: 'wifi-gateway',
      },
    ],
    diagramNodes: [
      { id: 'n1', label: 'Ceiling Wi-Fi 7/6 APs', sublabel: 'Seamless Roaming', layer: 'edge' },
      { id: 'n2', label: 'Managed PoE+ Switch', sublabel: 'VLAN & Voice QoS', layer: 'controller' },
      { id: 'n3', label: 'Multi-WAN VPN Gateway', sublabel: 'Firewall & Failover', layer: 'server' },
      { id: 'n4', label: 'SDN Cloud Console', sublabel: 'Central Monitoring', layer: 'client' },
    ],
  },
  {
    slug: 'high-density-campus-wifi-solution',
    domain: 'wifi-networking',
    title: 'High-Density Campus Wi-Fi',
    subtitle: 'High-Concurrency Wireless for Education, Auditoriums & Campuses',
    iconKey: 'high-density-campus-wifi-solution',
    summary:
      'Engineered for universities, colleges, convention halls, and large industrial campuses, our High-Density Campus Wi-Fi supports hundreds to thousands of concurrent devices per zone with ultra-low latency.',
    extraParagraph:
      'Powered by 10G fiber core switches, Multi-Link Operation (MLO), automated channel planning, and OFDMA scheduling, users stay connected reliably across classrooms, hostels, and open grounds.',
    offerings: [
      {
        title: 'High-Concurrency Wi-Fi 7 & 6 Performance',
        body: 'Deliver multi-gigabit throughput with 320 MHz channels, band steering, airtime fairness, and intelligent load balancing so crowded lecture halls stay responsive.',
        visualKey: 'wifi-ap',
      },
      {
        title: '10G Fiber Core & Campus ACL Security',
        body: 'Eliminate backhaul bottlenecks with L3 fiber aggregation switches, role-based access control lists (ACLs), and centralized bandwidth quotas per user group.',
        visualKey: 'wifi-switch',
      },
    ],
    diagramNodes: [
      { id: 'n1', label: 'High-Density AP Array', sublabel: 'OFDMA & MLO', layer: 'edge' },
      { id: 'n2', label: '2.5G PoE++ Access Switch', sublabel: 'Multi-Gig Backhaul', layer: 'controller' },
      { id: 'n3', label: '10G Fiber Core Switch', sublabel: 'L3 Aggregation', layer: 'server' },
      { id: 'n4', label: 'Campus IT Portal', sublabel: 'AI RF Optimization', layer: 'client' },
    ],
  },
  {
    slug: 'hospitality-mdu-wifi-solution',
    domain: 'wifi-networking',
    title: 'Hospitality & MDU Wi-Fi',
    subtitle: 'In-Room Wall-Plate APs, PPSK Security & Captive Portals',
    iconKey: 'hospitality-mdu-wifi-solution',
    summary:
      'Purpose-built for hotels, resorts, hostels, and Multi-Dwelling Units (MDUs), our Hospitality & MDU Wi-Fi brings full-strength wireless and wired ports into every room with discreet wall-plate access points.',
    extraParagraph:
      'Offer private per-room Wi-Fi passwords via PPSK (Private Pre-Shared Key), branded guest captive portals, voucher login, and effortless remote troubleshooting for property IT teams.',
    offerings: [
      {
        title: 'Discreet Wall-Plate APs with Pass-Through Ports',
        body: 'Mount flush over standard wall junction boxes while supplying dedicated Gigabit Ethernet and PoE pass-through for smart TVs, IP phones, and IPTV set-top boxes.',
        visualKey: 'wifi-wallplate',
      },
      {
        title: 'PPSK Isolation & Branded Guest Portal',
        body: 'Assign unique credentials and isolated VLANs per apartment or guest room automatically, preventing lateral device access while simplifying onboarding.',
        visualKey: 'wifi-controller',
      },
    ],
    diagramNodes: [
      { id: 'n1', label: 'In-Room Wall-Plate AP', sublabel: 'Wi-Fi + GbE Ports', layer: 'edge' },
      { id: 'n2', label: 'Floor PoE+ Switch', sublabel: 'Per-Room VLANs', layer: 'controller' },
      { id: 'n3', label: 'SDN Gateway & Portal', sublabel: 'PPSK & Vouchers', layer: 'server' },
      { id: 'n4', label: 'Property Dashboard', sublabel: 'Guest Experience', layer: 'client' },
    ],
  },
  {
    slug: 'outdoor-wireless-bridge-solution',
    domain: 'wifi-networking',
    title: 'Outdoor & Wireless Bridges',
    subtitle: 'IP67 Weatherproof Coverage & Long-Distance PtP/PtMP Links',
    iconKey: 'outdoor-wireless-bridge-solution',
    summary:
      'Extend reliable high-speed networking across warehouses, parking lots, industrial yards, campuses, and remote guard gates using ruggedized IP67 outdoor access points and Point-to-Point (PtP) / Point-to-Multi-Point (PtMP) wireless bridges.',
    extraParagraph:
      'Eliminate expensive underground trenching between buildings with directional long-range 5 GHz wireless backhaul engineered with surge and lightning protection for Indian weather conditions.',
    offerings: [
      {
        title: 'Weatherproof IP67 Outdoor Access Points',
        body: 'Provide stable Wi-Fi coverage in open courtyards, loading bays, resorts, and parking areas with high-gain antennas and integrated lightning protection.',
        visualKey: 'wifi-outdoor',
      },
      {
        title: 'Long-Distance PtP & PtMP Wireless Links',
        body: 'Interconnect neighboring buildings, solar sites, and remote CCTV poles seamlessly over dedicated directional wireless bridges with rapid auto-pairing.',
        visualKey: 'wifi-outdoor',
      },
    ],
    diagramNodes: [
      { id: 'n1', label: 'Outdoor IP67 APs', sublabel: 'Yard & Gate Wi-Fi', layer: 'edge' },
      { id: 'n2', label: 'PtP / PtMP Bridge', sublabel: '5 GHz Long-Range', layer: 'controller' },
      { id: 'n3', label: 'Building Core Switch', sublabel: 'Fiber / PoE Uplink', layer: 'server' },
      { id: 'n4', label: 'Central Management', sublabel: 'Link Health Alerts', layer: 'client' },
    ],
  },
  {
    slug: 'poe-surveillance-switching-solution',
    domain: 'wifi-networking',
    title: 'PoE Switches for Surveillance',
    subtitle: 'Purpose-Built PoE+/PoE++ Switching for CCTV, NVRs & Access Control',
    iconKey: 'poe-surveillance-switching-solution',
    summary:
      'Power and aggregate IP cameras, NVRs, biometric door controllers, and Wi-Fi access points over a single Cat6/Cat6A cable using managed PoE+/PoE++ switches engineered for 24×7 video surveillance uptime.',
    extraParagraph:
      'Features like Extend Mode for long cable runs, PoE Auto Recovery to automatically reboot frozen cameras, loop prevention, and dedicated surveillance VLANs dramatically lower maintenance overhead.',
    offerings: [
      {
        title: 'PoE Auto Recovery & Long-Range Extend Mode',
        body: 'Continuously monitor camera responsiveness and automatically power-cycle stalled endpoints—while supporting extended-distance PoE runs to perimeter poles and basements.',
        visualKey: 'wifi-switch',
      },
      {
        title: 'Non-Blocking Uplinks for Multi-Stream NVR Traffic',
        body: 'Dedicated 10G SFP+ fiber uplinks eliminate packet drops across high-bitrate 4K IP camera streams and enterprise VMS recording servers.',
        visualKey: 'wifi-switch',
      },
    ],
    diagramNodes: [
      { id: 'n1', label: 'IP Cameras & Readers', sublabel: 'PoE+ / PoE++ Powered', layer: 'edge' },
      { id: 'n2', label: 'Managed PoE Switch', sublabel: 'Auto Recovery & VLAN', layer: 'controller' },
      { id: 'n3', label: '10G SFP+ Aggregation', sublabel: 'NVR & VMS Core', layer: 'server' },
      { id: 'n4', label: 'Security & IT Desk', sublabel: 'Uptime Monitoring', layer: 'client' },
    ],
  },
  {
    slug: 'cloud-managed-sdn-networking-solution',
    domain: 'wifi-networking',
    title: 'Cloud-Managed SDN Networking',
    subtitle: '100% Centralized Multi-Site Control with Zero-Touch Provisioning',
    iconKey: 'cloud-managed-sdn-networking-solution',
    summary:
      'Unify access points, switches, and gateways across every branch office, warehouse, and retail outlet under a single Software-Defined Networking (SDN) cloud controller—available as cloud, hardware, or software deployment.',
    extraParagraph:
      'Roll out new sites remotely with Zero-Touch Provisioning (ZTP), diagnose issues instantly with live topology maps, and leverage AI-driven channel and power optimization to sustain peak performance.',
    offerings: [
      {
        title: 'Zero-Touch Provisioning & Multi-Site Control',
        body: 'Pre-configure VLANs, SSIDs, firewall rules, and firmware schedules centrally—branch devices automatically adopt and apply policy as soon as they come online.',
        visualKey: 'wifi-controller',
      },
      {
        title: 'Live Topology & AI-Driven Diagnostics',
        body: 'Visualize every switch link, AP client, and WAN uplink in real time with proactive outage alerts, packet-level diagnostics, and automated RF tuning.',
        visualKey: 'wifi-controller',
      },
    ],
    diagramNodes: [
      { id: 'n1', label: 'APs, Switches & Gateways', sublabel: 'Multi-Branch Hardware', layer: 'edge' },
      { id: 'n2', label: 'Zero-Touch Adoption', sublabel: 'Auto Policy Sync', layer: 'controller' },
      { id: 'n3', label: 'SDN Cloud Controller', sublabel: 'Unified Control Plane', layer: 'server' },
      { id: 'n4', label: 'Single-Pane Dashboard', sublabel: 'Web & Mobile App', layer: 'client' },
    ],
  },
];

const DEFAULT_FEATURES = [
  {
    title: 'Multiple Credential Support',
    description: 'Supports face recognition, fingerprint, RFID cards, mobile BLE, PIN, and QR codes for flexible security.',
  },
  {
    title: 'Automatic Template Distribution',
    description: 'Automates biometric template distribution across connected devices from a single enrollment point.',
  },
  {
    title: 'Centralized Monitoring and Control',
    description: 'Live device health, real-time event streaming, and remote policy management from one console.',
  },
  {
    title: "Who's In",
    description: 'Instant zone occupancy and muster roll visibility for compliance and emergency evacuations.',
  },
  {
    title: 'Informative Reports',
    description: 'Export custom operational and audit reports in PDF, Excel, CSV, Word, and RTF formats.',
  },
  {
    title: 'Secured Communication',
    description: 'SSL/TLS encrypted communication between edge hardware and management servers.',
  },
];

const WIFI_FEATURES = [
  {
    title: 'Centralized Cloud Management',
    description: 'Monitor and manage access points, switches, and gateways across all sites from a single dashboard.',
  },
  {
    title: 'Zero-Touch Provisioning (ZTP)',
    description: 'Remotely deploy and push VLAN, SSID, and security policies to new branch hardware without on-site IT.',
  },
  {
    title: 'AI-Driven RF Optimization',
    description: 'Automated channel selection, transmit power adjustment, and fast roaming (802.11k/v/r) for reliable Wi-Fi.',
  },
  {
    title: 'VLAN, PPSK & Firewall Security',
    description: 'Isolate staff, guest, VoIP, and CCTV traffic with role-based ACLs, captive portals, and encrypted VPNs.',
  },
  {
    title: 'Multi-Gigabit PoE++ & Fiber Uplinks',
    description: '2.5G/1G PoE access ports with 10G SFP+ fiber backhaul built for high-density APs and 4K IP cameras.',
  },
  {
    title: 'Real-Time Topology & Alerts',
    description: 'Instant visibility into client health, PoE power budgets, link status, and automated outage notifications.',
  },
];

export const SOLUTIONS_DATA: SolutionItem[] = SEEDS.map((seed, idx) => ({
  id: `sol-${idx + 1}`,
  slug: seed.slug,
  domain: seed.domain,
  title: seed.title,
  subtitle: seed.subtitle,
  iconKey: seed.iconKey,
  path: `/solution/${seed.slug}/`,
  overview: [seed.summary, seed.extraParagraph],
  offerings: seed.offerings.map((o) => ({
    title: o.title,
    paragraphs: [o.body],
    visualKey: o.visualKey,
  })),
  features: seed.domain === 'wifi-networking' ? WIFI_FEATURES : DEFAULT_FEATURES,
  diagramType: seed.domain === 'access-control' ? 'process' : 'architecture',
  diagramNodes: seed.diagramNodes,
}));

export const SOLUTION_TABS: { key: DomainKey; label: string }[] = [
  { key: 'video-surveillance', label: 'Video Surveillance' },
  { key: 'wifi-networking', label: 'Wi-Fi & Networking' },
  { key: 'access-control', label: 'Access Control' },
  { key: 'time-attendance', label: 'Time Attendance' },
  { key: 'telecom', label: 'Telecom' },
];

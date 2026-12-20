export const ORIGINAL_BRAND = {
  logo: '/assets/digivision-logo.png',
  quoteIcon: '/wp-content/uploads/2023/07/quote-icon.svg',
  manufacturingCenter: '/wp-content/uploads/2023/10/Manufacturing-Center-1.webp',
  playIcon: '/wp-content/uploads/2023/07/play-icon.png',
  envelopeIcon: '/wp-content/uploads/2023/06/mt-envelope.svg',
  phoneIcon: '/wp-content/uploads/2023/06/mt-phone.svg',
  makeInIndiaBadge: '/wp-content/uploads/2023/06/matrix-makeinindia.webp',
  certBadges: [
    { label: 'GeM', src: '/wp-content/uploads/2023/06/gem_logo.svg' },
    { label: 'FSAI', src: '/wp-content/uploads/2023/06/fsai.svg' },
    { label: 'ESAI', src: '/wp-content/uploads/2023/06/electronic-security-association-of-india.svg' },
    { label: 'APSA', src: '/wp-content/uploads/2023/06/asian-professional.svg' },
  ],
};

export const HERO_BANNER_IMAGES: Record<string, string> = {
  'slide-1': '/assets/hero-slide-1.jpg',
  'slide-2': '/assets/hero-slide-2.webp',
  'slide-3': '/assets/digivision-brand-banner.jpg',
  'slide-4': '/assets/hero-slide-4.webp',
};

const EXACT_SLUG_IMAGES: Record<string, string> = {
  // Solutions
  'parking-management-solution': '/wp-content/uploads/2023/07/Icon_Parking-Management.svg',
  'weighbridge-monitoring-solution': '/wp-content/uploads/2023/07/Icon_Weighbridge-01.svg',
  'perimeter-security-solution': '/wp-content/uploads/2023/07/Icon_Perimeter-Security.svg',
  'access-control-integration-solution': '/wp-content/uploads/2023/07/Icon_Integration-with-Access-Control.svg',
  'automatic-number-plate-recognition': '/wp-content/uploads/2024/03/215-x-140-size.svg',
  'centralized-video-surveillance-solution': '/wp-content/uploads/2023/07/Icon_Centralized-Video-Surveillance.svg',
  'access-control-solution': '/wp-content/uploads/2023/06/access-control.svg',
  'single-location-access-control-solution': '/wp-content/uploads/2023/06/access-control-for-single-location.svg',
  'data-centre-access-control-solution': '/wp-content/uploads/2023/06/access-control-for-data-centers.svg',
  'elevator-access-control-solution': '/wp-content/uploads/2023/06/elevator-access-control.svg',
  'visitor-management-solution': '/wp-content/uploads/2023/06/visitor-management.svg',
  'video-surveillance-integration-solution': '/wp-content/uploads/2023/06/integration-with-video-surveillance.svg',
  'time-attendance-solution': '/wp-content/uploads/2023/06/time-attendance.svg',
  'employee-self-service-solution': '/wp-content/uploads/2023/06/employee-self-service.svg',
  'cafeteria-management-solution': '/wp-content/uploads/2023/06/cafeteria-management.svg',
  'field-visit-management-solution': '/wp-content/uploads/2023/06/field-visit-management.svg',
  'contract-workers-management-solution': '/wp-content/uploads/2023/06/contracts-worker-management.svg',
  'job-processing-and-costing-solution': '/wp-content/uploads/2023/06/job-processing-and-costing.svg',
  'cosec-mobile-app-for-attendance-solution': '/wp-content/uploads/2023/06/mobile-application-solution.svg',
  'fixed-media-gateways': '/wp-content/uploads/2023/10/Icon_Fixed-Media-Gateways-01.svg',
  'universal-media-gateway-solution': '/wp-content/uploads/2023/06/universal-media-gateways.svg',
  'business-unified-communication-solution': '/wp-content/uploads/2023/07/Unified-Communications-3.svg',
  'hybrid-communication-solution': '/wp-content/uploads/2023/07/Hybrid-Communications.svg',
  'multi-location-communication-solution': '/wp-content/uploads/2023/09/Multi-location-Communications.svg',
  'enterprise-mobility-solution': '/wp-content/uploads/2023/07/Mobility-Solutions.svg',

  // Solutions: Wi-Fi & Networking
  'enterprise-office-wifi-solution': '/assets/networking/solution-enterprise-office-wifi.svg',
  'high-density-campus-wifi-solution': '/assets/networking/solution-high-density-campus-wifi.svg',
  'hospitality-mdu-wifi-solution': '/assets/networking/solution-hospitality-mdu-wifi.svg',
  'outdoor-wireless-bridge-solution': '/assets/networking/solution-outdoor-wireless-bridge.svg',
  'poe-surveillance-switching-solution': '/assets/networking/solution-poe-surveillance-switching.svg',
  'cloud-managed-sdn-networking-solution': '/assets/networking/solution-cloud-managed-sdn.svg',

  // Products: Access Control | Time-Attendance
  'cosec-arc-dc200p-door-access-control': '/wp-content/uploads/2023/07/New-COSEC-ARGO-FACE.png',
  'cosec-argo-face-door-controllers': '/wp-content/uploads/2023/07/argo-face-300-front.webp',
  'cosec-panel200p-access-control-panel': '/wp-content/uploads/2023/07/COSEC-PANEL200P.webp',
  'cosec-atom-access-control-reader': '/wp-content/uploads/2023/07/COSEC-ATOM-series.png',
  'cosec-vega-door-access-control': '/wp-content/uploads/2023/07/COSEC-VEGA-FOT.webp',
  'cosec-path-series-door-controllers': '/wp-content/uploads/2023/09/COSEC-PATH-RDFX.webp',
  'cosec-argo-door-access-control': '/wp-content/uploads/2023/07/COSEC-ARGO-FOX.webp',
  'cosec-apta-mobile-app': '/wp-content/uploads/2023/09/COSEC-APTA-1.webp',
  'cosec-access-control-accessories': '/wp-content/uploads/2023/09/Power-Supply-with-Battery-Backup-for-COSEC-Door-Controllers.webp',
  'cosec-samay-time-attendance-solution': '/wp-content/uploads/2023/09/Cosec-samay-img.png',
  'cosec-vyom': '/wp-content/uploads/2023/09/COSEC-ARGO-FACE.png',
  'cosec-centra': '/wp-content/uploads/2023/09/COSEC-CENTRA-New-img.png',
  'cosec-path-access-control-reader': '/wp-content/uploads/2023/09/COSEC-PATH-RDFX.webp',
  'cosec-arc-io800-input-output-controller': '/wp-content/uploads/2023/09/COSEC-ARC-IO800-1.webp',

  // Products: Video Surveillance
  'project-series-bullet-ip-cameras': '/wp-content/uploads/2023/07/project-bullet-network-cameras.webp',
  'mini-bullet-ip-cameras': '/wp-content/uploads/2023/07/Mini-Bullet-Img-4.webp',
  'project-series-dome-ip-cameras': '/wp-content/uploads/2023/07/Dome_Cam_01.webp',
  'mini-dome-ip-cameras': '/wp-content/uploads/2023/07/Dome_Cam_02.webp',
  'ptz-camera': '/wp-content/uploads/2023/07/2MP-33x-_03-1.webp',
  'ruggedized-network-cameras': '/wp-content/uploads/2023/07/Ruggedised-Camera-Img-3.webp',
  'turret-network-cameras': '/wp-content/uploads/2023/09/Turret-Img-1.webp',
  'satatya-samas-video-management-system': '/wp-content/uploads/2023/07/video-management-system.webp',
  'matrix-satatya-enterprise-nvr': '/wp-content/uploads/2024/04/VMSP-1.webp',
  'satatya-network-video-recorders': '/wp-content/uploads/2023/09/New-One_Updated-1.webp',
  'satatya-network-ptz-controller': '/wp-content/uploads/2024/04/Intuitive-Control-for-Precise-Camera-Monitoring_Matrix-PTZ-Controller-.webp',

  // Products: Telecom
  'simado-gfx11-gsm-fct-gateway': '/wp-content/uploads/2023/09/SIMADO-GFX11E_03.webp',
  'sarvam-unified-communication-server': '/wp-content/uploads/2023/07/Thumbnail-_01.webp',
  'varta-softphone': '/wp-content/uploads/2023/09/USP03_01.webp',
  'setu-vfxth-voip-fxo-fxs-gateway': '/wp-content/uploads/2023/09/SETU-VFXTH_0024_SIDE.webp',
  'setu-vfx-voip-fxo-fxs-gateway': '/wp-content/uploads/2023/09/SETU-VFX-_404_side.webp',
  'setu-vtep-voip-pri-gateway': '/wp-content/uploads/2023/09/Setu-Vtep-_1P_02.webp',
  'simado-gfx44-gsm-fxs-gateway': '/wp-content/uploads/2023/09/SIMADO-GFX44__03.webp',
  'sarvam-universal-media-gateway': '/wp-content/uploads/2023/07/Thumbnail-_02.webp',
  'visionpro-soho-pbx-system': '/wp-content/uploads/2023/07/VISIONPRO206-1-1.webp',
  'eternity-nenx-ip-pbx-system': '/wp-content/uploads/2023/07/ETERNITY-NENXIP50-8.webp',
  'eternity-penx-hybrid-ip-pbx': '/wp-content/uploads/2023/07/ETERNITY-PENX-Hybrid-IP-PBX.webp',
  'eternity-genx-ip-pbx-system': '/wp-content/uploads/2023/07/ETERNITY-GENX.webp',
  'eternity-hybrid-ip-pbx-system': '/wp-content/uploads/2023/09/MENX-AC__03.webp',
  'prasar-ip-pbx-server': '/wp-content/uploads/2023/07/PRASAR-UCS-SPARK200.webp',
  'sparsh-vp210-voice-ip-phone': '/wp-content/uploads/2023/07/50-Next-gen-Call-Amenities-1.webp',
  'sparsh-vp510e-ip-phone': '/wp-content/uploads/2023/07/Next-gen-Call-Amenities-1.webp',
  'eon510-phone': '/wp-content/uploads/2023/07/Redefined-Call-Management-and-Mobility-3.webp',
  'anant-ip-pbx-server-application': '/wp-content/uploads/2022/09/Our-Solutions_ANANT.jpg',

  // Products: Wi-Fi & Networking
  'wifi7-ceiling-mount-access-points': '/assets/networking/product-wifi7-ceiling-ap.svg',
  'in-wall-plate-wifi-access-points': '/assets/networking/product-wall-plate-ap.svg',
  'outdoor-wifi-and-wireless-bridges': '/assets/networking/product-outdoor-wireless-bridge.svg',
  'managed-poe-network-switches': '/assets/networking/product-managed-poe-switch.svg',
  'multi-wan-vpn-security-gateways': '/assets/networking/product-multiwan-vpn-gateway.svg',
  'sdn-cloud-and-hardware-controllers': '/assets/networking/product-sdn-cloud-controller.svg',
};

const VISUAL_KEY_IMAGES: Record<string, string> = {
  zones: '/wp-content/uploads/2023/06/Zone-based-1.webp',
  scalability: '/wp-content/uploads/2023/06/Higher-Scalability-and-Reliability-1.webp',
  security: '/wp-content/uploads/2023/06/Advanced-AC-1.webp',
  alerts: '/wp-content/uploads/2023/06/Instant-Notifications-1.webp',
  integration: '/wp-content/uploads/2023/06/Integration-with-Fire-Alarm-1.webp',
  face: '/wp-content/uploads/2023/07/Multiple-User-Credential-3.webp',
  connectivity: '/wp-content/uploads/2023/07/Multiple-Connectivity-Options-5.webp',
  capacity: '/wp-content/uploads/2023/07/Higher-User-and-Template-Capacity-5.webp',
  controller: '/wp-content/uploads/2023/07/COSEC-PANEL200P.webp',
  reader: '/wp-content/uploads/2023/07/COSEC-ATOM-series.png',
  mobile: '/wp-content/uploads/2023/09/COSEC-APTA-1.webp',
  camera: '/wp-content/uploads/2023/07/project-bullet-network-cameras.webp',
  telecom: '/wp-content/uploads/2023/07/ETERNITY-GENX.webp',
  central: '/wp-content/uploads/2023/07/video-management-system.webp',
  'access-control': '/wp-content/uploads/2023/06/Access-Control-Web-Banner-1-scaled.webp',
  'video-surveillance': '/wp-content/uploads/2023/07/video-management-system.webp',
  'time-attendance': '/wp-content/uploads/2023/06/time-attendance.svg',
  'wifi-networking': '/assets/networking/networking-architecture-diagram.svg',
  'wifi-ap': '/assets/networking/product-wifi7-ceiling-ap.svg',
  'wifi-wallplate': '/assets/networking/product-wall-plate-ap.svg',
  'wifi-outdoor': '/assets/networking/product-outdoor-wireless-bridge.svg',
  'wifi-switch': '/assets/networking/product-managed-poe-switch.svg',
  'wifi-gateway': '/assets/networking/product-multiwan-vpn-gateway.svg',
  'wifi-controller': '/assets/networking/product-sdn-cloud-controller.svg',
};

export function getProductOrSolutionImage(key: string): string {
  const k = key.toLowerCase();
  if (EXACT_SLUG_IMAGES[k]) return EXACT_SLUG_IMAGES[k];
  if (VISUAL_KEY_IMAGES[k]) return VISUAL_KEY_IMAGES[k];
  return '/wp-content/uploads/2023/06/Access-Control-Web-Banner-1-scaled.webp';
}

export function getHeroSlideImage(slideId: string): string {
  return HERO_BANNER_IMAGES[slideId] || HERO_BANNER_IMAGES['slide-1'];
}

export const INDUSTRY_ICON_IMAGES: Record<string, string> = {
  railway: '/wp-content/uploads/2023/07/railway-icon.svg',
  manufacturing: '/wp-content/uploads/2023/07/manufacturing-icon.svg',
  bfsi: '/wp-content/uploads/2023/07/BFSI-icon.svg',
  retail: '/wp-content/uploads/2023/07/retail-icon.svg',
  hospitality: '/wp-content/uploads/2023/07/hospitality-icon.svg',
  power: '/wp-content/uploads/2023/07/power-plants-icon.svg',
  education: '/wp-content/uploads/2023/07/education-icon.svg',
  healthcare: '/wp-content/uploads/2023/07/healthcare-icon.svg',
  defence: '/wp-content/uploads/2023/07/defence-icon.svg',
  'call-center': '/wp-content/uploads/2023/07/contact-center-icon.svg',
  'it-ites': '/wp-content/uploads/2023/07/IT-ITES-icon.svg',
  construction: '/wp-content/uploads/2023/07/construction-icon.svg',
  transportation: '/wp-content/uploads/2024/07/Industry_Transportation.svg',
  government: '/wp-content/uploads/2023/07/government-icon.svg',
};

export const CASE_STUDY_IMAGES: Record<string, string> = {
  'prominent-ielts-exam-institute-enhances-trust-in-digivision-technologies':
    '/wp-content/uploads/2025/01/prominent-ielts-exam-institute.webp',
  'digivision-video-surveillance-earns-the-trust-of-the-department-that-is-responsible-for-securing-the-nation':
    '/wp-content/uploads/2023/08/The-Public-Security-Department-Thumbnail_img.png',
  'security-video-surveillance-for-prison-department-case-study':
    '/wp-content/uploads/2024/10/Matrix-security-video-surveillance.webp',
  'surveillance-camera-system-for-diamond-marketplace':
    '/wp-content/uploads/2025/07/global-diamond-marketplace-image.webp',
  'indias-largest-eyewear-chain-secures-1500-retail-outlets-with-digivision-ip-cameras-and-nvrs':
    '/wp-content/uploads/2025/01/Lenskart-Case-Study-resize.webp',
  'enterprise-vms-for-pharmaceutical-case-study':
    '/wp-content/uploads/2023/09/Leading-Pharmaceutical-CS-Banner.webp',
};

export function getCaseStudyImage(slug: string): string {
  return CASE_STUDY_IMAGES[slug] || '/wp-content/uploads/2025/01/prominent-ielts-exam-institute.webp';
}

export const CLIENT_LOGO_IMAGES: Record<string, string> = {
  'CP Plus': '/assets/brands/cpplus.png',
  Hikvision: '/assets/brands/hikvision.svg',
  Prama: '/assets/brands/prama.png',
  Matrix: '/assets/brands/matrix.png',
  Honeywell: '/assets/brands/honeywell.svg',
  UniFi: '/assets/brands/unifi.svg',
  'TP-Link': '/assets/brands/tplink.svg',
  'D-Link': '/assets/brands/dlink.svg',
  CommScope: '/assets/brands/commscope.png',
};

export const STATS_ICON_IMAGES: Record<string, string> = {
  users: '/wp-content/uploads/2023/07/customers.svg',
  handshake: '/wp-content/uploads/2023/07/partners.svg',
  globe: '/wp-content/uploads/2023/07/countries.svg',
  award: '/wp-content/uploads/2023/07/awards.svg',
};

export const MEDIA_CARD_IMAGES: Record<string, string> = {
  'med-1': '/wp-content/uploads/2025/06/Video-image.webp',
  'med-2': '/wp-content/uploads/2025/06/MII-Award-img.webp',
  'med-3': '/wp-content/uploads/2025/06/event-home.webp',
  'med-4': '/wp-content/uploads/2025/06/news-home.webp',
  'med-5': '/wp-content/uploads/2025/06/blogs-home.webp',
};

export const DETAIL_DIAGRAMS = {
  accessOverview: '/wp-content/uploads/2023/06/Access-Control-Solution-Overview-01-1-scaled.webp',
  accessProcess: '/wp-content/uploads/2023/06/ACM_Process-Diagram-copy.webp',
  argoFace300Interface: '/wp-content/uploads/2023/07/COSEC-ARGO-FACE300_Interface-Diagram.webp',
  argoFace210Interface: '/wp-content/uploads/2023/07/COSEC-ARGO-FACE210_Interface-Diagram.webp',
  solutionFeatures: [
    '/wp-content/uploads/2023/06/Multiple-Credential-Support-01-2.svg',
    '/wp-content/uploads/2023/06/Automatic-Template-Distribution-01-2.svg',
    '/wp-content/uploads/2023/06/Centralized-Monitoring-and-Control-01-2.svg',
    '/wp-content/uploads/2023/06/Whos-In-01-2.svg',
    '/wp-content/uploads/2023/06/Reports-and-Charts-01-2.svg',
    '/wp-content/uploads/2023/06/Secured-Communication-01-2.svg',
  ],
  productFeatures: [
    '/wp-content/uploads/2023/07/Secured-Communication-01.svg',
    '/wp-content/uploads/2023/07/Aesthetic-Look-and-design-icon.svg',
    '/wp-content/uploads/2023/07/Gorilla-Glass-7-icon.svg',
    '/wp-content/uploads/2023/07/Surveillance-grade-Camera-for-Better-Viewability-1.svg',
    '/wp-content/uploads/2023/07/IR-Camera-for-Spoof-Protection.svg',
    '/wp-content/uploads/2023/07/Deep-Learning-Technology-01.svg',
  ],
  resources: {
    presentation: '/wp-content/uploads/2023/07/Presentation-01.svg',
    brochure: '/wp-content/uploads/2023/07/Brochure-01.svg',
    caseStudy: '/wp-content/uploads/2023/06/Case-Study-01-2.svg',
  },
  compliance: [
    { alt: 'CE', src: '/wp-content/uploads/2023/07/CE-1.webp' },
    { alt: 'FCC', src: '/wp-content/uploads/2023/07/FCC-1.webp' },
    { alt: 'BIS', src: '/wp-content/uploads/2023/07/BIS_Logo_Compulsory_Registratio.png' },
    { alt: 'RoHS', src: '/wp-content/uploads/2023/07/RoHS-1.webp' },
    { alt: 'NDAA Compliant', src: '/wp-content/uploads/2023/07/NDAA-Compliant.webp' },
  ],
};

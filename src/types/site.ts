export type DomainKey =
  | 'video-surveillance'
  | 'access-control'
  | 'time-attendance'
  | 'telecom'
  | 'wifi-networking';

export type ProductTabKey =
  | 'video-surveillance'
  | 'access-control-time-attendance'
  | 'telecom'
  | 'wifi-networking';

export interface NavLinkItem {
  label: string;
  path: string;
  icon?: string;
  badge?: string;
}

export interface NavMegaCategory {
  key: string;
  label: string;
  links: NavLinkItem[];
}

export interface NavMenuItem {
  id: string;
  label: string;
  path?: string;
  action?: 'quick-inquiry' | 'search';
  categories?: NavMegaCategory[];
  links?: NavLinkItem[];
}

export interface HeroSlide {
  id: string;
  title: string;
  highlight: string;
  subtitle: string;
  ctaLabel: string;
  ctaPath: string;
  theme: 'teal' | 'navy' | 'slate' | 'emerald';
  badge?: string;
}

export interface SolutionItem {
  id: string;
  slug: string;
  domain: DomainKey;
  title: string;
  subtitle: string;
  iconKey: string;
  path: string;
  overview: string[];
  offerings: {
    title: string;
    paragraphs: string[];
    visualKey: string;
  }[];
  features: {
    title: string;
    description: string;
  }[];
  diagramType: 'architecture' | 'process' | 'topology';
  diagramNodes: {
    id: string;
    label: string;
    sublabel: string;
    layer: 'edge' | 'controller' | 'server' | 'client';
  }[];
}

export interface ProductItem {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: ProductTabKey;
  domains: DomainKey[];
  path: string;
  overview: string;
  usps: {
    title: string;
    bullets: string[];
    visualKey: string;
  }[];
  features: {
    title: string;
    description: string;
  }[];
  applications: {
    title: string;
    path: string;
  }[];
  specs: {
    group: string;
    rows: { label: string; value: string }[];
  }[];
  diagramVariant: 'door-controller' | 'camera-vms' | 'telecom-pbx' | 'software-cloud' | 'wifi-network';
}

export interface IndustryItem {
  id: string;
  slug: string;
  title: string;
  path: string;
  clickable: boolean;
  summary: string;
  challenges: string[];
  recommendedSolutions: { title: string; path: string }[];
}

export interface CaseStudyItem {
  id: string;
  slug: string;
  title: string;
  path: string;
  industry: string;
  location: string;
  summary: string;
  challenge: string;
  solution: string;
  impact: string[];
}

export interface ClientProjectItem {
  id: string;
  companyName: string;
  industry: string;
  location: string;
  statusLabel: string;
  projectSummary: string;
  services: string[];
  iconKey: 'smart-home' | 'industrial' | 'civil' | 'manufacturing' | 'corporate';
  accentColor: string;
}

export interface InfoPageData {
  slug: string;
  path: string;
  breadcrumb: string;
  title: string;
  subtitle: string;
  category: string;
  sections: {
    heading: string;
    body: string;
    bullets?: string[];
  }[];
  cards?: {
    title: string;
    description?: string;
    tag?: string;
    path?: string;
  }[];
}

export interface QuickInquirySubmission {
  id: string;
  firstName: string;
  lastName: string;
  companyName: string;
  usageType: string;
  contactNumber: string;
  email: string;
  city: string;
  industry: string;
  customerRole: 'End-customer' | 'Partner / System Integrator';
  interests: string[];
  inquiryDetails: string;
  consent: boolean;
  submittedAt: string;
}

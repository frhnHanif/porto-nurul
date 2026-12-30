export type Language = 'en' | 'id';

export interface LocalizedText {
  en: string;
  id: string;
}

export type SectionId =
  | 'hero'
  | 'work'
  | 'what-i-can-do'
  | 'about'
  | 'experience'
  | 'organizations'
  | 'trainings'
  | 'awards'
  | 'contact';

export interface SectionConfig {
  id: SectionId;
  order: number;
  visible: boolean;
  showInNavbar: boolean;
  navLabel: LocalizedText;
}

export interface MediaSlot {
  src: string;
  alt: LocalizedText;
  placeholderLabel: string;
  aspectRatio: string;
  mediaType?: 'image' | 'video';
}

export interface MetricItem {
  label: LocalizedText;
  value: string;
}

export interface ProjectItem {
  id: string;
  code: string;
  category: 'engineering' | 'design';
  title: LocalizedText;
  shortTitle: LocalizedText;
  organization: LocalizedText;
  period: string;
  summary: LocalizedText;
  details: LocalizedText[];
  scope: LocalizedText[];
  tools: string[];
  metrics: MetricItem[];
  highlightBadge?: LocalizedText;
  cover: MediaSlot;
  gallery?: MediaSlot[];
  hasCustomDmaicDiagram?: boolean;
  targetHash: string;
}

export interface DesignWorkItem {
  id: string;
  code: string;
  category: 'social-media' | 'posters' | 'presentations' | 'banners';
  categoryLabel: LocalizedText;
  title: LocalizedText;
  client: string;
  year: string;
  description: LocalizedText;
  highlights: LocalizedText[];
  cover: MediaSlot;
  gallery: MediaSlot[];
  featured?: boolean;
}

export interface ToolItem {
  name: string;
  group: 'engineering' | 'design';
  monogram: string;
}

export interface CapabilityBento {
  id: string;
  number: string;
  title: LocalizedText;
  description: LocalizedText;
  tags: string[];
  visualSlot: MediaSlot;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: LocalizedText;
  period: LocalizedText;
  status: 'current' | 'completed';
  employmentType: LocalizedText;
  location: string;
  responsibilities: LocalizedText[];
  skills: string[];
  photos?: MediaSlot[];
}

export interface OrganizationItem {
  id: string;
  name: string;
  role: LocalizedText;
  period: LocalizedText;
  location: string;
  summary: LocalizedText;
  achievement: LocalizedText;
  photos: MediaSlot[];
}

export interface TrainingItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  focus: LocalizedText;
  photos?: MediaSlot[];
}

export interface AwardItem {
  id: string;
  title: LocalizedText;
  event: string;
  year: string;
  tier: 'international' | 'national';
  photos?: MediaSlot[];
}

export interface CurrentlyItem {
  label: LocalizedText;
  detail: LocalizedText;
  iconKey: 'briefcase' | 'target' | 'palette';
}

export interface TraitCard {
  id: string;
  label: LocalizedText;
  value: LocalizedText;
  note: LocalizedText;
}

export interface EducationItem {
  institution: string;
  degree: LocalizedText;
  period: string;
  score: string;
  location: string;
}

export interface StatItem {
  label: LocalizedText;
  value: string;
}

export interface PortfolioContent {
  sections: SectionConfig[];
  profile: {
    fullName: string;
    brandMark: string;
    brandText: string;
    location: string;
    email: string;
    linkedinUrl: string;
    linkedinLabel: string;
    whatsappDisplay: string;
    whatsappUrl: string;
    cvUrl: string;
    portfolioPdfUrl: string;
  };
  hero: {
    marqueeText: string;
    backdropTitle?: string;
    tagline: LocalizedText;
    availabilityBadge: LocalizedText;
    portrait: MediaSlot;
    backgroundPhoto?: MediaSlot;
    foregroundOverlay?: MediaSlot;
  };
  about: {
    headline: LocalizedText;
    bio: LocalizedText;
    languageSummary: LocalizedText;
    portrait: MediaSlot;
    stats: StatItem[];
    education: EducationItem[];
    currently: CurrentlyItem[];
    traits: TraitCard[];
  };
  capabilities: {
    description: LocalizedText;
    tools: ToolItem[];
    bentos: CapabilityBento[];
  };
  projects: ProjectItem[];
  designShowcaseSlide: {
    id: string;
    category: 'design';
    title: LocalizedText;
    shortTitle: LocalizedText;
    organization: LocalizedText;
    period: string;
    summary: LocalizedText;
    metrics: MetricItem[];
    cover: MediaSlot;
    gallery?: MediaSlot[];
    targetHash: string;
  };
  designWorks: DesignWorkItem[];
  experiences: ExperienceItem[];
  organizations: OrganizationItem[];
  trainings: TrainingItem[];
  awards: AwardItem[];
  awardsCollage: MediaSlot;
  awardsCollageGallery?: MediaSlot[];
  contact: {
    headlineLead: LocalizedText;
    headlineAccent: LocalizedText;
    headlineEnd: LocalizedText;
    description: LocalizedText;
    secondary: LocalizedText;
  };
  updatedAt?: string;
}

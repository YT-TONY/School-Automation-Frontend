// src/types/theme.ts
export type BrandMotif =
  | 'collegiate-stripe'
  | 'heritage-quatrefoil'
  | 'tech-grid'
  | 'organic-topo'
  | 'minimal-dots';

export type SurfaceStyle = 'classic' | 'soft' | 'liquid-glass';
export type GlassTintStrength = 'subtle' | 'medium' | 'vivid';
export type LoginHeroMode = 'hybrid' | 'bespoke-svg' | 'campus-photo';

export interface AdmissionStep {
  stepNumber: number;
  title: string;
  description: string;
  timeline?: string;
}

export interface FeeLineItem {
  id: string;
  label: string;
  amount: number;
  frequency: 'PER_TERM' | 'ONE_TIME_ENTRY' | 'ANNUAL';
}

export interface ClassFeeSchedule {
  classId: string;
  className: string;
  category: 'NURSERY' | 'PRIMARY' | 'JUNIOR_SECONDARY' | 'SENIOR_SECONDARY';
  tuitionAndCompulsory: FeeLineItem[];
  boardingAvailable: boolean;
  boardingFeePerTerm: number;
}

export interface OptionalFeeAddon {
  id: string;
  label: string;
  description: string;
  amount: number;
  frequency: 'PER_TERM' | 'ONE_TIME_ENTRY';
}

export interface AssessmentSlot {
  id: string;
  dateLabel: string;
  isoDate: string;
  timeWindow: string;
  venue: string;
  seatsRemaining: number;
}

export interface AdmissionsConfig {
  isOpen: boolean;
  academicSession: string;
  applicationFormFee: number;
  ageAndEligibilityNote: string;
  requiredDocuments: string[];
  steps: AdmissionStep[];
  feeSchedules: ClassFeeSchedule[];
  optionalAddons: OptionalFeeAddon[];
  assessmentSlots: AssessmentSlot[];
}

export interface HeroSlide {
  id: string;
  imageUrl: string;
  imageAlt?: string;
  headline: string;
  highlightWords?: string; // Optional specific phrase/letters to tint with accent color
  accentLastWord?: boolean; // Defaults to true when highlightWords is omitted
  subtext: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export interface HeroActionLink {
  id: string;
  label: string;
  href: string;
}

export interface NavLinkItem {
  label: string;
  href: string;
  children?: Array<{ label: string; href: string }>;
}

export interface PillarCard {
  id: string;
  title: string;
  description?: string;
  imageUrl: string;
  href: string;
}

export type SchoolEventCategory =
  | 'ACADEMIC'
  | 'SPORTS'
  | 'CULTURAL'
  | 'PTA'
  | 'CEREMONY'
  | 'EXCURSION'
  | 'NEWS';

export interface SchoolEvent {
  id: string;
  slug: string;
  title: string;
  category: SchoolEventCategory;
  dateIso: string;
  endDateIso?: string;
  timeWindow?: string;
  venue?: string;
  summary: string;
  body: string;
  coverImage: string;
  galleryImages?: string[];
  isFeatured?: boolean;
}

export interface QuickTermDate {
  label: string;
  dateLabel: string;
}

export interface SchoolLeadershipMember {
  name: string;
  role: string;
  bio?: string;
  photoUrl?: string;
}

export interface CoreValueItem {
  title: string;
  description: string;
}

export interface HeritageMilestone {
  year: string;
  title: string;
  description: string;
}

export interface PrincipalMessage {
  name: string;
  title: string;
  photoUrl?: string;
  quote: string;
  body: string;
}

export type PageBlock =
  | { type: 'RICH_TEXT'; heading?: string; body: string }
  | {
      type: 'SPLIT_MEDIA';
      heading: string;
      body: string;
      imageUrl: string;
      imageSide: 'LEFT' | 'RIGHT';
      ctaLabel?: string;
      ctaHref?: string;
    }
  | { type: 'STATS_ROW'; items: Array<{ value: string; label: string }> }
  | {
      type: 'CARDS_GRID';
      heading?: string;
      columns?: 2 | 3 | 4;
      items: Array<{
        title: string;
        description: string;
        imageUrl?: string;
        meta?: string;
        href?: string;
      }>;
    }
  | {
      type: 'GALLERY';
      heading?: string;
      images: Array<{ url: string; caption?: string }>;
    }
  | { type: 'FAQ'; heading?: string; items: Array<{ question: string; answer: string }> }
  | {
      type: 'DOWNLOADS';
      heading?: string;
      files: Array<{ label: string; meta?: string; url: string }>;
    }
  | { type: 'QUOTE'; text: string; attribution?: string }
  | {
      type: 'CTA';
      title: string;
      subtitle?: string;
      buttonLabel: string;
      buttonHref: string;
    };

export interface CustomPageConfig {
  slug: string;
  title: string;
  eyebrow?: string;
  subtitle?: string;
  heroImage?: string;
  showInNavbar?: boolean;
  blocks: PageBlock[];
}

export interface IntroSiteConfig {
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  carouselIntervalMs?: number;
  heroSlides?: HeroSlide[];
  heroFloatingActions?: HeroActionLink[];
  trustHighlights?: Array<{ label: string; value: string }>;
  navLinks?: NavLinkItem[];
  pillars?: PillarCard[];
  overviewStory: {
    eyebrow?: string;
    title: string;
    body: string;
    storyImage: string;
    ctaLabel?: string;
    ctaHref?: string;
  };
  missionQuote?: {
    text: string;
    attribution?: string;
  };
  foundedYear?: string;
  mission?: string;
  vision?: string;
  coreValues?: CoreValueItem[];
  aboutStats?: Array<{ value: string; label: string }>;
  principalMessage?: PrincipalMessage;
  leadership?: SchoolLeadershipMember[];
  milestones?: HeritageMilestone[];
  featureCards: Array<{
    title: string;
    description: string;
    icon?: string;
  }>;
  events?: SchoolEvent[];
  quickTermDates?: QuickTermDate[];
  customPages?: CustomPageConfig[];
  ctaBanner?: {
    title: string;
    subtitle?: string;
    buttonLabel: string;
    buttonHref: string;
  };
  contactEmail: string;
  contactPhone: string;
  address: string;
  officeHours?: string;
  mapEmbedUrl?: string;
  socialLinks?: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
    youtube?: string;
  };
}

export interface SchoolBranding {
  schoolName: string;
  motto?: string;
  logoUrl: string;
  watermarkUrl: string;
  primaryColor: string;
  accentColor?: string;
  motif?: BrandMotif;
  tier: 1 | 2;
  hasIntroWebsite: boolean;
  minimumPaymentPercentage?: number;
  // Selectable onboarding UI preset
  surfaceStyle?: SurfaceStyle;
  glassTintStrength?: GlassTintStrength;
  // Granular per-tenant text & chrome overrides
  headlineColor?: string;
  headlineAccentColor?: string;
  bodyTextColor?: string;
  mutedTextColor?: string;
  eyebrowColor?: string;
  footerTintColor?: string;
  skeletonBaseColor?: string;
  skeletonShimmerColor?: string;
  introConfig?: IntroSiteConfig;
  admissionsConfig?: AdmissionsConfig;
  loginHeroMode?: LoginHeroMode;
  loginShowcaseSvg?: string;
  loginHeadline?: string;
  loginSubtext?: string;
  hidePlatformCredit?: boolean;
}

export interface DerivedPalette {
  primary: string;
  primaryHover: string;
  primarySubtle: string;
  primaryBorder: string;
  textOnPrimary: string;
  accent: string;
  accentText: string;
  bodyText: string;
  mutedText: string;
  eyebrow: string;
  glassBg: string;
  glassBorder: string;
  glassShadow: string;
  footerBg: string;
  footerSurface: string;
  footerBorder: string;
  footerText: string;
  footerMuted: string;
  skeletonBase: string;
  skeletonShimmer: string;
}
// src/hooks/useSchoolTheme.ts
'use client';

import { useState, useEffect, useTransition } from 'react';
import apiClient from '@/services/apiClient';
import { generateDerivedPalette } from '@/utils/colorEngine';
import {
  SchoolBranding,
  DerivedPalette,
  AdmissionsConfig,
  IntroSiteConfig,
  SurfaceStyle,
} from '@/types/theme';

export const DEFAULT_ADMISSIONS_CONFIG: AdmissionsConfig = {
  isOpen: true,
  academicSession: '2026/2027',
  applicationFormFee: 10000,
  ageAndEligibilityNote:
    'Candidates seeking entry into JSS 1 must be at least 10 years old by September of the admission year and present their Primary 5/6 continuous assessment transcript.',
  requiredDocuments: [
    'Two (2) recent colored passport photographs',
    'Photocopy of Birth Certificate or National Population Commission attestation',
    'Last two (2) academic term report cards from current school',
    'Transfer Certificate / Letter of Good Conduct (upon provisional offer)',
  ],
  steps: [
    {
      stepNumber: 1,
      title: 'Estimate Fees & Review Requirements',
      description:
        'Use the interactive fee calculator below to view the exact termly tuition, boarding, and entry package for your ward’s class.',
      timeline: '5 Mins',
    },
    {
      stepNumber: 2,
      title: 'Schedule Entrance Assessment Date',
      description:
        'Select an available screening date and time slot to reserve an examination seat and generate your ward’s Assessment Pass.',
      timeline: 'Instant Slip',
    },
    {
      stepNumber: 3,
      title: 'Written CBT / Paper Screening & Oral Interview',
      description:
        'Candidates sit for Mathematics, English Language, and General Aptitude evaluations followed by a brief parent-principal interaction.',
      timeline: 'Exam Day',
    },
    {
      stepNumber: 4,
      title: 'Provisional Admission & Portal Onboarding',
      description:
        'Successful candidates receive an SMS/WhatsApp admission offer and portal login credentials to complete acceptance and fee settlement.',
      timeline: '48 Hours',
    },
  ],
  feeSchedules: [
    {
      classId: 'pry-1-6',
      className: 'Primary 1 – 6 (Basic Education)',
      category: 'PRIMARY',
      boardingAvailable: false,
      boardingFeePerTerm: 0,
      tuitionAndCompulsory: [
        { id: 't-pry', label: 'Termly Tuition & Instructional Levy', amount: 115000, frequency: 'PER_TERM' },
        { id: 'pta-pry', label: 'PTA & ICT Laboratory Maintenance', amount: 15000, frequency: 'PER_TERM' },
        { id: 'dev-pry', label: 'New Entrant Development & Crest Kit', amount: 35000, frequency: 'ONE_TIME_ENTRY' },
      ],
    },
    {
      classId: 'jss-1-3',
      className: 'JSS 1 – JSS 3 (Junior Secondary)',
      category: 'JUNIOR_SECONDARY',
      boardingAvailable: true,
      boardingFeePerTerm: 140000,
      tuitionAndCompulsory: [
        { id: 't-jss', label: 'Termly Tuition & Science Practicals', amount: 165000, frequency: 'PER_TERM' },
        { id: 'pta-jss', label: 'PTA, Sports & Library Levy', amount: 20000, frequency: 'PER_TERM' },
        { id: 'dev-jss', label: 'New Entrant Development & Uniform Package', amount: 55000, frequency: 'ONE_TIME_ENTRY' },
      ],
    },
    {
      classId: 'ss-1-3',
      className: 'SS 1 – SS 3 (Senior Secondary)',
      category: 'SENIOR_SECONDARY',
      boardingAvailable: true,
      boardingFeePerTerm: 150000,
      tuitionAndCompulsory: [
        { id: 't-ss', label: 'Termly Tuition & Specialized Labs', amount: 185000, frequency: 'PER_TERM' },
        { id: 'pta-ss', label: 'PTA, Exam Prep & ICT Levy', amount: 25000, frequency: 'PER_TERM' },
        { id: 'dev-ss', label: 'New Entrant Development & Uniform Package', amount: 60000, frequency: 'ONE_TIME_ENTRY' },
      ],
    },
  ],
  optionalAddons: [
    {
      id: 'bus-zone-a',
      label: 'School Shuttle Bus (Zone A — Within 10km)',
      description: 'Door-to-door morning pickup and afternoon drop-off.',
      amount: 45000,
      frequency: 'PER_TERM',
    },
    {
      id: 'bus-zone-b',
      label: 'School Shuttle Bus (Zone B — Extended Routes)',
      description: 'Dedicated air-conditioned coaster bus coverage.',
      amount: 65000,
      frequency: 'PER_TERM',
    },
    {
      id: 'lunch-plan',
      label: 'Nutritious Hot Midday Meal Plan (Day Students)',
      description: 'Balanced diet supervised by school nutritionist.',
      amount: 35000,
      frequency: 'PER_TERM',
    },
    {
      id: 'stem-robotics',
      label: 'After-School Coding & Robotics Academy',
      description: 'Hands-on Python, electronics, and Olympiad coaching.',
      amount: 20000,
      frequency: 'PER_TERM',
    },
  ],
  assessmentSlots: [
    {
      id: 'slot-1',
      dateLabel: 'Saturday, 28th November 2026',
      isoDate: '2026-11-28',
      timeWindow: '09:30 AM – 12:30 PM',
      venue: 'Main CBT & Examination Hall',
      seatsRemaining: 18,
    },
    {
      id: 'slot-2',
      dateLabel: 'Saturday, 5th December 2026',
      isoDate: '2026-12-05',
      timeWindow: '09:30 AM – 12:30 PM',
      venue: 'Main CBT & Examination Hall',
      seatsRemaining: 24,
    },
    {
      id: 'slot-3',
      dateLabel: 'Wednesday, 16th December 2026',
      isoDate: '2026-12-16',
      timeWindow: '10:00 AM – 01:00 PM',
      venue: 'Admissions Screening Block B',
      seatsRemaining: 12,
    },
  ],
};

export const DEFAULT_INTRO_CONFIG: IntroSiteConfig = {
  heroTitle: 'Character, Community and Excellence',
  heroSubtitle:
    'Holistic primary and secondary education designed to nurture curious minds, strong values, and global readiness.',
  heroImage:
    'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=1800',
  carouselIntervalMs: 5500,
  heroSlides: [
    {
      id: 'slide-1',
      imageUrl:
        'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=1800',
      headline: 'Character, Community and Excellence',
      accentLastWord: true,
      subtext:
        'A disciplined learning environment where academic rigor meets mentorship and moral formation.',
      ctaLabel: 'Explore Admissions',
      ctaHref: '/admissions',
    },
    {
      id: 'slide-2',
      imageUrl:
        'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=1800',
      headline: 'Modern Labs & Inspired Classrooms',
      highlightWords: 'Inspired Classrooms',
      subtext:
        'Hands-on STEM laboratories, digital literacy studios, and small-group faculty guidance.',
      ctaLabel: 'View Academics',
      ctaHref: '/academics',
    },
    {
      id: 'slide-3',
      imageUrl:
        'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80&w=1800',
      headline: 'Vibrant Sports, Arts & Campus Life',
      accentLastWord: true,
      subtext:
        'Every term celebrates leadership through inter-house athletics, debate, music, and cultural showcases.',
      ctaLabel: 'See Events & Gallery',
      ctaHref: '/events',
    },
  ],
  heroFloatingActions: [
    { id: 'act-apply', label: 'Apply', href: '/admissions' },
    { id: 'act-visit', label: 'Visit', href: '/admissions#assessment-booking' },
    { id: 'act-events', label: 'Events', href: '/events' },
  ],
  trustHighlights: [
    { label: 'Academic Session', value: '2026 / 2027' },
    { label: 'Pathways', value: 'Day & Full Boarding' },
    { label: 'Admissions', value: 'Open for Screening' },
    { label: 'External Exams', value: 'WAEC • NECO • BECE' },
  ],
  navLinks: [
    { label: 'About', href: '/about' },
    {
      label: 'Academics',
      href: '/academics',
      children: [
        { label: 'Curriculum Overview', href: '/academics' },
        { label: 'Boarding Life', href: '/boarding' },
      ],
    },
    { label: 'Admissions', href: '/admissions' },
    { label: 'Events', href: '/events' },
    { label: 'Contact', href: '/contact' },
  ],
  pillars: [
    {
      id: 'pil-who',
      title: 'Who We Are',
      description: 'Our heritage, leadership, and guiding values.',
      imageUrl:
        'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=900',
      href: '/about',
    },
    {
      id: 'pil-academics',
      title: 'Academics',
      description: 'Junior & senior secondary pathways built for mastery.',
      imageUrl:
        'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=900',
      href: '/academics',
    },
    {
      id: 'pil-community',
      title: 'Events & Community',
      description: 'Sports, cultural days, clubs, and termly celebrations.',
      imageUrl:
        'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=900',
      href: '/events',
    },
  ],
  overviewStory: {
    eyebrow: 'About Our School',
    title: 'Who We Are',
    body: 'Our campus blends time-tested academic discipline with modern science laboratories, pastoral care, and vibrant co-curricular life. From foundational classrooms through senior secondary examinations, every learner is guided to grow in confidence, integrity, and intellectual curiosity.',
    storyImage:
      'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=1200',
    ctaLabel: 'Learn More',
    ctaHref: '/about',
  },
  missionQuote: {
    text: 'We prepare students not merely to pass examinations, but to lead with wisdom, resilience, and a generous spirit of service.',
    attribution: 'Office of the Principal',
  },
  featureCards: [],
  quickTermDates: [
    { label: 'Mid-Term Break', dateLabel: 'Feb 25 – Feb 28' },
    { label: 'PTA General Forum', dateLabel: 'Mar 6, 2027' },
    { label: 'End-of-Term Exams', dateLabel: 'Mar 22 – Apr 2' },
    { label: 'Next Resumption', dateLabel: 'Apr 26, 2027' },
  ],
  events: [
    {
      id: 'evt-1',
      slug: 'annual-open-house-2027',
      title: 'Annual Open House & Campus Tour',
      category: 'ACADEMIC',
      dateIso: '2027-01-23',
      timeWindow: '09:30 AM – 01:00 PM',
      venue: 'Main Auditorium & CBT Wing',
      summary: 'Meet our faculty, tour science and boarding wings, and ask admissions questions.',
      body: 'Prospective parents and guardians are warmly invited to explore our classrooms, science laboratories, ICT studios, and boarding residences. School leadership will walk families through the 2027/2028 curriculum, fee structure, and assessment preparation timeline.',
      coverImage:
        'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=1200',
      galleryImages: [
        'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=1000',
        'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=1000',
      ],
      isFeatured: true,
    },
    {
      id: 'evt-2',
      slug: 'inter-house-sports-2027',
      title: 'Annual Inter-House Sports Festival',
      category: 'SPORTS',
      dateIso: '2027-02-18',
      timeWindow: '08:00 AM – 03:30 PM',
      venue: 'Main Athletics Arena',
      summary: 'Track events, march-past parade, and relay finals across all four school houses.',
      body: 'A full day of friendly rivalry, teamwork, and athletics celebrating our Red, Blue, Green, and Gold houses. Parents, alumni, and guest schools are invited for the opening parade and championship trophy presentation.',
      coverImage:
        'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=1200',
      galleryImages: [
        'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&q=80&w=1000',
      ],
      isFeatured: true,
    },
    {
      id: 'evt-3',
      slug: 'pta-general-forum-first-term',
      title: 'PTA General Forum & Parents Briefing',
      category: 'PTA',
      dateIso: '2027-03-06',
      timeWindow: '10:00 AM – 12:30 PM',
      venue: 'Assembly Hall',
      summary: 'Mid-term academic progress updates, welfare dialogue, and infrastructure roadmap.',
      body: 'Join the Executive Committee and school leadership to review academic benchmarks, upcoming external examination readiness, hostel welfare initiatives, and proposed projects for the next session.',
      coverImage:
        'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1200',
      isFeatured: true,
    },
    {
      id: 'evt-4',
      slug: 'cultural-heritage-day-2026',
      title: 'Cultural Heritage & Arts Showcase',
      category: 'CULTURAL',
      dateIso: '2026-11-14',
      timeWindow: '09:00 AM – 02:30 PM',
      venue: 'School Quadrangle',
      summary: 'Highlights and photo recap from our vibrant celebration of dance, cuisine, and drama.',
      body: 'Students dressed in traditional attire across Nigeria’s regions, presenting theatrical plays, choral performances, poetry recitals, and art exhibitions curated by the Cultural & Literary Society.',
      coverImage:
        'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=1200',
      galleryImages: [
        'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=1000',
        'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=1000',
      ],
    },
  ],
  customPages: [
    {
      slug: 'academics',
      title: 'Academic Programmes',
      eyebrow: 'Curriculum & Pathways',
      subtitle:
        'Rigorous junior and senior secondary preparation anchored in sciences, humanities, and technology.',
      heroImage:
        'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&q=80&w=1600',
      showInNavbar: true,
      blocks: [
        {
          type: 'STATS_ROW',
          items: [
            { value: '18:1', label: 'Student-to-Teacher Ratio' },
            { value: '98%', label: 'External Exam Credit Pass Rate' },
            { value: '14+', label: 'Active Clubs & Societies' },
            { value: '3', label: 'Modern Science & ICT Labs' },
          ],
        },
        {
          type: 'CARDS_GRID',
          heading: 'Schools & Divisions',
          columns: 3,
          items: [
            {
              title: 'Primary & Foundational Years',
              meta: 'Grades 1 – 6',
              description:
                'Strong literacy, numeracy, creative arts, and character habits in warm, attentive classrooms.',
            },
            {
              title: 'Junior Secondary School',
              meta: 'JSS 1 – JSS 3',
              description:
                'Broad exposure to sciences, languages, digital technology, and BECE exam readiness.',
            },
            {
              title: 'Senior Secondary School',
              meta: 'SS 1 – SS 3',
              description:
                'Focused Science, Commercial, and Arts streams aligned with WAEC, NECO, and JAMB.',
            },
          ],
        },
        {
          type: 'DOWNLOADS',
          heading: 'Academic Documents',
          files: [
            { label: 'Academic Prospectus & Curriculum Guide', meta: 'PDF', url: '#' },
            { label: '2026/2027 Termly Calendar', meta: 'PDF', url: '#' },
          ],
        },
      ],
    },
    {
      slug: 'boarding',
      title: 'Boarding & Pastoral Care',
      eyebrow: 'Residential Life',
      subtitle:
        'A structured, safe home away from home encouraging independence, study habits, and fellowship.',
      heroImage:
        'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=1600',
      showInNavbar: false,
      blocks: [
        {
          type: 'SPLIT_MEDIA',
          heading: 'Guided Study & Caring House Parents',
          body: 'Resident house masters and mistresses supervise evening prep, wellness routines, nutrition, and weekend mentorship so boarders thrive academically and emotionally.',
          imageUrl:
            'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1000',
          imageSide: 'RIGHT',
          ctaLabel: 'Estimate Boarding Fees',
          ctaHref: '/admissions',
        },
        {
          type: 'FAQ',
          heading: 'Common Boarding Questions',
          items: [
            {
              question: 'When are visiting days held?',
              answer:
                'Visiting days typically fall on the first Saturday after mid-term break from 11:00 AM to 4:00 PM.',
            },
            {
              question: 'How is medical care handled on campus?',
              answer:
                'A staffed sickbay operates daily alongside a partner clinic for immediate referrals and parent notification.',
            },
          ],
        },
      ],
    },
  ],
  ctaBanner: {
    title: 'Schedule a Visit & Begin Your Application',
    subtitle: 'Review transparent termly fees, tour our campus, and reserve an assessment date online.',
    buttonLabel: 'Go to Admissions',
    buttonHref: '/admissions',
  },
  contactEmail: 'admissions@school.edu.ng',
  contactPhone: '+234 800 000 0000',
  address: 'Campus Address, City, Nigeria',
  officeHours: 'Mon – Fri: 7:30 AM – 4:00 PM',
};

const DEFAULT_BRANDING: SchoolBranding = {
  schoolName: 'School Portal',
  motto: 'Knowledge, Discipline and Excellence',
  logoUrl: '/watermarks/default_crest_watermark.svg',
  watermarkUrl: '/watermarks/default_crest_watermark.svg',
  primaryColor: '#1E3A8A',
  accentColor: '#D97706',
  motif: 'collegiate-stripe',
  tier: 2,
  hasIntroWebsite: true,
  minimumPaymentPercentage: 60,
  surfaceStyle: 'soft',
  glassTintStrength: 'medium',
  introConfig: DEFAULT_INTRO_CONFIG,
  admissionsConfig: DEFAULT_ADMISSIONS_CONFIG,
};

interface BackendSchoolConfigResponse {
  school_name?: string;
  schoolName?: string;
  motto?: string;
  logo_url?: string;
  logoUrl?: string;
  watermark_url?: string;
  watermarkUrl?: string;
  primary_color?: string;
  primaryColor?: string;
  accent_color?: string;
  accentColor?: string;
  motif?: SchoolBranding['motif'];
  tier?: 1 | 2;
  has_intro_website?: boolean;
  hasIntroWebsite?: boolean;
  minimum_payment_percentage?: number;
  branding?: Partial<SchoolBranding>;
  settings?: {
    has_intro_website?: boolean;
    intro_site_config?: Partial<IntroSiteConfig>;
    admissions_config?: AdmissionsConfig;
  };
}

function buildPaletteFromBranding(b: SchoolBranding): DerivedPalette {
  return generateDerivedPalette(b.primaryColor, {
    accentHex: b.accentColor,
    glassTintStrength: b.glassTintStrength,
    headlineAccentColor: b.headlineAccentColor,
    bodyTextColor: b.bodyTextColor,
    mutedTextColor: b.mutedTextColor,
    eyebrowColor: b.eyebrowColor,
    footerTintColor: b.footerTintColor,
    skeletonBaseColor: b.skeletonBaseColor,
    skeletonShimmerColor: b.skeletonShimmerColor,
  });
}

export function useSchoolTheme() {
  const [branding, setBranding] = useState<SchoolBranding>(DEFAULT_BRANDING);
  const [palette, setPalette] = useState<DerivedPalette>(() =>
    buildPaletteFromBranding(DEFAULT_BRANDING)
  );
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [, startTransition] = useTransition();

  useEffect(() => {
    let active = true;

    apiClient
      .get<BackendSchoolConfigResponse>('/schools/config')
      .then((response) => {
        if (!active || !response.data) return;
        const raw = response.data;
        const nestedBranding = raw.branding || {};
        const nestedSettings = raw.settings || {};

        const resolvedPrimary =
          raw.primaryColor ||
          raw.primary_color ||
          nestedBranding.primaryColor ||
          DEFAULT_BRANDING.primaryColor;

        const resolvedTier = raw.tier || DEFAULT_BRANDING.tier;

        const incomingIntro: Partial<IntroSiteConfig> | undefined =
          nestedSettings.intro_site_config || nestedBranding.introConfig;

        const mergedIntroConfig: IntroSiteConfig = incomingIntro
          ? {
              ...DEFAULT_INTRO_CONFIG,
              ...incomingIntro,
              heroTitle: incomingIntro.heroTitle || DEFAULT_INTRO_CONFIG.heroTitle,
              heroSubtitle: incomingIntro.heroSubtitle || DEFAULT_INTRO_CONFIG.heroSubtitle,
              heroImage: incomingIntro.heroImage || DEFAULT_INTRO_CONFIG.heroImage,
              contactEmail: incomingIntro.contactEmail || DEFAULT_INTRO_CONFIG.contactEmail,
              contactPhone: incomingIntro.contactPhone || DEFAULT_INTRO_CONFIG.contactPhone,
              address: incomingIntro.address || DEFAULT_INTRO_CONFIG.address,
              featureCards: incomingIntro.featureCards ?? DEFAULT_INTRO_CONFIG.featureCards,
              heroSlides: incomingIntro.heroSlides ?? DEFAULT_INTRO_CONFIG.heroSlides,
              heroFloatingActions:
                incomingIntro.heroFloatingActions ?? DEFAULT_INTRO_CONFIG.heroFloatingActions,
              trustHighlights:
                incomingIntro.trustHighlights ?? DEFAULT_INTRO_CONFIG.trustHighlights,
              navLinks: incomingIntro.navLinks ?? DEFAULT_INTRO_CONFIG.navLinks,
              pillars: incomingIntro.pillars ?? DEFAULT_INTRO_CONFIG.pillars,
              events: incomingIntro.events ?? DEFAULT_INTRO_CONFIG.events,
              quickTermDates:
                incomingIntro.quickTermDates ?? DEFAULT_INTRO_CONFIG.quickTermDates,
              customPages: incomingIntro.customPages ?? DEFAULT_INTRO_CONFIG.customPages,
              overviewStory: {
                ...DEFAULT_INTRO_CONFIG.overviewStory,
                ...(incomingIntro.overviewStory || {}),
              },
              missionQuote: incomingIntro.missionQuote ?? DEFAULT_INTRO_CONFIG.missionQuote,
              ctaBanner: incomingIntro.ctaBanner ?? DEFAULT_INTRO_CONFIG.ctaBanner,
            }
          : DEFAULT_INTRO_CONFIG;

        const mergedBranding: SchoolBranding = {
          schoolName: raw.schoolName || raw.school_name || DEFAULT_BRANDING.schoolName,
          motto: raw.motto || nestedBranding.motto || DEFAULT_BRANDING.motto,
          logoUrl: raw.logoUrl || raw.logo_url || nestedBranding.logoUrl || DEFAULT_BRANDING.logoUrl,
          watermarkUrl:
            raw.watermarkUrl ||
            raw.watermark_url ||
            nestedBranding.watermarkUrl ||
            DEFAULT_BRANDING.watermarkUrl,
          primaryColor: resolvedPrimary,
          accentColor:
            raw.accentColor ||
            raw.accent_color ||
            nestedBranding.accentColor ||
            DEFAULT_BRANDING.accentColor,
          motif: raw.motif || nestedBranding.motif || DEFAULT_BRANDING.motif,
          tier: resolvedTier,
          hasIntroWebsite:
            raw.hasIntroWebsite ??
            raw.has_intro_website ??
            nestedSettings.has_intro_website ??
            DEFAULT_BRANDING.hasIntroWebsite,
          minimumPaymentPercentage:
            raw.minimum_payment_percentage ?? DEFAULT_BRANDING.minimumPaymentPercentage,
          surfaceStyle: nestedBranding.surfaceStyle || DEFAULT_BRANDING.surfaceStyle,
          glassTintStrength:
            nestedBranding.glassTintStrength || DEFAULT_BRANDING.glassTintStrength,
          headlineColor: nestedBranding.headlineColor,
          headlineAccentColor: nestedBranding.headlineAccentColor,
          bodyTextColor: nestedBranding.bodyTextColor,
          mutedTextColor: nestedBranding.mutedTextColor,
          eyebrowColor: nestedBranding.eyebrowColor,
          footerTintColor: nestedBranding.footerTintColor,
          skeletonBaseColor: nestedBranding.skeletonBaseColor,
          skeletonShimmerColor: nestedBranding.skeletonShimmerColor,
          introConfig: mergedIntroConfig,
          admissionsConfig: nestedSettings.admissions_config || DEFAULT_ADMISSIONS_CONFIG,
          loginHeroMode:
            nestedBranding.loginHeroMode || (resolvedTier === 2 ? 'hybrid' : 'bespoke-svg'),
          loginShowcaseSvg: nestedBranding.loginShowcaseSvg,
          loginHeadline: nestedBranding.loginHeadline,
          loginSubtext: nestedBranding.loginSubtext,
          hidePlatformCredit: nestedBranding.hidePlatformCredit ?? false,
        };

        startTransition(() => {
          setBranding(mergedBranding);
          setPalette(buildPaletteFromBranding(mergedBranding));
        });
      })
      .catch(() => {
        if (active) {
          setPalette(buildPaletteFromBranding(DEFAULT_BRANDING));
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    const activeSurface: SurfaceStyle = branding.surfaceStyle || 'soft';

    root.setAttribute('data-surface', activeSurface);
    root.style.setProperty('--color-primary', palette.primary);
    root.style.setProperty('--color-primary-hover', palette.primaryHover);
    root.style.setProperty('--color-primary-subtle', palette.primarySubtle);
    root.style.setProperty('--color-primary-border', palette.primaryBorder);
    root.style.setProperty('--color-text-on-primary', palette.textOnPrimary);
    root.style.setProperty('--color-accent', palette.accent);
    root.style.setProperty('--color-body-text', palette.bodyText);
    root.style.setProperty('--color-muted-text', palette.mutedText);
    root.style.setProperty('--color-eyebrow', palette.eyebrow);
    root.style.setProperty('--color-glass-bg', palette.glassBg);
    root.style.setProperty('--color-glass-border', palette.glassBorder);
    root.style.setProperty('--color-glass-shadow', palette.glassShadow);
    root.style.setProperty('--color-footer-bg', palette.footerBg);
    root.style.setProperty('--color-footer-surface', palette.footerSurface);
    root.style.setProperty('--color-footer-border', palette.footerBorder);
    root.style.setProperty('--color-skeleton-base', palette.skeletonBase);
    root.style.setProperty('--color-skeleton-shimmer', palette.skeletonShimmer);
    root.style.setProperty(
      '--school-watermark-url',
      `url("${branding.watermarkUrl || DEFAULT_BRANDING.watermarkUrl}")`
    );
  }, [palette, branding.watermarkUrl, branding.surfaceStyle]);

  return {
    branding,
    palette,
    surfaceStyle: branding.surfaceStyle || 'soft',
    introConfig: branding.introConfig || DEFAULT_INTRO_CONFIG,
    admissionsConfig: branding.admissionsConfig || DEFAULT_ADMISSIONS_CONFIG,
    minimumPaymentPercentage: branding.minimumPaymentPercentage ?? 60,
    isLoading,
    isTier1: branding.tier === 1,
    isTier2: branding.tier === 2,
  };
}
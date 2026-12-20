// src/app/(intro_site)/about/page.tsx
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSchoolTheme, DEFAULT_INTRO_CONFIG } from '@/hooks/useSchoolTheme';
import { IntroNavbar } from '@/components/intro/IntroNavbar';
import { IntroFooter } from '@/components/intro/IntroFooter';
import { ScrollReveal } from '@/components/intro/ScrollReveal';
import { PageSkeleton } from '@/components/intro/PageSkeleton';
import { SchoolCrestFallback } from '@/components/auth/WhiteLabelShowcaseSvg';
import {
  Target,
  Eye,
  Compass,
  BookOpen,
  ShieldCheck,
  Users,
  ChevronRight,
  Building2,
} from 'lucide-react';

export default function AboutPage() {
  const { branding, palette, introConfig, isLoading } = useSchoolTheme();
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  if (isLoading) return <PageSkeleton />;

  const config = introConfig || DEFAULT_INTRO_CONFIG;
  const primaryColor = palette.primary || branding.primaryColor;
  const textOnPrimary = palette.textOnPrimary || '#FFFFFF';
  const heroHeadlineColor = branding.headlineColor || textOnPrimary;
  const heroAccentColor = branding.headlineAccentColor || palette.accentText;
  const schoolName = branding.schoolName || 'School Portal';

  const heroImage =
    config.overviewStory?.storyImage ||
    config.heroImage ||
    'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=1800';

  const stats = config.aboutStats || [
    { value: '18:1', label: 'Student–Teacher Ratio' },
    { value: '98%', label: 'Exam Credit Pass Rate' },
    { value: '14+', label: 'Clubs & Societies' },
    { value: '100%', label: 'Dedicated Faculty' },
  ];

  const coreValues = config.coreValues || [
    {
      title: 'Academic Integrity',
      description: 'Original thinking, steady preparation, and transparent evaluation at every level.',
    },
    {
      title: 'Moral Character',
      description: 'Respect, self-discipline, empathy, and accountability shaped inside and beyond class.',
    },
    {
      title: 'Global Readiness',
      description: 'Strong foundations in digital literacy, sciences, and confident communication.',
    },
    {
      title: 'Community Care',
      description: 'Close partnership between educators, parents, and resident pastoral mentors.',
    },
  ];

  const valueIcons = [BookOpen, ShieldCheck, Compass, Users];

  const missionText =
    config.mission ||
    'To nurture intellectual curiosity, ethical responsibility, and disciplined study habits in every learner through attentive teaching and modern learning tools.';
  const visionText =
    config.vision ||
    'To develop principled, capable graduates prepared to excel in higher education and contribute thoughtfully to their communities and professions.';

  const principal = config.principalMessage || {
    name: 'School Leadership',
    title: 'Office of the Principal',
    quote:
      config.missionQuote?.text ||
      'Every child carries distinct strengths; our responsibility is to build an environment where those strengths grow into lasting character and capability.',
    body: `${schoolName} brings together dedicated teachers, structured pastoral support, and purposeful facilities so students flourish academically, socially, and personally.`,
  };

  const getInitials = (name: string) =>
    name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((w) => w[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBFD] text-slate-900">
      <IntroNavbar branding={branding} palette={palette} introConfig={config} />

      <main className="flex-1 w-full max-w-[1540px] mx-auto px-5 sm:px-8 lg:px-12 pt-5 pb-16 sm:pb-20 space-y-10 sm:space-y-14">
        {/* Breadcrumb Trail */}
        <nav
          aria-label="Breadcrumb"
          className="text-[11px] font-medium flex items-center gap-1.5"
          style={{ color: palette.mutedText }}
        >
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <span>/</span>
          <span className="text-slate-900">About</span>
        </nav>

        {/* 1. Floating Rounded Hero Card */}
        <ScrollReveal>
          <section
            className="relative rounded-[28px] sm:rounded-[34px] overflow-hidden px-7 sm:px-12 lg:px-16 py-14 sm:py-22 shadow-[0_24px_56px_-24px_rgba(15,23,42,0.34)]"
            style={{
              background: `linear-gradient(135deg, ${primaryColor} 0%, ${palette.primaryHover} 100%)`,
              color: textOnPrimary,
            }}
          >
            {!failedImages['hero'] && (
              <>
                <Image
                  src={heroImage}
                  alt={schoolName}
                  fill
                  priority
                  className="object-cover opacity-35"
                  onError={() => setFailedImages((prev) => ({ ...prev, hero: true }))}
                  unoptimized
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(120deg, ${primaryColor}E8 0%, rgba(15,23,42,0.72) 100%)`,
                  }}
                />
              </>
            )}

            <div className="relative z-10 max-w-2xl space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-widest opacity-80">
                About Our Institution
              </p>
              <h1
                className="font-sans text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]"
                style={{ color: heroHeadlineColor }}
              >
                Heritage, Mission &{' '}
                <span style={{ color: heroAccentColor }}>Community</span>
              </h1>
              <p className="text-xs sm:text-base opacity-88 leading-relaxed">
                Learn about the philosophy, educators, and standards guiding daily life at{' '}
                {schoolName}.
              </p>
            </div>
          </section>
        </ScrollReveal>

        {/* 2. Foundational Story Split Card */}
        <ScrollReveal delayMs={50}>
          <section className="nx-surface overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 p-8 sm:p-12 lg:p-14 space-y-5">
              <div
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider"
                style={{ color: palette.eyebrow }}
              >
                <Building2 className="w-4 h-4" />
                <span>
                  {config.foundedYear ? `Established ${config.foundedYear}` : 'Our Story'}
                </span>
              </div>
              <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                Foundational Heritage
              </h2>
              <p
                className="text-sm sm:text-[15px] leading-relaxed"
                style={{ color: palette.bodyText }}
              >
                {config.overviewStory?.body}
              </p>
              <div className="pt-2">
                <Link
                  href="/admissions"
                  className="nx-press inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-semibold shadow-xs"
                  style={{ backgroundColor: primaryColor, color: textOnPrimary }}
                >
                  <span>Explore Admissions</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 relative h-72 sm:h-105 bg-slate-100">
              {!failedImages['story'] ? (
                <Image
                  src={heroImage}
                  alt={`Campus life at ${schoolName}`}
                  fill
                  className="object-cover"
                  onError={() => setFailedImages((prev) => ({ ...prev, story: true }))}
                  unoptimized
                />
              ) : (
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, ${primaryColor}20 0%, ${primaryColor}08 100%)`,
                  }}
                >
                  <SchoolCrestFallback color={primaryColor} className="h-16 w-16 opacity-35" />
                </div>
              )}
            </div>
          </section>
        </ScrollReveal>

        {/* 3. Tabular Stats Strip */}
        <ScrollReveal delayMs={60}>
          <section className="nx-surface p-8 sm:p-10 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {stats.map((stat, i) => (
              <div key={i} className="space-y-1.5">
                <p
                  className="font-sans tabular-nums text-3xl sm:text-4xl font-semibold tracking-tight"
                  style={{ color: palette.eyebrow }}
                >
                  {stat.value}
                </p>
                <p
                  className="text-[11px] font-medium uppercase tracking-wider"
                  style={{ color: palette.mutedText }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </section>
        </ScrollReveal>

        {/* 4. Mission & Vision Pair */}
        <ScrollReveal delayMs={80}>
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="nx-surface p-8 space-y-4">
              <div
                className="h-11 w-11 rounded-2xl flex items-center justify-center"
                style={{ backgroundColor: palette.primarySubtle, color: palette.eyebrow }}
              >
                <Target className="w-5 h-5" />
              </div>
              <h2 className="font-sans text-xl font-semibold tracking-tight text-slate-900">
                Our Mission
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: palette.bodyText }}>
                {missionText}
              </p>
            </div>

            <div className="nx-surface p-8 space-y-4">
              <div
                className="h-11 w-11 rounded-2xl flex items-center justify-center"
                style={{ backgroundColor: palette.primarySubtle, color: palette.eyebrow }}
              >
                <Eye className="w-5 h-5" />
              </div>
              <h2 className="font-sans text-xl font-semibold tracking-tight text-slate-900">
                Our Vision
              </h2>
              <p className="text-sm leading-relaxed" style={{ color: palette.bodyText }}>
                {visionText}
              </p>
            </div>
          </section>
        </ScrollReveal>

        {/* 5. Core Values Grid */}
        <ScrollReveal delayMs={80}>
          <section className="space-y-6">
            <div className="space-y-1">
              <p
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: palette.eyebrow }}
              >
                What Guides Us
              </p>
              <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                Core Institutional Values
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {coreValues.map((value, idx) => {
                const Icon = valueIcons[idx % valueIcons.length];
                return (
                  <div
                    key={value.title}
                    className="nx-surface nx-press p-6 space-y-3 hover:shadow-md"
                  >
                    <div
                      className="h-10 w-10 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: palette.primarySubtle, color: palette.eyebrow }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-sans text-base font-semibold text-slate-900 tracking-tight">
                      {value.title}
                    </h3>
                    <p className="text-xs leading-relaxed" style={{ color: palette.mutedText }}>
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        </ScrollReveal>

        {/* 6. Principal's Welcome & Philosophy */}
        <ScrollReveal delayMs={90}>
          <section className="nx-surface p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 flex flex-col items-start lg:items-center text-left lg:text-center space-y-3">
              {principal.photoUrl && !failedImages['principal'] ? (
                <div className="relative h-28 w-28 rounded-3xl overflow-hidden bg-slate-100 shadow-sm">
                  <Image
                    src={principal.photoUrl}
                    alt={principal.name}
                    fill
                    className="object-cover"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, principal: true }))
                    }
                    unoptimized
                  />
                </div>
              ) : (
                <div
                  className="h-24 w-24 rounded-3xl flex items-center justify-center font-sans text-2xl font-semibold"
                  style={{ backgroundColor: palette.primarySubtle, color: palette.eyebrow }}
                >
                  {getInitials(principal.name)}
                </div>
              )}
              <div>
                <p className="text-sm font-semibold text-slate-900">{principal.name}</p>
                <p className="text-xs" style={{ color: palette.mutedText }}>
                  {principal.title}
                </p>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <blockquote className="font-sans text-xl sm:text-2xl font-medium text-slate-800 leading-snug tracking-tight">
                &ldquo;{principal.quote}&rdquo;
              </blockquote>
              <p className="text-sm leading-relaxed" style={{ color: palette.bodyText }}>
                {principal.body}
              </p>
            </div>
          </section>
        </ScrollReveal>

        {/* 7. Optional Heritage Milestones (Renders when configured by Tenant Admin) */}
        {config.milestones && config.milestones.length > 0 && (
          <ScrollReveal delayMs={80}>
            <section className="space-y-6">
              <div className="space-y-1">
                <p
                  className="text-xs font-semibold uppercase tracking-widest"
                  style={{ color: palette.eyebrow }}
                >
                  History
                </p>
                <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                  Key Milestones
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {config.milestones.map((m) => (
                  <div key={`${m.year}-${m.title}`} className="nx-surface p-6 space-y-2">
                    <p
                      className="text-lg font-semibold tabular-nums"
                      style={{ color: palette.eyebrow }}
                    >
                      {m.year}
                    </p>
                    <h3 className="text-sm font-semibold text-slate-900">{m.title}</h3>
                    <p className="text-xs leading-relaxed" style={{ color: palette.mutedText }}>
                      {m.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </ScrollReveal>
        )}

        {/* 8. Optional Leadership Team (Renders when configured by Tenant Admin) */}
        {config.leadership && config.leadership.length > 0 && (
          <ScrollReveal delayMs={80}>
            <section className="space-y-6">
              <div className="space-y-1">
                <p
                  className="text-xs font-semibold uppercase tracking-widest"
                  style={{ color: palette.eyebrow }}
                >
                  Academic Leadership
                </p>
                <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                  Meet Our Team
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {config.leadership.map((member) => {
                  const key = `leader-${member.name}`;
                  return (
                    <div key={member.name} className="nx-surface p-6 space-y-3">
                      <div className="flex items-center gap-4">
                        {member.photoUrl && !failedImages[key] ? (
                          <Image
                            src={member.photoUrl}
                            alt={member.name}
                            width={56}
                            height={56}
                            className="h-14 w-14 rounded-2xl object-cover shrink-0"
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [key]: true }))
                            }
                            unoptimized
                          />
                        ) : (
                          <div
                            className="h-14 w-14 rounded-2xl flex items-center justify-center text-sm font-semibold shrink-0"
                            style={{ backgroundColor: palette.primarySubtle, color: palette.eyebrow }}
                          >
                            {getInitials(member.name)}
                          </div>
                        )}
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{member.name}</p>
                          <p className="text-xs" style={{ color: palette.eyebrow }}>
                            {member.role}
                          </p>
                        </div>
                      </div>
                      {member.bio && (
                        <p className="text-xs leading-relaxed" style={{ color: palette.mutedText }}>
                          {member.bio}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </ScrollReveal>
        )}
      </main>

      <IntroFooter branding={branding} palette={palette} introConfig={config} />
    </div>
  );
}
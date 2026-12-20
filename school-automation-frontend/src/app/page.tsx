// src/app/page.tsx
'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSchoolTheme, DEFAULT_INTRO_CONFIG } from '@/hooks/useSchoolTheme';
import { IntroSplash } from '@/components/intro/IntroSplash';
import { PageSkeleton } from '@/components/intro/PageSkeleton';
import { IntroNavbar } from '@/components/intro/IntroNavbar';
import { HeroCarousel } from '@/components/intro/HeroCarousel';
import { EventsSection } from '@/components/intro/EventsSection';
import { IntroFooter } from '@/components/intro/IntroFooter';
import { ScrollReveal } from '@/components/intro/ScrollReveal';
import { SchoolCrestFallback } from '@/components/auth/WhiteLabelShowcaseSvg';
import { ChevronRight } from 'lucide-react';

export default function HomePage() {
  const router = useRouter();
  const { branding, palette, introConfig, isLoading } = useSchoolTheme();
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (isLoading) return;
    if (!branding.hasIntroWebsite) {
      router.replace(branding.tier === 1 ? '/check-result' : '/login');
    }
  }, [isLoading, branding.hasIntroWebsite, branding.tier, router]);

  if (isLoading || !branding.hasIntroWebsite) {
    return <PageSkeleton />;
  }

  const config = introConfig || DEFAULT_INTRO_CONFIG;

  const slides =
    config.heroSlides && config.heroSlides.length > 0
      ? config.heroSlides
      : [
          {
            id: 'default-slide',
            imageUrl: config.heroImage,
            headline: config.heroTitle,
            accentLastWord: true,
            subtext: config.heroSubtitle,
            ctaLabel: 'Explore Admissions',
            ctaHref: '/admissions',
          },
        ];

  const floatingActions = config.heroFloatingActions || [
    { id: 'act-apply', label: 'Apply', href: '/admissions' },
    { id: 'act-visit', label: 'Visit', href: '/admissions#assessment-booking' },
    { id: 'act-events', label: 'Events', href: '/events' },
  ];

  const pillars = config.pillars || [];
  const story = config.overviewStory;

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBFD] text-slate-900">
      <IntroSplash
        schoolName={branding.schoolName || 'School Portal'}
        logoUrl={branding.logoUrl}
        primaryColor={palette.primary}
        accentColor={palette.accent}
      />

      <IntroNavbar branding={branding} palette={palette} introConfig={config} />

      <main className="flex-1">
        {/* 1. Full-Width Draggable Hero Carousel + Trust Strip */}
        <HeroCarousel
          branding={branding}
          palette={palette}
          slides={slides}
          floatingActions={floatingActions}
          trustHighlights={config.trustHighlights}
          intervalMs={config.carouselIntervalMs || 5500}
        />

        {/* 2. Widescreen Pillar Cards */}
        {pillars.length > 0 && (
          <section className="w-full max-w-[1540px] mx-auto px-5 sm:px-8 lg:px-12 pt-4 pb-12 sm:pb-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {pillars.slice(0, 3).map((pillar, idx) => (
                <ScrollReveal key={pillar.id} delayMs={idx * 80}>
                  <Link href={pillar.href} className="nx-press group block">
                    <div className="relative h-64 sm:h-72 w-full rounded-3xl overflow-hidden bg-slate-200 shadow-xs">
                      {!failedImages[pillar.id] ? (
                        <Image
                          src={pillar.imageUrl}
                          alt={pillar.title}
                          fill
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [pillar.id]: true }))
                          }
                          unoptimized
                        />
                      ) : (
                        <div
                          className="absolute inset-0 flex items-center justify-center"
                          style={{
                            background: `linear-gradient(135deg, ${palette.primary}22 0%, ${palette.primary}08 100%)`,
                          }}
                        >
                          <SchoolCrestFallback color={palette.primary} className="h-14 w-14 opacity-40" />
                        </div>
                      )}
                    </div>

                    <div className="nx-dock relative z-10 -mt-10 mx-4 p-4 sm:p-5 transition-transform duration-300 group-hover:-translate-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-sans text-base font-semibold tracking-tight text-slate-900">
                          {pillar.title}
                        </p>
                        <ChevronRight
                          className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                          style={{ color: palette.primary }}
                        />
                      </div>
                      {pillar.description && (
                        <p
                          className="text-xs leading-relaxed mt-1"
                          style={{ color: palette.mutedText }}
                        >
                          {pillar.description}
                        </p>
                      )}
                    </div>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </section>
        )}

        {/* 3. Editorial "Who We Are" Split Showcase */}
        <section className="py-12 sm:py-16 bg-white border-y border-slate-100">
          <div className="w-full max-w-[1540px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <ScrollReveal className="lg:col-span-6 relative">
              <div className="relative h-72 sm:h-105 w-full rounded-[30px] overflow-hidden bg-slate-100 shadow-[0_22px_50px_-24px_rgba(15,23,42,0.22)]">
                {!failedImages['story'] ? (
                  <Image
                    src={story.storyImage}
                    alt={story.title}
                    fill
                    className="object-cover"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, story: true }))
                    }
                    unoptimized
                  />
                ) : (
                  <div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{
                      background: `linear-gradient(135deg, ${palette.primary}25 0%, ${palette.primary}08 100%)`,
                    }}
                  >
                    <SchoolCrestFallback color={palette.primary} className="h-16 w-16 opacity-35" />
                  </div>
                )}
              </div>

              <div className="nx-dock hidden sm:block absolute -bottom-5 right-6 max-w-60 p-4">
                <p
                  className="text-[10px] font-semibold uppercase tracking-widest"
                  style={{ color: palette.eyebrow }}
                >
                  {branding.schoolName}
                </p>
                <p className="text-xs font-medium text-slate-700 mt-1 leading-snug">
                  {branding.motto || 'Dedicated to character, scholarship, and leadership.'}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={90} className="lg:col-span-6 space-y-5 max-w-2xl">
              {story.eyebrow && (
                <p
                  className="text-xs font-semibold uppercase tracking-widest"
                  style={{ color: palette.eyebrow }}
                >
                  {story.eyebrow}
                </p>
              )}
              <h2 className="font-sans text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight leading-tight">
                {story.title}
              </h2>
              <p
                className="text-sm sm:text-[15px] leading-relaxed"
                style={{ color: palette.bodyText }}
              >
                {story.body}
              </p>
              <div className="pt-2">
                <Link
                  href={story.ctaHref || '/about'}
                  className="nx-press inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-xs sm:text-sm font-semibold shadow-xs"
                  style={{
                    backgroundColor: palette.primary,
                    color: palette.textOnPrimary || '#FFFFFF',
                  }}
                >
                  <span>{story.ctaLabel || 'Learn More'}</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </ScrollReveal>
          </div>
        </section>

        {/* 4. Mission Quote Surface */}
        {config.missionQuote?.text && (
          <section className="py-12 sm:py-16 px-5 sm:px-8 lg:px-12 bg-[#FBFBFD]">
            <ScrollReveal className="w-full max-w-4xl mx-auto">
              <div className="nx-surface px-7 sm:px-12 py-10 sm:py-14 text-center space-y-4">
                <blockquote className="font-sans text-xl sm:text-2xl lg:text-[26px] font-medium text-slate-800 tracking-[-0.02em] leading-snug">
                  &ldquo;{config.missionQuote.text}&rdquo;
                </blockquote>
                {config.missionQuote.attribution && (
                  <p
                    className="text-xs font-semibold uppercase tracking-widest"
                    style={{ color: palette.eyebrow }}
                  >
                    {config.missionQuote.attribution}
                  </p>
                )}
              </div>
            </ScrollReveal>
          </section>
        )}

        {/* 5. News & Events Strip */}
        <EventsSection events={config.events || []} palette={palette} />
      </main>

      <IntroFooter branding={branding} palette={palette} introConfig={config} />
    </div>
  );
}
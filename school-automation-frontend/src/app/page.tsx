// src/app/page.tsx
'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSchoolTheme, DEFAULT_INTRO_CONFIG } from '@/hooks/useSchoolTheme';
import { SchoolCrestLoader } from '@/components/ui/SchoolCrestLoader';
import { IntroNavbar } from '@/components/intro/IntroNavbar';
import { HeroCarousel } from '@/components/intro/HeroCarousel';
import { EventsSection } from '@/components/intro/EventsSection';
import { IntroFooter } from '@/components/intro/IntroFooter';
import { ScrollReveal } from '@/components/intro/ScrollReveal';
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
    return (
      <div className="min-h-screen bg-[#FBFBFD] flex items-center justify-center">
        <SchoolCrestLoader
          schoolName={branding.schoolName || 'School Portal'}
          logoUrl={branding.logoUrl}
          primaryColor={palette.primary}
          accentColor={branding.accentColor}
          variant="light"
          message={
            branding.hasIntroWebsite ? 'Loading campus site...' : 'Opening portal...'
          }
        />
      </div>
    );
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
      <IntroNavbar branding={branding} palette={palette} introConfig={config} />

      <main className="flex-1">
        {/* 1. Floating Rounded Hero Carousel + Glass Quick-Action Dock */}
        <HeroCarousel
          branding={branding}
          palette={palette}
          slides={slides}
          floatingActions={floatingActions}
          intervalMs={config.carouselIntervalMs || 5500}
        />

        {/* 2. Rounded Pillar Cards With Floating Glass Caption Offset */}
        {pillars.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-10 pb-14 sm:pb-20">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {pillars.slice(0, 3).map((pillar, idx) => (
                <ScrollReveal key={pillar.id} delayMs={idx * 90}>
                  <Link href={pillar.href} className="group block">
                    <div className="relative h-64 sm:h-72 w-full rounded-3xl overflow-hidden bg-slate-200 shadow-sm">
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
                          className="absolute inset-0"
                          style={{
                            background: `linear-gradient(135deg, ${palette.primary}30 0%, ${palette.primary}10 100%)`,
                          }}
                        />
                      )}
                    </div>

                    {/* Floating Text Card Coming Gently Off Photo */}
                    <div className="relative z-10 -mt-10 mx-4 rounded-2xl bg-white/88 backdrop-blur-xl border border-white/80 shadow-[0_14px_34px_-16px_rgba(15,23,42,0.18)] p-4 sm:p-5 transition-transform duration-300 group-hover:-translate-y-1">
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
                        <p className="text-xs text-slate-500 leading-relaxed mt-1">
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

        {/* 3. Rounded Editorial "Who We Are" Split Showcase */}
        <section className="py-12 sm:py-20 bg-white border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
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
                    className="absolute inset-0"
                    style={{
                      background: `linear-gradient(135deg, ${palette.primary}25 0%, ${palette.primary}08 100%)`,
                    }}
                  />
                )}
              </div>

              {/* Floating Frosted Accent Card */}
              <div className="hidden sm:block absolute -bottom-6 right-6 max-w-57.5 rounded-2xl bg-white/82 backdrop-blur-2xl border border-white/80 shadow-[0_18px_40px_-14px_rgba(15,23,42,0.20)] p-4">
                <p
                  className="text-[10px] font-semibold uppercase tracking-widest"
                  style={{ color: palette.primary }}
                >
                  {branding.schoolName}
                </p>
                <p className="text-xs font-medium text-slate-700 mt-1 leading-snug">
                  {branding.motto || 'Dedicated to character, scholarship, and leadership.'}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delayMs={100} className="lg:col-span-6 space-y-5 max-w-xl">
              {story.eyebrow && (
                <p
                  className="text-xs font-semibold uppercase tracking-widest"
                  style={{ color: palette.primary }}
                >
                  {story.eyebrow}
                </p>
              )}
              <h2 className="font-sans text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight leading-tight">
                {story.title}
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                {story.body}
              </p>
              <div className="pt-2">
                <Link
                  href={story.ctaHref || '/about'}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-xs sm:text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 shadow-xs"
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

        {/* 4. Mission Quote Band */}
        {config.missionQuote?.text && (
          <section className="relative py-16 sm:py-24 px-4 sm:px-6 bg-[#FBFBFD] overflow-hidden">
            <ScrollReveal className="max-w-3xl mx-auto">
              <div className="rounded-4xl bg-white/80 backdrop-blur-xl border border-slate-200/60 shadow-[0_18px_48px_-24px_rgba(15,23,42,0.12)] px-7 sm:px-12 py-12 sm:py-16 text-center space-y-5">
                <blockquote className="font-sans text-xl sm:text-2xl lg:text-[27px] font-medium text-slate-800 tracking-[-0.02em] leading-snug">
                  &ldquo;{config.missionQuote.text}&rdquo;
                </blockquote>
                {config.missionQuote.attribution && (
                  <p
                    className="text-xs font-semibold uppercase tracking-widest"
                    style={{ color: palette.primary }}
                  >
                    {config.missionQuote.attribution}
                  </p>
                )}
              </div>
            </ScrollReveal>
          </section>
        )}

        {/* 5. Rounded News & Events Strip */}
        <EventsSection events={config.events || []} palette={palette} />
      </main>

      <IntroFooter branding={branding} palette={palette} introConfig={config} />
    </div>
  );
}
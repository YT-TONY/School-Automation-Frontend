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
      <div className="min-h-screen bg-white flex items-center justify-center">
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
  const accentColor = branding.accentColor || '#D97706';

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
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <IntroNavbar branding={branding} palette={palette} introConfig={config} />

      <main className="flex-1">
        {/* 1. Dynamic Auto-Advancing Hero Carousel + Overlapping Action Strip */}
        <HeroCarousel
          branding={branding}
          palette={palette}
          slides={slides}
          floatingActions={floatingActions}
          intervalMs={config.carouselIntervalMs || 5500}
        />

        {/* 2. 3-Column Pillar Cards Strip (Matches Reference Rhythm) */}
        {pillars.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24 pb-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
              {pillars.slice(0, 3).map((pillar) => (
                <Link key={pillar.id} href={pillar.href} className="group block">
                  <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-slate-100">
                    {!failedImages[pillar.id] ? (
                      <Image
                        src={pillar.imageUrl}
                        alt={pillar.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [pillar.id]: true }))
                        }
                        unoptimized
                      />
                    ) : (
                      <div
                        className="absolute inset-0 opacity-20"
                        style={{ backgroundColor: palette.primary }}
                      />
                    )}
                  </div>

                  <div className="pt-4 space-y-1">
                    <p
                      className="inline-flex items-center gap-1 font-serif text-base font-bold group-hover:underline"
                      style={{ color: palette.primary }}
                    >
                      <span>{pillar.title}</span>
                      <ChevronRight
                        className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                        style={{ color: accentColor }}
                      />
                    </p>
                    {pillar.description && (
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {pillar.description}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* 3. Asymmetric Editorial "Who We Are" Section */}
        <section className="py-14 sm:py-20 bg-[#F8FAFC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <div className="relative h-72 sm:h-96 w-full overflow-hidden bg-slate-200 shadow-sm">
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
                    className="absolute inset-0 opacity-15"
                    style={{ backgroundColor: palette.primary }}
                  />
                )}
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5 max-w-xl">
              {story.eyebrow && (
                <p
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: palette.primary }}
                >
                  {story.eyebrow}
                </p>
              )}
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
                {story.title}
              </h2>
              <div
                className="h-0.5 w-16"
                style={{ backgroundColor: accentColor }}
              />
              <p className="text-sm text-slate-600 leading-relaxed">
                {story.body}
              </p>
              <div className="pt-2">
                <Link
                  href={story.ctaHref || '/about'}
                  className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-wider border transition-colors hover:bg-slate-900 hover:text-white"
                  style={{
                    borderColor: palette.primary,
                    color: palette.primary,
                  }}
                >
                  <span>{story.ctaLabel || 'Learn More'}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Mission Quote Band (Subtle Ambient Watermark + Vertical Accent Rule) */}
        {config.missionQuote?.text && (
          <section className="relative py-16 sm:py-24 px-4 sm:px-6 bg-white overflow-hidden">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.03] pointer-events-none"
              style={{
                backgroundImage: `url("${branding.watermarkUrl}")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 10% center',
                backgroundSize: '340px 340px',
              }}
            />

            <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
              <div
                className="h-12 w-px mx-auto"
                style={{ backgroundColor: accentColor }}
              />
              <blockquote className="font-serif italic text-xl sm:text-2xl lg:text-[28px] text-slate-800 leading-relaxed">
                &ldquo;{config.missionQuote.text}&rdquo;
              </blockquote>
              {config.missionQuote.attribution && (
                <p
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: palette.primary }}
                >
                  — {config.missionQuote.attribution}
                </p>
              )}
              <div
                className="h-12 w-px mx-auto"
                style={{ backgroundColor: accentColor }}
              />
            </div>
          </section>
        )}

        {/* 5. News & Events Strip */}
        <EventsSection events={config.events || []} palette={palette} />
      </main>

      <IntroFooter branding={branding} palette={palette} introConfig={config} />
    </div>
  );
}
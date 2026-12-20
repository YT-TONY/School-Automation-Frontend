// src/app/(intro_site)/[slug]/page.tsx
'use client';

import React, { Suspense, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useSchoolTheme, DEFAULT_INTRO_CONFIG } from '@/hooks/useSchoolTheme';
import { IntroNavbar } from '@/components/intro/IntroNavbar';
import { IntroFooter } from '@/components/intro/IntroFooter';
import { DynamicPageBlocks } from '@/components/intro/DynamicPageBlocks';
import { SchoolCrestLoader } from '@/components/ui/SchoolCrestLoader';

function DynamicSchoolSubpageContent() {
  const params = useParams<{ slug: string }>();
  const slug = (params?.slug || '').toLowerCase();
  const { branding, palette, introConfig } = useSchoolTheme();
  const [failedHeroUrl, setFailedHeroUrl] = useState<string | null>(null);
  const config = introConfig || DEFAULT_INTRO_CONFIG;

  const page = (config.customPages || []).find(
    (p) => p.slug.toLowerCase() === slug
  );

  if (!page) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FBFBFD] text-slate-900">
        <IntroNavbar branding={branding} palette={palette} introConfig={config} />
        <main className="flex-1 flex flex-col items-center justify-center text-center px-6 py-24 space-y-4">
          <h1 className="font-sans text-3xl font-semibold tracking-tight text-slate-900">
            Page Not Found
          </h1>
          <p className="text-sm text-slate-600 max-w-md">
            This school has not published a page at /{slug} yet.
          </p>
          <Link
            href="/"
            className="px-5 py-2.5 rounded-2xl text-xs font-semibold transition-transform hover:-translate-y-0.5"
            style={{
              backgroundColor: palette.primary,
              color: palette.textOnPrimary || '#FFFFFF',
            }}
          >
            Return Home
          </Link>
        </main>
        <IntroFooter
          branding={branding}
          palette={palette}
          introConfig={config}
          showCtaBanner={false}
        />
      </div>
    );
  }

  const hasHeroImage = Boolean(page.heroImage && failedHeroUrl !== page.heroImage);

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBFD] text-slate-900">
      <IntroNavbar branding={branding} palette={palette} introConfig={config} />

      {/* Floating Rounded Hero Header */}
      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 pt-6 sm:pt-8">
        <div
          className="relative rounded-[28px] sm:rounded-[34px] overflow-hidden px-7 sm:px-12 lg:px-16 py-16 sm:py-24 shadow-[0_24px_56px_-24px_rgba(15,23,42,0.34)]"
          style={{
            backgroundColor: palette.primary,
            color: palette.textOnPrimary || '#FFFFFF',
          }}
        >
          {hasHeroImage && (
            <>
              <Image
                src={page.heroImage!}
                alt={page.title}
                fill
                priority
                className="object-cover opacity-35"
                onError={() => setFailedHeroUrl(page.heroImage!)}
                unoptimized
              />
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(125deg, ${palette.primary}E6 0%, rgba(15,23,42,0.68) 100%)`,
                }}
              />
            </>
          )}

          <div className="relative z-10 max-w-2xl space-y-3">
            {page.eyebrow && (
              <p className="text-xs font-semibold uppercase tracking-widest opacity-80">
                {page.eyebrow}
              </p>
            )}
            <h1 className="font-sans text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]">
              {page.title}
            </h1>
            {page.subtitle && (
              <p className="text-xs sm:text-base opacity-90 leading-relaxed">
                {page.subtitle}
              </p>
            )}
          </div>
        </div>
      </section>

      <main className="flex-1">
        <DynamicPageBlocks
          blocks={page.blocks}
          palette={palette}
          accentColor={branding.accentColor}
        />
      </main>

      <IntroFooter branding={branding} palette={palette} introConfig={config} />
    </div>
  );
}

export default function DynamicSchoolSubpage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FBFBFD] flex items-center justify-center">
          <SchoolCrestLoader schoolName="Loading page..." variant="light" />
        </div>
      }
    >
      <DynamicSchoolSubpageContent />
    </Suspense>
  );
}
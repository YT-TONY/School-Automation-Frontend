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
import { PageSkeleton } from '@/components/intro/PageSkeleton';
import { ScrollReveal } from '@/components/intro/ScrollReveal';

function renderAccentedTitle(title: string, accentColor: string) {
  const parts = title.trim().split(/\s+/);
  if (parts.length <= 1) return title;
  const last = parts.pop();
  return (
    <>
      {parts.join(' ')}{' '}
      <span style={{ color: accentColor }}>{last}</span>
    </>
  );
}

function DynamicSchoolSubpageContent() {
  const params = useParams<{ slug: string }>();
  const slug = (params?.slug || '').toLowerCase();
  const { branding, palette, introConfig, isLoading } = useSchoolTheme();
  const [failedHeroUrl, setFailedHeroUrl] = useState<string | null>(null);
  const config = introConfig || DEFAULT_INTRO_CONFIG;

  if (isLoading) return <PageSkeleton />;

  const page = (config.customPages || []).find(
    (p) => p.slug.toLowerCase() === slug
  );

  if (!page) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FBFBFD] text-slate-900">
        <IntroNavbar branding={branding} palette={palette} introConfig={config} />
        <main className="flex-1 w-full max-w-[1540px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-center py-20">
          <div className="nx-surface p-10 sm:p-14 text-center max-w-lg w-full space-y-4">
            <p
              className="text-[11px] font-semibold uppercase tracking-widest"
              style={{ color: palette.eyebrow }}
            >
              404 — Not Published
            </p>
            <h1 className="font-sans text-3xl font-semibold tracking-tight text-slate-900">
              Page Not Found
            </h1>
            <p className="text-sm leading-relaxed" style={{ color: palette.mutedText }}>
              This school has not published a page at /{slug} yet.
            </p>
            <div className="pt-2">
              <Link
                href="/"
                className="nx-press inline-flex items-center px-6 py-3 rounded-2xl text-xs font-semibold shadow-xs"
                style={{
                  backgroundColor: palette.primary,
                  color: palette.textOnPrimary || '#FFFFFF',
                }}
              >
                Return Home
              </Link>
            </div>
          </div>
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
  const heroHeadlineColor = branding.headlineColor || palette.textOnPrimary || '#FFFFFF';
  const heroAccentColor = branding.headlineAccentColor || palette.accentText;

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBFD] text-slate-900">
      <IntroNavbar branding={branding} palette={palette} introConfig={config} />

      <div className="w-full max-w-[1540px] mx-auto px-5 sm:px-8 lg:px-12 pt-5 space-y-5">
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
          <span className="text-slate-900">{page.title}</span>
        </nav>

        {/* Widescreen Floating Rounded Hero */}
        <ScrollReveal>
          <section
            className="relative rounded-[28px] sm:rounded-[34px] overflow-hidden px-7 sm:px-12 lg:px-16 py-14 sm:py-22 shadow-[0_24px_56px_-24px_rgba(15,23,42,0.34)]"
            style={{
              background: `linear-gradient(135deg, ${palette.primary} 0%, ${palette.primaryHover} 100%)`,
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
                <p className="text-[11px] font-semibold uppercase tracking-widest opacity-80">
                  {page.eyebrow}
                </p>
              )}
              <h1
                className="font-sans text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]"
                style={{ color: heroHeadlineColor }}
              >
                {renderAccentedTitle(page.title, heroAccentColor)}
              </h1>
              {page.subtitle && (
                <p className="text-xs sm:text-base opacity-90 leading-relaxed">
                  {page.subtitle}
                </p>
              )}
            </div>
          </section>
        </ScrollReveal>
      </div>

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
    <Suspense fallback={<PageSkeleton />}>
      <DynamicSchoolSubpageContent />
    </Suspense>
  );
}
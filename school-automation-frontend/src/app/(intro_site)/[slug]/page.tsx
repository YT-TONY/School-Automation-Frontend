// src/app/(intro_site)/[slug]/page.tsx
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useSchoolTheme, DEFAULT_INTRO_CONFIG } from '@/hooks/useSchoolTheme';
import { IntroNavbar } from '@/components/intro/IntroNavbar';
import { IntroFooter } from '@/components/intro/IntroFooter';
import { DynamicPageBlocks } from '@/components/intro/DynamicPageBlocks';

export default function DynamicSchoolSubpage() {
  const params = useParams<{ slug: string }>();
  const slug = (params?.slug || '').toLowerCase();
  const { branding, palette, introConfig } = useSchoolTheme();
  const config = introConfig || DEFAULT_INTRO_CONFIG;

  const page = (config.customPages || []).find(
    (p) => p.slug.toLowerCase() === slug
  );

  if (!page) {
    return (
      <div className="min-h-screen flex flex-col bg-white text-slate-900">
        <IntroNavbar branding={branding} palette={palette} introConfig={config} />
        <main className="flex-1 flex flex-col items-center justify-center text-center px-6 py-24 space-y-4">
          <h1 className="font-serif text-3xl font-bold text-slate-900">Page Not Found</h1>
          <p className="text-sm text-slate-600 max-w-md">
            This school has not published a page at /{slug} yet.
          </p>
          <Link
            href="/"
            className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider"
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

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <IntroNavbar branding={branding} palette={palette} introConfig={config} />

      {/* Subpage Hero Header */}
      <section
        className="relative py-16 sm:py-24 px-4 sm:px-6 overflow-hidden"
        style={{
          backgroundColor: palette.primary,
          color: palette.textOnPrimary || '#FFFFFF',
        }}
      >
        {page.heroImage && (
          <>
            <Image
              src={page.heroImage}
              alt={page.title}
              fill
              className="object-cover opacity-35"
              unoptimized
            />
            <div className="absolute inset-0 bg-slate-950/50" />
          </>
        )}

        <div className="relative z-10 max-w-7xl mx-auto space-y-3">
          {page.eyebrow && (
            <p className="text-xs font-bold uppercase tracking-widest opacity-85">
              {page.eyebrow}
            </p>
          )}
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
            {page.title}
          </h1>
          {page.subtitle && (
            <p className="text-xs sm:text-base opacity-90 max-w-2xl leading-relaxed">
              {page.subtitle}
            </p>
          )}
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
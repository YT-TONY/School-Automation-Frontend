// src/components/intro/IntroFooter.tsx
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SchoolBranding, DerivedPalette, IntroSiteConfig } from '@/types/theme';
import { SchoolCrestFallback } from '@/components/auth/WhiteLabelShowcaseSvg';
import { Mail, Phone, MapPin, ChevronRight } from 'lucide-react';

interface IntroFooterProps {
  branding: SchoolBranding;
  palette: DerivedPalette;
  introConfig: IntroSiteConfig;
  showCtaBanner?: boolean;
}

export const IntroFooter: React.FC<IntroFooterProps> = ({
  branding,
  palette,
  introConfig,
  showCtaBanner = true,
}) => {
  const [failedLogoUrl, setFailedLogoUrl] = useState<string | null>(null);
  const schoolName = branding.schoolName || 'School Portal';
  const hasValidLogo = Boolean(branding.logoUrl && failedLogoUrl !== branding.logoUrl);

  const quickLinks = (introConfig.navLinks || []).slice(0, 5);
  const extraLinks = (introConfig.customPages || []).slice(0, 4);

  return (
    <footer className="mt-auto bg-[#0B1426] text-slate-300">
      {/* Floating Rounded CTA Card */}
      {showCtaBanner && introConfig.ctaBanner && (
        <div className="bg-white pt-4 pb-10 px-4 sm:px-6">
          <div
            className="max-w-7xl mx-auto rounded-[28px] p-8 sm:p-11 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left shadow-[0_22px_50px_-22px_rgba(15,23,42,0.35)]"
            style={{
              backgroundColor: palette.primary,
              color: palette.textOnPrimary || '#FFFFFF',
            }}
          >
            <div className="space-y-1.5">
              <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight">
                {introConfig.ctaBanner.title}
              </h2>
              {introConfig.ctaBanner.subtitle && (
                <p className="text-xs sm:text-sm opacity-85">
                  {introConfig.ctaBanner.subtitle}
                </p>
              )}
            </div>
            <Link
              href={introConfig.ctaBanner.buttonHref}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl text-xs sm:text-sm font-semibold bg-white/18 hover:bg-white/28 border border-white/25 backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 shrink-0"
            >
              <span>{introConfig.ctaBanner.buttonLabel}</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}

      {/* Clean Institutional Footer Columns */}
      <div className="py-14 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              {hasValidLogo ? (
                <Image
                  src={branding.logoUrl}
                  alt={schoolName}
                  width={44}
                  height={44}
                  className="h-11 w-11 object-contain"
                  onError={() => setFailedLogoUrl(branding.logoUrl)}
                  unoptimized
                />
              ) : (
                <SchoolCrestFallback color="#FFFFFF" className="h-11 w-11" />
              )}
              <div>
                <p className="font-sans text-base font-semibold text-white leading-tight uppercase tracking-tight">
                  {schoolName}
                </p>
                {branding.motto && (
                  <p className="text-[11px] text-slate-400">{branding.motto}</p>
                )}
              </div>
            </div>

            <div className="space-y-2 text-xs text-slate-400 pt-2">
              {introConfig.address && (
                <p className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-slate-500" />
                  <span>{introConfig.address}</span>
                </p>
              )}
              {introConfig.contactPhone && (
                <p className="flex items-center gap-2 tabular-nums">
                  <Phone className="w-4 h-4 shrink-0 text-slate-500" />
                  <span>{introConfig.contactPhone}</span>
                </p>
              )}
              {introConfig.contactEmail && (
                <p className="flex items-center gap-2">
                  <Mail className="w-4 h-4 shrink-0 text-slate-500" />
                  <span>{introConfig.contactEmail}</span>
                </p>
              )}
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-white">
              Explore
            </p>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-white">
              Campus Pages
            </p>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/admissions" className="hover:text-white transition-colors">
                  Admissions & Fees Calculator
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-white transition-colors">
                  News, Events & Galleries
                </Link>
              </li>
              {extraLinks.map((page) => (
                <li key={page.slug}>
                  <Link href={`/${page.slug}`} className="hover:text-white transition-colors">
                    {page.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500">
          <p className="tabular-nums">
            © {new Date().getFullYear()} {schoolName}. All rights reserved.
          </p>
          {!branding.hidePlatformCredit && (
            <p>
              Powered by <span className="font-semibold tracking-wide text-slate-300">NIXORA</span>
            </p>
          )}
        </div>
      </div>
    </footer>
  );
};
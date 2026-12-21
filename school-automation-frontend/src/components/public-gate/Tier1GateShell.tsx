// src/components/public-gate/Tier1GateShell.tsx
'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { SchoolBranding, DerivedPalette } from '@/types/theme';
import { getMotifPatternSvg } from '@/utils/motifEngine';
import {
  WhiteLabelShowcaseSvg,
  SchoolCrestFallback,
} from '@/components/auth/WhiteLabelShowcaseSvg';

interface Tier1GateShellProps {
  branding: SchoolBranding;
  palette: DerivedPalette;
  eyebrow?: string;
  headline?: string;
  subtext?: string;
  wideContent?: boolean;
  children: React.ReactNode;
}

export const Tier1GateShell: React.FC<Tier1GateShellProps> = ({
  branding,
  palette,
  eyebrow = 'Result Access Gate',
  headline,
  subtext,
  wideContent = false,
  children,
}) => {
  const [failedLogoUrl, setFailedLogoUrl] = useState<string | null>(null);
  const [failedCustomSvgUrl, setFailedCustomSvgUrl] = useState<string | null>(null);
  const [failedPlatformLogo, setFailedPlatformLogo] = useState(false);
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setCurrentYear(new Date().getFullYear());
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  const primaryColor = palette.primary || branding.primaryColor || '#1E3A8A';
  const primaryHover = palette.primaryHover || '#172E6E';
  const accentColor = branding.accentColor || '#D97706';
  const schoolName = branding.schoolName || 'School Portal';
  const displayHeadline = headline || branding.motto || 'Knowledge, Discipline and Excellence';
  const displaySubtext =
    subtext ||
    'Verify terminal results securely with a valid 12-digit scratch card PIN or purchase vouchers online.';

  const patternSvg = getMotifPatternSvg(branding.motif || 'collegiate-stripe', '#FFFFFF');
  const hasValidLogo = Boolean(branding.logoUrl && failedLogoUrl !== branding.logoUrl);
  const hasValidCustomSvg = Boolean(
    branding.loginShowcaseSvg && failedCustomSvgUrl !== branding.loginShowcaseSvg
  );

  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-[#FBFBFD] overflow-x-hidden">
      {/* LEFT 45% WHITE-LABEL BRAND PANEL (Hidden when viewing wide result sheet or printing) */}
      {!wideContent && (
        <aside
          className="hidden lg:flex lg:w-[45%] lg:fixed lg:inset-y-0 lg:left-0 relative flex-col justify-between p-10 xl:p-12 overflow-hidden print:hidden"
          style={{
            background: `linear-gradient(155deg, ${primaryColor} 0%, ${primaryHover} 60%, #090F1E 100%)`,
          }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.075] pointer-events-none"
            style={{
              backgroundImage: `url("${patternSvg}")`,
              backgroundRepeat: 'repeat',
              backgroundSize: '42px 42px',
            }}
          />

          <div className="relative z-10 flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-white/12 border border-white/20 backdrop-blur-md flex items-center justify-center">
              {hasValidLogo ? (
                <Image
                  src={branding.logoUrl}
                  alt={schoolName}
                  width={28}
                  height={28}
                  className="h-7 w-7 object-contain"
                  onError={() => setFailedLogoUrl(branding.logoUrl)}
                  unoptimized
                />
              ) : (
                <SchoolCrestFallback color="#FFFFFF" className="h-6 w-6" />
              )}
            </div>
            <div>
              <p className="text-xs font-semibold text-white tracking-tight">{schoolName}</p>
              <p className="text-[10px] font-medium uppercase tracking-widest text-white/65">
                {eyebrow}
              </p>
            </div>
          </div>

          <div className="relative z-10 flex-1 flex items-center justify-center my-4">
            {hasValidCustomSvg ? (
              <div className="relative w-full max-w-72.5 xl:max-w-82.5 aspect-square flex items-center justify-center">
                <Image
                  src={branding.loginShowcaseSvg!}
                  alt={`${schoolName} crest artwork`}
                  width={330}
                  height={330}
                  className="w-full h-full object-contain drop-shadow-2xl"
                  onError={() => setFailedCustomSvgUrl(branding.loginShowcaseSvg!)}
                  unoptimized
                />
              </div>
            ) : (
              <WhiteLabelShowcaseSvg
                primaryColor={primaryColor}
                accentColor={accentColor}
                className="w-full max-w-72.5 xl:max-w-82.5 h-auto drop-shadow-2xl"
              />
            )}
          </div>

          <div className="relative z-10 space-y-2 max-w-lg mb-8">
            <h2 className="text-2xl xl:text-3xl font-bold italic text-white tracking-tight leading-snug">
              {displayHeadline}
            </h2>
            <p className="text-xs xl:text-sm text-white/75 leading-relaxed">{displaySubtext}</p>
          </div>
        </aside>
      )}

      {/* RIGHT 55% (or FULL WIDTH for result sheet) WORKSPACE */}
      <main
        className={`w-full min-h-screen flex flex-col justify-between bg-white px-5 sm:px-10 lg:px-14 xl:px-20 py-7 sm:py-9 print:m-0 print:w-full print:px-0 ${
          wideContent ? 'max-w-5xl mx-auto lg:bg-[#FBFBFD]' : 'lg:w-[55%] lg:ml-[45%]'
        }`}
      >
        <div
          className={`my-auto w-full mx-auto py-4 ${
            wideContent ? 'max-w-4xl' : 'max-w-107.5'
          }`}
        >
          {children}
        </div>

        <footer className="flex flex-wrap items-center justify-between gap-3 pt-5 mt-6 border-t border-slate-100 text-[11px] text-slate-400 print:hidden">
          <span className="tabular-nums">
            © {currentYear ? `${currentYear} ` : ''}
            {schoolName}
          </span>

          {!branding.hidePlatformCredit && (
            <div className="inline-flex items-center gap-1.5">
              <span>Powered by</span>
              {!failedPlatformLogo ? (
                <Image
                  src="/brand/nixora-logo.png"
                  alt="Nixora"
                  width={48}
                  height={20}
                  className="h-5 w-auto object-contain mix-blend-multiply"
                  onError={() => setFailedPlatformLogo(true)}
                  unoptimized
                />
              ) : (
                <span className="font-extrabold tracking-wide text-[#0C6EC5]">NIXORA</span>
              )}
            </div>
          )}
        </footer>
      </main>
    </div>
  );
};
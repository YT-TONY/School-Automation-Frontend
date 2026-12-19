// src/components/ui/SchoolCrestLoader.tsx
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { SchoolCrestFallback } from '@/components/auth/WhiteLabelShowcaseSvg';

interface SchoolCrestLoaderProps {
  schoolName: string;
  logoUrl?: string;
  primaryColor?: string;
  accentColor?: string;
  message?: string;
  subMessage?: string;
  variant?: 'on-brand' | 'light';
}

export const SchoolCrestLoader: React.FC<SchoolCrestLoaderProps> = ({
  schoolName,
  logoUrl,
  primaryColor = '#1E3A8A',
  accentColor = '#D97706',
  message = 'Preparing your workspace...',
  subMessage,
  variant = 'on-brand',
}) => {
  const [failedLogoUrl, setFailedLogoUrl] = useState<string | null>(null);
  const hasValidLogo = Boolean(logoUrl && failedLogoUrl !== logoUrl);
  const isOnBrand = variant === 'on-brand';

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center text-center select-none px-6"
    >
      <style>{`
        @keyframes nixoraDockPulse {
          0%, 100% {
            transform: scale(0.96);
            opacity: 0.45;
          }
          50% {
            transform: scale(1.14);
            opacity: 0.14;
          }
        }
        @keyframes nixoraDockFloat {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-4px);
          }
        }
        @keyframes nixoraDockSweep {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(260%);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .nixora-dock-pulse,
          .nixora-dock-float,
          .nixora-dock-sweep {
            animation: none !important;
          }
        }
      `}</style>

      {/* Glass Loading Dock with Pulsing Halo */}
      <div className="relative flex items-center justify-center mb-6">
        {/* Expanding Ambient Halo */}
        <div
          aria-hidden="true"
          className="nixora-dock-pulse absolute h-28 w-28 rounded-[34px]"
          style={{
            backgroundColor: isOnBrand ? '#FFFFFF' : primaryColor,
            animation: 'nixoraDockPulse 2s ease-in-out infinite',
          }}
        />

        {/* Frosted Crest Dock Container */}
        <div
          className="nixora-dock-float relative h-24 w-24 rounded-[28px] flex items-center justify-center p-4 shadow-2xl"
          style={{
            backgroundColor: isOnBrand
              ? 'rgba(255, 255, 255, 0.16)'
              : 'rgba(255, 255, 255, 0.96)',
            border: isOnBrand
              ? '1px solid rgba(255, 255, 255, 0.30)'
              : `1px solid ${primaryColor}22`,
            backdropFilter: 'blur(18px)',
            WebkitBackdropFilter: 'blur(18px)',
            animation: 'nixoraDockFloat 2.6s ease-in-out infinite',
          }}
        >
          {hasValidLogo ? (
            <Image
              src={logoUrl!}
              alt={`${schoolName} crest`}
              width={64}
              height={64}
              className="h-16 w-16 object-contain drop-shadow-md"
              onError={() => setFailedLogoUrl(logoUrl!)}
              unoptimized
            />
          ) : (
            <SchoolCrestFallback
              color={isOnBrand ? '#FFFFFF' : primaryColor}
              className="h-14 w-14"
            />
          )}
        </div>
      </div>

      {/* School Name & Status Text */}
      <p
        className="text-base sm:text-lg font-extrabold tracking-tight"
        style={{ color: isOnBrand ? '#FFFFFF' : '#0F172A' }}
      >
        {schoolName}
      </p>

      <p
        className="text-xs sm:text-sm font-medium mt-1"
        style={{ color: isOnBrand ? 'rgba(255, 255, 255, 0.85)' : '#475569' }}
      >
        {message}
      </p>

      {subMessage && (
        <p
          className="text-[11px] mt-1"
          style={{ color: isOnBrand ? 'rgba(255, 255, 255, 0.62)' : '#64748B' }}
        >
          {subMessage}
        </p>
      )}

      {/* Sleek Indeterminate Progress Track */}
      <div
        className="relative mt-6 h-1.5 w-48 overflow-hidden rounded-full"
        style={{
          backgroundColor: isOnBrand
            ? 'rgba(255, 255, 255, 0.18)'
            : `${primaryColor}18`,
        }}
      >
        <div
          className="nixora-dock-sweep absolute inset-y-0 left-0 w-2/5 rounded-full"
          style={{
            background: isOnBrand
              ? `linear-gradient(90deg, transparent 0%, #FFFFFF 55%, ${accentColor} 100%)`
              : `linear-gradient(90deg, transparent 0%, ${primaryColor} 60%, ${accentColor} 100%)`,
            animation: 'nixoraDockSweep 1.25s cubic-bezier(0.4, 0, 0.2, 1) infinite',
          }}
        />
      </div>
    </div>
  );
};
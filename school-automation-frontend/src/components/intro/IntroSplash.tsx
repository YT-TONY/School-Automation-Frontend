// src/components/intro/IntroSplash.tsx
'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { SchoolCrestFallback } from '@/components/auth/WhiteLabelShowcaseSvg';
import { hexToRgba } from '@/utils/colorEngine';

interface IntroSplashProps {
  schoolName: string;
  logoUrl?: string;
  primaryColor: string;
  accentColor: string;
}

const SESSION_KEY = 'nixora_intro_splash_played_v1';

export const IntroSplash: React.FC<IntroSplashProps> = ({
  schoolName,
  logoUrl,
  primaryColor,
  accentColor,
}) => {
  const [phase, setPhase] = useState<'idle' | 'active' | 'exit'>('idle');
  const [failedLogo, setFailedLogo] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.sessionStorage.getItem(SESSION_KEY)) return;

    window.sessionStorage.setItem(SESSION_KEY, '1');

    const startTimer = window.setTimeout(() => setPhase('active'), 10);
    const exitTimer = window.setTimeout(() => setPhase('exit'), 560);
    const doneTimer = window.setTimeout(() => setPhase('idle'), 980);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === 'idle') return null;

  const hasValidLogo = Boolean(logoUrl && failedLogo !== logoUrl);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center pointer-events-none transition-all duration-400"
      style={{
        background: `radial-gradient(circle at 50% 42%, ${hexToRgba(accentColor, 0.16)} 0%, ${hexToRgba(primaryColor, 0.94)} 58%, ${primaryColor} 100%)`,
        opacity: phase === 'exit' ? 0 : 1,
        transform: phase === 'exit' ? 'scale(1.03)' : 'scale(1)',
        backdropFilter: 'blur(20px)',
      }}
    >
      <div
        className="flex flex-col items-center gap-4 transition-all duration-500"
        style={{
          transform:
            phase === 'active'
              ? 'translate3d(0, 0, 0) scale(1)'
              : 'translate3d(0, 10px, 0) scale(0.94)',
        }}
      >
        <div
          className="h-20 w-20 rounded-[26px] flex items-center justify-center p-3.5 shadow-2xl"
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.16)',
            border: '1px solid rgba(255, 255, 255, 0.30)',
            backdropFilter: 'blur(18px)',
          }}
        >
          {hasValidLogo ? (
            <Image
              src={logoUrl!}
              alt={schoolName}
              width={56}
              height={56}
              className="h-14 w-14 object-contain"
              onError={() => setFailedLogo(logoUrl!)}
              unoptimized
            />
          ) : (
            <SchoolCrestFallback color="#FFFFFF" className="h-12 w-12" />
          )}
        </div>
        <p className="text-sm font-semibold tracking-tight text-white/95">
          {schoolName}
        </p>
      </div>
    </div>
  );
};
// src/components/intro/HeroCarousel.tsx
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { HeroSlide, HeroActionLink, DerivedPalette, SchoolBranding } from '@/types/theme';
import { getMotifPatternSvg } from '@/utils/motifEngine';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroCarouselProps {
  branding: SchoolBranding;
  palette: DerivedPalette;
  slides: HeroSlide[];
  floatingActions: HeroActionLink[];
  intervalMs?: number;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({
  branding,
  palette,
  slides,
  floatingActions,
  intervalMs = 5500,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const safeSlides = slides.length > 0 ? slides : [];
  const total = safeSlides.length;
  const currentIndex = total > 0 ? activeIndex % total : 0;

  useEffect(() => {
    if (total <= 1 || isPaused) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [total, isPaused, intervalMs]);

  if (total === 0) return null;

  const currentSlide = safeSlides[currentIndex];
  const primaryColor = palette.primary || branding.primaryColor || '#1E3A8A';
  const textOnPrimary = palette.textOnPrimary || '#FFFFFF';
  const accentColor = branding.accentColor || '#D97706';
  const patternSvg = getMotifPatternSvg(branding.motif || 'collegiate-stripe', '#FFFFFF');

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <section
      className="relative w-full bg-slate-900"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Featured campus highlights"
    >
      {/* Main Carousel Viewport */}
      <div className="relative h-115 sm:h-130 lg:h-142.5 w-full overflow-hidden">
        {safeSlides.map((slide, idx) => {
          const isActive = idx === currentIndex;
          const imgFailed = failedImages[slide.id];

          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              {!imgFailed ? (
                <Image
                  src={slide.imageUrl}
                  alt={slide.imageAlt || slide.headline}
                  fill
                  priority={idx === 0}
                  className={`object-cover object-center transition-transform duration-6000 ease-out ${
                    isActive ? 'scale-[1.04]' : 'scale-100'
                  }`}
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [slide.id]: true }))
                  }
                  unoptimized
                />
              ) : (
                <div
                  className="absolute inset-0"
                  style={{ backgroundColor: primaryColor }}
                />
              )}

              {/* Editorial Left-Weighted Gradient for Crisp Text Legibility */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(95deg, rgba(15, 23, 42, 0.80) 0%, rgba(15, 23, 42, 0.45) 52%, rgba(15, 23, 42, 0.18) 100%)',
                }}
              />
            </div>
          );
        })}

        {/* Left-Aligned Hero Editorial Content */}
        <div className="relative z-20 max-w-7xl mx-auto h-full px-4 sm:px-6 flex flex-col justify-center pb-16 sm:pb-12">
          <div className="max-w-xl space-y-4">
            <div
              className="h-0.5 w-14 rounded-full"
              style={{ backgroundColor: accentColor }}
            />
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-bold text-white leading-[1.1] tracking-tight drop-shadow-sm">
              {currentSlide.headline}
            </h1>
            <p className="text-sm sm:text-base text-slate-100/90 leading-relaxed max-w-lg">
              {currentSlide.subtext}
            </p>
            {currentSlide.ctaLabel && currentSlide.ctaHref && (
              <div className="pt-2">
                <Link
                  href={currentSlide.ctaHref}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-sm bg-white/15 hover:bg-white/25 text-white border border-white/30 backdrop-blur-sm transition-all"
                >
                  <span>{currentSlide.ctaLabel}</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Slide Controls (Left/Right Arrows + Subtle Progress Dots) */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-30 h-10 w-10 items-center justify-center rounded-full bg-slate-950/35 hover:bg-slate-950/60 text-white border border-white/15 backdrop-blur-sm transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-30 h-10 w-10 items-center justify-center rounded-full bg-slate-950/35 hover:bg-slate-950/60 text-white border border-white/15 backdrop-blur-sm transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div className="absolute left-4 sm:left-6 bottom-6 z-30 flex items-center gap-2">
              {safeSlides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className="h-1.5 rounded-full transition-all duration-300 cursor-pointer"
                  style={{
                    width: idx === currentIndex ? '28px' : '8px',
                    backgroundColor:
                      idx === currentIndex ? '#FFFFFF' : 'rgba(255,255,255,0.45)',
                  }}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Overlapping Floating Bottom-Right Action Strip (Inspired by Reference) */}
      {floatingActions.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-30">
          <div
            className="sm:absolute sm:right-6 sm:-bottom-8 grid grid-cols-3 shadow-xl overflow-hidden -mt-6 sm:mt-0 sm:min-w-105"
            style={{ backgroundColor: primaryColor, color: textOnPrimary }}
          >
            {/* Subtle Tenant Motif Overlay */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.08] pointer-events-none"
              style={{
                backgroundImage: `url("${patternSvg}")`,
                backgroundRepeat: 'repeat',
                backgroundSize: '36px 36px',
              }}
            />

            {floatingActions.slice(0, 3).map((action, idx) => (
              <Link
                key={action.id}
                href={action.href}
                className={`relative z-10 h-16 sm:h-20 px-4 sm:px-7 flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold hover:bg-black/10 transition-colors ${
                  idx > 0 ? 'border-l border-white/15' : ''
                }`}
              >
                <span>{action.label}</span>
                <ChevronRight
                  className="w-3.5 h-3.5 opacity-85"
                  style={{ color: accentColor }}
                />
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
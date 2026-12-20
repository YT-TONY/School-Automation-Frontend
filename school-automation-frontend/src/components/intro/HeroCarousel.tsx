// src/components/intro/HeroCarousel.tsx
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { HeroSlide, HeroActionLink, DerivedPalette, SchoolBranding } from '@/types/theme';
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

  const total = slides.length;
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

  const currentSlide = slides[currentIndex];
  const primaryColor = palette.primary || branding.primaryColor || '#1E3A8A';
  const textOnPrimary = palette.textOnPrimary || '#FFFFFF';

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <section
      className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-5 sm:pt-7 pb-10 sm:pb-14"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Featured campus highlights"
    >
      {/* Floating Rounded Hero Card */}
      <div className="relative h-107.5 sm:h-125 lg:h-137.5 w-full rounded-[28px] sm:rounded-[34px] overflow-hidden shadow-[0_24px_60px_-24px_rgba(15,23,42,0.38)] bg-slate-900">
        {slides.map((slide, idx) => {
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
                  className={`object-cover object-center transition-transform duration-6500 ease-out ${
                    isActive ? 'scale-[1.05]' : 'scale-100'
                  }`}
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [slide.id]: true }))
                  }
                  unoptimized
                />
              ) : (
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(135deg, ${primaryColor} 0%, #0F172A 100%)`,
                  }}
                />
              )}

              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(100deg, rgba(15, 23, 42, 0.78) 0%, rgba(15, 23, 42, 0.42) 55%, rgba(15, 23, 42, 0.14) 100%)',
                }}
              />
            </div>
          );
        })}

        {/* Crisp HIG Typography Coming Off Glass Backdrop */}
        <div className="relative z-20 h-full px-6 sm:px-12 lg:px-16 flex flex-col justify-center pb-14 sm:pb-10">
          <div
            key={currentSlide.id}
            className="max-w-xl space-y-4 transition-all duration-500"
          >
            <h1 className="font-sans text-3xl sm:text-5xl lg:text-[54px] font-semibold text-white leading-[1.07] tracking-[-0.03em]">
              {currentSlide.headline}
            </h1>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-md font-normal">
              {currentSlide.subtext}
            </p>
            {currentSlide.ctaLabel && currentSlide.ctaHref && (
              <div className="pt-2">
                <Link
                  href={currentSlide.ctaHref}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-2xl bg-white/18 hover:bg-white/28 text-white border border-white/25 backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span>{currentSlide.ctaLabel}</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Minimal Frosted Arrow Controls */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous slide"
              className="hidden md:flex absolute left-5 top-1/2 -translate-y-1/2 z-30 h-10 w-10 items-center justify-center rounded-full bg-white/15 hover:bg-white/28 text-white border border-white/20 backdrop-blur-xl transition-all cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next slide"
              className="hidden md:flex absolute right-5 top-1/2 -translate-y-1/2 z-30 h-10 w-10 items-center justify-center rounded-full bg-white/15 hover:bg-white/28 text-white border border-white/20 backdrop-blur-xl transition-all cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="absolute left-6 sm:left-12 lg:left-16 bottom-6 z-30 flex items-center gap-2">
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className="h-1.5 rounded-full transition-all duration-300 cursor-pointer"
                  style={{
                    width: idx === currentIndex ? '28px' : '8px',
                    backgroundColor:
                      idx === currentIndex ? '#FFFFFF' : 'rgba(255,255,255,0.42)',
                  }}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Floating Frosted Glass Quick-Action Dock Coming Off the Hero Card */}
      {floatingActions.length > 0 && (
        <div className="relative z-30 -mt-8 sm:-mt-10 px-3 sm:px-8 flex justify-center sm:justify-end">
          <div className="inline-grid grid-cols-3 w-full sm:w-auto sm:min-w-100 rounded-2xl sm:rounded-3xl bg-white/82 backdrop-blur-2xl border border-white/80 shadow-[0_20px_45px_-16px_rgba(15,23,42,0.22)] p-1.5 gap-1">
            {floatingActions.slice(0, 3).map((action, idx) => (
              <Link
                key={action.id}
                href={action.href}
                className="h-12 sm:h-14 px-4 sm:px-6 rounded-xl sm:rounded-2xl flex items-center justify-center gap-1.5 text-xs sm:text-[13px] font-semibold transition-all duration-200 hover:-translate-y-0.5"
                style={
                  idx === 0
                    ? { backgroundColor: primaryColor, color: textOnPrimary }
                    : { color: '#0F172A' }
                }
              >
                <span>{action.label}</span>
                <ChevronRight className="w-3.5 h-3.5 opacity-75" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
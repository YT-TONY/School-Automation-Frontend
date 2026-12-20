// src/components/intro/HeroCarousel.tsx
'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { HeroSlide, HeroActionLink, DerivedPalette, SchoolBranding } from '@/types/theme';
import { HeroTextSkeleton } from '@/components/intro/PageSkeleton';
import { ChevronRight } from 'lucide-react';

interface HeroCarouselProps {
  branding: SchoolBranding;
  palette: DerivedPalette;
  slides: HeroSlide[];
  floatingActions: HeroActionLink[];
  trustHighlights?: Array<{ label: string; value: string }>;
  intervalMs?: number;
}

function renderAccentedHeadline(
  headline: string,
  accentColor: string,
  highlightWords?: string,
  accentLastWord = true
) {
  if (highlightWords && highlightWords.trim().length > 0) {
    const target = highlightWords.trim();
    const idx = headline.toLowerCase().indexOf(target.toLowerCase());
    if (idx >= 0) {
      const before = headline.slice(0, idx);
      const match = headline.slice(idx, idx + target.length);
      const after = headline.slice(idx + target.length);
      return (
        <>
          {before}
          <span style={{ color: accentColor }}>{match}</span>
          {after}
        </>
      );
    }
  }

  if (accentLastWord) {
    const parts = headline.trim().split(/\s+/);
    if (parts.length > 1) {
      const last = parts.pop();
      return (
        <>
          {parts.join(' ')}{' '}
          <span style={{ color: accentColor }}>{last}</span>
        </>
      );
    }
  }

  return headline;
}

function applyRubberBand(offset: number, maxPull = 115, resistance = 240): number {
  const sign = offset < 0 ? -1 : 1;
  return sign * maxPull * (1 - Math.exp(-Math.abs(offset) / resistance));
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({
  branding,
  palette,
  slides,
  floatingActions,
  trustHighlights = [],
  intervalMs = 5500,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(false);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [loadedImages, setLoadedImages] = useState<Record<string, boolean>>({});
  const [initialRevealDone, setInitialRevealDone] = useState(false);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const pointerStartXRef = useRef(0);
  const pointerStartTimeRef = useRef(0);
  const pointerIdRef = useRef<number | null>(null);
  const didDragRef = useRef(false);

  const total = slides.length;
  const currentIndex = total > 0 ? Math.min(activeIndex, total - 1) : 0;

  // Brief intentional skeleton reveal on mount so hero typography glides in cleanly
  useEffect(() => {
    const t = window.setTimeout(() => setInitialRevealDone(true), 360);
    return () => window.clearTimeout(t);
  }, []);

  // Pause auto-advance cleanly when tab is backgrounded
  useEffect(() => {
    const onVisibility = () => setIsTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const advanceNext = useCallback(() => {
    if (total <= 1) return;
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (total <= 1 || e.button !== 0) return;
    pointerIdRef.current = e.pointerId;
    pointerStartXRef.current = e.clientX;
    pointerStartTimeRef.current = Date.now();
    didDragRef.current = false;
    setIsDragging(true);
    setDragOffsetPx(0);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || pointerIdRef.current !== e.pointerId) return;
    const rawDx = e.clientX - pointerStartXRef.current;

    if (Math.abs(rawDx) > 6 && !didDragRef.current) {
      didDragRef.current = true;
      viewportRef.current?.setPointerCapture(e.pointerId);
    }

    const pullingPastStart = currentIndex === 0 && rawDx > 0;
    const pullingPastEnd = currentIndex === total - 1 && rawDx < 0;

    if (pullingPastStart || pullingPastEnd) {
      setDragOffsetPx(applyRubberBand(rawDx));
    } else {
      setDragOffsetPx(rawDx);
    }
  };

  const finishDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || pointerIdRef.current !== e.pointerId) return;
    const rawDx = e.clientX - pointerStartXRef.current;
    const elapsed = Math.max(1, Date.now() - pointerStartTimeRef.current);
    const velocity = rawDx / elapsed; // px/ms
    const width = viewportRef.current?.clientWidth || 1000;
    const threshold = width * 0.16;

    if (currentIndex < total - 1 && (rawDx < -threshold || velocity < -0.45)) {
      setActiveIndex((prev) => Math.min(total - 1, prev + 1));
    } else if (currentIndex > 0 && (rawDx > threshold || velocity > 0.45)) {
      setActiveIndex((prev) => Math.max(0, prev - 1));
    }

    if (viewportRef.current?.hasPointerCapture(e.pointerId)) {
      viewportRef.current.releasePointerCapture(e.pointerId);
    }

    pointerIdRef.current = null;
    setIsDragging(false);
    setDragOffsetPx(0);
  };

  if (total === 0) return null;

  const currentSlide = slides[currentIndex];
  const primaryColor = palette.primary || branding.primaryColor || '#1E3A8A';
  const textOnPrimary = palette.textOnPrimary || '#FFFFFF';
  const headlineColor = branding.headlineColor || '#FFFFFF';
  const accentForHero =
    branding.headlineAccentColor || palette.accent || '#FBBF24';

  const isCurrentImageReady =
    Boolean(loadedImages[currentSlide.id]) || Boolean(failedImages[currentSlide.id]);
  const showHeroSkeleton = !initialRevealDone && !isCurrentImageReady;
  const pauseTimer = isPaused || isDragging || isTabHidden || total <= 1;

  return (
    <section
      className="relative w-full max-w-[1540px] mx-auto px-5 sm:px-8 lg:px-12 pt-5 sm:pt-7 pb-6 sm:pb-8"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Featured campus highlights"
    >
      {/* Rounded Full-Width Draggable Carousel Frame (No Arrow Buttons) */}
      <div
        ref={viewportRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onClickCapture={(e) => {
          if (didDragRef.current) {
            e.preventDefault();
            e.stopPropagation();
            didDragRef.current = false;
          }
        }}
        className={`relative h-107.5 sm:h-127.5 lg:h-140 w-full rounded-[28px] sm:rounded-[34px] overflow-hidden shadow-[0_24px_60px_-24px_rgba(15,23,42,0.38)] bg-slate-900 select-none ${
          isDragging ? 'cursor-grabbing' : total > 1 ? 'cursor-grab' : 'cursor-default'
        }`}
        style={{ touchAction: 'pan-y' }}
      >
        {/* Horizontal Rubber-Band Track */}
        <div
          className="flex h-full w-full will-change-transform"
          style={{
            transform: `translate3d(calc(-${currentIndex * 100}% + ${dragOffsetPx}px), 0, 0)`,
            transition: isDragging
              ? 'none'
              : 'transform 620ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {slides.map((slide, idx) => {
            const imgFailed = failedImages[slide.id];
            const isActive = idx === currentIndex;

            return (
              <div
                key={slide.id}
                className="relative h-full w-full shrink-0 overflow-hidden"
                aria-hidden={!isActive}
              >
                {!imgFailed ? (
                  <Image
                    src={slide.imageUrl}
                    alt={slide.imageAlt || slide.headline}
                    fill
                    priority={idx === 0}
                    draggable={false}
                    onLoad={() =>
                      setLoadedImages((prev) => ({ ...prev, [slide.id]: true }))
                    }
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [slide.id]: true }))
                    }
                    className={`object-cover object-center transition-transform duration-6000 ease-out pointer-events-none ${
                      isActive ? 'scale-[1.05]' : 'scale-100'
                    }`}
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
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(100deg, rgba(15, 23, 42, 0.80) 0%, rgba(15, 23, 42, 0.44) 55%, rgba(15, 23, 42, 0.14) 100%)',
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Overlay Hero Copy (Skeleton First -> Crisp Word-Accented Reveal) */}
        <div className="absolute inset-0 z-20 px-6 sm:px-12 lg:px-16 flex flex-col justify-center pb-14 sm:pb-10 pointer-events-none">
          {showHeroSkeleton ? (
            <HeroTextSkeleton />
          ) : (
            <div
              key={currentSlide.id}
              className="nx-hero-reveal max-w-2xl space-y-4 pointer-events-auto"
            >
              <h1
                className="font-sans text-3xl sm:text-5xl lg:text-[56px] font-semibold leading-[1.06] tracking-[-0.03em]"
                style={{ color: headlineColor }}
              >
                {renderAccentedHeadline(
                  currentSlide.headline,
                  accentForHero,
                  currentSlide.highlightWords,
                  currentSlide.accentLastWord ?? true
                )}
              </h1>
              <p className="text-sm sm:text-base text-white/86 leading-relaxed max-w-lg font-normal">
                {currentSlide.subtext}
              </p>
              {currentSlide.ctaLabel && currentSlide.ctaHref && (
                <div className="pt-2">
                  <Link
                    href={currentSlide.ctaHref}
                    className="nx-press inline-flex items-center gap-2 text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-2xl bg-white/18 hover:bg-white/28 text-white border border-white/25 backdrop-blur-xl"
                  >
                    <span>{currentSlide.ctaLabel}</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Auto-Slide Progress Indicators (Zero Arrow Buttons) */}
        {total > 1 && (
          <div className="absolute left-6 sm:left-12 lg:left-16 bottom-6 z-30 flex items-center gap-2">
            {slides.map((slide, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className="relative h-1.5 rounded-full overflow-hidden transition-all duration-300 cursor-pointer bg-white/35"
                  style={{ width: isActive ? '44px' : '10px' }}
                >
                  {isActive && (
                    <span
                      key={`${currentIndex}-${intervalMs}`}
                      onAnimationEnd={advanceNext}
                      className="nx-slide-progress-fill absolute inset-0 rounded-full"
                      style={{
                        backgroundColor: '#FFFFFF',
                        animationDuration: `${intervalMs}ms`,
                        animationPlayState: pauseTimer ? 'paused' : 'running',
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Floating Tinted Glass Quick-Action Dock */}
      {floatingActions.length > 0 && (
        <div className="relative z-30 -mt-8 sm:-mt-10 px-3 sm:px-8 flex justify-center sm:justify-end">
          <div className="nx-dock inline-grid grid-cols-3 w-full sm:w-auto sm:min-w-105 p-1.5 gap-1">
            {floatingActions.slice(0, 3).map((action, idx) => (
              <Link
                key={action.id}
                href={action.href}
                className="nx-press h-12 sm:h-14 px-4 sm:px-6 rounded-xl sm:rounded-2xl flex items-center justify-center gap-1.5 text-xs sm:text-[13px] font-semibold"
                style={
                  idx === 0
                    ? { backgroundColor: primaryColor, color: textOnPrimary }
                    : { color: palette.bodyText }
                }
              >
                <span>{action.label}</span>
                <ChevronRight className="w-3.5 h-3.5 opacity-75" />
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Slim Widescreen Trust / Info Strip (Anchors Full-Width Rhythm) */}
      {trustHighlights.length > 0 && (
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {trustHighlights.slice(0, 4).map((item) => (
            <div
              key={item.label}
              className="nx-surface px-5 py-4 flex flex-col justify-center gap-0.5"
            >
              <span
                className="text-[10px] font-semibold uppercase tracking-widest"
                style={{ color: palette.eyebrow }}
              >
                {item.label}
              </span>
              <span className="text-xs sm:text-sm font-semibold tabular-nums text-slate-900">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
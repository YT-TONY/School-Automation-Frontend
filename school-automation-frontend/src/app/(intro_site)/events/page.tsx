// src/app/(intro_site)/events/page.tsx
'use client';

import React, { Suspense, useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useSchoolTheme, DEFAULT_INTRO_CONFIG } from '@/hooks/useSchoolTheme';
import { IntroNavbar } from '@/components/intro/IntroNavbar';
import { IntroFooter } from '@/components/intro/IntroFooter';
import { ScrollReveal } from '@/components/intro/ScrollReveal';
import { PageSkeleton } from '@/components/intro/PageSkeleton';
import { SchoolEvent, SchoolEventCategory } from '@/types/theme';
import {
  Calendar,
  Clock,
  MapPin,
  Search,
  X,
  Images,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';

const CATEGORIES: Array<'ALL' | SchoolEventCategory> = [
  'ALL',
  'ACADEMIC',
  'SPORTS',
  'CULTURAL',
  'PTA',
  'CEREMONY',
  'EXCURSION',
  'NEWS',
];

function formatDate(iso: string) {
  const parsed = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleDateString('en-NG', {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function SchoolEventsContent() {
  const searchParams = useSearchParams();
  const { branding, palette, introConfig, isLoading } = useSchoolTheme();
  const config = introConfig || DEFAULT_INTRO_CONFIG;
  const allEvents = useMemo(() => config.events || [], [config.events]);

  const [category, setCategory] = useState<'ALL' | SchoolEventCategory>('ALL');
  const [timeframe, setTimeframe] = useState<'ALL' | 'UPCOMING' | 'PAST'>('ALL');
  const [search, setSearch] = useState('');
  const [manualSelectedSlug, setManualSelectedSlug] = useState<string | null>(null);
  const [dismissedQuerySlug, setDismissedQuerySlug] = useState<string | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const querySlug = searchParams.get('event');
  const activeSlug =
    manualSelectedSlug || (querySlug && querySlug !== dismissedQuerySlug ? querySlug : null);

  const selectedEvent: SchoolEvent | null = useMemo(() => {
    if (!activeSlug) return null;
    return allEvents.find((e) => e.slug === activeSlug) || null;
  }, [allEvents, activeSlug]);

  const modalPhotos = useMemo(() => {
    if (!selectedEvent) return [];
    const extras = (selectedEvent.galleryImages || []).filter(
      (url) => url !== selectedEvent.coverImage
    );
    return [selectedEvent.coverImage, ...extras];
  }, [selectedEvent]);

  const closeModal = () => {
    setManualSelectedSlug(null);
    setGalleryIndex(0);
    if (querySlug) setDismissedQuerySlug(querySlug);
  };

  // Keyboard shortcuts for modal: Escape, Left/Right gallery navigation
  useEffect(() => {
    if (!selectedEvent) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setManualSelectedSlug(null);
        setGalleryIndex(0);
        if (querySlug) setDismissedQuerySlug(querySlug);
      } else if (e.key === 'ArrowRight' && modalPhotos.length > 1) {
        setGalleryIndex((i) => (i + 1) % modalPhotos.length);
      } else if (e.key === 'ArrowLeft' && modalPhotos.length > 1) {
        setGalleryIndex((i) => (i - 1 + modalPhotos.length) % modalPhotos.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedEvent, modalPhotos.length, querySlug]);

  const todayIso = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const filteredEvents = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allEvents
      .filter((evt) => {
        if (category !== 'ALL' && evt.category !== category) return false;
        if (timeframe === 'UPCOMING' && evt.dateIso < todayIso) return false;
        if (timeframe === 'PAST' && evt.dateIso >= todayIso) return false;
        if (
          q &&
          !evt.title.toLowerCase().includes(q) &&
          !evt.summary.toLowerCase().includes(q) &&
          !(evt.venue || '').toLowerCase().includes(q)
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) => b.dateIso.localeCompare(a.dateIso));
  }, [allEvents, category, timeframe, search, todayIso]);

  if (isLoading) return <PageSkeleton />;

  // Promote first featured event into a full-width spotlight card on default view
  const showSpotlight =
    category === 'ALL' && timeframe === 'ALL' && !search.trim() && filteredEvents.length >= 2;
  const spotlightEvent = showSpotlight
    ? filteredEvents.find((e) => e.isFeatured) || filteredEvents[0]
    : null;
  const gridEvents = spotlightEvent
    ? filteredEvents.filter((e) => e.id !== spotlightEvent.id)
    : filteredEvents;

  // Fill orphan grid slots automatically so the 3-column layout always ends cleanly
  const remainder = gridEvents.length % 3;
  const fillerSlotsNeeded = gridEvents.length > 0 && remainder !== 0 ? 3 - remainder : 0;
  const termDates = config.quickTermDates || [];

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBFD] text-slate-900">
      <IntroNavbar branding={branding} palette={palette} introConfig={config} />

      <main className="flex-1 w-full max-w-[1540px] mx-auto px-5 sm:px-8 lg:px-12 pt-5 pb-14 space-y-7">
        {/* Clean Breadcrumb Trail */}
        <nav aria-label="Breadcrumb" className="text-[11px] font-medium flex items-center gap-1.5" style={{ color: palette.mutedText }}>
          <Link href="/" className="hover:underline">Home</Link>
          <span>/</span>
          <span className="text-slate-900">Events & News</span>
        </nav>

        {/* Compact Rounded Page Header */}
        <section
          className="rounded-[28px] px-7 sm:px-12 py-10 sm:py-14 shadow-[0_22px_50px_-24px_rgba(15,23,42,0.34)] flex flex-col lg:flex-row lg:items-end justify-between gap-6"
          style={{
            background: `linear-gradient(135deg, ${palette.primary} 0%, ${palette.primaryHover} 100%)`,
            color: palette.textOnPrimary || '#FFFFFF',
          }}
        >
          <div className="space-y-2 max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-widest opacity-80">
              School Calendar & Highlights
            </p>
            <h1 className="font-sans text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]">
              Events, News &{' '}
              <span style={{ color: palette.accentText }}>Galleries</span>
            </h1>
            <p className="text-xs sm:text-sm opacity-88 leading-relaxed">
              Upcoming assemblies, sports festivals, cultural showcases, and photo recaps from across{' '}
              {branding.schoolName}.
            </p>
          </div>
          <p className="text-xs font-semibold tabular-nums opacity-85 shrink-0">
            {filteredEvents.length} {filteredEvents.length === 1 ? 'Published Item' : 'Published Items'}
          </p>
        </section>

        {/* Compact Single-Row SmartBuy-Style Toolbar */}
        <section className="nx-surface p-4 sm:p-5 space-y-3.5">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1">
              <div className="relative flex-1 max-w-sm">
                <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search events, venues, or news..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-10 pr-3.5 py-2 text-xs bg-[#F8FAFC] border border-slate-200/80 rounded-2xl outline-none focus:bg-white focus:border-slate-400 transition-colors"
                />
              </div>

              <div className="flex flex-wrap gap-3.5">
                {CATEGORIES.map((cat) => {
                  const active = category === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className="text-[11px] font-semibold uppercase tracking-wider pb-1 border-b-2 transition-colors cursor-pointer"
                      style={{
                        color: active ? palette.eyebrow : palette.mutedText,
                        borderColor: active ? palette.primary : 'transparent',
                      }}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="inline-flex items-center gap-1 bg-slate-100/90 p-1 rounded-2xl self-start lg:self-auto text-xs font-medium shrink-0">
              {(['ALL', 'UPCOMING', 'PAST'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setTimeframe(tab)}
                  className="nx-press px-3.5 py-1.5 rounded-xl cursor-pointer"
                  style={{
                    backgroundColor: timeframe === tab ? '#FFFFFF' : 'transparent',
                    color: timeframe === tab ? '#0F172A' : palette.mutedText,
                    boxShadow:
                      timeframe === tab ? '0 2px 6px rgba(15, 23, 42, 0.08)' : 'none',
                  }}
                >
                  {tab === 'ALL' ? 'All' : tab === 'UPCOMING' ? 'Upcoming' : 'Past'}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Term Dates Strip (Adds Balanced Density) */}
        {termDates.length > 0 && (
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {termDates.slice(0, 4).map((td) => (
              <div
                key={td.label}
                className="nx-surface px-5 py-3.5 flex items-center justify-between gap-2"
              >
                <span className="text-xs font-medium text-slate-600 truncate">{td.label}</span>
                <span
                  className="text-xs font-semibold tabular-nums shrink-0"
                  style={{ color: palette.eyebrow }}
                >
                  {td.dateLabel}
                </span>
              </div>
            ))}
          </section>
        )}

        {/* Featured Spotlight Card */}
        {spotlightEvent && (
          <ScrollReveal>
            <article
              onClick={() => {
                setGalleryIndex(0);
                setManualSelectedSlug(spotlightEvent.slug);
              }}
              className="nx-surface nx-press group overflow-hidden grid grid-cols-1 lg:grid-cols-12 cursor-pointer hover:shadow-lg"
            >
              <div className="lg:col-span-7 relative h-64 sm:h-85 bg-slate-100 overflow-hidden">
                {!failedImages[spotlightEvent.id] ? (
                  <Image
                    src={spotlightEvent.coverImage}
                    alt={spotlightEvent.title}
                    fill
                    priority
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [spotlightEvent.id]: true }))
                    }
                    unoptimized
                  />
                ) : (
                  <div
                    className="absolute inset-0"
                    style={{ backgroundColor: palette.primarySubtle }}
                  />
                )}
              </div>

              <div className="lg:col-span-5 p-7 sm:p-10 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3 text-[11px]">
                    <span
                      className="font-semibold uppercase tracking-widest"
                      style={{ color: palette.eyebrow }}
                    >
                      Featured • {spotlightEvent.category}
                    </span>
                    <span
                      className="tabular-nums font-medium inline-flex items-center gap-1"
                      style={{ color: palette.mutedText }}
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      {formatDate(spotlightEvent.dateIso)}
                    </span>
                  </div>
                  <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 leading-tight group-hover:underline">
                    {spotlightEvent.title}
                  </h2>
                  <p
                    className="text-xs sm:text-sm leading-relaxed"
                    style={{ color: palette.mutedText }}
                  >
                    {spotlightEvent.body}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between text-xs font-semibold">
                  <span
                    className="inline-flex items-center gap-1.5"
                    style={{ color: palette.mutedText }}
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    {spotlightEvent.venue || 'School Campus'}
                  </span>
                  <span
                    className="inline-flex items-center gap-1"
                    style={{ color: palette.eyebrow }}
                  >
                    View details <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </article>
          </ScrollReveal>
        )}

        {/* Balanced 3-Column Event Grid */}
        {filteredEvents.length === 0 ? (
          <div className="nx-surface p-12 text-center text-sm text-slate-500">
            No events match the selected filters yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gridEvents.map((evt, idx) => (
              <ScrollReveal key={evt.id} delayMs={Math.min(idx, 5) * 65} className="flex">
                <article
                  onClick={() => {
                    setGalleryIndex(0);
                    setManualSelectedSlug(evt.slug);
                  }}
                  className="nx-surface nx-press group overflow-hidden cursor-pointer flex flex-col w-full hover:shadow-md"
                >
                  <div className="relative h-52 w-full bg-slate-100 overflow-hidden">
                    {!failedImages[evt.id] ? (
                      <Image
                        src={evt.coverImage}
                        alt={evt.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [evt.id]: true }))
                        }
                        unoptimized
                      />
                    ) : (
                      <div
                        className="absolute inset-0"
                        style={{ backgroundColor: palette.primarySubtle }}
                      />
                    )}

                    {evt.galleryImages && evt.galleryImages.length > 0 && (
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 text-[10px] font-medium px-2.5 py-1 rounded-xl bg-slate-950/55 backdrop-blur-md text-white tabular-nums">
                        <Images className="w-3 h-3" /> {evt.galleryImages.length} Photos
                      </span>
                    )}
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span
                          className="font-semibold uppercase tracking-wider"
                          style={{ color: palette.eyebrow }}
                        >
                          {evt.category}
                        </span>
                        <span
                          className="font-medium tabular-nums inline-flex items-center gap-1"
                          style={{ color: palette.mutedText }}
                        >
                          <Calendar className="w-3 h-3" />
                          {formatDate(evt.dateIso)}
                        </span>
                      </div>
                      <h2 className="font-sans text-lg font-semibold text-slate-900 leading-snug tracking-tight group-hover:underline">
                        {evt.title}
                      </h2>
                      <p
                        className="text-xs leading-relaxed"
                        style={{ color: palette.mutedText }}
                      >
                        {evt.summary}
                      </p>
                    </div>

                    <div
                      className="pt-3 border-t border-slate-100 flex flex-wrap gap-x-4 gap-y-1 text-[11px]"
                      style={{ color: palette.mutedText }}
                    >
                      {evt.timeWindow && (
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Clock className="w-3 h-3" /> {evt.timeWindow}
                        </span>
                      )}
                      {evt.venue && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3" /> {evt.venue}
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}

            {/* Adaptive Filler Card When Grid Leaves Orphan Space */}
            {fillerSlotsNeeded > 0 && (
              <div
                className={`nx-surface p-7 flex flex-col justify-between min-h-65 ${
                  fillerSlotsNeeded === 2 ? 'lg:col-span-2' : ''
                }`}
                style={{
                  background: `linear-gradient(145deg, ${palette.primarySubtle} 0%, rgba(255,255,255,0.92) 100%)`,
                }}
              >
                <div className="space-y-2 max-w-md">
                  <p
                    className="text-[11px] font-semibold uppercase tracking-widest"
                    style={{ color: palette.eyebrow }}
                  >
                    Visit Campus
                  </p>
                  <h3 className="font-sans text-xl font-semibold text-slate-900 tracking-tight">
                    Want to attend our next open day or school event?
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: palette.mutedText }}>
                    Book a campus tour, speak directly with admissions, or check assessment dates for
                    the upcoming academic session.
                  </p>
                </div>
                <div className="pt-5">
                  <Link
                    href="/admissions#assessment-booking"
                    className="nx-press inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-semibold"
                    style={{
                      backgroundColor: palette.primary,
                      color: palette.textOnPrimary || '#FFFFFF',
                    }}
                  >
                    <span>Book a Campus Visit</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Animated Modal With Arrow-Key & Click Photo Gallery */}
      {selectedEvent && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/62 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div
            className="nx-modal-in bg-white rounded-[30px] max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 sm:h-80 w-full bg-slate-900">
              <Image
                src={modalPhotos[galleryIndex] || selectedEvent.coverImage}
                alt={selectedEvent.title}
                fill
                className="object-cover"
                unoptimized
              />
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close event details"
                className="nx-press absolute top-4 right-4 h-9 w-9 rounded-full bg-white/25 backdrop-blur-xl text-white flex items-center justify-center hover:bg-white/35 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {modalPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setGalleryIndex((i) => (i - 1 + modalPhotos.length) % modalPhotos.length)
                    }
                    aria-label="Previous photo"
                    className="nx-press absolute left-4 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-slate-950/45 backdrop-blur-md text-white flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setGalleryIndex((i) => (i + 1) % modalPhotos.length)}
                    aria-label="Next photo"
                    className="nx-press absolute right-4 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-slate-950/45 backdrop-blur-md text-white flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <span className="absolute bottom-3 right-3 text-[11px] font-medium px-2.5 py-1 rounded-xl bg-slate-950/60 text-white tabular-nums">
                    {galleryIndex + 1} / {modalPhotos.length}
                  </span>
                </>
              )}
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div
                className="flex flex-wrap items-center gap-3 text-xs tabular-nums"
                style={{ color: palette.mutedText }}
              >
                <span
                  className="font-semibold uppercase tracking-wider"
                  style={{ color: palette.eyebrow }}
                >
                  {selectedEvent.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> {formatDate(selectedEvent.dateIso)}
                </span>
                {selectedEvent.timeWindow && (
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {selectedEvent.timeWindow}
                  </span>
                )}
                {selectedEvent.venue && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> {selectedEvent.venue}
                  </span>
                )}
              </div>

              <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                {selectedEvent.title}
              </h2>

              <p
                className="text-sm leading-relaxed whitespace-pre-line"
                style={{ color: palette.bodyText }}
              >
                {selectedEvent.body}
              </p>

              {modalPhotos.length > 1 && (
                <div className="pt-4 border-t border-slate-100 flex gap-2.5 overflow-x-auto pb-1">
                  {modalPhotos.map((img, i) => (
                    <button
                      key={`${img}-${i}`}
                      type="button"
                      onClick={() => setGalleryIndex(i)}
                      className={`relative h-16 w-24 shrink-0 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                        galleryIndex === i ? 'border-slate-900 scale-[1.03]' : 'border-transparent opacity-65 hover:opacity-100'
                      }`}
                    >
                      <Image src={img} alt="" fill className="object-cover" unoptimized />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <IntroFooter branding={branding} palette={palette} introConfig={config} />
    </div>
  );
}

export default function SchoolEventsPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <SchoolEventsContent />
    </Suspense>
  );
}